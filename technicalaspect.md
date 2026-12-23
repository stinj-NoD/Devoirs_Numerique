## Technical Aspect

Document de référence technique de `Devoir Numérique`.

## 1. Architecture générale

Le projet est une SPA en JavaScript vanilla.

Principes structurants :
- contenu piloté par JSON
- séparation entre données, moteurs, rendu UI et stockage
- exécution 100% locale
- fonctionnement offline via service worker et bundle embarqué
- coexistence de deux parcours : `J'apprends` et `Je m'entraîne`, plus un système annexe de gamification (Grimoire)

## 2. Structure du projet

- [index.html](index.html)
- [css/app.css](css/app.css)
- [js/app.js](js/app.js)
- [js/app-quiz.js](js/app-quiz.js)
- [js/app-champion.js](js/app-champion.js)
- [js/app-grimoire.js](js/app-grimoire.js)
- [js/app-parents.js](js/app-parents.js)
- [js/bootstrap.js](js/bootstrap.js)
- [js/security.js](js/security.js)
- [js/ui.js](js/ui.js)
- [js/ui-keyboards.js](js/ui-keyboards.js)
- [js/ui-visuals.js](js/ui-visuals.js)
- [js/ui-documentary.js](js/ui-documentary.js)
- [js/ui-board.js](js/ui-board.js)
- [js/audio-feedback.js](js/audio-feedback.js)
- [js/engines.js](js/engines.js)
- [js/engines-core.js](js/engines-core.js)
- [js/engines-math.js](js/engines-math.js)
- [js/engines-french.js](js/engines-french.js)
- [js/engines-documentary.js](js/engines-documentary.js)
- [js/engines-board.js](js/engines-board.js)
- [js/storage.js](js/storage.js)
- [js/validators.js](js/validators.js)
- [js/data-bundle.js](js/data-bundle.js)
- [data/](data)
- [data/french/](data/french)
- [scripts/validate-data.ps1](scripts/validate-data.ps1)
- [scripts/regenerate-data-bundle.ps1](scripts/regenerate-data-bundle.ps1)
- `scripts/validate-subjects.js`, `scripts/validate-maps.js` : validateurs complémentaires Node
- `scripts/check-all.js` : tous les contrôles en une commande ; `scripts/smoke-ui.js` : interface, clavier, contraste, `file://` et hors ligne
- [sw.js](sw.js)
- [preview-local.html](preview-local.html)

## 3. Responsabilités des modules

### `app.js`

Depuis le découpage architectural (v4.40.0), `app.js` est le cœur de l'application ; 4 modules compagnons (`app-quiz.js`, `app-champion.js`, `app-grimoire.js`, `app-parents.js`) sont fusionnés sur le même objet `App` via `Object.assign(App, {...})` — extraction mécanique du code, sans changement de logique : `this.state` et les appels croisés entre modules restent partagés (même objet JS, pas d'encapsulation).

`app.js` reste responsable de :
- l'initialisation globale
- la navigation SPA (machine à états, `goBack`, la table `actions`)
- le chargement des niveaux
- le split `J'apprends / Je m'entraîne`
- l'ouverture des leçons
- le cycle question -> correction -> score -> résultat
- le retour vers la leçon depuis les résultats
- la gestion des profils, des préférences et de la synthèse vocale
- l'onboarding et les « Nouveautés »

### `app-quiz.js`

Responsable du Grand Quiz (culture générale, cross-profil, sans chrono) : catalogue de questions, déroulé question par question, scores par niveau.

### `app-champion.js`

Responsable du Mode Champions (épreuve chronométrée) : configuration de la durée, minuteur, enchaînement des questions, scores par durée.

### `app-grimoire.js`

Responsable du Grimoire : collection de cartes, boosters, `mapCollectionDefinitions` (cartes interactives `map-locate` à débloquer — voir `docs/maps-architecture.md`), statuts de collection.

### `app-parents.js`

Responsable de l'espace parents : export/import complet des données d'un profil, guide, aperçu du programme, PIN parental, tableau de bord.

### `ui.js`

