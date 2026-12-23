/*
 * smoke-update.js — filet anti-régression sur le mécanisme de mise à jour
 * (sw.js + bootstrap.js : détection, installation légère, bandeau « Actualiser »).
 *
 * Un service worker ne se teste qu'en conditions réelles : une régression ici est
 * silencieuse (l'app « marche » mais ne se met plus à jour, ou se recharge au
 * milieu d'un exercice). Le script sert l'app depuis 127.0.0.2 (bouclage : contexte
 * sécurisé, mais bootstrap.js ne désactive le service worker que sur localhost et
 * 127.0.0.1), puis simule une nouvelle version en surchargeant `js/version.js`
 * côté serveur.
 *
 * Vérifie :
 *   a. la première installation ne télécharge AUCUNE image de carte et ne recharge pas la page ;
 *   b. le réchauffage en arrière-plan remplit le cache persistant des cartes ;
 *   c. une nouvelle version est détectée seule, sans rechargement : bandeau affiché ;
 *   d. le bandeau reste caché pendant un exercice (screen-game) ;
 *   e. « Actualiser » charge la nouvelle version ;
 *   f. aucune carte n'est retéléchargée par la mise à jour, l'ancien cache versionné disparaît ;
 *   g. les cartes d'un ancien cache versionné sont reprises dans le cache persistant (migration),
 *      via le chemin « Mettre à jour l'application » (dnUpdates.checkNow).
 *
 * Playwright n'est PAS une dépendance du projet (aucun package.json) : il est
 * emprunté au cache npx, comme smoke-exercises.js :
 *
 *   export NODE_PATH="C:/Users/fayne/AppData/Local/npm-cache/_npx/48b1ca104c3549f4/node_modules"
 *   node scripts/smoke-update.js
 *
 * Code de sortie 1 si une vérification échoue, 0 sinon.
 */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PORT = Number(process.env.SMOKE_UPDATE_PORT || 8898);
// 127.0.0.2 : adresse de bouclage (contexte sécurisé, donc service worker autorisé) que
// bootstrap.js ne reconnaît pas comme « live local » (il ne liste que localhost et 127.0.0.1).
const HOST = '127.0.0.2';
const ORIGIN = `http://${HOST}:${PORT}`;
const MIME = {
    '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.woff2': 'font/woff2',
    '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp',
    '.png': 'image/png', '.ico': 'image/x-icon'
};

const REAL_VERSION = (fs.readFileSync(path.join(ROOT, 'js', 'version.js'), 'utf8').match(/APP_VERSION = '([^']+)'/) || [])[1];
const CARD_COUNT = (fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8').match(/\.\/data\/cards\/[^'"]+\.webp/g) || []).length;

let versionOverride = null;
const stats = { cards: 0, zeus: 0 };

function startServer() {
    return new Promise((resolve, reject) => {
        const server = http.createServer((req, res) => {
            const url = decodeURIComponent(req.url.split('?')[0]);
            const file = path.join(ROOT, url === '/' ? 'index.html' : url);
            if (!file.startsWith(ROOT)) { res.writeHead(403); res.end('403'); return; }
            fs.readFile(file, (err, data) => {
                if (err) { res.writeHead(404); res.end('404'); return; }
                if (/^\/data\/cards\/[^/]+\.webp$/.test(url)) {
                    stats.cards++;
                    if (url.endsWith('/zeus.webp')) stats.zeus++;
                }
                if (url === '/js/version.js' && versionOverride) {
                    data = Buffer.from(data.toString('utf8').replace(/APP_VERSION = '[^']*'/, `APP_VERSION = '${versionOverride}'`), 'utf8');
                }
                // Même en-tête que GitHub Pages : sans updateViaCache:'none', version.js resterait 10 min en cache HTTP.
                res.writeHead(200, {
                    'Content-Type': MIME[path.extname(file)] || 'application/octet-stream',
                    'Cache-Control': 'max-age=600'
                });
                res.end(data);
            });
        });
        server.on('error', reject);
        server.listen(PORT, HOST, () => resolve(server));
    });
}

const failures = [];
function check(name, ok, detail = '') {
    console.log(`${ok ? '  ✔' : '  ✘'} ${name}${detail && !ok ? ' — ' + detail : ''}`);
    if (!ok) failures.push(name + (detail ? ' — ' + detail : ''));
}

// Les évaluations survivent mal à un rechargement de page : on réessaie.
async function retryEval(page, fn, arg, tries = 40) {
    let last;
    for (let i = 0; i < tries; i++) {
        try { return await page.evaluate(fn, arg); } catch (error) { last = error; await page.waitForTimeout(250); }
    }
    throw last;
}

async function waitFor(page, fn, arg, label, timeoutMs = 30000) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
        try { if (await page.evaluate(fn, arg)) return true; } catch (error) { /* page en cours de rechargement */ }
        await page.waitForTimeout(250);
    }
    console.log(`    (délai dépassé : ${label})`);
    return false;
}

