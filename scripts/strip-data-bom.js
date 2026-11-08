#!/usr/bin/env node
/*
 * strip-data-bom.js — Retire le BOM UTF-8 (EF BB BF) des fichiers de data/.
 * Node pur, aucune dépendance.
 *
 *   node scripts/strip-data-bom.js           retire le BOM, fichier par fichier
 *   node scripts/strip-data-bom.js --check   ne modifie rien ; échoue (exit 1) si un fichier en a un
 *
 * Pourquoi : le runtime retire U+FEFF (App.fetchJson, scripts Node), donc un BOM est
 * inoffensif à l'exécution, mais il fait échouer un JSON.parse strict et fait varier
 * l'octet de tête d'un fichier à l'autre (49 fichiers sans BOM, 47 avec). Les éditeurs et
 * les outils PowerShell 5.1 (Out-File, Set-Content -Encoding UTF8) le réintroduisent
 * sans prévenir : `build-content-index.js --check` appelle la même détection.
 *
 * Garde-fou : un fichier n'est réécrit que si le contenu qui suit le BOM est inchangé
 * octet pour octet (seuls les 3 premiers octets disparaissent) et s'il se lit encore
 * comme un JSON valide (ou un SVG pour les .svg).
 */
'use strict';

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const BOM = Buffer.from([0xEF, 0xBB, 0xBF]);

/** Chemins (relatifs à data/, séparateur « / ») des .json et .svg de data/ qui commencent par un BOM. */
function filesWithBom() {
    const found = [];
    (function walk(dir) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const full = path.join(dir, entry.name);
            if (entry.isDirectory()) { walk(full); continue; }
            if (!/\.(json|svg)$/i.test(entry.name)) continue;
            const head = Buffer.alloc(3);
            const fd = fs.openSync(full, 'r');
            try { fs.readSync(fd, head, 0, 3, 0); } finally { fs.closeSync(fd); }
            if (head.equals(BOM)) found.push(path.relative(DATA_DIR, full).split(path.sep).join('/'));
        }
    })(DATA_DIR);
    return found.sort();
}

function strip(relative) {
    const full = path.join(DATA_DIR, relative);
    const before = fs.readFileSync(full);
    let start = 3;
    // un second BOM juste derrière le premier (double encodage) ferait échouer le JSON : on le signale
    if (before.subarray(3, 6).equals(BOM)) throw new Error(`${relative} : double BOM, à examiner à la main`);
    const after = before.subarray(start);
    const text = after.toString('utf8');
    if (/\.json$/i.test(relative)) JSON.parse(text);
    else if (!/<svg[\s>]/.test(text)) throw new Error(`${relative} : ni JSON ni SVG après retrait du BOM`);
    fs.writeFileSync(full, after);
    const verif = fs.readFileSync(full);
    if (verif.length !== before.length - 3 || !verif.equals(before.subarray(3))) throw new Error(`${relative} : écriture inattendue`);
}

if (require.main === module) {
    const check = process.argv.includes('--check');
    const list = filesWithBom();
    if (check) {
        if (list.length) {
            console.log(`${list.length} fichier(s) de data/ commencent par un BOM UTF-8 :`);
            list.forEach((f) => console.log('  ' + f));
            console.log('Corriger avec : node scripts/strip-data-bom.js');
            process.exit(1);
        }
        console.log('STRIP_DATA_BOM_OK — aucun BOM dans data/.');
        process.exit(0);
    }
    list.forEach(strip);
    console.log(`BOM retiré de ${list.length} fichier(s) de data/.`);
}

module.exports = { filesWithBom };
