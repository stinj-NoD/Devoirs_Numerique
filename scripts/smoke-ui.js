/*
 * smoke-ui.js — ce que l'enfant voit et touche, contrôlé dans un vrai navigateur.
 *
 * Vérifie, sur téléphone clair, téléphone sombre et ordinateur :
 *   - aucun écran ne déborde en largeur, aucun bouton visible sans nom ;
 *   - le titre et le sous-titre d'une leçon sont lisibles (contraste ≥ 4,5) ;
 *   - la leçon précède la liste des autres leçons ;
 *   - le clavier physique répond comme le clavier affiché ;
 *   - la touche virgule est absente au CP et présente au CM1 ;
 *   - data-bundle.js n'est PAS chargé en ligne, mais l'est en file:// ;
 *   - chaque exercice des 5 niveaux est lisible (contraste ≥ 4,5) et tient en
 *     largeur sur téléphone, en thème clair et sombre ;
 *   - le menu à onglets tient sur dix formats d'écran, de 320 à 2560 px ;
 *   - l'anglais est dit par une voix anglaise, ou écrit s'il n'y en a pas ;
 *   - l'application démarre et joue sans réseau, une fois installée.
 *
 * Même convention que smoke-exercises.js (Playwright du cache npx).
 * Attendu : SMOKE_UI_OK.
 */
'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const { chromium } = require('playwright');

const ROOT = path.join(__dirname, '..');
const PORT = Number(process.env.SMOKE_UI_PORT || 8907);
// En local, bootstrap.js recharge la page une fois pour vider les caches : sous charge, ce
// rechargement tombait au milieu du test. Ce drapeau le lui fait croire déjà fait.
const sansRechargement = () => { try { sessionStorage.setItem('dn_local_sw_reset', '1'); } catch (e) { /* indisponible */ } };
const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png' };
const erreurs = [];
let verifies = 0;
const verifier = (ok, message) => { verifies++; if (!ok) erreurs.push(message); };

const serveur = http.createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    const file = path.join(ROOT, url === '/' ? 'index.html' : url);
    if (!file.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
    fs.readFile(file, (err, data) => {
        res.writeHead(err ? 404 : 200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
        res.end(err ? '404' : data);
    });
});

// Exécutées dans la page
const ouvrirNiveau = async (id) => {
    const index = await App.fetchJson('data/index.json');
    await App.loadGrade(index.grades.find((g) => g.id === id));
};
const demarrer = async (id) => {
    for (const s of App.state.currentGrade.subjects) for (const t of s.subthemes) {
        const e = (t.exercises || []).find((x) => x.id === id), l = (t.lessons || []).find((x) => x.id === id);
        if (!e && !l) continue;
        App.state.currentSubject = s; App.state.currentTheme = t;
        if (e) await App.startExercise(e); else App.startLesson(l);
        return true;
    }
    return false;
};
const inspecter = () => {
    const visible = (e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
    return {
        debord: document.documentElement.scrollWidth - innerWidth,
        sansNom: [...document.querySelectorAll('button')].filter((b) => visible(b) && !(b.getAttribute('aria-label') || b.textContent).trim()).length
    };
};
// Contraste réel : premier fond opaque trouvé en remontant (dégradé : première couleur)
const contraste = (selecteur) => {
    const e = document.querySelector(selecteur); if (!e) return 0;
    const lire = (s) => (s.match(/rgba?\([^)]+\)/) || [''])[0].match(/[\d.]+/g)?.map(Number);
    const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
    let n = e, fond = null;
    while (n && !fond) {
        const st = getComputedStyle(n);
        for (const v of [st.backgroundColor, st.backgroundImage]) { const c = lire(v); if (c && (c[3] === undefined || c[3] > 0.9)) fond = c; }
        n = n.parentElement;
    }
    const a = lum(lire(getComputedStyle(e).color)), b = lum(fond || [255, 255, 255]);
    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
};

