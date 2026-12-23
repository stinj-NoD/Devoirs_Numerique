/*
 * check-all.js — toute la chaîne de contrôle du projet en une commande.
 *
 * Les contrôles sont indépendants : ils tournent en parallèle, donc la durée
 * totale est celle du plus lent (validate-data.ps1, ~15 s) et non la somme.
 * Aucune dépendance npm ; Playwright est emprunté au cache npx, et les tests
 * navigateur échouent clairement s'il est introuvable (jamais ignorés en
 * silence).
 *
 *   node scripts/check-all.js            # tout
 *   node scripts/check-all.js --rapide   # sans navigateur
 *
 * Sort en code 1 dès qu'un contrôle échoue, avec la fin de sa sortie.
 */
'use strict';

const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const RAPIDE = process.argv.includes('--rapide');

function trouverPlaywright() {
    if (process.env.NODE_PATH) return process.env.NODE_PATH;
    const base = path.join(process.env.LOCALAPPDATA || path.join(os.homedir(), 'AppData', 'Local'), 'npm-cache', '_npx');
    if (!fs.existsSync(base)) return '';
    return fs.readdirSync(base)
        .map((dir) => path.join(base, dir, 'node_modules'))
        .find((dir) => fs.existsSync(path.join(dir, 'playwright'))) || '';
}

const env = { ...process.env, NODE_PATH: trouverPlaywright() };
const node = (nom, ...args) => ({ nom, cmd: process.execPath, args });
const powershell = process.platform === 'win32' ? 'powershell' : 'pwsh';

const controles = [
    { nom: 'données (validate-data)', cmd: powershell, args: ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', 'scripts/validate-data.ps1'] },
    node('index et doublons', 'scripts/build-content-index.js', '--check'),
    node('matières', 'scripts/validate-subjects.js'),
    node('cartes', 'scripts/validate-maps.js'),
    node('quiz de leçon', 'scripts/check-lesson-quiz.js'),
    node('fraîcheur des audits', 'scripts/check-audit-freshness.js'),
    ...fs.readdirSync(path.join(ROOT, 'js'))
        .filter((f) => f.endsWith('.js') && f !== 'data-bundle.js')
        .map((f) => node(`syntaxe js/${f}`, '--check', `js/${f}`)),
    node('syntaxe sw.js', '--check', 'sw.js')
];
if (!RAPIDE) {
    controles.push(node('exercices en navigateur', 'scripts/smoke-exercises.js'));
    controles.push(node('mise à jour (service worker)', 'scripts/smoke-update.js'));
    controles.push(node('interface et clavier', 'scripts/smoke-ui.js'));
    controles.push(node('téléphones et tablettes', 'scripts/smoke-devices.js'));
}

function lancer({ nom, cmd, args }) {
    const debut = Date.now();
    return new Promise((resolve) => {
        let sortie = '';
        const p = spawn(cmd, args, { cwd: ROOT, env });
        p.stdout.on('data', (d) => { sortie += d; });
        p.stderr.on('data', (d) => { sortie += d; });
        const finir = (ok) => resolve({ nom, ok, sortie, duree: (Date.now() - debut) / 1000 });
        p.on('error', (e) => { sortie += e.message; finir(false); });
        p.on('close', (code) => finir(code === 0));
    });
}

(async () => {
    const debut = Date.now();
    const file = controles.slice();
    const resultats = [];
    // Borne le nombre de processus : ne pas saturer une petite machine.
    const voies = Math.max(2, Math.min(6, os.cpus().length - 1));
    await Promise.all(Array.from({ length: voies }, async () => {
        while (file.length) resultats.push(await lancer(file.shift()));
    }));

    const echecs = resultats.filter((r) => !r.ok);
    resultats.filter((r) => !r.nom.startsWith('syntaxe') || !r.ok)
        .forEach((r) => console.log(`${r.ok ? 'OK   ' : 'ÉCHEC'} ${r.nom} (${r.duree.toFixed(1)} s)`));
    echecs.forEach((r) => console.log(`\n--- ${r.nom} ---\n${r.sortie.trim().split('\n').slice(-20).join('\n')}`));
    console.log(`\n${resultats.length} contrôles, ${echecs.length} en échec, ${((Date.now() - debut) / 1000).toFixed(1)} s`);
    console.log(echecs.length ? 'CHECK_ALL_FAILED' : 'CHECK_ALL_OK');
    process.exit(echecs.length ? 1 : 0);
})();