Responsable de :
- l'affichage des écrans
- les cartes de profils, niveaux, matières, sous-thèmes, leçons et exercices
- le rendu des blocs de leçon
- la composition des sections et badges

### `engines*.js`

Responsables de :
- la génération des questions
- la normalisation des sorties moteur
- les moteurs maths, français et documentaires
- `engines-board.js` : activités interactives non-QCM (cartes à toucher, classement de figures, mémoire, point sur quadrillage, symétrie, fraction à construire, carte à localiser, ligne numérique graduée — placement d'un nombre ou encadrement entre deux graduations —, lecture de graphique)

### `storage.js`

Responsable de :
- la gestion des profils
- l'utilisateur courant
- les records par exercice
- les badges et la série de jours consécutifs
- l'économie du Grimoire (pièces, boosters, cartes possédées, poids de tirage par rareté — voir [grimoire-economy.md](docs/grimoire-economy.md))
- l'évolution d'avatar, le PIN parental, l'export/import complet des données d'un profil
- les fallbacks de stockage

### `security.js`

Responsable de :
- l'échappement systématique du texte dynamique inséré en HTML (`SecurityUtils.escapeHtml`/`escapeAttr`)
- la sanitation des IDs (`sanitizeId`) et des chemins d'image (`safeImagePath`)

### `validators.js`

Responsable de :
- valider la structure des niveaux
- valider les exercices
- valider les leçons et blocs de leçon
- sécuriser le chargement runtime avant affichage

## 4. Modèle de données actuel

### Niveau

```json
{
  "gradeId": "ce2",
  "title": "CE2",
  "subjects": []
}
```

### Matière

```json
{
  "id": "ce2-maths-subject",
  "title": "Mathématiques",
  "icon": "📘",
  "subthemes": []
}
```

### Sous-thème

```json
{
  "id": "ce2-multiplication",
  "title": "Tables de multiplication",
  "icon": "📘",
  "lessons": [],
  "exercises": []
}
```

### Leçon

```json
{
  "id": "ce2-lesson-present-er",
  "title": "Le présent des verbes en -ER",
  "subtitle": "Observer, retenir, appliquer",
  "format": "lesson-card",
  "blocks": []
}
```

### Blocs de leçon supportés

- `paragraph`
- `example`
- `tip`
- `bullets`
- `mini-table`
- `listen` — mots à écouter : `{ type, label?, lang: "fr"|"en", items: [{ text, meaning, icon? }] }`
- `check` — quiz d'ancrage de fin de leçon (voir ci-dessous)

### Écoute et langue (anglais)

- Toute lecture à voix haute passe par `App.speak(texte, { lang })` ; `App.canSpeak(lang)` dit si une voix existe. Un texte anglais n'est **jamais** lu par une voix française : sans voix anglaise, le mot est écrit à l'écran.
- `factual-qcm` : un item peut porter `audio` (texte à dire). La langue vient de `lang: "en"` en tête du fichier de données. La question est dite une fois à l'affichage, puis à la demande (« Écouter », « Lentement »).
- `audio-spelling` : `params.lang` (`fr` par défaut, `en`) et `hint` sur un mot (« Ça veut dire : … »).
- Contenu : `data/english_{cp,ce1,ce2,cm1,cm2}.json` ; les mots de dictée sont dans `data/french/spelling.json` (`english_words_cm1`, `english_words_cm2`).

### Bloc `check` (quiz d'ancrage)

Bloc **optionnel** : les leçons qui n'en ont pas restent valides et leur bouton de
fin reste actif. Quand une leçon en contient, ses blocs `check` sont extraits du
corps par `UI.renderLesson` et rendus en zone de quiz après la leçon ; le bouton
de fin reste verrouillé tant que le quiz n'est pas réussi en totalité.
Re-tentable sans pénalité.

```json
{
  "type": "check",
  "question": "Dans le nombre 58, que représente le chiffre 5 ?",
  "choices": ["5 unités", "5 dizaines", "5 centaines"],
  "answer": "5 dizaines",
  "explanation": "Le 5 est en 2e position : ce sont les dizaines."
}
```

Contraintes (validées **en miroir** par `js/validators.js` et
`scripts/validate-data.ps1`) : 2 à 4 `choices`, sans doublon, `answer` doit
figurer dans `choices`, `explanation` facultative.

**L'ordre des `choices` n'est pas celui affiché.** `UI.renderLessonCheck`
mélange les propositions à chaque rendu (Fisher-Yates), y compris à la
relecture d'une leçon déjà comprise. La validation compare la **valeur**
(`choice === block.answer`), jamais l'indice : l'ordre du JSON n'a donc aucune
incidence fonctionnelle. Ce mélange a été ajouté parce que 693 des 696 blocs
`check` du catalogue déclaraient la bonne réponse en première position — des
enfants testeurs répondaient juste en cliquant toujours le premier bouton.

Corollaire éditorial : le mélange neutralise l'indice de position, pas ceux de
forme. Une bonne réponse nettement plus longue que ses distracteurs reste
repérable sans comprendre — voir la règle R4 de `docs/lesson-guidelines.md`,
contrôlée par `scripts/check-lesson-quiz.js`.

> Ce bloc est **hors du pipeline des moteurs** (`engine` + `params`), volontairement :
> la boucle de jeu d'un moteur crée un record, ce qui fausserait `exercisesAttempted`,
> `perfectCount` et les badges de maîtrise. Une leçon comprise crédite des **pièces**
> et des **badges dédiés** (`Storage.completeLessonView` → `App.onLessonCompleted`),
> alimente la **série du jour**, mais **jamais d'étoile**. Voir `docs/storage-gap.md`.

## 5. Navigation produit

### Onglets (v4.79.0)

- Cinq rubriques dans `#tab-bar` : Accueil, Apprendre, S'entraîner, Grimoire, Moi. `App.openTab(id)` y mène, `App.getTabForScreen(ecran)` dit laquelle est allumée. **Tout nouvel écran doit y être déclaré** ; absent de la table, il s'affiche sans onglets (profils, exercice, espace parents).
- Sans classe choisie, « Apprendre » et « S'entraîner » la demandent (`state.pendingBrowseMode`), puis reprennent leur route.
- La page « Moi » (`App.showMeScreen`, `UI.renderMe`) regroupe progression, collection, changement de classe ou de profil, réglages (interrupteurs) et accès des adultes. Elle remplace l'ancien panneau latéral.
- Mise en page : barre fixée en bas sur téléphone debout ; dans l'en-tête à partir de 700 px ou en paysage peu haut (≤ 500 px). `#app` occupe toute la largeur ; le contenu est borné par `--screen-max` (1120 px, 816 px pour lire et jouer).
- Cartes de menu (v4.80.0) : une ligne par leçon, matière ou exercice (icône, texte, état). Un exercice fait affiche trois étoiles, creuses si elles ne sont pas gagnées. Les classes et les profils restent des tuiles.
- Espace parents (v4.80.0) : un enfant à la fois (`UI.renderParentsDashboard(profils, nom, onSelect)`). `Storage.getLastSevenDays` donne les sept derniers jours ; le détail par matière porte sur la classe du dernier exercice fait.
- Police : Lexend, livrée dans `css/fonts/` et précachée par `sw.js`. Aucun appel à un serveur externe. Les caractères absents du fichier (→, ★, émojis) viennent de la police de l'appareil.
- `node scripts/smoke-ui.js` contrôle les cinq rubriques, une liste d'exercices et l'espace parents sur dix formats (320 à 2560 px), dans les deux thèmes.
- `node scripts/smoke-devices.js` (v4.81.0) contrôle 19 écrans et 22 exercices ou leçons sur 23 appareils, de 320 à 1366 px, debout et couchés, avec encoches simulées et texte à 130 % : rien ne dépasse, clavier et réponse tapée visibles, énoncé non masqué, version visible à l'accueil. `SMOKE_DEVICES_SHOTS=<dossier>` enregistre les captures.
- Écran d'exercice (v4.81.0) : clavier collé en bas (`position: sticky`), réponse collée juste au-dessus (`--clavier-h`, tenue à jour par `UIKeyboards`). En paysage jusqu'à 860 px de haut : énoncé à gauche, clavier à droite.
- Identité des rubriques (v4.82.0) : `App.getSectionForScreen` donne la rubrique d'un écran (exercice en cours compris), `UI.syncSection` pose `#app[data-section]`, le bandeau `.section-head` (icône et nom de l'onglet) et la couleur de la barre du téléphone. Accueil bleu, Apprendre ocre, S'entraîner vert, Grimoire violet, Moi framboise : couleurs en fin de `css/app.css`. Forme aussi, pour ne pas dépendre de la seule couleur : cartes pleines partout, avec pastilles rondes et « lecture » pour les exercices (jamais de liseré coloré sur un seul côté, refusé par l'utilisateur), pastilles rondes et « lecture » pour les exercices.
- Arrivée sans défiler (v4.83.0) : classes, accueil, matières et Moi tiennent en un écran de téléphone (règle contrôlée par `smoke-devices.js`). Le bandeau tient sur une ligne et accueille « Nouveautés » et le bilan du jour ; le Grand Quiz est la sixième tuile des classes. `openLessonLibrary` ouvre sur les matières (`libraryActiveSubject` à `null`), puis les leçons d'une seule ; Retour revient aux matières.
- Classe retenue (v4.84.0) : `dn_grade_<prénom>` garde la classe habituelle (la première choisie). `App.resumeProfile` rouvre l'application sur le dernier enfant, dans sa classe. Ouvrir une autre classe est une visite : l'accueil propose « Retour au … » et « C'est ma classe » (`renderVisitBar`), seul bouton qui change la classe retenue. Exportée et importée avec le profil.
- Cartes de géographie (v4.85.0) : rendu en aplats avec pays voisins en décor et nom affiché après la réponse. Un toucher dans la mer près d'une seule zone la sélectionne ; entre plusieurs, la carte s'agrandit sans compter d'erreur. Le point réellement touché est relu (`UI.bindMapPan`), car le navigateur recale les touchers du doigt sur la zone voisine. Détail : `docs/maps-architecture.md`.
- Sans classe choisie, toucher Apprendre ou S'entraîner allume cet onglet et l'écran des classes change de titre (`pendingBrowseMode`).
- Accueil des profils (v4.81.0) : logo dans l'en-tête tant qu'aucun profil n'est choisi ; la suppression d'un profil est dans « Personnaliser » (crayon), plus sur la carte.
- Couleur des barres du système : `manifest.json` (blanc) au lancement, puis `App.applyPreferences` suit le thème. L'orientation du manifeste est libre (`any`).