async function parcours(browser, { nom, width, height, sombre }) {
    const contexte = await browser.newContext({ viewport: { width, height } });
    const page = await contexte.newPage();
    page.on('pageerror', (e) => erreurs.push(`${nom} : erreur JS ${e.message}`));
    await page.addInitScript(sansRechargement);
    await page.goto(`http://localhost:${PORT}/`);
    // En local, bootstrap.js recharge la page une fois : attendre que ce soit fait.
    await page.waitForTimeout(1500);
    await page.waitForFunction(() => window.App && window.Storage && window.UI);
    await page.evaluate((d) => { Storage.addProfile('Test'); Storage.setCurrentUser('Test'); Storage.setPreference('dark_mode', d); App.applyPreferences(); }, sombre);

    const ecran = async (libelle) => {
        const r = await page.evaluate(inspecter);
        verifier(r.debord <= 0, `${nom} / ${libelle} : déborde de ${r.debord} px`);
        verifier(r.sansNom === 0, `${nom} / ${libelle} : ${r.sansNom} bouton(s) sans nom`);
        if (process.env.SMOKE_UI_SHOTS) {
            await page.waitForTimeout(400);
            await page.screenshot({ path: path.join(process.env.SMOKE_UI_SHOTS, `${nom}-${libelle}.png`) });
        }
    };

    await page.evaluate(() => App.loadGradesMenu()); await ecran('1-classes');
    await page.evaluate(ouvrirNiveau, 'cp'); await ecran('2-parcours');
    await page.evaluate(() => App.showProgressScreen()); await ecran('3-progression');
    await page.evaluate(() => App.showGrimoire()); await page.waitForTimeout(300); await ecran('4-grimoire');

    verifier(await page.evaluate(demarrer, 'cp-lesson-solides'), 'leçon témoin absente'); await ecran('5-lecon');
    for (const s of ['.lesson-card-title', '.lesson-card-subtitle', '.lesson-chip']) {
        const c = await page.evaluate(contraste, s);
        verifier(c >= 4.5, `${nom} : ${s} contraste ${c.toFixed(1)} (4,5 attendu)`);
    }
    verifier(await page.evaluate(() => {
        const corps = document.querySelector('.lesson-card-body'), liste = document.querySelector('.lesson-outline');
        return !!corps && !!liste && !!(corps.compareDocumentPosition(liste) & Node.DOCUMENT_POSITION_FOLLOWING);
    }), `${nom} : la liste des leçons passe avant la leçon`);

    await page.evaluate(demarrer, 'add-1'); await ecran('6-calcul');
    const fond = await page.evaluate(() => getComputedStyle(document.querySelector('.exercise-surface--formula')).backgroundImage);
    verifier(!sombre || !fond.includes('255, 255, 255'), `${nom} : cadre blanc autour du calcul`);
    verifier(await page.locator('.key-comma').count() === 0, `${nom} : virgule affichée au CP`);
    // Réponse juste, tapée au clavier physique
    const avant = await page.evaluate(() => App.state.currentQuestion);
    const attendu = await page.evaluate(() => String(App.state.problemData.answer));
    await page.keyboard.type('9'); await page.keyboard.press('Backspace'); await page.keyboard.type(attendu);
    const saisi = await page.evaluate(() => document.getElementById('user-answer').textContent.trim());
    verifier(saisi === attendu, `${nom} : clavier physique, « ${saisi} » saisi au lieu de « ${attendu} »`);
    await page.keyboard.press('Enter');
    const passe = await page.waitForFunction((n) => App.state.currentQuestion > n, avant, { timeout: 5000 }).then(() => true, () => false);
    verifier(passe, `${nom} : Entrée ne valide pas la réponse`);
    verifier(await page.evaluate(() => App.state.score) >= 1, `${nom} : bonne réponse au clavier non comptée`);

    // QCM : la touche « n » choisit la n-ième réponse
    await page.evaluate(demarrer, 'cp-suites-nombres'); await ecran('7-qcm');
    const ecart = await page.evaluate(() => {
        const c = document.querySelector('.factual-card').getBoundingClientRect(), z = document.querySelector('.game-zone').getBoundingClientRect();
        return Math.abs((c.left + c.right) - (z.left + z.right)) / 2;
    });
    verifier(ecart <= 2, `${nom} : carte de question décentrée de ${Math.round(ecart)} px`);
    const q = await page.evaluate(() => ({ n: App.state.currentQuestion, rang: [...document.querySelectorAll('#keyboard-num .key')].findIndex((k) => k.dataset.val === String(App.state.problemData.answer)) }));
    const score = await page.evaluate(() => App.state.score);
    await page.keyboard.press(String(q.rang + 1));
    const choisi = await page.waitForFunction((n) => App.state.currentQuestion > n, q.n, { timeout: 5000 }).then(() => true, () => false);
    verifier(choisi && await page.evaluate(() => App.state.score) === score + 1, `${nom} : touche ${q.rang + 1} sans effet sur le QCM`);

    // Fin de série : le titre et le score restent lisibles dans les deux thèmes
    for (let i = 0; i < 15 && await page.evaluate(() => document.querySelector('.screen.active').id === 'screen-game'); i++) {
        const etat = await page.evaluate(() => ({ n: App.state.currentQuestion, rang: [...document.querySelectorAll('#keyboard-num .key')].findIndex((k) => k.dataset.val === String(App.state.problemData.answer)) }));
        await page.keyboard.press(String(etat.rang + 1));
        await page.waitForFunction((n) => App.state.currentQuestion > n || document.querySelector('.screen.active').id !== 'screen-game', etat.n, { timeout: 5000 }).catch(() => {});
    }
    verifier(await page.evaluate(() => document.querySelector('.screen.active').id) === 'screen-results', `${nom} : la série ne se termine pas`);
    await ecran('7b-resultat');
    for (const s of ['#result-title', '#result-lead', '#result-score']) {
        const c = await page.evaluate(contraste, s);
        verifier(c >= 4.5, `${nom} : ${s} contraste ${c.toFixed(1)} (4,5 attendu)`);
    }

    verifier(await page.evaluate(() => {
        document.querySelectorAll('.confetti').forEach((c) => c.remove());
        Storage.setPreference('quiet_mode', true); UI.launchCelebration();
        const n = document.querySelectorAll('.confetti').length;
        Storage.setPreference('quiet_mode', false);
        return n;
    }) === 0, `${nom} : confettis en mode sans distraction`);

    await page.evaluate(ouvrirNiveau, 'cm1');
    await page.evaluate(demarrer, 'cm1-additions-de-tete');
    verifier(await page.locator('.key-comma').count() === 1, `${nom} : virgule absente au CM1`);
    await page.evaluate(ouvrirNiveau, 'cm2');
    await page.evaluate(demarrer, 'cm2-sciences-digestion-circulation'); await ecran('8-qcm-long');
    await page.evaluate(ouvrirNiveau, 'ce1');
    await page.evaluate(demarrer, 'ce1-geo-deplacements-quadrillage'); await ecran('9-quadrillage');

    // On juge la page finale : le rechargement forcé du mode développement coupe
    // des lectures en cours, ce qui déclenche (à raison) le repli sur le bundle.
    verifier(await page.evaluate(() => !window.DataBundle), `${nom} : data-bundle.js chargé en ligne`);
    await contexte.close();
}