const bannerVisible = () => {
    const el = document.getElementById('update-banner');
    return !!el && !el.hidden && getComputedStyle(el).display !== 'none';
};

const cacheKeys = async () => (await caches.keys()).sort();
const cacheSize = async (name) => (await (await caches.open(name)).keys()).length;

(async () => {
    let chromium;
    try {
        ({ chromium } = require('playwright'));
    } catch (error) {
        console.error('Playwright introuvable. Renseigne NODE_PATH vers le cache npx — voir l\u2019en-tête de ce fichier.');
        process.exit(2);
    }
    if (!REAL_VERSION || !CARD_COUNT) { console.error('Version ou liste de cartes introuvable.'); process.exit(2); }

    const server = await startServer();
    const browser = await chromium.launch();
    const pageErrors = [];

    // ---------------------------------------------------------------- scénario 1
    console.log('Scénario 1 : installation, détection, bandeau, mise à jour');
    versionOverride = null;
    const v1 = REAL_VERSION;
    const v2 = REAL_VERSION + '-test';
    const ctx1 = await browser.newContext({ viewport: { width: 400, height: 800 } });
    await ctx1.addInitScript(() => { window.__loadId = window.__loadId || Math.random().toString(36).slice(2); });
    const page = await ctx1.newPage();
    page.on('pageerror', (e) => pageErrors.push(String(e.message)));

    await page.goto(`${ORIGIN}/index.html`);
    await page.waitForFunction(() => typeof App !== 'undefined' && typeof UI !== 'undefined');
    const loadId1 = await page.evaluate(() => window.__loadId);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await waitFor(page, () => !!navigator.serviceWorker.controller, null, 'page contrôlée');
    const cardsAfterInstall = stats.cards;
    check('(a) installation sans aucune image de carte', cardsAfterInstall === 0, `${cardsAfterInstall} carte(s) servie(s)`);
    check('(a) cache versionné créé', (await page.evaluate(cacheKeys)).includes('dn-v' + v1));
    await page.waitForTimeout(2500);
    check('(a) pas de rechargement parasite à la première installation', (await page.evaluate(() => window.__loadId)) === loadId1);

    const warmed = await waitFor(page, async (n) => (await (await caches.open('dn-cards-r1')).keys()).length >= n, CARD_COUNT, 'réchauffage des cartes', 60000);
    check('(b) le réchauffage remplit le cache persistant des cartes', warmed, `${await page.evaluate(cacheSize, 'dn-cards-r1')}/${CARD_COUNT}`);
    const cardsAfterWarm = stats.cards;
    check('(b) l\u2019installation du cache versionné ne contient aucune carte', (await page.evaluate(async (name) =>
        (await (await caches.open(name)).keys()).filter((r) => /\/data\/cards\/[^/]+\.webp$/.test(r.url)).length, 'dn-v' + v1)) === 0);

    // Nouvelle version publiée : détection automatique (contrôle forcé, sans attendre 30 min).
    versionOverride = v2;
    await page.evaluate(() => { window.__marker = 'avant'; });
    await page.evaluate(() => window.dnUpdates.check(true));
    const shown = await waitFor(page, bannerVisible, null, 'bandeau de mise à jour');
    check('(c) nouvelle version détectée : bandeau affiché', shown);
    check('(c) sans rechargement de la page', (await page.evaluate(() => window.__marker)) === 'avant' && (await page.evaluate(() => window.APP_VERSION)) === v1);
    check('(c) le nouveau cache versionné est prêt, sans carte', (await page.evaluate(cacheKeys)).includes('dn-v' + v2)
        && (await page.evaluate(async (name) => (await (await caches.open(name)).keys()).filter((r) => /\.webp$/.test(r.url)).length, 'dn-v' + v2)) === 0);
    check('(f) l\u2019installation de la nouvelle version ne retélécharge aucune carte', stats.cards === cardsAfterWarm, `${stats.cards - cardsAfterWarm} carte(s)`);

    await page.evaluate(() => UI.showScreen('screen-game'));
    check('(d) bandeau caché pendant un exercice', !(await page.evaluate(bannerVisible)));
    await page.evaluate(() => UI.showScreen('screen-profiles'));
    check('(d) bandeau de retour sur un menu', await page.evaluate(bannerVisible));

    await page.click('.update-banner-btn');
    const upgraded = await waitFor(page, (v) => window.APP_VERSION === v, v2, 'rechargement sur la nouvelle version');
    check('(e) « Actualiser » charge la nouvelle version', upgraded);
    await page.waitForTimeout(500);
    const keysAfter = await retryEval(page, cacheKeys);
    check('(f) l\u2019ancien cache versionné est supprimé, les cartes sont conservées',
        !keysAfter.includes('dn-v' + v1) && keysAfter.includes('dn-v' + v2) && keysAfter.includes('dn-cards-r1'), keysAfter.join(', '));
    check('(f) les cartes ne sont pas retéléchargées par la mise à jour', stats.cards === cardsAfterWarm, `${stats.cards - cardsAfterWarm} carte(s)`);
    check('(f) le cache des cartes est intact', (await retryEval(page, cacheSize, 'dn-cards-r1')) >= CARD_COUNT);
    await ctx1.close();

    // ---------------------------------------------------------------- scénario 2
    console.log('Scénario 2 : migration des cartes d\u2019un ancien cache, via « Mettre à jour l\u2019application »');
    versionOverride = 'migr-1';
    const ctx2 = await browser.newContext({ viewport: { width: 400, height: 800 } });
    const page2 = await ctx2.newPage();
    page2.on('pageerror', (e) => pageErrors.push(String(e.message)));
    await page2.goto(`${ORIGIN}/index.html`);
    await page2.waitForFunction(() => typeof App !== 'undefined');
    await page2.evaluate(() => navigator.serviceWorker.ready);
    await waitFor(page2, () => !!navigator.serviceWorker.controller, null, 'page contrôlée');

    // Reconstitue l'état d'un appareil mis à jour depuis une version d'avant le cache persistant :
    // la carte est dans le cache versionné et il n'existe pas de cache des cartes.
    stats.zeus = 0;
    await page2.evaluate(async () => {
        await caches.delete('dn-cards-r1');
        const cache = await caches.open('dn-vmigr-1');
        await cache.put(`${location.origin}/data/cards/zeus.webp`, new Response('ancienne-image', { headers: { 'content-type': 'image/webp' } }));
    });

    versionOverride = 'migr-2';
    const outcome = await page2.evaluate(() => window.dnUpdates.checkNow());
    check('(g) « Mettre à jour l\u2019application » applique la nouvelle version', outcome === 'applying', String(outcome));
    const upgraded2 = await waitFor(page2, () => window.APP_VERSION === 'migr-2', null, 'rechargement sur migr-2');
    check('(g) la page est rechargée sur la nouvelle version', upgraded2);
    await page2.waitForTimeout(500);
    const migrated = await retryEval(page2, async () => {
        const cache = await caches.open('dn-cards-r1');
        const hit = await cache.match(`${location.origin}/data/cards/zeus.webp`);
        return hit ? await hit.text() : null;
    });
    check('(g) la carte de l\u2019ancien cache est reprise dans le cache persistant', migrated === 'ancienne-image', String(migrated));
    check('(g) sans la retélécharger', stats.zeus === 0, `${stats.zeus} requête(s)`);
    check('(g) l\u2019ancien cache versionné est supprimé', !(await retryEval(page2, cacheKeys)).includes('dn-vmigr-1'));
    await ctx2.close();

    // ---------------------------------------------------------------------- fin
    const realErrors = pageErrors.filter((m) => !/favicon|manifest/i.test(m));
    console.log('Erreurs JS de page : ' + (realErrors.length ? '\n - ' + realErrors.join('\n - ') : 'aucune'));
    await browser.close();
    server.close();

    const ok = failures.length === 0 && realErrors.length === 0;
    if (failures.length) console.log('\nÉchecs :\n - ' + failures.join('\n - '));
    console.log(ok ? 'SMOKE_UPDATE_OK' : 'SMOKE_UPDATE_FAILED');
    process.exit(ok ? 0 : 1);
})();