Flux actuel :

1. profils
2. classe
3. parcours
4. matière ou bibliothèque globale des leçons
5. sous-thème
6. leçon ou exercice
7. résultats

Le mode `J'apprends` s'appuie sur une bibliothèque globale par niveau. Le mode `Je m'entraîne` reste centré sur les sous-thèmes et exercices.

## 6. Validation technique

Deux couches doivent rester synchronisées :

- validation frontend :
  - [validators.js](js/validators.js)
- validation hors runtime :
  - [validate-data.ps1](scripts/validate-data.ps1)
- validation au runtime réel, sur la totalité du contenu :
  - [smoke-exercises.js](scripts/smoke-exercises.js) — démarre tous les exercices dans un navigateur

Règle absolue :
- aucun changement de contrat JSON sans mise à jour des deux validateurs

Les deux validateurs vérifient la **forme** des données. Ils ne peuvent pas
voir qu'un moteur, sur un tirage donné, produit une question sans réponse ou un
QCM dont la bonne réponse n'est pas proposée : seul `smoke-exercises.js`, qui
exécute réellement les moteurs, attrape ces cas.

## 7. Bundle et offline

`js/data-bundle.js` (≈ 12 Mo) n'est **pas** référencé par `index.html` ni précaché : `App.ensureDataBundle()` l'injecte à la demande, en `file://` (où `fetch()` est interdit) ou si une lecture réseau échoue. Hors ligne, ce sont les fichiers `data/` précachés par `sw.js` qui servent : **tout nouveau fichier de `data/` lu par l'application doit donc être ajouté à `APP_ASSETS`** (`smoke-ui.js` vérifie le jeu hors ligne).