async function fichierLocal(browser) {
    const page = await (await browser.newContext()).newPage();
    page.on('pageerror', (e) => erreurs.push(`file:// : erreur JS ${e.message}`));
    await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href);
    await page.waitForFunction(() => window.App && window.Storage && window.UI);
    await page.evaluate(() => { Storage.addProfile('Test'); Storage.setCurrentUser('Test'); });
    await page.evaluate(ouvrirNiveau, 'cm2');
    verifier(await page.evaluate(() => App.state.currentGrade.subjects.length) > 0, 'file:// : niveau CM2 vide');
    verifier(await page.evaluate(demarrer, 'cm2-emc-nationalite-citoyennete'), 'file:// : exercice introuvable (bundle périmé ?)');
    verifier(await page.evaluate(() => !!App.state.problemData), 'file:// : exercice non démarré');
    verifier(await page.evaluate(() => document.fonts.load('16px Lexend').then((f) => f.length > 0, () => false)), 'file:// : police absente');
}

// Tous les exercices d'un niveau, sur téléphone : aucun débordement, aucun texte
// sous 4,5 de contraste, dans les deux thèmes.
async function lisibilite(browser, rang) {
    const contexte = await browser.newContext({ viewport: { width: 375, height: 740 } });
    const page = await contexte.newPage();
    await page.addInitScript(sansRechargement);
    await page.goto(`http://localhost:${PORT}/`);
    await page.waitForTimeout(1500);
    await page.waitForFunction(() => window.App && window.Storage && window.UI);
    for (const sombre of [false, true]) {
        const r = await page.evaluate(async ([rang, sombre]) => {
            if (!Storage.getCurrentUser()) { Storage.addProfile('Test'); Storage.setCurrentUser('Test'); }
            Storage.setPreference('dark_mode', sombre); App.applyPreferences();
            const index = await App.fetchJson('data/index.json');
            await App.loadGrade(index.grades[rang]);
            const couleurs = (s) => (s.match(/(?:rgba?|color\(srgb)[^)]*\)/g) || []).map((c) => {
                const v = c.replace('srgb', '').match(/[\d.]+/g).map(Number);
                return c.startsWith('color') ? v.map((x, i) => (i < 3 ? x * 255 : x)) : v;
            });
            const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
            const defauts = new Map(); let testes = 0;
            const noter = (cle, id) => { if (!defauts.has(cle)) defauts.set(cle, id); };
            for (const s of App.state.currentGrade.subjects) for (const t of s.subthemes) for (const e of t.exercises || []) {
                App.state.currentSubject = s; App.state.currentTheme = t;
                await App.startExercise(e); testes++;
                if (document.documentElement.scrollWidth > innerWidth) noter('débordement horizontal', e.id);
                for (const el of document.querySelectorAll('#screen-game *')) {
                    if (el.closest('svg') || el.disabled) continue;
                    if (![...el.childNodes].some((n) => n.nodeType === 3 && /[\p{L}\d]/u.test(n.textContent))) continue;
                    const boite = el.getBoundingClientRect(); if (boite.width < 4 || boite.height < 4) continue;
                    let n = el, fond = null;
                    while (n && !fond) {
                        const st = getComputedStyle(n);
                        fond = [...couleurs(st.backgroundImage), ...couleurs(st.backgroundColor)].find((c) => c[3] === undefined || c[3] > 0.9);
                        n = n.parentElement;
                    }
                    const a = lum(couleurs(getComputedStyle(el).color)[0]), b = lum(fond || [255, 255, 255]);
                    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
                    if (ratio < 4.5) noter(`contraste ${ratio.toFixed(1)} sur « ${el.className || el.tagName} »`, e.id);
                }
            }
            return { niveau: index.grades[rang].id, testes, defauts: [...defauts] };
        }, [rang, sombre]);
        verifier(r.testes > 100, `lisibilité ${r.niveau} : ${r.testes} exercices seulement`);
        verifier(!r.defauts.length, r.defauts.map(([cle, id]) => `${r.niveau} ${sombre ? 'sombre' : 'clair'} : ${cle} (ex. ${id})`).join('\n  '));
    }
    await contexte.close();
}

