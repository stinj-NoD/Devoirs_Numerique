# Registre des moteurs d'exercices

Référence lisible des 13 moteurs (`engine`) et de leurs sous-types (`params.type`).
Version humaine de **`data/engine-registry.json`**, la source machine-lisible.

> **Ces deux fichiers sont de l'OUTILLAGE.** Ils ne sont pas embarqués dans
> les bundles (`js/data-bundle-common.js`/`data-bundle-<niveau>.js`) et ne
> sont jamais lus au runtime — ils servent à l'agent
> `exercise-author` et au garde-fou de cohérence de `scripts/build-content-index.js`.
> Ils n'ont **aucun** impact sur le poids servi ni sur le mode `file://`.

## Où vit la vérité (et pourquoi ce registre existe)

Le dispatch réel des moteurs est un `switch` impératif dans
[`js/engines.js`](../js/engines.js) (`Engines.run`), qui délègue aux modules
`js/engines-{math,french,board,documentary,core}.js`. La liste blanche des
`engine` autorisés est aujourd'hui **répétée à l'identique dans trois endroits** :

- `Validators.knownEngines` — [`js/validators.js`](../js/validators.js)
- `$knownEngines` — [`scripts/validate-data.ps1`](../scripts/validate-data.ps1)
- `engines` — [`data/engine-registry.json`](../data/engine-registry.json)

On ne fusionne **pas** ces sources en une seule consommée au runtime (le risque
sur le dispatch critique est disproportionné). À la place,
`scripts/build-content-index.js --check` **échoue** si ces trois listes
divergent : toute dérive future est attrapée en validation, pas en production.

Le même garde-fou compare aussi trois énumérations littérales imbriquées,
dupliquées mot pour mot entre `js/validators.js` et `scripts/validate-data.ps1`
sans qu'aucune vérification croisée n'existait auparavant : les types valides
de `board-interactive` (colonne ci-dessous), les subtypes valides de
`conversion`, et ses modes `time`. Même classe de risque que les trois listes
`knownEngines`, à l'échelle d'un `engine` particulier plutôt que de la liste
globale.

## Trois natures de moteur (`sourceKind`)

| `sourceKind` | Ce que ça implique pour `params` | Doublon = ? |
|---|---|---|
| `pool` | requiert `dataFile` + `category` (banque `data/*.json` externe) | **même `dataFile::category`** → contenu identique |
| `library` | s'appuie sur `data/french/*.json` (aucun `dataFile`) | contenu dans la lib, pas dans les params |
| `generator` | params autonomes, contenu tiré au hasard | contenu dans le code, pas dans les params |

**Conséquence pour détecter les doublons** : deux exercices `pool` qui pointent
le même `dataFile::category` tirent leurs questions du **même vivier** — c'est le
signal fort d'habillage redondant. Pour `library`/`generator`, un même contrat
`engine+params` ne signifie **pas** un contenu identique (d'où : contrat identique
= *warning informatif*, jamais bloquant).

## Les 13 moteurs

