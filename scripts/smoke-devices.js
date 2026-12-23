/*
 * smoke-devices.js — chaque écran de l'application sur les téléphones et
 * tablettes réels, debout et couchés, encoches et texte agrandi compris.
 *
 * Pour chaque couple écran × appareil :
 *   - rien ne dépasse en largeur ;
 *   - le bas de l'écran est atteignable en entier (rien sous les onglets ni
 *     sous la barre de gestes du téléphone) ;
 *   - aucun bouton n'en recouvre un autre, aucun n'est trop petit pour un doigt ;
 *   - l'en-tête est centré, rempli, et hors de l'encoche ;
 *   - l'accueil des profils montre sa version sans défiler ;
 *   - on arrive dans une rubrique (sauf le Grimoire) sans avoir à défiler.
 *
 * SMOKE_DEVICES_SHOTS=<dossier> enregistre les captures.
 * Même convention que smoke-ui.js (Playwright du cache npx). Attendu : SMOKE_DEVICES_OK.
 */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const PORT = Number(process.env.SMOKE_DEVICES_PORT || 8909);
const SHOTS = process.env.SMOKE_DEVICES_SHOTS;
// En local, bootstrap.js recharge la page une fois pour vider les caches : sous charge, ce
// rechargement tombait au milieu du test. Ce drapeau le lui fait croire déjà fait.
const sansRechargement = () => { try { sessionStorage.setItem('dn_local_sw_reset', '1'); } catch (e) { /* indisponible */ } };
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png' };

// Tailles en pixels CSS. bords = [haut, droite, bas, gauche] couverts par le système.
const APPAREILS = [
    { nom: 'iphone-se1', w: 320, h: 568 },
    { nom: 'fold-ferme', w: 344, h: 882, bords: [30, 0, 16, 0] },
    { nom: 'galaxy-s24-navigateur', w: 360, h: 620 },
    { nom: 'galaxy-s24', w: 360, h: 780, bords: [30, 0, 16, 0] },
    { nom: 'galaxy-s24-texte-130', w: 360, h: 780, texte: 1.3 },
    { nom: 'iphone-se3', w: 375, h: 667 },
    { nom: 'galaxy-s24-plus', w: 384, h: 784 },
    { nom: 'iphone-15', w: 393, h: 852, bords: [59, 0, 34, 0] },
    { nom: 'pixel-8', w: 412, h: 915, bords: [30, 0, 24, 0] },
    { nom: 'iphone-16-pro-max', w: 440, h: 956, bords: [62, 0, 34, 0] },
    { nom: 'tablette-7', w: 600, h: 1024 },
    { nom: 'fold-ouvert', w: 673, h: 841 },
    { nom: 'ipad-mini', w: 744, h: 1133, bords: [24, 0, 20, 0] },
    { nom: 'galaxy-tab', w: 800, h: 1280 },
    { nom: 'galaxy-tab-texte-130', w: 800, h: 1280, texte: 1.3 },
    { nom: 'ipad', w: 820, h: 1180, bords: [24, 0, 20, 0] },
    { nom: 'ipad-pro', w: 1024, h: 1366, bords: [24, 0, 20, 0] },
    { nom: 'iphone-se1-couche', w: 568, h: 320 },
    { nom: 'galaxy-s24-couche', w: 780, h: 360, bords: [0, 0, 16, 30] },
    { nom: 'iphone-15-couche', w: 852, h: 393, bords: [0, 59, 21, 59] },
    { nom: 'tablette-7-couchee', w: 1024, h: 600 },
    { nom: 'galaxy-tab-couchee', w: 1280, h: 800 },
    { nom: 'ipad-couche', w: 1180, h: 820, bords: [24, 0, 20, 0] }
];

