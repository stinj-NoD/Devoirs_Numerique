/*
 * Devoir Numerique - Service Worker
 * Robustesse offline/PWA
 */

// La version vient de js/version.js (source unique, aussi affichée dans
// l'app) : incrémenter APP_VERSION là-bas à chaque déploiement suffit à
// invalider le cache.
importScripts('./js/version.js');

const CACHE_NAME = 'dn-v' + self.APP_VERSION;
const OFFLINE_URL = './offline.html';

const APP_ASSETS = [
  './',
  './index.html',
  './offline.html',
  './manifest.json',
  './css/app.css',
  './css/fonts/lexend-latin.woff2',
  './icon-192.png',
  './icon-512.png',
  './js/app.js',
  './js/app-parents.js',
  './js/app-grimoire.js',
  './js/app-quiz.js',
  './js/app-champion.js',
  './js/version.js',
  './js/storage.js',
  './js/security.js',
  './js/validators.js',
  './js/engines-core.js',
  './js/engines-documentary.js',
  './js/engines-math.js',
  './js/engines-french.js',
  './js/engines-board.js',
  './js/engines.js',
  './js/ui-keyboards.js',
  './js/ui-documentary.js',
  './js/ui-visuals.js',
  './js/ui-board.js',
  './js/ui.js',
  './js/bootstrap.js'
];

const DATA_ASSETS = [
  './data/index.json',
  './data/french/conjugation.json',
  './data/french/grammar.json',
  './data/french/homophones.json',
  './data/french/matching.json',
  './data/french/reading.json',
  './data/french/spelling.json',
  './data/board_angle_classify_cm1.json',
  './data/board_angle_measure_cm1.json',
  './data/board_angle_measure_cm2.json',
  './data/board_construction_cm1.json',
  './data/board_geography_cm2.json',
  './data/board_geometry_cm1.json',
  './data/board_geometry_cm2.json',
  './data/board_map_locate_africa.json',
  './data/board_map_locate_asia.json',
  './data/board_map_locate_ce1.json',
  './data/board_map_locate_ce2.json',
  './data/board_map_locate_cm1.json',
  './data/board_map_locate_cp.json',
  './data/board_map_locate_europe.json',
  './data/board_map_locate_north_america.json',
  './data/board_map_locate_south_america.json',
  './data/board_map_locate_world.json',
  './data/maps/africa-countries.svg',
  './data/maps/asia-countries.svg',
  './data/maps/europe-countries.svg',
  './data/maps/france-neighbours.svg',
  './data/maps/france-regions.svg',
  './data/maps/north-america-countries.svg',
  './data/maps/south-america-countries.svg',
  './data/maps/world-continents.svg',
  './data/board_memory_match_ce1.json',
  './data/board_memory_match_ce2.json',
  './data/board_memory_match_cp.json',
  './data/board_number_line_ce1.json',
  './data/board_number_line_ce2.json',
  './data/board_number_line_cm1.json',
  './data/board_number_line_cp.json',
  './data/board_point_on_grid_ce1.json',
  './data/board_point_on_grid_ce2.json',
  './data/board_point_on_grid_cp.json',
  './data/board_point_on_grid_cm1.json',
  './data/board_shape_classify_cm1.json',
  './data/board_shape_classify_cm2.json',
  './data/board_symmetry_complete_ce2.json',
  './data/board_symmetry_complete_cm1.json',
  './data/board_symmetry_complete_cm2.json',
  './data/board_tap_features_ce2.json',
  './data/board_tap_features_cm1.json',
  './data/board_tap_features_science.json',
  './data/cp.json',
  './data/ce1.json',
  './data/ce2.json',
  './data/cm1.json',
  './data/cm2.json',
  './data/emc_cp.json',
  './data/emc_ce1.json',
  './data/emc_ce2.json',
  './data/emc_cm1.json',
  './data/emc_cm2.json',
  './data/emc_matching.json',
  './data/french_cp_grammar.json',
  './data/french_ce2_reading.json',
  './data/french_word_order.json',
  './data/geography_cp.json',
  './data/geography_ce1.json',
  './data/geography_ce2.json',
  './data/geography_cm1.json',
  './data/geography_cm2.json',
  './data/geography_capitals_cm1.json',
  './data/geography_matching.json',
  './data/history_cp.json',
  './data/history_ce1.json',
  './data/history_ce2.json',
  './data/history_cm1.json',
  './data/history_cm2.json',
  './data/history_chrono.json',
  './data/history_matching.json',
  './data/math_geometry_cp.json',
  './data/math_geometry_ce1.json',
  './data/math_geometry_ce2.json',
  './data/math_geometry_cm1.json',
  './data/math_geometry_cm2.json',
  './data/math_matching.json',
  './data/english_cp.json',
  './data/english_ce1.json',
  './data/english_ce2.json',
  './data/english_cm1.json',
  './data/english_cm2.json',
  './data/math_nombres_cm1.json',
  './data/math_nombres_cm2.json',
  './data/math_nombres_cp.json',
  './data/math_probabilites_algo_cm2.json',
  './data/math_word_problems_cycle2.json',
  './data/math_word_problems_cycle3.json',
  './data/quiz_culture.json',
  './data/science_cp.json',
  './data/science_ce1.json',
  './data/science_ce2.json',
  './data/science_cm1.json',
  './data/science_cm2.json',
  './data/science_matching.json'
];