| `engine` | Nature | `params.type` | Ex. dans les données |
|---|---|---|---|
| `math-input` | generator | `add-simple`, `add-trou`, `sub-simple`, `mult`¹², `complement`¹², `decimal-place`¹², `dictée-nombres`, `calc-mental`, `oiseau-math`, `cibles`, `half`, `double`, `division-simple`¹⁰, `division-reste`¹⁰, `division-posed`¹², `operation-posed`⁶¹², `place-value`, `proportionnalite`, `pourcentage`¹⁰, `aire-rectangle`, `volume-pave`, `echelle`, `vitesse`, `bar-chart-read`, `data-table-read`, `pie-chart-read`, `average-compute`, `spelling`¹, `clock`¹², `fraction-view`, `fraction-operation`³, `number-spelling`, `carre-somme` | ~164 |
| `choice-engine` | mixed | `factual-qcm` (**pool**), `gender-articles`, `article-choice`, `plural-choice`, `word-class-choice`, `grammar-cloze`, `homophone-duel` (library)¹², `compare-decimals`¹⁰, *(défaut)* `compare` | ~539 |
| `board-interactive` | pool | `tap-features`¹¹, `shape-classify`, `point-on-grid`⁹, `symmetry-complete`, `map-locate`, `memory-match`, `angle-classify`, `angle-measure`, `construction-report`, `fraction-build`², `number-line-place`⁵, `number-line-frame`⁵ | ~42 |
| `conversion` | generator | — (`modes`, `memo`, `units`, `decimals`¹²), `metric-area`⁴ | ~29 |
| `conjugation` | library | — (`persons`) | ~47 |
| `reading` | library | — (item `plain`¹³) | ~51 |
| `audio-spelling` | library | — (`unit`¹³) | ~44 |
| `cloze-fill-in` | library | — | ~5 |
| `matching` | pool | — (`dataFile`, `category`) | ~49 |
| `word-order` | pool | — (`dataFile`, `category`), item `variantes`⁷ | ~13 |
| `timeline` | pool | — (`dataFile`, `grade`, `mode`∈{order,place}, `timelineId`, `difficulty`)⁸ | ~22 |
| `clock` | generator | — | ~6 |
| `counting` | generator | — | ~2 |