Le projet embarque un bundle local :
- [data-bundle.js](js/data-bundle.js)

Il sert :
- de fallback de chargement
- d'appui à l'offline
- de sécurité locale quand les JSON externes ne sont pas disponibles

Le service worker :
- versionne le cache de l'application via `CACHE_NAME` dans [sw.js](sw.js) ; l'installation ne précache que le code, les données et le catalogue (≈ 4 Mo), **pas** les 227 images de cartes (23 Mo)
- conserve les images de cartes dans un cache **persistant** `CARDS_CACHE` (`dn-cards-rN`), rempli en arrière-plan (message `WARM_CARDS`, 3 téléchargements à la fois, une fois par appareil) puis repris d'une version à l'autre : à l'activation, les cartes des anciens caches y sont migrées avant leur suppression. Remplacer une image en place : incrémenter `rN`
- purge les anciens caches `dn-…` (jamais ceux d'un autre site de la même origine)
- ne s'active **pas** tout seul : le nouveau worker attend le message `SKIP_WAITING`
- garantit un minimum de fonctionnement hors ligne (les cartes une fois le réchauffage terminé)

**Important** : la version applicative vit dans `APP_VERSION` ([js/version.js](js/version.js)), source unique consommée à la fois par `sw.js` (`CACHE_NAME = 'dn-v' + APP_VERSION` via `importScripts`) et par l'interface (libellé `vX.Y.Z` dans le pied de page de l'écran d'accueil, et sous-titre de « Mettre à jour l'application »). `APP_VERSION` doit être incrémentée à chaque déploiement qui modifie du contenu (`data/*.json`) ou du code. Sans ce changement, le navigateur considère `sw.js` identique et ne télécharge jamais la nouvelle version, même en rechargeant la page — c'est particulièrement sensible sur iOS/Safari.