// Écrans hors exercice : [nom, écran attendu, ouverture]
const ECRANS = [
    ['bienvenue', 'screen-onboarding', () => { UI.renderHeaderAvatar(null); UI.showScreen('screen-onboarding'); }],
    ['profils', 'screen-profiles', () => App.renderProfilesScreen()],
    ['personnaliser', 'screen-profile-customize', () => App.showProfileCustomize({ name: 'Maximilien' })],
    ['classes', 'screen-grades', async () => { App.applyVisualContext(); await App.loadGradesMenu(); UI.renderStreakBanner({ current: 5, best: 12, activeToday: true, playedToday: true }, false); }],
    ['accueil', 'screen-mode', () => App.openTab('home')],
    ['visite', 'screen-mode', async () => { await window.__niveau('cm2'); App.openTab('home'); }],
    ['classes-visite', 'screen-grades', () => App.loadGradesMenu()],
    ['retour-classe', 'screen-mode', () => App.resumeProfile()],
    ['lecons', 'screen-library', () => App.openTab('learn')],
    ['matieres', 'screen-themes', () => App.openTab('train')],
    ['sous-themes', 'screen-levels', () => { App.openTab('train'); document.querySelector('#themes-list .menu-card').click(); }],
    ['exercices', 'screen-exercises', () => document.querySelector('#levels-list .menu-card').click()],
    ['grimoire', 'screen-grimoire', () => App.openTab('grimoire')],
    ['moi', 'screen-me', () => App.openTab('me')],
    ['progression', 'screen-progress', () => App.showProgressScreen()],
    ['collection', 'screen-collection', () => App.showCollectionScreen()],
    ['quiz', 'screen-quiz-home', () => App.showQuizHome()],
    ['champions', 'screen-champion-setup', () => App.showChampionSetup()],
    ['code-parent', 'screen-parents-pin', () => App.openParentsGate('screen-me')],
    ['parents', 'screen-parents', () => App.showParentsDashboard()],
    ['programme', 'screen-parents-program', () => App.showProgramOverview()],
    ['mode-emploi', 'screen-parents-guide', () => App.showGuide('screen-parents')]
];

// Un exercice par forme d'interaction, plus une leçon
const JEUX = {
    cp: ['add-1', 'cp-suites-nombres', 'cp-ligne-numerique-0-100', 'cp-geo-quadrillage', 'cp-lesson-solides'],
    ce1: ['ce1-sciences-tap-plante', 'ce1-geo-deplacements-quadrillage', 'ce1-geo-carte-regions'],
    ce2: ['ce2-anglais-memoire', 'ce2-geo-symetrie-pratique', 'ce2-anglais-lire-carte'],
    cm1: ['cm1-geo-carte-asie-pays', 'cm1-frac-build', 'cm1-geo-angle-classify', 'cm1-geo-angle-measure', 'cm1-geo-construction-compas', 'cm1-geo-classement-formes', 'cm1-anglais-dictee', 'cm1-anglais-ordre-mots', 'cm1-emc-appariement'],
    cm2: ['cm2-place-value-milliards', 'cm2-tableau-double-entree', 'cm2-sciences-digestion-circulation']
};

const erreurs = [];
let verifies = 0;

const serveur = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    const file = path.join(ROOT, url === '/' ? 'index.html' : url);
    if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
    fs.readFile(file, (err, data) => {
        res.writeHead(err ? 404 : 200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
        res.end(err ? '404' : data);
    });
});