// Anglais : la question est dite en anglais, jamais par une voix française.
async function ecouteAnglais(browser) {
    for (const [voix, attendu] of [['en-GB', true], ['fr-FR', false]]) {
        const contexte = await browser.newContext({ viewport: { width: 375, height: 740 } });
        await contexte.addInitScript((lang) => {
            window.__dits = [];
            window.SpeechSynthesisUtterance = function (text) { this.text = text; };
            Object.defineProperty(window, 'speechSynthesis', { value: {
                getVoices: () => [{ lang, name: lang === 'en-GB' ? 'Sonia' : 'Hortense', localService: true }],
                speak: (u) => window.__dits.push({ text: u.text, lang: u.lang, voix: u.voice && u.voice.lang }), cancel() {}, addEventListener() {}
            } });
        }, voix);
        const page = await contexte.newPage();
        page.on('pageerror', (e) => erreurs.push(`anglais (${voix}) : erreur JS ${e.message}`));
        await page.addInitScript(sansRechargement);
        await page.goto(`http://localhost:${PORT}/`);
        await page.waitForTimeout(1500);
        await page.waitForFunction(() => window.App && window.Storage && window.UI);
        await page.evaluate(() => { Storage.addProfile('Test'); Storage.setCurrentUser('Test'); });
        await page.evaluate(ouvrirNiveau, 'cp');
        await page.evaluate(() => { window.__dits = []; });
        await page.evaluate(demarrer, 'cp-anglais-animaux');
        await page.waitForTimeout(500);
        const mot = await page.evaluate(() => App.state.problemData.data.audio.text);
        const dits = await page.evaluate(() => window.__dits);
        if (attendu) {
            verifier(dits.length === 1 && dits[0].text === mot && dits[0].voix === 'en-GB', `anglais : question non dite (${JSON.stringify(dits)})`);
            await page.locator('.factual-listen-btn').nth(1).click();
            // L'app dit aussi un blanc au premier toucher (déblocage du son sur iOS) : on ne compte que le mot.
            verifier(await page.evaluate((m) => window.__dits.filter((d) => d.text === m).length, mot) === 2, 'anglais : « Lentement » ne dit rien');
        } else {
            verifier(dits.length === 0, 'anglais : lu par une voix française');
            verifier((await page.locator('.factual-listen-text').textContent()).includes(mot), 'anglais : sans voix, le mot doit être écrit');
        }
        await page.evaluate(() => { window.__dits = []; });
        await page.evaluate(demarrer, 'cp-lesson-anglais-animaux');
        const mots = page.locator('.lesson-listen-item');
        verifier(await mots.count() === 10, 'anglais : mots de la leçon absents');
        if (attendu) {
            await mots.first().click();
            verifier((await page.evaluate(() => window.__dits[0] || {})).text === 'cat', 'anglais : le mot de la leçon ne se dit pas');
        } else verifier(await mots.first().isDisabled(), 'anglais : bouton actif sans voix');
        if (process.env.SMOKE_UI_SHOTS) await page.screenshot({ path: path.join(process.env.SMOKE_UI_SHOTS, `anglais-${voix}.png`) });
        await contexte.close();
    }
}

