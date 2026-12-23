# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Ce que c'est

**Devoir Numérique** : application éducative pour le primaire (CP → CM2), en français. SPA JavaScript vanilla, **sans backend, sans build step, sans framework** — HTML/CSS/JS servis tels quels. Contenu pédagogique entièrement piloté par des fichiers JSON dans `data/`. Doit fonctionner offline (service worker) et en ouverture directe du fichier (`file://`), sur GitHub Pages.

Deux parcours cohabitent : `J'apprends` (bibliothèque de leçons courtes) et `Je m'entraîne` (exercices générés par moteurs). Il existe aussi un système de gamification annexe (Grimoire : cartes à collectionner via boosters, pièces gagnées en jouant, Mode Champions chronométré, Grand Quiz cross-profil).

## Commandes

Pas de build, pas de `package.json`, pas de gestionnaire de paquets — ne pas en introduire. Tous les scripts sont PowerShell (`.ps1`) ou Node pur (aucune dépendance npm).

**Après toute modification dans `data/` (workflow obligatoire) :**
```powershell
powershell -ExecutionPolicy Bypass -File scripts/validate-data.ps1
node scripts/build-content-index.js --check   # anti-doublon : ids uniques (inter-niveaux) + cohérence du registre des moteurs
powershell -ExecutionPolicy Bypass -File scripts/regenerate-data-bundle.ps1
node scripts/build-content-index.js --write   # régénère CONTENT_INDEX.json (catalogue plat + inventaire des banques)
```
Puis vérifier manuellement au minimum : une leçon, un exercice maths, un exercice français, un exercice documentaire, un retour vers résultats.

**Tout contrôler en une commande (≈ 1 min, en parallèle)** — à lancer avant chaque commit :
```bash
node scripts/check-all.js            # données, index, quiz, audits, syntaxe, navigateur ; attendu : CHECK_ALL_OK
node scripts/check-all.js --rapide   # sans les tests navigateur
node scripts/smoke-ui.js             # interface seule : clavier physique, contraste ≥ 4,5 (tous les exercices, 2 thèmes), file://, hors ligne
node scripts/smoke-devices.js        # 23 téléphones et tablettes, debout et couchés, encoches et texte agrandi ; attendu : SMOKE_DEVICES_OK
```

**Validateurs complémentaires (Node, sans dépendance) :**
```bash
node scripts/validate-subjects.js   # chaque sujet des 5 niveaux doit être reconnu par Storage.canonicalizeSubjectId (sinon ses records n'ont pas de matière pour les badges)
node scripts/validate-maps.js       # à lancer après tout ajout de carte map-locate ou d'exercice board-interactive
node scripts/check-lesson-quiz.js   # à lancer après TOUTE modification d'un bloc `check` : couverture des quiz + les 5 règles éditoriales (docs/lesson-guidelines.md)
```

**Filet anti-régression sur la totalité du contenu (`scripts/smoke-exercises.js`)** : démarre **chaque** exercice des 5 niveaux dans un vrai navigateur, génère plusieurs questions par exercice et signale tout ce qui rend un exercice injouable — sortie en `failSafeExit`, problème rejeté par les validateurs runtime, réponse vide, ou bonne réponse absente de ses propres `choices`. C'est le seul contrôle qui voie ces défauts : les validateurs hors-runtime vérifient la *forme* des données, pas ce qu'un moteur produit réellement sur un tirage donné. Il a trouvé 2 exercices d'angles droits injouables (énoncé « touche tous les angles droits » sur un parallélogramme qui n'en a aucun) passés au travers de toute la chaîne existante.
```bash
export NODE_PATH="C:/Users/fayne/AppData/Local/npm-cache/_npx/48b1ca104c3549f4/node_modules"
node scripts/smoke-exercises.js     # démarre son propre serveur ; attendu : SMOKE_EXERCISES_OK
node scripts/smoke-update.js        # service worker et bandeau de mise à jour (serveur en 127.0.0.2) ; attendu : SMOKE_UPDATE_OK
```
Playwright est emprunté au cache npx, **jamais** ajouté en dépendance du projet (même convention que la compétence `verify`).