// Exécutée dans la page : la liste des défauts visibles
const examiner = async (bords) => {
    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
    // L'écran arrive en glissant : on mesure une fois posé (les animations sans fin sont ignorées)
    document.getAnimations().forEach((a) => { try { a.finish(); } catch (e) { /* boucle infinie */ } });
    const [haut, droite, bas, gauche] = bords;
    const d = [], boite = (e) => e.getBoundingClientRect();
    const nomDe = (e) => (e.getAttribute('aria-label') || e.textContent || e.id || e.className).trim().replace(/\s+/g, ' ').slice(0, 28);
    const visible = (e) => { const r = boite(e); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
    const ecran = document.querySelector('.screen.active, .screen.active--back'), tete = document.querySelector('#app > header');
    ecran.scrollTop = 0;

    if (document.documentElement.scrollWidth > innerWidth) d.push('page trop large');
    if (ecran.scrollWidth > ecran.clientWidth + 1) d.push(`contenu trop large de ${ecran.scrollWidth - ecran.clientWidth} px`);

    // Boutons : ni superposés, ni minuscules (les zones de dessin ont leurs propres règles)
    const boutons = [...document.querySelectorAll('#app button, #app input, #app a[href]')].filter((e) => visible(e) && (ecran.contains(e) || tete.contains(e)) && !e.closest('svg, .u-hidden'));
    const boites = boutons.map(boite);
    boutons.forEach((e, i) => {
        const r = boites[i];
        if (r.height < (e.closest('.accent-row') ? 32 : 38) || r.width < 26) d.push(`trop petit : ${nomDe(e)} (${Math.round(r.width)}×${Math.round(r.height)})`);
        if (r.left < gauche - 1 || r.right > innerWidth - droite + 1) { if (!e.closest('.menu-jumpbar')) d.push(`hors écran : ${nomDe(e)}`); }
        if (tete.contains(e) && r.top < haut - 1) d.push(`sous l'encoche : ${nomDe(e)}`);
        for (let j = i + 1; j < boutons.length; j++) {
            if (e.contains(boutons[j]) || boutons[j].contains(e) || tete.contains(e) !== tete.contains(boutons[j])) continue;
            // Debout, l'énoncé défile derrière le clavier collé en bas : normal, tant qu'il reste atteignable
            if (innerHeight > innerWidth && !e.closest('.keyboard-container') !== !boutons[j].closest('.keyboard-container')) continue;
            const s = boites[j], l = Math.min(r.right, s.right) - Math.max(r.left, s.left), h = Math.min(r.bottom, s.bottom) - Math.max(r.top, s.top);
            if (l > 2 && h > 2) d.push(`se recouvrent : ${nomDe(e)} / ${nomDe(boutons[j])}`);
        }
    });

    // En-tête
    const titre = document.getElementById('app-title'), avatar = document.getElementById('header-avatar'), barre = document.getElementById('tab-bar');
    if (!avatar.textContent.trim() && !avatar.querySelector('img')) d.push('rond vide dans l\'en-tête');
    const img = avatar.querySelector('img');
    if (img && img.complete && !img.naturalWidth) d.push('image d\'en-tête introuvable');
    const enTete = !barre.hidden && getComputedStyle(barre).position !== 'fixed';
    const groupe = boite(titre.parentElement), centre = (Math.min(boite(avatar).left, boite(titre).left) + boite(titre).right) / 2;
    const serre = [...tete.children].some((c) => c !== titre.parentElement && visible(c) && !c.contains(titre) && c !== barre && boite(c).width > (innerWidth - groupe.width) / 2 - 40);
    if (!enTete && !serre && Math.abs(centre - (innerWidth + gauche - droite) / 2) > 10) d.push(`titre décentré de ${Math.round(centre - innerWidth / 2)} px`);

    // Exercice : de quoi répondre est visible sans défiler
    if (ecran.id === 'screen-game') {
        const clavier = document.querySelector('.keyboard-container');
        // Ce que l'enfant tape reste sous ses yeux (derrière le clavier ou sous le bord : défaut)
        const saisie = [ecran.querySelector('.audio-spelling-slots'), document.getElementById('user-answer')].find((e) => e && visible(e));
        if (saisie && visible(clavier)) {
            const k = boite(clavier), r = boite(saisie);
            const limite = k.left < r.right && r.left < k.right ? k.top : innerHeight - bas;
            if (r.bottom - limite > 4) d.push(`saisie cachée de ${Math.round(r.bottom - limite)} px`);
            const texte = ecran.querySelector('.math-formula');
            if (texte && visible(texte) && r.left < boite(texte).right && boite(texte).bottom - r.top > 6) d.push(`énoncé caché par la réponse de ${Math.round(boite(texte).bottom - r.top)} px`);
            if (texte && texte.scrollWidth > texte.clientWidth + 1) d.push('énoncé plus large que son cadre');
        }
        const tableau = ecran.querySelector('.data-table-scroll');
        const reponse = document.getElementById('user-answer');
        const couvert = tableau && visible(reponse) ? boite(tableau).bottom - boite(reponse).top : 0;
        if (couvert > 2) d.push(`tableau caché par la réponse de ${Math.round(couvert)} px`);
        if (tableau && tableau.scrollWidth > tableau.clientWidth + 1) d.push(`tableau coupé de ${tableau.scrollWidth - tableau.clientWidth} px`);
        const quoi = visible(clavier) ? clavier : [...ecran.querySelectorAll('svg')].filter(visible).sort((x, y) => boite(y).height - boite(x).height)[0];
        const bout = quoi && boite(quoi).bottom - (innerHeight - bas);
        if (bout > 1) d.push(`${quoi === clavier ? 'clavier' : 'dessin'} hors de vue de ${Math.round(bout)} px`);
        const enonce = document.getElementById('math-problem');
        if (visible(clavier) && boite(clavier).left < boite(enonce).right && boite(clavier).top - boite(enonce).top < 100) d.push('énoncé presque caché par le clavier');
    }

    // À l'arrivée dans une rubrique, tout se voit sans défiler (le Grimoire, 266 cartes, est à part)
    // Exemptés : texte agrandi à 130 %, et la page Moi sur le plus petit écran (320 × 568).
    const sansDefiler = ['screen-grades', 'screen-mode', 'screen-library', 'screen-themes', 'screen-me'].includes(ecran.id)
        && !document.documentElement.style.fontSize && !(ecran.id === 'screen-me' && innerWidth < 350 && innerHeight < 600);
    if (sansDefiler) {
        const reste = ecran.scrollHeight - ecran.clientHeight;
        if (reste > 2) d.push(`il faut défiler de ${reste} px à l'arrivée`);
    }

    // Le bas de l'écran se voit en entier
    const limite = !barre.hidden && !enTete ? boite(barre).top : innerHeight - bas;
    const dernier = () => Math.max(...[...ecran.querySelectorAll('*')].filter((e) => !e.children.length && e.textContent.trim() && visible(e) && !e.closest('svg')).map((e) => boite(e).bottom));
    if (ecran.id === 'screen-profiles' && innerHeight >= 600 && dernier() > limite + 1) d.push(`la version demande de défiler (${Math.round(dernier() - limite)} px)`);
    ecran.scrollTop = ecran.scrollHeight;
    if (dernier() > limite + 1) d.push(`bas coupé de ${Math.round(dernier() - limite)} px`);
    if (!barre.hidden && !enTete) barre.querySelectorAll('.tab-label').forEach((l) => { if (boite(l).bottom > innerHeight - bas + 1) d.push('onglet sous la barre de gestes'); });
    ecran.scrollTop = 0;
    return [...new Set(d)].slice(0, 6);
};

async function appareil(browser, a) {
    const bords = a.bords || [0, 0, 0, 0];
    const contexte = await browser.newContext({ viewport: { width: a.w, height: a.h }, hasTouch: true });
    const page = await contexte.newPage();
    const dire = (m) => erreurs.push(`${a.nom} / ${m}`);
    page.on('pageerror', (e) => dire(`erreur JS ${e.message}`));
    if (a.bords) {
        const cdp = await contexte.newCDPSession(page);
        const [top, right, bottom, left] = bords;
        await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top, right, bottom, left } });
    }
    await page.addInitScript(sansRechargement);
    await page.goto(`http://localhost:${PORT}/`);
    await page.waitForTimeout(1500); // bootstrap.js recharge une fois en local
    await page.waitForFunction(() => window.App && window.Storage && window.UI);
    await page.evaluate(async (texte) => {
        if (texte) document.documentElement.style.fontSize = `${texte * 100}%`;
        ['Zoé', 'Tom', 'Maximilien'].forEach((n) => Storage.addProfile(n));
        Storage.setCurrentUser('Maximilien');
        Storage.addCoins(12345);
        Storage.recordDailyActivity(3);
        Storage.setPreference('reduced_motion', true);
        App.applyPreferences();
        window.__niveau = async (id) => App.loadGrade((await App.fetchJson('data/index.json')).grades.find((g) => g.id === id));
        window.__jeu = async (id) => {
            for (const s of App.state.currentGrade.subjects) for (const t of s.subthemes) {
                const e = (t.exercises || []).find((x) => x.id === id), l = (t.lessons || []).find((x) => x.id === id);
                if (!e && !l) continue;
                App.state.currentSubject = s; App.state.currentTheme = t;
                if (!e) { App.startLesson(l); return true; }
                // Tirage fixe d'un passage à l'autre. Pour le tableau, on retient le cas le plus
                // chargé : réponse à taper et quatre lignes.
                const hasard = Math.random;
                for (let essai = 1; essai <= 60; essai++) {
                    let g = essai * 7919;
                    Math.random = () => { g = (g * 16807) % 2147483647; return g / 2147483647; };
                    try { await App.startExercise(e); } finally { Math.random = hasard; }
                    const lignes = document.querySelectorAll('#screen-game .data-table-grid tbody tr').length;
                    if (!lignes || (lignes >= 4 && document.querySelector('.key-ok-wide'))) return true;
                }
                throw new Error(`${id} : aucun tirage à taper avec quatre lignes`);
            }
            return false;
        };
        await document.fonts.load('16px Lexend');
        await window.__niveau('ce1');
        const exos = App.state.currentGrade.subjects[0].subthemes[0].exercises;
        [10, 5, 2].forEach((note, i) => exos[i] && Storage.saveRecord('ce1', exos[i].id, note, 10));
    }, a.texte);

    const juger = async (nom) => {
        verifies++;
        (await page.evaluate(examiner, bords)).forEach((d) => dire(`${nom} : ${d}`));
        if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${a.nom}-${nom}.png`) });
    };
    for (const [nom, id, ouvrir] of ECRANS) {
        await page.evaluate(ouvrir);
        const la = await page.waitForFunction((x) => document.querySelector('.screen.active, .screen.active--back')?.id === x, id, { timeout: 5000 }).then(() => true, () => false);
        if (la) await juger(nom); else dire(`${nom} : écran non atteint`);
    }
    for (const [niveau, ids] of Object.entries(JEUX)) {
        await page.evaluate((n) => window.__niveau(n), niveau);
        for (const id of ids) {
            if (await page.evaluate((x) => window.__jeu(x), id)) await juger(id); else dire(`${id} : introuvable`);
        }
    }
    await contexte.close();
}

(async () => {
    await new Promise((resolve, reject) => { serveur.on('error', reject); serveur.listen(PORT, resolve); });
    const browser = await chromium.launch();
    const file = [...APPAREILS];
    const ouvrier = async () => { for (let a; (a = file.shift());) await appareil(browser, a).catch((e) => erreurs.push(`${a.nom} : ${e.message.split('\n')[0]}`)); };
    await Promise.all(Array.from({ length: 6 }, ouvrier));
    await browser.close(); serveur.close();
    erreurs.forEach((e) => console.log('✗ ' + e));
    console.log(`${APPAREILS.length} appareils, ${verifies} écrans regardés, ${erreurs.length} défauts`);
    const ok = !erreurs.length && verifies > 0;
    console.log(ok ? 'SMOKE_DEVICES_OK' : 'SMOKE_DEVICES_FAILED');
    process.exit(ok ? 0 : 1);
})();