// Menu à onglets : du petit téléphone au grand écran, chaque rubrique est
// visible, entière, touchable et mène au bon écran.
const FORMATS = [[320, 568], [375, 740], [430, 932], [568, 320], [844, 390], [700, 900], [820, 1180], [1180, 820], [1440, 900], [2560, 1300]];
async function navigation(browser, sombre) {
    const contexte = await browser.newContext({ viewport: { width: 375, height: 740 } });
    const page = await contexte.newPage();
    const theme = sombre ? 'sombre' : 'clair';
    page.on('pageerror', (e) => erreurs.push(`menu (${theme}) : erreur JS ${e.message}`));
    await page.addInitScript(sansRechargement);
    await page.goto(`http://localhost:${PORT}/`);
    await page.waitForTimeout(1500);
    await page.waitForFunction(() => window.App && window.Storage && window.UI);
    await page.evaluate((d) => { Storage.addProfile('Maximilien'); Storage.setCurrentUser('Maximilien'); Storage.addCoins(12345); Storage.setPreference('dark_mode', d); Storage.setPreference('reduced_motion', true); App.applyPreferences(); }, sombre);
    const actif = () => page.evaluate(() => document.querySelector('.screen.active, .screen.active--back').id);

    // Sans classe choisie : « Apprendre » la demande, puis reprend sa route
    await page.evaluate(() => App.loadGradesMenu());
    await page.click('[data-tab="learn"]');
    await page.waitForTimeout(150);
    verifier(await actif() === 'screen-grades', `menu (${theme}) : Apprendre sans classe`);
    const allume = () => page.evaluate(() => document.querySelector('.tab[aria-current]')?.dataset.tab);
    await page.waitForFunction(() => document.querySelector('.tab[aria-current]')?.dataset.tab === 'learn', null, { timeout: 5000 }).catch(() => {});
    verifier(await allume() === 'learn', `menu (${theme}) : sans classe, l'onglet touché ne s'allume pas (${await allume()})`);
    await page.locator('#grades-list .menu-card').nth(1).click();
    await page.waitForFunction(() => document.querySelector('.screen.active')?.id === 'screen-library', null, { timeout: 5000 }).catch(() => {});
    verifier(await actif() === 'screen-library', `menu (${theme}) : la classe choisie ne mène pas aux leçons`);

    // La classe est retenue : on relance l'application, l'enfant reprend dans la sienne, même après une visite
    const classe = () => page.evaluate(() => `${Storage.getCurrentUser()} ${App.state.currentGrade?.gradeId}`);
    const relancer = async () => {
        await page.evaluate(() => Storage.setPreference('onboarding_seen', true));
        await page.reload();
        await page.waitForFunction(() => document.querySelector('.screen.active')?.id === 'screen-mode', null, { timeout: 8000 }).catch(() => {});
        verifier(await actif() === 'screen-mode' && await classe() === 'Maximilien ce1', `menu (${theme}) : relancé, ${await actif()} ${await classe()}`);
    };
    await relancer();
    await page.click('#btn-back');
    await page.waitForFunction(() => document.querySelector('.screen.active--back, .screen.active')?.id === 'screen-grades' && document.querySelectorAll('#grades-list .menu-card').length === 5);
    verifier(await page.locator('#grades-list .is-mine').count() === 1, `menu (${theme}) : sa classe n'est pas repérée`);
    await page.locator('#grades-list .menu-card').nth(4).click();
    await page.waitForFunction(() => App.state.currentGrade?.gradeId === 'cm2');
    await page.locator('.visit-bar button').first().waitFor();
    for (const s of ['.visit-bar button:first-child', '.visit-bar button:last-child']) verifier(await page.evaluate(contraste, s) >= 4.5, `menu (${theme}) : ${s} peu lisible`);
    await relancer();
    await page.evaluate(async () => App.loadGrade((await App.fetchJson('data/index.json')).grades[2]));
    await page.locator('.visit-bar button').last().click();
    verifier(await page.evaluate(() => Storage.getProfileGrade()) === 'ce2', `menu (${theme}) : « C'est ma classe » sans effet`);
    await page.evaluate(async () => { Storage.setProfileGrade('ce1'); await App.resumeProfile(); });

    // Cartes : toucher la mer entre plusieurs îles agrandit la carte, toucher un pays y écrit son nom
    if (!sombre) {
        await page.evaluate(ouvrirNiveau, 'cm1');
        await page.evaluate(demarrer, 'cm1-geo-carte-amerique-nord-pays');
        await page.waitForSelector('.board-map-zone');
        await page.waitForTimeout(500);
        const point = (nom, dx = 0, dy = 0) => page.evaluate(([n, x, y]) => {
            const svg = document.querySelector('.board-map-svg'), m = svg.getScreenCTM();
            const [cx, cy] = svg.querySelector(`[data-zone-name="${n}"]`).dataset.anchor.split(' ').map(Number);
            return [m.a * cx + m.e + x, m.d * cy + m.f + y];
        }, [nom, dx, dy]);
        const vue = () => page.getAttribute('.board-map-svg', 'viewBox');
        const avant = await vue();
        // Vrai toucher (et non un clic) : lui seul est recalé par le navigateur sur le pays voisin
        const doigt = await page.context().newCDPSession(page);
        const [dx, dy] = await point('Jamaïque', 0, 18);
        await doigt.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: dx, y: dy }] });
        await doigt.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        await page.waitForTimeout(400);
        verifier(await vue() !== avant && !await page.locator('.map-tag').count(), 'carte : la mer entre deux îles compte comme une réponse');
        verifier(await page.locator('.board-map-context path, #board-map-context path').count() > 0, 'carte : pays voisins absents');
        await page.mouse.click(...await point('Jamaïque'));
        verifier((await page.locator('.map-tag').allTextContents()).some((t) => t.includes('Jamaïque')), 'carte : le pays touché ne dit pas son nom');
        await page.evaluate(() => App.openTab('home'));
        await page.evaluate(ouvrirNiveau, 'ce1');
    }

    // Deux enfants, des exercices réussis et ratés : cartes à étoiles et suivi remplis
    await page.evaluate(() => {
        const exos = App.state.currentGrade.subjects[0].subthemes.find((t) => (t.exercises || []).length > 3).exercises;
        [10, 5, 2].forEach((note, i) => Storage.saveRecord('ce1', exos[i].id, note, 10));
        Storage.recordDailyActivity(3);
        Storage.addProfile('Zoé');
    });
    verifier(await page.evaluate(() => document.fonts.ready.then(() => [...document.fonts].some((f) => f.family.includes('Lexend') && f.status === 'loaded'))), `menu (${theme}) : police Lexend non chargée`);

    const ecrans = [['home', 'screen-mode'], ['learn', 'screen-library'], ['train', 'screen-themes'], ['grimoire', 'screen-grimoire'], ['me', 'screen-me']];
    const couleurs = new Set();
    for (const [width, height] of FORMATS) {
        await page.setViewportSize({ width, height });
        const nom = `menu ${width}×${height} (${theme})`;
        for (const [onglet, ecran] of ecrans) {
            await page.click(`[data-tab="${onglet}"]`);
            await page.waitForFunction((id) => document.querySelector('.screen.active')?.id === id, ecran, { timeout: 5000 }).catch(() => {});
            verifier(await actif() === ecran, `${nom} : ${onglet} ouvre ${await actif()}`);
            verifier(await allume() === onglet, `${nom} : ${onglet} ouvert, ${await allume()} allumé`);
            // L'écran arrive en glissant : on mesure une fois posé
            await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {}))));
            couleurs.add(await page.evaluate(() => getComputedStyle(document.querySelector('.screen.active .section-head') || document.body).backgroundColor));
            const defauts = await page.evaluate((onglet) => {
                const d = [], boite = (e) => e.getBoundingClientRect();
                const tabs = [...document.querySelectorAll('.tab')], barre = boite(document.getElementById('tab-bar'));
                const ecran = document.querySelector('.screen.active'), zone = boite(ecran);
                if (document.documentElement.scrollWidth > innerWidth) d.push('page trop large');
                if (ecran.scrollWidth > ecran.clientWidth) d.push(`contenu trop large (${ecran.scrollWidth - ecran.clientWidth} px)`);
                tabs.forEach((t) => {
                    const r = boite(t), l = t.querySelector('.tab-label'), n = l.textContent;
                    if (r.height < 44 || r.width < 44) d.push(`${n} trop petit (${Math.round(r.width)}×${Math.round(r.height)})`);
                    if (r.left < 0 || r.right > innerWidth || r.bottom > innerHeight) d.push(`${n} hors écran`);
                    if (boite(l).width > r.width + 0.5) d.push(`${n} coupé`);
                });
                for (let i = 1; i < tabs.length; i++) if (boite(tabs[i]).left < boite(tabs[i - 1]).right - 0.5) d.push('onglets qui se chevauchent');
                if (barre.top > innerHeight / 2 && zone.bottom > barre.top + 0.5) d.push('contenu caché sous la barre');
                const tete = [document.getElementById('btn-back'), document.querySelector('.header-title-group'), document.getElementById('btn-coins')].map(boite);
                if (barre.top < innerHeight / 2) tete.splice(2, 0, barre);
                for (let i = 1; i < tete.length; i++) if (tete[i].left < tete[i - 1].right - 0.5) d.push('en-tête qui se chevauche');
                if (tete[tete.length - 1].right > innerWidth) d.push('en-tête trop large');
                const courant = document.querySelectorAll('.tab[aria-current="page"]');
                if (courant.length !== 1 || courant[0].dataset.tab !== onglet) d.push('mauvais onglet allumé');
                // Aucun texte posé sur un autre : le défaut de l'ancien panneau
                ecran.querySelectorAll('.me-row, .mode-card, .menu-card').forEach((c) => { if (c.scrollHeight > c.clientHeight + 2 && !c.classList.contains('mode-card--lessons') && !c.classList.contains('mode-card--exercises')) d.push(`texte débordant : ${c.textContent.trim().slice(0, 30)}`); });
                return [...new Set(d)];
            }, onglet);
            defauts.forEach((d) => verifier(false, `${nom} / ${onglet} : ${d}`));
            verifier(true, '');
            for (const s of ['.tab:not([aria-current])', '.tab[aria-current]', '.screen.active .section-head h2', '.screen.active .section-head .screen-lead, .screen.active .section-head .screen-intro, .screen.active .section-head h2', '#btn-coins', '#app-title', ...(onglet === 'me' ? ['.me-row-subtitle', '.me-class', '.me-section-title'] : []), ...(onglet === 'home' ? ['#mode-extras .mode-card-subtitle'] : []), ...(onglet === 'learn' ? ['#library-list .card-subtitle'] : [])]) {
                const c = await page.evaluate(contraste, s);
                verifier(c >= 4.5, `${nom} : ${s} contraste ${c.toFixed(1)}`);
            }
            if (process.env.SMOKE_UI_SHOTS) await page.screenshot({ path: path.join(process.env.SMOKE_UI_SHOTS, `menu-${theme}-${width}-${onglet}.png`) });
        }
        verifier(couleurs.size === 5, `${nom} : ${couleurs.size} couleurs de rubrique au lieu de 5`);
        // Listes en lignes et suivi des parents : rien ne dépasse, rien n'est coupé
        const profonds = {
            exercices: () => { const s = App.state.currentGrade.subjects[0]; App.state.currentSubject = s; App.openTab('train'); document.querySelector('#themes-list .menu-card').click(); [...document.querySelectorAll('#levels-list .menu-card')][s.subthemes.filter((t) => (t.exercises || []).length).findIndex((t) => t.exercises.length > 3)].click(); },
            parents: () => App.showParentsDashboard()
        };
        for (const [libelle, ouvrir] of Object.entries(profonds)) {
            await page.evaluate(ouvrir);
            const attendu = libelle === 'parents' ? 'screen-parents' : 'screen-exercises';
            await page.waitForFunction((id) => document.querySelector('.screen.active')?.id === id, attendu, { timeout: 5000 }).catch(() => {});
            verifier(await actif() === attendu, `${nom} : ${libelle} ouvre ${await actif()}`);
            await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {}))));
            const coupes = await page.evaluate(() => {
                const ecran = document.querySelector('.screen.active');
                return [...(ecran.scrollWidth > ecran.clientWidth ? ['écran trop large'] : []), ...[...ecran.querySelectorAll('.menu-card, .me-row, .parents-panel, .parents-child')].filter((e) => e.scrollWidth > e.clientWidth + 1 || e.scrollHeight > e.clientHeight + 2 || (e.tagName === 'BUTTON' && e.getBoundingClientRect().height < 44)).map((e) => e.textContent.trim().replace(/\s+/g, ' ').slice(0, 30))];
            });
            verifier(!coupes.length, `${nom} / ${libelle} : ${coupes.join(' ; ')}`);
            for (const s of libelle === 'parents' ? ['.parents-note', '.parents-day', '.parents-panel h3', '.parents-child[aria-pressed="true"]'] : ['.menu-stars', '#exercises-list .card-subtitle', '.menu-badge--review']) {
                const c = await page.evaluate(contraste, s);
                verifier(c >= 4.5, `${nom} / ${libelle} : ${s} contraste ${c.toFixed(1)}`);
            }
            if (process.env.SMOKE_UI_SHOTS) await page.screenshot({ path: path.join(process.env.SMOKE_UI_SHOTS, `menu-${theme}-${width}-${libelle}.png`) });
        }
        // Un exercice garde tout l'écran
        await page.evaluate(demarrer, 'ce1-anglais-meteo');
        verifier(!(await page.locator('#tab-bar').isVisible()), `${nom} : onglets visibles pendant un exercice`);
        verifier(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${nom} : exercice trop large`);
        if (process.env.SMOKE_UI_SHOTS) await page.screenshot({ path: path.join(process.env.SMOKE_UI_SHOTS, `menu-${theme}-${width}-exercice.png`) });
        await page.evaluate(() => App.openTab('home'));
    }

    // Suivi : on passe d'un enfant à l'autre, sans mélanger leurs chiffres
    await page.evaluate(() => App.showParentsDashboard());
    const semaine = () => page.evaluate(() => [document.querySelector('.parents-name').textContent, document.querySelector('.parents-week b').textContent, document.querySelectorAll('.parents-review').length].join(' '));
    verifier(await semaine() === 'Maximilien 1 1', `parents (${theme}) : ${await semaine()}`);
    await page.locator('.parents-child', { hasText: 'Zoé' }).click();
    verifier(await semaine() === 'Zoé 0 0', `parents (${theme}) : ${await semaine()}`);
    await page.evaluate(() => App.openTab('home'));

    // Clavier, interrupteurs, retours
    await page.locator('[data-tab="me"]').focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(100);
    verifier(await actif() === 'screen-me', `menu (${theme}) : Entrée n'ouvre pas l'onglet`);
    const son = page.getByRole('switch', { name: /Sons/ });
    await son.click();
    verifier(await son.getAttribute('aria-checked') === 'false' && await page.evaluate(() => Storage.getPreference('sound_muted')) === true, `menu (${theme}) : interrupteur des sons`);
    await page.getByRole('switch', { name: /Thème sombre/ }).click();
    verifier(await page.evaluate(() => document.getElementById('app').classList.contains('theme-dark')) === !sombre, `menu (${theme}) : interrupteur du thème`);
    for (const [ligne, ecran] of [[/Ma progression/, 'screen-progress'], [/Ma collection/, 'screen-collection'], [/Espace parents/, 'screen-parents-pin']]) {
        await page.getByRole('button', { name: ligne }).first().click();
        await page.waitForFunction((id) => document.querySelector('.screen.active')?.id === id, ecran, { timeout: 5000 }).catch(() => {});
        verifier(await actif() === ecran, `menu (${theme}) : ${ligne} ouvre ${await actif()}`);
        await page.click('#btn-back');
        await page.waitForFunction(() => document.querySelector('.screen.active--back')?.id === 'screen-me', null, { timeout: 5000 }).catch(() => {});
        verifier(await actif() === 'screen-me', `menu (${theme}) : retour depuis ${ecran}`);
    }
    await contexte.close();
}

// 127.0.0.2 : comme smoke-update.js, pour que le service worker reste actif.
async function horsLigne(browser) {
    const contexte = await browser.newContext();
    const page = await contexte.newPage();
    page.on('pageerror', (e) => erreurs.push(`hors ligne : erreur JS ${e.message}`));
    await page.goto(`http://127.0.0.2:${PORT}/`);
    await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
    await contexte.setOffline(true);
    await page.reload();
    await page.waitForFunction(() => window.App && window.Storage && window.UI);
    await page.evaluate(() => { Storage.addProfile('Test'); Storage.setCurrentUser('Test'); });
    for (const [niveau, id] of [['cp', 'cp-suites-nombres'], ['cm2', 'cm2-emc-nationalite-citoyennete']]) {
        await page.evaluate(ouvrirNiveau, niveau);
        verifier(await page.evaluate(demarrer, id) && await page.evaluate(() => !!App.state.problemData), `hors ligne : ${id} injouable`);
    }
    verifier(await page.evaluate(() => document.fonts.load('16px Lexend').then((f) => f.length > 0, () => false)), 'hors ligne : police absente');
    verifier(await page.evaluate(() => !window.DataBundle), 'hors ligne : données absentes du précache (repli sur le bundle)');
    await contexte.close();
}

(async () => {
    await new Promise((resolve, reject) => { serveur.on('error', reject); serveur.listen(PORT, resolve); });
    const browser = await chromium.launch();
    const taches = [
        parcours(browser, { nom: 'telephone', width: 375, height: 740, sombre: false }),
        parcours(browser, { nom: 'telephone-sombre', width: 375, height: 740, sombre: true }),
        parcours(browser, { nom: 'ordinateur', width: 1280, height: 800, sombre: false }),
        fichierLocal(browser),
        horsLigne(browser),
        ecouteAnglais(browser),
        navigation(browser, false),
        navigation(browser, true),
        ...[0, 1, 2, 3, 4].map((rang) => lisibilite(browser, rang))
    ];
    for (const r of await Promise.allSettled(taches)) if (r.status === 'rejected') erreurs.push(r.reason.message.split('\n')[0]);
    await browser.close(); serveur.close();
    erreurs.forEach((e) => console.log('✗ ' + e));
    console.log(`${verifies} vérifications, ${erreurs.length} en échec`);
    console.log(erreurs.length || !verifies ? 'SMOKE_UI_FAILED' : 'SMOKE_UI_OK');
    process.exit(erreurs.length || !verifies ? 1 : 0);
})();
