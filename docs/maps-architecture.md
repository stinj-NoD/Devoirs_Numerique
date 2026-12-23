# Architecture du sous-système cartes (map-locate)

Une page pour ne plus jamais se perdre. **Après toute modification :
`node scripts/validate-maps.js`** (vérifie toutes les cohérences ci-dessous).

## Les 4 fichiers d'un exercice de carte

```
data/{niveau}.json                 l'exercice et ses params
  └─ params: {
       type: "map-locate",
       mapId: "europe-countries",        ← identifiant logique (Collection)
       mapFile: "data/maps/europe-countries.svg",  ← le dessin
       dataFile: "data/board_map_locate_europe.json", ← les questions
       category: "cm1_map_europe_proche"
     }

data/board_map_locate_*.json       banque de questions
  └─ entrées: { targetZoneId, targetLabel, prompt }
     ⚠ targetZoneId DOIT être un id de <path> du SVG

data/maps/*.svg                    la carte
  └─ un <path id="zone" data-name="Nom"> par zone cliquable
     (chargé par fetchText, embarqué dans le bundle pour file://)

js/app-grimoire.js → mapCollectionDefinitions   la Collection "Cartes du monde"
  └─ un mapId par carte à débloquer (récompense ≥ 50 % sur un exercice)
```

## Points d'attention

- **`data/maps/*.json`** (métadonnées zones/capitales) : **jamais lus par le
  code**. Conservés sur disque comme référence (futurs quiz capitales ?) mais
  **exclus du bundle** par `regenerate-data-bundle.ps1`.
- **Mode Champions** : les exercices map-locate en sont exclus (le SVG n'y est
  pas préchargé, et une carte ne colle pas à un sprint chronométré) — filtre
  dans `startChampionMode`.
- **Rendu (v4.85.0, `UIBoard.renderMapLocate`)** : un atlas en aplats, de bas en
  haut : mer, hauts-fonds (halo des côtes), voisins en gris, tranche du relief,
  zones à toucher, pastilles des petits pays. Couleurs : jetons `--map-*` en fin
  de `css/app.css`, un jeu par thème.
  - `data-tone` (0 à 4) : couleur de la zone, calculée pour que deux voisines
    n'aient jamais la même.
  - `data-c="x y"` : point le plus à l'intérieur de la zone, où se pose son nom
    après la réponse.
  - `data-small="1"` : zone minuscule, entourée d'une pastille à toucher. Toucher
    la mer à moins de 24 px d'une zone compte aussi pour elle ; entre plusieurs zones, la
    carte zoome au lieu de compter une erreur (`UI.bindMapPan`).
  - Le trait est peint **avant** l'aplat (`paint-order: stroke`) : les limites
    internes (départements d'une région, pays d'un continent) disparaissent.
  - Voisins (`App.getMapContextFile`) : `world-continents.svg` pour les cartes
    `*-countries`, découpées dans le même planisphère ; `france-neighbours.svg`
    pour les régions, calé une fois pour toutes sur le contour de la France.
    Un simple décor : s'il manque, l'exercice se joue quand même.
  - Tout attribut nouveau dans un SVG doit entrer dans la liste blanche de
    `Validators.isSafeSvgMarkup`, sinon la carte est refusée.
- **Ajout d'une carte** (checklist) :
  1. SVG propre dans `data/maps/` (un path/zone, ids kebab-case, `data-name`,
     `data-tone`, `data-c`),
     source + licence dans `CREDITS.md`
  2. Banque `data/board_map_locate_<nom>.json`
  3. Exercice(s) dans le(s) fichier(s) de niveau
  4. `mapCollectionDefinitions` dans `js/app-grimoire.js` (sinon warning du validateur)
  5. SVG dans `DATA_ASSETS` de `sw.js` si servi hors bundle + bump CACHE_NAME
  6. `node scripts/validate-maps.js` puis régénérer le bundle

## Plateaux interactifs (board-interactive, hors cartes)

Mêmes règles de banque (`dataFile` + `category`, pool = tableau). Le validateur
contrôle aussi ces exercices (catégorie existante, non vide, ≥ 4 entrées
recommandées pour la rejouabilité). Les entrées de géométrie sont générées et
vérifiées mathématiquement (voir scratchpad des sessions passées) : symétries
recalculées, perpendicularité par produit scalaire, points sur segments.