¹ `spelling`, `clock`, `fraction-view`, `number-spelling`, `carre-somme` sont
branchés **avant** `calculate()` dans [`js/engines.js`](../js/engines.js).
² `fraction-build` est le seul type `board-interactive` **sans** `dataFile`.
³ `fraction-operation` (addition/soustraction de fractions) est un moteur
distinct de `fraction-view` (lecture/représentation d'une fraction unique) —
ne pas les confondre. `level` 1-2 = dénominateurs identiques ; `level` 3 =
dénominateurs différents mais l'un multiple de l'autre (dénominateur commun
donné dans l'énoncé, pas de PPCM demandé à l'élève ; cas général hors scope).
⁴ `metric-area` convertit cm²/dm²/m²/mm² avec une progression **x100** par
palier, contrairement au subtype `metric` existant (x10) — tableau d'unités
et facteurs dédiés dans `js/engines-math.js`.
⁵ `number-line-place`/`number-line-frame` (ligne numérique graduée) n'acceptent
que des graduations **discrètes indexées** (`board.tickCount`), jamais un
placement continu avec marge d'erreur — le seul mode de validation réellement
câblé par `App.validateAnswer()` est une égalité stricte de chaîne canonique.
`number-line-place` : `task.targetIndex` (un point). `number-line-frame` :
`targetIndices` (exactement 2, encadrement). La conversion valeur réelle
(nombre entier, fraction...) → index de graduation se fait à l'écriture du
contenu, jamais au runtime.
⁶ `operation-posed` accepte un paramètre optionnel `decimals` (0-2, défaut 0) et un paramètre optionnel `maxResult` (entier 20-20000, addition seulement) qui plafonne la somme : `ce1-addition-posee-centaines` l'emploie (`maxResult: 1000`) pour tenir son titre « jusqu'à 1000 ». Absent, comportement historique inchangé (CE2 et CM1 partagent le niveau 2).
pour poser des opérations avec des nombres décimaux — implémenté en entiers
mis à l'échelle (jamais de flottant JS), formaté en chaîne virgule côté
moteur avant `standardize()`. `mult` + `decimals>0` est restreint à
décimal × entier (le second opérande reste toujours un entier), jamais
décimal × décimal.

⁷ `word-order` : un item de phrase accepte un champ optionnel `variantes` (tableau de
phrases tout aussi justes, faites **exactement des mêmes mots** : adverbe avant ou
après le participe, par ex.). Le moteur ignore toute variante qui n'a pas le même
multiensemble de mots, et `App.validateAnswer` les accepte en plus de l'ordre attendu
(jamais plus qu'une phrase identique mot pour mot) ; les deux validateurs refusent un
item narratif (`sentences`) ou une variante dont les mots diffèrent.
⁸ `timeline` mode `order` : la frise `timelineId` est un **vivier**. Dès qu'elle compte
plus de 4 repères, le moteur en tire 4 au hasard à chaque question (puis les trie par
année, puis par `order`) ; une frise de 4 repères sert donc toujours le même puzzle. Le
quatuor n'est jamais reposé deux fois dans une séance (`usedSet`). Deux repères de même année
portent un champ `order` (1, 2…) qui fixe leur classement : sans lui l'ordre attendu dépendait
du tirage. Un vivier de 7 à 12 repères suffit à varier les puzzles.
Mode `place` : `difficulty` (entier ou liste) filtre les repères ; chaque niveau doit
compter au moins autant de repères que de questions. Les dates proposées en distracteurs
sont écartées de plus de 2 ans de la bonne date tant que le vivier le permet.

⁹ `point-on-grid` : la grille a `board.width` colonnes et `board.height` lignes,
numérotées à partir de 0 ; une cible `task.target` hors de `[0, width − 1] × [0, height − 1]`
n'a aucune intersection à toucher et est **refusée par les deux validateurs** (elle avait
rendu deux exercices injouables au CM1 et au CM2). Champ facultatif `board.outline` : suite
d'au moins 3 points `[x, y]` en coordonnées de la grille, dessinée derrière le quadrillage
(contour de la France de `cm2_reperes_france_grille`).

¹⁰ Paramètres de calcul ajoutés au CM2 (v4.63.0), tous optionnels, comportement historique inchangé s'ils sont absents :
`division-simple` et `division-reste` acceptent `divisors` (liste des diviseurs tirés) et `quotient` (`[min, max]`) ;
`division-reste` accepte en plus `ask: "reste"` pour demander le reste de la division plutôt que le quotient ;
`pourcentage` accepte `minMultiple` (le nombre de départ vaut au moins `minMultiple` × le pas, ce qui écarte « 20 % de 10 ») ;
`operation-posed` accepte `level` 4 et 5 (nombres de 5 et de 6 chiffres) pour l'addition et la soustraction ;
`compare-decimals` accepte `wholeParts: "mix"` (parties entières différentes) et `distinctWriting: true` (jamais deux écritures identiques).
`division-posed` n'affiche plus les produits partiels en mode quotient (ils laissaient lire le quotient) ; ils restent visibles en mode `ask: "reste"`, sauf ceux de la dernière étape (voir la note ¹⁹).

¹¹ `tap-features` : `drawing.markersOnReveal: true` ne dessine les chevrons d'angle droit qu'à la correction ;
`drawing.texts` (liste `{ x, y, text, anchor }`, `anchor` ∈ {start, middle, end}) pose des étiquettes sur le dessin
(noms des villes de `cm2_villes_france_tap`). Le dessin lui-même (`lines`, `circles`) ne porte aucune réponse.

¹² Paramètres de **progression entre niveaux** (v4.64.0), tous optionnels, comportement historique inchangé s'ils sont absents. Ils servent à
ce qu'un même exercice ne soit plus identique d'un niveau à l'autre (contrôle `contrat-identique` de `build-content-index.js`) :
`mult` accepte `mode` (`produit` par défaut, `facteur` « 7 × ? = 56 », `division` « 56 : 7 = ? », `mixte`) et `tables` (tables tirées quand `table` vaut `mix`) ;
`complement` accepte `multipleOf` (le nombre donné est un multiple de ce pas : dizaines entières, puis multiples de 5) ;
`decimal-place` accepte `decimals: 3` (ajoute les millièmes) ;
`division-posed` accepte `divisors` (liste d'entiers 2-99) et `dividend` (`[min, max]`, 10-99 999) qui recalibrent le niveau ;
`operation-posed` accepte `carry: true` (au moins une retenue ou un emprunt, addition et soustraction) ;
`conversion` `metric` accepte `decimals` (0, 1 ou 2 : valeur de départ décimale) ;
`clock` accepte `level: 4` (lecture à la minute près, avec graduations des minutes) ;
`homophone-duel` accepte `level` (`ce1`, `ce2`, `cm1`, `cm2`) : les phrases de `data/french/homophones.json` portent un champ `level`, et un exercice ne tire que
celles de son niveau (une phrase sans champ reste disponible pour tous). `mix_all` tire d'abord une catégorie qui compte au moins une phrase du niveau.

¹³ Ajouts de la passe « Mineurs du CP » (v4.65.0), optionnels : `audio-spelling` accepte `unit` (`mot` par défaut, `syllabe`) qui fixe Depuis la v4.78.0 : `lang` (`fr` par défaut, `en`) choisit la voix, et un mot peut porter `hint`, son sens en français. Un item de `factual-qcm` peut porter `audio`, dit dans la langue `lang` du fichier de données.
la consigne affichée et lue (une réponse à espaces est reconnue comme phrase : « Écoute la phrase puis écris-la ») ; un item de `reading` accepte
`plain: true` (le mot s'affiche d'un bloc, sans coloration des syllabes). Le générateur procédural d'un `math-input`, d'un `conversion`, d'un `clock`
ou d'un `counting` ne répète plus une question dans une série (`Engines.unique` : jusqu'à 30 retirages) ; la pastille Jour/Nuit de `clock` n'apparaît
qu'à partir du niveau 3 (cadran à 24 heures).

¹⁴ Ajustements de la passe « Mineurs du CE1 » (v4.66.0), sans nouveau paramètre : `mult` en mode `produit` tire le second facteur de 1 à 10
(« × 0 » n'est enseigné nulle part en cycle 2 ; dix valeurs pour dix questions, donc une série pose la table entière) ; `clock` des niveaux 1 et 2 affiche
la consigne « Écris l'heure en chiffres : deux chiffres pour l'heure, deux pour les minutes » (la réponse se tape en quatre chiffres) ;
`homophone-duel` reprend la graphie du bouton quand la réponse n'en diffère que par la casse (phrase qui commence par « On »).

¹⁵ Ajustements de la passe « Mineurs du CE2 » (v4.67.0), sans nouveau paramètre : `division-posed` en mode `ask: reste` ne tire plus un dividende
multiple du diviseur (il est décalé de 1, vers le haut ou vers le bas selon la borne), de sorte que le reste n'est jamais nul ; `cibles` (fléchettes)
affiche la consigne « Additionne les points des flèches : chacune vaut le nombre de sa zone. » hors habillage `skin: money` (la question était vide) ;
`conjugation` passe par `Engines.unique` (la clé d'unicité inclut pronom, infinitif et temps : une même forme n'est plus posée deux fois dans une série).

¹⁶ Ajustements de la passe « Mineurs du CM1 » (v4.68.0). **Deux paramètres facultatifs nouveaux** (les deux validateurs et `data/engine-registry.json`
sont à jour) : `operation-posed` accepte `mixed: true` (booléen, `add`/`sub`, `decimals: 2`) — une fois sur deux le premier terme n'a qu'une décimale
(« 12,4 + 7,35 »), la case manquante reste vide dans la pose (`data.aDecimals`, `blankTail` côté `ui-visuals.js`), ce que la leçon des décimaux posés enseigne ;
`dictée-nombres` accepte `min` (borne basse du tirage) : les trois dictées du CM1 couvrent trois paliers distincts (jusqu'à 100 000, de 100 000 à 999 999,
de 500 000 au million). **Sans nouveau paramètre** : `validateAnswer` accepte un décimal saisi sans son zéro final (« 157 » = « 157,0 », comparaison numérique
quand la cible a la forme `\d+,\d+`) ; `shape-classify` dessine la figure (SVG en ligne : carré, rectangle, losange, cercle, triangle, équilatéral, isocèle)
dans chaque pastille ; `symmetry-complete` accepte `board.axis: { type: 'horizontal', y }` en plus de l'axe vertical ; `proportionnalite`, `bar-chart-read`
et `data-table-read` élident « de » devant une voyelle (`deElide`) et mettent le libellé au singulier pour la quantité 1 ; `average-compute` borne la valeur
dérivée à `maxValue` (plus de note de 39 sur 20) ; `place-value` en `ask: 'value'` ne demande que des chiffres non nuls ; `aire-rectangle` ne tire plus un
carré ; `fraction-operation` en addition écarte le dénominateur 2 (`1/2 + 1/2`).

¹⁷ Ajustements de la passe « Mineurs du CM2 » (v4.69.0). **Un paramètre facultatif nouveau** (les deux validateurs et `data/engine-registry.json`
sont à jour) : `fraction-build` accepte `hideCount: true` (booléen) — la consigne ne donne plus le nombre de parts à toucher (« Construis la fraction 3/11 :
touche les parts qui la représentent. » au lieu de « Touche 3 parts sur 11… »), de sorte que l'enfant doit lire la fraction ; sans le paramètre, la consigne
historique est conservée. **Sans nouveau paramètre** : `operation-posed` avec `decimals > 0` retire du tirage un opérande affiché à zéro final (« 12,50 » ;
jusqu'à 50 reprises) ; `proportionnalite` écrit « combien d'euros » quand l'unité est « € » ; `shape-classify` dessine en plus le parallélogramme, le
triangle rectangle, le triangle obtus, le pentagone et l'hexagone ; la frise (`timeline-order`, `timeline-place`) accentue ses consignes ; la carte de QCM
documentaire (`.factual-card`) prend les fonds du thème sombre.

¹⁸ Correctifs d'affichage signalés sur téléphone (v4.70.0), **sans aucun changement de contrat** (ni paramètre, ni validateur, ni donnée). `division-posed` :
la potence garde sa forme de cahier (dividende | diviseur, barre horizontale sous le diviseur, barre verticale sur toute la hauteur) à toutes les largeurs —
sous 520 px elle basculait en colonne, ce qui plaçait les deux barres n'importe où — ; les colonnes sont calées sur la largeur d'un chiffre (`em`) et le signe
« − » se place juste à gauche du nombre soustrait. `cibles` (fléchettes) : le dessin passe sous une consigne raccourcie (« Additionne les points des
flèches. », qui ne répète plus la règle) et occupe la largeur de la carte (jusqu'à 340 px au lieu de ~100 px) ; les valeurs de zone sont de gros chiffres
sombres à liseré blanc, toujours en haut de leur bande (y compris dans le disque central), et les flèches sont réparties par zone — arc qui évite le haut
dans les anneaux, emplacements fixes sous le chiffre dans le disque central — au lieu de suivre l'angle tiré par le moteur, pour ne plus se chevaucher ni
masquer un chiffre. L'angle `hits[].angle` fourni par le moteur ne sert plus qu'à varier légèrement la position.

¹⁹ Retour sur la division posée (v4.71.0), **sans aucun changement de contrat** (ni paramètre, ni validateur, ni donnée). Mode quotient : la consigne devient
« Quel est le quotient entier ? » avec la précision « Combien de fois 7 dans 169 ? Sans virgule. » (classe `.instruction-hint`), et le panneau s'intitule
« Quotient entier » — pour 502 : 4 l'enfant ne savait pas pourquoi on attendait 125 et non 125,5. L'explication rappelle aussi qu'on ne met pas de virgule.
Mode `ask: "reste"` : la dernière étape est cachée — la soustraction finale est une ligne de cases vides (`.division-cell-blank`, barre conservée) et le
reste est masqué ; il ne restait sinon qu'une soustraction visible à effectuer (« 126 − 119 = ? ») sans jamais diviser. Les étapes précédentes restent
visibles comme appui. Le reste est désormais masqué **en entier** : autant de cases que de chiffres de `diviseur − 1` (la longueur du reste ne se lit pas non
plus), saisie rangée à droite. Avant, seul le dernier chiffre l'était : pour un reste à deux chiffres (diviseur ≥ 12), le premier s'affichait en clair et la
saisie « 14 » s'écrivait « 114 ».

²⁰ Mesure d'angle et schémas d'aire, passe « Mineurs restants du CM2 » (v4.74.0). **Trois champs facultatifs nouveaux**, sans changement de contrat pour les données existantes (les deux validateurs et `data/engine-registry.json` sont à jour) :
`angle-measure` accepte `drawing.baseAngle` (degrés, de −360 à 360 ; 0 = premier côté vers la droite) qui fait tourner le rapporteur avec le tracé, comme on tourne un vrai rapporteur,
et `drawing.fine` (booléen) qui ajoute les graduations de degré en degré ; le rapporteur est désormais chiffré (tous les 30°, ou tous les 10° en mode fin) et ferme son demi-cercle
par son diamètre. `factual-qcm` accepte un `figure` par item (`forme` : `L`, `T`, `accole` ou `retrait` ; `unite` : `cm` ou `m` ; `a` et `b` : [largeur, hauteur]) : schéma de figure composée
dessiné par `UIDocumentary._figureAire` (nombres bornés à 100 et formes de liste blanche, rien d'autre n'est inséré dans le SVG). **Sans nouveau paramètre** : la frise `timeline` en mode `order`
tire déjà quatre repères dans un vivier, `cm2-ordre-revolution-4` en compte maintenant six.

²¹ Suggestions transversales (v4.75.0). **Trois champs facultatifs nouveaux** (les deux validateurs et `data/engine-registry.json` sont à jour) : `operation-posed` accepte `showCarries: false`
(booléen, défaut `true`) qui supprime la ligne des retenues ou des emprunts, pour les exercices dont l'objet est de les repérer ; `calc-mental` accepte `decimal: true` (division seulement) :
`range` borne alors le dividende, jamais multiple du diviseur, et le quotient est un décimal exact écrit avec une virgule (45 : 10 = 4,5) ; `symmetry-complete` lit deux nouveaux types d'axe
dans les données (`board.axis.type` : `diagonal` avec `x1, y1, x2, y2` pour un axe oblique, réservé aux plateaux carrés, et `point` avec `x, y` pour le centre d'une symétrie centrale), sans changement de
validateur. `factual-qcm` accepte `figure.forme: quadrillage` (largeur, hauteur, points nommés A à F) pour lire des coordonnées. **Sans nouveau paramètre** : `calc-mental` en soustraction ne tire plus
deux nombres égaux (« 91 − 91 »).

²² Suggestions propres au niveau (v4.76.0). **Un schéma neuf, aucun paramètre neuf** : `factual-qcm` accepte `figure.forme: plan` (`largeur` 4 à 10, `hauteur` 3 à 7, `lieux` : 1 à 8 rectangles
`{ nom, x, y, l, h, couleur }` où `couleur` va de 1 à 4, `nord: true` pour la flèche du nord, `legende` : jusqu'à 4 lignes `{ couleur, texte }`) ; il est dessiné par `UIDocumentary._figurePlan` :
nombres entiers bornés, noms de 14 caractères au plus (lettres, chiffres, apostrophe, tiret, espace), rien d'autre n'est inséré, et tout écart fait renoncer au schéma (l'énoncé reste lisible).
`carre-somme` ne place plus dans la grille de distracteur plus grand que la somme à atteindre. `audio-spelling` lit déjà les mots à espaces : les dictées de déterminants du CE1 sont des groupes nominaux.

**Alias normalisés en entrée** (`js/engines.js`) : `compare`/`choice` → `choice-engine` ;
`oiseau` → `math-input` + `type:oiseau-math`.

## Ajouter un moteur ou un `params.type` (procédure)

1. Implémenter le générateur dans le module `js/engines-*.js` concerné et le
   brancher dans le `switch` de `js/engines.js`.
2. Ajouter les règles de validation en **miroir** dans `js/validators.js` **et**
   `scripts/validate-data.ps1` (cf. `CONTRIBUTING.md` — la double validation doit
   rester synchronisée).
3. Ajouter l'`engine`/le `type` dans `data/engine-registry.json`, puis
   régénérer ce document.
4. Lancer `node scripts/build-content-index.js --check` : il refusera de passer
   tant que les trois listes `knownEngines` ne coïncident pas.

## Champs détaillés par type

Les champs `params` attendus par chaque `params.type` (requis/optionnels et
contraintes numériques) sont énumérés dans `data/engine-registry.json`
(`engines.<engine>.paramsTypes.<type>.params` + `note`). L'agent `exercise-author`
lit ce JSON pour construire des `params` valides sans deviner.
