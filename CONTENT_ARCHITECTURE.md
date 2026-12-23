# Architecture des contenus pédagogiques

Document de référence listant, pour chaque niveau, chaque matière, chaque sous-thème : les leçons (J'apprends) et les exercices (Je m'entraîne) avec leur moteur et leurs paramètres.

Objectif : repérer rapidement les manques de contenu (sous-thèmes sans leçon, sans exercice, catégories peu fournies) pour prioriser les ajouts.

> Document généré automatiquement depuis `data/cp.json` à `data/cm2.json` le 2026-12-23 par `scripts/generate-content-architecture.js`. Ne pas éditer à la main : relancer le script après tout ajout de contenu.

---

## Vue d'ensemble

- **1215 exercices** et **586 leçons** répartis sur 5 niveaux (CP à CM2).
- Moteurs utilisés :

| Moteur | Nombre d'exercices |
|---|---|
| `choice-engine` | 657 |
| `math-input` | 202 |
| `reading` | 61 |
| `board-interactive` | 60 |
| `matching` | 50 |
| `audio-spelling` | 49 |
| `conjugation` | 47 |
| `conversion` | 29 |
| `word-order` | 23 |
| `timeline` | 23 |
| `clock` | 6 |
| `cloze-fill-in` | 6 |
| `counting` | 2 |

- Types `board-interactive` utilisés :

| Type board-interactive | Nombre d'exercices |
|---|---|
| `map-locate` | 14 |
| `tap-features` | 12 |
| `point-on-grid` | 7 |
| `number-line-place` | 5 |
| `memory-match` | 5 |
| `symmetry-complete` | 4 |
| `angle-measure` | 4 |
| `number-line-frame` | 3 |
| `fraction-build` | 2 |
| `shape-classify` | 2 |
| `angle-classify` | 1 |
| `construction-report` | 1 |

---

## Synthèse des manques

Sous-thèmes sans leçon et/ou sans exercice (candidats prioritaires pour de futurs ajouts) :

_Aucun sous-thème sans leçon ni sans exercice détecté._

---

## CP

### Mathématiques (cp-maths)

#### Parcours : Addition `(cp-parcours-addition)`

- **Leçons** (2) :
  - Comprendre l'addition `(cp-lesson-addition-comprendre)` — blocs: paragraph, example, bullets, tip, check, check
  - Compléter jusqu'à 10 `(cp-lesson-complement-10)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Petites additions `(add-1)` — engine: `math-input`, type=add-simple, maxSum=10, questions=5
  - Additions jusqu'à 20 `(add-2)` — engine: `math-input`, type=add-simple, maxSum=20, questions=5, min=11
  - Trouver le nombre caché `(add-3)` — engine: `math-input`, type=add-trou, min=3, max=20, questions=5
  - Compléter jusqu'à 10 `(add-4)` — engine: `math-input`, type=complement, target=10, questions=5
  - Compléter jusqu'à 20 `(add-5)` — engine: `math-input`, type=complement, questions=5, target=20
  - Défi : super additions `(cp-bonus-addition-defi)` — engine: `math-input`, type=add-simple, maxSum=50, questions=8, min=11, bonus (seuil=2)

#### Parcours : Soustraction `(cp-parcours-soustraction)`

- **Leçons** (2) :
  - Comprendre la soustraction `(cp-lesson-soustraction-comprendre)` — blocs: paragraph, example, bullets, tip, check, check
  - Trouver le complément `(cp-lesson-soustraction-complement)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Retirer jusqu'à 10 `(sub-1)` — engine: `math-input`, type=sub-simple, min=1, max=10, questions=5
  - Retirer jusqu'à 20 `(sub-2)` — engine: `math-input`, type=sub-simple, min=1, max=20, questions=5
  - Retirer jusqu'à 30 `(sub-3)` — engine: `math-input`, type=sub-simple, min=5, max=30, questions=5
  - Défi : super soustractions `(cp-bonus-soustraction-defi)` — engine: `math-input`, type=sub-simple, min=10, max=30, questions=8, bonus (seuil=2)

#### Nombres & Comparaison `(cp-nombres-comparaison)`

- **Leçons** (8) :
  - Compter et comparer `(cp-lesson-compter-comparer)` — blocs: paragraph, example, bullets, tip, check, check
  - Plus, moins, autant `(cp-lesson-plus-moins-autant)` — blocs: paragraph, example, bullets, tip, check, check
  - Doubles et moitiés `(cp-lesson-doubles-moities)` — blocs: paragraph, example, bullets, tip, check, check
  - La ligne numérique `(cp-lesson-ligne-numerique)` — blocs: paragraph, example, bullets, tip, check, check
  - Comparer avec <, = et > `(cp-lesson-signes-comparer)` — blocs: paragraph, example, bullets, tip, check, check
  - Encadrer un nombre `(cp-lesson-encadrement)` — blocs: paragraph, example, bullets, tip, check, check
  - Ranger des nombres `(cp-lesson-ranger-nombres)` — blocs: paragraph, paragraph, example, bullets, tip, check, check
  - Compter par sauts `(cp-lesson-suites-nombres)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (14) :
  - Compter `(math-count-1)` — engine: `counting`, min=1, max=20, questions=5
  - Compter plus loin `(math-count-2)` — engine: `counting`, min=20, max=99, questions=5
  - Comparer jusqu'à 10 `(comp-1)` — engine: `choice-engine`, range=10, questions=5
  - Comparer jusqu'à 20 `(comp-2)` — engine: `choice-engine`, range=20, questions=5
  - Comparer jusqu'à 50 `(comp-3)` — engine: `choice-engine`, range=50, questions=5
  - Défi : grands nombres `(cp-bonus-comparaison-defi)` — engine: `choice-engine`, range=99, questions=8, bonus (seuil=2)
  - Les doubles `(cp-doubles-moities)` — engine: `math-input`, type=double, min=1, max=10, questions=5
  - La ligne numérique (0 à 10) `(cp-ligne-numerique-0-10)` — engine: `board-interactive`, type=number-line-place, dataFile=data/board_number_line_cp.json, category=cp_number_line_0_10, questions=6
  - La ligne numérique (0 à 100) `(cp-ligne-numerique-0-100)` — engine: `board-interactive`, type=number-line-place, dataFile=data/board_number_line_cp.json, category=cp_number_line_0_100, questions=6
  - Encadrer entre deux dizaines `(cp-encadrement-dizaines)` — engine: `board-interactive`, type=number-line-frame, dataFile=data/board_number_line_cp.json, category=cp_number_line_frame_dizaines, questions=6
  - Les moitiés `(cp-moities)` — engine: `math-input`, type=half, min=1, max=10, questions=5
  - Du plus petit au plus grand `(cp-ranger-croissant)` — engine: `word-order`, dataFile=data/math_geometry_cp.json, category=cp-ranger-croissant, questions=5
  - Du plus grand au plus petit `(cp-ranger-decroissant)` — engine: `word-order`, dataFile=data/math_geometry_cp.json, category=cp-ranger-decroissant, questions=5
  - Continuer la suite `(cp-suites-nombres)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_nombres_cp.json, category=cp-suites-nombres, questions=6

#### Cibles & Monnaie `(cp-cibles-monnaie)`

- **Leçons** (2) :
  - Comprendre un problème simple `(cp-lesson-cibles-comprendre)` — blocs: paragraph, example, bullets, tip, check, check
  - Utiliser la monnaie `(cp-lesson-cibles-monnaie)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Cible : Niv 1 `(cible-1)` — engine: `math-input`, type=cibles, nbFleches=2, questions=5
  - Cible : Niv 2 `(cible-2)` — engine: `math-input`, type=cibles, nbFleches=2, questions=5
  - Cible : Niv 3 `(cible-3)` — engine: `math-input`, type=cibles, nbFleches=3, questions=5
  - Le Marché `(banquier-1)` — engine: `math-input`, type=cibles, skin=money, nbFleches=4, questions=5
  - La Caisse `(banquier-2)` — engine: `math-input`, type=cibles, skin=money, nbFleches=5, questions=5
  - Défi : le grand comptoir `(cp-bonus-caisse-defi)` — engine: `math-input`, type=cibles, skin=money, nbFleches=6, questions=6, bonus (seuil=2)

#### Défis & Logique `(cp-defis-logique)`

