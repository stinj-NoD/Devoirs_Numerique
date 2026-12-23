const EnginesDocumentary = {
    factualQcm(p) {
        const { pickUnused } = Engines.utils;
        const pool = p.dataSet?.categories?.[p.category] || [];

        if (!pool.length) {
            return Engines.fallback("Questions d'histoire indisponibles");
        }

        const item = pickUnused(pool, p.usedSet);
        if (!item?.question || !Array.isArray(item.choices) || item.choices.length < 2 || !item.answer) {
            return Engines.fallback("Question d'histoire invalide");
        }

        return {
            question: "Choisis la bonne réponse.",
            answer: item.answer,
            inputType: 'qcm',
            isVisual: true,
            visualType: 'factualCard',
            explanation: item.explanation || "",
            data: {
                choices: item.choices,
                prompt: item.question,
                context: item.context || item.text || "",
                // Schéma facultatif (aire d'une figure composée) : décrit par des nombres, dessiné par ui-documentary.js
                // Texte à écouter (compréhension orale) ; la langue vient du fichier
                audio: item.audio ? { text: String(item.audio), lang: p.dataSet?.lang === 'en' ? 'en' : 'fr' } : null,
                figure: item.figure && typeof item.figure === 'object' ? item.figure : null,
                subjectTitle: p.dataSet?.title || "Culture générale",
                subjectId: p.dataSet?.subjectId || "general"
            }
        };
    },

    matching(p) {
        const { pickUnused, shuffle } = Engines.utils;
        const pool = p.dataSet?.categories?.[p.category] || [];

        if (!pool.length) {
            return Engines.fallback("Activité d'appariement indisponible");
        }

        const item = pickUnused(pool, p.usedSet);
        const allPairs = Array.isArray(item?.pairs) ? item.pairs.filter((pair) => Array.isArray(pair) && pair.length === 2) : [];
        if (allPairs.length < 2) {
            return Engines.fallback("Appariement invalide");
        }

        const pairs = shuffle(allPairs).slice(0, Math.min(4, allPairs.length));

        const left = pairs.map((pair, index) => ({ id: index, label: pair[0] }));
        const right = shuffle(pairs.map((pair, index) => ({ id: index, label: pair[1] })));

        return {
            question: SecurityUtils.escapeHtml(item.title || "Relie chaque élément à sa correspondance."),
            answer: pairs.map((_, index) => index).join(","),
            inputType: "matching",
            isVisual: true,
            visualType: "matching",
            explanation: item.explanation || "",
            data: {
                left,
                right,
                selectedLeft: null,
                matches: {}
            }
        };
    },

    wordOrder(p) {
        const { pickUnused, shuffle } = Engines.utils;
        const pool = p.dataSet?.categories?.[p.category] || [];

        if (!pool.length) {
            return Engines.fallback("Activité remise en ordre indisponible");
        }

        const item = pickUnused(pool, p.usedSet);
        const isStorySequence = Array.isArray(item?.sentences);
        const units = isStorySequence
            ? item.sentences.map((s) => (s || "").toString().trim()).filter(Boolean)
            : (typeof item?.sentence === 'string' ? item.sentence.trim().split(/\s+/) : []);

        if (units.length < 3) {
            return Engines.fallback(isStorySequence ? "Récit trop court pour remise en ordre" : "Phrase invalide pour remise en ordre");
        }

        const shuffled = shuffle(units.map((label, index) => ({ id: index, label })));

        // `variantes` : autres phrases tout aussi correctes (ex. « a remis solennellement » / « a
        // solennellement remis »). Une variante n'est gardée que si elle est faite des MÊMES mots :
        // sinon une faute de frappe dans les données accepterait n'importe quoi.
        const triMots = (liste) => liste.slice().sort().join('\u0001');
        const variantes = (!isStorySequence && Array.isArray(item.variantes) ? item.variantes : [])
            .filter((s) => typeof s === 'string')
            .map((s) => s.trim().split(/\s+/))
            .filter((mots) => mots.length === units.length && triMots(mots) === triMots(units));

        return {
            question: SecurityUtils.escapeHtml(item.instruction || (isStorySequence
                ? "Remets les phrases dans le bon ordre pour reconstituer le récit."
                : "Remets les mots dans le bon ordre pour former une phrase.")),
            answer: units.map((_, i) => i).join(","),
            inputType: "word-order",
            isVisual: true,
            visualType: "wordOrder",
            explanation: item.explanation || "",
            data: {
                words: shuffled,
                picked: [],
                sentence: units,
                variantes,
                isStorySequence
            }
        };
    },

    timeline(p) {
        const { pick, pickUnused, shuffle } = Engines.utils;
        const gradeId = (p.grade || "").toString().toLowerCase();
        const gradeData = p.dataSet?.grades?.[gradeId];
        if (!gradeData) return Engines.fallback("Frise indisponible");

        const timelines = Array.isArray(gradeData.timelines) ? gradeData.timelines : [];
        const timelineDef = timelines.find((item) => item.id === p.timelineId) || timelines.find((item) => item.mode === p.mode);
        if (!timelineDef) return Engines.fallback("Activité chronologique introuvable");

        const events = Array.isArray(gradeData.events) ? gradeData.events : [];
        const eventMap = Object.fromEntries(events.map((event) => [event.id, event]));
        const items = (timelineDef.items || [])
            .map((id) => eventMap[id])
            .filter(Boolean);
        const difficultyParam = p.difficulty;
        const difficultyFilter = difficultyParam === undefined || difficultyParam === null || difficultyParam === 'mix'
            ? []
            : (Array.isArray(difficultyParam) ? difficultyParam : [difficultyParam])
                .map((value) => Number(value))
                .filter((value) => !Number.isNaN(value));
        const matchesDifficulty = (item) => difficultyFilter.length === 0 || difficultyFilter.includes(Number(item.difficulty || 1));

        if (!items.length) return Engines.fallback("Repères chronologiques manquants");

        if (timelineDef.mode === 'order') {
            let orderItems = items;
            const periodIds = [...new Set(items.map((item) => item.period).filter(Boolean))];
            const byYearThenOrder = (a, b) => (a.year - b.year) || ((a.order || 0) - (b.order || 0));
            const filteredItems = items.filter(matchesDifficulty);
            // Quatre repères tirés dans le vivier, sans reposer deux fois le même quatuor dans une séance.
            const tirerQuatre = (pool) => {
                const signature = (liste) => liste.map((item) => item.id).sort().join('|');
                for (let essai = 0; essai < 12; essai++) {
                    const candidat = shuffle(pool).slice(0, 4);
                    if (!(p.usedSet instanceof Set) || !p.usedSet.has(signature(candidat))) {
                        if (p.usedSet instanceof Set) p.usedSet.add(signature(candidat));
                        return candidat;
                    }
                }
                return shuffle(pool).slice(0, 4);
            };
            if (filteredItems.length >= 4) {
                orderItems = tirerQuatre(filteredItems).sort(byYearThenOrder);
            } else if (difficultyFilter.length > 0 && periodIds.length === 1) {
                const periodItems = events.filter((event) => event.period === periodIds[0] && matchesDifficulty(event));
                if (periodItems.length >= 4) {
                    orderItems = tirerQuatre(periodItems).sort(byYearThenOrder);
                }
            }

            const shuffled = shuffle(orderItems).map((item) => ({
                id: item.id,
                label: item.label,
                year: item.year,
                icon: item.icon || "\u{1F4CD}"
            }));

            return {
                question: SecurityUtils.escapeHtml(timelineDef.title || "Remets les événements dans l'ordre."),
                answer: orderItems.map((item) => item.id).join(","),
                inputType: 'selection',
                isVisual: true,
                visualType: 'timelineOrder',
                data: {
                    title: timelineDef.title || "Ordre chronologique",
                    orderedIds: orderItems.map((item) => item.id),
                    orderedLabels: orderItems.map((item) => `${item.icon || "\u{1F4CD}"} ${item.label}`),
                    currentOrder: shuffled.map((item) => item.id),
                    cards: shuffled
                }
            };
        }

        if (timelineDef.mode === 'place') {
            const targetPool = items.filter(matchesDifficulty);
            const target = pickUnused(targetPool.length ? targetPool : items, p.usedSet);
            if (!target) return Engines.fallback("Repère chronologique manquant");
            const range = timelineDef.range || p.range || [0, 2000];
            const step = Number(timelineDef.step || p.step || 100);
            const choiceCount = Math.max(4, Math.min(6, Number(timelineDef.choiceCount || p.choiceCount || 5)));
            const start = Number(range[0] || 0);
            const end = Number(range[1] || 0);
            const sameTimelineYears = items
                .filter((item) => item.id !== target.id && matchesDifficulty(item))
                .map((item) => item.year);
            const samePeriodYears = events
                .filter((event) => event.id !== target.id && event.period === target.period && event.year >= start && event.year <= end && matchesDifficulty(event))
                .map((event) => event.year);
            const inRangeYears = events
                .filter((event) => event.id !== target.id && event.year >= start && event.year <= end && matchesDifficulty(event))
                .map((event) => event.year);
            const gridYears = [];

            if (step > 0 && end >= start) {
                for (let year = start; year <= end; year += step) {
                    gridYears.push(year);
                }
            }

            const candidatePool = [...new Set([
                ...sameTimelineYears,
                ...samePeriodYears,
                ...inRangeYears,
                ...gridYears
            ])].filter((year) => year !== target.year);

            // Des dates à deux ans ou moins de la bonne (1969 et 1970) rendaient le choix arbitraire : on
            // les écarte tant qu'il reste assez de dates plus éloignées.
            const loin = candidatePool.filter((year) => Math.abs(year - target.year) > 2);
            const distractors = shuffle(loin.length >= choiceCount - 1 ? loin : candidatePool)
                .slice(0, Math.max(0, choiceCount - 1));
            const candidateMarkers = [...distractors, target.year].sort((a, b) => a - b);
            const targetYearText = Math.abs(Number(target.year)).toString();
            const escapedYear = targetYearText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            let promptLabel = (target.label || "").toString()
                .replace(new RegExp(`\\b(?:de\\s+|du\\s+|en\\s+)?${escapedYear}\\b`, 'i'), '')
                .replace(/\s{2,}/g, ' ')
                .replace(/\s+([,.:;!?])/g, '$1')
                .trim();

            if (!promptLabel) promptLabel = target.label;

            return {
                question: SecurityUtils.escapeHtml(timelineDef.title || "Place l'événement sur la frise."),
                answer: target.year.toString(),
                inputType: 'selection',
                isVisual: true,
                visualType: 'timelinePlace',
                data: {
                    title: timelineDef.title || "Placer sur la frise",
                    prompt: promptLabel,
                    icon: target.icon || "\u{1F4CD}",
                    range,
                    step,
                    markers: candidateMarkers,
                    targetYear: target.year,
                    selectedYear: null
                }
            };
        }

        return Engines.fallback("Mode chronologique inconnu");
    }
};