const CARD_ASSETS = [
  './data/cards.json',
  './data/cards/a-1.webp',
  './data/cards/a-2.webp',
  './data/cards/a-3.webp',
  './data/cards/a-4.webp',
  './data/cards/a-5.webp',
  './data/cards/amaterasu.webp',
  './data/cards/anansi.webp',
  './data/cards/anu.webp',
  './data/cards/anubis.webp',
  './data/cards/artemis.webp',
  './data/cards/athena.webp',
  './data/cards/b-1.webp',
  './data/cards/b-2.webp',
  './data/cards/b-3.webp',
  './data/cards/baba-yaga.webp',
  './data/cards/bastet.webp',
  './data/cards/brahma.webp',
  './data/cards/c-1.webp',
  './data/cards/c-2.webp',
  './data/cards/c-3.webp',
  './data/cards/capy-bebe.webp',
  './data/cards/capy-dore.webp',
  './data/cards/capy-fleur.webp',
  './data/cards/capy-foret.webp',
  './data/cards/capy-jardin.webp',
  './data/cards/capy-oeuf.webp',
  './data/cards/capy-roi.webp',
  './data/cards/capy-sage.webp',
  './data/cards/cerbere.webp',
  './data/cards/cernunnos.webp',
  './data/cards/chaac.webp',
  './data/cards/corbeau-createur.webp',
  './data/cards/d-1.webp',
  './data/cards/d-2.webp',
  './data/cards/d-3.webp',
  './data/cards/d-4.webp',
  './data/cards/dagda.webp',
  './data/cards/dauphin-abysse.webp',
  './data/cards/dauphin-acier.webp',
  './data/cards/dauphin-bebe.webp',
  './data/cards/dauphin-fee.webp',
  './data/cards/dauphin-foudre.webp',
  './data/cards/dauphin-glace.webp',
  './data/cards/dauphin-jeune.webp',
  './data/cards/dauphin-nuit.webp',
  './data/cards/dauphin-oeuf.webp',
  './data/cards/dauphin-plante.webp',
  './data/cards/dauphin-poison.webp',
  './data/cards/dragon-aido-hwedo.webp',
  './data/cards/dragon-astral.webp',
  './data/cards/dragon-bahamut.webp',
  './data/cards/dragon-fafnir.webp',
  './data/cards/dragon-hydre.webp',
  './data/cards/dragon-jormungandr.webp',
  './data/cards/dragon-kukulkan.webp',
  './data/cards/dragon-ladon.webp',
  './data/cards/dragon-leviathan.webp',
  './data/cards/dragon-long.webp',
  './data/cards/dragon-naga.webp',
  './data/cards/dragon-nidhoggr.webp',
  './data/cards/dragon-orochi.webp',
  './data/cards/dragon-quetzalcoatl.webp',
  './data/cards/dragon-ryu.webp',
  './data/cards/dragon-serpent-cornu.webp',
  './data/cards/dragon-shenlong.webp',
  './data/cards/dragon-tarasque.webp',
  './data/cards/dragon-tiamat.webp',
  './data/cards/dragon-vritra.webp',
  './data/cards/dragon-wyverne.webp',
  './data/cards/durga.webp',
  './data/cards/e-1.webp',
  './data/cards/e-2.webp',
  './data/cards/e-3.webp',
  './data/cards/enki.webp',
  './data/cards/epona.webp',
  './data/cards/eshu.webp',
  './data/cards/f-1.webp',
  './data/cards/f-2.webp',
  './data/cards/f-3.webp',
  './data/cards/f-4.webp',
  './data/cards/fenghuang.webp',
  './data/cards/fennec-astral.webp',
  './data/cards/fennec-bebe.webp',
  './data/cards/fennec-braise.webp',
  './data/cards/fennec-jeune.webp',
  './data/cards/fennec-liane.webp',
  './data/cards/fennec-perle.webp',
  './data/cards/fennec-pharaon.webp',
  './data/cards/fenrir.webp',
  './data/cards/freyja.webp',
  './data/cards/fujin.webp',
  './data/cards/g-1.webp',
  './data/cards/g-2.webp',
  './data/cards/g-3.webp',
  './data/cards/ganesh.webp',
  './data/cards/gilgamesh.webp',
  './data/cards/gitche-manitou.webp',
  './data/cards/guanyin.webp',
  './data/cards/hanuman.webp',
  './data/cards/heimdall.webp',
  './data/cards/hera.webp',
  './data/cards/hermes.webp',
  './data/cards/hibou-bebe.webp',
  './data/cards/hibou-esprit.webp',
  './data/cards/hibou-foret.webp',
  './data/cards/hibou-glace.webp',
  './data/cards/hibou-lumiere.webp',
  './data/cards/hibou-nuit.webp',
  './data/cards/hibou-oeuf.webp',
  './data/cards/hibou-phenix.webp',
  './data/cards/hine-nui-te-po.webp',
  './data/cards/horus.webp',
  './data/cards/inari.webp',
  './data/cards/ishtar.webp',
  './data/cards/isis.webp',
  './data/cards/ixchel.webp',
  './data/cards/jormungandr.webp',
  './data/cards/jupiter.webp',
  './data/cards/kappa.webp',
  './data/cards/kokopelli.webp',
  './data/cards/kukulkan.webp',
  './data/cards/lamassu.webp',
  './data/cards/loki.webp',
  './data/cards/long.webp',
  './data/cards/loup-abysses.webp',
  './data/cards/loup-amarok.webp',
  './data/cards/loup-aurore.webp',
  './data/cards/loup-bebe.webp',
  './data/cards/loup-braise.webp',
  './data/cards/loup-cosmos.webp',
  './data/cards/loup-cusith.webp',
  './data/cards/loup-eclipse.webp',
  './data/cards/loup-fenrir.webp',
  './data/cards/loup-foudre.webp',
  './data/cards/loup-givre.webp',
  './data/cards/loup-glacier.webp',
  './data/cards/loup-jeune.webp',
  './data/cards/loup-louveteau.webp',
  './data/cards/loup-mononoke.webp',
  './data/cards/loup-neant.webp',
  './data/cards/loup-nebuleuse.webp',
  './data/cards/loup-prismawing.webp',
  './data/cards/loup-sylve.webp',
  './data/cards/loup-tonnerre.webp',
  './data/cards/loup-vague.webp',
  './data/cards/lugh.webp',
  './data/cards/mami-wata.webp',
  './data/cards/mars.webp',
  './data/cards/maui.webp',
  './data/cards/morrigan.webp',
  './data/cards/mytho-alicorne-cosmique.webp',
  './data/cards/mytho-anzu.webp',
  './data/cards/mytho-baku.webp',
  './data/cards/mytho-basilik.webp',
  './data/cards/mytho-byakko.webp',
  './data/cards/mytho-cait-sith.webp',
  './data/cards/mytho-caladrius.webp',
  './data/cards/mytho-camahueto.webp',
  './data/cards/mytho-enfield.webp',
  './data/cards/mytho-garuda.webp',
  './data/cards/mytho-genbu.webp',
  './data/cards/mytho-griffon.webp',
  './data/cards/mytho-hippocampe.webp',
  './data/cards/mytho-jackalope.webp',
  './data/cards/mytho-kirin.webp',
  './data/cards/mytho-komainu.webp',
  './data/cards/mytho-licorne.webp',
  './data/cards/mytho-manticore.webp',
  './data/cards/mytho-pegase.webp',
  './data/cards/mytho-peryton.webp',
  './data/cards/mytho-phoenix.webp',
  './data/cards/mytho-raiju.webp',
  './data/cards/mytho-simurgh.webp',
  './data/cards/mytho-suzaku.webp',
  './data/cards/mytho-thunderbird.webp',
  './data/cards/mytho-wolpertinger.webp',
  './data/cards/neptune.webp',
  './data/cards/nuwa.webp',
  './data/cards/nyame.webp',
  './data/cards/nyx.webp',
  './data/cards/odin.webp',
  './data/cards/oya.webp',
  './data/cards/pele.webp',
  './data/cards/perun.webp',
  './data/cards/quetzalcoatl.webp',
  './data/cards/raijin.webp',
  './data/cards/raven.webp',
  './data/cards/roussalka.webp',
  './data/cards/saraswati.webp',
  './data/cards/sedna.webp',
  './data/cards/shiva.webp',
  './data/cards/sobek.webp',
  './data/cards/sphinx.webp',
  './data/cards/sun-wukong.webp',
  './data/cards/susanoo.webp',
  './data/cards/tane-mahuta.webp',
  './data/cards/tangaroa.webp',
  './data/cards/tengu.webp',
  './data/cards/thor.webp',
  './data/cards/thot.webp',
  './data/cards/tlaloc.webp',
  './data/cards/tsukuyomi.webp',
  './data/cards/veles.webp',
  './data/cards/yu-huang.webp',
  './data/cards/z-1.webp',
  './data/cards/z-2.webp',
  './data/cards/z-3.webp',
  './data/cards/z-acier-spectre.webp',
  './data/cards/z-acier.webp',
  './data/cards/z-dragon.webp',
  './data/cards/z-eau-fee.webp',
  './data/cards/z-eau.webp',
  './data/cards/z-fee.webp',
  './data/cards/z-feu-poison.webp',
  './data/cards/z-feu.webp',
  './data/cards/z-glace-psy.webp',
  './data/cards/z-glace.webp',
  './data/cards/z-plante-spectre.webp',
  './data/cards/z-plante-tenebre.webp',
  './data/cards/z-plante.webp',
  './data/cards/z-poison-dragon.webp',
  './data/cards/z-poison.webp',
  './data/cards/z-psy.webp',
  './data/cards/z-spectre.webp',
  './data/cards/z-ultime.webp',
  './data/cards/z-vol.webp',
  './data/cards/zeus.webp'
];