**Détection et application d'une mise à jour** (gestionnaire `Updates` de [bootstrap.js](js/bootstrap.js)) :
- le worker est enregistré avec `updateViaCache: 'none'` : `sw.js` et `version.js` ne passent jamais par le cache HTTP (GitHub Pages sert `max-age=600`) ;
- `registration.update()` est appelé au chargement, au retour au premier plan (si ≥ 10 min), à la reconnexion et toutes les 30 min tant que la page est visible ; le précache de l'installation utilise `cache: 'no-cache'` (revalidation ETag) pour ne pas figer une copie HTTP périmée ;
- une version installée et en attente affiche le bandeau « ✨ Nouvelle version disponible — Actualiser » (jamais pendant `screen-game` / `screen-quiz-play`) ; « Actualiser » envoie `SKIP_WAITING` puis la page se recharge sur `controllerchange`. Le rechargement n'a lieu que si l'utilisateur l'a demandé ;
- `UI.showScreen()` émet `dn:screenchange`, qui masque ou réaffiche le bandeau ;
- le bouton « Mettre à jour l'application » (onglet « Moi », `App.forceAppUpdate()` dans [app.js](js/app.js)) passe par `window.dnUpdates.checkNow()` : vérification immédiate, téléchargement puis activation et rechargement sans attendre le bandeau.

Filet anti-régression : `node scripts/smoke-update.js` (Playwright emprunté au cache npx, serveur local en 127.0.0.2 car `bootstrap.js` désactive le service worker sur localhost) rejoue installation, détection, bandeau, mise à jour et migration des cartes.

## 8. Dette technique restante

Les points encore sensibles sont :
- reliquats de mojibake UTF-8 dans certains fichiers historiques (les BOM de `data/` sont retirés depuis la v4.73.0 et gardés par `build-content-index.js --check`)
- cohérence pédagogique des leçons
- hétérogénéité éditoriale entre niveaux
- besoin d'un suivi plus fin des usages leçon/exercice
- `APP_VERSION` (js/version.js) à incrémenter manuellement à chaque déploiement de contenu

## 9. Cap suivant

Le cap produit/technique n'est plus la structure, mais :
- améliorer la qualité du corpus
- densifier les notions manquantes
- renforcer la bibliothèque des leçons comme outil de révision
- préparer à terme un meilleur suivi de progression