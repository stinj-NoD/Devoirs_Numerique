// « de » s'élide devant une voyelle : « le plus d'élèves », « combien d'œufs ».
const deElide = (mot) => (/^[aeiouyàâäéèêëîïôöùûüœæ]/i.test(String(mot)) ? `d'${mot}` : `de ${mot}`);

// Tire `n` libellés au hasard mais les rend dans leur ordre naturel (lundi avant mardi, CP avant CE1).
const pickInOrder = (labels, n) => {
    const gardes = new Set(Engines.utils.shuffle(labels).slice(0, n));
    return labels.filter((label) => gardes.has(label));
};

const EnginesMath = {
    calculate(p) {
        const { rnd, pick, shuffle } = Engines.utils;
        let a, b, total;
        switch (p.type) {
            case 'add-simple':
                total = rnd(p.min || 2, p.maxSum || 10);
                a = rnd(1, total - 1);
                return { question: `${a} + ${total - a} = ?`, answer: total, explanation: `${a} + ${total - a} = ${total}` };
            case 'add-trou':
                total = rnd(p.min || 10, p.max || 20);
                a = rnd(1, total - 1);
                return { question: `${a} + ? = ${total}`, answer: total - a, explanation: `${a} + ${total - a} = ${total}, donc il manque ${total - a}.` };
            case 'sub-simple':
                // Le second terme était tiré dans [0, a] : « 1 - 0 », « 2 - 2 », « 9 - 9 »
                // sortaient dans 40 % des cas sur « Retirer jusqu'à 10 » (21 tirages sur
                // 40 mesurés), des questions sans aucun calcul. On tire maintenant b dans
                // [1, a - 1], donc ni « - 0 » ni « a - a », et un résultat toujours
                // positif. Un premier terme de 1 n'a pas de soustraction utile : on part
                // de 2 (les bornes `min`/`max` de chaque exercice sont conservées).
                a = rnd(Math.max(2, p.min || 5), Math.max(2, p.max || 20));
                b = rnd(1, a - 1);
                return { question: `${a} - ${b} = ?`, answer: a - b, explanation: `${a} - ${b} = ${a - b}` };
            case 'mult': {
                // `tables` borne la table tirée par « table: mix » (les tables du programme du
                // niveau : 2, 3, 4, 5 et 10 au CE1) ; absent, 2 à 12 comme avant.
                const tablesMix = Array.isArray(p.tables) && p.tables.length ? p.tables : null;
                a = p.table === 'mix' ? (tablesMix ? pick(tablesMix) : rnd(2, 12)) : (p.table || 2);
                // `mode` : produit (défaut, historique) | facteur (« 7 × ? = 56 ») | division
                // (« 56 : 7 = ? ») | mixte (une des trois formes, le produit écrit dans les deux
                // sens). Une table se mémorise d'abord dans le sens « a × b » (CE1) ; c'est
                // en la retrouvant sous toutes ses formes qu'elle est « mémorisée » (CE2).
                const mode = ['facteur', 'division', 'mixte'].includes(p.mode) ? p.mode : 'produit';
                if (mode === 'produit') {
                    // Une table se récite de « × 1 » à « × 10 » : « × 0 » n'est enseigné nulle part
                    // en cycle 2 et sortait dans 1 tirage sur 11 (réponse 0). Dix valeurs pour dix
                    // questions : avec `Engines.unique`, une série pose la table entière, sans
                    // répétition (11 valeurs pour 10 questions laissaient « × 0 » ou « × 1 »).
                    b = rnd(1, 10);
                    return { question: `${a} × ${b} = ?`, answer: a * b, explanation: `${a} × ${b} = ${a * b}` };
                }
                b = rnd(2, 10);
                total = a * b;
                const forme = mode === 'mixte' ? pick(['produit', 'facteur', 'division']) : mode;
                if (forme === 'facteur') {
                    const manquantAGauche = Math.random() < 0.5;
                    return { question: manquantAGauche ? `? × ${a} = ${total}` : `${a} × ? = ${total}`, answer: b, explanation: `${a} × ${b} = ${total}, donc le nombre cherché est ${b}.` };
                }
                if (forme === 'division') {
                    return { question: `${total} : ${a} = ?`, answer: b, explanation: `${a} × ${b} = ${total}, donc ${total} : ${a} = ${b}.` };
                }
                return Math.random() < 0.5
                    ? { question: `${a} × ${b} = ?`, answer: total, explanation: `${a} × ${b} = ${total}` }
                    : { question: `${b} × ${a} = ?`, answer: total, explanation: `${b} × ${a} = ${total}` };
            }
            case 'complement': {
                const target = p.target || 100;
                // `multipleOf` : le nombre donné est un multiple de ce pas (dizaines entières pour
                // « 30 + ? = 100 », multiples de 5 ensuite) ; absent, n'importe quel entier.
                const pas = Number.isInteger(p.multipleOf) && p.multipleOf > 1 && p.multipleOf < target ? p.multipleOf : 1;
                const cur = pas > 1 ? rnd(1, Math.floor((target - 1) / pas)) * pas : rnd(1, target - 1);
                return { question: `${cur} + ? = ${target}`, answer: target - cur, explanation: `${cur} + ${target - cur} = ${target}, donc il manque ${target - cur}.` };
            }
            case 'decimal-place': {
                const trapMode = p.trap === true;
                const intPart = trapMode ? Engines.utils.rnd(123, 987) : Engines.utils.rnd(0, 99);
                // `decimals: 3` : trois chiffres après la virgule (le millième est un attendu du CM2) ;
                // défaut 2 (dixièmes et centièmes, CM1). En trois chiffres, le dernier n'est jamais 0 :
                // un décimal ne s'écrit pas « 4,350 ».
                const withThousandths = p.decimals === 3;
                let decPart;
                if (withThousandths) {
                    do { decPart = Engines.utils.rnd(101, 999); } while (decPart % 10 === 0);
                } else {
                    decPart = Engines.utils.rnd(11, 99);
                }
                const numberStr = `${intPart},${decPart}`;
                const targets = withThousandths ? [
                    { label: "chiffre des <b style='color:var(--color-accent-text)'>dixièmes</b>", textLabel: "chiffre des dixièmes", ans: Math.floor(decPart / 100) },
                    { label: "chiffre des <b style='color:var(--color-accent-text)'>centièmes</b>", textLabel: "chiffre des centièmes", ans: Math.floor(decPart / 10) % 10 },
                    { label: "chiffre des <b style='color:var(--color-accent-text)'>millièmes</b>", textLabel: "chiffre des millièmes", ans: decPart % 10 }
                ] : [
                    { label: "chiffre des <b style='color:var(--color-accent-text)'>dixièmes</b>", textLabel: "chiffre des dixièmes", ans: Math.floor(decPart / 10) },
                    { label: "chiffre des <b style='color:var(--color-accent-text)'>centièmes</b>", textLabel: "chiffre des centièmes", ans: decPart % 10 }
                ];
                if (trapMode) {
                    targets.push(
                        { label: "chiffre des <b>dizaines</b>", textLabel: "chiffre des dizaines", ans: Math.floor(intPart / 10) % 10 },
                        { label: "chiffre des <b>centaines</b>", textLabel: "chiffre des centaines", ans: Math.floor(intPart / 100) % 10 }
                    );
                }
                const t = Engines.utils.pick(targets);
                return {
                    question: `<div style="font-size:3rem; font-weight:bold; letter-spacing:2px;">${numberStr}</div><div class="small-question" style="margin-top:10px;">Quel est le ${t.label} ?</div>`,
                    answer: t.ans,
                    inputType: 'numeric',
                    explanation: `Dans ${numberStr}, le ${t.textLabel} est ${t.ans}.`
                };
            }
            case 'dictée-nombres': {
                const nBig = rnd(p.min || 1000, p.max || 1000000);
                return { question: `<span class="small-question">Écris en chiffres :<br><b>${numberToFrench(nBig)}</b></span>`, answer: nBig, explanation: `${numberToFrench(nBig)} s'écrit ${nBig}.` };
            }
            case 'calc-mental':
                if (p.operator === "/") {
                    const ops = p.operands?.length ? p.operands : [2, 5, 10];
                    const diviseur = pick(ops);
                    // `range` borne le QUOTIENT, donc indirectement la taille du
                    // dividende : c'est ce qui permet de calibrer un même
                    // exercice de division par niveau. Défaut 5-50 inchangé.
                    // `decimal: true` : `range` borne alors le DIVIDENDE, qui n'est jamais un multiple du diviseur,
                    // et le quotient est un décimal exact écrit avec une virgule (45 : 10 = 4,5).
                    if (p.decimal === true) {
                        let dividende;
                        do { dividende = rnd(p.range?.[0] || 11, p.range?.[1] || 999); } while (dividende % diviseur === 0);
                        const quotient = (dividende / diviseur).toString().replace('.', ',');
                        return {
                            question: `${dividende} : ${diviseur} = ?`,
                            answer: quotient,
                            explanation: `${dividende} : ${diviseur} = ${quotient} : diviser par ${diviseur}, c'est décaler la virgule de ${String(diviseur).length - 1} rang${diviseur > 10 ? 's' : ''} vers la gauche.`
                        };
                    }
                    const ans = rnd(p.range?.[0] || 5, p.range?.[1] || 50);
                    return { question: `${ans * diviseur} : ${diviseur} = ?`, answer: ans, explanation: `${ans * diviseur} : ${diviseur} = ${ans}` };
                }
                // + et - tirent LES DEUX opérandes dans `range`, contrairement à
                // add-simple (qui tire une somme puis la découpe, d'où ~20 % de
                // tirages triviaux du type « 3 + 74 » sur des bornes CM2) et à
                // sub-simple (dont le second opérande descend jusqu'à 0).
                if (p.operator === "+") {
                    a = rnd(p.range?.[0] || 2, p.range?.[1] || 10);
                    b = rnd(p.range?.[0] || 2, p.range?.[1] || 10);
                    return { question: `${a} + ${b} = ?`, answer: a + b, explanation: `${a} + ${b} = ${a + b}` };
                }
                if (p.operator === "-") {
                    const x = rnd(p.range?.[0] || 2, p.range?.[1] || 10);
                    let y = rnd(p.range?.[0] || 2, p.range?.[1] || 10);
                    // « 91 − 91 » n'est pas un calcul : on retire tant que les deux nombres sont égaux (si la plage le permet).
                    for (let essai = 0; essai < 20 && y === x && (p.range?.[1] || 10) > (p.range?.[0] || 2); essai++) y = rnd(p.range?.[0] || 2, p.range?.[1] || 10);
                    // Le plus grand passe devant : jamais de résultat négatif,
                    // hors programme à l'école élémentaire.
                    a = Math.max(x, y);
                    b = Math.min(x, y);
                    return { question: `${a} - ${b} = ?`, answer: a - b, explanation: `${a} - ${b} = ${a - b}` };
                }
                a = rnd(p.range?.[0] || 2, p.range?.[1] || 10);
                // `operands` fournit les multiplicateurs quand ils doivent être
                // choisis dans une liste (×10, ×100, ×1000) plutôt que tirés
                // entre 2 et 10 — même rôle que pour la division. Absent, le
                // comportement historique est inchangé.
                b = p.operands?.length ? pick(p.operands) : rnd(2, 10);
                return { question: `${a} × ${b} = ?`, answer: a * b, explanation: `${a} × ${b} = ${a * b}` };
            case 'oiseau-math': {
                a = rnd(p.min || 1, p.max || 10);
                b = rnd(p.min || 1, p.max || 10);
                const res = a + b;
                return { isVisual: true, visualType: 'bird', inputType: 'qcm', data: { question: `${a} + ${b}`, choices: shuffle([res, res + 1, res - 1]), duration: p.vitesse || 8 }, answer: res, explanation: `${a} + ${b} = ${res}` };
            }
            case 'cibles': {
                const zones = p.zones?.length ? p.zones : [10, 50, 100];
                const touches = [];
                for (let i = 0; i < (p.nbFleches || 3); i++) {
                    const val = pick(zones);
                    touches.push({ val, angle: (i * (360 / (p.nbFleches || 3)) + rnd(0, 20)) * (Math.PI / 180) });
                }
                const totalScore = touches.reduce((acc, item) => acc + item.val, 0);
                return { isVisual: true, visualType: p.skin === 'money' ? 'money' : 'target', data: { zonesDefinitions: zones, hits: touches, caption: p.skin === 'money' ? undefined : 'Additionne les points des flèches.' }, answer: totalScore, explanation: `${touches.map(t => t.val).join(' + ')} = ${totalScore}` };
            }
            case 'half': {
                // min/max bornent la MOITIÉ demandée (ex: min 5, max 25 → moitié de 10 à 50)
                const pair = rnd(p.min || 10, p.max || 100) * 2;
                return { question: `Moitié de ${pair} ?`, answer: pair / 2, explanation: `La moitié de ${pair} est ${pair / 2}, car ${pair / 2} + ${pair / 2} = ${pair}.` };
            }
            case 'double': {
                const base = rnd(p.min || 5, p.max || 50);
                return { question: `Double de ${base} ?`, answer: base * 2, explanation: `Le double de ${base} est ${base * 2}, car ${base} + ${base} = ${base * 2}.` };
            }
            case 'division-simple': {
                // `divisors` (liste) et `quotient` ([min, max]) : défaut historique = diviseur 2-9, quotient 2-10.
                b = Array.isArray(p.divisors) && p.divisors.length ? pick(p.divisors) : rnd(2, 9);
                total = Array.isArray(p.quotient) ? rnd(p.quotient[0], p.quotient[1]) : rnd(2, 10);
                a = b * total;
                return { question: `${a} : ${b} = ?`, answer: total, explanation: `${a} : ${b} = ${total}, car ${b} × ${total} = ${a}.` };
            }
            case 'division-reste': {
                // `divisors`, `quotient` : mêmes bornes optionnelles ; `ask: 'reste'` demande le reste (défaut : le quotient).
                const diviseur = Array.isArray(p.divisors) && p.divisors.length ? pick(p.divisors) : rnd(3, 9);
                const quotient = Array.isArray(p.quotient) ? rnd(p.quotient[0], p.quotient[1]) : rnd(2, 9);
                const reste = rnd(1, diviseur - 1);
                const dividende = (diviseur * quotient) + reste;
                if (p.ask === 'reste') {
                    return { question: `<span class="small-question">Quel est le reste de la division de <b>${dividende}</b> par <b>${diviseur}</b> ?</span>`, answer: reste, explanation: `${diviseur} × ${quotient} = ${dividende - reste} et ${dividende} - ${dividende - reste} = ${reste} : le reste est ${reste}, plus petit que ${diviseur}.` };
                }
                return { question: `<span class="small-question">Dans <b>${dividende}</b>,<br>combien de fois <b>${diviseur}</b> ?</span>`, answer: quotient, explanation: `${diviseur} × ${quotient} = ${dividende - reste}, et il reste ${reste} (${dividende} - ${dividende - reste} = ${reste}).` };
            }
            case 'proportionnalite': {
                const contexts = p.contexts || [
                    { item: 'pommes', unit: '€', label: 'pommes', singular: 'pomme' },
                    { item: 'œufs', unit: '€', label: 'œufs', singular: 'œuf' },
                    { item: 'bonbons', unit: '€', label: 'bonbons', singular: 'bonbon' },
                    { item: 'litres de jus', unit: '€', label: 'litres', singular: 'litre' }
                ];
                const rawCtx = pick(contexts);
                const ctx = {
                    ...rawCtx,
                    label: SecurityUtils.escapeHtml((rawCtx.label || '').toString()),
                    singular: SecurityUtils.escapeHtml((rawCtx.singular || rawCtx.label || '').toString()),
                    unit: SecurityUtils.escapeHtml((rawCtx.unit || '').toString())
                };
                const coef = rnd(2, p.maxCoef || 5);
                const baseQty = rnd(1, p.maxBase || 6);
                const basePrix = rnd(1, p.maxBase || 6);
                const qty2 = baseQty * coef;
                const prix2 = basePrix * coef;
                const askPrix = Math.random() > 0.5;
                // « Pour 1 pomme » (singulier) et « combien d'œufs » (élision) : l'énoncé généré
                // accorde le libellé avec la quantité et élide « de » devant une voyelle.
                const nom = (n) => (n === 1 ? ctx.singular : ctx.label);
                const deMot = deElide;
                // « combien de € » se lit mal : le prix en euros se demande en toutes lettres.
                const uniteMot = ctx.unit === '€' ? 'euros' : ctx.unit;
                const question = askPrix
                    ? `Pour ${baseQty} ${nom(baseQty)}, c'est ${basePrix} ${ctx.unit}.<br>Pour ${qty2} ${nom(qty2)}, combien ${deMot(uniteMot)} ?`
                    : `${basePrix} ${ctx.unit} pour ${baseQty} ${nom(baseQty)}.<br>${prix2} ${ctx.unit} pour combien ${deMot(nom(qty2))} ?`;
                const propExplanation = askPrix
                    ? `${qty2} ${nom(qty2)}, c'est ${coef} fois plus que ${baseQty} : ${basePrix} × ${coef} = ${prix2} ${ctx.unit}.`
                    : `${prix2} ${ctx.unit}, c'est ${coef} fois plus que ${basePrix} : ${baseQty} × ${coef} = ${qty2} ${nom(qty2)}.`;
                return { question: `<span class="small-question">${question}</span>`, answer: askPrix ? prix2 : qty2, inputType: 'numeric', explanation: propExplanation };
            }
            case 'pourcentage': {
                const pourcentages = p.values || [10, 20, 25, 50];
                const pct = pick(pourcentages);
                const steps = [4, 5, 10, 20];
                const step = steps.find(s => (100 / pct) % 1 === 0 && s % (100 / pct) === 0) || (100 / pct);
                // `minMultiple` écarte les bases triviales (« 20 % de 10 ») : la base vaut multiple × pas.
                const minMult = Math.min(Math.max(1, Number(p.minMultiple) || 1), p.maxMultiple || 10);
                const base = rnd(minMult, p.maxMultiple || 10) * step;
                const result = (base * pct) / 100;
                return { question: `<span class="small-question">${pct} % de ${base} = ?</span>`, answer: result, inputType: 'numeric', explanation: `${pct} % de ${base} = (${base} × ${pct}) ÷ 100 = ${result}.` };
            }
            case 'aire-rectangle': {
                let longueur = rnd(2, p.max || 12);
                let largeur = rnd(2, p.max || 12);
                // Un « rectangle » à deux côtés égaux est un carré : on le redessine.
                if ((p.max || 12) >= 3) { while (largeur === longueur) largeur = rnd(2, p.max || 12); }
                // La longueur est toujours le plus grand des deux côtés.
                if (largeur > longueur) [longueur, largeur] = [largeur, longueur];
                return { question: `<span class="small-question">Un rectangle mesure ${longueur} cm de longueur et ${largeur} cm de largeur.<br>Quelle est son aire (en cm²) ?</span>`, answer: longueur * largeur, inputType: 'numeric', explanation: `L'aire d'un rectangle = longueur × largeur = ${longueur} × ${largeur} = ${longueur * largeur} cm².` };
            }
            case 'volume-pave': {
                const cotes = [rnd(2, p.max || 6), rnd(2, p.max || 6)];
                const longueur = Math.max(...cotes);
                const largeur = Math.min(...cotes);
                const hauteur = rnd(2, p.max || 6);
                return { question: `<span class="small-question">Un pavé droit mesure ${longueur} cm de longueur, ${largeur} cm de largeur et ${hauteur} cm de hauteur.<br>Quel est son volume (en cm³) ?</span>`, answer: longueur * largeur * hauteur, inputType: 'numeric', explanation: `Le volume d'un pavé droit = longueur × largeur × hauteur = ${longueur} × ${largeur} × ${hauteur} = ${longueur * largeur * hauteur} cm³.` };
            }
            case 'echelle': {
                const echelle = pick(p.echelles || [50, 100, 200, 1000]);
                const step = Math.max(1, Math.round(100 / echelle) || 1);
                const planCm = rnd(1, 9) * step;
                const reelM = (planCm * echelle) / 100;
                return { question: `<span class="small-question">Sur un plan à l'échelle 1/${echelle},<br>${planCm} cm représente combien de mètres dans la réalité ?</span>`, answer: reelM, inputType: 'numeric', explanation: `${planCm} cm × ${echelle} = ${planCm * echelle} cm dans la réalité, soit ${reelM} m.` };
            }
            case 'vitesse': {
                const vitesses = p.vitesses || [30, 40, 50, 60, 80, 90, 100];
                const vitesse = pick(vitesses);
                const heures = rnd(1, p.maxHeures || 4);
                const distance = vitesse * heures;
                const askDistance = Math.random() > 0.5;
                const question = askDistance
                    ? `Une voiture roule à ${vitesse} km/h pendant ${heures} h.<br>Quelle distance parcourt-elle (en km) ?`
                    : `Une voiture roule à ${vitesse} km/h et parcourt ${distance} km.<br>Combien de temps roule-t-elle (en h) ?`;
                const vitesseExplanation = askDistance
                    ? `distance = vitesse × temps = ${vitesse} × ${heures} = ${distance} km.`
                    : `temps = distance ÷ vitesse = ${distance} ÷ ${vitesse} = ${heures} h.`;
                return { question: `<span class="small-question">${question}</span>`, answer: askDistance ? distance : heures, inputType: 'numeric', explanation: vitesseExplanation };
            }
            case 'division-posed': {
                const level = p.level || 1;
                let d_divisor, d_dividend;
                if (level === 1) {
                    d_divisor = rnd(3, 9);
                    d_dividend = rnd(50, 900);
                } else if (level === 2) {
                    d_divisor = rnd(12, 25);
                    d_dividend = rnd(200, 2000);
                } else {
                    d_divisor = rnd(15, 99);
                    d_dividend = rnd(500, 9999);
                }
                // `divisors` (liste) et `dividend` ([min, max]) recalibrent le niveau : « 20 à 99
                // divisé par 2, 3, 4 ou 5 » au CE2 (division par un chiffre simple), « 1 000 à
                // 9 999 divisé par un chiffre » en défi de CM1. Absents, le niveau décide.
                if (Array.isArray(p.divisors) && p.divisors.length) d_divisor = pick(p.divisors);
                if (Array.isArray(p.dividend) && p.dividend.length === 2) d_dividend = rnd(p.dividend[0], p.dividend[1]);
                const askRemainder = p.ask === 'reste';
                // Un exercice qui demande « ce qu'il reste » ne doit pas poser une division exacte
                // (10 tirages sur 40 avaient pour réponse 0) : on décale le dividende d'une unité,
                // dans ses bornes, ce qui donne un reste de 1 (ou de diviseur - 1 vers le bas).
                if (askRemainder && d_dividend % d_divisor === 0) {
                    const borneHaute = Array.isArray(p.dividend) && p.dividend.length === 2 ? p.dividend[1] : (level === 1 ? 900 : (level === 2 ? 2000 : 9999));
                    d_dividend += d_dividend + 1 <= borneHaute ? 1 : -1;
                }
                const d_q = Math.floor(d_dividend / d_divisor);
                const d_r = d_dividend % d_divisor;
                const divExplanation = d_r === 0
                    ? `${d_dividend} : ${d_divisor} : le quotient est ${d_q}, car ${d_divisor} × ${d_q} = ${d_dividend}. Il ne reste rien.`
                    : `${d_dividend} : ${d_divisor} : le quotient entier est ${d_q} (${d_divisor} × ${d_q} = ${d_divisor * d_q}) et il reste ${d_r}. On ne met pas de virgule.`;
                // « 502 : 4 » n'est pas exact (125,5) : sans le mot « entier », rien n'explique à
                // l'enfant pourquoi on attend 125. Le rappel dit quoi chercher, sans virgule.
                const quotientQuestion = `Quel est le quotient entier ?<span class="instruction-hint">Combien de fois ${d_divisor} dans ${d_dividend} ? Sans virgule.</span>`;
                return { question: askRemainder ? "Quel est le reste ?" : quotientQuestion, answer: askRemainder ? d_r : d_q, isVisual: true, visualType: 'division', inputType: 'numeric', data: { dividend: d_dividend, divisor: d_divisor, askRemainder }, explanation: divExplanation };
            }
            case 'operation-posed': {
                const level = p.level || 1;
                const operator = p.operator || 'add';
                // decimals : opérandes toujours des entiers bruts (mêmes tables rnd()
                // ci-dessous, decimals=0 ou absent = comportement historique inchangé
                // au bit près), simplement réinterprétés comme valeur × 10^decimals au
                // formatage (formatScaled). Jamais de flottant JS : ça évite tout
                // risque de précision et garde add/sub/mult exacts sur des entiers.
                const decimals = [0, 1, 2].includes(p.decimals) ? p.decimals : 0;
                let opA, opB;
                // `mixed: true` (décimaux au centième, add/sub) : le premier terme n'a parfois qu'un chiffre
                // après la virgule (« 12,4 + 7,35 ») : il faut le compléter par un zéro avant de poser,
                // comme l'enseigne la leçon. `aDecimals` dit combien de décimales sont affichées.
                let aDecimals = decimals;
                const tirerOperandes = () => {
                    if (operator === 'add') {
                        // niveaux 4 et 5 : nombres de 5 et de 6 chiffres (défis du CM2)
                        if (level === 1) { opA = rnd(10, 99); opB = rnd(10, 99); }
                        else if (level === 2) { opA = rnd(100, 999); opB = rnd(100, 999); }
                        else if (level === 4) { opA = rnd(10000, 99999); opB = rnd(10000, 99999); }
                        else if (level === 5) { opA = rnd(100000, 999999); opB = rnd(100000, 999999); }
                        else { opA = rnd(1000, 9999); opB = rnd(1000, 9999); }
                        // `maxResult` (optionnel) plafonne la SOMME : « Addition posée
                        // jusqu'à 1000 » tirait deux nombres de 100 à 999, donc la
                        // moitié des sommes dépassaient 1000 (jusqu'à 1 998). On garde
                        // les bornes du niveau pour chaque opérande et on resserre
                        // seulement le second. Sans ce paramètre, rien ne change au
                        // bit près (CE2 et CM1 utilisent ce même niveau 2). Ignoré s'il
                        // est trop petit pour laisser un choix au niveau demandé.
                        const minOp = [10, 100, 1000, 10000, 100000][level - 1] || 1000;
                        const maxOp = [99, 999, 9999, 99999, 999999][level - 1] || 9999;
                        const maxResult = Number(p.maxResult);
                        if (Number.isInteger(maxResult) && maxResult >= 2 * minOp) {
                            opA = rnd(minOp, Math.min(maxOp, maxResult - minOp));
                            opB = rnd(minOp, Math.min(maxOp, maxResult - opA));
                        }
                    } else if (operator === 'sub') {
                        if (level === 1) { opA = rnd(20, 99); opB = rnd(10, opA - 1); }
                        else if (level === 2) { opA = rnd(200, 999); opB = rnd(100, opA - 1); }
                        else if (level === 4) { opA = rnd(20000, 99999); opB = rnd(10000, opA - 1); }
                        else if (level === 5) { opA = rnd(200000, 999999); opB = rnd(100000, opA - 1); }
                        else { opA = rnd(2000, 9999); opB = rnd(1000, opA - 1); }
                    } else {
                        if (level === 1) { opA = rnd(11, 99); opB = rnd(2, 9); }
                        else if (level === 2) { opA = rnd(11, 99); opB = rnd(11, 99); }
                        else { opA = rnd(100, 999); opB = rnd(11, 99); }
                    }
                };
                const tirerOperandesMixtes = () => {
                    // Un terme décimal à zéro final (« 273,0 », « 8,0 × 7 ») est un entier déguisé :
                    // on tire de nouveau. Seul le terme volontairement raccourci par `mixed` y échappe.
                    for (let essai = 0; essai < 50; essai++) {
                        tirerOperandes();
                        aDecimals = decimals;
                        if (p.mixed === true && decimals === 2 && operator !== 'mult' && rnd(0, 1) === 1) {
                            const arrondi = Math.floor(opA / 10) * 10;
                            if (operator === 'add' || arrondi > opB) { opA = arrondi; aDecimals = 1; }
                        }
                        const zeroFinal = decimals > 0 && ((aDecimals === decimals && opA % 10 === 0) || (operator !== 'mult' && opB % 10 === 0));
                        if (!zeroFinal) break;
                    }
                };
                tirerOperandesMixtes();
                // `carry: true` : l'énoncé annonce « avec retenue » ; sans cette garantie, un tirage
                // pouvait n'avoir ni retenue ni emprunt à poser. On retire les opérandes jusqu'à ce
                // qu'une colonne déborde (addition : somme des deux chiffres ≥ 10) ou emprunte
                // (soustraction : chiffre du haut < chiffre du bas).
                if (p.carry === true && operator !== 'mult') {
                    const aUneRetenue = (x, y) => {
                        let u = x, v = y;
                        while (u > 0 || v > 0) {
                            const du = u % 10, dv = v % 10;
                            if (operator === 'add' ? du + dv >= 10 : du < dv) return true;
                            u = Math.floor(u / 10);
                            v = Math.floor(v / 10);
                        }
                        return false;
                    };
                    for (let essai = 0; essai < 200 && !aUneRetenue(opA, opB); essai++) tirerOperandesMixtes();
                }
                const result = operator === 'add' ? opA + opB : (operator === 'sub' ? opA - opB : opA * opB);
                const opSymbol = operator === 'add' ? '+' : (operator === 'sub' ? '-' : '×');
                // Met une valeur entière à l'échelle en chaîne virgule (jamais un
                // point) : indispensable pour `answer`, standardize() (engines-core.js)
                // fait juste answer.toString() sinon un flottant produirait un point
                // qui ne matcherait jamais une saisie clavier virgule.
                const formatScaled = (value) => {
                    const str = value.toString();
                    if (decimals === 0) return str;
                    const padded = str.padStart(decimals + 1, '0');
                    return `${padded.slice(0, -decimals)},${padded.slice(-decimals)}`;
                };
                const opExplanation = operator === 'add'
                    ? `${formatScaled(opA)} + ${formatScaled(opB)} = ${formatScaled(result)} (pense aux retenues quand une colonne dépasse 9).`
                    : operator === 'sub'
                        ? `${formatScaled(opA)} - ${formatScaled(opB)} = ${formatScaled(result)} (pense aux emprunts quand le chiffre du haut est plus petit).`
                        : `${formatScaled(opA)} × ${opB} = ${formatScaled(result)}.`;
                return {
                    question: "Quel est le résultat ?",
                    answer: formatScaled(result),
                    isVisual: true,
                    visualType: 'operationPosed',
                    inputType: 'numeric',
                    // `showCarries: false` : la ligne des retenues (ou emprunts) n'est pas dessinée, c'est à l'enfant de les repérer.
                    data: { a: opA, b: opB, operator, operatorSymbol: opSymbol, decimals, aDecimals, showCarries: p.showCarries !== false },
                    explanation: opExplanation
                };
            }
            case 'place-value': {
                const digitCount = p.digitCount || 4;
                const minValue = Math.pow(10, digitCount - 1);
                const maxValue = Math.pow(10, digitCount) - 1;
                const value = rnd(p.min || minValue, p.max || maxValue);
                const valueStr = value.toString();
                // Groupage par classes de trois chiffres, séparées d'une espace
                // insécable : c'est la convention scolaire française, et c'est
                // déjà celle des leçons (cm1-lesson-position-valeur-grands-nombres
                // écrit « 452 318 », cm1-lesson-classe-millions « 4 235 178 »).
                // Sans ça l'exercice affichait « 452318 », en contradiction avec
                // sa propre leçon — et illisible à 7 rangs ou plus. Seul
                // l'AFFICHAGE est groupé : `answer` reste un nombre nu, comparé
                // tel quel par App.validateAnswer.
                const groupDigits = (n) => {
                    const s = n.toString();
                    return s.length >= 5 ? s.replace(/\B(?=(\d{3})+$)/g, ' ') : s;
                };
                const shown = groupDigits(value);
                // Couvre jusqu'au milliard (10 rangs, digitCount max borné à 10
                // par les 2 validateurs). Au-delà, le repli `position N` ci-dessous
                // afficherait un libellé non pédagogique : il ne doit jamais être
                // atteint par du contenu valide, il ne reste que par prudence.
                const placeNames = ['unités', 'dizaines', 'centaines', 'milliers', 'dizaines de milliers', 'centaines de milliers', 'millions', 'dizaines de millions', 'centaines de millions', 'milliards'];
                const askMode = p.ask || 'digit';
                const positionsAvailable = valueStr.length;
                const askValue = askMode === 'value';
                let posFromRight = rnd(0, positionsAvailable - 1);
                if (askValue) {
                    // « Quelle est la valeur du chiffre des … ? » : un chiffre 0 vaut 0, la question
                    // n'enseigne rien (18 % des tirages d'un nombre à 7 chiffres). On ne demande la
                    // valeur que d'un chiffre non nul.
                    const nonNuls = [];
                    for (let k = 0; k < positionsAvailable; k++) if (valueStr[positionsAvailable - 1 - k] !== '0') nonNuls.push(k);
                    if (nonNuls.length) posFromRight = pick(nonNuls);
                }
                const posFromLeft = positionsAvailable - 1 - posFromRight;
                const digit = Number(valueStr[posFromLeft]);
                const placeName = placeNames[posFromRight] || `position ${posFromRight}`;
                const placeVal = digit * Math.pow(10, posFromRight);
                // `pvQuestion` a été retiré : il construisait une seconde version
                // de l'énoncé (« Dans <b>452318</b>, ... ») que rien ne lisait —
                // vérifié, une seule occurrence dans tout js/. La laisser aurait
                // signifié maintenir deux formats d'affichage divergents.
                const pvExplanation = askValue
                    ? `Dans ${shown}, le chiffre des ${placeName} est ${digit}, ce qui représente ${groupDigits(placeVal)}.`
                    : `Dans ${shown}, le chiffre des ${placeName} est ${digit}.`;
                return {
                    question: `<div style="font-size:min(2.6rem, ${Math.round(130 / (shown.length + 2))}vw); font-size:min(2.6rem, ${Math.round(130 / (shown.length + 2))}cqi); font-weight:bold; letter-spacing:2px;">${shown}</div><div class="small-question" style="margin-top:10px;">${askValue ? `Quelle est la valeur du chiffre des ${placeName} ?` : `Quel est le chiffre des ${placeName} ?`}</div>`,
                    answer: askValue ? placeVal : digit,
                    inputType: 'numeric',
                    explanation: pvExplanation
                };
            }
            case 'bar-chart-read': {
                const themes = p.themes || [
                    { unit: 'fruits récoltés', labels: ['Pommes', 'Poires', 'Cerises', 'Prunes'] },
                    { unit: 'livres lus', labels: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'] },
                    { unit: 'buts marqués', labels: ['Équipe A', 'Équipe B', 'Équipe C', 'Équipe D'] },
                    { unit: 'élèves présents', labels: ['CP', 'CE1', 'CE2', 'CM1', 'CM2'] }
                ];
                const theme = pick(themes);
                const barCount = Math.max(3, Math.min(theme.labels.length, p.maxBars || theme.labels.length));
                const labels = pickInOrder(theme.labels, barCount);
                // maxVal doit pouvoir fournir au moins barCount valeurs
                // distinctes dans [1, maxVal], sinon on l'élève au minimum
                // nécessaire (évite tout risque de génération bloquante).
                const maxVal = Math.max(p.maxValue || 20, barCount);

                // Valeurs distinctes piochées par mélange (pas de boucle de
                // retirage) pour qu'un maximum/minimum soit toujours sans
                // ambiguïté : deux barres égales rendraient "la plus grande ?"
                // sans réponse unique.
                const values = shuffle(Array.from({ length: maxVal }, (_, i) => i + 1)).slice(0, barCount);

                const bars = labels.map((label, i) => ({ label, value: values[i] }));
                const total = values.reduce((a, b) => a + b, 0);
                const maxBar = bars.reduce((best, b) => (b.value > best.value ? b : best), bars[0]);
                const minBar = bars.reduce((best, b) => (b.value < best.value ? b : best), bars[0]);

                const questionKinds = p.questionKinds || ['max', 'min', 'value', 'total', 'difference'];
                const kind = pick(questionKinds);

                let question, answer, choices, explanation;
                // « de » s'élide devant une voyelle : « le plus d'élèves présents ».
                const deUnite = deElide(theme.unit);
                if (kind === 'max') {
                    question = `Quelle barre a le plus ${deUnite} ?`;
                    answer = maxBar.label;
                    choices = shuffle([maxBar.label, ...shuffle(bars.filter(b => b !== maxBar)).slice(0, 2).map(b => b.label)]);
                    explanation = `${maxBar.label} a la plus grande valeur : ${maxBar.value}.`;
                } else if (kind === 'min') {
                    question = `Quelle barre a le moins ${deUnite} ?`;
                    answer = minBar.label;
                    choices = shuffle([minBar.label, ...shuffle(bars.filter(b => b !== minBar)).slice(0, 2).map(b => b.label)]);
                    explanation = `${minBar.label} a la plus petite valeur : ${minBar.value}.`;
                } else if (kind === 'value') {
                    const target = pick(bars);
                    question = `Combien ${deUnite} pour « ${target.label} » ?`;
                    answer = target.value;
                    explanation = `La barre « ${target.label} » indique ${target.value}.`;
                } else if (kind === 'total') {
                    question = `Quel est le total ${deUnite} ?`;
                    answer = total;
                    explanation = `${values.join(' + ')} = ${total}.`;
                } else {
                    question = `Quelle est la différence entre « ${maxBar.label} » et « ${minBar.label} » ?`;
                    answer = maxBar.value - minBar.value;
                    explanation = `${maxBar.value} - ${minBar.value} = ${maxBar.value - minBar.value}.`;
                }

                const isNumeric = typeof answer === 'number';
                return {
                    question: SecurityUtils.escapeHtml(question),
                    answer: answer.toString(),
                    inputType: isNumeric ? 'numeric' : 'qcm',
                    isVisual: true,
                    visualType: 'barChart',
                    data: { bars, unit: theme.unit, choices: isNumeric ? undefined : choices },
                    explanation
                };
            }
            case 'data-table-read': {
                const themes = p.themes || [
                    { unit: 'fruits vendus', rowLabels: ['Pommes', 'Poires', 'Bananes', 'Oranges'], colLabels: ['Lundi', 'Mardi', 'Mercredi'] },
                    { unit: 'livres empruntés', rowLabels: ['CE2', 'CM1', 'CM2'], colLabels: ['Janvier', 'Février', 'Mars'] },
                    { unit: 'points marqués', rowLabels: ['Équipe A', 'Équipe B', 'Équipe C'], colLabels: ['Match 1', 'Match 2'] },
                    { unit: 'entrées au musée', rowLabels: ['Enfants', 'Adultes', 'Seniors', 'Groupes'], colLabels: ['Samedi', 'Dimanche'] }
                ];
                const theme = pick(themes);
                const rowCount = Math.max(3, Math.min(theme.rowLabels.length, p.maxRows || theme.rowLabels.length));
                const colCount = Math.max(2, Math.min(theme.colLabels.length, p.maxCols || theme.colLabels.length));
                const rowLabels = pickInOrder(theme.rowLabels, rowCount);
                const colLabels = pickInOrder(theme.colLabels, colCount);
                const maxCell = p.maxValue || 20;

                // Grille de valeurs (avec répétitions possibles d'une cellule à
                // l'autre : contrairement au diagramme en barres, ici on compare
                // des cellules identifiées par (ligne, colonne), donc deux
                // cellules égales ne créent pas d'ambiguïté de question).
                const grid = rowLabels.map(() => colLabels.map(() => rnd(1, maxCell)));

                const rowTotals = grid.map((row) => row.reduce((a, b) => a + b, 0));
                const colTotals = colLabels.map((_, c) => grid.reduce((sum, row) => sum + row[c], 0));

                const questionKinds = p.questionKinds || ['cell', 'row-total', 'col-total', 'compare'];
                const kind = pick(questionKinds);

                let question, answer, explanation;
                if (kind === 'cell') {
                    const r = rnd(0, rowCount - 1);
                    const c = rnd(0, colCount - 1);
                    question = `Dans le tableau, combien ${deElide(theme.unit)} pour « ${rowLabels[r]} » à « ${colLabels[c]} » ?`;
                    answer = grid[r][c];
                    explanation = `La case « ${rowLabels[r]} » / « ${colLabels[c]} » indique ${grid[r][c]}.`;
                } else if (kind === 'row-total') {
                    const r = rnd(0, rowCount - 1);
                    question = `Quel est le total de la ligne « ${rowLabels[r]} » ?`;
                    answer = rowTotals[r];
                    explanation = `${grid[r].join(' + ')} = ${rowTotals[r]}.`;
                } else if (kind === 'col-total') {
                    const c = rnd(0, colCount - 1);
                    question = `Quel est le total de la colonne « ${colLabels[c]} » ?`;
                    answer = colTotals[c];
                    explanation = `${grid.map((row) => row[c]).join(' + ')} = ${colTotals[c]}.`;
                } else {
                    const r1 = rnd(0, rowCount - 1);
                    let r2 = rnd(0, rowCount - 1);
                    if (r2 === r1) r2 = (r1 + 1) % rowCount;
                    const c = rnd(0, colCount - 1);
                    const v1 = grid[r1][c];
                    const v2 = grid[r2][c];
                    if (v1 === v2) {
                        // Repli déterministe sur une question de cellule pour
                        // éviter une comparaison sans réponse unique.
                        question = `Dans le tableau, combien ${deElide(theme.unit)} pour « ${rowLabels[r1]} » à « ${colLabels[c]} » ?`;
                        answer = v1;
                        explanation = `La case « ${rowLabels[r1]} » / « ${colLabels[c]} » indique ${v1}.`;
                    } else {
                        const winner = v1 > v2 ? rowLabels[r1] : rowLabels[r2];
                        question = `Pour « ${colLabels[c]} », qui a le plus ${deElide(theme.unit)} : « ${rowLabels[r1]} » ou « ${rowLabels[r2]} » ?`;
                        answer = winner;
                        explanation = `« ${rowLabels[r1]} » = ${v1}, « ${rowLabels[r2]} » = ${v2}, donc « ${winner} » a le plus.`;
                    }
                }

                const isNumeric = typeof answer === 'number';
                const choices = isNumeric ? undefined : shuffle([answer, ...rowLabels.filter((l) => l !== answer)].slice(0, Math.min(3, rowLabels.length)));
                return {
                    question: SecurityUtils.escapeHtml(question),
                    answer: answer.toString(),
                    inputType: isNumeric ? 'numeric' : 'qcm',
                    isVisual: true,
                    visualType: 'dataTable',
                    data: { rowLabels, colLabels, grid, unit: theme.unit, choices },
                    explanation
                };
            }
            case 'pie-chart-read': {
                const themes = p.themes || [
                    { unit: 'des dépenses du mois', labels: ['Loisirs', 'Nourriture', 'Transport', 'Épargne'] },
                    { unit: 'des élèves de la classe', labels: ['Vélo', 'Bus', 'À pied', 'Voiture'] },
                    { unit: 'des fruits du panier', labels: ['Pommes', 'Bananes', 'Oranges', 'Raisins'] },
                    { unit: 'du temps libre', labels: ['Sport', 'Lecture', 'Jeux', 'Musique'] }
                ];
                const theme = pick(themes);
                // Proportions rondes et lisibles à l'œil (pas de calcul d'angle
                // exact attendu) : jeux de parts qui totalisent toujours 100.
                const partSets = p.partSets || [
                    [{ frac: 'la moitié', pct: 50 }, { frac: 'un quart', pct: 25 }, { frac: 'un quart', pct: 25 }],
                    [{ frac: 'trois quarts', pct: 75 }, { frac: 'un quart', pct: 25 }],
                    [{ frac: 'la moitié', pct: 50 }, { frac: 'un tiers', pct: 33 }, { frac: 'un sixième', pct: 17 }],
                    [{ frac: 'un quart', pct: 25 }, { frac: 'un quart', pct: 25 }, { frac: 'la moitié', pct: 50 }]
                ];
                const parts = pick(partSets);
                const labelCount = Math.min(theme.labels.length, parts.length);
                const labels = shuffle(theme.labels).slice(0, labelCount);
                const slices = parts.slice(0, labelCount).map((part, i) => ({ label: labels[i], pct: part.pct, frac: part.frac }));

                const maxSlice = slices.reduce((best, s) => (s.pct > best.pct ? s : best), slices[0]);
                const minSlice = slices.reduce((best, s) => (s.pct < best.pct ? s : best), slices[0]);
                const halfSlice = slices.find((s) => s.pct === 50);

                // « la plus petite (grande) part » n'est demandée que si elle est unique : deux parts à 25 %
                // donnaient deux réponses justes dont une seule était acceptée.
                const maxUnique = slices.filter((s) => s.pct === maxSlice.pct).length === 1;
                const minUnique = slices.filter((s) => s.pct === minSlice.pct).length === 1;
                const kindsPossibles = [maxUnique ? 'max' : null, minUnique ? 'min' : null, halfSlice ? 'half' : null].filter(Boolean);
                const questionKinds = (p.questionKinds || kindsPossibles).filter((k) => kindsPossibles.includes(k));
                const kind = pick(questionKinds.length ? questionKinds : (kindsPossibles.length ? kindsPossibles : ['max']));

                let question, answer, explanation;
                if (kind === 'max') {
                    question = `Quelle est la plus grande part ${theme.unit} ?`;
                    answer = maxSlice.label;
                    explanation = `« ${maxSlice.label} » représente ${maxSlice.frac} (${maxSlice.pct} %), la plus grande part.`;
                } else if (kind === 'min') {
                    question = `Quelle est la plus petite part ${theme.unit} ?`;
                    answer = minSlice.label;
                    explanation = `« ${minSlice.label} » représente ${minSlice.frac} (${minSlice.pct} %), la plus petite part.`;
                } else {
                    question = `Quelle part représente la moitié ${theme.unit} ?`;
                    answer = halfSlice.label;
                    explanation = `« ${halfSlice.label} » représente la moitié (50 %) du total.`;
                }

                const choices = shuffle([answer, ...slices.filter((s) => s.label !== answer).map((s) => s.label)]);
                return {
                    question: SecurityUtils.escapeHtml(question),
                    answer: answer.toString(),
                    inputType: 'qcm',
                    isVisual: true,
                    visualType: 'pieChart',
                    data: { slices, unit: theme.unit, choices },
                    explanation
                };
            }
            case 'average-compute': {
                const seriesLength = p.length || rnd(4, 5);
                const perValueMax = p.maxValue || 20;
                // Toutes les valeurs restent dans [1, maxValue] (une « note » ne dépasse pas 20) :
                // on tire la série entière et on ne garde que celles dont la somme est un
                // multiple exact de seriesLength (moyenne entière, sans décimaux).
                const somme = (liste) => liste.reduce((a, b) => a + b, 0);
                let values = [];
                for (let essai = 0; essai < 200; essai++) {
                    values = [];
                    for (let i = 0; i < seriesLength; i++) values.push(rnd(1, perValueMax));
                    if (somme(values) % seriesLength === 0) break;
                }
                if (somme(values) % seriesLength !== 0) {
                    // Repli (200 échecs de suite : quasi impossible) : on ajuste la dernière valeur.
                    const sansDerniere = somme(values.slice(0, -1));
                    const cible = Array.from({ length: perValueMax }, (_, i) => i + 1).find((v) => (sansDerniere + v) % seriesLength === 0);
                    values[values.length - 1] = cible || 1;
                }
                const sum = somme(values);
                const average = sum / seriesLength;
                const contexts = p.contexts || [
                    'notes obtenues à des contrôles',
                    'buts marqués par match',
                    'kilomètres parcourus par jour',
                    'livres lus par mois'
                ];
                const context = SecurityUtils.escapeHtml(pick(contexts).toString());
                const question = `Voici une série de ${context} : ${values.join(', ')}.<br>Quelle est la moyenne de cette série ?`;
                const explanation = `${values.join(' + ')} = ${sum}. ${sum} ÷ ${seriesLength} = ${average}.`;
                return {
                    question: `<span class="small-question">${question}</span>`,
                    answer: average.toString(),
                    inputType: 'numeric',
                    isVisual: false,
                    data: { values, context },
                    explanation
                };
            }
            default:
                return { question: "Calcul inconnu", answer: 0 };
        }
    },
    numberSpelling(p) {
        const val = Engines.utils.rnd(p.min || 0, p.max || 10);
        const frenchValue = numberToFrench(val);
        const targetMode = p.forceMode || (Math.random() > 0.5 ? 'numeric' : 'alpha');
        if (targetMode === 'numeric') {
            let sizeClass = 'number-spelling-prompt--short';
            if (frenchValue.length > 55) sizeClass = 'number-spelling-prompt--huge';
            else if (frenchValue.length > 38) sizeClass = 'number-spelling-prompt--long';
            else if (frenchValue.length > 24) sizeClass = 'number-spelling-prompt--medium';
            return { question: `<div class="number-spelling-prompt ${sizeClass}">${frenchValue}</div>`, answer: val.toString(), inputType: 'numeric', isVisual: false, explanation: `${frenchValue} s'écrit ${val}.` };
        }
        return { question: `<div class="math-formula" style="font-size:4rem;">${val}</div>`, answer: frenchValue, inputType: 'alpha', isVisual: false, data: { allowNoHyphen: !p.strict }, explanation: `${val} s'écrit « ${frenchValue} ».` };
    },
    conversion(p) {
        const { rnd, romanize } = Engines.utils;
        if (p.subtype === 'roman') {
            const val = rnd(p.min || 1, p.max || 20);
            if (Math.random() > 0.5) return { question: `<div class="math-formula">Écris <b>${val}</b> en chiffres romains</div>`, answer: romanize(val), inputType: 'roman', isVisual: false, explanation: `${val} s'écrit ${romanize(val)} en chiffres romains.` };
            const rVal = romanize(val);
            return { question: `<div class="math-formula">Quel est ce nombre ?<br><b style="font-size:3rem; font-family:'Times New Roman'">${rVal}</b></div>`, answer: val.toString(), inputType: 'numeric', isVisual: false, explanation: `${rVal} en chiffres romains, c'est ${val}.` };
        }
        if (p.subtype === 'time') {
            const showMemo = p.memo === true;
            const modesList = Array.isArray(p.modes) ? p.modes : (p.modes ? [p.modes] : ['h_to_min']);
            const mode = Engines.utils.pick(modesList);
            const isSeconds = mode.includes('sec');
            const unitBig = isSeconds ? 'min' : 'h';
            const unitSmall = isSeconds ? 's' : 'min';
            const memoText = `1 ${unitBig} = 60 ${unitSmall}`;
            let val1, val2, question, answer;
            if (mode === 'h_to_min' || mode === 'min_to_sec') {
                val1 = Engines.utils.rnd(1, 10);
                question = `${val1} ${unitBig} = ? ${unitSmall}`;
                answer = val1 * 60;
            } else if (mode === 'hmin_to_min' || mode === 'minsec_to_sec') {
                val1 = Engines.utils.rnd(1, 5);
                val2 = p.randomMinutes ? Engines.utils.rnd(1, 59) : Engines.utils.pick([10, 15, 20, 25, 30, 40, 45, 50]);
                question = `${val1} ${unitBig} ${val2} ${unitSmall} = ? ${unitSmall}`;
                answer = (val1 * 60) + val2;
            }
            return { question, answer: answer.toString(), inputType: 'numeric', isVisual: true, visualType: 'timeMemo', data: { showMemo, memoText }, explanation: `${memoText}, donc ${question.replace('?', answer.toString())}` };
        }
        if (p.subtype === 'metric') {
            const unitType = p.unitType || 'longueur';
            const unitSets = {
                longueur: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'],
                masse: ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'],
                capacite: ['kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL']
            };
            const units = unitSets[unitType];
            const factors = [1000, 100, 10, 1, 0.1, 0.01, 0.001];
            let range = p.range || [0, 6];
            // `units` restreint le tirage aux unités du programme du niveau (ex. ['kg', 'g'] au
            // CE2) : avec `range` seul, [0, 3] donnait kg, hg, dag, g et kL, hL, daL, L, donc
            // des hectolitres sous un titre « Litres et millilitres » et jamais un millilitre.
            const allowed = Array.isArray(p.units) ? p.units.map((u) => units.indexOf(u)).filter((i) => i >= 0) : [];
            const restricted = allowed.length >= 2;
            let idx1, idx2;
            if (restricted) {
                idx1 = Engines.utils.pick(allowed);
                const others = allowed.filter((i) => i !== idx1);
                const near = others.filter((i) => Math.abs(i - idx1) <= 3);
                idx2 = Engines.utils.pick(near.length ? near : others);
            } else {
                idx1 = rnd(range[0], range[1]);
                idx2 = rnd(Math.max(range[0], idx1 - 3), Math.min(range[1], idx1 + 3));
                while (idx1 === idx2) idx2 = rnd(range[0], range[1]);
            }
            const u1 = units[idx1], u2 = units[idx2], f1 = factors[idx1], f2 = factors[idx2];
            let val = idx1 < idx2 ? rnd(1, 10) : rnd(1, 9) * 1000;
            // `decimals` (1 ou 2) : la valeur de départ est un décimal (« 4,5 km = ? m »), la
            // compétence de fin de cycle 3. Vers une unité plus petite, c'est le nombre lui-même
            // (4,5 ou 2,35) ; vers une unité plus grande, un nombre dont le résultat porte 1 ou 2
            // décimales (4 500 m = 4,5 km). Deux décimales exigent au moins 2 rangs d'écart pour
            // rester un nombre entier de petites unités. Absent : entiers, comportement d'origine.
            const decimales = [1, 2].includes(p.decimals) ? p.decimals : 0;
            if (decimales > 0) {
                const ecart = Math.abs(idx1 - idx2);
                const d = decimales === 2 && (idx1 < idx2 || ecart >= 2) ? 2 : 1;
                const unites = d === 2 ? rnd(101, 999) : rnd(11, 99);
                if (idx1 < idx2) val = unites / Math.pow(10, d);
                else val = (unites * Math.pow(10, ecart)) / Math.pow(10, d);
            }
            const result = Math.round((val * (f1 / f2)) * 1000) / 1000;
            const resultStr = result.toString().replace('.', ',');
            const data = { val: decimales > 0 ? val.toString().replace('.', ',') : val, u1, u2, type: unitType };
            if (restricted) {
                // Le tableau à 7 colonnes montrerait des unités hors programme : on donne la relation.
                const big = Math.min(idx1, idx2), small = Math.max(idx1, idx2);
                const ratio = String(Math.round(factors[big] / factors[small])).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
                data.units = allowed.map((i) => units[i]);
                data.memo = `1 ${units[big]} = ${ratio} ${units[small]}`;
            }
            return { question: "Convertis :", answer: resultStr, inputType: 'numeric', isVisual: true, visualType: 'conversionTable', data, explanation: `${data.val} ${u1} = ${resultStr} ${u2}.` };
        }
        if (p.subtype === 'metric-area') {
            // Unités et facteurs LOCAUX à cette branche : l'aire progresse en x100
            // par palier (1 m² = 100 dm² = 10000 cm²), incompatible avec le tableau
            // factors partagé ci-dessus qui suppose un pas x10 uniforme.
            const areaUnits = ['m²', 'dm²', 'cm²', 'mm²'];
            const areaFactors = [1, 0.01, 0.0001, 0.000001];
            let range = p.range || [0, 3];
            const idx1 = rnd(range[0], range[1]);
            let idx2 = rnd(Math.max(range[0], idx1 - 2), Math.min(range[1], idx1 + 2));
            while (idx1 === idx2) idx2 = rnd(range[0], range[1]);
            const u1 = areaUnits[idx1], u2 = areaUnits[idx2];
            const f1 = areaFactors[idx1], f2 = areaFactors[idx2];
            const goingFiner = idx1 < idx2;
            const steps = Math.abs(idx2 - idx1);
            const val = goingFiner ? rnd(1, 20) : rnd(1, 9) * Math.pow(100, steps === 0 ? 0 : 1);
            const result = Math.round((val * (f1 / f2)) * 1000000) / 1000000;
            const resultStr = result.toString().replace('.', ',');
            return { question: "Convertis :", answer: resultStr, inputType: 'numeric', isVisual: true, visualType: 'conversionTable', data: { val, u1, u2, type: 'aire' }, explanation: `${val} ${u1} = ${resultStr} ${u2}.` };
        }
        return Engines.fallback("Conversion indisponible");
    },
    carreSomme(p) {
        const { rnd, shuffle } = Engines.utils;
        const size = p.gridSize || 9;
        // solutionCount fixe le nombre de cases que l'enfant doit choisir pour
        // atteindre la cible : 2 valeurs en CP (plus simple), 3 valeurs à partir
        // de CE2 (calcul à trois termes), pour suivre la progression du programme.
        const solutionCount = p.solutionCount === 2 ? 2 : 3;
        // Avec solutionCount valeurs positives et distinctes, la somme minimale
        // possible est 1+2 (=3) ou 1+2+3 (=6) : on relève targetMin si besoin
        // pour ne jamais demander une cible mathématiquement impossible à
        // atteindre avec des valeurs distinctes (sinon la génération boucle).
        const minPossibleTarget = solutionCount === 2 ? 3 : 6;
        const targetMin = Math.max(p.targetMin || 10, minPossibleTarget);
        const targetMax = Math.max(p.targetMax || 30, targetMin);
        const target = rnd(targetMin, targetMax);

        let solution;
        if (solutionCount === 2) {
            // n1 < target/2 garantit toujours n1 !== n2 (n2 = target - n1 > n1).
            const n1 = rnd(1, Math.max(1, Math.floor((target - 1) / 2)));
            const n2 = target - n1;
            solution = [n1, n2];
        } else {
            // Tire 2 valeurs distinctes dans [1, target-3] (laisse au moins 1+2
            // pour la troisième), puis dérive la troisième par soustraction.
            const half = Math.max(2, Math.floor(target / 2.5));
            let n1 = rnd(1, half);
            let n2 = rnd(1, half);
            if (n1 === n2) n2 = n2 < half ? n2 + 1 : n2 - 1;
            let n3 = target - (n1 + n2);
            if (n3 <= 0 || n3 === n1 || n3 === n2) {
                // Repli déterministe garanti positif et distinct : comme
                // target >= 6, (target-3, 1, 2) laisse toujours target-3 >= 3,
                // donc différent de 1 et 2.
                n1 = 1;
                n2 = 2;
                n3 = target - 3;
            }
            solution = [n1, n2, n3];
        }

        // Construit la grille en ajoutant les distracteurs un par un, en
        // refusant toute valeur qui créerait :
        // 1) un doublon (case ambiguë au clic) ;
        // 2) une sous-combinaison de moins de solutionCount cases atteignant
        //    déjà la cible (l'enfant pourrait valider sans utiliser le bon
        //    nombre de termes, ce qui contredit la progression visée).
        const grid = [...solution];
        const sumsToTarget = (candidate) => {
            // k = 0 couvre le cas où le candidat seul égale déjà la cible.
            for (let k = 0; k < solutionCount; k++) {
                if (this.hasSubsetSumHelper(grid, k, target - candidate, 0)) return true;
            }
            return false;
        };
        // Aucun distracteur au-dessus de la cible : avec des termes positifs, un nombre plus grand que la somme à atteindre
        // est inutilisable d'emblée et n'apprend rien (53 sur 360 nombres tirés pour « 50 » étaient dans ce cas).
        const poolMax = Math.max(target, size + 5);
        const candidates = shuffle(Array.from({ length: poolMax }, (_, i) => i + 1));
        for (const v of candidates) {
            if (grid.length >= size) break;
            if (grid.includes(v)) continue;
            if (sumsToTarget(v)) continue;
            grid.push(v);
        }
        const numbers = shuffle(grid);
        return { isVisual: true, visualType: 'square', inputType: 'selection', answer: target, data: { target, numbers, solutionCount, selectedIndices: [] } };
    },

    // Vrai s'il existe une combinaison de exactement `k` valeurs de `arr`
    // (cases déjà placées dans la grille) dont la somme vaut `sum`.
    hasSubsetSumHelper(arr, k, sum, startIndex) {
        if (k === 0) return sum === 0;
        for (let i = startIndex; i <= arr.length - k; i++) {
            if (arr[i] <= sum && this.hasSubsetSumHelper(arr, k - 1, sum - arr[i], i + 1)) return true;
        }
        return false;
    },
    clock(p = {}) {
        const { rnd } = Engines.utils;
        const level = p.level || 3;
        let h, m;
        if (level === 1) {
            h = rnd(1, 12);
            m = [0, 30][rnd(0, 1)];
        } else if (level === 2) {
            h = rnd(1, 12);
            m = [0, 15, 30, 45][rnd(0, 3)];
        } else if (level >= 4) {
            // Niveau 4 : à la minute près (le CE2 lit les cadrans de 5 en 5, le CM2 lit toutes
            // les graduations). Les minutes multiples de 5 restent possibles, sans être la règle.
            h = rnd(0, 23);
            m = rnd(0, 59);
        } else {
            h = rnd(0, 23);
            m = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55][rnd(0, 11)];
        }
        const isDay = h >= 8 && h < 20;
        const data = { hours: h, minutes: m };
        // La pastille Jour/Nuit n'a de sens que sur le cadran à 24 heures (niveau 3 et plus). Sur un
        // cadran de 12 heures, de 1 h à 7 h elle annonçait « Nuit » (27 tirages sur 40 au CP) alors
        // qu'un enfant de 7 ans lit « 7 h » le matin, et 3 h 30 peut être de l'après-midi.
        if (level >= 3) {
            data.periodIcon = isDay ? "☀️" : "\u{1F319}";
            data.periodText = isDay ? "Jour" : "Nuit";
        }
        // Niveau 3 : le cadran est à 12 heures mais la réponse s'écrit sur 24 heures (« 2250 » pour
        // 10 h 50 du soir). Rien ne le disait à l'écran : un enfant qui recopiait le cadran
        // (« 1050 ») était compté faux sans savoir pourquoi. La pastille Jour/Nuit lève l'ambiguïté
        // matin/après-midi, à condition que sa règle soit écrite.
        if (level >= 3) {
            data.caption = "Écris l'heure sur 24 heures.";
            data.captionHint = "Jour : de 8 h à 20 h. Nuit : de 20 h à 8 h.";
        } else {
            // Niveaux 1 et 2 : la réponse se tape en quatre chiffres (« 0515 » pour 5 h 15) et
            // rien ne le disait : l'enfant voyait deux blocs de deux chiffres sans consigne.
            data.caption = "Écris l'heure en chiffres : deux chiffres pour l'heure, deux pour les minutes.";
        }
        if (level >= 4) data.minuteTicks = true;
        return { isVisual: true, visualType: 'clock', inputType: 'numeric', data, answer: h.toString().padStart(2, '0') + m.toString().padStart(2, '0') };
    },
    fractionView(p) {
        const d = Engines.utils.rnd(2, p.maxDenom || 8);
        const n = Engines.utils.rnd(1, d - 1);
        return { isVisual: true, visualType: 'fraction', inputType: 'numeric', data: { n, d }, answer: n };
    },
    fractionOperation(p) {
        const { rnd } = Engines.utils;
        const level = p.level || 1;
        const operator = p.operator || 'add';

        // En soustraction, deux numérateurs égaux donnent « 3/6 - 3/6 = 0 » :
        // une question sans calcul. Avec un tirage libre, c'était le cas de
        // près d'une question sur deux au level 1 (mesuré : 20 tirages sur 40),
        // le dénominateur 2 n'offrant qu'un seul numérateur possible. En mode
        // `sub`, on exige donc un dénominateur d'au moins 3 et on tire n2
        // parmi les valeurs différentes de n1 (tirage uniforme, sans boucle).
        // En addition, le dénominateur 2 donnait toujours « 1/2 + 1/2 = 2/2 » (25 % des
        // tirages au CM1) : le dénominateur minimum est 3 dans les deux modes.
        const isSub = operator === 'sub';
        const drawOther = (max, avoid) => {
            const v = rnd(1, max - 1);
            return v >= avoid ? v + 1 : v;
        };

        let d1, d2, n1, n2, commonD;
        if (level === 1) {
            const minD = 3;
            d1 = d2 = commonD = rnd(minD, Math.max(minD, p.maxDenom || 6));
            n1 = rnd(1, commonD - 1);
            n2 = isSub ? drawOther(commonD - 1, n1) : rnd(1, commonD - 1);
        } else if (level === 2) {
            d1 = d2 = commonD = rnd(4, p.maxDenom || 10);
            n1 = rnd(1, commonD - 1);
            n2 = isSub ? drawOther(commonD - 1, n1) : rnd(1, commonD - 1);
        } else {
            // level 3 : dénominateurs différents mais d2 multiple de d1 ; le
            // dénominateur commun (le plus grand des deux) est donné dans la
            // question, on ne demande pas à l'élève de le trouver.
            // L'équivalence de fractions est désormais enseignée
            // (cm1-lesson-fractions-equivalentes, exercée par
            // cm1-fractions-equivalentes-droite), mais sur ligne graduée :
            // aucun contenu ne demande encore de convertir avant de calculer.
            // Le cas général (dénominateurs non multiples, nécessitant un
            // vrai PPCM) est volontairement hors scope.
            d1 = rnd(2, p.maxDenom ? Math.floor(p.maxDenom / 2) : 5);
            const multiplier = rnd(2, 3);
            d2 = d1 * multiplier;
            commonD = d2;
            n1 = rnd(1, d1 - 1);
            // Ici l'égalité se joue après mise au même dénominateur :
            // n2 / d2 vaut n1 / d1 quand n2 = n1 × multiplier.
            n2 = isSub ? drawOther(d2 - 1, n1 * multiplier) : rnd(1, d2 - 1);
        }

        const scaledN1 = level === 3 ? n1 * (commonD / d1) : n1;
        const scaledN2 = level === 3 ? n2 * (commonD / d2) : n2;

        let resultN;
        let outN1 = n1, outD1 = d1, outN2 = n2, outD2 = d2;
        if (operator === 'sub') {
            // Garantit un résultat non négatif (comme operation-posed pour opA/opB) :
            // si l'ordre tiré est défavorable, on permute AUSSI les fractions
            // affichées pour rester cohérent avec le résultat calculé.
            if (scaledN2 > scaledN1) {
                [outN1, outD1, outN2, outD2] = [n2, d2, n1, d1];
                resultN = scaledN2 - scaledN1;
            } else {
                resultN = scaledN1 - scaledN2;
            }
        } else {
            resultN = scaledN1 + scaledN2;
        }

        const opSymbol = operator === 'add' ? '+' : '-';
        return {
            question: `Calcule et donne le numérateur du résultat (dénominateur : ${commonD})`,
            answer: resultN,
            inputType: 'numeric',
            isVisual: true,
            visualType: 'fractionOperation',
            data: { n1: outN1, d1: outD1, n2: outN2, d2: outD2, commonD, operator, operatorSymbol: opSymbol, resultN },
            explanation: `${outN1}/${outD1} ${opSymbol} ${outN2}/${outD2} = ${resultN}/${commonD}.`
        };
    },
    counting(p) {
        const val = Engines.utils.rnd(p.min || 1, p.max || 20);
        return { isVisual: true, visualType: 'counting', inputType: 'numeric', data: { tens: Math.floor(val / 10), units: val % 10 }, answer: val };
    },
    compare(p) {
        const { rnd } = Engines.utils;
        let n1, n2, d1, d2;
        if (p.type === 'compare-decimals') {
            // Valeurs construites à partir d'entiers : `base + Number(Math.random().toFixed(2))` donnait
            // des écritures parasites (« 7,5600000000000005 »), et l'ajout d'un « 0 » à un premier nombre
            // ENTIER affichait « 76 ... 760 » avec la réponse « = ».
            const base = rnd(0, 100);
            n1 = (base * 10 + rnd(0, 9)) / 10;
            // `wholeParts: 'mix'` : la partie entière du second nombre diffère souvent de celle du premier
            // (la règle « je compare d'abord la partie entière » sert enfin). Défaut : même partie entière.
            const mix = p.wholeParts === 'mix';
            const egal = Math.random() < (mix ? 0.15 : 0.3);
            if (egal) {
                n2 = n1;
            } else if (mix && Math.random() < 0.6) {
                const autre = Math.max(0, base + (Math.random() < 0.5 ? -1 : 1) * rnd(1, 3));
                n2 = ((autre === base ? base + 1 : autre) * 100 + rnd(0, 99)) / 100;
            } else {
                n2 = (base * 100 + rnd(0, 99)) / 100;
            }
            d1 = n1.toString().replace('.', ',');
            // même nombre écrit avec un zéro de plus (« 7,5 » et « 7,50 », « 76 » et « 76,0 »)
            // `distinctWriting` : deux nombres égaux ne s'écrivent jamais de la même façon.
            const memeEcriture = n1 === n2 && (p.distinctWriting === true || Math.random() > 0.5);
            d2 = memeEcriture ? (d1.includes(',') ? d1 + "0" : d1 + ",0") : n2.toString().replace('.', ',');
        } else {
            const max = p.range || 100;
            n1 = rnd(0, max);
            // Une égalité forcée une fois sur cinq, plus le hasard, donnait près d'un quart de
            // réponses « = » (13 tirages sur 40 au CP) : 10 % forcés, le hasard fait le reste.
            n2 = (Math.random() < 0.1) ? n1 : rnd(0, max);
            d1 = n1.toString();
            d2 = n2.toString();
        }
        const compSign = n1 > n2 ? ">" : n1 < n2 ? "<" : "=";
        return { question: `<div class="compare-box"><span>${d1}</span><span class="sep">...</span><span>${d2}</span></div>`, answer: compSign, inputType: "qcm", data: { choices: ["<", "=", ">"] }, explanation: `${d1} ${compSign} ${d2}` };
    }
};