// Les images de cartes (23 Mo, quasi jamais modifiées) vivent dans un cache
// PERSISTANT, distinct du cache versionné : elles ne sont ni téléchargées à
// l'installation d'une nouvelle version, ni supprimées avec l'ancienne. Elles
// sont réchauffées en arrière-plan (message WARM_CARDS) puis servies
// hors ligne. Remplacer une image en place : incrémenter le « rN » ci-dessous
// force le re-téléchargement de toutes les cartes.
const CARDS_CACHE = 'dn-cards-r1';

function isCardImage(url) {
  return /\/data\/cards\/[^/?#]+\.webp$/.test(new URL(url, self.location.href).pathname);
}

const CARD_IMAGES = CARD_ASSETS.filter(isCardImage);

// L'installation ne précache que ce qui est nécessaire pour démarrer (≈ 4 Mo) :
// le catalogue cards.json reste versionné, seules les images en sont sorties.
const ASSETS_TO_CACHE = [...new Set([...APP_ASSETS, ...DATA_ASSETS, ...CARD_ASSETS.filter((url) => !isCardImage(url))])];
const ALLOWED_ORIGINS = new Set([self.location.origin]);

function isAllowedRequest(requestUrl) {
  const url = new URL(requestUrl);
  return ALLOWED_ORIGINS.has(url.origin);
}

function isCacheableResponse(response) {
  if (!response || response.status !== 200) return false;
  if (!['basic', 'cors'].includes(response.type)) return false;

  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  return [
    'application/javascript',
    'text/javascript',
    'application/json',
    'text/html',
    'text/css',
    'image/png',
    'image/webp',
    'image/jpeg',
    'image/svg+xml',
    'font/woff2',
    'font/woff'
  ].some((type) => contentType.includes(type));
}

async function precacheAssets() {
  const cache = await caches.open(CACHE_NAME);
  // cache: 'no-cache' : chaque fichier est revalidé auprès du serveur (ETag, donc
  // peu coûteux) au lieu de reprendre la copie du cache HTTP de GitHub Pages
  // (max-age=600), qui peut dater d'avant le déploiement et figer l'ancien code
  // dans le cache de la nouvelle version.
  await cache.addAll(ASSETS_TO_CACHE.map((url) => new Request(url, { cache: 'no-cache' })));
}

// Réchauffe le cache des cartes : télécharge, 3 à la fois, les images absentes.
// Idempotent et reprenable : si le worker est interrompu, le prochain message
// repart de ce qui manque encore.
async function warmCardImages() {
  const cache = await caches.open(CARDS_CACHE);
  const missing = [];
  for (const url of CARD_IMAGES) {
    if (!(await cache.match(url))) missing.push(url);
  }

  let next = 0;
  const worker = async () => {
    while (next < missing.length) {
      const url = missing[next++];
      try {
        const response = await fetch(url);
        if (isCacheableResponse(response)) await cache.put(url, response);
      } catch (error) {
        // Hors ligne ou image absente : on passera au prochain réchauffage.
      }
    }
  };
  await Promise.all([worker(), worker(), worker()]);
}

// Reprend dans CARDS_CACHE les images de cartes déjà téléchargées par les
// versions précédentes (copie locale, sans réseau) avant de supprimer leur cache.
async function migrateCardImages(oldKeys) {
  const cards = await caches.open(CARDS_CACHE);
  for (const key of oldKeys) {
    try {
      const old = await caches.open(key);
      for (const request of await old.keys()) {
        if (!isCardImage(request.url) || await cards.match(request)) continue;
        const response = await old.match(request);
        if (response) await cards.put(request, response);
      }
    } catch (error) {
      // Un cache illisible ne doit pas bloquer l'activation.
    }
  }
}

self.addEventListener('install', (event) => {
  // Pas de skipWaiting() ici : le nouveau worker attend que la page lui demande
  // de s'activer (message SKIP_WAITING, depuis le bandeau « Actualiser »), pour ne
  // jamais recharger l'app sous les doigts d'un enfant en plein exercice.
  event.waitUntil(precacheAssets());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    // Seuls les caches « dn-… » sont à nous : cette origine (github.io) héberge
    // d'autres sites dont on ne doit pas vider les caches.
    const stale = keys.filter((key) => key.startsWith('dn-') && key !== CACHE_NAME && key !== CARDS_CACHE);
    // CACHE_NAME fait partie des sources : si version.js était périmé quand ce worker
    // a été installé, il peut réutiliser le nom du cache précédent (qui contient les cartes).
    await migrateCardImages([...stale, CACHE_NAME]);
    await Promise.all(stale.map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  if (!event.request.url.startsWith('http')) return;
  if (!isAllowedRequest(event.request.url)) return;

  event.respondWith((async () => {
    const cache = await caches.open(isCardImage(event.request.url) ? CARDS_CACHE : CACHE_NAME);
    const cachedResponse = await cache.match(event.request, { ignoreSearch: true });

    const networkPromise = fetch(event.request)
      .then(async (networkResponse) => {
        if (isCacheableResponse(networkResponse)) {
          await cache.put(event.request, networkResponse.clone());
        }
        return networkResponse;
      })
      .catch(() => null);

    if (cachedResponse) {
      event.waitUntil(networkPromise);
      return cachedResponse;
    }

    const networkResponse = await networkPromise;
    if (networkResponse) return networkResponse;

    if (event.request.mode === 'navigate') {
      return cache.match(OFFLINE_URL);
    }

    return Response.error();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
    return;
  }

  if (event.data?.type === 'WARM_CARDS') {
    event.waitUntil(warmCardImages());
    return;
  }

  if (event.data?.type === 'CLEAR_CACHE') {
    event.waitUntil((async () => {
      await caches.delete(CACHE_NAME);
      await precacheAssets();
    })());
  }
});
