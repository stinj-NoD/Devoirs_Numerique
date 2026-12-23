const EnginesFrench = {
    conjugation(p, lib) {
        if (!lib?.conjugation) return Engines.fallback("Bibliothèque absente");

        const normalizeToken = (value) => (value || "")
            .toString()
            .trim()
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");

        const pronouns = ["Je", "Tu", "Il", "Elle", "On", "Nous", "Vous", "Ils", "Elles"];
        const tenses = Array.isArray(p.tenses) ? p.tenses : [p.tenses || "présent"];
        const selectedTense = ((Engines.utils.pick(tenses)) || "présent").toString().toLowerCase();
        const isCompound = selectedTense === "passé composé";
        let category = p.category || "present_1";

        try {
            if (category.startsWith("etre_avoir")) {
                const suffix = selectedTense === "futur" ? "_f" : (selectedTense === "imparfait" ? "_imp" : "_p");
                category = "etre_avoir" + suffix;
            } else {
                // Le temps tiré au hasard parmi p.tenses doit toujours déterminer
                // le préfixe de catégorie, pas seulement quand la catégorie fournie
                // est absente : sinon un exercice mélangeant plusieurs temps (ex.
                // category: "future_1", tenses: ["présent", "futur"]) afficherait
                // un temps différent de celui réellement conjugué.
                const prefixMap = { "présent": "present", "futur": "future", "imparfait": "imparfait", "passé composé": "pc", "passé simple": "passe_simple" };
                const prefix = prefixMap[selectedTense] || "present";
                const groupMatch = p.category.match(/_(\d|3_freq)/);
                const derivedCategory = groupMatch ? prefix + groupMatch[0] : null;
                if (derivedCategory && Array.isArray(lib.conjugation[derivedCategory]) && lib.conjugation[derivedCategory].length) {
                    category = derivedCategory;
                }
            }
        } catch (e) {
            category = "present_1";
        }

        const pool = lib.conjugation[category];
        if (!pool || !pool.length) return Engines.fallback("Verbes introuvables");

        const requestedVerbs = Array.isArray(p.verbs)
            ? p.verbs.map(normalizeToken)
            : (p.verbs ? [normalizeToken(p.verbs)] : []);
        const filteredPool = requestedVerbs.length
            ? pool.filter((v) => requestedVerbs.includes(normalizeToken(v.infinitive)))
            : pool;
        if (requestedVerbs.length && !filteredPool.length) {
            return Engines.fallback("Verbes demandés introuvables");
        }

        const verb = Engines.utils.pick(filteredPool.length ? filteredPool : pool);
        // Passé composé avec « être » : le participe s'accorde avec le sujet, et rien à l'écran ne
        // dit si « je », « tu », « on », « nous » ou « vous » désignent un garçon, une fille ou un
        // groupe. Le moteur écrivait toujours le masculin (« je suis montée » était refusé alors
        // qu'il est juste). On ne tire donc que les sujets dont le genre et le nombre se lisent :
        // il, elle, ils, elles.
        const accordeAvecSujet = isCompound && normalizeToken(verb.aux) === "etre";
        // `persons` restreint les sujets tirés (ex. ["Je", "Tu", "Il", "Elle"] au CP : les six
        // personnes d'être et d'avoir sont un attendu de CE1). Sans lui, les neuf sujets.
        const sujetsAutorises = Array.isArray(p.persons)
            ? p.persons.map((x) => pronouns.findIndex((y) => normalizeToken(y) === normalizeToken(x))).filter((i) => i >= 0)
            : [];
        const sujets = sujetsAutorises.length ? sujetsAutorises : [0, 1, 2, 3, 4, 5, 6, 7, 8];
        const sujetsLisibles = accordeAvecSujet ? sujets.filter((i) => [2, 3, 7, 8].includes(i)) : sujets;
        const pIdx = Engines.utils.pick(sujetsLisibles.length ? sujetsLisibles : sujets);
        const cIdx = [0, 1, 2, 2, 2, 3, 4, 5, 5][pIdx];
        let answer = "";

        if (isCompound) {
            const auxData = lib.conjugation.etre_avoir_p.find((v) => normalizeToken(v.infinitive) === normalizeToken(verb.aux));
            const auxiliary = auxData ? auxData.full[cIdx] : "a";
            let pp = verb.pp;
            if (normalizeToken(verb.aux) === "etre") {
                if (pIdx === 3) pp += "e";
                if ([5, 6, 7].includes(pIdx)) pp += "s";
                if (pIdx === 8) pp += "es";
            }
            answer = `${auxiliary} ${pp}`;
        } else {
            answer = verb.full ? verb.full[cIdx] : (verb.base + verb.endings[cIdx]);
            if (selectedTense === "présent" && pIdx === 5) {
                if (verb.infinitive?.endsWith("ger")) answer = verb.base + "e" + verb.endings[cIdx];
                if (verb.infinitive?.endsWith("cer")) answer = verb.base.replace(/c$/, "ç") + verb.endings[cIdx];
            }
        }

        // « Je » devant une voyelle ou un h muet s'écrit « J' » : l'écran
        // affichait « Je ai » et « Je aime ». Le pronom est seulement un repère
        // visuel (la saisie attendue reste le verbe, « ai »), donc rien d'autre
        // ne change. Un h aspiré (hurler, heurter...) garde « Je ».
        const H_ASPIRE_VERBES = ["hurler", "heurter", "hausser", "hisser", "hacher", "hanter", "harceler", "hocher", "haïr", "hennir"];
        const premiereLettre = answer.trim().charAt(0).toLowerCase();
        const voyelleInitiale = /[aeiouyàâäéèêëîïôöûùüœ]/.test(premiereLettre);
        const hMuet = premiereLettre === "h" && !H_ASPIRE_VERBES.includes((verb.infinitive || "").toLowerCase());
        const pronom = (pronouns[pIdx] === "Je" && (voyelleInitiale || hMuet)) ? "J'" : pronouns[pIdx];

        return {
            isVisual: true,
            visualType: "conjugation",
            inputType: "alpha",
            answer: answer.toLowerCase().trim(),
            data: {
                pronoun: pronom,
                infinitive: (verb.infinitive || "").toUpperCase(),
                tense: selectedTense.toUpperCase(),
                isCompound
            }
        };
    },

    spelling(p, lib) {
        const cat = p.category || "animals";
        const pool = lib?.spelling?.[cat];
        if (!pool || !pool.length) return Engines.fallback("Mots indisponibles");
        const picked = Engines.utils.pickUnused(pool, p.usedSet);
        return { isVisual: true, visualType: "spelling", inputType: "alpha", answer: picked.word.toLowerCase().trim(), data: { word: picked.word.toUpperCase(), img: picked.img, icon: picked.icon } };
    },

    audioSpelling(p, lib) {
        const cat = p.category || "animals";
        const pool = lib?.spelling?.[cat];
        if (!pool || !pool.length) return Engines.fallback("Dictée audio indisponible");
        const picked = Engines.utils.pickUnused(pool, p.usedSet);
        const answer = (picked.word || "").toString().trim();
        if (!answer) return Engines.fallback("Mot audio indisponible");
        // Texte de prononciation distinct du texte validé : un mot composé
        // ("sous-marin") peut nécessiter un texte différent pour que le TTS
        // le dise correctement (ex. tiret remplacé par un espace) sans que
        // ça change jamais ce qui est accepté comme réponse écrite.
        const audioText = (picked.audio || answer).toString().trim().replace(/-/g, " ");
        const unit = /\s/.test(answer.trim()) ? 'phrase' : (p.unit === 'syllabe' ? 'syllabe' : 'mot');
        return {
            isVisual: true,
            visualType: "audioSpelling",
            inputType: "alpha",
            // La consigne suit ce qui est réellement dicté : une phrase, une syllabe ou un mot.
            question: `<span class="small-question">${unit === 'phrase'
                ? 'Écoute la phrase puis écris-la.'
                : (unit === 'syllabe' ? 'Écoute la syllabe puis écris-la.' : 'Écoute le mot puis écris-le.')}</span>`,
            answer: answer.toLowerCase(),
            data: {
                audioText,
                targetText: answer.toUpperCase(),
                targetLength: Array.from(answer).length,
                lang: (p.lang || "fr").toString(),
                speechRate: Number.isFinite(Number(p.speechRate)) ? Number(p.speechRate) : 0.72,
                speechPitch: Number.isFinite(Number(p.speechPitch)) ? Number(p.speechPitch) : 1.15,
                speechVolume: Number.isFinite(Number(p.speechVolume)) ? Number(p.speechVolume) : 0.9,
                category: cat,
                // Sens du mot (dictée en langue étrangère) : reste jouable sans voix.
                hint: (picked.hint || '').toString(),
                unit
            }
        };
    },

    homophones(p, lib) {
        if (!lib?.homophones) return Engines.fallback("Lib manquante");
        let cat = p.category;
        // `level` (ce1, ce2, cm1, cm2) : ne garde que les phrases écrites pour ce niveau. Une phrase
        // sans champ `level` reste disponible pour tous, et un exercice sans `level` voit tout le
        // vivier (comportement d'origine). Une même paire (a/à, son/sont...) se travaille sur
        // quatre années ; c'est le champ `level` des phrases qui fait croître la difficulté.
        const level = typeof p.level === "string" ? p.level : "";
        const forLevel = (arr) => (level ? arr.filter((item) => !item.level || item.level === level) : arr);
        if (cat === "mix_all" || cat === "mix_auto") {
            const keys = Object.keys(lib.homophones).filter((k) => Array.isArray(lib.homophones[k]) && forLevel(lib.homophones[k]).length);
            cat = Engines.utils.pick(keys);
        }
        const pool = forLevel(lib.homophones[cat] || []);
        if (!pool || !pool.length) return Engines.fallback("Catégorie vide");
        const picked = Engines.utils.pickUnused(pool, p.usedSet);
        const rawQ = SecurityUtils.escapeHtml(picked.sentence || picked.q || "");
        const choices = picked.choices || cat.split("_");
        // Une phrase qui commence par le mot (« On … ») porte une réponse en majuscule initiale alors que
        // les boutons sont en minuscules : la réponse reprend la graphie du bouton (23 tirages sur 40
        // avaient une réponse absente des choix à la comparaison stricte).
        let answer = picked.answer || picked.a;
        if (!choices.includes(answer)) {
            const jumeau = choices.find((c) => String(c).toLowerCase() === String(answer).toLowerCase());
            if (jumeau !== undefined) answer = jumeau;
        }
        return { isVisual: true, visualType: "homophones", inputType: "qcm", question: `<span class="small-question">${rawQ.replace(/(\.\.\.|___)/g, '<span style="color:var(--primary)">_____</span>')}</span>`, answer, data: { choices } };
    },

    reading(params, lib) {
        const pool = lib?.reading?.[params.category];
        if (!pool || !pool.length) return Engines.fallback("Lecture indisponible");
        const picked = Engines.utils.pickUnused(pool, params.usedSet);
        const text = (picked.text || "").toString().trim();
        const syllables = Array.isArray(picked.syllables) ? picked.syllables.filter(Boolean) : [];
        const answer = (picked.answer || picked.a || text).toString().trim();
        const choices = Array.isArray(picked.choices) ? picked.choices.filter(Boolean) : [];
        const question = SecurityUtils.escapeHtml((picked.question || picked.prompt || "Lis et choisis la bonne réponse.").toString().trim());
        const silent = Array.isArray(picked.silent)
            ? picked.silent.map((value) => Number(value)).filter((value) => Number.isInteger(value) && value >= 0)
            : [];

        if (!text || syllables.length === 0 || !answer || choices.length < 2) {
            return Engines.fallback("Exercice de lecture incomplet");
        }

        return {
            isVisual: true,
            visualType: "reading",
            inputType: "qcm",
            question: `<span class="small-question">${question}</span>`,
            answer,
            explanation: (picked.explanation || "").toString().trim(),
            data: {
                text,
                syllables,
                silent,
                choices,
                plain: picked.plain === true
            }
        };
    },

    grammarChoice(params, lib) {
        const pool = lib?.grammar?.[params.category];
        if (!pool || !pool.length) return Engines.fallback("Grammaire indisponible");
        const picked = Engines.utils.pickUnused(pool, params.usedSet);
        const rawQuestion = (picked.question || picked.sentence || "").toString().trim();
        const answer = (picked.answer || picked.a || "").toString().trim();
        const choices = Array.isArray(picked.choices) ? picked.choices : [];
        if (!rawQuestion || !answer || choices.length < 2) {
            return Engines.fallback("Exercice de grammaire incomplet");
        }
        return {
            question: `<span class="small-question">${SecurityUtils.escapeHtml(rawQuestion)}</span>`,
            answer,
            inputType: "qcm",
            isVisual: false,
            data: { choices }
        };
    },

    grammarCloze(params, lib) {
        const pool = lib?.grammar?.[params.category];
        if (!pool || !pool.length) return Engines.fallback("Phrase à trou indisponible");
        const picked = Engines.utils.pickUnused(pool, params.usedSet);
        const rawSentence = (picked.sentence || picked.question || "").toString().trim();
        const answer = (picked.answer || picked.a || "").toString().trim();
        const choices = Array.isArray(picked.choices) ? picked.choices : [];
        if (!rawSentence || !answer || choices.length < 2) {
            return Engines.fallback("Phrase à trou incomplète");
        }
        const escapedSentence = SecurityUtils.escapeHtml(rawSentence);
        const prompt = escapedSentence.includes("___")
            ? escapedSentence.replace(/___/g, '<span style="color:var(--primary); font-weight:800;">_____</span>')
            : `${escapedSentence} <span style="color:var(--primary); font-weight:800;">_____</span>`;
        return {
            question: `<span class="small-question">${prompt}</span>`,
            answer,
            inputType: "qcm",
            isVisual: false,
            explanation: (picked.explanation || "").toString().trim(),
            data: { choices }
        };
    },

    /**
     * Variante saisie libre de grammarCloze : la même phrase à trou, mais
     * l'enfant tape la réponse au clavier — réutilise les mêmes données
     * grammar_cloze_* déjà présentes dans la bibliothèque française, juste un
     * autre inputType.
     *
     * Les `choices` de l'élément sont AFFICHÉES sous la phrase (mélangées),
     * et l'enfant tape le bon mot parmi elles. Ce n'est pas un détail : ces
     * banques ont été écrites pour un QCM, donc la plupart des phrases
     * admettent plusieurs mots justes dans l'absolu (« Le / Un / Ce chat »,
     * « un tronc large / gros / épais ») et un seul est accepté. Sans les
     * propositions, l'enfant ne peut pas deviner lequel, et sa bonne réponse
     * est comptée fausse. Avec elles, une seule convient : c'est la consigne.
     * Un élément sans `choices`, ou dont les `choices` ne contiennent pas la
     * réponse (donnée défectueuse : on ne montre jamais une liste fausse),
     * garde l'ancien comportement sans propositions.
     */
    clozeFillIn(params, lib) {
        const pool = lib?.grammar?.[params.category];
        if (!pool || !pool.length) return Engines.fallback("Phrase à trou indisponible");
        const picked = Engines.utils.pickUnused(pool, params.usedSet);
        const rawSentence = (picked.sentence || picked.question || "").toString().trim();
        const answer = (picked.answer || picked.a || "").toString().trim();
        if (!rawSentence || !answer) {
            return Engines.fallback("Phrase à trou incomplète");
        }
        const escapedSentence = SecurityUtils.escapeHtml(rawSentence);
        const prompt = escapedSentence.includes("___")
            ? escapedSentence.replace(/___/g, '<span style="color:var(--primary); font-weight:800;">_____</span>')
            : `${escapedSentence} <span style="color:var(--primary); font-weight:800;">_____</span>`;
        const norm = (s) => s.toString().trim().toLowerCase();
        const proposals = Array.isArray(picked.choices)
            ? picked.choices.map((c) => (c == null ? "" : c).toString().trim()).filter(Boolean)
            : [];
        const showProposals = proposals.length > 1 && proposals.some((c) => norm(c) === norm(answer));
        const proposalsHtml = showProposals
            ? `<br><span style="display:inline-block; margin-top:8px; font-weight:700;">Propositions : ${
                Engines.utils.shuffle([...proposals]).map((c) => `<b>${SecurityUtils.escapeHtml(c)}</b>`).join(" · ")
            }</span>`
            : "";
        return {
            question: `<span class="small-question">${prompt}${proposalsHtml}</span>`,
            answer,
            inputType: "alpha",
            isVisual: false,
            explanation: (picked.explanation || "").toString().trim(),
            data: { allowNoHyphen: true }
        };
    },

    genderArticles(params, lib) {
        const cat = lib.grammar?.[params.category] || [];
        const item = Engines.utils.pickUnused(cat, params.usedSet);
        if (!item || !item.word) return { question: "Erreur Lib", answer: "ok" };
        let expected;
        const options = params.options || ["un", "une"];
        // Défi « mélange » (options un/une ET le/la) : pour un même nom, les
        // deux familles donnent chacune une bonne réponse — « un chat » comme
        // « le chat » — alors que le QCM n'en accepte qu'une. L'ancien code
        // attendait toujours l'indéfini et comptait « le chat » faux. On tire
        // donc UNE famille par question et on ne propose que ses articles :
        // le mélange se fait d'une question à l'autre, jamais dans les choix.
        const definis = options.filter((o) => ["le", "la", "l'"].includes(o));
        const indefinis = options.filter((o) => ["un", "une"].includes(o));
        const famille = definis.length && indefinis.length
            ? (Math.random() < 0.5 ? indefinis : definis)
            : options;
        const choices = [...famille];
        // Le « h » ne s'élide que s'il est muet (« l'horloge », « l'hôpital ») ;
        // devant un h aspiré on garde l'article plein (« le hibou », « le
        // hérisson », « la hache »). L'ancienne liste de voyelles contenait
        // « h » et attendait « l'hibou ». Par défaut un h initial est muet
        // (cas le plus fréquent dans les banques) : tout mot à h aspiré doit
        // figurer ici. Comparaison sans accents, en majuscules.
        const H_ASPIRE = new Set(["HACHE", "HACHOIR", "HAIE", "HAILLON", "HAINE", "HALL", "HALLE", "HALTE", "HAMAC",
            "HAMBURGER", "HAMEAU", "HAMSTER", "HANCHE", "HANDBALL", "HANGAR", "HARENG", "HARICOT", "HARNAIS", "HARPE",
            "HASARD", "HAUTEUR", "HERISSON", "HERON", "HEROS", "HIBOU", "HOCKEY", "HOMARD", "HONTE", "HOQUET", "HOTTE",
            "HOUX", "HUBLOT", "HUTTE"]);
        const motNormalise = item.word.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase();
        const voyelles = ["a", "e", "i", "o", "u", "y", "à", "â", "é", "è", "ê", "ë", "î", "ï", "ô", "ù", "û", "ü"];
        const initiale = item.word[0].toLowerCase();
        const needsElision = voyelles.includes(initiale) || (initiale === "h" && !H_ASPIRE.has(motNormalise));
        if (choices.includes("un") || choices.includes("une")) {
            expected = item.article;
        } else if (choices.includes("mon") || choices.includes("ma")) {
            // "mon" s'utilise devant un nom masculin, mais aussi devant un nom
            // féminin commençant par une voyelle (élision euphonique : "mon école").
            expected = (item.gender === "masculin" || needsElision) ? "mon" : "ma";
        } else if (needsElision) {
            expected = "l'";
            if (!choices.includes("l'")) choices.push("l'");
        } else {
            expected = item.gender === "masculin" ? "le" : "la";
        }
        // Tout-majuscule réservé au CP (apprentissage du tracé des lettres) :
        // au-delà, les mots gardent une casse normale, plus proche de ce que
        // l'enfant lit réellement dans un livre.
        const isCp = (params.category || "").includes("_cp");
        const displayWord = isCp
            ? item.word.toUpperCase()
            : item.word.charAt(0).toUpperCase() + item.word.slice(1).toLowerCase();
        return { question: "Choisis le bon petit mot :", answer: expected, inputType: "qcm", isVisual: true, visualType: "spelling", data: { word: displayWord, icon: item.icon, img: item.img, choices } };
    }
};