**Anti-doublon et référencement (`scripts/build-content-index.js`)** : `--check` échoue si un `id` d'exercice/leçon est dupliqué (les validateurs historiques ne vérifient l'unicité que *par fichier* ; or un `id` est une clé de record côté utilisateur), si le registre des moteurs (`data/engine-registry.json`) diverge de `Validators.knownEngines`/`$knownEngines`, si les routes de validation de dataset (`board-interactive`/`matching`/`word-order`/`cloze-fill-in`…) divergent entre `js/validators.js` (`validateExerciseData`) et `scripts/validate-data.ps1` (boucle `$script:ExerciseRefs`), si les énumérations imbriquées (types `board-interactive`, subtypes/modes `conversion`) divergent entre ces deux mêmes fichiers, ou si `CONTENT_INDEX.json` est périmé. Ce garde-fou de routes existe parce qu'un tel écart a déjà cassé au clic les exercices `word-order` narratifs en prod malgré un `validate-data.ps1` vert. Il rapporte en **avertissement** (non bloquant) les doublons « mous » légitimes du contenu historique (variantes bonus, banque étalée sur plusieurs exercices) — leur but est de rendre visibles les viviers `dataFile::category` déjà utilisés pour ne pas **en créer de nouveaux**. `CONTENT_INDEX.json` (racine, généré) et `data/engine-registry.json` sont de l'**outillage** exclu du bundle runtime (voir `regenerate-data-bundle.ps1`) ; le registre est documenté dans `docs/engine-registry.md`.

**Vérification de syntaxe rapide sur un fichier JS modifié :**
```bash
node --check js/app.js
```

