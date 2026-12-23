# Référentiel du programme scolaire (CP → CM2, France, 2026-2027)

Ce document liste les compétences et attendus de fin d'année issus des programmes officiels de l'Éducation nationale (cycle 2 : CP-CE1-CE2, cycle 3 : CM1-CM2), pour les 6 matières actuellement couvertes par l'application : **Mathématiques, Français, Histoire, Géographie, Sciences (Questionner le monde / SVT-Technologie), EMC**.

## État de la réforme des programmes (2024-2027) — recroisé au texte officiel 2026-09-22

La réforme des programmes se déploie **par vagues successives selon la matière
et le niveau** — ce n'est pas un « tout ou rien ». Le tableau ci-dessous a été
**recroisé aux arrêtés et aux annexes officielles** le 2026-09-22 (les annexes
PDF `education.gouv.fr` ont pu être extraites cette fois-ci, voir Sources), ce
qui a corrigé une erreur de la version précédente : **la ligne EMC était fausse
sur 4 niveaux sur 5**. L'EMC ne suit pas le calendrier histoire-géo : il relève
d'un arrêté distinct, plus ancien (BO du 13 juin 2024), dont le déploiement est
**déjà terminé** pour l'élémentaire à cette rentrée.

| Matière | CP | CE1 | CE2 | CM1 | CM2 |
|---|---|---|---|---|---|
| Mathématiques | **Nouveau** (depuis 2025-2026, BO spécial n°40 du 31/10/2024) | **Nouveau** (idem) | **Nouveau** (idem) | **Nouveau** (depuis 2025-2026, BO spécial n°16 du 17/04/2025) | **Nouveau** (depuis 2026-2027, même texte que CM1) |
| Français | **Nouveau** (idem cycle 2 ci-dessus) | **Nouveau** | **Nouveau** | **Nouveau** (idem cycle 3 ci-dessus) | **Nouveau** (depuis 2026-2027) |
| Histoire / Géographie | **Nouveau** (depuis 2026-2027, BO n°22 du 28/05/2026) | Ancien (« Questionner le monde », 2020) | Ancien (2020) | **Nouveau** (depuis 2026-2027, même texte) | Ancien (2020), bascule prévue 2027-2028 |
| Sciences et technologie | **Nouveau** (depuis 2026-2027) | Ancien (2020) | Ancien (2020) | **Nouveau** (depuis 2026-2027) | Ancien (2020), bascule prévue 2027-2028 |
| EMC | **Nouveau** (depuis 2024-2025, BO du 13/06/2024) | **Nouveau** (depuis 2025-2026, même texte) | **Nouveau** (depuis 2026-2027, même texte) | **Nouveau** (depuis 2024-2025, même texte) | **Nouveau** (depuis 2025-2026, même texte) |
| Langues vivantes | **Nouveau** (depuis 2026-2027, BO n°12 du 19/03/2026, pré-A1) | Ancien, bascule prévue 2027-2028 (pré-A1) | Ancien, bascule prévue 2027-2028 (premiers écrits) | **Nouveau** (depuis 2026-2027, A1) | Ancien, bascule prévue 2027-2028 (A1 consolidé) |

Langues vivantes : l'**anglais** est couvert du CP au CM2 depuis la v4.78.0 (écoute seule au CP et au CE1, premiers mots lus au CE2, lecture et écriture au CM1 et au CM2). L'expression orale et les autres langues restent hors périmètre.

**Ce que ça veut dire concrètement pour ce dépôt**, à la rentrée 2026-2027 :

- **Mathématiques, Français, EMC** : nouveau programme sur **les 5 niveaux**, transition achevée. Le contenu de l'app se compare au texte neuf partout.
- **Histoire / Géographie** et **Sciences et technologie** : nouveau programme sur **CP et CM1 seulement**. CE1, CE2 et CM2 restent sur « Questionner le monde » (2020) / l'ancien programme de cycle 3 jusqu'à la rentrée 2027-2028.

Conséquence pour la production de contenu : sur CE1/CE2/CM2, aligner l'histoire-géo et les sciences sur le **texte 2020**, qui reste celui de la classe cette année — anticiper 2027 y serait un hors-programme pour l'élève. Sur CP et CM1, les thèmes officiels 2026 sont désormais listés **nommément** dans les sections ci-dessous (marqueur « 🆕 Programme 2026 »), repris des annexes officielles.

Les sections de ce document conservent les compétences existantes **sans suppression** (beaucoup restent inchangées) ; les marqueurs 🆕 ajoutent ce que le texte neuf apporte.

