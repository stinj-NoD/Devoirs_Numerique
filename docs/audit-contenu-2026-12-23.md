# Audit du contenu scolaire, CP → CM2 (23 décembre 2026, v4.85.0)

**État (v4.85.1)** : majeurs 1, 2 et 3 et mineurs 1 à 12 corrigés. Restent les majeurs 4, 5 et 6, et les mineurs 13 à 16. Pour l'Everest et les frères Lumière, les sources consultées ne tranchent pas : les bulles ont reçu une formulation neutre. Le texte ci-dessous décrit l'état avant correction.

## Verdict

**Le contenu est sain : aucun problème bloquant, aucun calcul faux.** Restent six points majeurs, dont trois se corrigent vite (dictée CM2, bulles du Grand Quiz, énoncés de rectangles). Les trois autres demandent de la production : dictées de phrases, explications manquantes, quelques notions du programme.

| | CP | CE1 | CE2 | CM1 | CM2 | Total |
|---|---|---|---|---|---|---|
| Leçons | 97 | 86 | 122 | 145 | 136 | 586 |
| Exercices (défis compris) | 220 | 210 | 215 | 279 | 291 | 1 215 |

Sept matières à chaque niveau : maths, français, anglais, histoire, géographie, sciences, EMC. S'y ajoutent les 900 questions du Grand Quiz (hors programme).

## Ce qui a été vérifié, et comment

| Contrôle | Étendue | Résultat |
|---|---|---|
| `check-all.js` | 33 contrôles, dont le démarrage de chaque exercice | 0 échec |
| Égalités écrites dans `data/` | tous les textes | 0 égalité fausse |
| Questions réellement tirées | 16 726 tirages sur les 1 215 exercices | tous jouables |
| Réponses recalculées à part | 4 175 tirages de maths et de conversions | 0 réponse fausse |
| Choix en double dans un QCM | 9 160 QCM | 0 |
| Contenu ajouté depuis les audits d'automne | 65 leçons, environ 1 200 questions, lues en entier | aucune erreur de fond |
| Phrases à remettre en ordre | les 411 phrases du CE1 au CM2, lues une à une | voir mineur 1 |
| Grand Quiz | questions, réponses et bulles, lues presque en entier (jamais audité avant) | voir majeur 2 |

**Limites.** Les leçons et banques plus anciennes n'ont pas été relues ligne à ligne cette fois : elles l'ont été dans les audits de septembre-octobre 2026 (`content-quality-audit-*.md`) et n'ont eu ici que les contrôles automatiques. Les diagrammes, tableaux et horloges n'ont pas été recalculés un à un. Les faits signalés dans le Grand Quiz viennent de mes connaissances : à confirmer par une source avant correction.

## Majeurs

### 1. Dictée de phrases CM2 : une bonne réponse peut être refusée

`cm2-audio-phrases` (`data/french/spelling.json`, `cm2_phrases_dictee`). Quatre phrases sur 12 ont une autre orthographe correcte, identique à l'oreille, que l'application compte fausse :

- « ces / ses fleurs sont très belles »
- « on a entendu leurs voix / leur voix »
- « ils ont rangé leur chambre / leurs chambres »
- « tes amis / amies ont préparé la fête »

**Correction** : reformuler ces quatre phrases (le moteur n'accepte qu'une réponse).

### 2. Grand Quiz : affirmations fausses ou légendes données pour vraies

`data/quiz_culture.json`. Les réponses attendues sont bonnes, sauf la dernière ligne, discutable ; ce sont les bulles « Le savais-tu ? » qui se trompent.

| Question | Ce qui est affiché | Problème |
|---|---|---|
| Ides de mars | Brutus, « fils adoptif » de César | Le fils adoptif est Octave |
| Chapelle Sixtine | Michel-Ange a peint « couché sur le dos » | Légende : il peignait debout |
| Élisabeth II | « Couronnée en 1952 » | Reine en 1952, couronnée en 1953 |
| Everest 1953 | Ils ont « toujours refusé de dire » qui fut le premier | Tenzing a écrit que c'était Hillary |
| Frères Lumière | Le train a fait sursauter la salle à la première séance de 1895 | Ce film n'était pas au programme de cette séance |
| Peste au Moyen Âge | Médecins à masque à bec d'oiseau | Costume du XVIIe siècle |
| Popeye | Le fer des épinards, « erreur de virgule » | Cette explication est elle-même contestée |
| « Quelle partie du corps garde presque la même taille ? » | Les yeux | L'œil grandit nettement après la naissance : question à retirer |

À revoir aussi, car simplistes : la chaleur perdue par la tête, les 17 muscles du sourire, l'astuce du dromadaire (incompréhensible).

### 3. Rectangles dont la « longueur » est plus petite que la largeur

`cm1-geo-aire-rectangle` et `cm2-geo-aire-rectangle` : 9 énoncés tirés sur 24, par exemple « 7 cm de longueur et 11 cm de largeur ». Le calcul est juste, mais l'énoncé contredit le vocabulaire enseigné. Les pavés droits présentent le même défaut (« 3 cm de longueur, 12 cm de largeur »).

**Correction** : ordonner les deux nombres dans le moteur.

### 4. Aucune dictée de phrases au CE1, au CE2 et au CM1

Seuls le CP (8 phrases) et le CM2 (12) en ont. Aux trois autres niveaux, on ne dicte que des mots ou de petits groupes, alors que la dictée de phrases est au programme.

### 5. Un tiers des QCM n'explique pas l'erreur