**Autres scripts utilitaires (`scripts/`)** : `build-content-index.js` (index anti-doublon + garde-fou du registre des moteurs + absence de BOM dans `data/` — voir ci-dessus), `strip-data-bom.js` (retire le BOM UTF-8 des fichiers de `data/` ; à relancer si `--check` le signale, typiquement après un `Out-File` ou un `Set-Content -Encoding UTF8` PowerShell 5.1), `repair-json-encoding.ps1` / `fix-french-lib-visible.ps1` (répare le mojibake UTF-8 récurrent dans les JSON historiques), `generate-content-architecture.js` (régénère `CONTENT_ARCHITECTURE.md` depuis les fichiers de niveau — à relancer après toute vague de contenu), `inventory-assets.ps1`, `enrich-documentary-data.ps1`, `refresh-local-data.ps1`, `process-card-images.py` (pipeline images de cartes du Grimoire, voir l'agent `card-image-processor`).

**Créer des exercices en lot sans doublon** : l'agent `exercise-author` (`.claude/agents/exercise-author.md`) produit des lots d'exercices/leçons sur un niveau + sous-thème donnés, en consultant `CONTENT_INDEX.json` pour ne pas dupliquer un vivier existant, puis déroule tout le workflow de validation ci-dessus. Voir aussi `docs/engine-registry.md`.

Il n'y a pas de tests unitaires : la vérification passe par `check-all.js` ci-dessus + un regard sur l'écran modifié (`SMOKE_UI_SHOTS=<dossier>` enregistre les captures).

## Lancer l'app

Pas de serveur dédié requis : ouvrir `index.html` directement (`file://`) ou via n'importe quel serveur statique. Le code gère les deux : en `file://`, `App.fetchJson`/`fetchText` lisent en priorité `js/data-bundle.js` (JSON/SVG encodés en base64) plutôt que de `fetch()` (qui échoue sous `file://`) ; sinon fetch réseau d'abord, avec repli sur le bundle si le fetch échoue.

En dev servi en local (`localhost`/`127.0.0.1`/`192.168.*`), `js/bootstrap.js` **désenregistre automatiquement le service worker et vide les caches** au chargement (avec un reload forcé une fois) — évite de servir une version cachée pendant le développement. Ce comportement ne s'applique pas en production.

`preview-local.html` : aperçu autonome des leçons (hors flux SPA complet), utile pour itérer vite sur le contenu.

## Architecture

### Chaîne de rendu d'un exercice

`data/{niveau}.json` déclare un exercice avec `engine` + `params` → `js/engines.js` (`Engines.run`) dispatch selon `engine`/`params.type` vers le bon générateur dans un des modules `engines-*.js` → sortie standardisée (`question`, `answer`, `inputType`, `isVisual`, `visualType`, `data`) → `js/ui.js` (ou `ui-board.js`/`ui-visuals.js`/`ui-documentary.js` selon `visualType`) rend le HTML → `js/app.js` orchestre le cycle question → validation → score → résultat.

**Ne jamais changer un contrat `engine` + `params` sans mettre à jour les deux validateurs** (`js/validators.js` runtime + `scripts/validate-data.ps1` hors-runtime) — ils doivent rester strictement synchronisés, sinon un contenu invalide passe en prod ou un contenu valide est rejeté à tort.

`js/app.js` (le cœur : navigation/machine à états, cycle de jeu, profils, préférences, synthèse vocale, onboarding, « Nouveautés ») est complété par 4 modules fusionnés sur le même objet `App` via `Object.assign(App, {...})` (découpage mécanique, `this.state` et les appels croisés restent partagés) : `js/app-quiz.js` (Le Grand Quiz), `js/app-champion.js` (Mode Champions), `js/app-grimoire.js` (Grimoire : cartes, boosters, `mapCollectionDefinitions`), `js/app-parents.js` (Espace parents). `index.html` les charge juste après `app.js` et avant `bootstrap.js` ; `sw.js` les précache dans `APP_ASSETS`.

Modules `engines-*.js` :
- `engines-core.js` : utils partagés (`rnd`, `pick`, `pickUnused` — tirage sans répétition dans une session, `shuffle`, romanisation)
- `engines-math.js`, `engines-french.js`, `engines-documentary.js` : générateurs par domaine
- `engines-board.js` : activités interactives non-QCM (tap-features, shape-classify, point-on-grid, symmetry-complete, fraction-build, map-locate, memory-match, angle-classify, angle-measure, construction-report, number-line-place, number-line-frame) — rendues par `ui-board.js`

### Structure du contenu (`data/`)

Niveau → `subjects[]` → `subthemes[]` → `lessons[]` et/ou `exercises[]`. Une leçon est `{ id, title, subtitle, format: "lesson-card", blocks[] }`, blocs supportés : `paragraph`, `example`, `tip`, `bullets`, `mini-table`, `listen` (mots à écouter, `lang` fr|en), `check` (quiz de fin). Voir `technicalaspect.md` section 4 pour le modèle complet et `docs/lesson-guidelines.md` pour la règle éditoriale (une notion par leçon, exemple concret obligatoire, 3-5 blocs).

`data/french/*.json` (spelling, conjugation, homophones, grammar, reading) est une bibliothèque partagée chargée une fois, indépendante des fichiers de niveau, passée en `lib` aux moteurs français.

### Bundle et offline

**Chargé à la demande depuis v4.77.0** (`App.ensureDataBundle`) : jamais dans `index.html` ni dans le précache, car ses 12 Mo retardaient le démarrage de plusieurs secondes sur téléphone. Conséquence : tout nouveau fichier de `data/` lu par l'app doit être ajouté à `APP_ASSETS` dans `sw.js`. `js/data-bundle.js` embarque **tout** `data/**/*.{json,svg}` en base64 (sauf `data/maps/*.json`, jamais lus au runtime, exclus par le script). Il doit être régénéré après **tout** changement dans `data/`, sinon le mode `file://` et le fallback offline servent du contenu périmé.

`sw.js` : le `CACHE_NAME` dérive de `APP_VERSION` (`js/version.js`, source unique, aussi affichée dans l'UI) — `APP_VERSION` doit être incrémentée à **chaque** déploiement modifiant `data/*.json` ou du code JS/CSS, sans ça le navigateur considère `sw.js` inchangé et ne retélécharge jamais rien (particulièrement bloquant sur iOS/Safari). Mise à jour (v4.72.0) : l'installation d'une version ne précache que le code, les données et le catalogue (≈ 4 Mo) ; les 227 images de cartes (23 Mo) vivent dans un cache **persistant** `dn-cards-rN`, rempli en arrière-plan (`WARM_CARDS`) — remplacer une image en place = incrémenter `rN` dans `sw.js`. Le gestionnaire de `js/bootstrap.js` cherche une nouvelle version tout seul (chargement, retour au premier plan, reconnexion, toutes les 30 min) et affiche un bandeau « Actualiser » (caché pendant un exercice) : le nouveau worker n'est jamais activé sans demande. Le bouton « Mettre à jour l'application » (`App.forceAppUpdate()` → `window.dnUpdates.checkNow()`) force la vérification et applique tout de suite. Tout changement de `sw.js` ou du gestionnaire se vérifie avec `node scripts/smoke-update.js` (attendu : `SMOKE_UPDATE_OK`) en plus de `smoke-exercises.js`.

### Cartes interactives (`map-locate`)

Sous-système à part avec ses propres règles — lire `docs/maps-architecture.md` avant tout ajout/modif. En résumé : un exercice `map-locate` relie un SVG (`data/maps/*.svg`, un `<path id="zone" data-name="Nom">` par zone cliquable), une banque de questions (`targetZoneId` doit matcher un id du SVG), et une entrée dans `mapCollectionDefinitions` (`js/app-grimoire.js`) pour la collection à débloquer. `node scripts/validate-maps.js` vérifie ces cohérences croisées.

### `storage.js` (localStorage)

Bien plus large que "profils/scores" : gère aussi l'économie du Grimoire (pièces, boosters, cartes possédées, poids de tirage par rareté — voir `docs/grimoire-economy.md` pour la logique d'équilibrage), l'évolution d'avatar, les séries de jours consécutifs (streak), les badges de maîtrise par matière (`canonicalizeSubjectId`), le Mode Champions, le Grand Quiz, les préférences (PIN parental, vitesse de synthèse vocale), export/import complet des données d'un profil. Toute lecture/écriture passe par des clés préfixées `dn_`, avec fallback `localStorage → sessionStorage → mémoire` et sanitation défensive (voir `SECURITY.md` §3).

### Sécurité / robustesse

Pas de backend, donc la sécurité porte sur la robustesse des données et l'absence d'injection DOM. `js/security.js` (`SecurityUtils.escapeHtml`/`escapeAttr`/`sanitizeId`/`safeImagePath`) doit systématiquement échapper tout texte dynamique inséré en HTML (questions générées, libellés, contenu de moteurs procéduraux) — jamais de `innerHTML` avec du contenu non échappé. Détail complet dans `SECURITY.md`.

## Conventions de contribution

- Ne pas mélanger plusieurs zones critiques (data / UI / moteurs / validateurs) dans un même changement sans raison claire.
- IDs (`exercise.id`, `lesson.id`, `card.id`, etc.) doivent rester stables une fois publiés — ils sont utilisés comme clés de records/scores sauvegardés côté utilisateur.
- UTF-8 strict partout (sans BOM dans `data/`), français correct et accentué. Ne jamais introduire de mojibake, `\uXXXX` inutiles ou apostrophes dégradées dans du contenu visible — c'est une dette technique récurrente du projet (voir les scripts `repair-*-encoding*.ps1`).
- `choices` dans un exercice à choix doit toujours contenir la valeur `answer`.
- Préférer plusieurs petits lots de contenu cohérents à une grosse vague instable ; épaissir une catégorie trop faible avant d'ouvrir une nouvelle surface visible dessus.
- Toute évolution significative doit être répercutée dans la doc concernée (`README.md`, `technicalaspect.md`, `SECURITY.md`, `docs/curriculum-delta-cp-cm2.md`).

## Agents : deux au plus en même temps

**Au plus 2 agents tournent en même temps, délégations comprises** (`curriculum-lead` qui confie un lot à `exercise-author`, cela fait 2). La règle vaut pour les audits (`curriculum-auditor`, `content-quality-auditor`), pour la production (`exercise-author`, `curriculum-lead`) et pour tout autre agent. *Limite passée de 1 à 2 le 2026-09-28, à la demande de l'utilisateur.*

- **Pas de déploiement en masse sur tous les niveaux sans contrôle réel.** Le cycle est : rapport de l'agent → vérification de ses affirmations **dans les données** (jamais sur parole) → commit → lot suivant. Une demande du type « rafraîchis les quatre autres audits » se traite par lots de 2 au plus, jamais d'un seul coup.
- **Au-delà de 2 agents simultanés, une validation explicite de l'utilisateur est obligatoire**, et elle ne peut pas être contournée par le mode auto ni par `bypassPermissions`. Ce n'est pas qu'une consigne, c'est appliqué par `.claude/hooks/agent-concurrency-guard.js`, branché dans `.claude/settings.json` :
  - `PreToolUse` sur `Agent` : **refus** (`deny`) dès que 2 agents tournent déjà. Un `deny` de hook est respecté dans tous les modes, contrairement à un `ask`, que le classifieur du mode auto peut trancher seul ;
  - seul l'utilisateur lève le refus, en écrivant **`#agents-simultanes-ok`** dans son propre message (hook `UserPromptSubmit`) : autorisation valable 10 minutes. **`#agents-reinitialiser`** vide le registre si un agent est mort sans signal de fin (sinon, péremption automatique au bout de 3 h) ;
  - le registre des agents en cours est tenu par `SubagentStart` / `SubagentStop` dans `.claude/.etat-agents/` (ignoré par git, journal dans `journal.log`). Un hook anti-falsification refuse tout outil d'écriture ou toute commande shell qui y touche : l'assistant ne peut pas se fabriquer une autorisation.
- **Ne jamais contourner, désactiver ou modifier ce garde-fou** (script, `settings.json`, `disableAllHooks`) sans demande explicite de l'utilisateur. Face au refus : attendre la fin d'un agent en cours, ou expliquer à l'utilisateur pourquoi davantage d'agents simultanés seraient nécessaires et le laisser décider.
- **Pourquoi** : garder un contrôle réel. L'expérience l'a montré deux fois : 8 puis 5 agents lancés ensemble sont tous tombés sur la limite de session, et une partie du travail a été perdue. Exiger aussi de chaque agent qu'il **écrive son livrable tôt**, quitte à l'affiner ensuite.

## Attente d'une réponse de l'utilisateur

**Quand le traitement est fait et qu'une réponse de l'utilisateur est attendue, on s'arrête jusqu'à son retour. Point.** On le dit une seule fois (ce qui est fait, ce qui est attendu, les options), puis plus aucun message : pas de relance, pas de « j'attends toujours », pas de reformulation.

- Aucun hook `Stop` (ni objectif `/goal`) ne doit forcer la reprise quand la suite dépend d'une décision de l'utilisateur. Un tel mécanisme a produit une trentaine de messages identiques en boucle le 2026-09-28. Il n'y a volontairement aucun hook `Stop` dans `.claude/settings.json`, et il ne faut pas en ajouter.
- Les hooks du projet (garde-fou des agents, voir ci-dessus) ne relancent jamais la conversation : ils ne font que refuser ou enregistrer.

## Documentation existante (à consulter selon le sujet touché)

- `README.md` — vue d'ensemble produit et fonctionnement général
- `technicalaspect.md` — référence technique détaillée (modules, modèle de données, navigation)
- `CONTRIBUTING.md` — règles de contribution complètes
- `SECURITY.md` — surface de sécurité et contrôles en place
- `CONTENT_ARCHITECTURE.md` — inventaire généré des leçons/exercices par niveau et matière (régénérer via `node scripts/generate-content-architecture.js`)
- `docs/lesson-guidelines.md` — règle éditoriale des leçons
- `docs/maps-architecture.md` — sous-système cartes interactives
- `docs/grimoire-economy.md` — équilibrage économique du système de cartes à collectionner
- `docs/curriculum-delta-cp-cm2.md`, `docs/curriculum-audit-*.md` — alignement avec le programme scolaire français
- `docs/content-production-backlog.md` — historique et backlog de production de contenu
- `docs/platform-target.md`, `docs/storage-gap.md` — notes de plateforme/stockage
- `.claude/agents/card-image-processor.md` — agent dédié au pipeline des illustrations de cartes du Grimoire (traitement PNG → WebP, intégration catalogue)
- `.claude/agents/doc-propagator.md` — agent qui répercute une évolution du projet dans toute la doc concernée : distingue docs générées (régénérées par script) et docs rédigées, met à jour, régénère les artefacts, bump `APP_VERSION`, valide
- `.claude/agents/security-auditor.md` — agent d'audit de sécurité/robustesse (injection DOM, échappement, stockage local, service worker) ; diagnostique uniquement et régénère un rapport daté `docs/security-audit-<date>.md`, n'applique aucun correctif
- `.claude/agents/ui-craftsman.md` — agent d'interface et de rendu visuel cross-plateforme (responsive, thèmes clair/sombre, tactile/clavier) ; corrige directement `css/app.css` et `js/ui*.js`