Sources — textes officiels et annexes (extraits et relus le 2026-09-22) : [arrêté du 22/04/2026, EPS et histoire-géographie cycles 2 et 3 (Légifrance)](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054048160), [annexe — programme d'histoire-géographie cycle 2 (PDF)](https://www.education.gouv.fr/sites/default/files/document/annexe-3-programme-d-histoire-geographie-cycle-2-516776.pdf), [annexe — programme d'histoire-géographie cycle 3 (PDF)](https://www.education.gouv.fr/sites/default/files/document/annexe-4-programme-d-histoire-geographie-cycle-3-516779.pdf), [arrêté du 05/06/2026, sciences et technologie cycles 2 et 3 (Légifrance)](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000054218988/), [BO n°24 du 11/06/2026, programmes de sciences et technologie (PDF)](https://www.education.gouv.fr/sites/default/files/document/bulletin-officiel-ndeg-24-du-11-juin-2026-519026.pdf), [BO n°16 du 17/04/2025, français et mathématiques cycle 3](https://www.education.gouv.fr/bo/2025/Hebdo16/MENE2504620A).

Sources secondaires (calendrier EMC, mises en perspective) : [académie de Lille — programmes d'EMC et calendrier d'application](https://pedagogie.ac-lille.fr/emc/programmes/), [Café pédagogique — histoire-géo et EPS cycles 2 et 3](https://www.cafepedagogique.net/2026/05/29/nouveaux-programmes-dhistoire-geographie-et-deps-aux-cycles-2-et-3/), [éduscol — ressources fractions cycle 2](https://eduscol.education.gouv.fr/sites/default/files/document/les-fractionsv2pdf-111831.pdf).

## Objectif

Ce référentiel est le **socle de comparaison** pour :
- identifier les compétences du programme qui n'ont **aucun exercice ou leçon** correspondant dans [CONTENT_ARCHITECTURE.md](CONTENT_ARCHITECTURE.md) ;
- identifier les compétences **sous-représentées** (peu d'exercices, peu de catégories) ;
- prioriser les futurs ajouts de contenu (leçons + exercices) par matière et par niveau.

## Méthode de lecture croisée

Pour chaque compétence ci-dessous, comparer avec les sous-thèmes/exercices de `CONTENT_ARCHITECTURE.md` :
- ✅ couverte = au moins un sous-thème avec leçon **et** exercice correspondant
- ⚠️ partielle = leçon **ou** exercice présent, mais pas les deux, ou couverture incomplète
- ❌ absente = aucune correspondance dans le contenu actuel

L'audit de couverture complet, domaine par domaine et niveau par niveau, est disponible en fin de document dans la section [Audit de couverture](#audit-de-couverture).

---

## Sommaire

- [CP](#cp)
- [CE1](#ce1)
- [CE2](#ce2)
- [CM1](#cm1)
- [CM2](#cm2)

---

## CP

### Mathématiques

**Nombres et calculs**
- Dénombrer, lire, écrire, comparer, ranger les nombres entiers jusqu'à 100 (au moins)
- Décomposer les nombres (dizaines/unités), groupements par 10
- Repérer un nombre sur une ligne numérique, encadrer
- Sens des opérations : addition (réunion, ajout), soustraction (retrait, écart, complément)
- Calcul mental : additions et soustractions simples, compléments à 10
- Problèmes simples à une étape (addition/soustraction)
- Doubles et moitiés de nombres simples
- Suites de nombres, régularités

**Grandeurs et mesures**
- Comparer des longueurs, des masses, des contenances directement ou par un tiers
- Utiliser des instruments de mesure simples (règle)
- Repérer et utiliser les unités de temps : jours, semaines, mois, moments de la journée
- Lire l'heure (heures entières, demi-heures) sur horloge analogique/digitale
- Manipuler la monnaie (pièces et billets simples, échanges)

**Espace et géométrie**
- Se repérer dans l'espace : devant/derrière, gauche/droite, dessus/dessous
- Se repérer sur un quadrillage simple
- Reconnaître, nommer et décrire les figures planes simples (carré, rectangle, triangle, cercle)
- Reconnaître quelques solides usuels (cube, boule, pavé)
- Reproduire des assemblages, des figures simples sur quadrillage

**🆕 Programme 2026 (nouveau programme maths cycle 2, en vigueur depuis 2025-2026)** : la méthode « en barres » (schéma en barres pour résoudre un problème) est explicitement **absente** au CP — la résolution de problèmes doit s'appuyer sur le sens du nombre et la ligne numérique, dont l'usage est renforcé (déjà présent dans la liste ci-dessus, mais désormais central plutôt qu'un outil parmi d'autres). Point de vigilance pour `exercise-author` : ne pas introduire de schéma en barres dans les exercices CP.

### Français

**Lecture et compréhension**
- Connaissance du code alphabétique (correspondances graphème-phonème)
- Décoder des mots réguliers et des mots fréquents
- Lire à voix haute des syllabes, mots, phrases courtes avec fluidité croissante
- Comprendre un texte court adapté (lu par l'élève ou entendu)
- Identifier les lettres muettes fréquentes
- Reconnaître les sons complexes (ou, on, ch, an, in, etc.)

**Écriture et orthographe**
- Copier un texte court sans erreur (graphie, ponctuation, accents)
- Écrire des mots en respectant les correspondances graphophonologiques
- Orthographe des mots fréquents et invariables (mots-outils)
- Dictée de syllabes, mots, phrases courtes
- Mémoriser l'orthographe de mots fréquents par période

**Étude de la langue**
- Identifier la phrase (majuscule, point)
- Reconnaître le nom et distinguer masculin/féminin, singulier/pluriel
- Utiliser les déterminants simples (un, une, le, la)
- Premières notions de ponctuation (point, point d'interrogation)

**Vocabulaire**
- Catégoriser des mots par thèmes (animaux, corps, maison, école, transports, alimentation...)
- Utiliser un vocabulaire de base précis dans des situations concrètes

**Oral**
- Dire de mémoire un texte court (poésie, comptine)
- Pratiquer des échanges courts en respectant les règles de prise de parole

### Histoire / Questionner le temps

- Repères temporels : avant/après, hier/aujourd'hui/demain
- Connaître les jours de la semaine, les mois, les saisons
- Se repérer dans la journée, la semaine, l'année (calendrier)
- Comparer le mode de vie d'autrefois et d'aujourd'hui (école, objets du quotidien)
- Identifier des traces du passé (objets, photos, témoignages)
- Découvrir quelques personnages et monuments importants de l'histoire locale/nationale

**🆕 Programme 2026 (histoire-géo cycle 2, BO n°22 du 28/05/2026, en vigueur au CP depuis 2026-2027 ; CE1/CE2 restent sur « Questionner le monde » jusqu'en 2027-2028)** — la discipline devient structurée par **thèmes annuels numérotés**, avec une progression imposée CP→CE2. Thèmes officiels d'**histoire au CP** :

- **Thème 1 : Les manifestations naturelles du temps** (alternance jour/nuit, saisons, cycles observables)
- **Thème 2 : Les représentations humaines du temps** (calendrier, semaine de 7 jours, année de 12 mois, horloge)
- **Thème 3 : Situer des évènements dans le temps** (avant/après, frise, ordonner des évènements)

Les compétences listées ci-dessus restent pertinentes ; elles se redistribuent dans ces 3 thèmes.

### Géographie / Questionner l'espace

- Se repérer dans l'école, la classe (plan simple)
- Se repérer dans le quartier, identifier des lieux familiers
- Distinguer différents types de paysages (ville, campagne, mer, montagne)
- Identifier des moyens de transport et leur usage selon les lieux
- Repérer les lieux publics (mairie, école, bibliothèque...)

**🆕 Programme 2026** — la géographie du CP porte le titre d'année **« des clés pour se repérer »** et se structure en 2 thèmes :

- **Thème 1 : l'espace proche** (trois périodes) — la classe, l'école et ses environs : nommer des lieux, situer des éléments les uns par rapport aux autres, comprendre et tracer un déplacement, passer de l'espace vécu à sa représentation. Mots-clés du texte : **plan, rue, quartier/village, trajet**. *(L'intitulé exact du thème 1 n'a pas pu être extrait de l'annexe PDF — rendu graphique ; le contenu ci-dessus, lui, vient bien du texte.)*
- **Thème 2 : Des représentations du monde** (deux périodes) — globe, planisphère, premières représentations de la Terre.

**Points cardinaux** : à installer dès le CP dans le nouveau texte, absents de la liste historique ci-dessus — manque réel à couvrir.

### Sciences / Questionner le monde du vivant, de la matière et des objets

- Identifier les caractéristiques du vivant (naître, grandir, se nourrir, se reproduire)
- Distinguer vivant / non-vivant
- Connaître les besoins essentiels des plantes et des animaux
- Identifier les principaux états de la matière (solide, liquide)
- Découvrir des objets techniques simples et leurs usages
- Connaître les 5 sens et les organes associés
- Identifier les besoins du corps humain (sommeil, alimentation, hygiène)

**🆕 Programme 2026 (sciences et technologie, arrêté du 05/06/2026, BO n°24 du 11/06/2026 ; en vigueur au CP depuis 2026-2027, CE1/CE2 en 2027-2028)** — entrées officielles du **CP**, par domaine :

- **Matière** : *Masse, volumes et mesure de température* (comparer des masses, vocabulaire associé) ; *États physiques de la matière*
- **Le vivant** : *Unité et diversité du vivant* (trier vivant / non vivant / élaboré par des êtres vivants) ; *Observer et décrire son environnement proche*
- **Corps humain et santé** : *Alimentation* (groupes d'aliments et origine) ; *Croissance et mouvement* ; *Santé et hygiène de vie*
- **Objets techniques** : *La transformation par les êtres humains* — l'objet technique comme réponse à un besoin identifié

Accent transversal : démarche d'investigation et langage scientifique précis dès le CP. Deux entrées sont **nouvelles par rapport à la liste historique ci-dessus** : la **mesure de température** et le **tri à trois catégories** (vivant / non vivant / élaboré par des êtres vivants, qui remplace le binaire vivant/non-vivant).

### EMC (Enseignement moral et civique)

- Respecter les règles de vie collective (classe, école)
- Identifier droits et devoirs simples de l'élève
- Respecter le matériel collectif et personnel
- Pratiquer l'entraide et la coopération
- Adopter des comportements responsables (sécurité au quotidien, prudence)
- Respecter les autres, premières notions de politesse

**🆕 Correction de calendrier** : le CP est sur le **nouvel EMC (BO du 13/06/2024) depuis 2024-2025**, pas depuis 2026-2027 — l'EMC relève d'un arrêté distinct de celui d'histoire-géo. Le déploiement élémentaire est terminé : CP/CM1 en 2024-2025, CE1/CM2 en 2025-2026, CE2 en 2026-2027. Les 5 niveaux de l'app sont donc à comparer au même texte d'EMC.

**🆕 Structure officielle du texte 2024 (annexe extraite et relue le 2026-09-22)** — le programme d'EMC n'est plus organisé par « domaines » transversaux mais par **titre d'année**, un par niveau, décliné en entrées :

| Niveau | Titre de l'année | Entrées |
|---|---|---|
| CP | Se reconnaitre comme individu et élève | Connaissance et maîtrise de soi ; Règles |
| CE1 | Respecter les autres | Altérité et sociabilité ; Règles ; Principes et symboles de la République |
| CE2 | Apprendre ensemble et vivre ensemble | La République et son fonctionnement |
| CM1 | Faire société | Civisme et citoyenneté ; Comment faire société (dont **civisme numérique**) |
| CM2 | Vivre en République | Citoyenneté et nationalité ; Libertés et droits fondamentaux ; Respecter les droits de tous |

Trois fils traversent tout le texte et doivent se retrouver dans le contenu : la **laïcité**, la lutte contre les **discriminations** et la lutte contre le **harcèlement**.

**Attendus du CP** (entrée *Connaissance et maîtrise de soi*) : comprendre ses émotions et ses sentiments — origine et manifestations ; travailler les **six émotions de base** (joie, tristesse, peur, colère, dégoût, surprise), savoir les identifier, les distinguer les unes des autres et les exprimer avec un vocabulaire adapté ; consolider sa confiance en soi, acquérir une estime de soi. Entrée *Règles* : première approche des notions de **liberté** et de respect, compréhension des règles collectives.

---

## CE1

### Mathématiques

**Nombres et calculs**
- Nombres entiers jusqu'à 1000 : lire, écrire, décomposer (centaines/dizaines/unités), comparer, ranger
- Repérer et placer des nombres sur une ligne numérique graduée
- Addition et soustraction posées (avec et sans retenue) jusqu'à 100/1000
- Sens et début de la multiplication (addition répétée, tables de 2 à 10)
- Compléments à 100
- Calcul mental : tables d'addition, débuts des tables de multiplication
- Calcul rapide / chronométré sur opérations simples
- Problèmes à une ou deux étapes (addition, soustraction, multiplication simple)
- Monnaie : rendre la monnaie, composer une somme (problèmes "cibles")

**Grandeurs et mesures**
- Mesurer des longueurs avec une règle (cm), comparer des longueurs
- Lire l'heure (heures, demi-heures, quarts d'heure)
- Se repérer dans le temps : jours, semaines, mois, saisons, calendrier
- Unités de masse et de contenance simples (kg, L) - sensibilisation

**Espace et géométrie**
- Reconnaître et nommer les formes planes (carré, rectangle, triangle, cercle, losange) et solides (cube, pavé, boule, cylindre)
- Reproduire une figure sur quadrillage ou papier pointé
- Se repérer et se déplacer sur un quadrillage (codage de déplacements)
- Notion de longueur de côté, de sommet

**🆕 Programme 2026 (nouveau programme maths cycle 2, en vigueur depuis 2025-2026) — compétences absentes de la liste ci-dessus, à vérifier/ajouter** :
- **Fractions simples** (dénominateurs 2, 3, 4, 5, 6, 8, 10) introduites dès la période 2 du CE1, fractions unitaires (numérateur 1) d'abord, avec leur écriture fractionnaire.
- **Notation décimale** introduite dès le CE1 dans le contexte de la monnaie (virgule = séparateur des euros/centimes), de façon concrète, sans nommer les unités de numération — objectif : familiariser avant l'introduction plus abstraite des nombres décimaux en cycle 3.

Ce sont des ajouts probables au référentiel CE1, pas des compétences déjà listées ailleurs sous un autre nom — à confirmer lors du prochain audit de couverture.

### Français

**Lecture et compréhension**
- Lire à voix haute des textes courts avec fluidité et intonation
- Comprendre un texte narratif court (questions explicites et implicites simples)
- Lire et comprendre des phrases courtes de manière autonome
- Identifier les personnages, lieux, actions d'un texte simple

**Écriture et orthographe**
- Dictée de mots et phrases (mots fréquents, mots invariables)
- Mémoriser l'orthographe de mots fréquents par période (mots-outils)
- Orthographier sans erreur les homophones grammaticaux fréquents : a/à, et/est, son/sont, on/ont (introduction)
- Accorder déterminant-nom en genre et en nombre (le/la/les, un/une/des)
- Marquer le pluriel des noms (ajout du -s)

**Étude de la langue / Grammaire**
- Identifier les classes de mots : nom, verbe, déterminant, adjectif (introduction)
- Reconnaître le verbe et son sujet dans une phrase simple
- Conjuguer au présent les verbes être, avoir et les verbes du 1er groupe (-ER) aux personnes usuelles
- Distinguer singulier/pluriel, masculin/féminin
- Construire et reconnaître une phrase (sujet + verbe + complément simple)

**Vocabulaire**
- Classer des mots par familles, par champs lexicaux (thèmes du quotidien)
- Identifier des mots de sens proche (synonymes simples)
- Utiliser le vocabulaire approprié pour décrire, raconter

**Oral**
- Dire un texte mémorisé de façon expressive
- Reformuler un texte entendu ou lu
- Participer à des échanges en respectant le sujet et les règles

### Histoire / Questionner le temps

- Approfondir les repères temporels : hier, aujourd'hui, demain, avant, après, longtemps
- Construire et utiliser un calendrier, une frise chronologique simple
- Comparer la vie quotidienne d'autrefois (école, objets, habitations) et aujourd'hui
- Identifier des monuments et personnages marquants de l'histoire locale et nationale
- Découvrir des objets et traces du passé, les situer dans le temps
- Recueillir et utiliser des souvenirs de famille comme sources historiques

### Géographie / Questionner l'espace

- Se repérer dans l'école et son environnement proche (plan, légende simple)
- Découvrir le quartier, la commune : services et lieux publics
- Identifier et décrire différents paysages (urbain, rural, littoral, montagnard)
- Connaître les grands moyens de transport et leur usage en France
- Repérer des trajets du quotidien (maison-école, etc.)

### Sciences / Questionner le monde du vivant, de la matière et des objets

- Caractéristiques du vivant : besoins, croissance, cycle de vie simple (naissance, croissance, reproduction)
- Identifier les états de l'eau (solide, liquide, gazeux) et leurs changements simples
- Découvrir des mélanges simples (eau + sable, eau + sucre...)
- Connaître le rôle des 5 sens et leur importance pour la santé
- Identifier les besoins du corps : sommeil, alimentation équilibrée, hygiène quotidienne
- Identifier des objets de la maison et leur fonction

### EMC (Enseignement moral et civique)

- Comprendre et appliquer les règles communes de la classe et de l'école
- Identifier les rôles et responsabilités dans la classe (délégué, services...)
- Développer le sens de la responsabilité individuelle (être responsable de ses affaires, de ses actes)
- Identifier ce qu'est être un citoyen à l'échelle de l'école
- Reconnaître et respecter les émotions (les siennes et celles des autres)

**🆕 Texte 2024, en vigueur au CE1 depuis 2025-2026** — titre de l'année : **« Respecter les autres »**. Entrées et notions nommées par le texte :

- *Altérité et sociabilité* — **fraternité, solidarité, dignité de la personne humaine, stéréotype, préjugé** : reconnaître et prendre en compte les émotions et les sentiments **des autres**, développer un regard positif sur les différences.
- *Règles* — poursuite du travail du CP.
- *Principes et symboles de la République* — **première approche des symboles** (drapeau, devise, Marseillaise, Marianne).

Par rapport à la liste historique ci-dessus, le texte neuf nomme explicitement **stéréotype** et **préjugé**, qui n'y figurent pas.

---

## CE2

### Mathématiques

**Nombres et calculs**
- Nombres entiers jusqu'à 10 000 (voire au-delà) : lire, écrire, décomposer, comparer, ranger, encadrer
- Addition et soustraction posées avec retenues (nombres à 3-4 chiffres)
- Multiplication posée par un nombre à 1 chiffre, sens de la multiplication
- Tables de multiplication de 2 à 10 mémorisées
- Division : sens (partage, groupement), division simple par un chiffre
- Calcul mental renforcé (additions, soustractions, multiplications, doubles/moitiés)
- Problèmes à plusieurs étapes combinant les 4 opérations
- Fractions simples : introduction (moitié, quart, tiers) en contexte concret

**Grandeurs et mesures**
- Unités de longueur (mm, cm, m, km) et conversions simples
- Unités de masse (g, kg) et de contenance (L, mL)
- Lire l'heure (toutes les graduations), calculer des durées simples
- Monnaie : rendre la monnaie avec plusieurs pièces/billets, gérer un budget simple

**Espace et géométrie**
- Identifier, tracer et nommer les figures planes (carré, rectangle, triangle, cercle, losange) avec leurs propriétés (côtés, angles droits)
- Reconnaître et construire des solides (cube, pavé droit, prisme)
- Utiliser l'équerre et la règle pour tracer des angles droits, des figures
- Notion de symétrie axiale (compléter une figure par symétrie)
- Se repérer sur un quadrillage (coordonnées simples)

**🆕 Programme 2026** : les fractions ne sont plus une introduction inédite au CE2 mais une **poursuite** du travail commencé en CE1 (fractions unitaires posées sur une bande graduée pour construire le statut de nombre de la fraction, pas seulement moitié/quart/tiers en contexte concret) ; la notation décimale pour la monnaie, débutée au CE1, se poursuit ici sur sa deuxième année avant l'introduction plus générale des nombres décimaux au cycle 3.

### Français

**Lecture et compréhension**
- Lire avec fluidité des textes de plus en plus longs
- Comprendre des textes narratifs, descriptifs, documentaires adaptés
- Répondre à des questions de compréhension explicite et implicite
- Identifier le vocabulaire spécifique d'un texte (lecture documentaire)

**Écriture et orthographe**
- Dictées de phrases et de courts textes
- Homophones grammaticaux : a/à, et/est, on/ont, son/sont, ce/se, ces/ses (consolidation et extension)
- Accord sujet-verbe (cas simples), accord dans le groupe nominal (déterminant-nom-adjectif)
- Conjugaison au présent, futur, imparfait des verbes être, avoir, et verbes du 1er groupe
- Pluriels particuliers des noms (en -s, -x, -al...)

**Étude de la langue / Grammaire**
- Identifier nature des mots : nom, verbe, adjectif, déterminant, pronom
- Identifier les fonctions : sujet, verbe, compléments (notions de base)
- Distinguer phrase simple/phrase complexe (introduction)
- Conjugaison : reconnaître l'infinitif, le radical, la terminaison ; conjuguer au présent/futur/imparfait

**Vocabulaire**
- Utiliser des synonymes et antonymes
- Classer des mots selon des critères (sens, famille de mots)
- Enrichir le vocabulaire par champ lexical et par lecture documentaire

**Oral**
- Lire un texte à voix haute de manière expressive
- Raconter, décrire, expliquer à l'oral de manière organisée
- Participer à un débat ou un échange argumenté simple

### Histoire / Questionner le temps

- Repères chronologiques : se situer dans le temps long (avant/après notre ère, grandes périodes)
- Construire et utiliser une frise chronologique (événements, périodes)
- Étudier des récits historiques fondateurs (mythes, légendes, débuts de l'histoire de France)
- Identifier les grandes périodes de l'histoire (Préhistoire, Antiquité...)
- Découvrir des institutions et débats civiques en lien avec l'histoire (introduction)

### Géographie / Questionner l'espace

- Se repérer sur une carte (légende, points cardinaux, échelle simple)
- Identifier les grands types de paysages français (montagnes, plaines, littoraux, villes)
- Découvrir les espaces à différentes échelles (quartier, ville, région, pays)
- Identifier les activités humaines et leur répartition dans l'espace

### Sciences / Questionner le monde du vivant, de la matière et des objets

- Cycle de vie des êtres vivants (végétaux, animaux) : reproduction, croissance, alimentation
- Classer les êtres vivants selon des critères simples
- États et changements d'état de la matière (fusion, solidification, évaporation)
- Identifier les propriétés de quelques matériaux (bois, métal, plastique, verre)
- Le corps humain : grandes fonctions (digestion, respiration - introduction), hygiène et santé

### EMC (Enseignement moral et civique)

- Approfondir les règles de vie collective et leur sens (pourquoi des règles ?)
- Développer l'esprit critique : distinguer une information vraie d'une fausse (introduction)
- Identifier des symboles de la République (drapeau, devise, hymne) - sensibilisation
- Pratiquer l'entraide, la coopération, la médiation de conflits simples
- Respecter l'environnement et adopter des écogestes

**🆕 Texte 2024, en vigueur au CE2 depuis cette rentrée (2026-2027)** — c'est le **seul niveau élémentaire qui change d'EMC cette année**. Titre de l'année : **« Apprendre ensemble et vivre ensemble »**. Entrée unique, très institutionnelle :

- *La République et son fonctionnement* — notion de **République** ; savoir que le **président de la République est élu** et comprendre les règles d'une élection ; savoir que le **maire est un élu local**, représentant de l'État dans la commune, et connaître son rôle à la tête de la collectivité (**état civil, école, environnement**) ; notion d'**intérêt général** ; l'élection du délégué de classe comme situation d'entrée concrète.

Ce virage institutionnel est le vrai enjeu du CE2 : la liste historique ci-dessus est centrée sur la vie de classe et les écogestes, alors que le texte neuf attend une **première connaissance du fonctionnement des institutions** (élection, président, maire, commune).

---

## CM1

### Mathématiques

**Nombres et calculs**
- Nombres entiers jusqu'au million : lecture, écriture, décomposition, comparaison
- Fractions : lire, écrire, placer sur une droite numérique, comparer, fractions équivalentes simples
- Nombres décimaux : introduction (dixièmes, centièmes), lecture, écriture, comparaison
- Les 4 opérations posées avec des nombres entiers et décimaux simples
- Multiplication par un nombre à 2 chiffres
- Division euclidienne (quotient et reste), division avec un diviseur à 1 chiffre
- Calcul mental : multiplication/division par 10, 100, 1000, calcul réfléchi
- Problèmes à plusieurs étapes, problèmes de proportionnalité simples (recettes, échelles)

**Grandeurs et mesures**
- Conversions d'unités de longueur, masse, contenance (tableaux de conversion)
- Calcul de périmètres de figures usuelles (carré, rectangle)
- Aires : comparaison, mesure par pavage, aire du carré et du rectangle
- Durées : calculs de durées, conversions (heures/minutes/secondes)

**Espace et géométrie**
- Figures planes : propriétés (angles, côtés), tracé avec instruments (règle, équerre, compas)
- Types d'angles : droit, aigu, obtus (identification et comparaison)
- Symétrie axiale : tracer le symétrique d'une figure par rapport à un axe
- Solides : description, faces/arêtes/sommets, patrons simples
- Se repérer et se déplacer sur un quadrillage avec coordonnées (plan, jeu de plateau)
- Classification des figures géométriques (quadrilatères, triangles)

**🆕 Programme 2026 (nouveau programme maths cycle 3, en vigueur depuis 2025-2026 au CM1, 2026-2027 au CM2)** : quatre domaines apparaissent ou deviennent des domaines à part entière, en plus de ceux déjà listés ci-dessus — **probabilités** (introduction), **algèbre** (introduction, au-delà des simples équations à trous), **pensée informatique/algorithmique** (introduction), et **proportionnalité** désormais traitée comme domaine autonome plutôt que noyée dans « problèmes ». Le référentiel de couverture (fin de document) indique déjà que la proportionnalité est traitée en CM1/CM2 dans l'app — à vérifier si probabilités/algèbre/pensée informatique ont un équivalent, sinon ce sont des manques réels (pas de moteur `probability`/`algebra` identifié dans `data/engine-registry.json` à ce jour).

### Français

**Lecture et compréhension**
- Lire des textes longs et variés (récits, documentaires, poésie) avec fluidité
- Comprendre des textes littéraires : inférer des informations implicites
- Lire et comprendre des consignes complexes

**Écriture et orthographe**
- Dictées de textes plus longs avec règles d'accord complexes
- Homophones grammaticaux étendus (leur/leurs, ou/où, ces/ses/c'est/s'est...)
- Accords dans le groupe nominal et accord sujet-verbe (cas complexes : sujet inversé, sujets multiples)
- Conjugaison : présent, futur, imparfait, passé composé des verbes des 3 groupes
- Pluriel des noms composés, accord du participe passé (introduction avec être)

**Étude de la langue / Grammaire**
- Identifier les classes de mots (nom, verbe, adjectif, adverbe, pronom, préposition, conjonction)
- Identifier les fonctions dans la phrase (sujet, COD, COI, compléments circonstanciels - introduction)
- Distinguer phrase simple et phrase complexe, identifier les propositions
- Conjuguer aux temps simples et au passé composé, distinguer temps simples/composés

**Vocabulaire**
- Utiliser des synonymes, antonymes, homonymes
- Comprendre la formation des mots (préfixes, suffixes, radicaux)
- Utiliser le dictionnaire pour vérifier le sens et l'orthographe

**Oral**
- Participer à des débats argumentés, justifier un point de vue
- Restituer un texte ou un exposé de manière structurée

### Histoire

- La Préhistoire : grandes étapes de l'évolution humaine
- L'Antiquité : Gaule romaine, naissance du christianisme (premiers repères)
- Le Moyen Âge : structuration de la société (féodalité, rôle de l'Église)
- Construire et exploiter des frises chronologiques sur ces périodes
- Identifier et situer des personnages et événements clés de ces périodes
- Étudier des récits historiques fondateurs et leur portée

**🆕 Programme 2026 (histoire-géo cycle 3, BO n°22 du 28/05/2026, en vigueur au CM1 depuis 2026-2027)** — intitulés officiels des 4 thèmes d'histoire du CM1, avec leur place dans l'année :

- **Thème 1 : La vie quotidienne au Moyen Âge (XIe-XIIIe siècles)** — 1re et 2e périodes
- **Thème 2 : La monarchie en France (XVIe-XVIIe siècles)** — 2e et 3e périodes (François Ier, Henri IV, Louis XIV)
- **Thème 3 : Explorations et conquêtes par les Européens du XVe au XVIIe siècle** — 4e période
- **Thème 4 : 1789, une année révolutionnaire en France** — 5e période

Le CM1 change donc de périmètre chronologique par rapport à la liste historique ci-dessus. **Confirmé au texte officiel** : la Préhistoire et l'Antiquité/Gaule romaine ne sont plus au CM1 — elles passent au **CE2** (thèmes « La vie des femmes et des hommes au Paléolithique et au Néolithique », « Vivre à Rome et en Gaule romaine », « La construction du royaume de France »), mais **seulement à partir de 2027-2028**, puisque le CE2 reste sur « Questionner le monde » cette année. Conséquence : ce contenu CM1 existant n'est **pas** à supprimer — il n'a, cette année, aucun autre niveau où atterrir.

Pour mémoire (hors application cette année) — histoire **CM2** au nouveau texte, à partir de 2027-2028 : Consulat/Empire jusqu'en 1815, IIe et IIIe Républiques (1848-1914), Première Guerre mondiale, Seconde Guerre mondiale, « la France depuis 1945 : 80 ans de transformations ».

### Géographie

- Le territoire français : organisation administrative (régions, départements)
- Les grands repères géographiques de la France (relief, fleuves, climats)
- Se déplacer en France : réseaux de transport
- Habiter une métropole, un espace rural, un littoral, une zone de montagne
- Identifier les activités économiques selon les territoires

**🆕 Programme 2026** — la géographie du CM1 porte le titre d'année **« la diversité des modes de vie dans le monde »**. Intitulés officiels des 4 thèmes :

- **Thème 1 : Se nourrir** (1 ou 2 périodes au choix)
- **Thème 2 : Les inégalités dans le monde** (1 ou 2 périodes au choix)
- **Thème 3 : Se déplacer** (1 période)
- **Thème 4 : Communiquer dans le monde avec Internet** (1 période)

L'entrée se fait donc par les **modes de vie** plutôt que par les types d'espaces habités. Le thème Internet, auparavant traité en CM2, est avancé au CM1.

### Sciences

- Les états de la matière et leurs changements (approfondissement)
- Le mouvement et les sources d'énergie (introduction)
- Le vivant : peuplement des milieux, interactions entre espèces
- Les leviers et objets techniques (fonctionnement simple)
- Hygiène et fonctionnement du corps humain (digestion, respiration, circulation - introduction)

**🆕 Programme 2026 (sciences et technologie, arrêté du 05/06/2026, BO n°24 du 11/06/2026 ; en vigueur au CM1 depuis 2026-2027)** — entrées officielles du **CM1**, par domaine :

- **Mouvements et signaux** : *Différents types de mouvement* ; *Signaux*
- **Le vivant** : *Unité et diversité du vivant* ; *Reproduction, croissance et développement* ; *Les écosystèmes* ; *La Terre, une planète active*
- **Corps humain et santé** : *Le cerveau : introduction à quelques grandes fonctions* ; *Puberté et reproduction humaine*
- **Technologie** : *Les objets techniques en réponse aux besoins des individus et de la société*

Trois entrées sont **nouvelles par rapport à la liste historique ci-dessus** : *Signaux*, *La Terre, une planète active* (volcanisme/séismes/tectonique à l'échelle de l'école élémentaire) et *Le cerveau*.

### EMC

- Comprendre les notions de droits et devoirs du citoyen
- Découvrir les institutions de la République (rôle du maire, du conseil municipal, etc.)
- Débattre de sujets de société adaptés à l'âge (environnement, vivre ensemble)
- Identifier et respecter les différences (lutte contre les discriminations - introduction)
- Comprendre les valeurs de la République (liberté, égalité, fraternité, laïcité)

**🆕 Correction de calendrier** : le CM1 est sur le **nouvel EMC (BO du 13/06/2024) depuis 2024-2025**, en même temps que le CP — pas depuis 2026-2027. Voir la note d'EMC au CP pour le calendrier complet.

**🆕 Texte 2024 — titre de l'année : « Faire société »**. Entrées et notions nommées par le texte :

- *Civisme et citoyenneté* — définir le **civisme** (agir en fonction du bien public, dans le respect des règles) ; prendre en charge des aspects de la vie collective, notamment le partage harmonieux des lieux de vie ; **reconnaître une situation de danger, alerter, se mettre en sécurité** (dispositifs APS et APER).
- *Comment faire société*.
- **Civisme numérique** — c'est la nouveauté la plus marquée du niveau : recherche d'information en ligne (**appréhender le lien entre image et texte, distinguer émetteur et récepteur**), production et diffusion de contenus, **cyberviolence**, **sobriété numérique**. Le texte rattache explicitement ce travail à l'éducation aux médias et à l'information (EMI) et à l'éducation au développement durable (EDD).

Le civisme numérique est **absent de la liste historique ci-dessus** : c'est un manque réel à couvrir au CM1.

---

## CM2

### Mathématiques

**Nombres et calcul mental**
- Nombres entiers jusqu'au milliard, grands nombres
- Fractions : addition/soustraction de fractions de même dénominateur, fractions décimales
- Nombres décimaux : opérations (addition, soustraction, multiplication), comparaison fine
- Calcul mental rapide sur les 4 opérations, ordres de grandeur

**Division posée**
- Division euclidienne avec diviseur à 2 chiffres
- Sens du quotient et du reste, vérification du résultat
- Problèmes de partage et de groupement avec division

**Fractions et décimaux**
- Passage fraction ↔ écriture décimale
- Comparaison et rangement de fractions et décimaux
- Multiplication d'un décimal par un entier

**Grandeurs et mesures**
- Aires de figures composées, conversions d'unités d'aire
- Volumes : notion, unités (introduction)
- Conversions complètes (longueur, masse, contenance, aire)
- Problèmes de proportionnalité (vitesse, échelle, pourcentage simple - introduction)

**Géométrie**
- Construction de figures complexes avec instruments (cercle, polygones)
- Propriétés des solides : patrons, perspectives
- Symétrie axiale (consolidation), notion de symétrie centrale (introduction)
- Repérage sur un plan/quadrillage avec coordonnées (jeux de plateau, figures à compléter)
- Agrandissement/réduction de figures (introduction proportionnalité géométrique)

### Français

**Conjugaison**
- Conjuguer aux temps simples (présent, futur, imparfait) et composés (passé composé, plus-que-parfait - introduction) tous groupes
- Identifier et utiliser le conditionnel et l'impératif (introduction)
- Accord du participe passé avec être et avoir (cas simples et plus complexes)

**Homophones**
- Maîtriser les homophones grammaticaux courants (a/à, et/est, on/ont, son/sont, ce/se, ces/ses/c'est/s'est, leur/leurs, ou/où, etc.)
- Distinguer les homophones lexicaux fréquents

**Grammaire**
- Identifier toutes les classes de mots et leurs fonctions (sujet, COD, COI, attribut, compléments circonstanciels)
- Analyser des phrases complexes (propositions principales/subordonnées - introduction)
- Maîtriser les accords dans le groupe nominal et l'accord sujet-verbe dans des phrases complexes

**Lecture et vocabulaire**
- Lire des textes longs et complexes (littérature, presse, documentaires) avec analyse
- Vocabulaire : polysémie, sens propre/figuré, niveaux de langue
- Comprendre et utiliser des expressions imagées

### Histoire

**Repères historiques**
- Consolider les grandes périodes (Préhistoire à période contemporaine) et leurs dates-clés
- Identifier les ruptures et continuités entre les périodes

**Frises historiques**
- Construire et exploiter des frises chronologiques complexes (plusieurs échelles de temps)
- Mettre en relation des événements sur une frise

**Récits historiques**
- Temps modernes : Renaissance, grandes découvertes, monarchie absolue (repères)
- Révolution française et XIXe siècle : grands événements et principes fondateurs
- XXe siècle : guerres mondiales, Ve République (repères essentiels)
- Étudier des récits/documents historiques et en dégager le sens

### Géographie

**France et Europe**
- Situer la France en Europe et dans le monde
- Identifier les pays et grandes caractéristiques de l'Union européenne

**Habiter**
- Étudier différents types d'espaces habités (ville, campagne, littoral, montagne) en France et dans le monde
- Comprendre l'organisation et les enjeux d'un territoire habité

**Échanges / Mondialisation**
- Comprendre les échanges de biens, de personnes, d'informations à l'échelle mondiale
- Identifier les acteurs et flux de la mondialisation (introduction)

**Développement durable**
- Comprendre les enjeux du développement durable (ressources, climat, biodiversité)
- Identifier des actions individuelles et collectives pour la transition écologique

### Sciences

**Corps et santé / Corps et effort**
- Fonctionnement du corps humain : respiration, circulation, digestion (approfondissement)
- Effets de l'activité physique sur le corps (rythme cardiaque, respiration)
- Hygiène de vie : alimentation, sommeil, addictions (sensibilisation)

**Énergie / Électricité**
- Sources et formes d'énergie (renouvelables/non renouvelables)
- Circuits électriques simples : conducteurs, isolants, sécurité électrique

**Matière et transformations**
- Mélanges et solutions, séparation de mélanges
- Transformations chimiques simples (combustion - introduction)

**Environnement / Climat et déchets**
- Cycle de l'eau, météo et climat
- Tri et recyclage des déchets, impact humain sur l'environnement
- Biodiversité et préservation des milieux

### EMC

**Citoyenneté**
- Le rôle du citoyen : droit de vote, élections (principes)
- Symboles et valeurs de la République (approfondissement)

**Solidarité**
- Comprendre la solidarité nationale et internationale (associations, actions humanitaires)

**Engagement**
- S'engager dans la vie de l'école/de la classe (projets collectifs, éco-délégués)
- Comprendre l'engagement citoyen et associatif

**Responsabilités**
- Responsabilités individuelles et collectives (environnement, numérique, sécurité)

**Institutions et débat**
- Connaître les grandes institutions françaises (gouvernement, parlement, justice - repères simples)
- Pratiquer le débat argumenté sur des sujets de société (laïcité, égalité, environnement)

**🆕 Texte 2024, en vigueur au CM2 depuis 2025-2026** (l'audit précédent le croyait à tort resté sur l'ancien programme jusqu'en 2027) — titre de l'année : **« Vivre en République »**. Entrées nommées par le texte :

- *Citoyenneté et nationalité* — distinguer les deux notions, ce que la **nationalité** emporte de droits et de devoirs.
- *Libertés et droits fondamentaux*.
- *Respecter les droits de tous* — dont la **Convention internationale des droits de l'enfant (CIDE)** et la notion de **devoir civique**.

Par rapport à la liste historique ci-dessus, deux points du texte neuf n'y figurent pas : le couple **citoyenneté / nationalité** (traité comme une distinction explicite, pas seulement « le rôle du citoyen ») et la **CIDE** nommément.

---

## État de la couverture (résumé)

Légende : ✅ couvert · ⚠️ partiel/faible volume · ❌ absent (aucun exercice).

**Acquis (toutes matières)** : la quasi-totalité des compétences du référentiel ci-dessus est couverte avec leçon + exercice(s), sur tous les niveaux CP→CM2. En particulier, pour les maths : proportionnalité (CM1/CM2), échelle/vitesse/pourcentages (CM2), masses/contenances (CP→CM2), lecture de l'heure (tous niveaux), aires (CM1) et volumes (introduction CM2) sont traités (session 2026-06-15). Vocabulaire CE1 (antonymes) et CM2 (sens propre/figuré), géométrie CE2 (`ce2-geometrie-subtheme`), EMC CE2 — esprit critique/symboles de la République (`ce2-emc-esprit-critique-subtheme`) et géographie CM2 — acteurs de la mondialisation (`cm2-geo-acteurs-mondialisation`) ajoutés (session 2026-06-15).

**Points restants à combler**, par ordre de priorité :

1. **Compétences transversales "introduction"** non prioritaires (cohérentes avec leur statut) : conditionnel/impératif CM2, fonctions COD/COI/CC **au CM1 seulement**, sous-thème "Oral" (CE2+).

   *Corrigé le 2026-09-27, à la suite de l'audit CM2* : cette ligne portait « fonctions COD/COI/CC (CM1/CM2) » et « multiplication décimal×entier CM2 », deux mentions devenues fausses. Vérification faite dans les données : `data/french/grammar.json::nature_fonction_cm2` compte 14 items dont 6 sur le COD, 2 sur le COI, 1 sur le complément circonstanciel de temps et 1 sur celui de lieu — **le CM2 couvre ces fonctions**. Le CM1, lui, est bien à zéro (aucune occurrence de COD ni de COI dans `data/cm1.json`, pas de banque `nature_fonction_cm1`) : le manque est réel, mais sur ce seul niveau. La multiplication décimal × entier est couverte depuis la v4.47.0 (`cm2-multiplication-posee-decimaux`). Symétrie centrale CM2 comblée (session 2026-08-01, `cm2-lesson-symetrie-centrale` + `cm2-geo-symetrie-centrale`).

---

## Méthode de mise à jour

Pour garder ce document léger :
- Ne pas dupliquer le détail de `CONTENT_ARCHITECTURE.md` (sous-thèmes, nombre d'exercices) — n'y faire référence que pour les points non couverts.
- Quand un point de la section "Points restants à combler" est traité, le supprimer de la liste (pas de tableau d'audit complet à maintenir).
- Mettre à jour ce document si le programme officiel évolue (ex. nouveaux programmes 2026-2027).

**Mise à jour du 2026-09-17** : titre et année passés à 2026-2027 ; ajout de la section « État de la réforme des programmes (2024-2027) » (tableau matière × niveau, nouveau/ancien programme) et de callouts « 🆕 Programme 2026 » dans les sections concernées (maths tous niveaux ; histoire/géo/sciences/EMC pour CP et CM1 uniquement, seuls niveaux avec un nouveau texte en vigueur cette année). Recherche faite via presse spécialisée et sites pédagogiques — les BO officiels n'ont pas pu être extraits automatiquement (PDF image). **Prochaine étape suggérée** : recroiser les callouts avec le texte officiel complet lors d'un futur audit, en particulier pour histoire (CM1 : périmètre chronologique très différent de l'ancien programme) et sciences/EMC (contenu non détaillé dans cette passe).

**Mise à jour du 2026-09-22 — recroisement au texte officiel (la prochaine étape ci-dessus est faite)** : les annexes PDF du ministère ont cette fois été extraites et relues (histoire-géo cycles 2 et 3, sciences et technologie BO n°24), les arrêtés vérifiés sur Légifrance. Trois résultats :

1. **Correction de fond — la ligne EMC du tableau était fausse sur 4 niveaux sur 5.** L'EMC ne suit pas l'arrêté histoire-géo : il vient du BO du 13/06/2024, déployé CP/CM1 en 2024-2025, CE1/CM2 en 2025-2026, CE2 en 2026-2027. Les 5 niveaux sont donc au même texte d'EMC depuis cette rentrée.
2. **Les callouts CP et CM1 d'histoire, de géographie et de sciences portent désormais les intitulés officiels des thèmes** (et non plus une paraphrase de presse spécialisée), avec leur place dans l'année pour l'histoire.
3. **Point tranché** : le contenu CM1 de Préhistoire / Antiquité n'est pas à retirer. Ces thèmes passent bien au CE2 dans le nouveau texte, mais le CE2 reste sur « Questionner le monde » jusqu'en 2027-2028 — les déplacer maintenant les ferait disparaître de l'app pour un an.

Seul point resté non vérifié : l'intitulé exact du **thème 1 de géographie au CP** (rendu graphique dans l'annexe, non extractible) ; son contenu, lui, vient du texte.

**Complément du 2026-09-22 — l'EMC est détaillé sur les 5 niveaux.** Les audits CE2 et CM2 ont remonté le même angle mort : le tableau de réforme avait bien été corrigé, mais aucune section ne portait les **attendus** du texte d'EMC 2024, si bien qu'un manque y serait resté invisible. L'annexe officielle a été extraite et relue : le programme est organisé par **titre d'année** (un par niveau), et chaque section de niveau porte maintenant son titre, ses entrées et les notions nommées par le texte. Trois manques ressortent immédiatement de cette comparaison, à traiter comme du contenu à produire :

- **CE1** : *stéréotype* et *préjugé*, nommés par le texte, absents de la liste historique.
- **CE2** : le virage **institutionnel** (élection, président élu, maire et rôle de la commune, intérêt général) — la liste historique restait sur la vie de classe et les écogestes. C'est le seul niveau qui change d'EMC cette année.
- **CM1** : le **civisme numérique** (recherche en ligne, lien image/texte, émetteur/récepteur, cyberviolence, sobriété numérique), entièrement absent.
- **CM2** : la distinction **citoyenneté / nationalité** et la **CIDE** nommément.

Source : [annexe du programme d'EMC, BO n°24 du 13/06/2024 (PDF)](https://www.education.gouv.fr/sites/default/files/ensel934_annexe_ok.pdf) ; [arrêté du 29/05/2024 (Légifrance)](https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000049694961) ; calendrier d'application recoupé sur [l'académie de Lille](https://pedagogie.ac-lille.fr/emc/programmes/).