2 917 QCM sur 9 160 (32 %) n'ont pas d'explication. Après une erreur, l'élève voit la bonne réponse, mais pas pourquoi.

| Banque | Sans explication |
|---|---|
| `french/reading.json` | 1 930 sur 2 079 |
| `french_ce2_reading.json` | 633 sur 633 |
| `french/grammar.json` | 290 sur 676 |
| `math_geometry_ce1.json` | 36 sur 81 |
| `french/homophones.json` | 28 sur 28 |

**Priorité** : homophones, grammaire et géométrie CE1 (354 questions), où la règle s'explique en une phrase. En lecture, viser d'abord les questions d'inférence.

### 6. Notions du programme encore absentes

Recherchées dans les données, sans se fier aux anciens tableaux. Référence : `PROGRAMME_SCOLAIRE_REFERENCE.md`.

| Niveau | Manque |
|---|---|
| CP, CE1 | Reproduire une figure ou un assemblage (aucun moteur ne le permet) |
| CP | Mesurer avec une règle ; première approche de la liberté (presque rien) |
| CE1 | Dignité de la personne (le mot n'apparaît qu'au CM2) |
| CE2 | Placer une fraction sur une droite graduée (présent au CE1 et au CM1) |
| CM1 | Mesurer une aire par pavage |
| CM1 | Pluriel des noms composés |
| CM1 | Distinguer temps simples et temps composés |
| CM1 | Lire une consigne complexe |
| CM1 | Pronom, adverbe, préposition et conjonction : l'exercice de nature des mots ne demande que nom, verbe, adjectif |
| CM1 | Leçon sur la reproduction et la croissance des êtres vivants (quelques questions isolées seulement) |
| CM1 | Définition du mot « civisme » |
| CM2 | Ranger des fractions et des décimaux (on ne fait que comparer) |

Hors de ce décompte : la puberté, écartée de l'application par choix, et l'oral, non évaluable par l'application.

## Mineurs

1. **Phrases à deux ordres corrects.** Environ 18 phrases acceptent un second ordre que l'application refuse : CE2 environ 7, CM1 environ 9, CM2 environ 2, aucune au CE1. Exemples : « Marie et Jules partagent… » / « Jules et Marie… » ; « Le facteur dépose chaque jour le courrier dans… » / « dépose le courrier chaque jour dans… ». Le champ `variantes` existe déjà pour cela.
2. **Pingouin ou manchot.** « Les pingouins glissent sur la banquise » (CE1) et « Le pingouin aime la glace » (CP), alors que le Grand Quiz enseigne justement la différence.
3. **« rapide » a pour synonyme « vite »** (CE1 et CE2) : un adjectif et un adverbe. Préférer « véloce » ou changer de mot.
4. **Mots dictés sans contexte** alors qu'ils ont un homophone : sang, cygne, pain, sous, coq, et mais/dans/car dans les listes du CE1. Ajouter « comme dans… », comme ailleurs.
5. **Calcul mental CM2 plus facile qu'au CM1** : nombres de 10 à 99 au CM2, de 25 à 250 au CM1.
6. **Diagrammes en barres : jours dans le désordre** (« Mardi, Lundi, Vendredi… ») dans 19 tirages sur 20.
7. **Leçon sur l'impératif (CM2)** : « autres verbes : un -s » oublie ouvrir, offrir, cueillir (ouvre, offre) et savoir (sache).
8. **Leçon sur le conditionnel (CM2)** : « après si, l'imparfait » est trop général (« si tu viens, je serai content »).
9. **Laïcité au CE2** : « respecter toutes les croyances » oublie le droit de ne pas croire et la neutralité de l'État.
10. **Anglais CM2** : les pancakes britanniques au citron sont décrits comme « épais » ; ils sont fins.
11. **`complements_cm1`** : « “La” remplace une personne » ; ce peut être une chose.
12. **`ce1-deplacements-quadrillage`** parle de « cases » alors que les points sont sur les croisements.
13. **Bonne réponse trop souvent la plus longue** dans quatre petites banques : `cm2-corps-effort-defi` (83 %), `cm1_lecture_recit_long` (83 %), `cm1-egalite-respect` (80 %), `cm1-vivant-defi` (80 %).
14. **Séries identiques à chaque partie** : une vingtaine d'exercices ont autant de questions en réserve que de questions posées (dictées de mots outils CP et CE1, `ce1-gram-*`, `cm1-g-*`, `ce2-sciences-cycle-saisons`…). Environ 150 ont une réserve à peine plus grande que la série.
15. **Répétition dans une même série** : `cm1-geo-angle-classify` (7 doublons sur 12 questions tirées).
16. **Questions reprises d'un niveau à l'autre** : 85 sur 5 967, surtout CP/CE1 (lieux publics), CE1/CE2 (règles) et CM1/CM2 (capitales).

## Documentation périmée

Les tableaux « Absent / Partiel » de `docs/curriculum-audit-*.md` annoncent encore des manques comblés depuis (suites de nombres et confiance en soi au CP, symboles de la République au CE1, plus-que-parfait, ordre de grandeur et homophones lexicaux au CM2…). À régénérer avant toute vague de contenu.

## Ordre de correction conseillé

1. **Corrections rapides** : majeurs 1, 2 et 3, puis mineurs 1 à 12.
2. **Explications** : homophones, grammaire, géométrie CE1.
3. **Dictées de phrases** CE1, CE2, CM1.
4. **Notions manquantes du CM1**, le niveau qui en a le plus.
5. **Réserves de questions** trop petites, puis reproduction de figures (nouveau moteur).