- **Leçons** (2) :
  - Deux nombres qui font 10 `(cp-lesson-defi-chercher)` — blocs: paragraph, example, bullets, tip, check, check
  - Vérifier une paire `(cp-lesson-defi-verifier)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - L'Oiseau Rapide `(oiseau-1)` — engine: `math-input`, type=oiseau-math, min=1, max=10, vitesse=8, questions=5
  - Trouve la paire (1) `(carre-1)` — engine: `math-input`, type=carre-somme, solutionCount=2, targetMin=10, targetMax=10, gridSize=4, showSum=true, questions=5
  - Trouve la paire (2) `(carre-2)` — engine: `math-input`, type=carre-somme, solutionCount=2, targetMin=10, targetMax=10, gridSize=4, showSum=false, questions=5
  - Trouve la paire (3) `(carre-3)` — engine: `math-input`, type=carre-somme, solutionCount=2, targetMin=15, targetMax=15, gridSize=4, showSum=false, questions=5
  - Défi : trouve la paire `(cp-bonus-carre-magique-defi)` — engine: `math-input`, type=carre-somme, solutionCount=2, targetMin=20, targetMax=20, gridSize=4, showSum=false, questions=6, bonus (seuil=2)

#### Formes et mesures `(cp-formes-mesures-subtheme)`

- **Leçons** (7) :
  - Les formes simples `(cp-lesson-formes-simples)` — blocs: paragraph, example, bullets, tip, check, check
  - Les solides `(cp-lesson-solides)` — blocs: paragraph, example, bullets, tip, check, check
  - Comparer des longueurs `(cp-lesson-comparer-longueurs)` — blocs: paragraph, example, bullets, tip, check, check
  - Les moments de la journée `(cp-lesson-heures-journee)` — blocs: paragraph, example, bullets, tip, check, check
  - Lire l'heure `(cp-lesson-lire-heure)` — blocs: paragraph, example, bullets, tip, check, check
  - Lourd, léger, plein, vide `(cp-lesson-masses-contenances)` — blocs: paragraph, example, bullets, tip, check, check
  - Se repérer sur un quadrillage `(cp-lesson-quadrillage)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (11) :
  - Reconnaître les formes `(cp-geo-formes-reconnaitre)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cp.json, category=cp-formes-reconnaissance, questions=8
  - Reconnaître les solides `(cp-geo-solides-reconnaitre)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cp.json, category=cp-solides-reconnaissance, questions=6
  - Comparer des longueurs `(cp-geo-comparer-longueurs)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cp.json, category=cp-longueurs-comparaison, questions=8
  - Repères de la journée `(cp-geo-moments-journee)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cp.json, category=cp-moments-journee, questions=8
  - Lire l'heure `(cp-clock-heures-pleines)` — engine: `clock`, level=1, questions=6
  - Lourd ou léger, plein ou vide `(cp-geo-masses-contenances)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cp.json, category=cp-masses-contenances, questions=6
  - Formes et opérations `(cp-maths-appariement)` — engine: `matching`, category=matching_math_cp, dataFile=data/math_matching.json, questions=3
  - Jeu de mémoire `(cp-maths-memoire)` — engine: `board-interactive`, type=memory-match, dataFile=data/board_memory_match_cp.json, category=cp_memory_match_maths, questions=4
  - Défi : formes et mesures `(cp-bonus-formes-mesures-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cp.json, category=cp-formes-reconnaissance, questions=10, bonus (seuil=2)
  - Le quadrillage `(cp-geo-quadrillage)` — engine: `board-interactive`, type=point-on-grid, dataFile=data/board_point_on_grid_cp.json, category=cp_point_on_grid, questions=5
  - Défi : le quadrillage `(cp-bonus-quadrillage-defi)` — engine: `board-interactive`, type=point-on-grid, dataFile=data/board_point_on_grid_cp.json, category=cp_point_on_grid, questions=8, bonus (seuil=2)

#### Écrire les nombres `(cp-ecriture-nombres)`

- **Leçons** (2) :
  - Lire et écrire les nombres `(cp-lesson-lire-ecrire-nombre)` — blocs: paragraph, example, bullets, tip, check, check
  - Dizaines et unités `(cp-lesson-dizaines-unites)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Petits Nombres `(cp-dictee-0-10)` — engine: `math-input`, type=number-spelling, min=0, max=10, questions=5
  - Nombres de 10 à 20 `(cp-dictee-10-20)` — engine: `math-input`, type=number-spelling, min=10, max=20, questions=5
  - Nombres de 20 à 99 `(cp-dictee-20-69)` — engine: `math-input`, type=number-spelling, min=20, max=99, questions=5
  - Dizaines et unités `(cp-decomposition-dizaines-unites)` — engine: `math-input`, type=place-value, digitCount=2, ask=digit, questions=6
  - La valeur d'un chiffre `(cp-valeur-chiffre-dizaines-unites)` — engine: `math-input`, type=place-value, digitCount=2, ask=value, questions=6
  - Défi : écrire les nombres `(cp-bonus-dictee-nombres-defi)` — engine: `math-input`, type=number-spelling, min=0, max=69, questions=8, bonus (seuil=2)

#### Problèmes `(cp-problemes-subtheme)`

- **Leçons** (2) :
  - Résoudre un problème `(cp-lesson-resoudre-probleme)` — blocs: paragraph, example, bullets, tip, check, check
  - Un problème avec deux calculs `(cp-lesson-probleme-deux-etapes)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Petits problèmes `(cp-problemes-simples)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=cp-problemes-simples, questions=6
  - Défi : petits problèmes `(cp-bonus-problemes-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=cp-problemes-defi, questions=10, bonus (seuil=2)
  - Problèmes du quotidien `(cp-problemes-quotidien)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=cp-problemes-quotidien, questions=6
  - Problèmes à deux étapes `(cp-problemes-deux-etapes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=cp-problemes-deux-etapes, questions=5
  - Défi : problèmes à deux étapes `(cp-bonus-problemes-deux-etapes-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=cp-problemes-deux-etapes-defi, questions=8, bonus (seuil=2)

### Français (cp-francais)

#### Dictée d'Images `(cp-orthographe)`

- **Leçons** (1) :
  - Écrire le mot d'une image `(cp-lesson-ecrire-mot-image)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (7) :
  - Les Animaux `(fr-animaux)` — engine: `math-input`, type=spelling, category=animals, questions=5
  - Le Corps `(fr-corps)` — engine: `math-input`, type=spelling, category=corps, questions=5
  - Manger `(fr-food)` — engine: `math-input`, type=spelling, category=food, questions=5
  - Transports `(fr-transp)` — engine: `math-input`, type=spelling, category=transport, questions=5
  - L'École `(fr-ecole)` — engine: `math-input`, type=spelling, category=school, questions=5
  - La Maison `(fr-maison)` — engine: `math-input`, type=spelling, category=house, questions=5
  - Défi : super dictée d'images `(cp-bonus-dictee-images-defi)` — engine: `math-input`, type=spelling, category=animals, questions=8, bonus (seuil=2)

#### Dictée audio `(cp-dictee-audio)`

- **Leçons** (3) :
  - Écouter pour écrire un mot `(cp-lesson-ecouter-ecrire-mot)` — blocs: paragraph, example, bullets, tip, check, check
  - Écrire une syllabe `(cp-lesson-ecrire-syllabe-dictee)` — blocs: paragraph, example, bullets, tip, check, check
  - Écrire une phrase dictée `(cp-lesson-ecrire-phrase-dictee)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (8) :
  - L'École `(cp-audio-ecole)` — engine: `audio-spelling`, category=school, speechRate=0.78, questions=5
  - La Maison `(cp-audio-maison)` — engine: `audio-spelling`, category=house, speechRate=0.78, questions=5
  - Les Aliments `(cp-audio-aliments)` — engine: `audio-spelling`, category=food, speechRate=0.78, questions=5
  - Les Animaux `(cp-audio-animaux)` — engine: `audio-spelling`, category=animals, speechRate=0.78, questions=5
  - Les Transports `(cp-audio-transports)` — engine: `audio-spelling`, category=transport, speechRate=0.78, questions=5
  - Les syllabes `(cp-audio-syllabes)` — engine: `audio-spelling`, category=cp_syllabes_dictee, speechRate=0.7, questions=6, unit=syllabe
  - Une petite phrase `(cp-audio-phrase-courte)` — engine: `audio-spelling`, category=cp_phrases_courtes_dictee, speechRate=0.7, questions=5
  - Défi : super dictée audio `(cp-bonus-dictee-audio-defi)` — engine: `audio-spelling`, category=animals, speechRate=0.78, questions=8, bonus (seuil=2)

#### Dictée audio mots outils `(cp-dictee-mots-outils-audio)`

- **Leçons** (1) :
  - Écrire les mots outils `(cp-lesson-dictee-mots-outils)` — blocs: paragraph, example, tip, check, check
- **Exercices** (6) :
  - Période 1 `(cp-audio-mots-outils-p1)` — engine: `audio-spelling`, category=cp_mots_outils_p1, speechRate=0.72, questions=6
  - Période 2 `(cp-audio-mots-outils-p2)` — engine: `audio-spelling`, category=cp_mots_outils_p2, speechRate=0.72, questions=6
  - Période 3 `(cp-audio-mots-outils-p3)` — engine: `audio-spelling`, category=cp_mots_outils_p3, speechRate=0.72, questions=6
  - Période 4 `(cp-audio-mots-outils-p4)` — engine: `audio-spelling`, category=cp_mots_outils_p4, speechRate=0.72, questions=6
  - Période 5 `(cp-audio-mots-outils-p5)` — engine: `audio-spelling`, category=cp_mots_outils_p5, speechRate=0.72, questions=6
  - Défi : tous les mots outils `(cp-bonus-mots-outils-defi)` — engine: `audio-spelling`, category=cp_mots_outils_revision, speechRate=0.72, questions=9, bonus (seuil=2)

#### Mots outils par niveaux `(cp-mots-outils-niveaux-subtheme)`

- **Leçons** (1) :
  - Les mots outils `(cp-lesson-mots-outils-niveaux)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (7) :
  - Niveau 1 : articles `(cp-audio-mots-outils-niv1)` — engine: `audio-spelling`, category=mots_outils_cp_niveau_1, speechRate=0.72, questions=6
  - Niveau 2 : prépositions `(cp-audio-mots-outils-niv2)` — engine: `audio-spelling`, category=mots_outils_cp_niveau_2, speechRate=0.72, questions=6
  - Niveau 3 : connecteurs `(cp-audio-mots-outils-niv3)` — engine: `audio-spelling`, category=mots_outils_cp_niveau_3, speechRate=0.72, questions=6
  - Adverbes 1 `(cp-audio-adverbes-niv1)` — engine: `audio-spelling`, category=adverbes_cp_niveau_1, speechRate=0.72, questions=5
  - Adverbes 2 `(cp-audio-adverbes-niv2)` — engine: `audio-spelling`, category=adverbes_cp_niveau_2, speechRate=0.72, questions=5
  - Défi : tous les mots outils `(cp-bonus-mots-outils-complets)` — engine: `audio-spelling`, category=mots_outils_cp, speechRate=0.72, questions=8, bonus (seuil=3)
  - Défi : adverbes fréquents `(cp-bonus-adverbes-frequents)` — engine: `audio-spelling`, category=adverbes_frequents_cp, speechRate=0.72, questions=8, bonus (seuil=3)

#### Phrase et ponctuation `(cp-phrase-ponctuation-subtheme)`

- **Leçons** (2) :
  - La phrase simple `(cp-lesson-phrase-simple)` — blocs: paragraph, example, bullets, tip, check, check
  - La ponctuation `(cp-lesson-ponctuation)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - La phrase et la ponctuation `(cp-phrase-ponctuation-qcm)` — engine: `choice-engine`, type=factual-qcm, category=cp-phrase-ponctuation, dataFile=data/french_cp_grammar.json, questions=6
  - Remettre les mots en ordre `(cp-ordre-mots-phrase)` — engine: `word-order`, category=word_order_cp, dataFile=data/french_word_order.json, questions=4
  - Défi : phrase ou pas phrase ? `(cp-bonus-phrase-ponctuation)` — engine: `choice-engine`, type=factual-qcm, category=cp-phrase-ponctuation, dataFile=data/french_cp_grammar.json, questions=8, bonus (seuil=2)

#### Lecture syllabique `(cp-lecture)`

- **Leçons** (2) :
  - Lire des syllabes `(cp-lesson-lire-syllabes)` — blocs: paragraph, example, bullets, tip, check, check
  - Lire des phrases courtes `(cp-lesson-lire-phrases-courtes)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (16) :
  - Repérer une syllabe `(cp-lecture-syllabes)` — engine: `reading`, category=cp_reperer_syllabe, questions=5
  - Compter les syllabes `(cp-lecture-mots)` — engine: `reading`, category=cp_compter_syllabes, questions=5
  - Lire le son ou `(cp-lecture-ou)` — engine: `reading`, category=cp_son_ou, questions=5
  - Lire le son on `(cp-lecture-on)` — engine: `reading`, category=cp_son_on, questions=5
  - Lire le son ch `(cp-lecture-ch)` — engine: `reading`, category=cp_son_ch, questions=5
  - Le son an/en `(cp-lecture-an)` — engine: `reading`, category=cp_son_an, questions=5
  - Le son in/ain `(cp-lecture-in)` — engine: `reading`, category=cp_son_in, questions=5
  - Le son eu `(cp-lecture-eu)` — engine: `reading`, category=cp_son_eu, questions=5
  - Le son oi `(cp-lecture-oi)` — engine: `reading`, category=cp_son_oi, questions=5
  - Le son gn `(cp-lecture-gn)` — engine: `reading`, category=cp_son_gn, questions=5
  - Le son oin `(cp-lecture-oin)` — engine: `reading`, category=cp_son_oin, questions=5
  - Le son ien `(cp-lecture-ien)` — engine: `reading`, category=cp_son_ien, questions=5
  - Les lettres œu `(cp-lecture-oeu)` — engine: `reading`, category=cp_son_oeu, questions=5
  - Le son ph `(cp-lecture-ph)` — engine: `reading`, category=cp_son_ph, questions=5
  - Lettres muettes `(cp-lecture-muettes)` — engine: `reading`, category=cp_lettres_muettes, questions=5
  - Défi : super lecture `(cp-bonus-lecture-defi)` — engine: `reading`, category=cp_lettres_muettes, questions=8, bonus (seuil=2)

#### Masculin ou Féminin `(cp-grammaire-genre)`

- **Leçons** (1) :
  - Un ou une ? `(cp-lesson-un-une)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Un ou Une ? `(cp-un-une)` — engine: `choice-engine`, type=gender-articles, category=gender_cp, questions=5
  - Le, la ou l' ? `(cp-le-la)` — engine: `choice-engine`, type=gender-articles, category=gender_cp, questions=5
  - Mon ou Ma ? `(cp-mon-ma)` — engine: `choice-engine`, type=gender-articles, category=gender_cp, questions=5
  - Défi genre : un, une, le, la `(cp-bonus-genre-mixte)` — engine: `choice-engine`, type=gender-articles, category=gender_cp, questions=8, bonus (seuil=2)

#### Lecture et compréhension `(cp-lecture-comprehension)`

- **Leçons** (1) :
  - Lire des mots `(cp-lesson-lire-mots)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Lire des mots simples `(cp-lecture-mots-simples)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/french_cp_grammar.json, category=cp_lire_mots_simples, questions=5
  - Comprendre une phrase `(cp-lecture-comprendre-phrase)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/french_cp_grammar.json, category=cp_comprendre_phrase, questions=5
  - Comprendre une petite histoire `(cp-lecture-comprendre-histoire)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/french_cp_grammar.json, category=cp_comprendre_histoire, questions=5
  - Lire une histoire en entier `(cp-lecture-texte-suivi)` — engine: `reading`, category=cp_lecture_texte_suivi, questions=5

#### Grammaire : nom, verbe et déterminants `(cp-gram-avance)`

- **Leçons** (2) :
  - La phrase `(cp-lesson-la-phrase)` — blocs: paragraph, example, bullets, tip, check, check
  - Un seul ou plusieurs ? `(cp-lesson-singulier-pluriel)` — blocs: paragraph, example, tip, check, check
- **Exercices** (4) :
  - Les déterminants `(cp-gram-determinants)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/french_cp_grammar.json, category=cp-determinants, questions=6
  - Nom ou verbe ? `(cp-gram-nom-verbe)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/french_cp_grammar.json, category=cp-nom-verbe, questions=6
  - Ordre des mots `(cp-francais-ordre-mots)` — engine: `word-order`, dataFile=data/french_word_order.json, category=word_order_cp, questions=4
  - Un seul ou plusieurs ? `(cp-gram-singulier-pluriel)` — engine: `choice-engine`, type=plural-choice, category=plural_choice_cp, questions=8

#### Conjugaison `(cp-conjugaison)`

- **Leçons** (1) :
  - Être et avoir `(cp-lesson-etre-avoir)` — blocs: paragraph, example, example, bullets, tip, check, check
- **Exercices** (3) :
  - Être et avoir au présent `(cp-conj-etre-avoir)` — engine: `conjugation`, category=etre_avoir_p, tenses=présent, questions=5
  - Verbes en -er au présent `(cp-conj-verbes-simples)` — engine: `conjugation`, category=present_1, tenses=présent, questions=5
  - Défi : être et avoir `(cp-bonus-conj-etre-avoir)` — engine: `conjugation`, category=etre_avoir_p, tenses=présent, questions=8, bonus (seuil=2)

### Anglais (cp-anglais)

#### Dire bonjour en anglais `(cp-anglais-parler-subtheme)`

- **Leçons** (2) :
  - Hello! Goodbye! `(cp-lesson-anglais-saluer)` — blocs: paragraph, listen, example, tip, check, check
  - Stand up! Sit down! `(cp-lesson-anglais-consignes)` — blocs: paragraph, listen, example, tip, check, check
- **Exercices** (3) :
  - Hello! Goodbye! `(cp-anglais-saluer)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cp.json, category=cp-anglais-saluer, questions=5
  - Écoute la consigne `(cp-anglais-consignes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cp.json, category=cp-anglais-consignes, questions=5
  - Que répondre ? `(cp-anglais-dialogues)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cp.json, category=cp-anglais-dialogues, questions=5

#### Mes premiers mots anglais `(cp-anglais-mots-subtheme)`

- **Leçons** (4) :
  - Les couleurs `(cp-lesson-anglais-couleurs)` — blocs: paragraph, listen, example, tip, check, check
  - Compter jusqu'à 10 `(cp-lesson-anglais-nombres)` — blocs: paragraph, listen, example, tip, check, check
  - Les animaux `(cp-lesson-anglais-animaux)` — blocs: paragraph, listen, example, tip, check, check
  - I like, I don't like `(cp-lesson-anglais-gouts)` — blocs: paragraph, listen, example, tip, check, check
- **Exercices** (6) :
  - Les couleurs `(cp-anglais-couleurs)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cp.json, category=cp-anglais-couleurs, questions=5
  - Compter jusqu'à 10 `(cp-anglais-nombres)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cp.json, category=cp-anglais-nombres, questions=5
  - Les animaux `(cp-anglais-animaux)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cp.json, category=cp-anglais-animaux, questions=5
  - À table ! `(cp-anglais-aliments)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cp.json, category=cp-anglais-aliments, questions=5
  - J'aime, je n'aime pas `(cp-anglais-gouts)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cp.json, category=cp-anglais-gouts, questions=5
  - Défi : deux mots à la fois `(cp-anglais-mots-ensemble)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cp.json, category=cp-anglais-mots-ensemble, questions=5

### Questionner le temps (cp-histoire-subject)

#### Avant et après `(cp-histoire-temps)`

- **Leçons** (5) :
  - Repères du temps `(cp-lesson-temps-qui-passe)` — blocs: paragraph, example, bullets, tip, check, check
  - Les jours de la semaine `(cp-lesson-jours-semaine)` — blocs: paragraph, example, bullets, tip, check, check
  - Le jour et la nuit `(cp-lesson-jour-nuit)` — blocs: paragraph, example, bullets, tip, check, check
  - Les mois de l'année `(cp-lesson-mois-annee)` — blocs: paragraph, example, bullets, tip, check, check
  - Raconter dans le bon ordre `(cp-lesson-ordonner-evenements)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (10) :
  - Avant et après `(cp-histoire-avant-apres)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cp.json, category=cp-avant-apres, questions=6
  - Repérer le temps `(cp-histoire-ordre-temps)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/history_cp.json, category=cp-avant-apres
  - Jours et saisons `(cp-histoire-jours-saisons)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/history_cp.json, category=cp-jours-saisons
  - Défi : jours et saisons `(cp-bonus-jours-saisons-defi)` — engine: `choice-engine`, type=factual-qcm, questions=10, dataFile=data/history_cp.json, category=cp-jours-saisons, bonus (seuil=2)
  - Les générations `(cp-histoire-generations)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cp.json, category=cp-generations, questions=6
  - Défi : la famille dans le temps `(cp-bonus-generations-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cp.json, category=cp-generations, questions=8, bonus (seuil=2)
  - Le jour et la nuit `(cp-histoire-jour-nuit)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cp.json, category=cp-jour-nuit, questions=6
  - Les mois de l'année `(cp-histoire-mois-annee)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cp.json, category=cp-mois-annee, questions=6
  - Ranger les mois `(cp-histoire-mois-ordre)` — engine: `word-order`, dataFile=data/history_cp.json, category=cp-mois-ordre, questions=5
  - Raconter dans le bon ordre `(cp-histoire-ordonner-evenements)` — engine: `word-order`, dataFile=data/history_cp.json, category=cp-evenements-ordre, questions=5

#### Vivre autrefois `(cp-histoire-vie)`

- **Leçons** (2) :
  - Vivre autrefois `(cp-lesson-vivre-autrefois)` — blocs: paragraph, example, bullets, tip, check, check
  - L'école autrefois `(cp-lesson-ecole-autrefois)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Vivre autrefois `(cp-histoire-vie-autrefois)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cp.json, category=cp-vie-autrefois, questions=6
  - Comparer autrefois `(cp-histoire-comparer-autrefois)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/history_cp.json, category=cp-vie-autrefois
  - Les objets d'autrefois `(cp-histoire-vie-objets-anciens)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cp.json, category=cp-objets-anciens, questions=6
  - Défi : vie autrefois `(cp-bonus-histoire-vie-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cp.json, category=cp-vie-autrefois, questions=8, bonus (seuil=2)
  - Les métiers d'autrefois `(cp-histoire-metiers-autrefois)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cp.json, category=cp-metiers-autrefois, questions=6

#### Traces du passé `(cp-histoire-traces-subtheme)`

- **Leçons** (3) :
  - Les traces du passé `(cp-lesson-traces-passe)` — blocs: paragraph, example, bullets, tip, check, check
  - Les objets du passé `(cp-lesson-objets-passe)` — blocs: paragraph, example, bullets, tip, check, check
  - Des monuments célèbres `(cp-lesson-monuments-celebres)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Traces du passé `(cp-histoire-traces)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cp.json, category=cp-personnages-traces, questions=6
  - Observer les traces `(cp-histoire-observer-traces)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/history_cp.json, category=cp-personnages-traces
  - Photos et souvenirs `(cp-histoire-photos-souvenirs)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cp.json, category=cp-photos-souvenirs, questions=6
  - Objets anciens `(cp-histoire-objets-anciens)` — engine: `choice-engine`, type=factual-qcm, questions=6, dataFile=data/history_cp.json, category=cp-objets-anciens
  - Des monuments célèbres `(cp-histoire-monuments-celebres)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cp.json, category=cp-monuments-celebres, questions=6
  - Défi : grand musée du passé `(cp-bonus-traces-passe-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cp.json, category=cp-personnages-traces, questions=10, bonus (seuil=2)

### Questionner l'espace (cp-geographie-subject)

#### Plan et quartier `(cp-plan-quartier-subtheme)`

- **Leçons** (2) :
  - Le plan de l'école `(cp-lesson-plan-ecole)` — blocs: paragraph, example, bullets, tip, check, check
  - Le quartier `(cp-lesson-quartier)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Le plan et le quartier `(cp-geo-plan-quartier)` — engine: `choice-engine`, type=factual-qcm, category=cp-plan-quartier, dataFile=data/geography_cp.json, questions=6
  - Défi : plan et quartier `(cp-bonus-plan-quartier-defi)` — engine: `choice-engine`, type=factual-qcm, category=cp-plan-quartier, dataFile=data/geography_cp.json, questions=8, bonus (seuil=2)
  - Se repérer dans l'espace `(cp-geo-se-reperer)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cp.json, category=cp-se-reperer, questions=6
  - Les lieux publics du quartier `(cp-plan-lieux-publics)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cp.json, category=cp-lieux-publics, questions=6

#### Se repérer `(cp-geo-reperage-subtheme)`

- **Leçons** (4) :
  - Se repérer à l'école `(cp-lesson-se-reperer-ecole)` — blocs: paragraph, example, bullets, tip, check, check
  - Ma gauche, ma droite `(cp-lesson-gauche-droite)` — blocs: paragraph, example, bullets, tip, check, check
  - Les quatre points cardinaux `(cp-lesson-points-cardinaux)` — blocs: paragraph, example, bullets, tip, check, check
  - La rose des vents `(cp-lesson-rose-des-vents)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (7) :
  - Se repérer `(cp-geo-reperer)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cp.json, category=cp-se-reperer, questions=6
  - Plan, trajets et positions `(cp-geo-ecole-trajets)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/geography_cp.json, category=cp-se-reperer
  - Les lieux de l'école `(cp-geo-lieux-ecole)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/geography_cp.json, category=cp-lieux-ecole
  - Les points cardinaux `(cp-geo-points-cardinaux)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cp.json, category=cp-points-cardinaux, questions=6
  - La rose des vents `(cp-geo-rose-des-vents)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cp.json, category=cp-rose-des-vents, questions=6
  - Défi : se repérer `(cp-bonus-reperage-defi)` — engine: `choice-engine`, type=factual-qcm, questions=10, dataFile=data/geography_cp.json, category=cp-lieux-ecole, bonus (seuil=2)
  - Gauche ou droite ? `(cp-geo-gauche-droite)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cp.json, category=cp-gauche-droite, questions=6

#### Paysages `(cp-geo-paysages-subtheme)`

- **Leçons** (1) :
  - Reconnaître des paysages `(cp-lesson-paysages-reperes)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Paysages `(cp-geo-paysages)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cp.json, category=cp-paysages, questions=6
  - Reconnaître les paysages `(cp-geo-reconnaitre-paysages)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/geography_cp.json, category=cp-paysages
  - Défi : les paysages `(cp-bonus-geo-paysages-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cp.json, category=cp-paysages, questions=8, bonus (seuil=2)

#### Transports et lieux `(cp-geo-transports-subtheme)`

- **Leçons** (1) :
  - Se déplacer selon les lieux `(cp-lesson-transports-lieux)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Transports et lieux `(cp-geo-transports)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cp.json, category=cp-transports-lieux, questions=6
  - Se déplacer selon les lieux `(cp-geo-deplacements-lieux)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/geography_cp.json, category=cp-transports-lieux
  - Trajets du quotidien `(cp-geo-trajets-quotidiens)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cp.json, category=cp-trajets-quotidiens, questions=6
  - Lieux publics `(cp-geo-lieux-publics)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cp.json, category=cp-lieux-publics, questions=6
  - Défi : grand voyageur `(cp-bonus-transports-lieux-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cp.json, category=cp-transports-lieux, questions=10, bonus (seuil=2)

#### Des représentations du monde `(cp-geo-representations-monde-subtheme)`

- **Leçons** (3) :
  - Le globe et le planisphère `(cp-lesson-globe-planisphere)` — blocs: paragraph, paragraph, example, tip, check, check
  - La terre et les océans `(cp-lesson-terre-mer-ocean)` — blocs: paragraph, example, bullets, tip, check, check
  - Les continents `(cp-lesson-continents)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Le globe et le planisphère `(cp-geo-globe-planisphere)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cp.json, category=cp-representations-monde, questions=6
  - La terre et les océans `(cp-geo-terre-mer-ocean)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cp.json, category=cp-terre-mer-ocean, questions=6
  - Le planisphère des continents `(cp-geo-carte-monde-continents)` — engine: `board-interactive`, type=map-locate, dataFile=data/board_map_locate_cp.json, mapFile=data/maps/world-continents.svg, mapId=world-continents, category=cp_map_continents_monde, questions=4

### Questionner le vivant et la matière (cp-sciences-subject)

#### Le vivant `(cp-sciences-vivant-subtheme)`

- **Leçons** (4) :
  - Les besoins du vivant `(cp-lesson-vivant-besoins)` — blocs: paragraph, example, bullets, tip, check, check
  - Plantes et animaux `(cp-lesson-plantes-animaux)` — blocs: paragraph, example, bullets, tip, check, check
  - Vivant ou non-vivant `(cp-lesson-vivant-non-vivant)` — blocs: paragraph, example, bullets, tip, check, check
  - Élaboré par des êtres vivants `(cp-lesson-vivant-fabrique)` — blocs: paragraph, example, bullets, mini-table, tip, check, check
- **Exercices** (5) :
  - Le vivant `(cp-sciences-vivant)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-vivant, questions=6
  - Animaux et plantes `(cp-sciences-animaux-plantes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-animaux-plantes-quotidien, questions=6
  - Vivant, non vivant, élaboré `(cp-sciences-tri-trois-categories)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-tri-trois-categories, questions=6
  - Jeu de mémoire : d'où ça vient ? `(cp-sciences-memoire-origine-vivant)` — engine: `board-interactive`, type=memory-match, dataFile=data/board_memory_match_cp.json, category=cp_memory_match_sciences, questions=3
  - Défi : le vivant `(cp-bonus-sciences-vivant-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-vivant, questions=9, bonus (seuil=2)

#### Matière et lumière `(cp-sciences-matiere-subtheme)`

- **Leçons** (1) :
  - La matière et ses états `(cp-lesson-matiere-etat)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (2) :
  - La matière `(cp-sciences-matiere)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-matiere, questions=6
  - Défi : la matière `(cp-bonus-sciences-matiere-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-matiere, questions=9, bonus (seuil=2)

#### Corps et sens `(cp-sciences-corps-subtheme)`

- **Leçons** (3) :
  - Les cinq sens `(cp-lesson-corps-sens)` — blocs: paragraph, example, bullets, tip, check, check
  - Les organes des sens `(cp-lesson-organes-sens)` — blocs: paragraph, example, bullets, tip, check, check
  - Les groupes d'aliments `(cp-lesson-groupes-aliments)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (7) :
  - Corps et sens `(cp-sciences-corps)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-corps-sens, questions=6
  - Le corps et les sens `(cp-sciences-cinq-sens)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/science_cp.json, category=cp-corps-sens
  - Les besoins du corps `(cp-sciences-besoins-corps)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/science_cp.json, category=cp-besoins-corps
  - Hygiène quotidienne `(cp-sciences-hygiene-quotidienne)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-hygiene-quotidienne, questions=6
  - Les groupes d'aliments `(cp-sciences-groupes-aliments)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-groupes-aliments, questions=6
  - Défi : grand expert du corps `(cp-bonus-corps-sens-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-corps-sens, questions=10, bonus (seuil=2)
  - Révision : le corps et les sens `(cp-sciences-corps-sens)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-corps-sens, questions=6

#### Saisons et météo `(cp-sciences-saisons-subtheme)`

- **Leçons** (2) :
  - Les quatre saisons `(cp-lesson-quatre-saisons)` — blocs: paragraph, example, bullets, tip, check, check
  - La météo du jour `(cp-lesson-meteo-du-jour)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Les quatre saisons `(cp-sciences-saisons)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-saisons-meteo, questions=6
  - Le temps qu'il fait `(cp-sciences-meteo)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-saisons-meteo, questions=6
  - Les saisons : le mélange `(cp-sciences-habits-saison)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-saisons-meteo, questions=6

#### Où vivent les animaux ? `(cp-sciences-milieux-subtheme)`

- **Leçons** (2) :
  - Près de chez nous `(cp-lesson-milieux-proches)` — blocs: paragraph, example, bullets, tip, check, check
  - La forêt, la mare et la mer `(cp-lesson-foret-mare-mer)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Où vivent les animaux ? `(cp-sciences-milieux-vie)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-milieux-vie, questions=6
  - Les milieux de vie : le mélange `(cp-sciences-maison-jardin)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-milieux-vie, questions=6
  - Défi : les milieux de vie `(cp-bonus-sciences-milieux-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-milieux-vie, questions=8, bonus (seuil=2)

#### Objets du quotidien `(cp-sciences-objets-subtheme)`

- **Leçons** (2) :
  - À quoi servent les objets ? `(cp-lesson-fonction-objets)` — blocs: paragraph, example, bullets, tip, check, check
  - En quoi sont faits les objets ? `(cp-lesson-materiaux-simples)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - À quoi ça sert ? `(cp-sciences-objets-fonction)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-objets-quotidien, questions=6
  - Objets : usage et matière `(cp-sciences-objets-materiaux)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-objets-quotidien, questions=6
  - L'utilité des objets `(cp-sciences-objets-usages-quotidien)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-objets-usages, questions=6
  - Défi : objets et matériaux `(cp-bonus-sciences-objets-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-objets-quotidien, questions=8, bonus (seuil=2)

#### Chaud, froid et température `(cp-sciences-temperature-subtheme)`

- **Leçons** (2) :
  - Chaud, tiède ou froid `(cp-lesson-chaud-froid-tiede)` — blocs: paragraph, example, bullets, tip, check, check
  - Mesurer avec un thermomètre `(cp-lesson-thermometre-degres)` — blocs: paragraph, paragraph, example, bullets, tip, check, check
- **Exercices** (2) :
  - Chaud, tiède ou froid `(cp-sciences-chaud-froid)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-chaud-froid, questions=6
  - La température en degrés `(cp-sciences-thermometre)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cp.json, category=cp-temperature-thermometre, questions=6

### EMC (cp-emc-subject)

#### Vivre ensemble `(cp-emc-vivre-ensemble-subtheme)`

- **Leçons** (5) :
  - Vivre ensemble à l'école `(cp-lesson-vivre-ensemble)` — blocs: paragraph, example, bullets, tip, check, check
  - Les règles de la classe `(cp-lesson-regles-classe)` — blocs: paragraph, example, bullets, tip, check, check
  - Les droits et les devoirs `(cp-lesson-droits-devoirs)` — blocs: paragraph, example, bullets, tip, check, check
  - Respecter le matériel `(cp-lesson-respect-materiel)` — blocs: paragraph, example, bullets, tip, check, check
  - Stop aux moqueries `(cp-lesson-stop-moqueries)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Vivre ensemble `(cp-emc-vivre-ensemble)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-vivre-ensemble, questions=6
  - Respecter les autres `(cp-emc-respecter-autres)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/emc_cp.json, category=cp-vivre-ensemble
  - Politesse en classe `(cp-emc-politesse-classe)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/emc_cp.json, category=cp-politesse-classe
  - Politesse et émotions `(cp-emc-appariement)` — engine: `matching`, category=matching_emc_cp, dataFile=data/emc_matching.json, questions=3
  - Les mots de politesse `(cp-emc-sec-politesse)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-politesse-classe, questions=6
  - Stop aux moqueries `(cp-emc-stop-moqueries)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-stop-moqueries, questions=6

#### Sécurité `(cp-emc-securite-subtheme)`

- **Leçons** (1) :
  - Être prudent au quotidien `(cp-lesson-securite-quotidienne)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (2) :
  - Sécurité `(cp-emc-securite)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-securite, questions=6
  - Être prudent `(cp-emc-etre-prudent)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/emc_cp.json, category=cp-securite

#### Entraide `(cp-emc-entraide-subtheme)`

- **Leçons** (1) :
  - Entraide et respect `(cp-lesson-entraide-respect)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Entraide `(cp-emc-entraide)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-entraide, questions=6
  - Aider un camarade `(cp-emc-aider-camarade)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/emc_cp.json, category=cp-entraide
  - Partager à l'école `(cp-emc-partager-classe)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-partager-materiel, questions=5
  - Prêter et rendre `(cp-emc-partager-materiel)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-partager-materiel, questions=6

#### Les émotions `(cp-emc-emotions-subtheme)`

- **Leçons** (3) :
  - Les émotions `(cp-lesson-emotions)` — blocs: paragraph, example, bullets, tip, check, check
  - Exprimer ses émotions `(cp-lesson-exprimer-emotions)` — blocs: paragraph, example, bullets, tip, check, check
  - Avoir confiance en soi `(cp-lesson-confiance-en-soi)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Mes émotions `(cp-emc-emotions)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-emotions, questions=6
  - Exprimer ses émotions `(cp-emc-exprimer-emotions)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-emotions-exprimer, questions=8
  - Reconnaître les émotions `(cp-emc-reconnaitre-emotions)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-emotions-reconnaitre, questions=6
  - J'ose essayer `(cp-emc-confiance-en-soi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-confiance-en-soi, questions=6
  - Défi : émotions et réactions `(cp-bonus-emc-emotions-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-emotions, questions=8, bonus (seuil=2)

#### Décider ensemble `(cp-emc-vote-subtheme)`

- **Leçons** (1) :
  - Décider ensemble `(cp-lesson-vote)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Le vote en classe `(cp-emc-vote)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-vote, questions=5
  - Voter ensemble `(cp-emc-vote-vivre-ensemble)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-vote, questions=5
  - Défi : vote et règles `(cp-bonus-emc-vote-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-vote, questions=6, bonus (seuil=2)

#### Respecter l'environnement `(cp-emc-environnement-subtheme)`

- **Leçons** (1) :
  - Respecter l'environnement `(cp-lesson-environnement)` — blocs: paragraph, bullets, example, tip, check, check
- **Exercices** (3) :
  - Prendre soin de l'environnement `(cp-emc-environnement)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-environnement, questions=5
  - Partager le matériel `(cp-emc-env-partager)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-partager-materiel, questions=5
  - Défi : bons gestes `(cp-bonus-emc-environnement-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cp.json, category=cp-environnement, questions=6, bonus (seuil=2)

---

## CE1

### Mathématiques (ce1-maths)

#### Multiplication `(ce1-multiplication)`

- **Leçons** (2) :
  - Comprendre la multiplication `(ce1-lesson-multiplication-bases)` — blocs: paragraph, example, bullets, tip, check, check
  - Apprendre ses tables malin `(ce1-lesson-tables-astuces)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (10) :
  - Table de 2 `(mult-2)` — engine: `math-input`, type=mult, table=2, questions=10
  - Table de 3 `(mult-3)` — engine: `math-input`, type=mult, table=3, questions=10
  - Table de 4 `(mult-4)` — engine: `math-input`, type=mult, table=4, questions=10
  - Table de 5 `(mult-5)` — engine: `math-input`, type=mult, table=5, questions=10
  - Table de 10 `(mult-10)` — engine: `math-input`, type=mult, table=10, questions=10
  - Table de 6 `(mult-6)` — engine: `math-input`, type=mult, table=6, questions=10, bonus (seuil=2)
  - Table de 7 `(mult-7)` — engine: `math-input`, type=mult, table=7, questions=10, bonus (seuil=2)
  - Table de 8 `(mult-8)` — engine: `math-input`, type=mult, table=8, questions=10, bonus (seuil=2)
  - Table de 9 `(mult-9)` — engine: `math-input`, type=mult, table=9, questions=10, bonus (seuil=2)
  - Défi : tables mélangées `(ce1-bonus-mult-melange)` — engine: `math-input`, type=mult, table=mix, questions=15, bonus (seuil=2)

#### Nombres & Calculs `(ce1-nombres-calculs)`

- **Leçons** (13) :
  - Compléter jusqu'à 20 `(ce1-lesson-complements-20)` — blocs: paragraph, example, bullets, tip, check, check
  - Doubles et moitiés `(ce1-lesson-doubles-moities)` — blocs: paragraph, example, bullets, tip, check, check
  - Additionner jusqu'à 100 `(ce1-lesson-additionner-100)` — blocs: paragraph, example, bullets, tip, check, check
  - Soustraire sans se tromper `(ce1-lesson-soustraire)` — blocs: paragraph, example, bullets, tip, check, check
  - Poser une addition `(ce1-lesson-poser-addition)` — blocs: paragraph, example, bullets, tip, check, check
  - Poser une soustraction `(ce1-lesson-poser-soustraction)` — blocs: paragraph, example, bullets, tip, check, check
  - Les nombres jusqu'à 1000 `(ce1-lesson-nombres-jusqu-1000)` — blocs: paragraph, example, mini-table, bullets, tip, check, check
  - Les fractions simples `(ce1-lesson-fractions-simples)` — blocs: paragraph, example, bullets, tip, check, check
  - Lire un prix avec une virgule `(ce1-lesson-monnaie-decimale)` — blocs: paragraph, example, mini-table, tip, bullets, check, check
  - Comparer avec <, = et > `(ce1-lesson-signes-comparaison)` — blocs: paragraph, example, bullets, tip, check, check
  - Encadrer un nombre entre deux centaines `(ce1-lesson-encadrement-centaines)` — blocs: paragraph, example, bullets, tip, check, check
  - La fraction est un nombre `(ce1-lesson-fraction-sur-ligne)` — blocs: paragraph, example, tip, check, check
  - Ranger des nombres jusqu'à 1000 `(ce1-lesson-ranger-nombres)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (37) :
  - Additions jusqu'à 20 `(ce1-additions-20)` — engine: `math-input`, type=add-simple, min=10, maxSum=20, questions=10
  - Soustractions jusqu'à 20 `(ce1-soustractions-20)` — engine: `math-input`, type=sub-simple, min=5, max=20, questions=10
  - L'oiseau matheux `(ce1-oiseau-calcul)` — engine: `math-input`, type=oiseau-math, min=5, max=20, vitesse=8, questions=6
  - Les doubles `(ce1-doubles)` — engine: `math-input`, type=double, min=3, max=30, questions=6
  - Les moitiés `(ce1-moities)` — engine: `math-input`, type=half, min=3, max=25, questions=6
  - Additions jusqu'à 50 `(ce1-additions-50)` — engine: `math-input`, type=add-simple, min=20, maxSum=50, questions=10
  - Le nombre caché `(ce1-nombre-cache-50)` — engine: `math-input`, type=add-trou, min=20, max=50, questions=6
  - Calcul rapide `(add-chrono)` — engine: `math-input`, type=oiseau-math, min=10, max=30, vitesse=8, questions=10
  - Soustractions jusqu'à 60 `(ce1-soustractions-60)` — engine: `math-input`, type=sub-simple, min=20, max=60, questions=6
  - Additions jusqu'à 100 `(ce1-additions-100)` — engine: `math-input`, type=add-simple, min=20, maxSum=100, questions=6
  - Additions à trou jusqu'à 100 `(add-100)` — engine: `math-input`, type=add-trou, min=10, max=100, questions=10
  - Compléments à 100 : les dizaines `(ce1-complements-20)` — engine: `math-input`, type=complement, target=100, questions=6, multipleOf=10
  - Comparer jusqu'à 100 `(comp-ce1-1)` — engine: `choice-engine`, range=100, questions=10
  - Le Marché `(bank-ce1-1)` — engine: `math-input`, type=cibles, skin=money, nbFleches=5, questions=5
  - Lire un prix avec une virgule `(ce1-monnaie-decimale-lecture)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=ce1-monnaie-decimale, questions=8
  - Le jeu de cibles `(ce1-cibles-adresse)` — engine: `math-input`, type=cibles, nbFleches=3, questions=5
  - Trois nombres pour faire 50 `(carre-ce1-1)` — engine: `math-input`, type=carre-somme, targetMin=50, targetMax=50, gridSize=9, showSum=false, questions=5
  - Addition posée en colonnes `(ce1-addition-posee-colonnes)` — engine: `math-input`, type=operation-posed, operator=add, level=1, questions=6
  - Soustraction posée en colonnes `(ce1-soustraction-posee-colonnes)` — engine: `math-input`, type=operation-posed, operator=sub, level=1, questions=6
  - Partager en parts égales `(ce1-fractions-partage)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=ce1-fractions, questions=8
  - Lire une fraction `(ce1-fractions-visuel)` — engine: `math-input`, type=fraction-view, maxDenom=4, questions=6
  - Placer une fraction `(ce1-fractions-ligne-graduee)` — engine: `board-interactive`, type=number-line-place, dataFile=data/board_number_line_ce1.json, category=ce1_fractions_ligne_graduee, questions=6
  - Comparer jusqu'à 200 `(ce1-comp-200)` — engine: `choice-engine`, range=200, questions=10
  - Comparer jusqu'à 1000 `(ce1-comparer-1000)` — engine: `choice-engine`, range=1000, questions=10
  - Centaines, dizaines, unités `(ce1-decomposition-cdu)` — engine: `math-input`, type=place-value, digitCount=3, ask=digit, questions=6
  - La valeur d'un chiffre `(ce1-valeur-chiffre-cdu)` — engine: `math-input`, type=place-value, digitCount=3, ask=value, questions=6
  - Encadrer entre deux centaines `(ce1-encadrement-centaines)` — engine: `board-interactive`, type=number-line-frame, dataFile=data/board_number_line_ce1.json, category=ce1_number_line_frame_centaines, questions=6
  - Ranger jusqu'à 1000 `(ce1-ranger-nombres)` — engine: `word-order`, dataFile=data/math_geometry_ce1.json, category=ce1-ranger-nombres, questions=6
  - Du mot au nombre `(ce1-nombres-en-lettres)` — engine: `math-input`, type=dictée-nombres, min=100, max=999, questions=8
  - Addition posée jusqu'à 1000 `(ce1-addition-posee-centaines)` — engine: `math-input`, type=operation-posed, operator=add, level=2, questions=6, maxResult=1000
  - Soustraction posée jusqu'à 1000 `(ce1-soustraction-posee-centaines)` — engine: `math-input`, type=operation-posed, operator=sub, level=2, questions=6
  - Nombres et opérations `(ce1-maths-appariement)` — engine: `matching`, category=matching_math_ce1_nombres, dataFile=data/math_matching.json, questions=3
  - Jeu de mémoire `(ce1-maths-memoire)` — engine: `board-interactive`, type=memory-match, dataFile=data/board_memory_match_ce1.json, category=ce1_memory_match_maths, questions=5
  - Défi : compléments à 100 `(ce1-bonus-complements-100)` — engine: `math-input`, type=complement, target=100, questions=8, multipleOf=5, bonus (seuil=2)
  - Défi : additions jusqu'à 150 `(ce1-bonus-additions-100)` — engine: `math-input`, type=add-simple, min=10, maxSum=150, questions=12, bonus (seuil=2)
  - Défi : additions jusqu'à 999 `(ce1-bonus-additions-999)` — engine: `math-input`, type=add-simple, min=100, maxSum=999, questions=10, bonus (seuil=2)
  - Défi : soustractions jusqu'à 999 `(ce1-bonus-soustractions-999)` — engine: `math-input`, type=sub-simple, min=100, max=999, questions=10, bonus (seuil=2)

#### Géométrie et mesures `(ce1-geometrie-mesures-subtheme)`

- **Leçons** (6) :
  - Reconnaître des formes `(ce1-lesson-formes-planes)` — blocs: paragraph, example, bullets, paragraph, tip, check, check
  - Mesurer et comparer `(ce1-lesson-mesurer-comparer)` — blocs: paragraph, example, bullets, tip, check, check
  - Se repérer dans la journée `(ce1-lesson-se-reperer-journee)` — blocs: paragraph, example, bullets, tip, check, check
  - Lire l'heure `(ce1-lesson-lire-heure)` — blocs: paragraph, example, bullets, tip, check, check
  - Masses et contenances `(ce1-lesson-masses-contenances)` — blocs: paragraph, example, bullets, tip, check, check
  - Se repérer sur un quadrillage `(ce1-lesson-quadrillage)` — blocs: paragraph, example, tip, check, check
- **Exercices** (9) :
  - Formes planes et solides `(ce1-geo-formes-solides-planes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_ce1.json, category=ce1-formes-solides-planes, questions=8
  - Mesurer des longueurs `(ce1-geo-longueurs-mesures)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_ce1.json, category=ce1-longueurs-mesures, questions=8
  - Repères de la journée `(ce1-geo-reperes-journee)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_ce1.json, category=ce1-reperes-journee, questions=8
  - Lire l'heure `(ce1-clock-heures-quarts)` — engine: `clock`, level=2, questions=6
  - Masses et contenances `(ce1-geo-masses-contenances)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_ce1.json, category=ce1-masses-contenances, questions=8
  - Formes, mesures et temps `(ce1-maths-geo-appariement)` — engine: `matching`, category=matching_math_ce1_mesures, dataFile=data/math_matching.json, questions=3
  - Suis le chemin `(ce1-geo-deplacements-quadrillage)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_ce1.json, category=ce1-deplacements-quadrillage, questions=6
  - Défi : lire l'heure `(ce1-bonus-geo-lire-heure)` — engine: `clock`, level=2, questions=10, bonus (seuil=2)
  - Le bon croisement `(ce1-geo-point-quadrillage)` — engine: `board-interactive`, type=point-on-grid, dataFile=data/board_point_on_grid_ce1.json, category=ce1_point_on_grid, questions=6

#### Problèmes `(ce1-problemes-subtheme)`

- **Leçons** (2) :
  - Bien lire un problème `(ce1-lesson-bien-lire-probleme)` — blocs: paragraph, example, bullets, tip, check, check
  - Choisir la bonne opération `(ce1-lesson-resoudre-probleme)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Problèmes additifs `(ce1-problemes-additifs)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=ce1-problemes-additifs, questions=8
  - Problèmes à étapes `(ce1-problemes-mixtes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=ce1-problemes-mixtes, questions=8
  - Défi : problèmes en rafale `(ce1-bonus-problemes-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=ce1-problemes-defi, questions=10, bonus (seuil=2)

### Français (ce1-francais)

#### Orthographe `(ce1-orthographe)`

- **Leçons** (3) :
  - Réussir une dictée de mots `(ce1-lesson-dictee-mots)` — blocs: paragraph, example, bullets, tip, check, check
  - La règle du m devant m, b, p `(ce1-lesson-m-devant-mbp)` — blocs: paragraph, example, bullets, tip, check, check
  - Les lettres muettes `(ce1-lesson-lettres-finales)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (13) :
  - Dictée des animaux `(ce1-sp-animaux)` — engine: `math-input`, type=spelling, category=animals_ce1, questions=8
  - Le Corps `(ce1-sp-corps)` — engine: `math-input`, type=spelling, category=corps_ce1, questions=8
  - A ou à? `(ce1-homo-aa)` — engine: `choice-engine`, type=homophone-duel, category=a_à, questions=8, level=ce1
  - Et ou est? `(ce1-homo-et)` — engine: `choice-engine`, type=homophone-duel, category=et_est, questions=8, level=ce1
  - L'École `(ce1-sp-ecole)` — engine: `math-input`, type=spelling, category=school_ce1, questions=8
  - La Maison `(ce1-sp-maison)` — engine: `math-input`, type=spelling, category=house_ce1, questions=8
  - Les Aliments `(ce1-sp-aliments)` — engine: `math-input`, type=spelling, category=food_ce1, questions=8
  - Les Transports `(ce1-sp-transport)` — engine: `math-input`, type=spelling, category=transport_ce1, questions=8
  - Les vêtements `(ce1-sp-vetements)` — engine: `math-input`, type=spelling, category=vêtements, questions=8
  - Son ou Sont? `(ce1-homo-son)` — engine: `choice-engine`, type=homophone-duel, category=son_sont, questions=8, level=ce1
  - On ou Ont? `(ce1-homo-onont)` — engine: `choice-engine`, type=homophone-duel, category=on_ont, questions=8, level=ce1
  - Ou ou Où? `(ce1-homo-ouou)` — engine: `choice-engine`, type=homophone-duel, category=ou_où, questions=8, level=ce1
  - Défi : dictée des vêtements `(ce1-bonus-dictee-vetements)` — engine: `math-input`, type=spelling, category=vêtements, questions=12, bonus (seuil=2)

#### Dictée audio `(ce1-dictee-audio)`

- **Leçons** (1) :
  - Écouter et écrire `(ce1-lesson-ecouter-ecrire)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - L'École `(ce1-audio-ecole)` — engine: `audio-spelling`, category=school_ce1, speechRate=0.74, questions=6
  - La Maison `(ce1-audio-maison)` — engine: `audio-spelling`, category=house_ce1, speechRate=0.74, questions=6
  - Le Corps `(ce1-audio-corps)` — engine: `audio-spelling`, category=corps_ce1, speechRate=0.74, questions=6
  - Les Animaux `(ce1-audio-animaux)` — engine: `audio-spelling`, category=animals_ce1, speechRate=0.74, questions=6
  - Les aliments `(ce1-audio-aliments)` — engine: `audio-spelling`, category=food_ce1, speechRate=0.74, questions=6
  - Défi : super dictée des animaux `(ce1-bonus-audio-animaux-expert)` — engine: `audio-spelling`, category=animals_ce1, speechRate=0.74, questions=10, bonus (seuil=2)

#### Dictée mots fréquents `(ce1-dictee-mots-frequents)`

- **Leçons** (1) :
  - Mémoriser les mots fréquents `(ce1-lesson-mots-frequents)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Période 1 `(ce1-audio-mots-frequents-p1)` — engine: `audio-spelling`, category=ce1_mots_frequents_p1, speechRate=0.73, questions=8
  - Période 2 `(ce1-audio-mots-frequents-p2)` — engine: `audio-spelling`, category=ce1_mots_frequents_p2, speechRate=0.73, questions=8
  - Période 3 `(ce1-audio-mots-frequents-p3)` — engine: `audio-spelling`, category=ce1_mots_frequents_p3, speechRate=0.73, questions=8
  - Période 4 `(ce1-audio-mots-frequents-p4)` — engine: `audio-spelling`, category=ce1_mots_frequents_p4, speechRate=0.73, questions=8
  - Période 5 `(ce1-audio-mots-frequents-p5)` — engine: `audio-spelling`, category=ce1_mots_frequents_p5, speechRate=0.73, questions=8
  - Défi : révision des mots fréquents `(ce1-bonus-mots-frequents-revision)` — engine: `audio-spelling`, category=ce1_mots_frequents_revision, speechRate=0.73, questions=12, bonus (seuil=2)

#### Lecture `(ce1-lecture-subtheme)`

- **Leçons** (2) :
  - Lire des phrases courtes `(ce1-lesson-lire-phrases-courtes)` — blocs: paragraph, example, bullets, tip, check, check
  - Comprendre une phrase `(ce1-lesson-comprendre-phrase)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (9) :
  - Lire des phrases courtes `(ce1-lecture-phrases)` — engine: `reading`, category=ce1_lire_phrases_courtes, questions=5
  - Comprendre une phrase `(ce1-lecture-comprendre)` — engine: `reading`, category=ce1_comprendre_phrase_courte, questions=5
  - Comprendre un texte court `(ce1-lecture-comprehension-courte)` — engine: `reading`, category=ce1_comprehension_courte, questions=6
  - Deviner la suite `(ce1-lecture-inference-simple)` — engine: `reading`, category=ce1_lecture_inference_simple, questions=5
  - Quel sens a ce mot ? `(ce1-lecture-mot-contexte)` — engine: `reading`, category=ce1_lecture_mot_contexte, questions=5
  - Dans quel ordre ? `(ce1-lecture-ordre-evenements)` — engine: `reading`, category=ce1_lecture_ordre_evenements, questions=5
  - Une histoire à l'école `(ce1-lecture-texte-ecole)` — engine: `reading`, category=ce1_comprehension_texte_ecole, questions=5
  - Une histoire dans la nature `(ce1-lecture-texte-nature)` — engine: `reading`, category=ce1_comprehension_texte_nature, questions=5
  - Copie le mot manquant `(ce1-lecture-copie-guidee)` — engine: `cloze-fill-in`, category=copie_guidee_ce1, questions=6

#### Vocabulaire `(ce1-vocabulaire-subtheme)`

- **Leçons** (5) :
  - Les familles de mots `(ce1-lesson-vocabulaire-ranger-mots)` — blocs: paragraph, example, bullets, tip, check, check
  - Ranger les mots par thème `(ce1-lesson-vocabulaire-theme)` — blocs: paragraph, example, bullets, tip, check, check
  - Les contraires `(ce1-lesson-vocabulaire-contraires)` — blocs: paragraph, example, bullets, tip, check, check
  - L'ordre alphabétique `(ce1-lesson-ordre-alphabetique)` — blocs: paragraph, example, bullets, tip, check, check
  - Décrire et raconter `(ce1-lesson-decrire-raconter)` — blocs: paragraph, example, bullets, check, check
- **Exercices** (8) :
  - Mots de sens proche `(ce1-vocab-synonymes)` — engine: `reading`, category=ce1_vocabulaire_synonymes, questions=5
  - Ranger les mots `(ce1-vocab-familles)` — engine: `reading`, category=ce1_vocabulaire_champs, questions=5
  - Mots contraires `(ce1-vocab-antonymes)` — engine: `reading`, category=ce1_vocabulaire_antonymes, questions=6
  - Associe les mots `(ce1-vocab-appariement)` — engine: `matching`, category=matching_synonymes_ce1, dataFile=data/french/matching.json, questions=2
  - Ordre alphabétique `(ce1-vocab-ordre-alpha)` — engine: `word-order`, category=alpha_order_ce1, dataFile=data/french_word_order.json, questions=5
  - Le dictionnaire `(ce1-vocab-dictionnaire)` — engine: `matching`, category=matching_alphabet_ce1, dataFile=data/french/matching.json, questions=3
  - Défi : super contraires `(ce1-bonus-vocab-antonymes-expert)` — engine: `reading`, category=ce1_vocabulaire_antonymes, questions=10, bonus (seuil=2)
  - Décrire et raconter `(ce1-vocab-decrire-raconter)` — engine: `cloze-fill-in`, category=vocabulaire_ce1_decrire, questions=8

#### Grammaire `(ce1-grammaire-subject)`

- **Leçons** (5) :
  - Les déterminants `(ce1-lesson-determinants)` — blocs: paragraph, example, bullets, tip, check, check
  - Le nom et le verbe `(ce1-lesson-nom-verbe)` — blocs: paragraph, example, bullets, tip, check, check
  - Une phrase bien construite `(ce1-lesson-phrase)` — blocs: paragraph, example, bullets, tip, check, check
  - L'accord déterminant-nom `(ce1-lesson-accord-det-nom)` — blocs: paragraph, example, bullets, tip, check, check
  - L'adjectif `(ce1-lesson-adjectif)` — blocs: paragraph, example, tip, bullets, check, check
- **Exercices** (14) :
  - Un ou Une? `(ce1-gram-un-une)` — engine: `choice-engine`, type=gender-articles, category=gender_ce1_classe, questions=8
  - Le, La ou L'? `(ce1-gram-le-la)` — engine: `choice-engine`, type=gender-articles, category=gender_ce1_maison, questions=8
  - Le, la ou l' : la nature `(ce1-gram-nature)` — engine: `choice-engine`, type=gender-articles, category=gender_ce1_nature, questions=8
  - Le bon déterminant `(ce1-gram-cloze-det)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_cloze_ce1, questions=8
  - Écris le bon mot `(ce1-gram-cloze-ecrit)` — engine: `cloze-fill-in`, category=grammar_cloze_ce1, questions=6
  - Singulier ou pluriel `(ce1-gram-pluriel)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_plural_ce1, questions=8
  - Accord dans le groupe nominal `(ce1-gram-det-phrase)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_agreement_ce1, questions=10
  - Le déterminant et le nom `(ce1-gram-accord-det-nom)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_det_nom_ce1, questions=8
  - Ordre des mots `(ce1-francais-ordre-mots)` — engine: `word-order`, category=word_order_ce1, dataFile=data/french_word_order.json, questions=5
  - Raconte une histoire `(ce1-francais-raconte-histoire)` — engine: `word-order`, category=story_order_ce1, dataFile=data/french_word_order.json, questions=4
  - Types de phrases `(ce1-gram-types-phrases)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_phrase_types_ce1, questions=8
  - Le sujet du verbe `(ce1-gram-sujet-verbe)` — engine: `choice-engine`, type=word-class-choice, category=grammar_sujet_verbe_ce1, questions=8
  - Défi : phrases à compléter `(ce1-bonus-grammaire-cloze-expert)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_cloze_ce1_defi, questions=12, bonus (seuil=2)
  - Nom, verbe ou adjectif ? `(ce1-gram-classes-mots)` — engine: `choice-engine`, type=word-class-choice, category=word_class_choice_ce1, questions=8

#### Conjugaison `(ce1-conjugaison-subject)`

- **Leçons** (2) :
  - Être et avoir au présent `(ce1-lesson-etre-avoir)` — blocs: paragraph, example, bullets, tip, check, check
  - Les verbes en -er au présent `(ce1-lesson-verbes-er-present)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (8) :
  - Les Indispensables `(ce1-conj-base)` — engine: `conjugation`, category=etre_avoir_p, tenses=présent, questions=5
  - Verbes en -ER (1) `(ce1-conj-er-facile)` — engine: `conjugation`, category=present_1, tenses=présent, questions=5
  - Le verbe ALLER `(ce1-conj-aller)` — engine: `conjugation`, category=present_3_freq, verbs=aller, tenses=présent, questions=5
  - Verbes en -ER (2) `(ce1-conj-er-action)` — engine: `conjugation`, category=present_1, tenses=présent, questions=5
  - Le Cas du 'Nous' `(ce1-conj-er-regles)` — engine: `conjugation`, category=present_1, tenses=présent, questions=6
  - Défi Verbe-o-tron `(ce1-conj-expert)` — engine: `conjugation`, category=present_1, questions=10
  - Être et avoir (2) `(ce1-conj-etre-avoir-plus)` — engine: `conjugation`, category=etre_avoir_p, tenses=présent, questions=8
  - Défi : Verbe-o-tron expert `(ce1-bonus-conj-verbe-o-tron-expert)` — engine: `conjugation`, category=present_1, questions=15, bonus (seuil=2)

### Anglais (ce1-anglais)

#### Le jour et le temps qu'il fait `(ce1-anglais-jour-subtheme)`

- **Leçons** (2) :
  - Les jours de la semaine `(ce1-lesson-anglais-semaine)` — blocs: paragraph, listen, example, tip, check, check
  - What's the weather like? `(ce1-lesson-anglais-meteo)` — blocs: paragraph, listen, example, tip, check, check
- **Exercices** (2) :
  - Les jours de la semaine `(ce1-anglais-semaine)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_ce1.json, category=ce1-anglais-semaine, questions=5
  - Quel temps fait-il ? `(ce1-anglais-meteo)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_ce1.json, category=ce1-anglais-meteo, questions=5

#### Moi et ma famille `(ce1-anglais-moi-subtheme)`

- **Leçons** (3) :
  - Ma famille `(ce1-lesson-anglais-famille)` — blocs: paragraph, listen, example, tip, check, check
  - Mon corps `(ce1-lesson-anglais-corps)` — blocs: paragraph, listen, example, tip, check, check
  - How are you? `(ce1-lesson-anglais-emotions)` — blocs: paragraph, listen, example, tip, check, check
- **Exercices** (3) :
  - Ma famille `(ce1-anglais-famille)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_ce1.json, category=ce1-anglais-famille, questions=5
  - Mon corps `(ce1-anglais-corps)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_ce1.json, category=ce1-anglais-corps, questions=5
  - Comment ça va ? `(ce1-anglais-emotions)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_ce1.json, category=ce1-anglais-emotions, questions=4

#### En classe `(ce1-anglais-classe-subtheme)`

- **Leçons** (2) :
  - What's this? `(ce1-lesson-anglais-classe)` — blocs: paragraph, listen, example, tip, check, check
  - Compter jusqu'à 20 `(ce1-lesson-anglais-nombres)` — blocs: paragraph, listen, example, tip, check, check
- **Exercices** (3) :
  - Dans mon cartable `(ce1-anglais-classe)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_ce1.json, category=ce1-anglais-classe, questions=5
  - Compter jusqu'à 20 `(ce1-anglais-nombres)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_ce1.json, category=ce1-anglais-nombres, questions=5
  - Écoute et agis `(ce1-anglais-consignes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_ce1.json, category=ce1-anglais-consignes, questions=5

### Questionner le temps (ce1-histoire-subject)

#### Le temps `(ce1-histoire-temps-subtheme)`

- **Leçons** (2) :
  - Hier, aujourd'hui, demain `(ce1-lesson-hier-aujourdhui-demain)` — blocs: paragraph, example, bullets, tip, check, check
  - La frise du temps `(ce1-lesson-frise-temps)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Le temps `(ce1-histoire-temps)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce1.json, category=ce1-temps, questions=6
  - Avant, après, longtemps `(ce1-histoire-avant-apres-longtemps)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/history_ce1.json, category=ce1-temps
  - Calendrier et repères `(ce1-histoire-calendrier-reperes)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/history_ce1.json, category=ce1-calendrier-reperes

#### Vivre autrefois `(ce1-histoire-vie-autrefois-subtheme)`

- **Leçons** (2) :
  - L'école d'autrefois `(ce1-lesson-ecole-autrefois)` — blocs: paragraph, example, bullets, tip, check, check
  - La vie quotidienne d'autrefois `(ce1-lesson-vie-quotidienne-autrefois)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Vivre autrefois `(ce1-histoire-vie-autrefois)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce1.json, category=ce1-vie-autrefois, questions=6
  - Défi : vivre autrefois `(ce1-bonus-histoire-vie-autrefois-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce1.json, category=ce1-vie-autrefois, questions=9, bonus (seuil=2)
  - L'école d'autrefois `(ce1-histoire-ecole-autrefois)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce1.json, category=ce1-ecole-autrefois, questions=6
  - Souvenirs de famille `(ce1-histoire-souvenirs-famille)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce1.json, category=ce1-souvenirs-famille, questions=6
  - Mémoire de famille `(ce1-histoire-memoire-famille)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce1.json, category=ce1-memoire-famille, questions=6

#### Monuments et personnages `(ce1-histoire-monuments-subtheme)`

- **Leçons** (2) :
  - Les monuments et les personnages `(ce1-lesson-monuments-personnages)` — blocs: paragraph, example, bullets, tip, check, check
  - Les traces du passé `(ce1-lesson-traces-passe)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Monuments et personnages `(ce1-histoire-monuments)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce1.json, category=ce1-monuments-personnages, questions=6
  - Monuments du passé `(ce1-histoire-monuments-passe)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/history_ce1.json, category=ce1-monuments-personnages
  - Défi : monuments et personnages `(ce1-bonus-histoire-monuments-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce1.json, category=ce1-monuments-personnages, questions=8, bonus (seuil=2)

#### Objets du passé `(ce1-histoire-objets-subtheme)`

- **Leçons** (2) :
  - Les objets du passé `(ce1-lesson-objets-passe)` — blocs: paragraph, example, bullets, tip, check, check
  - Du lavoir au lave-linge `(ce1-lesson-inventions-quotidien)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Objets du passé `(ce1-histoire-objets-passe)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce1.json, category=ce1-objets-passe, questions=6
  - Comparer les objets `(ce1-histoire-comparer-objets)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/history_ce1.json, category=ce1-objets-passe
  - Relier le passé et le présent `(ce1-histoire-appariement)` — engine: `matching`, category=matching_histoire_ce1, dataFile=data/history_matching.json, questions=2
  - Défi : objets du passé en détail `(ce1-bonus-histoire-objets-passe-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce1.json, category=ce1-objets-passe, questions=10, bonus (seuil=2)

### Questionner l'espace (ce1-geographie-subject)

#### Se repérer `(ce1-geo-reperage-subtheme)`

- **Leçons** (2) :
  - Se repérer à l'école `(ce1-lesson-se-reperer-ecole)` — blocs: paragraph, example, bullets, tip, check, check
  - La commune `(ce1-lesson-commune)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (8) :
  - Se repérer `(ce1-geo-reperage)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce1.json, category=ce1-reperage, questions=6
  - Lire le plan de l'école `(ce1-geo-lire-plan-ecole)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce1.json, category=ce1-lire-plan-ecole, questions=6
  - Plan du quartier `(ce1-geo-plan-quartier)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce1.json, category=ce1-plan-quartier, questions=6
  - Lire le plan du quartier `(ce1-geo-lire-plan-quartier)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce1.json, category=ce1-lire-plan-quartier, questions=6
  - Lire la légende `(ce1-geo-legende)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce1.json, category=ce1-legende-simple, questions=6
  - Lieux publics `(ce1-geo-lieux-publics)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce1.json, category=ce1-lieux-publics, questions=6
  - Services du quartier `(ce1-geo-services-quartier)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce1.json, category=ce1-services-quartier, questions=6
  - Défi : super repérage `(ce1-bonus-geo-reperage-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce1.json, category=ce1-reperage-defi, questions=10, bonus (seuil=2)

#### Paysages `(ce1-geo-paysages-subtheme)`

- **Leçons** (3) :
  - Observer un paysage `(ce1-lesson-paysages-du-quotidien)` — blocs: paragraph, example, bullets, tip, check, check
  - Mer, montagne, campagne, ville `(ce1-lesson-paysages-france)` — blocs: paragraph, example, bullets, tip, check, check
  - Vivre au village ou en ville `(ce1-lesson-village-ville)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Paysages `(ce1-geo-paysages)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce1.json, category=ce1-paysages, questions=6
  - Reconnaître les paysages `(ce1-geo-reconnaitre-paysages)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/geography_ce1.json, category=ce1-paysages-reconnaitre
  - Lieux et paysages `(ce1-geo-appariement)` — engine: `matching`, category=matching_geo_ce1, dataFile=data/geography_matching.json, questions=2
  - Mer, montagne, campagne `(ce1-geo-mer-montagne)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce1.json, category=ce1-mer-montagne, questions=6
  - Village ou ville ? `(ce1-geo-village-ville)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce1.json, category=ce1-village-ville, questions=6
  - Défi : paysages de France `(ce1-bonus-paysages-france)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce1.json, category=ce1-paysages-france-defi, questions=8, bonus (seuil=2)

#### France et transports `(ce1-geo-transports-subtheme)`

- **Leçons** (2) :
  - Se déplacer en France `(ce1-lesson-transports-france)` — blocs: paragraph, example, bullets, tip, check, check
  - À chaque trajet son transport `(ce1-lesson-choisir-transport)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - France et transports `(ce1-geo-transports)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce1.json, category=ce1-transports-france, questions=6
  - Se déplacer en France `(ce1-geo-se-deplacer-france)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/geography_ce1.json, category=ce1-se-deplacer-france
  - Trajets du quotidien `(ce1-geo-trajets-quotidiens)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/geography_ce1.json, category=ce1-trajets-quotidiens
  - Carte des régions de France `(ce1-geo-carte-regions)` — engine: `board-interactive`, type=map-locate, dataFile=data/board_map_locate_ce1.json, mapFile=data/maps/france-regions.svg, mapId=france-regions, category=ce1_map_regions_france, questions=5

### Questionner le vivant et la matière (ce1-sciences-subject)

#### Le vivant `(ce1-sciences-vivant-subtheme)`

- **Leçons** (3) :
  - Le vivant a des besoins `(ce1-lesson-vivant-besoins)` — blocs: paragraph, example, bullets, tip, check, check
  - Vivant ou non vivant ? `(ce1-lesson-vivant-non-vivant)` — blocs: paragraph, example, bullets, tip, check, check
  - Le cycle de vie `(ce1-lesson-cycle-vie)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Le vivant `(ce1-sciences-vivant)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-vivant, questions=6
  - Besoins du vivant `(ce1-sciences-besoins-vivant)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-besoins-vivant, questions=6
  - Cycle de vie simple `(ce1-sciences-cycle-vie)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-cycle-vie-simple, questions=6
  - Les parties de la plante `(ce1-sciences-tap-plante)` — engine: `board-interactive`, type=tap-features, dataFile=data/board_tap_features_science.json, category=ce1_tap_plante, questions=4
  - Relier en sciences `(ce1-sciences-appariement)` — engine: `matching`, category=matching_sciences_ce1, dataFile=data/science_matching.json, questions=2
  - Défi : le vivant en détail `(ce1-bonus-sciences-vivant-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-vivant, questions=10, bonus (seuil=2)

#### Matière `(ce1-sciences-matiere-subtheme)`

- **Leçons** (2) :
  - Les états de la matière `(ce1-lesson-matiere-eau-lumiere)` — blocs: paragraph, example, bullets, tip, check, check
  - Mélanger et séparer `(ce1-lesson-melanger-separer)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Matière `(ce1-sciences-matiere)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-matiere, questions=6
  - Les états de l'eau `(ce1-sciences-etats-eau)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-etats-eau, questions=6
  - Mélanges simples `(ce1-sciences-melanges)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-melanges-simples, questions=6
  - Défi : mélanges simples `(ce1-bonus-sciences-melanges-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-melanges-simples, questions=10, bonus (seuil=2)

#### Corps et hygiène `(ce1-sciences-corps-subtheme)`

- **Leçons** (2) :
  - Prendre soin de son corps `(ce1-lesson-prendre-soin-corps)` — blocs: paragraph, example, bullets, tip, check, check
  - Les cinq sens `(ce1-lesson-cinq-sens)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Corps et hygiène `(ce1-sciences-corps)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-corps-hygiene, questions=6
  - Prendre soin de son corps `(ce1-sciences-prendre-soin-corps)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/science_ce1.json, category=ce1-corps-hygiene
  - Sommeil et alimentation `(ce1-sciences-sommeil-alimentation)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/science_ce1.json, category=ce1-sommeil-alimentation
  - Hygiène quotidienne `(ce1-sciences-hygiene-quotidienne)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-hygiene-quotidienne, questions=6
  - Défi : super hygiène `(ce1-bonus-sciences-corps-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-corps-hygiene, questions=10, bonus (seuil=2)
  - Les cinq sens `(ce1-sciences-cinq-sens)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-cinq-sens, questions=8

#### Saisons et météo `(ce1-sciences-saisons-subtheme)`

- **Leçons** (2) :
  - Le cycle des quatre saisons `(ce1-lesson-quatre-saisons)` — blocs: paragraph, example, bullets, tip, check, check
  - Les phénomènes météo `(ce1-lesson-phenomenes-meteo)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Les saisons de l'année `(ce1-sciences-saisons-annee)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-saisons-meteo, questions=6
  - Observer la météo `(ce1-sciences-observer-meteo)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-saisons-meteo, questions=8
  - Saisons et météo : le mélange `(ce1-sciences-climat-activites)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-saisons-meteo, questions=6
  - Défi : super saisons et météo `(ce1-bonus-sciences-saisons-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-saisons-meteo, questions=10, bonus (seuil=2)

#### Les milieux de vie `(ce1-sciences-milieux-subtheme)`

- **Leçons** (2) :
  - Qu'est-ce qu'un milieu de vie ? `(ce1-lesson-milieu-de-vie)` — blocs: paragraph, example, bullets, tip, check, check
  - Des milieux de vie en France `(ce1-lesson-milieux-france)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Les milieux de vie `(ce1-sciences-milieux-vie)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-milieux-vie, questions=6
  - Qui vit où ? `(ce1-sciences-qui-vit-ou)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-milieux-vie, questions=8
  - Milieux de vie : le mélange `(ce1-sciences-sadapter-milieu)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-milieux-vie, questions=6
  - Défi : super milieux de vie `(ce1-bonus-sciences-milieux-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-milieux-vie, questions=10, bonus (seuil=2)

#### Objets et matériaux `(ce1-sciences-objets-subtheme)`

- **Leçons** (2) :
  - Les objets techniques simples `(ce1-lesson-objets-techniques)` — blocs: paragraph, example, bullets, tip, check, check
  - Les propriétés des matériaux `(ce1-lesson-proprietes-materiaux)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Objets et matériaux `(ce1-sciences-objets-techniques)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-objets-materiaux, questions=6
  - Propriétés des matériaux `(ce1-sciences-proprietes-materiaux)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-objets-materiaux, questions=8
  - Bien choisir son matériau `(ce1-sciences-choisir-materiau)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce1.json, category=ce1-objets-materiaux, questions=6
  - Objets de la maison `(ce1-sciences-objets-maison)` — engine: `choice-engine`, type=factual-qcm, questions=6, dataFile=data/science_ce1.json, category=ce1-objets-maison

### EMC (ce1-emc-subject)

#### Règles communes `(ce1-emc-regles-subtheme)`

- **Leçons** (2) :
  - Les règles de la classe `(ce1-lesson-regles-communes)` — blocs: paragraph, example, bullets, tip, check, check
  - Les rôles dans la classe `(ce1-lesson-roles-classe)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Règles communes `(ce1-emc-regles)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce1.json, category=ce1-regles, questions=6
  - Être responsable `(ce1-emc-responsabilites)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce1.json, category=ce1-responsabilites-eleve, questions=6
  - Rôles dans la classe `(ce1-emc-roles-classe)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/emc_ce1.json, category=ce1-roles-classe
  - Règles et valeurs `(ce1-emc-appariement)` — engine: `matching`, category=matching_emc_ce1, dataFile=data/emc_matching.json, questions=3
  - Émotions et attitudes `(ce1-emc-appariement-2)` — engine: `matching`, category=matching_emc_ce1_emotions, dataFile=data/emc_matching.json, questions=3
  - Défi : super règles de classe `(ce1-bonus-emc-regles-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce1.json, category=ce1-regles, questions=10, bonus (seuil=2)

#### Être citoyen `(ce1-emc-citoyen-subtheme)`

- **Leçons** (3) :
  - Être citoyen `(ce1-lesson-citoyen-honnetete)` — blocs: paragraph, example, bullets, tip, check, check
  - Les numéros qui sauvent `(ce1-lesson-numeros-urgence)` — blocs: paragraph, example, bullets, tip, check, check
  - Les symboles de la République `(ce1-lesson-symboles-republique)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Être citoyen `(ce1-emc-citoyen)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce1.json, category=ce1-citoyen, questions=6
  - Les symboles de la République `(ce1-emc-symboles-republique)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce1.json, category=ce1-symboles-republique, questions=6
  - Défi : être citoyen `(ce1-bonus-emc-citoyen-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce1.json, category=ce1-citoyen, questions=9, bonus (seuil=2)
  - Les bons réflexes `(ce1-emc-securite-urgence)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce1.json, category=ce1-securite-urgence, questions=6

#### Entraide et respect `(ce1-emc-entraide-subtheme)`

- **Leçons** (2) :
  - Entraide et respect `(ce1-lesson-entraide-respect)` — blocs: paragraph, example, bullets, tip, check, check
  - Tous différents, tous ensemble `(ce1-lesson-differences)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Entraide et respect `(ce1-emc-entraide)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce1.json, category=ce1-entraide-respect, questions=6
  - S'entraider au quotidien `(ce1-emc-sentraider-quotidien)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/emc_ce1.json, category=ce1-entraide-respect
  - Tous différents, tous ensemble `(ce1-emc-respect-differences)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce1.json, category=ce1-respect-differences, questions=6
  - Défi : vivre ensemble `(ce1-bonus-differences-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce1.json, category=ce1-respect-differences, questions=8, bonus (seuil=2)
  - Émotions et respect `(ce1-emc-emotions-respect)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce1.json, category=ce1-emotions-respect, questions=6
  - Dialogue et politesse `(ce1-emc-dialogue-politesse)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce1.json, category=ce1-dialogue-politesse, questions=6

#### Stéréotypes et préjugés `(ce1-emc-stereotypes-subtheme)`

- **Leçons** (2) :
  - Le stéréotype `(ce1-lesson-stereotype)` — blocs: paragraph, example, bullets, tip, check, check
  - Le préjugé `(ce1-lesson-prejuge)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (2) :
  - Vrai pour tout le monde ? `(ce1-emc-stereotypes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce1.json, category=ce1-stereotypes, questions=6
  - Juger trop vite `(ce1-emc-prejuges)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce1.json, category=ce1-prejuges, questions=6

---

## CE2

### Mathématiques (ce2-maths)

#### Tables de multiplication `(ce2-multiplication)`

- **Leçons** (3) :
  - Comprendre la multiplication `(ce2-lesson-comprendre-multiplication)` — blocs: paragraph, example, bullets, tip, check, check
  - Mémoriser toutes les tables `(ce2-lesson-memoriser-tables)` — blocs: paragraph, example, bullets, tip, check, check
  - Multiplier par 10, 100, 1 000 `(ce2-lesson-multiplier-10-100)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (13) :
  - Table de 2 `(ce2-m2)` — engine: `math-input`, type=mult, table=2, questions=10, mode=mixte
  - Table de 3 `(ce2-m3)` — engine: `math-input`, type=mult, table=3, questions=10, mode=mixte
  - Table de 4 `(ce2-m4)` — engine: `math-input`, type=mult, table=4, questions=10, mode=mixte
  - Table de 5 `(ce2-m5)` — engine: `math-input`, type=mult, table=5, questions=10, mode=mixte
  - Table de 6 `(ce2-m6)` — engine: `math-input`, type=mult, table=6, questions=10, mode=mixte
  - Table de 7 `(ce2-m7)` — engine: `math-input`, type=mult, table=7, questions=10, mode=mixte
  - Table de 8 `(ce2-m8)` — engine: `math-input`, type=mult, table=8, questions=10, mode=mixte
  - Table de 9 `(ce2-m9)` — engine: `math-input`, type=mult, table=9, questions=10, mode=mixte
  - Table de 10 `(ce2-m10)` — engine: `math-input`, type=mult, table=10, questions=10, mode=mixte
  - Table de 11 `(ce2-m11)` — engine: `math-input`, type=mult, table=11, questions=10, bonus (seuil=2)
  - Table de 12 `(ce2-m12)` — engine: `math-input`, type=mult, table=12, questions=10, bonus (seuil=2)
  - Nombres et opérations `(ce2-maths-tables-appariement)` — engine: `matching`, category=matching_math_ce2, dataFile=data/math_matching.json, questions=3
  - Défi : toutes les tables `(ce2-bonus-tables-melangees)` — engine: `math-input`, type=mult, table=mix, questions=15, mode=mixte, bonus (seuil=2)

#### Nombres et calcul mental `(ce2-nombres-calcul-mental)`

- **Leçons** (9) :
  - Les grands nombres jusqu'à 10 000 `(ce2-lesson-grands-nombres)` — blocs: paragraph, example, mini-table, tip, check, check
  - Encadrer un nombre entre deux milliers `(ce2-lesson-encadrer-milliers)` — blocs: paragraph, example, tip, check, check
  - Chercher le complément `(ce2-lesson-complements-1000)` — blocs: paragraph, example, bullets, tip, check, check
  - Doubles et moitiés `(ce2-lesson-doubles-moities)` — blocs: paragraph, example, bullets, tip, check, check
  - Partager en parts égales `(ce2-lesson-partages-egaux)` — blocs: paragraph, example, bullets, tip, check, check
  - Les fractions simples `(ce2-lesson-fractions-simples)` — blocs: paragraph, bullets, tip, check, check
  - Numérateur et dénominateur `(ce2-lesson-fractions-numerateur)` — blocs: paragraph, example, bullets, tip, check, check
  - Calculer de tête `(ce2-lesson-calcul-de-tete)` — blocs: paragraph, example, bullets, tip, check, check
  - Ranger des nombres jusqu'à 10 000 `(ce2-lesson-ranger-nombres)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (22) :
  - Lire et écrire les grands nombres `(ce2-nb-lecture-ecriture)` — engine: `math-input`, type=dictée-nombres, max=10000, questions=8
  - Additions de tête `(ce2-additions-de-tete)` — engine: `math-input`, type=calc-mental, operator=+, questions=10
  - Soustractions de tête `(ce2-soustractions-de-tete)` — engine: `math-input`, type=calc-mental, operator=-, questions=10
  - Ranger jusqu'à 10 000 `(ce2-ranger-nombres)` — engine: `word-order`, dataFile=data/math_geometry_ce2.json, category=ce2-ranger-nombres, questions=6
  - Le chiffre à sa place `(ce2-grands-nombres-chiffre-position)` — engine: `math-input`, type=place-value, digitCount=4, ask=digit, questions=6
  - La valeur d'un chiffre `(ce2-grands-nombres-valeur-position)` — engine: `math-input`, type=place-value, digitCount=4, ask=value, questions=6
  - Comparer jusqu'à 5 000 `(ce2-comp-1000-compare)` — engine: `choice-engine`, range=5000, questions=10
  - Comparer jusqu'à 10 000 `(ce2-nb-comparer-10000)` — engine: `choice-engine`, range=10000, questions=10
  - Encadrer entre deux milliers `(ce2-encadrement-milliers)` — engine: `board-interactive`, type=number-line-frame, dataFile=data/board_number_line_ce2.json, category=ce2_number_line_frame_milliers, questions=6
  - Les doubles `(ce2-doubles)` — engine: `math-input`, type=double, min=10, max=100, questions=8
  - Les moitiés `(ce2-moities)` — engine: `math-input`, type=half, min=10, max=100, questions=8
  - Compléments à 100 `(ce2-comp-100)` — engine: `math-input`, type=complement, target=100, questions=10
  - Compléments à 500 `(ce2-comp-500)` — engine: `math-input`, type=complement, questions=10, target=500
  - Compléments à 1000 `(ce2-comp-1000)` — engine: `math-input`, type=complement, target=1000, questions=10
  - Compléments à 2000 `(ce2-comp-2000)` — engine: `math-input`, type=complement, target=2000, questions=10
  - Le jeu de cibles `(ce2-cible-1)` — engine: `math-input`, type=cibles, nbFleches=5, questions=5
  - Trois nombres, une somme `(ce2-carre-magique-1)` — engine: `math-input`, type=carre-somme, solutionCount=3, targetMin=15, targetMax=25, gridSize=9, questions=6
  - Lire des fractions simples `(ce2-fractions-simples)` — engine: `math-input`, type=fraction-view, maxDenom=5, questions=8
  - Lire des fractions `(ce2-fractions-jusqu-aux-dixiemes)` — engine: `math-input`, type=fraction-view, maxDenom=10, questions=8
  - Jeu de mémoire `(ce2-maths-memoire)` — engine: `board-interactive`, type=memory-match, dataFile=data/board_memory_match_ce2.json, category=ce2_memory_match, questions=5
  - Défi : trois nombres, une grande somme `(ce2-bonus-carre-magique-defi)` — engine: `math-input`, type=carre-somme, solutionCount=3, targetMin=25, targetMax=35, gridSize=9, questions=6, bonus (seuil=2)
  - Défi : compléments à 5 000 `(ce2-bonus-comp-5000)` — engine: `math-input`, type=complement, target=5000, questions=12, bonus (seuil=2)

#### Calcul posé `(ce2-calcul-pose)`

- **Leçons** (4) :
  - Poser une addition avec retenue `(ce2-lesson-addition-posee-retenue)` — blocs: paragraph, example, tip, check, check
  - Poser une soustraction avec retenue `(ce2-lesson-soustraction-posee-retenue)` — blocs: paragraph, example, tip, check, check
  - Poser une multiplication par un chiffre `(ce2-lesson-multiplication-posee-un-chiffre)` — blocs: paragraph, example, tip, check, check
  - Poser une division `(ce2-lesson-division-posee)` — blocs: paragraph, example, tip, check, check
- **Exercices** (7) :
  - Addition posée avec retenue `(ce2-addition-posee-retenue)` — engine: `math-input`, type=operation-posed, operator=add, level=2, questions=6, carry=true
  - Soustraction posée avec retenue `(ce2-soustraction-posee-retenue)` — engine: `math-input`, type=operation-posed, operator=sub, level=2, questions=6, carry=true
  - Addition posée jusqu'aux milliers `(ce2-addition-posee-milliers)` — engine: `math-input`, type=operation-posed, operator=add, level=3, questions=6, maxResult=9999
  - Soustraction posée jusqu'aux milliers `(ce2-soustraction-posee-milliers)` — engine: `math-input`, type=operation-posed, operator=sub, level=3, questions=6
  - Multiplication posée par un chiffre `(ce2-multiplication-posee-un-chiffre)` — engine: `math-input`, type=operation-posed, operator=mult, level=1, questions=6
  - Division posée `(ce2-division-posee)` — engine: `math-input`, type=division-posed, level=1, questions=5
  - Division posée avec reste `(ce2-division-posee-reste)` — engine: `math-input`, type=division-posed, level=1, ask=reste, questions=5

#### Mesures et durées `(ce2-mesures-durees)`

- **Leçons** (5) :
  - Les longueurs `(ce2-lesson-longueurs)` — blocs: paragraph, example, bullets, tip, check, check
  - Masses et contenances `(ce2-lesson-masses-contenances)` — blocs: paragraph, example, mini-table, tip, check, check
  - Lire l'heure `(ce2-lesson-lire-horloge)` — blocs: paragraph, example, mini-table, tip, check, check
  - L'heure sur 24 heures `(ce2-lesson-heure-24h)` — blocs: paragraph, example, mini-table, tip, check, check
  - Calculer une durée `(ce2-lesson-calcul-duree)` — blocs: paragraph, example, tip, check, check
- **Exercices** (6) :
  - Convertir des longueurs `(ce2-conversions-longueurs)` — engine: `conversion`, subtype=metric, unitType=longueur, questions=6
  - Convertir des masses `(ce2-conversions-masses)` — engine: `conversion`, subtype=metric, unitType=masse, questions=6
  - Convertir des contenances `(ce2-conversions-contenances)` — engine: `conversion`, subtype=metric, unitType=capacite, questions=6
  - L'horloge `(ce2-clock)` — engine: `clock`, questions=5
  - L'horloge : la série longue `(ce2-clock-2)` — engine: `clock`, questions=8
  - Calculer une durée `(ce2-calcul-durees)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=ce2-durees, questions=8

#### Problèmes `(ce2-problemes-subtheme)`

- **Leçons** (2) :
  - Les problèmes en deux étapes `(ce2-lesson-problemes-deux-etapes)` — blocs: paragraph, example, tip, check, check
  - Prix et monnaie rendue `(ce2-lesson-monnaie-rendu)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Problèmes additifs `(ce2-problemes-additifs)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=ce2-problemes-additifs, questions=8
  - Monnaie et rendu de monnaie `(ce2-maths-monnaie)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=ce2-monnaie, questions=8
  - Problèmes multiplicatifs `(ce2-problemes-multiplicatifs)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=ce2-problemes-multiplicatifs, questions=8
  - Problèmes en deux étapes `(ce2-problemes-deux-etapes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=ce2-problemes-deux-etapes, questions=8
  - Défi : problèmes en rafale `(ce2-bonus-problemes-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle2.json, category=ce2-problemes-defi, questions=10, bonus (seuil=2)

#### Géométrie `(ce2-geometrie-subtheme)`

- **Leçons** (4) :
  - Les polygones `(ce2-lesson-formes-planes)` — blocs: paragraph, example, bullets, tip, check, check
  - Figures planes et solides `(ce2-lesson-figures-solides)` — blocs: paragraph, example, bullets, tip, check, check
  - L'angle droit et l'équerre `(ce2-lesson-angle-droit-equerre)` — blocs: paragraph, example, bullets, tip, check, check
  - Symétrie et quadrillage `(ce2-lesson-symetrie-quadrillage)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (8) :
  - Figures et solides `(ce2-geo-figures-solides)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_ce2.json, category=ce2-figures-proprietes, questions=8
  - L'angle droit `(ce2-geo-angle-droit)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_ce2.json, category=ce2-angle-droit-equerre, questions=8
  - Touche les angles droits `(ce2-geo-angle-droit-pratique)` — engine: `board-interactive`, type=tap-features, dataFile=data/board_tap_features_ce2.json, category=ce2_tap_angle_droit, questions=4
  - Symétrie et quadrillage `(ce2-geo-symetrie-quadrillage)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_ce2.json, category=ce2-symetrie-quadrillage, questions=8
  - Complète la figure symétrique `(ce2-geo-symetrie-pratique)` — engine: `board-interactive`, type=symmetry-complete, dataFile=data/board_symmetry_complete_ce2.json, category=ce2_symmetry_complete, questions=4
  - Place le point sur le quadrillage `(ce2-geo-reperage-pratique)` — engine: `board-interactive`, type=point-on-grid, dataFile=data/board_point_on_grid_ce2.json, category=ce2_point_on_grid, questions=6
  - Figures, solides et mesures `(ce2-maths-geo-appariement)` — engine: `matching`, category=matching_geo_math_ce2, dataFile=data/math_matching.json, questions=3
  - Défi : symétrie et quadrillage `(ce2-bonus-geo-symetrie)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_ce2.json, category=ce2-symetrie-defi, questions=12, bonus (seuil=2)

### Français (ce2-francais)

#### Orthographe & Grammaire `(ce2-orthographe-grammaire)`

- **Leçons** (14) :
  - Choisir le bon homophone `(ce2-lesson-homophones-reperes)` — blocs: paragraph, example, bullets, tip, check, check
  - Accorder le groupe nominal `(ce2-lesson-accord-groupe-nominal)` — blocs: paragraph, example, bullets, tip, check, check
  - L'adjectif s'accorde `(ce2-lesson-accord-adjectif)` — blocs: paragraph, example, bullets, tip, check, check
  - La phrase et la ponctuation `(ce2-lesson-phrase-ponctuation)` — blocs: paragraph, example, bullets, tip, check, check
  - Le pluriel des noms `(ce2-lesson-pluriel-noms)` — blocs: paragraph, example, bullets, tip, check, check
  - Sujet, verbe, complément `(ce2-lesson-sujet-verbe-complement)` — blocs: paragraph, example, bullets, tip, check, check
  - Phrase simple ou phrase complexe ? `(ce2-lesson-phrase-simple-complexe)` — blocs: paragraph, example, bullets, tip, check, check
  - a ou à ? et ou est ? `(ce2-lesson-a-accent-ou-pas)` — blocs: paragraph, example, bullets, tip, check, check
  - son ou sont ? ou ou où ? `(ce2-lesson-son-sont-ou-ou)` — blocs: paragraph, example, bullets, tip, check, check
  - ce ou se ? ces ou ses ? `(ce2-lesson-ce-se-ces-ses)` — blocs: paragraph, example, bullets, tip, check, check
  - Les types de phrases `(ce2-lesson-types-phrases)` — blocs: paragraph, example, bullets, tip, check, check
  - La nature des mots `(ce2-lesson-nature-mots)` — blocs: paragraph, example, bullets, tip, check, check
  - Accorder le verbe avec le sujet `(ce2-lesson-accord-sujet-verbe)` — blocs: paragraph, example, bullets, tip, check, check
  - Le pronom personnel `(ce2-lesson-pronoms-personnels)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (27) :
  - Et ou Est ? `(ce2-h-et)` — engine: `choice-engine`, type=homophone-duel, category=et_est, questions=8, level=ce2
  - A ou à ? `(ce2-h-a)` — engine: `choice-engine`, type=homophone-duel, category=a_à, questions=8, level=ce2
  - Son ou Sont ? `(ce2-h-son)` — engine: `choice-engine`, type=homophone-duel, category=son_sont, questions=8, level=ce2
  - On ou Ont ? `(ce2-h-on)` — engine: `choice-engine`, type=homophone-duel, category=on_ont, questions=8, level=ce2
  - Ou ou Où ? `(ce2-h-ou)` — engine: `choice-engine`, type=homophone-duel, category=ou_où, questions=8, level=ce2
  - Ce ou Se ? `(ce2-h-ce)` — engine: `choice-engine`, type=homophone-duel, category=ce_se, questions=8, level=ce2
  - Ces ou Ses ? `(ce2-h-ces)` — engine: `choice-engine`, type=homophone-duel, category=ces_ses, questions=8, level=ce2
  - Un ou Une ? `(ce2-g-un-une)` — engine: `choice-engine`, type=gender-articles, category=gender_ce2_objets, questions=8
  - Le, La ou L' ? `(ce2-g-le-la)` — engine: `choice-engine`, type=gender-articles, category=gender_ce2_elision, questions=8
  - Articles malins `(ce2-g-mixte)` — engine: `choice-engine`, type=gender-articles, category=gender_ce2_mixte, questions=8
  - Le bon article `(ce2-g-article-qcm)` — engine: `choice-engine`, type=article-choice, category=article_choice_ce2, questions=8
  - Singulier ou pluriel ? `(ce2-g-pluriel-qcm)` — engine: `choice-engine`, type=plural-choice, category=plural_choice_ce2, questions=8
  - Nom, verbe ou adjectif `(ce2-g-nature-qcm)` — engine: `choice-engine`, type=word-class-choice, category=word_class_choice_ce2, questions=8
  - Le bon déterminant `(ce2-g-cloze-det)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_cloze_ce2, questions=8
  - Écris le bon mot `(ce2-g-cloze-ecrit)` — engine: `cloze-fill-in`, category=grammar_cloze_ce2_ecrit, questions=6
  - Accorder dans la phrase `(ce2-g-cloze-accord)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_agreement_ce2, questions=8
  - Le pluriel dans la phrase `(ce2-g-cloze-pluriel)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_plural_ce2, questions=8
  - Un ou Une ? (objets) `(ce2-g-objets)` — engine: `choice-engine`, type=gender-articles, category=gender_ce2_objets_2, questions=8
  - Le, La ou L' ? (2) `(ce2-g-elision)` — engine: `choice-engine`, type=gender-articles, category=gender_ce2_elision_2, questions=8
  - Ordre des mots `(ce2-francais-ordre-mots)` — engine: `word-order`, category=word_order_ce2, dataFile=data/french_word_order.json, questions=5
  - Types et formes de phrases `(ce2-g-types-phrases)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_phrase_types_ce2, questions=8
  - Sujet, verbe ou complément `(ce2-g-fonction-qcm)` — engine: `choice-engine`, type=word-class-choice, category=grammar_sujet_verbe_ce2, questions=9
  - Phrase simple ou complexe ? `(ce2-g-phrase-complexite-qcm)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_phrase_complexite_ce2, questions=8
  - Accorder le verbe `(ce2-g-accord-sujet-verbe)` — engine: `choice-engine`, type=grammar-cloze, category=accord_sujet_verbe_ce2, questions=8
  - Le bon pronom `(ce2-g-pronoms-personnels)` — engine: `choice-engine`, type=word-class-choice, category=pronoms_personnels_ce2, questions=8
  - Défi : phrases mélangées `(ce2-bonus-ordre-mots-expert)` — engine: `word-order`, category=word_order_ce2, dataFile=data/french_word_order.json, questions=10, bonus (seuil=2)
  - Raconte une histoire `(ce2-francais-raconte-histoire)` — engine: `word-order`, category=story_order_ce2, dataFile=data/french_word_order.json, questions=4

#### Conjugaison `(ce2-conjugaison-subject)`

- **Leçons** (9) :
  - Le verbe aller au présent `(ce2-lesson-se-deplacer)` — blocs: paragraph, mini-table, example, tip, check, check
  - Être et avoir au présent `(ce2-lesson-etre-avoir-present)` — blocs: paragraph, mini-table, example, tip, check, check
  - Le futur simple `(ce2-lesson-futur-simple)` — blocs: paragraph, example, bullets, tip, check, check
  - L'imparfait `(ce2-lesson-imparfait)` — blocs: paragraph, example, bullets, tip, check, check
  - Le passé composé `(ce2-lesson-passe-compose)` — blocs: paragraph, example, bullets, tip, check, check
  - Trouver l'infinitif d'un verbe `(ce2-lesson-trouver-infinitif)` — blocs: paragraph, example, bullets, tip, check, check
  - Les verbes comme finir `(ce2-lesson-verbes-2e-groupe)` — blocs: paragraph, example, bullets, tip, check, check
  - Les verbes du 3e groupe très utilisés `(ce2-lesson-verbes-3e-groupe)` — blocs: paragraph, example, mini-table, tip, check, check
  - Radical et terminaison `(ce2-lesson-radical-terminaison)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (14) :
  - Rappel : Le Présent `(ce2-conj-pres-all)` — engine: `conjugation`, category=present_1, tenses=présent, questions=10
  - Futur : Être et Avoir `(ce2-conj-etre-avoir-futur)` — engine: `conjugation`, category=etre_avoir_f, tenses=futur, questions=6
  - Futur : Verbes en -ER `(ce2-conj-futur-er)` — engine: `conjugation`, category=future_1, tenses=futur, questions=8
  - Imparfait : Auxiliaires `(ce2-conj-imp-ea)` — engine: `conjugation`, category=etre_avoir_imp, tenses=imparfait, questions=6
  - Imparfait : Verbes en -ER `(ce2-conj-imp-er)` — engine: `conjugation`, category=imparfait_1, tenses=imparfait, questions=8
  - Défi : Présent ou Futur ? `(ce2-conj-defi-temps)` — engine: `conjugation`, category=future_1, questions=10
  - Le 3e groupe (1) `(ce2-conj-p3-freq)` — engine: `conjugation`, category=present_3_ce2_a, tenses=présent, questions=8
  - Le 3e groupe (2) `(ce2-conj-p3-pouvoir)` — engine: `conjugation`, category=present_3_ce2_b, tenses=présent, questions=8
  - Être et avoir : présent ou futur `(ce2-conj-present-ea)` — engine: `conjugation`, category=etre_avoir_p, questions=8
  - Présent : 2e groupe `(ce2-conj-present-2g)` — engine: `conjugation`, category=present_2, tenses=présent, questions=8
  - Passé composé : avoir `(ce2-conj-pc-avoir)` — engine: `conjugation`, category=pc_1, tenses=passé composé, questions=6
  - Passé composé : être `(ce2-conj-pc-etre)` — engine: `conjugation`, category=pc_1, tenses=passé composé, questions=6
  - Radical ou terminaison ? `(ce2-conj-radical-terminaison)` — engine: `choice-engine`, type=word-class-choice, category=radical_terminaison_ce2, questions=8
  - Défi : présent, futur, imparfait `(ce2-bonus-conj-trois-temps)` — engine: `conjugation`, category=future_1, questions=12, bonus (seuil=2)

#### Lecture et vocabulaire `(ce2-lecture-vocabulaire-subtheme)`

- **Leçons** (6) :
  - Comprendre un texte court `(ce2-lesson-comprendre-texte-court)` — blocs: paragraph, example, bullets, tip, check, check
  - Comprendre le sens d'un mot `(ce2-lesson-vocabulaire-sens-mot)` — blocs: paragraph, example, bullets, tip, check, check
  - Ranger les mots par thème `(ce2-lesson-ranger-mots-theme)` — blocs: paragraph, example, bullets, tip, check, check
  - Le champ lexical `(ce2-lesson-champ-lexical)` — blocs: paragraph, example, bullets, tip, check, check
  - L'ordre alphabétique et le dictionnaire `(ce2-lesson-ordre-alphabetique-dictionnaire)` — blocs: paragraph, example, bullets, tip, check, check
  - Les familles de mots `(ce2-lesson-familles-mots)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (14) :
  - Trouver l'idée principale `(ce2-lecture-idee-principale)` — engine: `reading`, category=ce2_lecture_idee_principale, questions=5
  - Comprendre le sens d'un mot `(ce2-vocabulaire-sens-mot)` — engine: `reading`, category=ce2_vocabulaire_sens, questions=5
  - Le champ lexical `(ce2-vocabulaire-champ-lexical)` — engine: `reading`, category=ce2_vocabulaire_champ_lexical, questions=6
  - Associe les contraires `(ce2-vocab-appariement)` — engine: `matching`, category=matching_contraires_ce2, dataFile=data/french/matching.json, questions=2
  - Ordre alphabétique `(ce2-vocab-ordre-alpha)` — engine: `word-order`, category=alpha_order_ce2, dataFile=data/french_word_order.json, questions=5
  - Utiliser le dictionnaire `(ce2-vocab-dictionnaire-reperes)` — engine: `matching`, category=matching_dictionnaire_ce2, dataFile=data/french/matching.json, questions=2
  - Lire entre les lignes `(ce2-lecture-inferences)` — engine: `reading`, category=ce2_lecture_inferences, questions=6
  - Comprendre un texte court `(ce2-lecture-comprehension-courte)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/french_ce2_reading.json, category=ce2_lecture_comprehension_courte, questions=8
  - Sens d'un mot en contexte `(ce2-lecture-sens-contexte)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/french_ce2_reading.json, category=ce2_lecture_sens_contexte, questions=8
  - Vocabulaire par thèmes `(ce2-vocabulaire-themes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/french_ce2_reading.json, category=ce2_vocabulaire_themes, questions=8
  - Repérer les informations `(ce2-lecture-reperage-infos)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/french_ce2_reading.json, category=ce2_lecture_reperage_infos, questions=8
  - Les synonymes `(ce2-vocabulaire-synonymes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/french_ce2_reading.json, category=ce2_vocabulaire_synonymes, questions=8
  - Familles de mots `(ce2-vocabulaire-familles-mots)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/french_ce2_reading.json, category=ce2_vocabulaire_familles_mots, questions=8
  - Défi : super lecteur `(ce2-bonus-lecture-idee-principale)` — engine: `reading`, category=ce2_lecture_idee_principale, questions=8, bonus (seuil=2)

#### Dictée audio `(ce2-dictee-audio-subtheme)`

- **Leçons** (2) :
  - Bien écouter pour bien écrire `(ce2-lesson-ecoute-attentive)` — blocs: paragraph, example, bullets, tip, check, check
  - Se relire comme un détective `(ce2-lesson-relire-dictee)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Les animaux `(ce2-audio-animaux)` — engine: `audio-spelling`, category=animals_ce2, speechRate=0.8, questions=6
  - L'école `(ce2-audio-ecole)` — engine: `audio-spelling`, category=school_ce2, speechRate=0.8, questions=6
  - La maison `(ce2-audio-maison)` — engine: `audio-spelling`, category=house_ce2, speechRate=0.8, questions=6

### Anglais (ce2-anglais)

#### Tous les jours en anglais `(ce2-anglais-quotidien-subtheme)`

- **Leçons** (2) :
  - At the restaurant `(ce2-lesson-anglais-menu)` — blocs: paragraph, listen, example, tip, check, check
  - My clothes `(ce2-lesson-anglais-vetements)` — blocs: paragraph, listen, example, tip, check, check
- **Exercices** (2) :
  - Au restaurant `(ce2-anglais-menu)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_ce2.json, category=ce2-anglais-menu, questions=6
  - Les vêtements `(ce2-anglais-vetements)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_ce2.json, category=ce2-anglais-vetements, questions=6

#### Le calendrier et les nombres `(ce2-anglais-temps-subtheme)`

- **Leçons** (2) :
  - Les mois et les saisons `(ce2-lesson-anglais-mois)` — blocs: paragraph, listen, example, tip, check, check
  - Compter jusqu'à 100 `(ce2-lesson-anglais-nombres)` — blocs: paragraph, listen, example, tip, check, check
- **Exercices** (2) :
  - Les mois de l'année `(ce2-anglais-mois)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_ce2.json, category=ce2-anglais-mois, questions=6
  - Compter jusqu'à 100 `(ce2-anglais-nombres)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_ce2.json, category=ce2-anglais-nombres, questions=6

#### Chez moi `(ce2-anglais-maison-subtheme)`

- **Leçons** (2) :
  - Where is the cat? `(ce2-lesson-anglais-ou)` — blocs: paragraph, listen, example, tip, check, check
  - All about me `(ce2-lesson-anglais-se-presenter)` — blocs: paragraph, listen, example, tip, check, check
- **Exercices** (4) :
  - Où est le chat ? `(ce2-anglais-ou)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_ce2.json, category=ce2-anglais-ou, questions=6
  - Lire une carte postale `(ce2-anglais-lire-carte)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_ce2.json, category=ce2-anglais-lire-carte, questions=5
  - Jeu de mémoire anglais `(ce2-anglais-memoire)` — engine: `board-interactive`, type=memory-match, dataFile=data/english_ce2.json, category=ce2-anglais-memoire, questions=3
  - Phrases mélangées `(ce2-anglais-ordre-mots)` — engine: `word-order`, dataFile=data/english_ce2.json, category=ce2-anglais-ordre-mots, questions=4

### Questionner le temps (ce2-histoire-subject)

#### Repères `(ce2-histoire-reperes-subtheme)`

- **Leçons** (3) :
  - Situer les événements dans le temps `(ce2-lesson-situer-temps)` — blocs: paragraph, example, bullets, tip, check, check
  - Jours, années, siècles `(ce2-lesson-siecle-frise)` — blocs: paragraph, example, bullets, tip, check, check
  - Avant et après notre ère `(ce2-lesson-notre-ere)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Repères `(ce2-histoire-reperes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce2.json, category=ce2-reperes, questions=8
  - Situer dans le temps `(ce2-histoire-situer-temps)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/history_ce2.json, category=ce2-situer-temps
  - Avant ou après notre ère ? `(ce2-histoire-notre-ere)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce2.json, category=ce2-notre-ere, questions=6
  - La frise chronologique `(ce2-histoire-frise-chrono)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce2.json, category=ce2-frise-vie-famille, questions=6
  - Défi : repères dans le temps `(ce2-bonus-histoire-reperes-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce2.json, category=ce2-reperes-defi, questions=10, bonus (seuil=2)

#### Autrefois `(ce2-histoire-vie-subtheme)`

- **Leçons** (2) :
  - Comparer autrefois et aujourd'hui `(ce2-lesson-comparer-autrefois)` — blocs: paragraph, example, bullets, tip, check, check
  - Les objets du passé `(ce2-lesson-objets-passe)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Autrefois `(ce2-histoire-vie)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce2.json, category=ce2-vie-autrefois, questions=8
  - Comparer la vie d'autrefois `(ce2-histoire-comparer-autrefois)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/history_ce2.json, category=ce2-comparer-autrefois
  - Défi : vie autrefois et personnages `(ce2-bonus-histoire-vie-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce2.json, category=ce2-vie-autrefois-defi, questions=10, bonus (seuil=2)

#### Monuments et personnages `(ce2-histoire-monuments-subtheme)`

- **Leçons** (3) :
  - Les traces du passé `(ce2-lesson-traces-passe)` — blocs: paragraph, example, bullets, tip, check, check
  - Les monuments, témoins du passé `(ce2-lesson-monuments-indices)` — blocs: paragraph, example, bullets, tip, check, check
  - Des personnages célèbres `(ce2-lesson-personnages-celebres)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Monuments et personnages `(ce2-histoire-monuments)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce2.json, category=ce2-personnages-monuments, questions=6
  - Personnages célèbres `(ce2-histoire-personnages-celebres)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce2.json, category=ce2-personnages-celebres, questions=6
  - Traces et souvenirs du passé `(ce2-histoire-souvenirs-monuments)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce2.json, category=ce2-souvenirs-monuments, questions=6
  - Repères et personnages `(ce2-histoire-appariement)` — engine: `matching`, category=matching_histoire_ce2, dataFile=data/history_matching.json, questions=2
  - Défi : grands personnages `(ce2-bonus-histoire-personnages)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce2.json, category=ce2-personnages-celebres, questions=10, bonus (seuil=2)

#### L'école d'autrefois `(ce2-histoire-ecole-subtheme)`

- **Leçons** (2) :
  - L'école d'autrefois `(ce2-lesson-ecole-autrefois)` — blocs: paragraph, example, bullets, tip, check, check
  - L'école pour tous `(ce2-lesson-jules-ferry)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - L'école d'autrefois `(ce2-histoire-ecole-autrefois)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce2.json, category=ce2-ecole-autrefois, questions=6
  - Écrire et apprendre autrefois `(ce2-histoire-apprendre-autrefois)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/history_ce2.json, category=ce2-ecole-autrefois
  - Défi : l'école autrefois `(ce2-bonus-histoire-ecole)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce2.json, category=ce2-ecole-autrefois, questions=10, bonus (seuil=2)

#### Grandes périodes et récits fondateurs `(ce2-histoire-grandes-periodes-subtheme)`

- **Leçons** (2) :
  - Avant nous : Préhistoire et Antiquité `(ce2-lesson-grandes-periodes)` — blocs: paragraph, example, bullets, tip, check, check
  - Les récits fondateurs `(ce2-lesson-recits-fondateurs)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Les grandes périodes `(ce2-histoire-grandes-periodes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce2.json, category=ce2-grandes-periodes, questions=8
  - Récits fondateurs `(ce2-histoire-recits-fondateurs)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce2.json, category=ce2-recits-fondateurs, questions=6
  - Défi : Préhistoire, Antiquité, légendes `(ce2-bonus-histoire-grandes-periodes-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_ce2.json, category=ce2-grandes-periodes, questions=10, bonus (seuil=2)

### Questionner l'espace (ce2-geographie-subject)

#### Espaces `(ce2-geo-espaces-subtheme)`

- **Leçons** (3) :
  - Habiter des espaces différents `(ce2-lesson-habiter-espaces-differents)` — blocs: paragraph, example, bullets, tip, check, check
  - La commune et ses services `(ce2-lesson-commune-services)` — blocs: paragraph, example, bullets, tip, check, check
  - Ville et campagne `(ce2-lesson-ville-campagne)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Espaces `(ce2-geo-espaces)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce2.json, category=ce2-espaces, questions=8
  - Habiter et activités `(ce2-geo-habiter)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce2.json, category=ce2-habiter-activites, questions=6
  - Services de la commune `(ce2-geo-services-commune)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce2.json, category=ce2-services-commune, questions=6
  - Cartes du quartier `(ce2-geo-cartes-quartier)` — engine: `choice-engine`, type=factual-qcm, questions=6, dataFile=data/geography_ce2.json, category=ce2-cartes-quartier
  - Espaces et activités `(ce2-geo-appariement)` — engine: `matching`, category=matching_geo_ce2, dataFile=data/geography_matching.json, questions=2
  - Défi : ville, campagne et services `(ce2-bonus-geo-espaces)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce2.json, category=ce2-espaces, questions=12, bonus (seuil=2)

#### La France `(ce2-geo-france-subtheme)`

- **Leçons** (5) :
  - Lire une carte de France `(ce2-lesson-lire-carte-france)` — blocs: paragraph, example, bullets, tip, check, check
  - La France en relief `(ce2-lesson-france-releifs-fleuves)` — blocs: paragraph, example, bullets, tip, check, check
  - Les reliefs d'un paysage `(ce2-lesson-reliefs-simples)` — blocs: paragraph, example, bullets, tip, check, check
  - Les régions de la France `(ce2-lesson-regions-france)` — blocs: paragraph, example, bullets, tip, check, check
  - Les grandes villes de France `(ce2-lesson-grandes-villes)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - La France `(ce2-geo-france)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce2.json, category=ce2-france, questions=8
  - Reliefs simples `(ce2-geo-reliefs)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce2.json, category=ce2-reliefs-simples, questions=6
  - Les grandes villes `(ce2-geo-grandes-villes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce2.json, category=ce2-grandes-villes, questions=8
  - Fleuves, mers et pays voisins `(ce2-geo-fleuves-mers-voisins)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce2.json, category=ce2-fleuves-mers-voisins, questions=8
  - Carte des régions de France `(ce2-geo-carte-regions)` — engine: `board-interactive`, type=map-locate, dataFile=data/board_map_locate_ce2.json, mapFile=data/maps/france-regions.svg, mapId=france-regions, category=ce2_map_regions_france, questions=8

#### Se repérer `(ce2-geo-reperage-subtheme)`

- **Leçons** (2) :
  - Lire une carte simple `(ce2-lesson-lire-carte-simple)` — blocs: paragraph, example, bullets, tip, check, check
  - Le plan du quartier `(ce2-lesson-plan-quartier)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Se repérer `(ce2-geo-reperage)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce2.json, category=ce2-se-reperer, questions=6
  - Orientation `(ce2-geo-plan-reperes)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/geography_ce2.json, category=ce2-orientation
  - Cartes et symboles `(ce2-geo-cartes-symboles)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/geography_ce2.json, category=ce2-cartes-symboles
  - Se repérer et lire une carte `(ce2-geo-reperage-appariement)` — engine: `matching`, category=matching_geo_ce2_reperage, dataFile=data/geography_matching.json, questions=2
  - Défi : super cartographe `(ce2-bonus-geo-reperage)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce2.json, category=ce2-reperage-defi, questions=10, bonus (seuil=2)

#### Transports `(ce2-geo-transports-subtheme)`

- **Leçons** (2) :
  - Se déplacer selon les lieux `(ce2-lesson-choisir-transport)` — blocs: paragraph, example, bullets, tip, check, check
  - Comparer les transports `(ce2-lesson-transports-comparer)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Transports `(ce2-geo-transports)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce2.json, category=ce2-transports, questions=6
  - Voyager et se déplacer `(ce2-geo-voyager-deplacer)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/geography_ce2.json, category=ce2-se-deplacer
  - Défi : trajets et transports `(ce2-bonus-geo-transports-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_ce2.json, category=ce2-transports-defi, questions=10, bonus (seuil=2)

### Questionner le vivant et la matière (ce2-sciences-subject)

#### Le vivant `(ce2-sciences-vivant-subtheme)`

- **Leçons** (9) :
  - Les besoins des êtres vivants `(ce2-lesson-besoins-vivant)` — blocs: paragraph, example, bullets, tip, check, check
  - Les cinq sens `(ce2-lesson-cinq-sens)` — blocs: paragraph, example, bullets, tip, check, check
  - Os et muscles : bouger `(ce2-lesson-corps-bouger)` — blocs: paragraph, example, bullets, tip, check, check
  - Respirer `(ce2-lesson-corps-respirer)` — blocs: paragraph, example, bullets, tip, check, check
  - Digérer `(ce2-lesson-corps-digerer)` — blocs: paragraph, example, bullets, tip, check, check
  - Prendre soin de sa santé `(ce2-lesson-corps-hygiene)` — blocs: paragraph, example, bullets, tip, check, check
  - Qui mange qui ? `(ce2-lesson-chaines-alimentaires)` — blocs: paragraph, example, bullets, tip, check, check
  - Animaux ou végétaux ? `(ce2-lesson-classer-vivant)` — blocs: paragraph, example, bullets, tip, check, check
  - Comment naissent les animaux `(ce2-lesson-naissance-animaux)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (8) :
  - Le vivant `(ce2-sciences-vivant)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-vivant, questions=8
  - Grandir et se nourrir `(ce2-sciences-grandir-nourrir)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/science_ce2.json, category=ce2-vivant-besoins
  - Chaînes alimentaires simples `(ce2-sciences-chaines-alimentaires)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-chaines-alimentaires-simples, questions=6
  - Œuf ou ventre de la mère ? `(ce2-sciences-naissance-animaux)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-reproduction-animaux, questions=7
  - Défi : chaînes alimentaires `(ce2-bonus-sciences-chaines-alimentaires-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-chaines-alimentaires-simples, questions=9, bonus (seuil=2)
  - Les articulations du corps `(ce2-sciences-tap-corps)` — engine: `board-interactive`, type=tap-features, dataFile=data/board_tap_features_science.json, category=ce2_tap_corps_humain, questions=4
  - Le corps qui bouge, respire, digère `(ce2-sciences-corps-fonctions)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-corps-fonctions, questions=8
  - Animaux ou végétaux ? `(ce2-sciences-classification-vivant)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-classification-vivant, questions=8

#### Matière `(ce2-sciences-matiere-subtheme)`

- **Leçons** (3) :
  - L'eau et ses états `(ce2-lesson-etats-eau)` — blocs: paragraph, example, bullets, tip, check, check
  - Solide, liquide, gaz `(ce2-lesson-solides-liquides-gaz)` — blocs: paragraph, example, bullets, tip, check, check
  - Les matériaux `(ce2-lesson-materiaux-usages)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Matière `(ce2-sciences-matiere)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-matiere, questions=8
  - Objets du quotidien `(ce2-sciences-objets-techniques)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-objets-quotidien, questions=6
  - Eau et transformations `(ce2-sciences-eau-transformations)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-eau-transformations, questions=6
  - Matériaux et propriétés `(ce2-sciences-appariement)` — engine: `matching`, category=matching_sciences_ce2, dataFile=data/science_matching.json, questions=2
  - Défi : eau et matière `(ce2-bonus-sciences-matiere)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-eau-transformations, questions=10, bonus (seuil=2)

#### Observer `(ce2-sciences-observer-subtheme)`

- **Leçons** (3) :
  - Observer puis classer `(ce2-lesson-observer-classer)` — blocs: paragraph, example, bullets, tip, check, check
  - Mener une expérience `(ce2-lesson-demarche-experience)` — blocs: paragraph, example, bullets, tip, check, check
  - Les objets techniques `(ce2-lesson-objets-techniques)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Observer `(ce2-sciences-observer)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-observer-experimenter, questions=6
  - Expériences simples `(ce2-sciences-experiences)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-experiences-simples, questions=6
  - Objets techniques simples `(ce2-sciences-objets-techniques-simples)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/science_ce2.json, category=ce2-objets-techniques-simples
  - Matériaux et usages `(ce2-sciences-materiaux-usages)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-materiaux-usages, questions=6
  - Objets techniques et mesures `(ce2-sciences-observer-appariement)` — engine: `matching`, category=matching_sciences_ce2, dataFile=data/science_matching.json, questions=2
  - Défi : super observateur `(ce2-bonus-sciences-observer)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-experiences-simples, questions=10, bonus (seuil=2)

#### Saisons et météo `(ce2-sciences-saisons-subtheme)`

- **Leçons** (2) :
  - Le cycle des saisons `(ce2-lesson-cycle-saisons)` — blocs: paragraph, example, bullets, tip, check, check
  - Les instruments de la météo `(ce2-lesson-instruments-meteo)` — blocs: paragraph, example, mini-table, tip, check, check
- **Exercices** (4) :
  - Le cycle des saisons `(ce2-sciences-cycle-saisons)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-saisons-cycle, questions=8
  - Mesurer la météo `(ce2-sciences-mesurer-meteo)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-meteo-mesures, questions=6
  - Climat et environnement `(ce2-sciences-climat-environnement)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-saisons-vivants, questions=6
  - Défi : saisons et météo `(ce2-bonus-sciences-saisons)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-saisons-meteo, questions=10, bonus (seuil=2)

#### Les milieux de vie `(ce2-sciences-milieux-subtheme)`

- **Leçons** (2) :
  - Qu'est-ce qu'un milieu de vie ? `(ce2-lesson-ecosysteme-simple)` — blocs: paragraph, example, bullets, tip, check, check
  - La biodiversité d'un milieu `(ce2-lesson-biodiversite-milieux)` — blocs: paragraph, example, mini-table, tip, check, check
- **Exercices** (4) :
  - Les écosystèmes simples `(ce2-sciences-ecosystemes-simples)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-milieux-ecosystemes, questions=8
  - La biodiversité autour de nous `(ce2-sciences-biodiversite)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-milieux-biodiversite, questions=6
  - Protéger les milieux `(ce2-sciences-proteger-milieux)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-milieux-protection, questions=6
  - Défi : les milieux de vie `(ce2-bonus-sciences-milieux)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_ce2.json, category=ce2-milieux-vie, questions=10, bonus (seuil=2)

### EMC (ce2-emc-subject)

#### Règles `(ce2-emc-regles-subtheme)`

- **Leçons** (3) :
  - Respecter les règles `(ce2-lesson-regles)` — blocs: paragraph, example, bullets, tip, check, check
  - Les droits et les devoirs `(ce2-lesson-droits-devoirs)` — blocs: paragraph, example, bullets, tip, check, check
  - Parler et écouter avec respect `(ce2-lesson-dialogue-respectueux)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Règles `(ce2-emc-regles)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-regles, questions=8
  - Lieux et objets communs `(ce2-emc-lieux-communs)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-lieux-objets-communs, questions=6
  - Défi : règles communes `(ce2-bonus-emc-regles-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-lieux-objets-communs, questions=9, bonus (seuil=2)
  - Droits et devoirs `(ce2-emc-appariement)` — engine: `matching`, category=matching_emc_ce2, dataFile=data/emc_matching.json, questions=3

#### Citoyen `(ce2-emc-citoyen-subtheme)`

- **Leçons** (2) :
  - Être citoyen `(ce2-lesson-citoyen)` — blocs: paragraph, example, bullets, tip, check, check
  - Le vote et les élections `(ce2-lesson-vote-elections)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Citoyen `(ce2-emc-citoyen)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-citoyen, questions=8
  - Coopérer `(ce2-emc-cooperation)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-cooperation, questions=6
  - Décider ensemble `(ce2-emc-decisions-collectives)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/emc_ce2.json, category=ce2-decisions-collectives
  - Parole et écoute `(ce2-emc-parole-ecoute)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-parole-ecoute, questions=6
  - Défi : super citoyen `(ce2-bonus-emc-citoyen)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-citoyen, questions=10, bonus (seuil=2)

#### Entraide `(ce2-emc-entraide-subtheme)`

- **Leçons** (2) :
  - Aider un camarade `(ce2-lesson-entraide)` — blocs: paragraph, example, bullets, tip, check, check
  - La solidarité au quotidien `(ce2-lesson-solidarite-quotidien)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Entraide `(ce2-emc-entraide)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-entraide, questions=6
  - Entraide : la série longue `(ce2-emc-aider-cooperer)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/emc_ce2.json, category=ce2-entraide
  - Défi : entraide et coopération `(ce2-bonus-emc-entraide-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-entraide, questions=8, bonus (seuil=2)

#### Responsabilité `(ce2-emc-responsabilite-subtheme)`

- **Leçons** (2) :
  - Être responsable `(ce2-lesson-responsable)` — blocs: paragraph, example, bullets, tip, check, check
  - Responsable à l'école et à la maison `(ce2-lesson-responsable-partout)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Responsabilité `(ce2-emc-responsabilite)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-responsabilite, questions=6
  - Responsabilité : la série longue `(ce2-emc-etre-responsable)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/emc_ce2.json, category=ce2-responsabilite
  - Défi : responsabilité et engagement `(ce2-bonus-emc-responsabilite-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-responsabilite, questions=8, bonus (seuil=2)

#### Esprit critique et symboles `(ce2-emc-esprit-critique-subtheme)`

- **Leçons** (2) :
  - Vérifier une information `(ce2-lesson-esprit-critique)` — blocs: paragraph, example, bullets, tip, check, check
  - Les symboles de la République `(ce2-lesson-symboles-republique)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Info fiable ou pas ? `(ce2-emc-esprit-critique)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-esprit-critique, questions=6
  - Défi : esprit critique `(ce2-bonus-emc-esprit-critique-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-esprit-critique, questions=9, bonus (seuil=2)
  - Les symboles de la République `(ce2-emc-symboles-republique)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-symboles-republique, questions=7
  - Symboles et valeurs de la République `(ce2-emc-appariement-2)` — engine: `matching`, category=matching_emc_ce2_symboles, dataFile=data/emc_matching.json, questions=2

#### La République et son fonctionnement `(ce2-emc-republique-subtheme)`

- **Leçons** (4) :
  - La République `(ce2-lesson-republique)` — blocs: paragraph, example, bullets, tip, check, check
  - Le président de la République `(ce2-lesson-president-republique)` — blocs: paragraph, paragraph, bullets, tip, check, check
  - Le maire et la commune `(ce2-lesson-maire-commune)` — blocs: paragraph, paragraph, bullets, example, tip, check, check
  - L'intérêt général `(ce2-lesson-interet-general)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Qu'est-ce qu'une République ? `(ce2-emc-republique)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-republique, questions=6
  - Le président est élu `(ce2-emc-president-election)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-president-election, questions=7
  - Le maire et sa commune `(ce2-emc-maire-commune)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-maire-commune, questions=7
  - L'intérêt général `(ce2-emc-interet-general)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_ce2.json, category=ce2-interet-general, questions=6

---

## CM1

### Mathématiques (cm1-maths-subject)

#### Grands nombres et numération `(cm1-nombres-grands)`

- **Leçons** (5) :
  - La position d'un chiffre dans un grand nombre `(cm1-lesson-position-valeur-grands-nombres)` — blocs: paragraph, example, mini-table, tip, check, check
  - La classe des millions `(cm1-lesson-classe-millions)` — blocs: paragraph, example, mini-table, tip, check, check
  - Multiplier et diviser par 10, 100, 1000 `(cm1-lesson-multiplier-diviser-10-100-1000)` — blocs: paragraph, example, tip, check, check
  - Lire les chiffres romains `(cm1-lesson-lire-romains)` — blocs: paragraph, example, mini-table, tip, check, check
  - Comparer et ranger les grands nombres `(cm1-lesson-comparer-grands-nombres)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (15) :
  - Grands nombres (1) `(cm1-m-big-2)` — engine: `math-input`, type=dictée-nombres, max=100000, questions=5
  - Grands nombres (2) `(cm1-m-big-3)` — engine: `math-input`, type=dictée-nombres, max=999999, questions=5, min=100000
  - Grands nombres (3) `(cm1-m-big)` — engine: `math-input`, type=dictée-nombres, max=1000000, questions=5, min=500000
  - Comparer et encadrer `(cm1-m-comparer-grands-nombres)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_nombres_cm1.json, category=cm1-comparer-grands-nombres, questions=8
  - Le chiffre à sa place `(cm1-m-position-chiffre-million)` — engine: `math-input`, type=place-value, digitCount=6, ask=digit, questions=6
  - La valeur d'un chiffre `(cm1-m-valeur-chiffre-million)` — engine: `math-input`, type=place-value, digitCount=6, ask=value, questions=6
  - Grands nombres : le chiffre à sa place `(cm1-m-chiffre-classe-millions)` — engine: `math-input`, type=place-value, digitCount=7, ask=digit, questions=6
  - Grands nombres : la valeur d'un chiffre `(cm1-m-valeur-classe-millions)` — engine: `math-input`, type=place-value, digitCount=7, ask=value, questions=6
  - Multiplier par 10, 100, 1000 `(cm1-m-multiplier-10-100-1000)` — engine: `math-input`, type=calc-mental, operator=x, questions=10
  - Diviser par 10, 100, 1000 `(cm1-m-diviser-10-100-1000)` — engine: `math-input`, type=calc-mental, operator=/, questions=10
  - Diviser par 10 ou 100 : résultat décimal `(cm1-m-diviser-10-100-1000-decimaux)` — engine: `math-input`, type=calc-mental, operator=/, decimal=true, questions=8
  - Chiffres romains `(cm1-romains)` — engine: `conversion`, subtype=roman, max=20, questions=5
  - Chiffres romains (2) `(cm1-romains-50)` — engine: `conversion`, subtype=roman, max=50, questions=5
  - Chiffres romains (3) `(cm1-romains-100)` — engine: `conversion`, questions=5, max=100, subtype=roman, min=51
  - Nombres et divisions `(cm1-maths-nombres-appariement)` — engine: `matching`, category=matching_math_cm1_nombres, dataFile=data/math_matching.json, questions=2

#### Fractions et décimaux `(cm1-fractions-decimaux)`

- **Leçons** (7) :
  - Lire une fraction `(cm1-lesson-fractions)` — blocs: paragraph, example, bullets, tip, check, check
  - Additionner des fractions de même dénominateur `(cm1-lesson-fractions-addition)` — blocs: paragraph, example, bullets, tip, check, check
  - Soustraire des fractions de même dénominateur `(cm1-lesson-fractions-soustraction)` — blocs: paragraph, example, bullets, tip, check, check
  - Des fractions équivalentes `(cm1-lesson-fractions-equivalentes)` — blocs: paragraph, example, bullets, tip, check, check
  - Repérer les décimaux `(cm1-lesson-decimaux-reperes)` — blocs: paragraph, example, bullets, tip, check, check
  - Poser une addition ou une soustraction de décimaux `(cm1-lesson-decimaux-operations-posees)` — blocs: paragraph, example, bullets, tip, check, check
  - Comparer des fractions `(cm1-lesson-comparer-fractions)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (16) :
  - Fractions `(cm1-frac-1)` — engine: `math-input`, type=fraction-view, maxDenom=6, questions=10
  - Construis la fraction `(cm1-frac-build)` — engine: `board-interactive`, type=fraction-build, minDenom=2, maxDenom=8, questions=8
  - Lire des fractions `(cm1-frac-2)` — engine: `math-input`, type=fraction-view, maxDenom=8, questions=10
  - Fractions plus précises `(cm1-frac-3)` — engine: `math-input`, type=fraction-view, maxDenom=12, questions=10
  - Additionne des fractions `(cm1-frac-addition)` — engine: `math-input`, type=fraction-operation, operator=add, level=1, questions=8
  - Soustrais des fractions `(cm1-frac-soustraction)` — engine: `math-input`, type=fraction-operation, operator=sub, level=1, questions=8
  - Fractions sur la ligne graduée `(cm1-fractions-droite-graduee)` — engine: `board-interactive`, type=number-line-place, dataFile=data/board_number_line_cm1.json, category=cm1_fractions_droite_graduee, questions=8
  - Fractions équivalentes sur la ligne `(cm1-fractions-equivalentes-droite)` — engine: `board-interactive`, type=number-line-place, dataFile=data/board_number_line_cm1.json, category=cm1_fractions_equivalentes, questions=6
  - Comparer des fractions `(cm1-fractions-comparer)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_nombres_cm1.json, category=cm1-comparer-fractions, questions=8
  - Décimaux : Positions (1) `(cm1-dec-pos-1)` — engine: `math-input`, type=decimal-place, trap=false, questions=10
  - Décimaux : Positions (2) `(cm1-dec-pos-2)` — engine: `math-input`, type=decimal-place, trap=true, questions=10
  - Comparer des décimaux `(cm1-dec-compare)` — engine: `choice-engine`, type=compare-decimals, questions=10
  - Addition posée de décimaux `(cm1-m-addition-posee-decimaux-dixiemes)` — engine: `math-input`, type=operation-posed, operator=add, level=2, decimals=1, questions=6
  - Soustraction posée de décimaux `(cm1-m-soustraction-posee-decimaux-dixiemes)` — engine: `math-input`, type=operation-posed, operator=sub, level=2, decimals=1, questions=6
  - Addition posée de décimaux (centièmes) `(cm1-m-addition-posee-decimaux-centiemes)` — engine: `math-input`, type=operation-posed, operator=add, level=3, decimals=2, questions=6, mixed=true
  - Soustraction posée de décimaux (centièmes) `(cm1-m-soustraction-posee-decimaux-centiemes)` — engine: `math-input`, type=operation-posed, operator=sub, level=3, decimals=2, questions=6, mixed=true

#### Calcul posé et calcul mental `(cm1-calcul-pose-mental)`

- **Leçons** (4) :
  - Addition et soustraction posées `(cm1-lesson-addition-soustraction-posees)` — blocs: paragraph, example, example, bullets, tip, check, check
  - Multiplication posée par un nombre à 2 chiffres `(cm1-lesson-multiplication-posee-2-chiffres)` — blocs: paragraph, example, bullets, tip, check, check
  - La division euclidienne `(cm1-lesson-division-euclidienne)` — blocs: paragraph, example, bullets, tip, check, check
  - Trouver le nombre inconnu `(cm1-lesson-nombre-inconnu)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (12) :
  - La Moitié `(cm1-div-1)` — engine: `math-input`, type=half, questions=10, min=100, max=1250
  - Divisions Simples `(cm1-div-2)` — engine: `math-input`, type=division-simple, questions=10
  - Le Juste Nombre `(cm1-div-3)` — engine: `math-input`, type=division-reste, questions=10
  - Addition posée avec retenue `(cm1-m-addition-posee-retenue)` — engine: `math-input`, type=operation-posed, operator=add, level=4, questions=6, carry=true, showCarries=false
  - Soustraction posée avec emprunt `(cm1-m-soustraction-posee-emprunt)` — engine: `math-input`, type=operation-posed, operator=sub, level=4, questions=6, carry=true, showCarries=false
  - Division posée `(cm1-div-posed-1)` — engine: `math-input`, type=division-posed, level=1, questions=5
  - Division posée avec reste `(cm1-div-reste)` — engine: `math-input`, type=division-posed, level=1, ask=reste, questions=5
  - Multiplication posée par un nombre à 2 chiffres `(cm1-m-multiplication-posee-2-chiffres)` — engine: `math-input`, type=operation-posed, operator=mult, level=2, questions=6
  - Additions de tête `(cm1-additions-de-tete)` — engine: `math-input`, type=calc-mental, operator=+, questions=10
  - Soustractions de tête `(cm1-soustractions-de-tete)` — engine: `math-input`, type=calc-mental, operator=-, questions=10
  - Le nombre mystère `(cm1-nombre-inconnu)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_nombres_cm1.json, category=cm1_nombre_inconnu, questions=8
  - Défi : grands calculs `(cm1-bonus-grands-calculs)` — engine: `math-input`, type=division-posed, level=1, questions=6, bonus (seuil=2)

#### Problèmes et proportionnalité `(cm1-problemes-proportionnalite)`

- **Leçons** (7) :
  - Vérifier la réponse d'un problème `(cm1-lesson-problemes-calcul)` — blocs: paragraph, example, bullets, tip, check, check
  - Repérer les données utiles `(cm1-lesson-resoudre-probleme)` — blocs: paragraph, example, bullets, tip, check, check
  - La proportionnalité `(cm1-lesson-proportionnalite)` — blocs: paragraph, example, mini-table, bullets, tip, check, check
  - Lire une échelle `(cm1-lesson-echelle)` — blocs: paragraph, example, bullets, tip, check, check
  - Le pourcentage simple `(cm1-lesson-pourcentage)` — blocs: paragraph, example, bullets, tip, check, check
  - Résoudre un problème à étapes `(cm1-lesson-problemes-etapes)` — blocs: paragraph, example, bullets, tip, check, check
  - Certain, possible, impossible `(cm1-lesson-probabilites)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (9) :
  - Problèmes multiplications/divisions `(cm1-problemes-multi-division)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle3.json, category=cm1-problemes-multi-division, questions=8
  - Problèmes de mesures `(cm1-problemes-mesures)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle3.json, category=cm1-problemes-mesures, questions=8
  - Proportionnalité `(cm1-problemes-proportionnalite)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle3.json, category=cm1-problemes-proportionnalite, questions=8
  - Proportionnalité : la recette `(cm1-proportionnalite-1)` — engine: `math-input`, type=proportionnalite, maxCoef=5, maxBase=6, questions=6
  - Lire une échelle de plan `(cm1-echelle-1)` — engine: `math-input`, type=echelle, questions=6
  - Calculer un pourcentage simple `(cm1-pourcentage-1)` — engine: `math-input`, type=pourcentage, maxMultiple=8, questions=6
  - Problèmes à étapes `(cm1-problemes-etapes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle3.json, category=cm1-problemes-multi-etapes, questions=6
  - Le hasard et les chances `(cm1-probabilites-decouverte)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_nombres_cm1.json, category=cm1_probabilites_decouverte, questions=7
  - Défi : proportionnalité experte `(cm1-bonus-proportionnalite-expert)` — engine: `math-input`, type=proportionnalite, maxCoef=9, maxBase=9, questions=8, bonus (seuil=2)

#### Grandeurs et mesures `(cm1-grandeurs-mesures)`

- **Leçons** (2) :
  - Comprendre une conversion `(cm1-lesson-conversions-mesures)` — blocs: paragraph, example, bullets, tip, check, check
  - Convertir masses et contenances `(cm1-lesson-masses-contenances)` — blocs: paragraph, example, mini-table, bullets, tip, check, check
- **Exercices** (11) :
  - Convertir des longueurs `(cm1-longueurs)` — engine: `conversion`, subtype=metric, questions=10
  - Convertir les heures `(cm1-durees-appr)` — engine: `conversion`, subtype=time, modes=h_to_min, memo=true, questions=10
  - Heures et minutes `(cm1-durees-eval)` — engine: `conversion`, subtype=time, memo=false, questions=10
  - Minutes vers secondes `(cm1-time-sec)` — engine: `conversion`, subtype=time, modes=min_to_sec, memo=true, questions=10
  - Minutes et secondes `(cm1-heures-secondes)` — engine: `conversion`, subtype=time, memo=false, questions=10, randomMinutes=true
  - Convertir des durées `(cm1-time-hard)` — engine: `conversion`, subtype=time, modes=hmin_to_min, memo=true, randomMinutes=true, questions=10
  - Durées sans aide-mémoire `(cm1-time-hard-2)` — engine: `conversion`, subtype=time, memo=false, randomMinutes=true, questions=10
  - Convertir des masses `(cm1-conversions-masses)` — engine: `conversion`, subtype=metric, unitType=masse, questions=6
  - Convertir des contenances `(cm1-conversions-contenances)` — engine: `conversion`, subtype=metric, unitType=capacite, questions=6
  - Mesures et conversions `(cm1-maths-mesures-appariement)` — engine: `matching`, category=matching_math_cm1_mesures, dataFile=data/math_matching.json, questions=3
  - Défi : conversions express `(cm1-bonus-conversions-expert)` — engine: `conversion`, subtype=time, memo=false, randomMinutes=true, questions=12, bonus (seuil=2)

#### Géométrie `(cm1-geometrie-subtheme)`

- **Leçons** (17) :
  - Reconnaître les polygones `(cm1-lesson-polygones)` — blocs: paragraph, example, bullets, tip, check, check
  - Quadrilatères particuliers `(cm1-lesson-triangles-quadrilateres)` — blocs: paragraph, example, bullets, tip, check, check
  - Reconnaître une figure grâce à ses propriétés `(cm1-lesson-formes-geometriques)` — blocs: paragraph, example, bullets, tip, check, check
  - Segment, milieu et diagonale `(cm1-lesson-vocabulaire-geometrie)` — blocs: paragraph, example, bullets, tip, check, check
  - Droites parallèles et perpendiculaires `(cm1-lesson-paralleles-perpendiculaires)` — blocs: paragraph, example, bullets, tip, check, check
  - Triangles particuliers `(cm1-lesson-triangles-particuliers)` — blocs: paragraph, example, bullets, tip, check, check
  - L'angle droit `(cm1-lesson-angles-droits)` — blocs: paragraph, example, bullets, tip, check, check
  - Les familles d'angles `(cm1-lesson-familles-angles)` — blocs: paragraph, example, bullets, tip, check, check
  - Mesurer un angle en degrés `(cm1-lesson-mesurer-angles)` — blocs: paragraph, example, bullets, tip, check, check
  - Le compas et le cercle `(cm1-lesson-compas-report)` — blocs: paragraph, example, bullets, tip, check, check
  - Le périmètre `(cm1-lesson-perimetre)` — blocs: paragraph, example, bullets, tip, check, check
  - L'aire du rectangle `(cm1-lesson-aire-rectangle)` — blocs: paragraph, example, bullets, tip, check, check
  - Découvrir le volume `(cm1-lesson-volume-pave)` — blocs: paragraph, example, bullets, tip, check, check
  - Décrire un solide `(cm1-lesson-solides-patron)` — blocs: paragraph, example, mini-table, tip, check, check
  - La symétrie axiale `(cm1-lesson-symetrie-axiale)` — blocs: paragraph, example, bullets, tip, check, check
  - Se repérer sur un quadrillage `(cm1-lesson-reperage-quadrillage)` — blocs: paragraph, example, bullets, tip, check, check
  - Suivre un algorithme `(cm1-lesson-algorithme)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (20) :
  - Reconnaître les polygones `(cm1-geo-polygones)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm1.json, category=cm1-polygones, questions=8
  - Périmètre et angle droit `(cm1-geo-perimetre-angles)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm1.json, category=cm1-perimetre-angles, questions=8
  - Touche les angles droits `(cm1-geo-angle-droit-pratique)` — engine: `board-interactive`, type=tap-features, dataFile=data/board_tap_features_cm1.json, category=cm1_tap_angle_droit, questions=5
  - Aigu, droit ou obtus ? `(cm1-geo-angle-classify)` — engine: `board-interactive`, type=angle-classify, dataFile=data/board_angle_classify_cm1.json, category=cm1_angle_classify, questions=6
  - Mesure l'angle au rapporteur `(cm1-geo-angle-measure)` — engine: `board-interactive`, type=angle-measure, dataFile=data/board_angle_measure_cm1.json, category=cm1_angle_measure, questions=6
  - Le geste du compas `(cm1-geo-construction-compas)` — engine: `board-interactive`, type=construction-report, dataFile=data/board_construction_cm1.json, category=cm1_construction_report, questions=5
  - Programme le robot `(cm1-algorithme-robot)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_nombres_cm1.json, category=cm1_algorithme_robot, questions=7
  - Défi : le maître des angles `(cm1-bonus-geo-angles-expert)` — engine: `board-interactive`, type=angle-measure, dataFile=data/board_angle_measure_cm1.json, category=cm1_angle_measure_expert, questions=6, bonus (seuil=2)
  - Droites perpendiculaires `(cm1-geo-perpendiculaires-pratique)` — engine: `board-interactive`, type=tap-features, dataFile=data/board_geometry_cm1.json, category=cm1_perpendiculaires_tap, questions=3
  - Symétrie et repérage `(cm1-geo-symetrie-reperage)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm1.json, category=cm1-symetrie-reperage, questions=8
  - Place le point sur le quadrillage `(cm1-geo-reperage-pratique)` — engine: `board-interactive`, type=point-on-grid, dataFile=data/board_point_on_grid_cm1.json, category=cm1_point_on_grid, questions=7
  - Lis les coordonnées du point `(cm1-geo-reperage-lire)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm1.json, category=cm1-lire-coordonnees, questions=6
  - Complète la figure symétrique `(cm1-geo-symetrie-pratique)` — engine: `board-interactive`, type=symmetry-complete, dataFile=data/board_symmetry_complete_cm1.json, category=cm1_symmetry_complete, questions=5
  - Vocabulaire géométrique `(cm1-geo-vocabulaire)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm1.json, category=cm1-vocabulaire-geometrique, questions=8
  - Calculer une aire `(cm1-geo-aire-rectangle)` — engine: `math-input`, type=aire-rectangle, max=12, questions=6
  - Calculer un volume `(cm1-geo-volume-pave)` — engine: `math-input`, type=volume-pave, max=6, questions=5
  - Décrire un solide `(cm1-geo-solides-patron)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm1.json, category=cm1-solides-patron, questions=8
  - Figures, formules et outils `(cm1-maths-geo-appariement)` — engine: `matching`, category=matching_math_cm1, dataFile=data/math_matching.json, questions=3
  - Classer les formes géométriques `(cm1-geo-classement-formes)` — engine: `board-interactive`, type=shape-classify, dataFile=data/board_shape_classify_cm1.json, category=cm1_shape_classify, questions=6
  - Défi : aires et périmètres `(cm1-bonus-geo-figures-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm1.json, category=cm1-aires-formules, questions=8, bonus (seuil=2)

#### Lire un graphique `(cm1-graphiques-subtheme)`

- **Leçons** (2) :
  - Lire un diagramme en barres `(cm1-lesson-lire-graphique)` — blocs: paragraph, example, bullets, tip, check, check
  - Calculer une moyenne `(cm1-lesson-moyenne)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Lire un diagramme en barres `(cm1-graphique-lecture)` — engine: `math-input`, type=bar-chart-read, maxBars=4, maxValue=20, questions=6
  - Lire des données `(cm1-donnees-tableaux)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle3.json, category=cm1-donnees-tableaux, questions=6
  - Défi : graphiques en rafale `(cm1-bonus-graphique-expert)` — engine: `math-input`, type=bar-chart-read, maxBars=5, maxValue=25, questions=8, bonus (seuil=2)
  - Calculer une moyenne `(cm1-graphique-moyenne)` — engine: `math-input`, type=average-compute, length=4, maxValue=20, questions=6

### Français (cm1-francais-subject)

#### Homophones `(cm1-francais-homophones)`

- **Leçons** (5) :
  - Reconnaître un homophone `(cm1-lesson-homophones-strategie)` — blocs: paragraph, example, bullets, tip, check, check
  - A ou à ? `(cm1-lesson-homophones-a-a)` — blocs: paragraph, example, bullets, tip, check, check
  - Leur ou leurs ? `(cm1-lesson-homophones-leur-leurs)` — blocs: paragraph, example, bullets, tip, check, check
  - C'est ou s'est ? `(cm1-lesson-homophones-cest-sest)` — blocs: paragraph, example, bullets, tip, check, check
  - Ce, ces, son, ou : les tests de remplacement `(cm1-lesson-homophones-ce-ces-son-ou)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (9) :
  - Ce ou Se ? `(cm1-h-ce)` — engine: `choice-engine`, type=homophone-duel, category=ce_se, questions=10, level=cm1
  - Ces ou Ses ? `(cm1-h-ces)` — engine: `choice-engine`, type=homophone-duel, category=ces_ses, questions=10, level=cm1
  - A ou À ? `(cm1-h-aa)` — engine: `choice-engine`, type=homophone-duel, category=a_à, questions=10, level=cm1
  - Son ou Sont ? `(cm1-h-son)` — engine: `choice-engine`, type=homophone-duel, category=son_sont, questions=10, level=cm1
  - On ou Ont ? `(cm1-h-on)` — engine: `choice-engine`, type=homophone-duel, category=on_ont, questions=10, level=cm1
  - Ou ou Où ? `(cm1-h-ou)` — engine: `choice-engine`, type=homophone-duel, category=ou_où, questions=10, level=cm1
  - Leur ou Leurs ? `(cm1-h-leur)` — engine: `choice-engine`, type=homophone-duel, category=leur_leurs, questions=10, level=cm1
  - C'est ou S'est ? `(cm1-h-cest)` — engine: `choice-engine`, type=homophone-duel, category=c_est_s_est, questions=10, level=cm1
  - Défi : tous les homophones `(cm1-bonus-homophones-mix)` — engine: `choice-engine`, type=homophone-duel, category=mix_all, questions=16, level=cm1, bonus (seuil=2)

#### Conjugaison `(cm1-francais-conjugaison)`

- **Leçons** (10) :
  - L'imparfait des verbes en -ER `(cm1-lesson-imparfait-er)` — blocs: paragraph, example, bullets, tip, check, check
  - Choisir avoir ou être `(cm1-lesson-passe-compose-auxiliaires)` — blocs: paragraph, example, mini-table, tip, check, check
  - Le participe passé avec être `(cm1-lesson-accord-participe-etre)` — blocs: paragraph, example, bullets, tip, check, check
  - Le passé simple, le temps du récit `(cm1-lesson-passe-simple-recit)` — blocs: paragraph, example, bullets, tip, check, check
  - Le présent des verbes du 3e groupe `(cm1-lesson-present-3e-groupe)` — blocs: paragraph, example, mini-table, tip, check, check
  - Le futur simple `(cm1-lesson-futur-simple)` — blocs: paragraph, example, mini-table, tip, check, check
  - Les verbes en -ger, -cer, -ier, -yer `(cm1-lesson-verbes-particuliers)` — blocs: paragraph, bullets, example, tip, check, check
  - Les verbes en -ir : 2e ou 3e groupe ? `(cm1-lesson-verbes-en-ir)` — blocs: paragraph, bullets, example, tip, check, check
  - Être et avoir à l'imparfait `(cm1-lesson-imparfait-etre-avoir)` — blocs: paragraph, example, bullets, tip, check, check
  - Le participe passé des verbes du 3e groupe `(cm1-lesson-participes-3e-groupe)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (14) :
  - L'Imparfait `(cm1-c-imp)` — engine: `conjugation`, category=imparfait_particularites, tenses=imparfait, questions=10
  - Passé Composé (1) `(cm1-c-pc-avoir)` — engine: `conjugation`, category=pc_1, tenses=passé composé, questions=5
  - Passé Composé (2) `(cm1-c-pc-etre)` — engine: `conjugation`, category=pc_3_etre, tenses=passé composé, questions=5
  - Passé Composé (Mix) `(cm1-c-pc-mix)` — engine: `conjugation`, category=pc_1, tenses=passé composé, questions=10
  - Passé Composé (Expert) `(cm1-c-pc-3)` — engine: `conjugation`, category=pc_3_cm1, tenses=passé composé, questions=10
  - Verbes en -ir : 2e ou 3e groupe ? `(cm1-conj-ir)` — engine: `conjugation`, category=present_ir_mix, tenses=présent, questions=8
  - Présent : 3e groupe `(cm1-conj-present-3g)` — engine: `conjugation`, category=present_3_freq, tenses=présent, questions=10
  - Le futur simple `(cm1-c-futur)` — engine: `conjugation`, category=future_particularites, tenses=futur, questions=10
  - Futur : 2e groupe `(cm1-c-futur-2g)` — engine: `conjugation`, category=future_2, tenses=futur, questions=8
  - Futur : 3e groupe `(cm1-c-futur-3g)` — engine: `conjugation`, category=future_3_freq, tenses=futur, questions=10
  - Être et avoir à l'imparfait `(cm1-c-ea-imp)` — engine: `conjugation`, category=etre_avoir_imp, tenses=imparfait, questions=8
  - Passé Composé avec être `(cm1-c-pc-3-etre)` — engine: `conjugation`, category=pc_3_etre, tenses=passé composé, questions=8
  - Défi : passé composé expert `(cm1-bonus-conjugaison-passe-compose)` — engine: `conjugation`, category=pc_3_freq, tenses=passé composé, questions=10, bonus (seuil=2)
  - Reconnaître le passé simple `(cm1-conj-passe-simple-reco)` — engine: `choice-engine`, type=word-class-choice, category=passe_simple_recognition_cm1, questions=6

#### Articles et genre `(cm1-francais-articles)`

- **Leçons** (1) :
  - Choisir le bon article `(cm1-lesson-articles-genre)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (2) :
  - Un ou Une ? `(cm1-g-un-une)` — engine: `choice-engine`, type=gender-articles, category=gender_cm1_scolaire, questions=8
  - Le, La ou L' ? `(cm1-g-le-la)` — engine: `choice-engine`, type=gender-articles, category=gender_cm1_elision, questions=8

#### Grammaire `(cm1-francais-grammaire)`

- **Leçons** (8) :
  - Reconnaître la nature d'un mot `(cm1-lesson-nature-mots)` — blocs: paragraph, example, mini-table, tip, check, check
  - Sujet, verbe, complément `(cm1-lesson-sujet-verbe-complement)` — blocs: paragraph, example, bullets, tip, check, check
  - Les familles de mots `(cm1-lesson-familles-mots)` — blocs: paragraph, example, bullets, tip, check, check
  - Les connecteurs pour bien écrire `(cm1-lesson-connecteurs)` — blocs: paragraph, example, bullets, tip, check, check
  - Les déterminants `(cm1-lesson-determinants)` — blocs: paragraph, example, bullets, tip, check, check
  - L'accord sujet-verbe difficile `(cm1-lesson-accord-sujet-verbe)` — blocs: paragraph, example, bullets, tip, check, check
  - COD, COI et complément circonstanciel `(cm1-lesson-complements)` — blocs: paragraph, example, bullets, tip, check, check
  - Phrase simple, phrase complexe `(cm1-lesson-phrase-complexe)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (16) :
  - Le bon article `(cm1-g-article-qcm)` — engine: `choice-engine`, type=article-choice, category=article_choice_cm1, questions=8
  - Le bon déterminant `(cm1-g-pluriel-qcm)` — engine: `choice-engine`, type=plural-choice, category=plural_choice_cm1, questions=8
  - Nom, verbe ou adjectif `(cm1-g-nature-qcm)` — engine: `choice-engine`, type=word-class-choice, category=word_class_choice_cm1, questions=8
  - Sujet, verbe ou complément `(cm1-g-fonction-qcm)` — engine: `choice-engine`, type=word-class-choice, category=sentence_function_choice_cm1, questions=6
  - Déterminant dans la phrase `(cm1-g-cloze-det)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_cloze_cm1, questions=8
  - Écris le bon mot `(cm1-g-cloze-ecrit)` — engine: `cloze-fill-in`, category=grammar_cloze_cm1_ecrit, questions=6
  - Accorder dans la phrase `(cm1-g-cloze-accord)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_agreement_cm1, questions=6
  - Accorder le participe passé avec être `(cm1-g-pp-accord-etre)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_pp_accord_etre_cm1, questions=8
  - Ordre des mots `(cm1-francais-ordre-mots)` — engine: `word-order`, category=word_order_cm1, dataFile=data/french_word_order.json, questions=5
  - Structurer un récit ou une lettre `(cm1-francais-structure-recit)` — engine: `word-order`, category=story_order_cm1, dataFile=data/french_word_order.json, questions=4
  - Accorder le verbe `(cm1-g-accord-sujet-verbe)` — engine: `choice-engine`, type=grammar-cloze, category=accord_sujet_verbe_cm1, questions=8
  - COD, COI ou circonstanciel ? `(cm1-g-complements)` — engine: `choice-engine`, type=word-class-choice, category=complements_cm1, questions=8
  - Simple ou complexe ? `(cm1-g-phrase-complexe)` — engine: `choice-engine`, type=word-class-choice, category=phrase_complexe_cm1, questions=8
  - Défi : accords sans filet `(cm1-bonus-grammaire-accords)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_agreement_cm1_defi, questions=8, bonus (seuil=2)
  - Les connecteurs `(cm1-redaction-connecteurs)` — engine: `choice-engine`, type=grammar-cloze, category=redaction_connecteurs_cm1, questions=8
  - La meilleure phrase `(cm1-redaction-meilleure-phrase)` — engine: `choice-engine`, type=word-class-choice, category=redaction_phrase_cm1, questions=6

#### Lecture et vocabulaire `(cm1-francais-lecture-vocabulaire-subtheme)`

- **Leçons** (12) :
  - Comprendre un paragraphe `(cm1-lesson-comprendre-paragraphe)` — blocs: paragraph, example, bullets, tip, check, check
  - La famille de mots `(cm1-lesson-vocabulaire-famille-mots)` — blocs: paragraph, example, bullets, tip, check, check
  - Comprendre un mot par le contexte `(cm1-lesson-vocabulaire-sens-contexte)` — blocs: paragraph, example, bullets, tip, check, check
  - Mots polysémiques et familles de mots `(cm1-lesson-polysemie-familles)` — blocs: paragraph, example, bullets, tip, check, check
  - Les synonymes `(cm1-lesson-vocabulaire-synonymes)` — blocs: paragraph, example, bullets, tip, check, check
  - Les antonymes `(cm1-lesson-vocabulaire-antonymes)` — blocs: paragraph, paragraph, example, tip, check, check
  - L'ordre des évènements dans un récit `(cm1-lesson-ordre-evenements)` — blocs: paragraph, paragraph, example, bullets, tip, check, check
  - Le champ lexical `(cm1-lesson-champ-lexical)` — blocs: paragraph, example, bullets, tip, check, check
  - Les expressions imagées `(cm1-lesson-expressions-imagees)` — blocs: paragraph, example, bullets, tip, check, check
  - Lire entre les lignes `(cm1-lesson-lire-entre-les-lignes)` — blocs: paragraph, example, bullets, tip, check, check
  - Fait ou opinion ? `(cm1-lesson-fait-opinion)` — blocs: paragraph, example, bullets, tip, check, check
  - Préfixes et suffixes `(cm1-lesson-prefixes-suffixes)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (17) :
  - Trouver l'idée principale `(cm1-lecture-idee-principale)` — engine: `reading`, category=cm1_lecture_idee_principale, questions=5
  - Comprendre un mot par le contexte `(cm1-vocabulaire-contexte)` — engine: `reading`, category=cm1_lecture_mot_contexte, questions=5
  - Un mot, plusieurs sens `(cm1-vocabulaire-polysemie)` — engine: `reading`, category=cm1_vocabulaire_polysemie, questions=6
  - Les familles de mots `(cm1-vocabulaire-familles-mots)` — engine: `reading`, category=cm1_vocabulaire_familles_mots, questions=6
  - Familles de mots `(cm1-vocab-appariement)` — engine: `matching`, category=matching_familles_mots_cm1, dataFile=data/french/matching.json, questions=2
  - Champ lexical et familles de mots `(cm1-vocab-appariement-champ-lexical)` — engine: `matching`, category=matching_vocabulaire_cm1, dataFile=data/french/matching.json, questions=2
  - Lire entre les lignes `(cm1-lecture-inferences)` — engine: `reading`, category=cm1_lecture_inferences, questions=6
  - Expressions imagées `(cm1-lecture-expression-imagee)` — engine: `reading`, category=cm1_lecture_expression_imagee, questions=6
  - Fait ou opinion ? `(cm1-lecture-fait-opinion)` — engine: `reading`, category=cm1_lecture_fait_opinion, questions=6
  - Lire entre les lignes `(cm1-lecture-recit-long)` — engine: `reading`, category=cm1_lecture_recit_long, questions=5
  - Comprendre un documentaire `(cm1-lecture-documentaire-long)` — engine: `reading`, category=cm1_lecture_documentaire_long, questions=5
  - Préfixes et suffixes `(cm1-vocab-prefixes-suffixes)` — engine: `choice-engine`, type=word-class-choice, category=prefixes_suffixes_cm1, questions=8
  - L'ordre du dictionnaire `(cm1-vocab-ordre-dictionnaire)` — engine: `word-order`, category=alpha_order_cm1, dataFile=data/french_word_order.json, questions=5
  - Défi : sens et contexte `(cm1-bonus-vocabulaire-polysemie)` — engine: `reading`, category=cm1_vocabulaire_polysemie, questions=10, bonus (seuil=2)
  - Trouver un synonyme `(cm1-vocabulaire-synonymes)` — engine: `reading`, category=cm1_lecture_synonymes, questions=6
  - Trouver un antonyme `(cm1-vocabulaire-antonymes)` — engine: `reading`, category=cm1_lecture_antonymes, questions=6
  - L'ordre des évènements `(cm1-lecture-ordre-evenements)` — engine: `reading`, category=cm1_lecture_ordre_evenements, questions=6

#### Dictée audio `(cm1-dictee-audio-subtheme)`

- **Leçons** (1) :
  - La dictée, un exercice de vigilance `(cm1-lesson-dictee-vigilance)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Animaux du monde `(cm1-audio-animaux-avances)` — engine: `audio-spelling`, category=animals_advanced, speechRate=0.85, questions=8
  - Transports `(cm1-audio-transports-avances)` — engine: `audio-spelling`, category=transport_advanced, speechRate=0.85, questions=8
  - Mots pièges `(cm1-audio-homophones)` — engine: `audio-spelling`, category=cm1_orthographe_homophones, speechRate=0.85, questions=8
  - Nature et sciences `(cm1-audio-nature-sciences)` — engine: `audio-spelling`, category=cm1_nature_sciences, speechRate=0.85, questions=8
  - Défi : dictée à vitesse réelle `(cm1-bonus-dictee-vitesse-reelle)` — engine: `audio-spelling`, category=cm1_orthographe_defi, speechRate=1, questions=10, bonus (seuil=2)

### Anglais (cm1-anglais)

#### Construire des phrases `(cm1-anglais-phrases-subtheme)`

- **Leçons** (3) :
  - I am, you are, he is `(cm1-lesson-anglais-be)` — blocs: paragraph, listen, example, tip, check, check
  - He's got blue eyes `(cm1-lesson-anglais-description)` — blocs: paragraph, listen, example, tip, check, check
  - I can swim `(cm1-lesson-anglais-can)` — blocs: paragraph, listen, example, tip, check, check
- **Exercices** (3) :
  - Am, is ou are ? `(cm1-anglais-be)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cm1.json, category=cm1-anglais-be, questions=6
  - Qui est-ce ? `(cm1-anglais-description)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cm1.json, category=cm1-anglais-description, questions=5
  - Can ou can't ? `(cm1-anglais-can)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cm1.json, category=cm1-anglais-can, questions=5

#### Poser des questions `(cm1-anglais-echanger-subtheme)`

- **Leçons** (2) :
  - Who, what, where, when? `(cm1-lesson-anglais-questions)` — blocs: paragraph, listen, example, tip, check, check
  - What time is it? `(cm1-lesson-anglais-heure)` — blocs: paragraph, listen, example, tip, check, check
- **Exercices** (3) :
  - La bonne question `(cm1-anglais-questions)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cm1.json, category=cm1-anglais-questions, questions=6
  - Quelle heure est-il ? `(cm1-anglais-heure)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cm1.json, category=cm1-anglais-heure, questions=5
  - Phrases mélangées `(cm1-anglais-ordre-mots)` — engine: `word-order`, dataFile=data/english_cm1.json, category=cm1-anglais-ordre-mots, questions=5

#### Lire, écrire, découvrir `(cm1-anglais-lire-ecrire-subtheme)`

- **Leçons** (1) :
  - Welcome to the UK `(cm1-lesson-anglais-royaume-uni)` — blocs: paragraph, listen, example, tip, check, check
- **Exercices** (3) :
  - Découvrir le Royaume-Uni `(cm1-anglais-royaume-uni)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cm1.json, category=cm1-anglais-royaume-uni, questions=6
  - Lire un petit message `(cm1-anglais-lire)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cm1.json, category=cm1-anglais-lire, questions=5
  - Dictée de mots anglais `(cm1-anglais-dictee)` — engine: `audio-spelling`, category=english_words_cm1, lang=en, speechRate=0.75, questions=6

### Histoire (cm1-histoire-subject)

#### Grandes périodes `(cm1-histoire-periodes)`

- **Leçons** (9) :
  - La Préhistoire `(cm1-lesson-prehistoire)` — blocs: paragraph, example, bullets, tip, check, check
  - Antiquité, Moyen Âge, Temps modernes `(cm1-lesson-periodes)` — blocs: paragraph, bullets, example, tip, check, check
  - La vie au Moyen Âge `(cm1-lesson-vie-moyen-age)` — blocs: paragraph, example, bullets, tip, check, check
  - La Gaule romaine `(cm1-lesson-gaule-romaine)` — blocs: paragraph, example, bullets, tip, check, check
  - La société féodale `(cm1-lesson-vivre-moyen-age)` — blocs: paragraph, example, bullets, tip, check, check
  - 1789 : la fin de la monarchie absolue `(cm1-lesson-annee-1789)` — blocs: paragraph, example, bullets, tip, check, check
  - La monarchie absolue en France `(cm1-lesson-monarchie-absolue)` — blocs: paragraph, example, bullets, tip, check, check
  - La Renaissance `(cm1-lesson-renaissance)` — blocs: paragraph, example, bullets, tip, check, check
  - Les grandes explorations `(cm1-lesson-explorations)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (11) :
  - Préhistoire `(cm1-histoire-prehistoire)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm1.json, category=cm1-prehistoire, questions=8
  - Antiquité `(cm1-histoire-antiquite)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm1.json, category=cm1-antiquite, questions=8
  - Moyen Âge `(cm1-histoire-moyen-age)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm1.json, category=cm1-moyen-age, questions=8
  - Temps modernes `(cm1-histoire-temps-modernes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm1.json, category=cm1-temps-modernes, questions=6
  - L'année 1789 `(cm1-histoire-annee-1789)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm1.json, category=cm1-annee-1789, questions=8
  - La monarchie absolue `(cm1-histoire-monarchie-absolue)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm1.json, category=cm1-monarchie-absolue, questions=8
  - Les grandes explorations `(cm1-histoire-explorations)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm1.json, category=cm1-explorations, questions=8
  - Renaissance et inventions `(cm1-histoire-renaissance-inventions)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm1.json, category=cm1-renaissance-inventions, questions=6
  - Humanisme et imprimerie `(cm1-histoire-humanisme-imprimerie)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm1.json, category=cm1-humanisme-imprimerie, questions=6
  - Périodes et civilisations `(cm1-histoire-appariement)` — engine: `matching`, category=matching_histoire_cm1, dataFile=data/history_matching.json, questions=2
  - Défi : le Moyen Âge `(cm1-bonus-histoire-toutes-periodes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm1.json, category=cm1-moyen-age-defi, questions=8, bonus (seuil=2)

#### Frises historiques `(cm1-histoire-frises)`

- **Leçons** (1) :
  - Lire une frise historique `(cm1-lesson-frise)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (11) :
  - Frise historique `(cm1-histoire-frise-ordre)` — engine: `timeline`, mode=order, grade=cm1, dataFile=data/history_chrono.json, timelineId=cm1-reperes-celebres, questions=5
  - Placer sur la frise `(cm1-histoire-frise-place)` — engine: `timeline`, mode=place, grade=cm1, dataFile=data/history_chrono.json, timelineId=cm1-place-moyen-age, questions=5
  - Placer sur la frise - Niv 1 `(cm1-histoire-frise-place-n1)` — engine: `timeline`, mode=place, grade=cm1, dataFile=data/history_chrono.json, timelineId=cm1-place-moyen-age, difficulty=1, questions=5
  - Placer sur la frise - Niv 2 `(cm1-histoire-frise-place-n2)` — engine: `timeline`, mode=place, grade=cm1, dataFile=data/history_chrono.json, timelineId=cm1-place-moyen-age, difficulty=2, questions=5
  - Placer sur la frise - Niv 3 `(cm1-histoire-frise-place-n3)` — engine: `timeline`, mode=place, grade=cm1, dataFile=data/history_chrono.json, timelineId=cm1-place-moyen-age, difficulty=3, questions=5
  - Frise : Préhistoire `(cm1-histoire-frise-prehistoire-ordre)` — engine: `timeline`, mode=order, grade=cm1, dataFile=data/history_chrono.json, timelineId=cm1-ordre-prehistoire-1, questions=5
  - Frise : Antiquité `(cm1-histoire-frise-antiquite-ordre)` — engine: `timeline`, mode=order, grade=cm1, dataFile=data/history_chrono.json, timelineId=cm1-antiquite-ordre-1, questions=5
  - Frise : Temps modernes `(cm1-histoire-frise-modernes-ordre)` — engine: `timeline`, mode=order, grade=cm1, dataFile=data/history_chrono.json, timelineId=cm1-ordre-modernes-2, questions=5
  - Placer : Antiquité `(cm1-histoire-frise-antiquite-place)` — engine: `timeline`, mode=place, grade=cm1, dataFile=data/history_chrono.json, timelineId=cm1-place-antiquite, questions=5
  - Placer : Temps modernes `(cm1-histoire-frise-modernes-place)` — engine: `timeline`, mode=place, grade=cm1, dataFile=data/history_chrono.json, timelineId=cm1-place-modernes, questions=5
  - Défi : frise du Moyen Âge `(cm1-bonus-frise-moyen-age-expert)` — engine: `timeline`, mode=place, grade=cm1, dataFile=data/history_chrono.json, timelineId=cm1-place-moyen-age, questions=8, bonus (seuil=2)

### Géographie (cm1-geographie-subject)

#### Reliefs et fleuves `(cm1-geo-relief-subtheme)`

- **Leçons** (2) :
  - Observer un paysage `(cm1-lesson-relief-paysage)` — blocs: paragraph, example, bullets, tip, check, check
  - Les paysages de France `(cm1-lesson-paysages-france)` — blocs: paragraph, example, mini-table, tip, check, check
- **Exercices** (5) :
  - Reliefs et fleuves `(cm1-geo-relief)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm1.json, category=cm1-france-relief, questions=8
  - Fleuves de France `(cm1-geo-fleuves-reliefs-france)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/geography_cm1.json, category=cm1-france-fleuves
  - Eaux et paysages `(cm1-geo-eaux-paysages)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/geography_cm1.json, category=cm1-eaux-paysages
  - Reliefs et régions `(cm1-geo-appariement)` — engine: `matching`, category=matching_geo_cm1, dataFile=data/geography_matching.json, questions=2
  - Défi : reliefs et fleuves `(cm1-bonus-geo-relief-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm1.json, category=cm1-eaux-paysages-defi, questions=8, bonus (seuil=2)

#### Territoires `(cm1-geo-territoires-subtheme)`

- **Leçons** (3) :
  - Repérer un territoire `(cm1-lesson-territoires)` — blocs: paragraph, example, bullets, tip, check, check
  - Lire une carte de France `(cm1-lesson-carte-legende)` — blocs: paragraph, example, bullets, tip, check, check
  - Les régions de France `(cm1-lesson-regions-france)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Régions de France `(cm1-geo-territoires)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm1.json, category=cm1-france-regions, questions=8
  - Types de territoires `(cm1-geo-types-territoires)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm1.json, category=cm1-types-territoires, questions=6
  - Défi : types de territoires `(cm1-bonus-geo-territoires-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm1.json, category=cm1-territoires-defi, questions=8, bonus (seuil=2)
  - Territoires et caractéristiques `(cm1-geo-territoires-appariement)` — engine: `matching`, category=matching_geo_cm1_territoires, dataFile=data/geography_matching.json, questions=1
  - Carte des régions `(cm1-geo-carte-regions)` — engine: `board-interactive`, type=map-locate, dataFile=data/board_map_locate_cm1.json, mapFile=data/maps/france-regions.svg, mapId=france-regions, category=cm1_map_regions_france, questions=6

#### Se déplacer `(cm1-geo-deplacements-subtheme)`

- **Leçons** (2) :
  - Choisir son moyen de transport `(cm1-lesson-deplacements)` — blocs: paragraph, example, bullets, tip, check, check
  - Se déplacer en France `(cm1-lesson-mobilites-france)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Se déplacer `(cm1-geo-deplacements)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm1.json, category=cm1-se-deplacer, questions=6
  - Défi : se déplacer `(cm1-bonus-geo-deplacements-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm1.json, category=cm1-deplacements-defi, questions=8, bonus (seuil=2)
  - Mobilités en France `(cm1-geo-mobilites-france)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm1.json, category=cm1-mobilites-france, questions=6
  - Moyens de transport et usages `(cm1-geo-deplacements-appariement)` — engine: `matching`, category=matching_geo_cm1_transports, dataFile=data/geography_matching.json, questions=1

#### Se situer dans le monde `(cm1-geo-europe-subtheme)`

- **Leçons** (2) :
  - La France en Europe `(cm1-lesson-france-europe)` — blocs: paragraph, example, bullets, tip, check, check
  - Les continents et les océans `(cm1-lesson-continents-oceans)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (15) :
  - La France en Europe `(cm1-geo-france-europe)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm1.json, category=cm1-europe-monde, questions=6
  - Se situer dans le monde `(cm1-geo-se-situer-monde)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm1.json, category=cm1-monde-situer, questions=6
  - Carte du monde `(cm1-geo-carte-continents)` — engine: `board-interactive`, type=map-locate, dataFile=data/board_map_locate_world.json, mapFile=data/maps/world-continents.svg, mapId=world-continents, category=cm1_map_continents_monde, questions=6
  - Carte : la France et l'Europe proche `(cm1-geo-carte-europe-pays)` — engine: `board-interactive`, type=map-locate, dataFile=data/board_map_locate_europe.json, mapFile=data/maps/europe-countries.svg, mapId=europe-countries, category=cm1_map_europe_proche, questions=8
  - Carte de l'Asie `(cm1-geo-carte-asie-pays)` — engine: `board-interactive`, type=map-locate, dataFile=data/board_map_locate_asia.json, mapFile=data/maps/asia-countries.svg, mapId=asia-countries, category=cm1_map_pays_asie, questions=8
  - Pays, continents et mers `(cm1-geo-europe-appariement)` — engine: `matching`, category=matching_geo_cm1_monde, dataFile=data/geography_matching.json, questions=2
  - Carte de l'Afrique `(cm1-geo-carte-afrique-pays)` — engine: `board-interactive`, type=map-locate, dataFile=data/board_map_locate_africa.json, mapFile=data/maps/africa-countries.svg, mapId=africa-countries, category=cm1_map_pays_afrique, questions=8
  - Carte de l'Amérique du Nord `(cm1-geo-carte-amerique-nord-pays)` — engine: `board-interactive`, type=map-locate, dataFile=data/board_map_locate_north_america.json, mapFile=data/maps/north-america-countries.svg, mapId=north-america-countries, category=cm1_map_pays_amerique_nord, questions=6
  - Carte de l'Amérique du Sud `(cm1-geo-carte-amerique-sud-pays)` — engine: `board-interactive`, type=map-locate, dataFile=data/board_map_locate_south_america.json, mapFile=data/maps/south-america-countries.svg, mapId=south-america-countries, category=cm1_map_pays_amerique_sud, questions=6
  - Capitales : la France et l'Europe proche `(cm1-geo-capitales-europe)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_capitals_cm1.json, category=cm1-capitales-europe-proche, questions=8
  - Capitales d'Afrique `(cm1-geo-capitales-afrique)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_capitals_cm1.json, category=cm1-capitales-afrique, questions=8
  - Capitales d'Asie `(cm1-geo-capitales-asie)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_capitals_cm1.json, category=cm1-capitales-asie, questions=8
  - Capitales d'Amérique du Nord `(cm1-geo-capitales-amerique-nord)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_capitals_cm1.json, category=cm1-capitales-amerique-nord, questions=6
  - Capitales d'Amérique du Sud `(cm1-geo-capitales-amerique-sud)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_capitals_cm1.json, category=cm1-capitales-amerique-sud, questions=6
  - Défi : carte du monde `(cm1-bonus-geo-carte-monde-expert)` — engine: `board-interactive`, type=map-locate, dataFile=data/board_map_locate_world.json, mapFile=data/maps/world-continents.svg, mapId=world-continents, category=cm1_map_continents_monde_defi, questions=6, bonus (seuil=2)

#### Communiquer `(cm1-geo-communiquer-subtheme)`

- **Leçons** (1) :
  - Communiquer grâce à Internet `(cm1-lesson-communiquer-internet)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (1) :
  - Communiquer grâce à Internet `(cm1-geo-communiquer-internet)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm1.json, category=cm1-communiquer-internet, questions=6

#### Se nourrir `(cm1-geo-se-nourrir-subtheme)`

- **Leçons** (1) :
  - Se nourrir : d'où vient notre alimentation ? `(cm1-lesson-se-nourrir)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (1) :
  - Se nourrir `(cm1-geo-se-nourrir)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm1.json, category=cm1-se-nourrir, questions=8

#### Les inégalités dans le monde `(cm1-geo-inegalites-subtheme)`

- **Leçons** (2) :
  - L'accès à l'eau, à l'école et aux soins `(cm1-lesson-inegalites-besoins-essentiels)` — blocs: paragraph, example, bullets, tip, check, check
  - Le niveau de vie dans le monde `(cm1-lesson-inegalites-niveau-de-vie)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (2) :
  - L'accès à l'eau, à l'école et aux soins `(cm1-geo-inegalites-acces)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm1.json, category=cm1-inegalites-acces, questions=8
  - Comparer les niveaux de vie `(cm1-geo-inegalites-niveau-vie)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm1.json, category=cm1-inegalites-niveau-vie, questions=8

### Sciences (cm1-sciences-subject)

#### Le vivant `(cm1-sciences-vivant-subtheme)`

- **Leçons** (3) :
  - Classer le vivant `(cm1-lesson-vivant)` — blocs: paragraph, example, bullets, tip, check, check
  - Vivant ou non-vivant ? `(cm1-lesson-vivant-non-vivant)` — blocs: paragraph, example, bullets, tip, check, check
  - La chaîne alimentaire `(cm1-lesson-chaine-alimentaire)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Le vivant `(cm1-sciences-vivant)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-vivant, questions=8
  - Classer le vivant `(cm1-sciences-classer-vivant)` — engine: `choice-engine`, type=factual-qcm, questions=10, dataFile=data/science_cm1.json, category=cm1-vivant-classer
  - Écosystèmes et adaptation `(cm1-sciences-ecosystemes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-vivant-ecosystemes, questions=10
  - Défi : le vivant `(cm1-bonus-sciences-vivant-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-vivant-defi, questions=10, bonus (seuil=2)

#### Matière et énergie `(cm1-sciences-matiere-subtheme)`

- **Leçons** (1) :
  - Matière et énergie `(cm1-lesson-matiere-energie)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (7) :
  - Matière et énergie `(cm1-sciences-matiere)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-matiere-energie, questions=8
  - Sources d'énergie `(cm1-sciences-sources-energie)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-sources-energie, questions=6
  - Solide, liquide ou gaz ? `(cm1-sciences-tap-etats-matiere)` — engine: `board-interactive`, type=tap-features, dataFile=data/board_tap_features_science.json, category=cm1_tap_etats_matiere, questions=3
  - Transformations simples `(cm1-sciences-transformations)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-transformations-simples, questions=6
  - Énergie au quotidien `(cm1-sciences-energie-quotidien)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-energie-quotidien, questions=6
  - Énergies, matière et mesures `(cm1-sciences-appariement)` — engine: `matching`, category=matching_sciences_cm1, dataFile=data/science_matching.json, questions=2
  - Défi : matière et énergie `(cm1-bonus-sciences-matiere-energie)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-matiere-defi, questions=8, bonus (seuil=2)

#### Corps et hygiène `(cm1-sciences-corps-subtheme)`

- **Leçons** (2) :
  - Prendre soin de son corps `(cm1-lesson-corps-hygiene)` — blocs: paragraph, example, bullets, tip, check, check
  - Les limites de nos sens `(cm1-lesson-cinq-sens)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Le corps humain `(cm1-sciences-corps)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-corps-organes, questions=6
  - Hygiène et santé `(cm1-sciences-hygiene-sante)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/science_cm1.json, category=cm1-corps-hygiene
  - Alimentation et corps `(cm1-sciences-alimentation-corps)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/science_cm1.json, category=cm1-alimentation-corps
  - Corps, santé et alimentation `(cm1-sciences-corps-appariement)` — engine: `matching`, category=matching_sciences_cm1_corps, dataFile=data/science_matching.json, questions=2
  - Défi : corps et santé `(cm1-bonus-sciences-corps-hygiene)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-corps-defi, questions=8, bonus (seuil=2)

#### Électricité `(cm1-sciences-electricite-subtheme)`

- **Leçons** (2) :
  - Le circuit électrique simple `(cm1-lesson-circuit-simple)` — blocs: paragraph, example, bullets, tip, check, check
  - La sécurité électrique de base `(cm1-lesson-securite-electrique-base)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (4) :
  - Le circuit électrique `(cm1-sciences-circuit-electrique)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-electricite-base, questions=6
  - Piles et appareils `(cm1-sciences-piles-appareils)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-electricite-piles, questions=6
  - Sécurité électrique `(cm1-sciences-securite-electrique)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-electricite-securite, questions=6
  - Défi : électricité et sécurité `(cm1-bonus-sciences-electricite-base)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-electricite-defi, questions=8, bonus (seuil=2)

#### Environnement `(cm1-sciences-environnement-subtheme)`

- **Leçons** (2) :
  - Les déchets et le tri simple `(cm1-lesson-tri-dechets-simple)` — blocs: paragraph, example, bullets, tip, check, check
  - Des gestes simples pour la nature `(cm1-lesson-gestes-environnement-simples)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Trier ses déchets `(cm1-sciences-trier-dechets)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-environnement-gestes, questions=6
  - Économiser les ressources `(cm1-sciences-economiser-ressources)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-environnement-economies, questions=6
  - L'eau au quotidien `(cm1-sciences-eau-quotidien)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-eau-quotidien, questions=6
  - Protéger la nature `(cm1-sciences-proteger-nature)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-environnement-nature, questions=6
  - Défi : gestes pour l'environnement `(cm1-bonus-sciences-environnement-gestes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-environnement-defi, questions=8, bonus (seuil=2)

#### Objets techniques `(cm1-sciences-techno-subtheme)`

- **Leçons** (2) :
  - Les machines simples `(cm1-lesson-objets-techniques)` — blocs: paragraph, example, tip, check, check
  - Les objets techniques `(cm1-lesson-objets-techniques-fonction)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Machines simples `(cm1-sciences-techno-objets)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-techno-objets, questions=8
  - Mécanismes en action `(cm1-sciences-techno-energie)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-techno-mecanismes, questions=6
  - Les objets techniques `(cm1-sciences-techno-fonction)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-techno-fonction-usage, questions=8
  - Objets et mesures `(cm1-sciences-objets-mesures)` — engine: `choice-engine`, type=factual-qcm, questions=6, dataFile=data/science_cm1.json, category=cm1-objets-mesures
  - Défi : machines et objets `(cm1-bonus-sciences-techno-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-techno-defi, questions=8, bonus (seuil=2)

#### Mouvements et signaux `(cm1-sciences-mouvements-signaux-subtheme)`

- **Leçons** (2) :
  - Trajectoire et vitesse d'un objet `(cm1-lesson-trajectoire-vitesse)` — blocs: paragraph, example, bullets, example, tip, check, check
  - Les signaux lumineux et sonores `(cm1-lesson-signaux-lumineux-sonores)` — blocs: paragraph, example, bullets, example, tip, check, check
- **Exercices** (6) :
  - Trajectoire et vitesse `(cm1-sciences-trajectoire-vitesse)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-mouvements-trajectoires, questions=6
  - Comparer des vitesses `(cm1-sciences-comparer-vitesses)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-mouvements-vitesse, questions=6
  - Les signaux lumineux `(cm1-sciences-signaux-lumineux)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-signaux, questions=6
  - Les signaux sonores `(cm1-sciences-signaux-sonores)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-signaux-sonores, questions=6
  - Défi : trajectoires et vitesses `(cm1-bonus-sciences-mouvements-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-mouvements-defi, questions=8, bonus (seuil=2)
  - Défi : signaux du quotidien `(cm1-bonus-sciences-signaux-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-signaux-defi, questions=8, bonus (seuil=2)

#### La Terre, une planète active `(cm1-sciences-terre-active-subtheme)`

- **Leçons** (3) :
  - La Terre bouge sous nos pieds `(cm1-lesson-terre-plaques)` — blocs: paragraph, example, bullets, tip, check, check
  - Les volcans `(cm1-lesson-volcans)` — blocs: paragraph, bullets, example, tip, check, check
  - Les séismes `(cm1-lesson-seismes)` — blocs: paragraph, bullets, example, tip, check, check
- **Exercices** (4) :
  - Les plaques de la Terre `(cm1-sciences-terre-plaques)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-terre-plaques, questions=6
  - Les volcans `(cm1-sciences-volcans)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-terre-volcans, questions=8
  - Les séismes `(cm1-sciences-seismes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-terre-seismes, questions=8
  - La coupe d'un volcan `(cm1-sciences-tap-volcan)` — engine: `board-interactive`, type=tap-features, dataFile=data/board_tap_features_cm1.json, category=cm1_tap_volcan, questions=3

#### Le cerveau `(cm1-sciences-cerveau-subtheme)`

- **Leçons** (3) :
  - Le cerveau commande les mouvements `(cm1-lesson-cerveau-commande-mouvement)` — blocs: paragraph, paragraph, bullets, example, tip, check, check
  - Le cerveau reçoit les messages des sens `(cm1-lesson-cerveau-messages-sens)` — blocs: paragraph, paragraph, example, tip, check, check
  - Le sommeil et l'attention `(cm1-lesson-cerveau-sommeil-attention)` — blocs: paragraph, paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Le cerveau commande le corps `(cm1-sciences-cerveau-commande)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-cerveau-commande, questions=8
  - Les messages des sens `(cm1-sciences-cerveau-messages-sens)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-cerveau-sens, questions=6
  - Sommeil et attention `(cm1-sciences-cerveau-sommeil-attention)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm1.json, category=cm1-cerveau-sommeil-attention, questions=8

### EMC (cm1-emc-subject)

#### Vivre ensemble `(cm1-emc-vivre-ensemble-subtheme)`

- **Leçons** (3) :
  - Vivre ensemble `(cm1-lesson-vivre-ensemble)` — blocs: paragraph, example, bullets, tip, check, check
  - Alerter et secourir `(cm1-lesson-alerte-secours)` — blocs: paragraph, example, bullets, tip, check, check
  - Égalité et discrimination `(cm1-lesson-egalite-discrimination)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Vivre ensemble `(cm1-emc-vivre-ensemble)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm1.json, category=cm1-vivre-ensemble, questions=8
  - Respecter chacun `(cm1-emc-respecter-chacun)` — engine: `choice-engine`, type=factual-qcm, questions=10, dataFile=data/emc_cm1.json, category=cm1-vivre-ensemble-respect
  - Défi : vivre ensemble `(cm1-bonus-emc-vivre-ensemble-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm1.json, category=cm1-vivre-ensemble-defi, questions=8, bonus (seuil=2)
  - Égalité et respect `(cm1-emc-egalite-respect)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm1.json, category=cm1-egalite-respect, questions=6
  - Alerter et secourir `(cm1-emc-alerte-secours)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm1.json, category=cm1-alerte-secours, questions=6
  - Défi : égalité et respect `(cm1-bonus-egalite-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm1.json, category=cm1-egalite-defi, questions=8, bonus (seuil=2)

#### Droits et devoirs `(cm1-emc-droits-devoirs-subtheme)`

- **Leçons** (2) :
  - Droits et devoirs `(cm1-lesson-droits-devoirs)` — blocs: paragraph, example, bullets, tip, check, check
  - La laïcité à l'école `(cm1-lesson-laicite-ecole)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Droits et devoirs `(cm1-emc-droits-devoirs)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm1.json, category=cm1-droits-devoirs, questions=8
  - Règles et justice `(cm1-emc-regles-justice)` — engine: `choice-engine`, type=factual-qcm, questions=10, dataFile=data/emc_cm1.json, category=cm1-regles-justice
  - Défi : sécurité au quotidien `(cm1-bonus-emc-droits-devoirs-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm1.json, category=cm1-securite-defi, questions=8, bonus (seuil=2)
  - Droits, institutions et valeurs `(cm1-emc-appariement)` — engine: `matching`, category=matching_emc_cm1, dataFile=data/emc_matching.json, questions=3
  - Citoyenneté au quotidien `(cm1-emc-appariement-2)` — engine: `matching`, category=matching_emc_cm1_quotidien, dataFile=data/emc_matching.json, questions=3

#### Citoyenneté `(cm1-emc-citoyennete-subtheme)`

- **Leçons** (5) :
  - Décider ensemble `(cm1-lesson-citoyennete)` — blocs: paragraph, example, bullets, tip, check, check
  - Les symboles de la République `(cm1-lesson-symboles-republique)` — blocs: paragraph, example, bullets, tip, check, check
  - La laïcité `(cm1-lesson-laicite-republique)` — blocs: paragraph, example, bullets, tip, check, check
  - Débattre en classe `(cm1-lesson-debattre)` — blocs: paragraph, example, bullets, tip, check, check
  - Les institutions de la République `(cm1-lesson-institutions-republique)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Citoyenneté `(cm1-emc-citoyennete)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm1.json, category=cm1-citoyennete, questions=6
  - Institutions et symboles `(cm1-emc-vie-collective)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/emc_cm1.json, category=cm1-institutions
  - Débat et coopération `(cm1-emc-debat-cooperation)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/emc_cm1.json, category=cm1-debat-cooperation
  - Parole citoyenne `(cm1-emc-parole-citoyenne)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm1.json, category=cm1-parole-citoyenne, questions=6
  - Engagement dans la classe `(cm1-emc-engagement-classe)` — engine: `choice-engine`, type=factual-qcm, questions=6, dataFile=data/emc_cm1.json, category=cm1-engagement-classe
  - Défi : citoyen engagé `(cm1-bonus-emc-citoyennete-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm1.json, category=cm1-debat-defi, questions=8, bonus (seuil=2)

#### Civisme numérique `(cm1-emc-civisme-numerique-subtheme)`

- **Leçons** (5) :
  - Qui parle, à qui ? `(cm1-lesson-numerique-emetteur-recepteur)` — blocs: paragraph, example, bullets, tip, check, check
  - Une image, un texte `(cm1-lesson-numerique-image-texte)` — blocs: paragraph, example, bullets, tip, check, check
  - Publier, c'est diffuser `(cm1-lesson-numerique-publier-diffuser)` — blocs: paragraph, example, bullets, tip, check, check
  - La cyberviolence `(cm1-lesson-numerique-cyberviolence)` — blocs: paragraph, paragraph, bullets, example, tip, check, check
  - La sobriété numérique `(cm1-lesson-numerique-sobriete)` — blocs: paragraph, paragraph, bullets, example, tip, check, check
- **Exercices** (5) :
  - Émetteur et récepteur `(cm1-emc-numerique-emetteur-recepteur)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm1.json, category=cm1-numerique-emetteur-recepteur, questions=8
  - Image et texte `(cm1-emc-numerique-image-texte)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm1.json, category=cm1-numerique-image-texte, questions=8
  - Publier et diffuser `(cm1-emc-numerique-diffusion)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm1.json, category=cm1-numerique-diffusion, questions=8
  - Face à la cyberviolence `(cm1-emc-numerique-cyberviolence)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm1.json, category=cm1-numerique-cyberviolence, questions=8
  - Sobriété numérique `(cm1-emc-numerique-sobriete)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm1.json, category=cm1-numerique-sobriete, questions=8

---

## CM2

### Mathématiques (cm2-maths-subject)

#### Grands nombres et numération `(cm2-nombres-calcul-mental)`

- **Leçons** (2) :
  - Lire et écrire les grands nombres `(cm2-lesson-grands-nombres)` — blocs: paragraph, example, example, mini-table, tip, check, check
  - Les chiffres romains `(cm2-lesson-chiffres-romains)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (8) :
  - Chiffres Romains `(cm2-romains-100)` — engine: `conversion`, subtype=roman, max=100, questions=6
  - Chiffres romains (3) `(cm2-romains-500)` — engine: `conversion`, subtype=roman, max=500, questions=6
  - Les millions `(cm2_grands_nombres)` — engine: `math-input`, type=dictée-nombres, min=1000000, max=999999999, questions=10
  - Le chiffre à sa place `(cm2-m-position-chiffre-milliard)` — engine: `math-input`, type=place-value, digitCount=8, ask=digit, questions=8
  - La valeur d'un chiffre `(cm2-m-valeur-chiffre-milliard)` — engine: `math-input`, type=place-value, digitCount=9, ask=value, questions=8
  - Les milliards `(cm2_grands_nombres_2)` — engine: `math-input`, type=dictée-nombres, min=1000000000, max=9999999999, questions=10
  - Jusqu'au milliard `(cm2-place-value-milliards)` — engine: `math-input`, type=place-value, digitCount=10, ask=value, questions=8
  - Défi : chiffres romains jusqu'à M `(cm2-bonus-romains-1000)` — engine: `conversion`, subtype=roman, max=1000, questions=8, bonus (seuil=2)

#### Calcul mental et calcul posé `(cm2-calcul-subtheme)`

- **Leçons** (2) :
  - Calculer de tête en passant par un nombre rond `(cm2-lesson-calcul-mental-additif)` — blocs: paragraph, example, tip, check, check
  - Arrondir et estimer `(cm2-lesson-ordre-de-grandeur)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (12) :
  - Additions de tête `(cm2-calcul-mental-additif)` — engine: `math-input`, type=calc-mental, operator=+, questions=10
  - Soustractions de tête `(cm2-calcul-mental-soustractif)` — engine: `math-input`, type=calc-mental, operator=-, questions=10
  - Division Mentale `(cm2_division_mentale)` — engine: `math-input`, type=calc-mental, operator=/, questions=10
  - Diviser par 10, 100, 1000 : résultat décimal `(cm2-division-mentale-decimaux)` — engine: `math-input`, type=calc-mental, operator=/, decimal=true, questions=8
  - Multiplier par 11 à 15 `(cm2_tables_x)` — engine: `math-input`, type=calc-mental, operator=x, questions=10
  - Multiplier par 16 à 20 `(cm2_tables_x_16_20)` — engine: `math-input`, type=calc-mental, operator=x, questions=10
  - Addition posée niveau expert `(cm2-m-addition-posee-experte)` — engine: `math-input`, type=operation-posed, operator=add, level=5, questions=6, carry=true, showCarries=false
  - Soustraction posée niveau expert `(cm2-m-soustraction-posee-experte)` — engine: `math-input`, type=operation-posed, operator=sub, level=5, questions=6, carry=true, showCarries=false
  - Multiplication posée niveau expert `(cm2-m-multiplication-posee-experte)` — engine: `math-input`, type=operation-posed, operator=mult, level=3, questions=6
  - Problèmes à étapes `(cm2-problemes-multi-etapes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle3.json, category=cm2-problemes-multi-etapes, questions=8
  - Arrondir et estimer `(cm2-ordre-de-grandeur)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_nombres_cm2.json, category=cm2_ordre_de_grandeur, questions=8
  - Défi : multiplier par 21 à 25 `(cm2-bonus-tables-x-21-25)` — engine: `math-input`, type=calc-mental, operator=x, questions=10, bonus (seuil=2)

#### Fractions & décimaux `(cm2-fractions-decimaux)`

- **Leçons** (6) :
  - Les millièmes `(cm2-lesson-decimaux-milliemes)` — blocs: paragraph, mini-table, example, tip, check, check
  - Comparer des décimaux `(cm2-lesson-decimaux-comparer)` — blocs: paragraph, example, bullets, tip, check, check
  - Fraction ou décimal ? `(cm2-lesson-fractions-decimaux-lien)` — blocs: paragraph, example, mini-table, tip, check, check
  - Additionner et soustraire des fractions `(cm2-lesson-fractions-addition)` — blocs: paragraph, example, bullets, tip, check, check
  - Poser une opération à virgule `(cm2-lesson-operations-posees-decimaux)` — blocs: paragraph, example, tip, check, check
  - Multiplier un décimal par un entier `(cm2-lesson-multiplication-decimaux)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (16) :
  - Décimaux : positions `(cm2_decimaux_positions)` — engine: `math-input`, type=decimal-place, trap=true, questions=10, decimals=3
  - Décimaux : positions (2) `(cm2_decimaux_positions_2)` — engine: `math-input`, type=decimal-place, trap=false, questions=10, decimals=3
  - Décimaux `(cm2_decimaux_compare)` — engine: `choice-engine`, type=compare-decimals, questions=10, distinctWriting=true
  - Décimaux (2) `(cm2-decimaux-compare-2)` — engine: `choice-engine`, type=compare-decimals, questions=12, wholeParts=mix, distinctWriting=true
  - Fractions `(cm2_fractions_lecture)` — engine: `math-input`, type=fraction-view, maxDenom=16, questions=10
  - Construis la fraction `(cm2-frac-build)` — engine: `board-interactive`, type=fraction-build, minDenom=2, maxDenom=12, questions=8, hideCount=true
  - Fractions (2) `(cm2_fractions_lecture_2)` — engine: `math-input`, type=fraction-view, maxDenom=20, questions=10
  - Additionne des fractions `(cm2-frac-addition)` — engine: `math-input`, type=fraction-operation, operator=add, level=2, questions=8
  - Soustrais des fractions `(cm2-frac-soustraction)` — engine: `math-input`, type=fraction-operation, operator=sub, level=2, questions=8
  - Addition posée de décimaux `(cm2-addition-posee-decimaux)` — engine: `math-input`, type=operation-posed, operator=add, level=4, decimals=2, questions=6, mixed=true, carry=true, showCarries=false
  - Soustraction posée de décimaux `(cm2-soustraction-posee-decimaux)` — engine: `math-input`, type=operation-posed, operator=sub, level=4, decimals=2, questions=6, mixed=true, carry=true, showCarries=false
  - Multiplication d'un décimal `(cm2-multiplication-posee-decimaux)` — engine: `math-input`, type=operation-posed, operator=mult, level=1, decimals=1, questions=6
  - Problèmes décimaux et fractions `(cm2-problemes-decimaux-fractions)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle3.json, category=cm2-problemes-decimaux-fractions, questions=8
  - Nombres, fractions et décimaux `(cm2-maths-fractions-appariement)` — engine: `matching`, category=matching_math_cm2, dataFile=data/math_matching.json, questions=3
  - Défi : fractions expertes `(cm2-bonus-fractions-expert)` — engine: `math-input`, type=fraction-view, maxDenom=24, questions=12, bonus (seuil=2)
  - Défi : dénominateurs multiples `(cm2-frac-addition-avancee)` — engine: `math-input`, type=fraction-operation, operator=add, level=3, questions=6, bonus (seuil=2)

#### Division posée `(cm2-division-posee-subtheme)`

- **Leçons** (3) :
  - Comprendre la division posée `(cm2-lesson-division-comprendre)` — blocs: paragraph, example, bullets, tip, check, check
  - Diviser par un nombre à deux chiffres `(cm2-lesson-division-deux-chiffres)` — blocs: paragraph, example, bullets, tip, check, check
  - Vérifier une division `(cm2-lesson-division-verifier)` — blocs: paragraph, mini-table, example, tip, check, check
- **Exercices** (5) :
  - Division mentale experte `(cm2_division_simple_expert)` — engine: `math-input`, type=division-simple, questions=10
  - Division avec reste `(cm2_division_reste_expert)` — engine: `math-input`, type=division-reste, questions=10, ask=reste
  - Division posée `(cm2_division_posee)` — engine: `math-input`, type=division-posed, level=2, questions=6
  - Division posée : reste `(cm2_division_posee_reste)` — engine: `math-input`, type=division-posed, level=2, ask=reste, questions=6
  - Défi : division posée experte `(cm2-bonus-division-posee-experte)` — engine: `math-input`, type=division-posed, level=3, questions=8, bonus (seuil=2)

#### Grandeurs & mesures `(cm2-grandeurs-mesures-subtheme)`

- **Leçons** (6) :
  - Mesurer des longueurs `(cm2-lesson-mesures-longueurs)` — blocs: paragraph, mini-table, mini-table, example, tip, check, check
  - Convertir des masses et des contenances `(cm2-lesson-masses-contenances)` — blocs: paragraph, mini-table, example, tip, check, check
  - Convertir avec des nombres décimaux `(cm2-lesson-conversions-decimaux)` — blocs: paragraph, example, bullets, tip, check, check
  - Convertir les unités d'aire `(cm2-lesson-conversion-aires)` — blocs: paragraph, example, mini-table, tip, check, check
  - Convertir des durées `(cm2-lesson-conversions-temps)` — blocs: paragraph, example, mini-table, tip, check, check
  - Lire l'heure sur 24 heures `(cm2-lesson-lire-horloge)` — blocs: paragraph, bullets, example, tip, check, check
- **Exercices** (11) :
  - Conversions de longueurs `(cm2-conversions-longueurs)` — engine: `conversion`, subtype=metric, questions=10, decimals=1
  - Conversions de longueurs (2) `(cm2-conversions-longueurs-2)` — engine: `conversion`, subtype=metric, questions=12, decimals=2
  - Convertir des masses `(cm2-conversions-masses)` — engine: `conversion`, subtype=metric, unitType=masse, questions=6, decimals=1
  - Convertir des contenances `(cm2-conversions-contenances)` — engine: `conversion`, subtype=metric, unitType=capacite, questions=6, decimals=1
  - Convertir des aires `(cm2-conversions-aires)` — engine: `conversion`, subtype=metric-area, questions=8
  - Heures et minutes (aide) `(cm2-heures-minutes-aide)` — engine: `conversion`, questions=10, memo=true, subtype=time, randomMinutes=true
  - Heures et minutes `(cm2-heures-minutes)` — engine: `conversion`, subtype=time, memo=false, randomMinutes=true, questions=10
  - Minutes et secondes `(cm2-minutes-secondes)` — engine: `conversion`, subtype=time, memo=false, questions=10, randomMinutes=true
  - Minutes et secondes vers secondes `(cm2-heures-secondes)` — engine: `conversion`, subtype=time, memo=false, questions=10, randomMinutes=true
  - Lire l'horloge `(cm2-lire-horloge)` — engine: `clock`, questions=8, level=4
  - Défi : conversions d'aires `(cm2-bonus-conversions-aires)` — engine: `conversion`, subtype=metric-area, questions=8, bonus (seuil=2)

#### Proportionnalité, échelle et vitesse `(cm2-proportionnalite-subtheme)`

- **Leçons** (3) :
  - Proportionnalité et échelle `(cm2-lesson-proportionnalite-echelle)` — blocs: paragraph, example, example, mini-table, bullets, tip, check, check
  - La vitesse `(cm2-lesson-vitesse)` — blocs: paragraph, example, bullets, tip, check, check
  - Calculer un pourcentage `(cm2-lesson-pourcentage)` — blocs: paragraph, mini-table, example, tip, check, check
- **Exercices** (6) :
  - Proportionnalité `(cm2-proportionnalite-echelle)` — engine: `math-input`, type=proportionnalite, maxCoef=8, maxBase=9, questions=4
  - Lire une échelle de plan `(cm2-echelle-plan)` — engine: `math-input`, type=echelle, questions=4
  - Vitesse, distance, durée `(cm2-vitesse-1)` — engine: `math-input`, type=vitesse, maxHeures=5, questions=6
  - Calculer un pourcentage `(cm2-pourcentages)` — engine: `math-input`, type=pourcentage, maxMultiple=10, questions=6, minMultiple=2
  - Problèmes de pourcentages `(cm2-problemes-pourcentages)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle3.json, category=cm2-problemes-pourcentages, questions=8
  - Défi : pourcentages experts `(cm2-bonus-proportionnalite-expert)` — engine: `math-input`, type=pourcentage, maxMultiple=12, questions=8, minMultiple=3, bonus (seuil=2)

#### Géométrie `(cm2-geometrie-subtheme)`

- **Leçons** (9) :
  - Droites et angles `(cm2-lesson-droites-angles)` — blocs: paragraph, example, bullets, tip, check, check
  - Mesurer et classer les angles `(cm2-lesson-angles-rapporteur)` — blocs: paragraph, mini-table, example, tip, check, check
  - Polygones et cercle `(cm2-lesson-figures-cercle)` — blocs: paragraph, example, bullets, tip, check, check
  - La symétrie `(cm2-lesson-symetrie)` — blocs: paragraph, example, bullets, tip, check, check
  - La symétrie centrale `(cm2-lesson-symetrie-centrale)` — blocs: paragraph, example, bullets, tip, check, check
  - Agrandir et réduire une figure `(cm2-lesson-agrandir-reduire)` — blocs: paragraph, example, bullets, tip, check, check
  - Calculer une aire `(cm2-lesson-aires-volumes)` — blocs: paragraph, example, example, bullets, tip, check, check
  - Le volume du pavé droit `(cm2-lesson-volume-pave)` — blocs: paragraph, example, bullets, tip, check, check
  - Solides et patrons `(cm2-lesson-solides-patrons)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (22) :
  - Droites et angles `(cm2-geo-droites-angles)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm2.json, category=cm2-droites-angles, questions=8
  - Symétrie et figures `(cm2-geo-symetrie-figures)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm2.json, category=cm2-symetrie-figures, questions=8
  - Complète la figure symétrique `(cm2-geo-symetrie-pratique)` — engine: `board-interactive`, type=symmetry-complete, dataFile=data/board_symmetry_complete_cm2.json, category=cm2_symmetry_complete, questions=5
  - Symétrie centrale `(cm2-geo-symetrie-centrale-pratique)` — engine: `board-interactive`, type=symmetry-complete, dataFile=data/board_symmetry_complete_cm2.json, category=cm2_symmetry_centrale, questions=3
  - Construction géométrique `(cm2-geo-vocabulaire-construction)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm2.json, category=cm2-vocabulaire-construction, questions=8
  - Nature des angles `(cm2-geo-nature-angles)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm2.json, category=cm2-nature-angles, questions=8
  - La symétrie centrale `(cm2-geo-symetrie-centrale)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm2.json, category=cm2-symetrie-centrale, questions=8
  - Agrandir ou réduire une figure `(cm2-geo-agrandissement-reduction)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm2.json, category=cm2-agrandissement-reduction, questions=8
  - Calculer une aire `(cm2-geo-aire-rectangle)` — engine: `math-input`, type=aire-rectangle, max=20, questions=6
  - Aire d'une figure composée `(cm2-geo-aire-figure-composee)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm2.json, category=cm2-aire-figure-composee, questions=8
  - Calculer un volume `(cm2-geo-volume-pave)` — engine: `math-input`, type=volume-pave, max=8, questions=5
  - Figures et propriétés `(cm2-maths-geo-appariement)` — engine: `matching`, category=matching_math_cm2_figures, dataFile=data/math_matching.json, questions=3
  - Classer les formes géométriques `(cm2-geo-classement-formes)` — engine: `board-interactive`, type=shape-classify, dataFile=data/board_shape_classify_cm2.json, category=cm2_shape_classify, questions=6
  - Place le point `(cm2-geo-reperage-pratique)` — engine: `board-interactive`, type=point-on-grid, dataFile=data/board_geometry_cm2.json, category=cm2_point_quadrillage, questions=4
  - Lis les coordonnées du point `(cm2-geo-reperage-lire)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm2.json, category=cm2-lire-coordonnees, questions=6
  - Droites parallèles `(cm2-geo-droites-paralleles-pratique)` — engine: `board-interactive`, type=tap-features, dataFile=data/board_geometry_cm2.json, category=cm2_droites_paralleles_tap, questions=3
  - Angles droits `(cm2-geo-angles-droits-pratique)` — engine: `board-interactive`, type=tap-features, dataFile=data/board_geometry_cm2.json, category=cm2_angles_droits_tap, questions=3
  - Droites perpendiculaires `(cm2-geo-perpendiculaires-pratique)` — engine: `board-interactive`, type=tap-features, dataFile=data/board_geometry_cm2.json, category=cm2_perpendiculaires_tap, questions=3
  - Mesurer un angle `(cm2-geo-angle-measure)` — engine: `board-interactive`, type=angle-measure, dataFile=data/board_angle_measure_cm2.json, category=cm2_angle_measure, questions=5
  - Solides et patrons `(cm2-geo-solides-patrons)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_geometry_cm2.json, category=cm2-solides-patrons, questions=8
  - Défi : mesurer au degré près `(cm2-bonus-geo-angle-measure-defi)` — engine: `board-interactive`, type=angle-measure, dataFile=data/board_angle_measure_cm2.json, category=cm2_angle_measure_defi, questions=5, bonus (seuil=2)
  - Défi : volumes experts `(cm2-bonus-volume-pave-expert)` — engine: `math-input`, type=volume-pave, max=15, questions=6, bonus (seuil=2)

#### Lire un graphique `(cm2-graphiques-subtheme)`

- **Leçons** (4) :
  - Lire un diagramme en barres `(cm2-lesson-lire-graphique)` — blocs: paragraph, example, bullets, tip, check, check
  - Lire un tableau à double entrée `(cm2-lesson-lire-tableau-diagramme)` — blocs: paragraph, example, bullets, tip, check, check
  - Lire un diagramme circulaire `(cm2-lesson-diagramme-circulaire)` — blocs: paragraph, bullets, example, tip, check, check
  - La moyenne `(cm2-lesson-moyenne)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (7) :
  - Lire un diagramme en barres `(cm2-graphique-lecture)` — engine: `math-input`, type=bar-chart-read, maxBars=5, maxValue=30, questions=6
  - Lire des données `(cm2-donnees-tableaux)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle3.json, category=cm2-donnees-tableaux, questions=6
  - Calculer avec un diagramme circulaire `(cm2-graphique-camembert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_word_problems_cycle3.json, category=cm2-camembert, questions=5
  - Défi : graphiques en rafale `(cm2-bonus-graphique-expert)` — engine: `math-input`, type=bar-chart-read, maxBars=5, maxValue=40, questions=8, bonus (seuil=2)
  - Lire un tableau à double entrée `(cm2-tableau-double-entree)` — engine: `math-input`, type=data-table-read, maxRows=4, maxCols=3, maxValue=20, questions=6
  - Lire un diagramme circulaire `(cm2-diagramme-circulaire)` — engine: `math-input`, type=pie-chart-read, questions=5
  - Calculer une moyenne `(cm2-calcul-moyenne)` — engine: `math-input`, type=average-compute, length=5, maxValue=20, questions=6

#### Probabilités & algorithmique `(cm2-probabilites-algorithmique)`

- **Leçons** (3) :
  - Certain, possible ou impossible `(cm2-lesson-certain-possible-impossible)` — blocs: paragraph, example, tip, check, check
  - Suivre un algorithme `(cm2-lesson-algorithme-instructions)` — blocs: paragraph, example, tip, check, check
  - Trouver le nombre manquant `(cm2-lesson-nombre-manquant-egalite)` — blocs: paragraph, example, tip, check, check
- **Exercices** (4) :
  - Certain, possible ou impossible `(cm2-probabilites-vocabulaire)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_probabilites_algo_cm2.json, category=cm2_probabilites_vocabulaire, questions=8
  - Quel tirage est le plus probable ? `(cm2-probabilites-comparer)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_probabilites_algo_cm2.json, category=cm2_probabilites_comparer, questions=8
  - Exécuter un algorithme `(cm2-algorithme-executer)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_probabilites_algo_cm2.json, category=cm2_algorithmique, questions=8
  - Le nombre manquant `(cm2-algebre-nombre-manquant)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/math_probabilites_algo_cm2.json, category=cm2_algebre_egalites, questions=8

### Français (cm2-francais-subject)

#### Conjugaison `(cm2-francais-conjugaison)`

- **Leçons** (9) :
  - Former le passé composé `(cm2-lesson-passe-compose)` — blocs: paragraph, example, bullets, tip, check, check
  - Futur et imparfait de tous les groupes `(cm2-lesson-futur-imparfait-tous-groupes)` — blocs: paragraph, bullets, example, tip, check, check
  - Le présent du 3e groupe : d'autres verbes `(cm2-lesson-present-3e-groupe-avance)` — blocs: paragraph, bullets, example, tip, check, check
  - Être et avoir à l'imparfait `(cm2-lesson-etre-avoir-imparfait)` — blocs: paragraph, example, mini-table, bullets, tip, check, check
  - Reconnaître le passé simple `(cm2-lesson-passe-simple)` — blocs: paragraph, example, bullets, tip, check, check
  - Conjuguer au passé simple `(cm2-lesson-passe-simple-conjuguer)` — blocs: paragraph, example, bullets, tip, check, check
  - Le plus-que-parfait `(cm2-lesson-plus-que-parfait)` — blocs: paragraph, example, bullets, tip, check, check
  - Le conditionnel présent `(cm2-lesson-conditionnel-present)` — blocs: paragraph, example, bullets, tip, check, check
  - L'impératif présent `(cm2-lesson-imperatif)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (14) :
  - Présent du 2e groupe `(cm2-conj-present-2g)` — engine: `conjugation`, category=present_deuxieme_avance, tenses=présent, questions=10
  - Futur Simple `(cm2_conj_future)` — engine: `conjugation`, category=future_tous_groupes, tenses=futur, questions=10
  - L'Imparfait `(cm2_conj_imparfait)` — engine: `conjugation`, category=imparfait_tous_groupes, tenses=imparfait, questions=10
  - Être et avoir : tous les temps simples `(cm2-conj-ea-imp)` — engine: `conjugation`, category=etre_avoir_imp, questions=8
  - Passé Composé `(cm2_conj_pc)` — engine: `conjugation`, category=pc_tous_groupes, tenses=passé composé, questions=10
  - Passé Composé du 3e groupe `(cm2_conj_pc_3)` — engine: `conjugation`, category=pc_3_cm2, tenses=passé composé, questions=10
  - Présent 3e Groupe `(cm2_conj_present_3)` — engine: `conjugation`, category=present_troisieme_avance, tenses=présent, questions=10
  - Reconnaître le passé simple `(cm2-conj-passe-simple-reco)` — engine: `choice-engine`, type=word-class-choice, category=passe_simple_recognition_cm2, questions=6
  - Le passé simple des verbes en -er `(cm2-conj-passe-simple-er)` — engine: `conjugation`, category=passe_simple_1, tenses=passé simple, questions=8
  - Le passé simple des verbes fréquents `(cm2-conj-passe-simple-3g)` — engine: `conjugation`, category=passe_simple_3_freq, tenses=passé simple, questions=8
  - Le plus-que-parfait `(cm2-conj-plus-que-parfait)` — engine: `choice-engine`, type=grammar-cloze, category=plus_que_parfait_cm2, questions=8
  - Le conditionnel présent `(cm2-conj-conditionnel)` — engine: `choice-engine`, type=grammar-cloze, category=conditionnel_present_cm2, questions=8
  - L'impératif présent `(cm2-conj-imperatif)` — engine: `choice-engine`, type=grammar-cloze, category=imperatif_present_cm2, questions=8
  - Défi : passé composé expert `(cm2-bonus-conj-pc-3-expert)` — engine: `conjugation`, category=pc_3_cm2_defi, tenses=passé composé, questions=10, bonus (seuil=2)

#### Homophones `(cm2-francais-homophones)`

- **Leçons** (3) :
  - Choisir le bon homophone `(cm2-lesson-homophones-strategie)` — blocs: paragraph, example, bullets, tip, check, check
  - Tester un remplacement `(cm2-lesson-homophones-remplacement)` — blocs: paragraph, example, mini-table, tip, check, check
  - Mer, mère ou maire ? `(cm2-lesson-homophones-lexicaux)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (11) :
  - Grand Mix Homophones `(cm2_homophones_mix)` — engine: `choice-engine`, type=homophone-duel, category=mix_all, questions=15, level=cm2
  - Ce ou se ? `(cm2_homophones_ce_se)` — engine: `choice-engine`, type=homophone-duel, category=ce_se, questions=10, level=cm2
  - Ces ou ses ? `(cm2_homophones_ces_ses)` — engine: `choice-engine`, type=homophone-duel, category=ces_ses, questions=10, level=cm2
  - A ou à ? `(cm2_homophones_a_a)` — engine: `choice-engine`, type=homophone-duel, category=a_à, questions=10, level=cm2
  - Ou ou où ? `(cm2_homophones_ou_ou)` — engine: `choice-engine`, type=homophone-duel, category=ou_où, questions=10, level=cm2
  - Son ou Sont ? `(cm2-homophones-son-sont)` — engine: `choice-engine`, type=homophone-duel, category=son_sont, questions=10, level=cm2
  - On ou Ont ? `(cm2-homophones-on-ont)` — engine: `choice-engine`, type=homophone-duel, category=on_ont, questions=10, level=cm2
  - Mer, mère ou maire ? `(cm2-homophones-lexicaux)` — engine: `choice-engine`, type=grammar-cloze, category=homophones_lexicaux_cm2, questions=10
  - Défi : grand mix expert `(cm2-bonus-homophones-mix-expert)` — engine: `choice-engine`, type=homophone-duel, category=mix_all, questions=20, level=cm2, bonus (seuil=2)
  - Leur ou Leurs ? `(cm2-h-leur)` — engine: `choice-engine`, type=homophone-duel, category=leur_leurs, questions=10, level=cm2
  - C'est ou S'est ? `(cm2-h-cest)` — engine: `choice-engine`, type=homophone-duel, category=c_est_s_est, questions=10, level=cm2

#### Grammaire `(cm2-francais-grammaire)`

- **Leçons** (7) :
  - Accorder le groupe nominal `(cm2-lesson-accords-groupe-nominal)` — blocs: paragraph, example, mini-table, tip, check, check
  - Trouver le sujet et le verbe `(cm2-lesson-sujet-verbe)` — blocs: paragraph, example, bullets, tip, check, check
  - Comprendre le sens des mots `(cm2-lesson-sens-des-mots)` — blocs: paragraph, example, bullets, tip, check, check
  - Écrire des phrases riches et claires `(cm2-lesson-ecrire-phrases-riches)` — blocs: paragraph, example, bullets, tip, check, check
  - Nature et fonction d'un mot `(cm2-lesson-nature-fonction)` — blocs: paragraph, example, mini-table, tip, check, check
  - L'attribut du sujet `(cm2-lesson-attribut-sujet)` — blocs: paragraph, example, bullets, tip, check, check
  - Principale et subordonnée `(cm2-lesson-propositions-subordonnees)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (19) :
  - Un ou Une ? `(cm2_g_abstrait)` — engine: `choice-engine`, type=gender-articles, category=gender_cm2_abstrait, questions=8
  - Le, La ou L' ? `(cm2_g_elision)` — engine: `choice-engine`, type=gender-articles, category=gender_cm2_elision, questions=8
  - Le bon article `(cm2_g_article_qcm)` — engine: `choice-engine`, type=article-choice, category=article_choice_cm2, questions=8
  - Singulier ou pluriel ? `(cm2_g_pluriel_qcm)` — engine: `choice-engine`, type=plural-choice, category=plural_choice_cm2, questions=8
  - Nature des mots `(cm2_g_nature_qcm)` — engine: `choice-engine`, type=word-class-choice, category=word_class_choice_cm2, questions=8
  - Sujet, verbe ou complément `(cm2_g_fonction_qcm)` — engine: `choice-engine`, type=word-class-choice, category=sentence_function_choice_cm2, questions=6
  - Nature et fonction des mots `(cm2-g-nature-fonction)` — engine: `choice-engine`, type=word-class-choice, category=nature_fonction_cm2, questions=8
  - L'attribut du sujet `(cm2-g-attribut-sujet)` — engine: `choice-engine`, type=word-class-choice, category=attribut_sujet_cm2, questions=8
  - Le bon mot dans la phrase `(cm2_g_cloze_det)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_cloze_cm2, questions=8
  - Écris le bon mot `(cm2_g_cloze_ecrit)` — engine: `cloze-fill-in`, category=grammar_cloze_cm2_ecrit, questions=6
  - Accorder dans la phrase `(cm2_g_cloze_accord)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_agreement_cm2, questions=8
  - Accorder le verbe avec son sujet `(cm2-g-accord-sujet-verbe)` — engine: `choice-engine`, type=grammar-cloze, category=accord_sujet_verbe_cm2, questions=8
  - Ordre des mots `(cm2-francais-ordre-mots)` — engine: `word-order`, category=word_order_cm2, dataFile=data/french_word_order.json, questions=5
  - Remettre un texte dans l'ordre `(cm2-francais-structure-recit)` — engine: `word-order`, category=story_order_cm2, dataFile=data/french_word_order.json, questions=5
  - Accord du participe passé `(cm2-g-pp-accord)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_pp_accord_cm2, questions=8
  - Principale ou subordonnée ? `(cm2-g-propositions)` — engine: `choice-engine`, type=word-class-choice, category=propositions_cm2, questions=8
  - Défi : accorder sans filet `(cm2-bonus-grammaire-cloze-accord)` — engine: `choice-engine`, type=grammar-cloze, category=grammar_agreement_cm2_defi, questions=10, bonus (seuil=2)
  - Les connecteurs experts `(cm2-redaction-connecteurs)` — engine: `choice-engine`, type=grammar-cloze, category=redaction_connecteurs_cm2, questions=8
  - L'atelier d'écriture `(cm2-redaction-meilleure-phrase)` — engine: `choice-engine`, type=word-class-choice, category=redaction_phrase_cm2, questions=6

#### Lecture et vocabulaire `(cm2-francais-lecture-vocabulaire-subtheme)`

- **Leçons** (9) :
  - Trouver l'idée principale `(cm2-lesson-idee-principale)` — blocs: paragraph, example, bullets, tip, check, check
  - Employer un vocabulaire précis `(cm2-lesson-vocabulaire-precis)` — blocs: paragraph, example, bullets, tip, check, check
  - Sens propre et sens figuré `(cm2-lesson-sens-propre-figure)` — blocs: paragraph, example, bullets, tip, check, check
  - Polysémie et familles de mots avancées `(cm2-lesson-polysemie-familles-avance)` — blocs: paragraph, example, bullets, tip, check, check
  - Remettre un récit dans l'ordre `(cm2-lesson-ordre-evenements-recit)` — blocs: paragraph, example, bullets, check, check
  - Relier les idées : cause, conséquence, opposition `(cm2-lesson-connecteurs-logiques)` — blocs: paragraph, mini-table, example, tip, check, check
  - Les reprises dans un texte `(cm2-lesson-reprises-texte)` — blocs: paragraph, example, tip, check, check
  - Ce que le texte ne dit pas `(cm2-lesson-inferer-texte)` — blocs: paragraph, example, bullets, tip, check, check
  - Familier, courant, soutenu `(cm2-lesson-niveaux-langue)` — blocs: paragraph, mini-table, example, tip, check, check
- **Exercices** (15) :
  - Trouver l'idée principale `(cm2-lecture-idee-principale)` — engine: `reading`, category=cm2_lecture_idee_principale, questions=5
  - Lire entre les lignes `(cm2-lecture-recit-long)` — engine: `reading`, category=cm2_lecture_recit_long, questions=4
  - Comprendre un documentaire `(cm2-lecture-documentaire-long)` — engine: `reading`, category=cm2_lecture_documentaire_long, questions=4
  - Choisir le sens du mot `(cm2-vocabulaire-sens)` — engine: `reading`, category=cm2_vocabulaire_sens, questions=5
  - Sens propre ou sens figuré ? `(cm2-sens-propre-figure)` — engine: `reading`, category=cm2_sens_propre_figure, questions=6
  - Un mot, plusieurs sens `(cm2-vocabulaire-polysemie)` — engine: `reading`, category=cm2_vocabulaire_polysemie, questions=6
  - Les familles de mots `(cm2-vocabulaire-familles-mots)` — engine: `reading`, category=cm2_vocabulaire_familles_mots, questions=6
  - Expressions et synonymes `(cm2-vocab-appariement)` — engine: `matching`, category=matching_expressions_cm2, dataFile=data/french/matching.json, questions=2
  - Comprendre un personnage `(cm2-lecture-inference-personnage)` — engine: `reading`, category=cm2_lecture_inference_personnage, questions=6
  - Connecteurs logiques `(cm2-lecture-connecteurs-logiques)` — engine: `reading`, category=cm2_lecture_connecteurs_logiques, questions=6
  - Niveaux de langue `(cm2-lecture-niveaux-langue)` — engine: `reading`, category=cm2_niveaux_langue, questions=6
  - Défi : polysémie experte `(cm2-bonus-vocabulaire-polysemie-expert)` — engine: `reading`, category=cm2_vocabulaire_polysemie_defi, questions=8, bonus (seuil=2)
  - L'ordre des événements `(cm2-lecture-sequence-evenements)` — engine: `reading`, category=cm2_lecture_sequence_evenements, questions=5
  - À qui renvoie ce mot ? `(cm2-lecture-pronoms-reprises)` — engine: `reading`, category=cm2_lecture_pronoms_reprises, questions=5
  - Le sens exact en contexte `(cm2-vocabulaire-contexte-precis)` — engine: `reading`, category=cm2_vocabulaire_contexte_precis, questions=5

#### Dictée audio `(cm2-dictee-audio-subtheme)`

- **Leçons** (1) :
  - Une dictée exigeante `(cm2-lesson-dictee-exigeante)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (6) :
  - Vocabulaire scolaire avancé `(cm2-audio-ecole-avancee)` — engine: `audio-spelling`, category=school_advanced, speechRate=0.9, questions=6
  - Vocabulaire de la maison `(cm2-audio-maison-avancee)` — engine: `audio-spelling`, category=house_advanced, speechRate=0.9, questions=6
  - Orthographe avancée `(cm2-audio-orthographe-avancee)` — engine: `audio-spelling`, category=cm2_orthographe_avancee, speechRate=0.9, questions=6
  - Vocabulaire citoyen `(cm2-audio-citoyennete)` — engine: `audio-spelling`, category=cm2_vocabulaire_citoyennete, speechRate=0.9, questions=6
  - Dictée de phrases `(cm2-audio-phrases)` — engine: `audio-spelling`, category=cm2_phrases_dictee, speechRate=0.85, questions=5
  - Défi : dictée sans ralenti `(cm2-bonus-audio-orthographe-rapide)` — engine: `audio-spelling`, category=cm2_orthographe_avancee_defi, speechRate=1, questions=8, bonus (seuil=2)

### Anglais (cm2-anglais)

#### Parler de sa vie `(cm2-anglais-phrases-subtheme)`

- **Leçons** (3) :
  - My day `(cm2-lesson-anglais-routine)` — blocs: paragraph, listen, example, tip, check, check
  - Do you…? I don't… `(cm2-lesson-anglais-negation)` — blocs: paragraph, listen, example, tip, check, check
  - I'm reading `(cm2-lesson-anglais-en-train)` — blocs: paragraph, listen, example, tip, check, check
- **Exercices** (3) :
  - Avec ou sans « s » ? `(cm2-anglais-routine)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cm2.json, category=cm2-anglais-routine, questions=6
  - Do, does, don't, doesn't `(cm2-anglais-negation)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cm2.json, category=cm2-anglais-negation, questions=6
  - Que font-ils ? `(cm2-anglais-en-train)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cm2.json, category=cm2-anglais-en-train, questions=5

#### En ville `(cm2-anglais-ville-subtheme)`

- **Leçons** (2) :
  - Turn left, go straight on `(cm2-lesson-anglais-directions)` — blocs: paragraph, listen, example, tip, check, check
  - How much is it? `(cm2-lesson-anglais-magasin)` — blocs: paragraph, listen, example, tip, check, check
- **Exercices** (2) :
  - Trouver son chemin `(cm2-anglais-directions)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cm2.json, category=cm2-anglais-directions, questions=6
  - Combien ça coûte ? `(cm2-anglais-prix)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cm2.json, category=cm2-anglais-prix, questions=5

#### Lire, écrire, découvrir `(cm2-anglais-lire-ecrire-subtheme)`

- **Leçons** (1) :
  - English around the world `(cm2-lesson-anglais-monde)` — blocs: paragraph, listen, example, tip, check, check
- **Exercices** (4) :
  - Le tour du monde en anglais `(cm2-anglais-monde)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cm2.json, category=cm2-anglais-monde, questions=6
  - Lire un message `(cm2-anglais-lire)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/english_cm2.json, category=cm2-anglais-lire, questions=5
  - Dictée de mots anglais `(cm2-anglais-dictee)` — engine: `audio-spelling`, category=english_words_cm2, lang=en, speechRate=0.8, questions=6
  - Phrases mélangées `(cm2-anglais-ordre-mots)` — engine: `word-order`, dataFile=data/english_cm2.json, category=cm2-anglais-ordre-mots, questions=5

### Histoire (cm2-histoire-subject)

#### Repères historiques `(cm2-histoire-reperes)`

- **Leçons** (10) :
  - Les Temps modernes `(cm2-lesson-temps-modernes)` — blocs: paragraph, example, bullets, tip, check, check
  - La Renaissance `(cm2-lesson-renaissance)` — blocs: paragraph, example, bullets, tip, check, check
  - La Révolution française `(cm2-lesson-revolution-francaise)` — blocs: paragraph, example, bullets, tip, check, check
  - De Napoléon à la IIIe République `(cm2-lesson-empire-republiques)` — blocs: paragraph, mini-table, example, tip, check, check
  - Le temps de la République `(cm2-lesson-temps-republique)` — blocs: paragraph, example, bullets, tip, check, check
  - La France et l'Union européenne `(cm2-lesson-france-europe)` — blocs: paragraph, example, bullets, tip, check, check
  - Le XXe siècle en France `(cm2-lesson-reperes-xxe-siecle)` — blocs: paragraph, bullets, example, tip, check, check
  - La Première Guerre mondiale (1914-1918) `(cm2-lesson-premiere-guerre-mondiale)` — blocs: paragraph, example, bullets, tip, check, check
  - La Seconde Guerre mondiale (1939-1945) `(cm2-lesson-seconde-guerre-mondiale)` — blocs: paragraph, example, paragraph, bullets, tip, check, check
  - La décolonisation `(cm2-lesson-decolonisation)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (13) :
  - Révolution `(cm2-histoire-revolution)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm2.json, category=cm2-revolution, questions=8
  - XXe siècle `(cm2-histoire-xxe)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm2.json, category=cm2-xxe-siecle, questions=8
  - République `(cm2-histoire-republique)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm2.json, category=cm2-republique, questions=6
  - Symboles de la République `(cm2-histoire-symboles-republique)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm2.json, category=cm2-symboles-republique, questions=6
  - Vie démocratique `(cm2-histoire-vie-democratique)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm2.json, category=cm2-vie-democratique, questions=6
  - Dates et symboles `(cm2-histoire-appariement)` — engine: `matching`, category=matching_histoire_cm2, dataFile=data/history_matching.json, questions=2
  - Guerres mondiales : mémoire et enjeux `(cm2-histoire-guerres-narratif)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm2.json, category=cm2-guerres-narratif, questions=8
  - La décolonisation `(cm2-histoire-decolonisation)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm2.json, category=cm2-decolonisation, questions=8
  - La Première Guerre mondiale `(cm2-histoire-premiere-guerre)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm2.json, category=cm2-premiere-guerre-mondiale, questions=8
  - La Seconde Guerre mondiale `(cm2-histoire-seconde-guerre)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm2.json, category=cm2-seconde-guerre-mondiale, questions=8
  - Les Temps modernes `(cm2-histoire-temps-modernes)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm2.json, category=cm2-temps-modernes, questions=6
  - La Renaissance `(cm2-histoire-renaissance)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm2.json, category=cm2-renaissance, questions=7
  - Défi : XXe siècle expert `(cm2-bonus-histoire-xxe-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm2.json, category=cm2-xxe-defi, questions=6, bonus (seuil=2)

#### Frises historiques `(cm2-histoire-frises)`

- **Leçons** (2) :
  - Lire une frise du XXe siècle `(cm2-lesson-reperes-xxe-siecle-frise)` — blocs: paragraph, bullets, example, tip, check, check
  - Les progrès techniques `(cm2-lesson-progres-techniques)` — blocs: paragraph, bullets, example, tip, check, check
- **Exercices** (12) :
  - Frise historique `(cm2-histoire-frise-ordre)` — engine: `timeline`, mode=order, grade=cm2, dataFile=data/history_chrono.json, timelineId=cm2-revolution-ordre, questions=5
  - Placer sur la frise `(cm2-histoire-frise-place)` — engine: `timeline`, mode=place, grade=cm2, dataFile=data/history_chrono.json, timelineId=cm2-place-xx, questions=5
  - Placer sur la frise - Niv 1 `(cm2-histoire-frise-place-n1)` — engine: `timeline`, mode=place, grade=cm2, dataFile=data/history_chrono.json, timelineId=cm2-place-xx, difficulty=1, questions=5
  - Placer sur la frise - Niv 2 `(cm2-histoire-frise-place-n2)` — engine: `timeline`, mode=place, grade=cm2, dataFile=data/history_chrono.json, timelineId=cm2-place-xx, difficulty=2, questions=5
  - Placer sur la frise - Niv 3 `(cm2-histoire-frise-place-n3)` — engine: `timeline`, mode=place, grade=cm2, dataFile=data/history_chrono.json, timelineId=cm2-place-xx, difficulty=3, questions=5
  - Frise : Révolution `(cm2-histoire-frise-revolution-ordre)` — engine: `timeline`, mode=order, grade=cm2, dataFile=data/history_chrono.json, timelineId=cm2-ordre-revolution-3, questions=5
  - Frise : Bonaparte et Napoléon `(cm2-histoire-frise-napoleon-ordre)` — engine: `timeline`, mode=order, grade=cm2, dataFile=data/history_chrono.json, timelineId=cm2-ordre-revolution-4, questions=4
  - Frise : XIXe siècle `(cm2-histoire-frise-xix-ordre)` — engine: `timeline`, mode=order, grade=cm2, dataFile=data/history_chrono.json, timelineId=cm2-xix-siecle-ordre, questions=5
  - Frise : Progrès techniques `(cm2-histoire-frise-progres-ordre)` — engine: `timeline`, mode=order, grade=cm2, dataFile=data/history_chrono.json, timelineId=cm2-sciences-societe-ordre, questions=5
  - Placer : République `(cm2-histoire-frise-republique-place)` — engine: `timeline`, mode=place, grade=cm2, dataFile=data/history_chrono.json, timelineId=cm2-place-republique, questions=5
  - Placer : Europe `(cm2-histoire-frise-europe-place)` — engine: `timeline`, mode=place, grade=cm2, dataFile=data/history_chrono.json, timelineId=cm2-place-europe, questions=5
  - Défi : Guerres et paix `(cm2-bonus-histoire-frise-guerres-paix)` — engine: `timeline`, mode=order, grade=cm2, dataFile=data/history_chrono.json, timelineId=cm2-guerres-paix-ordre, questions=6, bonus (seuil=2)

#### Récits historiques `(cm2-histoire-recits-subtheme)`

- **Leçons** (3) :
  - Les idées de la Révolution `(cm2-lesson-revolution-francaise-recit)` — blocs: paragraph, example, bullets, tip, check, check
  - La République s'installe `(cm2-lesson-republique-progres)` — blocs: paragraph, example, bullets, tip, check, check
  - Le XXe siècle : progrès et société `(cm2-lesson-xxe-siecle-changements)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - La République s'installe `(cm2-histoire-recits-revolution-republique)` — engine: `choice-engine`, type=factual-qcm, category=cm2-recits-republique, dataFile=data/history_cm2.json, questions=6
  - Défi : récits historiques `(cm2-bonus-histoire-recits-expert)` — engine: `choice-engine`, type=factual-qcm, category=cm2-recits-defi-rr, dataFile=data/history_cm2.json, questions=6, bonus (seuil=2)
  - La Révolution française `(cm2-histoire-recits-revolution)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm2.json, category=cm2-recits-revolution, questions=6
  - Le XXe siècle `(cm2-histoire-xxe-siecle)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm2.json, category=cm2-recits-xxe, questions=6
  - Défi : grands récits de l'histoire `(cm2-bonus-histoire-recits-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/history_cm2.json, category=cm2-recits-defi-mix, questions=6, bonus (seuil=2)

### Géographie (cm2-geographie-subject)

#### France et Europe `(cm2-geo-europe-subtheme)`

- **Leçons** (3) :
  - Les grandes villes de France `(cm2-lesson-grandes-villes-france)` — blocs: paragraph, mini-table, example, tip, check, check
  - La France dans l'Union européenne `(cm2-lesson-france-union-europeenne)` — blocs: paragraph, example, bullets, tip, check, check
  - L'Europe et ses pays `(cm2-lesson-europe-pays)` — blocs: paragraph, mini-table, example, tip, check, check
- **Exercices** (9) :
  - France et Europe `(cm2-geo-europe)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm2.json, category=cm2-france-europe, questions=8
  - Europe proche `(cm2-geo-europe-proche)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm2.json, category=cm2-europe-proche, questions=6
  - Union européenne `(cm2-geo-union-europeenne)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm2.json, category=cm2-union-europeenne, questions=6
  - Voyager en Europe `(cm2-geo-voyager-europe)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm2.json, category=cm2-voyager-europe, questions=6
  - Pays et capitales `(cm2-geo-appariement)` — engine: `matching`, category=matching_geo_cm2_capitales, dataFile=data/geography_matching.json, questions=2
  - Carte de l'Europe `(cm2-geo-carte-europe-pays)` — engine: `board-interactive`, type=map-locate, dataFile=data/board_map_locate_europe.json, mapFile=data/maps/europe-countries.svg, mapId=europe-countries, category=cm2_map_pays_europe, questions=8
  - Défi : l'Europe de l'Est et des Balkans `(cm2-bonus-geo-carte-europe-est-balkans)` — engine: `board-interactive`, type=map-locate, dataFile=data/board_map_locate_europe.json, mapFile=data/maps/europe-countries.svg, mapId=europe-countries, category=cm2_map_pays_europe_defi, questions=6, bonus (seuil=2)
  - Capitales d'Europe `(cm2-geo-capitales-europe)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_capitals_cm1.json, category=cm2-capitales-europe, questions=8
  - Défi : situer l'Europe dans le monde `(cm2-bonus-geo-carte-monde-continents)` — engine: `board-interactive`, type=map-locate, dataFile=data/board_map_locate_world.json, mapFile=data/maps/world-continents.svg, mapId=world-continents, category=cm2_map_continents_europe, questions=8, bonus (seuil=2)

#### Habiter `(cm2-geo-habiter-subtheme)`

- **Leçons** (4) :
  - Habiter des espaces différents `(cm2-lesson-habiter-espaces-differents)` — blocs: paragraph, example, bullets, tip, check, check
  - Les grands territoires français `(cm2-lesson-territoires-france)` — blocs: paragraph, example, bullets, tip, check, check
  - Vivre à la campagne `(cm2-lesson-vivre-campagne)` — blocs: paragraph, example, bullets, tip, check, check
  - Vivre sur le littoral ou à la montagne `(cm2-lesson-littoral-montagne)` — blocs: paragraph, example, mini-table, tip, check, check
- **Exercices** (8) :
  - Habiter `(cm2-geo-habiter)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm2.json, category=cm2-habiter, questions=6
  - Habiter autrement `(cm2-geo-habiter-espaces)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/geography_cm2.json, category=cm2-habiter-espaces
  - Espaces littoraux `(cm2-geo-espaces-littoraux)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm2.json, category=cm2-espaces-littoraux, questions=8
  - Espaces montagnards `(cm2-geo-espaces-montagnards)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm2.json, category=cm2-espaces-montagnards, questions=8
  - Espaces ruraux `(cm2-geo-espaces-ruraux)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm2.json, category=cm2-espaces-ruraux, questions=8
  - Défi : habiter `(cm2-bonus-geo-habiter-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm2.json, category=cm2-habiter-defi, questions=6, bonus (seuil=2)
  - Les grandes villes de France `(cm2-geo-villes-france)` — engine: `board-interactive`, type=tap-features, dataFile=data/board_geography_cm2.json, category=cm2_villes_france_tap, questions=5
  - Villes sur le quadrillage `(cm2-geo-reperes-villes)` — engine: `board-interactive`, type=point-on-grid, dataFile=data/board_geography_cm2.json, category=cm2_reperes_france_grille, questions=5

#### Échanges `(cm2-geo-mondialisation-subtheme)`

- **Leçons** (3) :
  - Échanger et circuler dans le monde `(cm2-lesson-mondialisation-echanges)` — blocs: paragraph, example, bullets, tip, check, check
  - Les acteurs de la mondialisation `(cm2-lesson-acteurs-mondialisation)` — blocs: paragraph, example, bullets, tip, check, check
  - Le coût environnemental des échanges `(cm2-lesson-developpement-durable-echanges)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Échanges `(cm2-geo-mondialisation)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm2.json, category=cm2-mondialisation, questions=6
  - Échanges et flux `(cm2-geo-echanges-flux)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm2.json, category=cm2-echanges-flux, questions=6
  - Les acteurs de la mondialisation `(cm2-geo-acteurs-mondialisation)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm2.json, category=cm2-acteurs-mondialisation, questions=6
  - Mondialisation et vocabulaire `(cm2-geo-mondialisation-appariement)` — engine: `matching`, category=matching_geo_cm2_mondialisation, dataFile=data/geography_matching.json, questions=2
  - Défi : acteurs de la mondialisation `(cm2-bonus-geo-acteurs-mondialisation-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm2.json, category=cm2-acteurs-defi, questions=6, bonus (seuil=2)

#### Développement durable `(cm2-geo-durable-subtheme)`

- **Leçons** (3) :
  - Habiter plus durablement `(cm2-lesson-habiter-durablement)` — blocs: paragraph, example, bullets, tip, check, check
  - Le développement durable `(cm2-lesson-developpement-durable)` — blocs: paragraph, example, bullets, tip, check, check
  - Protéger les milieux `(cm2-lesson-proteger-environnement)` — blocs: paragraph, bullets, example, tip, check, check
- **Exercices** (7) :
  - Développement durable `(cm2-geo-durable)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm2.json, category=cm2-developpement-durable, questions=6
  - Agir pour durer `(cm2-geo-agir-pour-durer)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/geography_cm2.json, category=cm2-durable-agir
  - Mobilités durables `(cm2-geo-mobilites-durables)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/geography_cm2.json, category=cm2-mobilites-durables
  - Consommation responsable `(cm2-geo-consommation-responsable)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-consommation-responsable, questions=6
  - Coopérer en Europe `(cm2-geo-cooperation-europe)` — engine: `choice-engine`, type=factual-qcm, questions=6, dataFile=data/geography_cm2.json, category=cm2-cooperation-europe
  - Gestes et environnement `(cm2-geo-durable-appariement)` — engine: `matching`, category=matching_geo_cm2_durable, dataFile=data/geography_matching.json, questions=2
  - Défi : agir pour durer `(cm2-bonus-geo-agir-pour-durer-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/geography_cm2.json, category=cm2-durable-defi, questions=6, bonus (seuil=2)

### Sciences (cm2-sciences-subject)

#### Le vivant `(cm2-sciences-vivant-subtheme)`

- **Leçons** (3) :
  - Classer les êtres vivants `(cm2-lesson-classification-vivant)` — blocs: paragraph, bullets, bullets, tip, check, check
  - La reproduction des êtres vivants `(cm2-lesson-reproduction-vivant)` — blocs: paragraph, bullets, bullets, example, check, check
  - Chaînes alimentaires et écosystèmes `(cm2-lesson-chaines-alimentaires)` — blocs: paragraph, bullets, example, tip, check, check
- **Exercices** (5) :
  - Classer les êtres vivants `(cm2-sciences-vivant-classification)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-vivant-classification, questions=8
  - La reproduction des êtres vivants `(cm2-sciences-vivant-reproduction)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-vivant-reproduction, questions=6
  - Chaînes alimentaires `(cm2-sciences-vivant-chaines)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-vivant-chaines-alimentaires, questions=7
  - Le vivant : groupes et rôles `(cm2-sciences-vivant-appariement)` — engine: `matching`, category=matching_sciences_cm2_vivant, dataFile=data/science_matching.json, questions=2
  - Défi : le vivant `(cm2-bonus-sciences-vivant-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-vivant-defi, questions=8, bonus (seuil=2)

#### Corps et santé `(cm2-sciences-corps-subtheme)`

- **Leçons** (3) :
  - Préserver sa santé `(cm2-lesson-corps-sante)` — blocs: paragraph, example, bullets, tip, check, check
  - Voir, entendre, se protéger `(cm2-lesson-cinq-sens)` — blocs: paragraph, mini-table, bullets, example, tip, check, check
  - Digestion et circulation `(cm2-lesson-digestion-circulation)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (7) :
  - Corps et santé `(cm2-sciences-corps)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-corps-sante, questions=8
  - Préserver sa santé `(cm2-sciences-preserver-sante)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/science_cm2.json, category=cm2-corps-hygiene
  - Hygiène et prévention `(cm2-sciences-corps-prevention)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-corps-prevention, questions=6
  - Voir, entendre, se protéger `(cm2-sciences-effort-lumiere-son)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-sens-protection, questions=6
  - Le corps : organes, gestes et effort `(cm2-sciences-corps-appariement)` — engine: `matching`, category=matching_sciences_cm2_corps, dataFile=data/science_matching.json, questions=2
  - Digestion et circulation `(cm2-sciences-digestion-circulation)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-digestion-circulation, questions=8
  - Défi : corps et santé `(cm2-bonus-sciences-corps-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-corps-defi, questions=8, bonus (seuil=2)

#### Énergie `(cm2-sciences-energie-subtheme)`

- **Leçons** (1) :
  - Produire et utiliser l'énergie `(cm2-lesson-sources-energie)` — blocs: paragraph, bullets, example, tip, check, check
- **Exercices** (5) :
  - Énergie `(cm2-sciences-energie)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-techno-energie, questions=8
  - Produire de l'électricité `(cm2-sciences-produire-economiser-energie)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/science_cm2.json, category=cm2-energie-production
  - Économies d'énergie `(cm2-sciences-economies-energie)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/science_cm2.json, category=cm2-economies-energie
  - Sources d'énergie et risques climatiques `(cm2-sciences-energie-appariement)` — engine: `matching`, category=matching_sciences_cm2_energie, dataFile=data/science_matching.json, questions=2
  - Défi : énergie et économies `(cm2-bonus-sciences-energie-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-energie-defi, questions=8, bonus (seuil=2)

#### Environnement `(cm2-sciences-environnement-subtheme)`

- **Leçons** (2) :
  - Protéger les milieux `(cm2-lesson-proteger-environnement-sciences)` — blocs: paragraph, example, bullets, tip, check, check
  - Le cycle de l'eau `(cm2-lesson-cycle-eau)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (7) :
  - Environnement `(cm2-sciences-environnement)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-environnement, questions=6
  - Protéger les milieux `(cm2-sciences-proteger-milieux)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/science_cm2.json, category=cm2-milieux-proteger
  - Éco-gestes `(cm2-sciences-eco-gestes)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/science_cm2.json, category=cm2-eco-gestes
  - Gestes et environnement `(cm2-sciences-appariement)` — engine: `matching`, category=matching_sciences_cm2_environnement, dataFile=data/science_matching.json, questions=2
  - Les matières des objets `(cm2-sciences-consommation-responsable-matiere)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-matiere-objets, questions=6
  - Le cycle de l'eau `(cm2-sciences-cycle-eau)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-cycle-eau, questions=7
  - Défi : éco-gestes au quotidien `(cm2-bonus-sciences-eco-gestes-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-eco-gestes-defi, questions=8, bonus (seuil=2)

#### Corps et effort `(cm2-sciences-effort-subtheme)`

- **Leçons** (1) :
  - Le corps pendant l'effort `(cm2-lesson-corps-effort)` — blocs: paragraph, example, tip, check, check
- **Exercices** (3) :
  - Corps et effort `(cm2-sciences-effort)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-corps-effort, questions=6
  - Respirer et récupérer `(cm2-sciences-respirer-recuperer)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/science_cm2.json, category=cm2-corps-recuperer
  - Défi : mouvement et énergie `(cm2-bonus-sciences-effort-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-corps-effort-defi, questions=8, bonus (seuil=2)

#### Électricité `(cm2-sciences-electricite-subtheme)`

- **Leçons** (2) :
  - Faire circuler l'électricité `(cm2-lesson-electricite-circuit)` — blocs: paragraph, bullets, tip, check, check
  - Les objets techniques `(cm2-lesson-objets-techniques)` — blocs: paragraph, bullets, example, tip, check, check
- **Exercices** (6) :
  - Électricité `(cm2-sciences-electricite)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-electricite-objets, questions=6
  - Objets techniques `(cm2-sciences-objets-techniques)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-objets-techniques-quotidien, questions=6
  - Sécurité électrique `(cm2-sciences-securite-electrique)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-securite-electrique, questions=6
  - Le circuit électrique `(cm2-sciences-tap-circuit)` — engine: `board-interactive`, type=tap-features, dataFile=data/board_tap_features_science.json, category=cm2_tap_circuit_electrique, questions=3
  - Sécurité électrique et appareils `(cm2-sciences-electricite-appariement)` — engine: `matching`, category=matching_sciences_cm2_electricite, dataFile=data/science_matching.json, questions=2
  - Défi : sécurité électrique experte `(cm2-bonus-sciences-securite-electrique-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-securite-electrique-defi, questions=8, bonus (seuil=2)

#### Climat et déchets `(cm2-sciences-climat-subtheme)`

- **Leçons** (2) :
  - Réduire les déchets `(cm2-lesson-climat-dechets)` — blocs: paragraph, example, bullets, tip, check, check
  - Le climat et ses risques `(cm2-lesson-climat-risques)` — blocs: paragraph, bullets, example, tip, check, check
- **Exercices** (4) :
  - Climat et déchets `(cm2-sciences-climat)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-climat-dechets, questions=6
  - Prévention des déchets `(cm2-sciences-prevention-dechets)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-prevention-dechets, questions=6
  - Risques climatiques `(cm2-sciences-risques-climatiques)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-risques-climatiques, questions=6
  - Défi : risques climatiques `(cm2-bonus-sciences-climat-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-climat-defi, questions=6, bonus (seuil=2)

#### Matière et transformations `(cm2-sciences-matiere-transformations-subtheme)`

- **Leçons** (3) :
  - Les états de la matière `(cm2-lesson-etats-matiere)` — blocs: paragraph, mini-table, example, tip, check, check
  - Les états et les transformations `(cm2-lesson-etats-transformations)` — blocs: paragraph, example, bullets, tip, check, check
  - Mélanges et séparations `(cm2-lesson-melanges-separations)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Séparer et transformer `(cm2-sciences-matiere-transformations)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-matiere-transformations, questions=8
  - Les états de l'eau `(cm2-sciences-etats-eau)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-etats-eau, questions=8
  - Mélanges et solutions `(cm2-sciences-melanges-solutions)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-melanges-solutions, questions=8

#### Lumière et son `(cm2-sciences-lumiere-son-subtheme)`

- **Leçons** (1) :
  - Lumière et son `(cm2-lesson-lumiere-son)` — blocs: paragraph, bullets, example, tip, check, check
- **Exercices** (3) :
  - Lumière et son : comparer `(cm2-sciences-lumiere-son)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-lumiere-son, questions=6
  - Lumière et ombres `(cm2-sciences-lumiere-ombres)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-sources-lumiere-ombres, questions=8
  - Le son `(cm2-sciences-son-volume)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/science_cm2.json, category=cm2-son-propagation, questions=8

### EMC (cm2-emc-subject)

#### Citoyenneté `(cm2-emc-citoyennete-subtheme)`

- **Leçons** (5) :
  - Droits et devoirs du citoyen `(cm2-lesson-citoyennete-droits-devoirs)` — blocs: paragraph, example, bullets, tip, check, check
  - La laïcité à l'école `(cm2-lesson-laicite-ecole)` — blocs: paragraph, example, bullets, tip, check, check
  - Les institutions de la République `(cm2-lesson-institutions-republique)` — blocs: paragraph, bullets, example, tip, check, check
  - Le rôle du citoyen `(cm2-lesson-institutions-republique-citoyens)` — blocs: paragraph, example, bullets, tip, check, check
  - Nationalité et citoyenneté `(cm2-lesson-nationalite-citoyennete)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (5) :
  - Citoyenneté `(cm2-emc-citoyennete)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm2.json, category=cm2-citoyennete, questions=6
  - Débattre et choisir `(cm2-emc-debattre-choisir)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/emc_cm2.json, category=cm2-debattre-choisir
  - Institutions et démocratie `(cm2-emc-appariement)` — engine: `matching`, category=matching_emc_cm2_institutions, dataFile=data/emc_matching.json, questions=3
  - Valeurs et engagement citoyen `(cm2-emc-appariement-2)` — engine: `matching`, category=matching_emc_cm2_engagement, dataFile=data/emc_matching.json, questions=3
  - Nationalité et citoyenneté `(cm2-emc-nationalite-citoyennete)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm2.json, category=cm2-nationalite-citoyennete, questions=7

#### Solidarité `(cm2-emc-solidarite-subtheme)`

- **Leçons** (2) :
  - Agir pour le bien commun `(cm2-lesson-solidarite-bien-commun)` — blocs: paragraph, example, tip, check, check
  - Solidarité, associations et aide humanitaire `(cm2-lesson-solidarite-associations)` — blocs: paragraph, bullets, example, tip, check, check
- **Exercices** (5) :
  - Solidarité `(cm2-emc-solidarite)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm2.json, category=cm2-solidarite, questions=6
  - Agir avec solidarité `(cm2-emc-agir-solidarite)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/emc_cm2.json, category=cm2-agir-solidarite
  - Solidarité au quotidien `(cm2-emc-solidarite-quotidienne)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm2.json, category=cm2-solidarite-quotidienne, questions=6
  - Projet collectif `(cm2-emc-projet-collectif)` — engine: `choice-engine`, type=factual-qcm, questions=6, dataFile=data/emc_cm2.json, category=cm2-projet-collectif
  - Défi : solidarité au quotidien `(cm2-bonus-emc-solidarite-quotidienne-expert)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm2.json, category=cm2-solidarite-defi, questions=6, bonus (seuil=2)

#### Engagement `(cm2-emc-engagement-subtheme)`

- **Leçons** (2) :
  - Participer à la vie collective `(cm2-lesson-engagement-participer)` — blocs: paragraph, bullets, example, tip, check, check
  - S'engager : délégué, service civique, pétition `(cm2-lesson-sengager-delegue)` — blocs: paragraph, bullets, example, tip, check, check
- **Exercices** (5) :
  - Engagement `(cm2-emc-engagement)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm2.json, category=cm2-engagement, questions=6
  - S'engager dans la classe `(cm2-emc-sengager-classe)` — engine: `choice-engine`, type=factual-qcm, questions=6, dataFile=data/emc_cm2.json, category=cm2-sengager-classe
  - Agir pour les autres `(cm2-emc-engagement-solidarite)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm2.json, category=cm2-solidarite-agir-quotidien, questions=6
  - Le projet collectif `(cm2-emc-engagement-projet)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm2.json, category=cm2-projet-engagement, questions=6
  - Défi : engagement citoyen `(cm2-bonus-emc-engagement-defi)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm2.json, category=cm2-engagement-defi, questions=6, bonus (seuil=2)

#### Responsabilités `(cm2-emc-responsabilites-subtheme)`

- **Leçons** (5) :
  - Assumer ses responsabilités `(cm2-lesson-responsabilites-justice)` — blocs: paragraph, example, bullets, tip, check, check
  - La loi, une règle pour tous `(cm2-lesson-loi-justice)` — blocs: paragraph, example, bullets, tip, check, check
  - Le droit à l'image `(cm2-lesson-droit-image)` — blocs: paragraph, paragraph, bullets, example, tip, check, check
  - Les traces numériques `(cm2-lesson-trace-numerique)` — blocs: paragraph, paragraph, bullets, example, tip, check, check
  - Relayer engage sa responsabilité `(cm2-lesson-relayer-responsable)` — blocs: paragraph, paragraph, bullets, example, tip, check, check
- **Exercices** (6) :
  - Responsabilités `(cm2-emc-responsabilites)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm2.json, category=cm2-responsabilites, questions=6
  - Assumer ses responsabilités `(cm2-emc-assumer-responsabilites)` — engine: `choice-engine`, type=factual-qcm, questions=6, dataFile=data/emc_cm2.json, category=cm2-assumer-responsabilites
  - Liberté et justice `(cm2-emc-liberte-justice)` — engine: `choice-engine`, type=factual-qcm, questions=8, dataFile=data/emc_cm2.json, category=cm2-liberte-justice
  - Le droit à l'image `(cm2-emc-droit-image)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm2.json, category=cm2-droit-image, questions=8
  - Traces et données personnelles `(cm2-emc-trace-numerique)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm2.json, category=cm2-trace-numerique, questions=8
  - Relayer avec responsabilité `(cm2-emc-relayer-responsable)` — engine: `choice-engine`, type=factual-qcm, dataFile=data/emc_cm2.json, category=cm2-relayer-responsable, questions=8

#### Institutions et débat `(cm2-emc-institutions-debat-subtheme)`

- **Leçons** (3) :
  - Égalité et dignité `(cm2-lesson-egalite-dignite)` — blocs: paragraph, example, bullets, tip, check, check
  - Le débat démocratique `(cm2-lesson-debat-democratique)` — blocs: paragraph, example, bullets, tip, check, check
  - La justice protège les droits `(cm2-lesson-justice-proteger)` — blocs: paragraph, example, bullets, tip, check, check
- **Exercices** (3) :
  - Égalité, débat et justice `(cm2-emc-institutions-debat-egalite-justice)` — engine: `choice-engine`, type=factual-qcm, category=cm2-institutions-debat, dataFile=data/emc_cm2.json, questions=6
  - Les institutions de la République `(cm2-emc-institutions-republique)` — engine: `choice-engine`, type=factual-qcm, category=cm2-institutions-republique, dataFile=data/emc_cm2.json, questions=6
  - Défi : institutions et débat `(cm2-bonus-institutions-debat-expert)` — engine: `choice-engine`, type=factual-qcm, category=cm2-institutions-debat-defi, dataFile=data/emc_cm2.json, questions=6, bonus (seuil=2)

