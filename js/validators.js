const Validators = {
    knownEngines: new Set([
        'choice-engine',
        'clock',
        'conjugation',
        'conversion',
        'counting',
        'math-input',
        'audio-spelling',
        'board-interactive',
        'reading',
        'timeline',
        'matching',
        'word-order',
        'cloze-fill-in'
    ]),

    isPlainObject(value) {
        return !!value && typeof value === 'object' && !Array.isArray(value);
    },

    isNonEmptyString(value) {
        return typeof value === 'string' && value.trim().length > 0;
    },

    hasNoHtmlMarkup(value) {
        return typeof value === 'string' && !/<\/?[a-zA-Z!][^>]*>/.test(value);
    },

    isSafeLessonText(value) {
        return this.isNonEmptyString(value) && this.hasNoHtmlMarkup(value);
    },

    isSafeSvgMarkup(value) {
        if (!this.isNonEmptyString(value)) return false;
        const text = value.trim();

        // Reject anything that isn't a single <svg>...</svg> root, and reject
        // any disallowed tag (script, foreignObject, image, style, iframe, etc.)
        // or any event handler / external reference, before ever parsing it.
        if (!/^<svg[\s>]/i.test(text) || !/<\/svg>\s*$/i.test(text)) return false;
        if (/<\s*(script|foreignObject|image|style|iframe|object|embed|use)\b/i.test(text)) return false;
        if (/\son[a-z]+\s*=/i.test(text)) return false;
        if (/javascript:/i.test(text)) return false;
        if (/<!--/.test(text)) return false;

        const allowedTags = new Set(['svg', 'path', 'g']);
        const allowedAttrs = new Set(['xmlns', 'viewbox', 'role', 'aria-label', 'id', 'data-name', 'd', 'class', 'data-tone', 'data-c', 'data-small', 'data-join']);
        const tagPattern = /<\/?([a-zA-Z][a-zA-Z0-9-]*)\b([^>]*)>/g;
        let match;
        while ((match = tagPattern.exec(text)) !== null) {
            const tagName = match[1].toLowerCase();
            if (!allowedTags.has(tagName)) return false;

            const attrText = match[2] || '';
            const attrPattern = /([a-zA-Z_:][a-zA-Z0-9_:.-]*)\s*=/g;
            let attrMatch;
            while ((attrMatch = attrPattern.exec(attrText)) !== null) {
                if (!allowedAttrs.has(attrMatch[1].toLowerCase())) return false;
            }
        }

        return true;
    },

    isPositiveInteger(value) {
        return Number.isInteger(Number(value)) && Number(value) > 0;
    },

    isValidLessonFormat(value) {
        return this.isNonEmptyString(value) && ['lesson-card'].includes(value.trim());
    },

    hasDuplicates(items) {
        return new Set(items).size !== items.length;
    },

    isDataFilePath(value) {
        return this.isNonEmptyString(value) && /^\.?\/?data\/.+\.json$/i.test(value.trim().replace(/\\/g, '/'));
    },

    isMapFilePath(value) {
        return this.isNonEmptyString(value) && /^\.?\/?data\/.+\.svg$/i.test(value.trim().replace(/\\/g, '/'));
    },

    validateFrenchLibrarySection(sectionName, data) {
        if (!this.isPlainObject(data)) {
            return { valid: false, reason: `Section de bibliothèque invalide : ${sectionName}.` };
        }

        if (sectionName === 'reading') {
            for (const [category, entries] of Object.entries(data)) {
                if (!Array.isArray(entries) || entries.length === 0) {
                    return { valid: false, reason: `Catégorie de lecture invalide : ${category}.` };
                }

                for (const entry of entries) {
                    if (!this.isPlainObject(entry)) {
                        return { valid: false, reason: `Entrée de lecture invalide : ${category}.` };
                    }

                    if (!this.isNonEmptyString(entry.text)) {
                        return { valid: false, reason: `Texte de lecture absent : ${category}.` };
                    }

                    if (!Array.isArray(entry.syllables) || entry.syllables.length === 0 || entry.syllables.some((syllable) => !this.isNonEmptyString(syllable))) {
                        return { valid: false, reason: `Syllabes invalides : ${category}.` };
                    }

                    const answer = entry.answer || entry.a || entry.text;
                    if (!this.isNonEmptyString(answer)) {
                        return { valid: false, reason: `Réponse de lecture absente : ${category}.` };
                    }

                    if (!Array.isArray(entry.choices) || entry.choices.length < 2 || entry.choices.some((choice) => !this.isNonEmptyString(choice))) {
                        return { valid: false, reason: `Choix de lecture invalides : ${category}.` };
                    }

                    if (!entry.choices.includes(answer)) {
                        return { valid: false, reason: `Réponse de lecture hors choix : ${category}.` };
                    }

                    if (entry.silent !== undefined && (!Array.isArray(entry.silent) || entry.silent.some((index) => !Number.isInteger(Number(index)) || Number(index) < 0))) {
                        return { valid: false, reason: `Index de lettres muettes invalide : ${category}.` };
                    }
                }
            }
        }

        if (sectionName === 'grammar') {
            for (const [category, entries] of Object.entries(data)) {
                if (!Array.isArray(entries) || entries.length === 0) {
                    return { valid: false, reason: `Catégorie de grammaire invalide : ${category}.` };
                }

                for (const entry of entries) {
                    if (!this.isPlainObject(entry)) {
                        return { valid: false, reason: `Entrée de grammaire invalide : ${category}.` };
                    }

                    const isGenderEntry = this.isNonEmptyString(entry.word)
                        && this.isNonEmptyString(entry.gender)
                        && this.isNonEmptyString(entry.article);

                    const isQcmEntry = this.isNonEmptyString(entry.question || entry.sentence)
                        && Array.isArray(entry.choices)
                        && entry.choices.length >= 2
                        && this.isNonEmptyString(entry.answer || entry.a);

                    if (!isGenderEntry && !isQcmEntry) {
                        return { valid: false, reason: `Format de grammaire inconnu : ${category}.` };
                    }
                }
            }
        }

        return { valid: true };
    },

    validateFrenchLibrary(lib) {
        if (!this.isPlainObject(lib)) {
            return { valid: false, reason: 'bibliothèque de langue invalide.' };
        }

        const requiredSections = ['spelling', 'conjugation', 'homophones', 'grammar'];
        for (const section of requiredSections) {
            const check = this.validateFrenchLibrarySection(section, lib[section]);
            if (!check.valid) {
                return check;
            }
        }

        if (lib.reading !== undefined) {
            const readingCheck = this.validateFrenchLibrarySection('reading', lib.reading);
            if (!readingCheck.valid) {
                return readingCheck;
            }
        }

        return { valid: true };
    },

    validateIndexData(data) {
        if (!this.isPlainObject(data) || !Array.isArray(data.grades) || data.grades.length === 0) {
            return { valid: false, reason: 'index.json invalide : grades[] absent ou vide.' };
        }

        const gradeIds = [];

        for (const grade of data.grades) {
            if (!this.isPlainObject(grade)) {
                return { valid: false, reason: "index.json invalide : une classe n'est pas un objet." };
            }
            if (!this.isNonEmptyString(grade.id) || !this.isNonEmptyString(grade.title) || !this.isDataFilePath(grade.dataFile)) {
                return { valid: false, reason: `index.json invalide : classe incomplète (${grade?.id || 'id manquant'}).` };
            }
            gradeIds.push(grade.id.trim());
        }

        if (this.hasDuplicates(gradeIds)) {
            return { valid: false, reason: 'index.json invalide : id de classes dupliqués.' };
        }

        return { valid: true };
    },

    validateGradeData(data) {
        if (!this.isPlainObject(data) || !this.isNonEmptyString(data.gradeId)) {
            return { valid: false, reason: 'Fichier de niveau invalide : gradeId manquant.' };
        }

        if (!Array.isArray(data.subjects) || data.subjects.length === 0) {
            return { valid: false, reason: 'Fichier de niveau invalide : subjects manquants ou vides.' };
        }

        const exerciseIds = [];
        const subjectIds = [];
        const subthemeIds = [];

        for (const subject of data.subjects) {
            if (!this.isPlainObject(subject)) {
                return { valid: false, reason: "Fichier de niveau invalide : une matière n'est pas un objet." };
            }
            if (!this.isNonEmptyString(subject.id) || !this.isNonEmptyString(subject.title) || !Array.isArray(subject.subthemes) || subject.subthemes.length === 0) {
                return { valid: false, reason: `Fichier de niveau invalide : matière incomplète (${subject?.id || 'id manquant'}).` };
            }

            subjectIds.push(subject.id.trim());

            for (const subtheme of subject.subthemes) {
                const check = this.validateSubtheme(subtheme);
                if (!check.valid) {
                    return { valid: false, reason: check.reason };
                }

                subthemeIds.push(subtheme.id.trim());

                const lessonIds = [];
                const lessons = Array.isArray(subtheme.lessons) ? subtheme.lessons : [];
                for (const lesson of lessons) {
                    const lessonCheck = this.validateLesson(lesson);
                    if (!lessonCheck.valid) {
                        return {
                            valid: false,
                            reason: `Fichier de niveau invalide : leçon ${lesson?.id || 'sans id'} dans ${subtheme.id} - ${lessonCheck.reason}`
                        };
                    }
                    lessonIds.push(lesson.id.trim());
                }

                if (this.hasDuplicates(lessonIds)) {
                    return { valid: false, reason: `Fichier de niveau invalide : id de leçons dupliqués dans ${subtheme.id}.` };
                }

                for (const exercise of subtheme.exercises) {
                    const exerciseCheck = this.validateExercise(exercise);
                    if (!exerciseCheck.valid) {
                        return {
                            valid: false,
                            reason: `Fichier de niveau invalide : exercice ${exercise?.id || 'sans id'} dans ${subtheme.id} - ${exerciseCheck.reason}`
                        };
                    }
                    exerciseIds.push(exercise.id.trim());
                }
            }
        }

        if (this.hasDuplicates(subjectIds)) {
            return { valid: false, reason: 'Fichier de niveau invalide : id de matières dupliqués.' };
        }
        if (this.hasDuplicates(subthemeIds)) {
            return { valid: false, reason: 'Fichier de niveau invalide : id de sous-thèmes dupliqués.' };
        }
        if (this.hasDuplicates(exerciseIds)) {
            return { valid: false, reason: 'Fichier de niveau invalide : id d\'exercices dupliqués.' };
        }

        return { valid: true };
    },

    validateSubtheme(subtheme) {
        if (!this.isPlainObject(subtheme)) {
            return { valid: false, reason: "Fichier de niveau invalide : un sous-thème n'est pas un objet." };
        }

        const hasExercises = Array.isArray(subtheme.exercises) && subtheme.exercises.length > 0;
        const hasLessons = Array.isArray(subtheme.lessons) && subtheme.lessons.length > 0;

        if (!this.isNonEmptyString(subtheme.id) || !this.isSafeLessonText(subtheme.title)) {
            return { valid: false, reason: `Fichier de niveau invalide : sous-thème incomplet ou titre non sûr (${subtheme?.id || 'id manquant'}).` };
        }

        if (!hasExercises && !hasLessons) {
            return { valid: false, reason: `Fichier de niveau invalide : sous-thème vide (${subtheme.id}).` };
        }

        if (subtheme.lessons !== undefined && !Array.isArray(subtheme.lessons)) {
            return { valid: false, reason: `Fichier de niveau invalide : lessons invalide dans ${subtheme.id}.` };
        }

        if (subtheme.exercises !== undefined && !Array.isArray(subtheme.exercises)) {
            return { valid: false, reason: `Fichier de niveau invalide : exercises invalide dans ${subtheme.id}.` };
        }

        return { valid: true };
    },

    validateLesson(lesson) {
        if (!this.isPlainObject(lesson)) {
            return { valid: false, reason: 'leçon absente ou mal formée.' };
        }
        if (!this.isNonEmptyString(lesson.id) || !this.isNonEmptyString(lesson.title)) {
            return { valid: false, reason: 'id/title de leçon manquants.' };
        }
        if (!this.isValidLessonFormat(lesson.format)) {
            return { valid: false, reason: 'format de leçon invalide.' };
        }
        if (!Array.isArray(lesson.blocks) || lesson.blocks.length === 0) {
            return { valid: false, reason: 'blocks manquants ou vides pour la leçon.' };
        }

        for (const block of lesson.blocks) {
            const blockCheck = this.validateLessonBlock(block);
            if (!blockCheck.valid) return blockCheck;
        }

        return { valid: true };
    },

    validateLessonBlock(block) {
        if (!this.isPlainObject(block) || !this.isNonEmptyString(block.type)) {
            return { valid: false, reason: 'bloc de leçon invalide.' };
        }

        const type = block.type.trim();
        if (type === 'paragraph') {
            return this.isSafeLessonText(block.text)
                ? { valid: true }
                : { valid: false, reason: 'bloc paragraph sans texte ou texte invalide.' };
        }

        if (type === 'example' || type === 'tip') {
            return this.isSafeLessonText(block.content)
                ? { valid: true }
                : { valid: false, reason: `bloc ${type} sans contenu ou contenu invalide.` };
        }

        if (type === 'bullets') {
            return Array.isArray(block.items) && block.items.length > 0 && block.items.every((item) => this.isSafeLessonText(item))
                ? { valid: true }
                : { valid: false, reason: 'bloc bullets invalide.' };
        }

        // Mots à écouter : texte dit par la voix de l'appareil + sa traduction.
        if (type === 'listen') {
            return (block.lang === undefined || ['fr', 'en'].includes(block.lang))
                && Array.isArray(block.items) && block.items.length > 0
                && block.items.every((item) => this.isPlainObject(item)
                    && this.isSafeLessonText(item.text) && this.isSafeLessonText(item.meaning)
                    && (item.icon === undefined || this.isSafeLessonText(item.icon)))
                ? { valid: true }
                : { valid: false, reason: 'bloc listen invalide (text et meaning attendus, lang fr ou en).' };
        }

        if (type === 'mini-table') {
            const hasHeaders = Array.isArray(block.headers)
                && block.headers.length >= 2
                && block.headers.every((item) => this.isSafeLessonText(item));
            const hasRows = Array.isArray(block.rows)
                && block.rows.length > 0
                && block.rows.every((row) =>
                    Array.isArray(row)
                    && row.length === block.headers.length
                    && row.every((cell) => this.isSafeLessonText(cell))
                );

            return hasHeaders && hasRows
                ? { valid: true }
                : { valid: false, reason: 'bloc mini-table invalide.' };
        }

        // Quiz d'ancrage de fin de leçon : QCM court qui vérifie la
        // compréhension. Reste dans le pipeline leçon (pas un moteur) : il ne
        // doit jamais créer de record, sous peine de fausser les badges de
        // maîtrise. Bloc optionnel : les leçons sans check restent valides.
        if (type === 'check') {
            if (!this.isSafeLessonText(block.question)) {
                return { valid: false, reason: 'bloc check sans question ou question invalide.' };
            }
            const hasChoices = Array.isArray(block.choices)
                && block.choices.length >= 2
                && block.choices.length <= 4
                && block.choices.every((choice) => this.isSafeLessonText(choice));
            if (!hasChoices) {
                return { valid: false, reason: 'bloc check : choices doit contenir 2 à 4 propositions valides.' };
            }
            if (!this.isSafeLessonText(block.answer)) {
                return { valid: false, reason: 'bloc check sans answer ou answer invalide.' };
            }
            if (!block.choices.includes(block.answer)) {
                return { valid: false, reason: 'bloc check : answer doit figurer dans choices.' };
            }
            const uniqueChoices = new Set(block.choices);
            if (uniqueChoices.size !== block.choices.length) {
                return { valid: false, reason: 'bloc check : choices contient des doublons.' };
            }
            if (block.explanation !== undefined && !this.isSafeLessonText(block.explanation)) {
                return { valid: false, reason: 'bloc check : explanation non sûre.' };
            }
            return { valid: true };
        }

        return { valid: false, reason: `type de bloc de leçon inconnu (${type}).` };
    },

    validateExercise(exercise) {
        if (!this.isPlainObject(exercise)) {
            return { valid: false, reason: 'exercice absent ou mal formé.' };
        }
        if (!this.isNonEmptyString(exercise.id) || !this.isSafeLessonText(exercise.title)) {
            return { valid: false, reason: 'id/title manquants ou titre non sûr.' };
        }
        if (exercise.subtitle !== undefined && !this.isSafeLessonText(exercise.subtitle)) {
            return { valid: false, reason: 'subtitle non sûr.' };
        }
        if (!this.isNonEmptyString(exercise.engine)) {
            return { valid: false, reason: 'engine manquant.' };
        }
        if (!this.knownEngines.has(exercise.engine)) {
            return { valid: false, reason: `engine inconnu (${exercise.engine}).` };
        }
        if (!this.isPlainObject(exercise.params)) {
            return { valid: false, reason: 'params manquants ou invalides.' };
        }
        if (!this.isPositiveInteger(exercise.params.questions)) {
            return { valid: false, reason: 'paramètre questions invalide.' };
        }
        if (exercise.params.dataFile && !this.isDataFilePath(exercise.params.dataFile)) {
            return { valid: false, reason: 'dataFile invalide.' };
        }
        if (exercise.timeLimitSeconds !== undefined) {
            const t = Number(exercise.timeLimitSeconds);
            if (!Number.isFinite(t) || !Number.isInteger(t) || t < 5 || t > 600) {
                return { valid: false, reason: 'timeLimitSeconds invalide (5 à 600 secondes attendues).' };
            }
        }
        if (exercise.params.choices && (!Array.isArray(exercise.params.choices) || exercise.params.choices.length < 2)) {
            return { valid: false, reason: 'choices doit contenir au moins 2 options.' };
        }
        if (exercise.params.options && (!Array.isArray(exercise.params.options) || exercise.params.options.length < 2)) {
            return { valid: false, reason: 'options doit contenir au moins 2 valeurs.' };
        }
        if (exercise.params.type === 'factual-qcm' && !this.isNonEmptyString(exercise.params.category)) {
            return { valid: false, reason: 'category manquante pour factual-qcm.' };
        }
        if (exercise.params.type === 'data-table-read') {
            if (exercise.params.maxRows !== undefined && (!Number.isFinite(Number(exercise.params.maxRows)) || Number(exercise.params.maxRows) < 3)) {
                return { valid: false, reason: 'maxRows invalide pour data-table-read.' };
            }
            if (exercise.params.maxCols !== undefined && (!Number.isFinite(Number(exercise.params.maxCols)) || Number(exercise.params.maxCols) < 2)) {
                return { valid: false, reason: 'maxCols invalide pour data-table-read.' };
            }
            if (exercise.params.maxValue !== undefined && (!Number.isFinite(Number(exercise.params.maxValue)) || Number(exercise.params.maxValue) < 1)) {
                return { valid: false, reason: 'maxValue invalide pour data-table-read.' };
            }
        }
        if (exercise.params.type === 'pie-chart-read') {
            if (exercise.params.partSets !== undefined && (!Array.isArray(exercise.params.partSets) || exercise.params.partSets.length === 0)) {
                return { valid: false, reason: 'partSets invalide pour pie-chart-read.' };
            }
        }
        if (exercise.params.type === 'average-compute') {
            if (exercise.params.length !== undefined && (!Number.isFinite(Number(exercise.params.length)) || Number(exercise.params.length) < 3)) {
                return { valid: false, reason: 'length invalide pour average-compute.' };
            }
            if (exercise.params.maxValue !== undefined && (!Number.isFinite(Number(exercise.params.maxValue)) || Number(exercise.params.maxValue) < 1)) {
                return { valid: false, reason: 'maxValue invalide pour average-compute.' };
            }
        }
        if (exercise.params.type === 'fraction-operation') {
            if (exercise.params.operator !== undefined && !['add', 'sub'].includes(exercise.params.operator)) {
                return { valid: false, reason: 'operator invalide pour fraction-operation.' };
            }
            if (exercise.params.level !== undefined) {
                const lvl = Number(exercise.params.level);
                if (!Number.isFinite(lvl) || lvl < 1 || lvl > 3) {
                    return { valid: false, reason: 'level invalide pour fraction-operation (1-3 attendu).' };
                }
            }
            if (exercise.params.maxDenom !== undefined) {
                const md = Number(exercise.params.maxDenom);
                if (!Number.isFinite(md) || md < 2) {
                    return { valid: false, reason: 'maxDenom invalide pour fraction-operation.' };
                }
            }
        }
        if (exercise.params.type === 'operation-posed') {
            if (exercise.params.operator !== undefined && !['add', 'sub', 'mult'].includes(exercise.params.operator)) {
                return { valid: false, reason: 'operator invalide pour operation-posed.' };
            }
            if (exercise.params.level !== undefined) {
                const lvl = Number(exercise.params.level);
                if (!Number.isFinite(lvl) || lvl < 1 || lvl > 5) {
                    return { valid: false, reason: 'level invalide pour operation-posed (1-5 attendu).' };
                }
            }
            if (exercise.params.maxResult !== undefined) {
                const mr = Number(exercise.params.maxResult);
                if (!Number.isInteger(mr) || mr < 20 || mr > 20000) {
                    return { valid: false, reason: 'maxResult invalide pour operation-posed (entier 20-20000 attendu).' };
                }
            }
            if (exercise.params.decimals !== undefined) {
                const dec = Number(exercise.params.decimals);
                if (!Number.isFinite(dec) || dec < 0 || dec > 2) {
                    return { valid: false, reason: 'decimals invalide pour operation-posed (0-2 attendu).' };
                }
            }
            if (exercise.params.carry !== undefined && typeof exercise.params.carry !== 'boolean') {
                return { valid: false, reason: 'carry invalide pour operation-posed (booléen attendu).' };
            }
            if (exercise.params.mixed !== undefined && typeof exercise.params.mixed !== 'boolean') {
                return { valid: false, reason: 'mixed invalide pour operation-posed (booléen attendu).' };
            }
            if (exercise.params.showCarries !== undefined && typeof exercise.params.showCarries !== 'boolean') {
                return { valid: false, reason: 'showCarries invalide pour operation-posed (booléen attendu).' };
            }
        }
        if (exercise.params.type === 'division-posed') {
            // divisors : liste d'entiers 2-99 ; dividend : [min, max] entiers croissants (10 à 99 999).
            const dv = exercise.params.divisors;
            if (dv !== undefined && (!Array.isArray(dv) || !dv.length || !dv.every((v) => Number.isInteger(v) && v >= 2 && v <= 99))) {
                return { valid: false, reason: 'divisors invalide pour division-posed (entiers 2-99 attendus).' };
            }
            const dd = exercise.params.dividend;
            if (dd !== undefined && (!Array.isArray(dd) || dd.length !== 2 || !dd.every((v) => Number.isInteger(v) && v >= 10 && v <= 99999) || dd[0] > dd[1])) {
                return { valid: false, reason: 'dividend invalide pour division-posed ([min, max] entiers 10-99999 attendus).' };
            }
        }
        if (exercise.params.type === 'mult') {
            // mode : forme sous laquelle la table est demandée ; tables : tables tirées quand table vaut « mix ».
            if (exercise.params.mode !== undefined && !['produit', 'facteur', 'division', 'mixte'].includes(exercise.params.mode)) {
                return { valid: false, reason: 'mode invalide pour mult (produit, facteur, division ou mixte attendu).' };
            }
            const tb = exercise.params.tables;
            if (tb !== undefined && (!Array.isArray(tb) || !tb.length || !tb.every((v) => Number.isInteger(v) && v >= 2 && v <= 12))) {
                return { valid: false, reason: 'tables invalide pour mult (entiers 2-12 attendus).' };
            }
        }
        if (exercise.params.type === 'complement' && exercise.params.multipleOf !== undefined) {
            const step = Number(exercise.params.multipleOf);
            if (!Number.isInteger(step) || step < 2 || step > 50) {
                return { valid: false, reason: 'multipleOf invalide pour complement (entier 2-50 attendu).' };
            }
        }
        if (exercise.params.type === 'decimal-place' && exercise.params.decimals !== undefined && ![2, 3].includes(exercise.params.decimals)) {
            return { valid: false, reason: 'decimals invalide pour decimal-place (2 ou 3 attendu).' };
        }
        if ((exercise.engine === 'clock' || exercise.params.type === 'clock') && exercise.params.level !== undefined) {
            const lvl = Number(exercise.params.level);
            if (!Number.isInteger(lvl) || lvl < 1 || lvl > 4) {
                return { valid: false, reason: 'level invalide pour clock (1-4 attendu).' };
            }
        }
        if (exercise.params.type === 'homophone-duel' && exercise.params.level !== undefined
            && !['ce1', 'ce2', 'cm1', 'cm2'].includes(exercise.params.level)) {
            return { valid: false, reason: 'level invalide pour homophone-duel (ce1, ce2, cm1 ou cm2 attendu).' };
        }
        if (exercise.params.type === 'division-simple' || exercise.params.type === 'division-reste') {
            // divisors : liste d'entiers 2-99 ; quotient : [min, max] entiers croissants ; ask (division-reste) : quotient | reste.
            const dv = exercise.params.divisors;
            if (dv !== undefined && (!Array.isArray(dv) || !dv.length || !dv.every((v) => Number.isInteger(v) && v >= 2 && v <= 99))) {
                return { valid: false, reason: `divisors invalide pour ${exercise.params.type} (entiers 2-99 attendus).` };
            }
            const qt = exercise.params.quotient;
            if (qt !== undefined && (!Array.isArray(qt) || qt.length !== 2 || !qt.every((v) => Number.isInteger(v) && v >= 1) || qt[0] > qt[1])) {
                return { valid: false, reason: `quotient invalide pour ${exercise.params.type} ([min, max] attendu).` };
            }
            if (exercise.params.ask !== undefined && (exercise.params.type !== 'division-reste' || !['quotient', 'reste'].includes(exercise.params.ask))) {
                return { valid: false, reason: 'ask invalide pour division-reste (quotient ou reste attendu).' };
            }
        }
        if (exercise.params.type === 'pourcentage' && exercise.params.minMultiple !== undefined) {
            const mm = Number(exercise.params.minMultiple);
            if (!Number.isInteger(mm) || mm < 1 || mm > 50) {
                return { valid: false, reason: 'minMultiple invalide pour pourcentage (entier 1-50 attendu).' };
            }
        }
        if (exercise.params.type === 'compare-decimals') {
            if (exercise.params.wholeParts !== undefined && !['same', 'mix'].includes(exercise.params.wholeParts)) {
                return { valid: false, reason: 'wholeParts invalide pour compare-decimals (same ou mix attendu).' };
            }
            if (exercise.params.distinctWriting !== undefined && typeof exercise.params.distinctWriting !== 'boolean') {
                return { valid: false, reason: 'distinctWriting invalide pour compare-decimals (booléen attendu).' };
            }
        }
        if (exercise.params.type === 'calc-mental') {
            // Convention propre à ce type : les opérateurs sont des symboles
            // ('x', '/', '+', '-'), là où operation-posed attend 'add'/'sub'/'mult'.
            // Opérateur absent = multiplication, comportement historique.
            if (exercise.params.operator !== undefined && !['x', '/', '+', '-'].includes(exercise.params.operator)) {
                return { valid: false, reason: "operator invalide pour calc-mental (x, /, + ou - attendu)." };
            }
            if (exercise.params.range !== undefined) {
                const r = exercise.params.range;
                if (!Array.isArray(r) || r.length !== 2 || !r.every((v) => Number.isInteger(v) && v >= 0) || r[0] > r[1]) {
                    return { valid: false, reason: 'range invalide pour calc-mental (2 entiers croissants attendus).' };
                }
            }
            if (exercise.params.operands !== undefined) {
                const ops = exercise.params.operands;
                if (!Array.isArray(ops) || !ops.length || !ops.every((v) => Number.isInteger(v) && v > 0)) {
                    return { valid: false, reason: 'operands invalide pour calc-mental (entiers strictement positifs attendus).' };
                }
            }
            if (exercise.params.decimal !== undefined && (typeof exercise.params.decimal !== 'boolean' || (exercise.params.decimal && exercise.params.operator !== '/'))) {
                return { valid: false, reason: 'decimal invalide pour calc-mental (booléen, réservé à la division).' };
            }
        }
        if (exercise.params.type === 'place-value') {
            // 10 = nombre de rangs nommés par le moteur (unités → milliards).
            // Au-delà, il afficherait « position N » au lieu d'un nom de rang.
            if (exercise.params.digitCount !== undefined) {
                const digits = Number(exercise.params.digitCount);
                if (!Number.isInteger(digits) || digits < 2 || digits > 10) {
                    return { valid: false, reason: 'digitCount invalide pour place-value (2 à 10 attendu).' };
                }
            }
            if (exercise.params.ask !== undefined && !['digit', 'value'].includes(exercise.params.ask)) {
                return { valid: false, reason: 'ask invalide pour place-value (digit ou value attendu).' };
            }
        }
        if (exercise.engine === 'matching' && !this.isNonEmptyString(exercise.params.category)) {
            return { valid: false, reason: 'category manquante pour matching.' };
        }
        if (exercise.engine === 'word-order' && !this.isNonEmptyString(exercise.params.category)) {
            return { valid: false, reason: 'category manquante pour word-order.' };
        }
        if (exercise.engine === 'cloze-fill-in' && !this.isNonEmptyString(exercise.params.category)) {
            return { valid: false, reason: 'category manquante pour cloze-fill-in.' };
        }
        if (exercise.engine === 'board-interactive') {
            if (!this.isNonEmptyString(exercise.params.type) || !['tap-features', 'shape-classify', 'point-on-grid', 'symmetry-complete', 'map-locate', 'memory-match', 'fraction-build', 'angle-classify', 'angle-measure', 'construction-report', 'number-line-place', 'number-line-frame'].includes(exercise.params.type)) {
                return { valid: false, reason: 'type board-interactive invalide.' };
            }
            if (exercise.params.type !== 'fraction-build' && !this.isNonEmptyString(exercise.params.category)) {
                return { valid: false, reason: 'category manquante pour board-interactive.' };
            }
            if (exercise.params.type === 'fraction-build') {
                if (exercise.params.minDenom !== undefined && (!Number.isFinite(Number(exercise.params.minDenom)) || Number(exercise.params.minDenom) < 2)) {
                    return { valid: false, reason: 'minDenom invalide pour fraction-build.' };
                }
                if (exercise.params.maxDenom !== undefined && (!Number.isFinite(Number(exercise.params.maxDenom)) || Number(exercise.params.maxDenom) < 2)) {
                    return { valid: false, reason: 'maxDenom invalide pour fraction-build.' };
                }
                if (exercise.params.hideCount !== undefined && typeof exercise.params.hideCount !== 'boolean') {
                    return { valid: false, reason: 'hideCount invalide pour fraction-build.' };
                }
            }
            if (exercise.params.type === 'map-locate') {
                if (!this.isMapFilePath(exercise.params.mapFile)) {
                    return { valid: false, reason: 'mapFile manquant ou invalide pour map-locate.' };
                }
                if (!this.isNonEmptyString(exercise.params.mapId)) {
                    return { valid: false, reason: 'mapId manquant pour map-locate.' };
                }
            }
        }
        if (exercise.engine === 'timeline') {
            if (!this.isNonEmptyString(exercise.params.grade)) {
                return { valid: false, reason: 'grade manquant pour timeline.' };
            }
            if (!this.isNonEmptyString(exercise.params.mode) || !['order', 'place'].includes(exercise.params.mode)) {
                return { valid: false, reason: 'mode timeline invalide.' };
            }
            if (!this.isNonEmptyString(exercise.params.timelineId)) {
                return { valid: false, reason: 'timelineId manquant.' };
            }
        }
        if (exercise.engine === 'conversion') {
            const validSubtypes = ['roman', 'time', 'metric', 'metric-area'];
            if (!this.isNonEmptyString(exercise.params.subtype) || !validSubtypes.includes(exercise.params.subtype)) {
                return { valid: false, reason: 'subtype conversion invalide.' };
            }
            if (exercise.params.subtype === 'time' && exercise.params.modes !== undefined) {
                const validTimeModes = ['h_to_min', 'min_to_sec', 'hmin_to_min', 'minsec_to_sec'];
                const modesArray = Array.isArray(exercise.params.modes) ? exercise.params.modes : [exercise.params.modes];
                if (modesArray.length === 0 || modesArray.some((m) => !this.isNonEmptyString(m) || !validTimeModes.includes(m))) {
                    return { valid: false, reason: 'modes conversion/time invalide.' };
                }
            }
            if (exercise.params.subtype === 'metric-area' && exercise.params.range !== undefined) {
                const r = exercise.params.range;
                if (!Array.isArray(r) || r.length !== 2 || !Number.isFinite(Number(r[0])) || !Number.isFinite(Number(r[1]))
                    || Number(r[0]) < 0 || Number(r[1]) > 3 || Number(r[0]) > Number(r[1])) {
                    return { valid: false, reason: 'range invalide pour metric-area (attendu [0-3, 0-3]).' };
                }
            }
            if (exercise.params.subtype === 'metric' && exercise.params.decimals !== undefined && ![0, 1, 2].includes(exercise.params.decimals)) {
                return { valid: false, reason: 'decimals invalide pour metric (0, 1 ou 2 attendu).' };
            }
            if (exercise.params.subtype === 'metric' && exercise.params.units !== undefined) {
                const metricUnits = {
                    longueur: ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'],
                    masse: ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'],
                    capacite: ['kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL']
                };
                const allowedUnits = metricUnits[exercise.params.unitType || 'longueur'];
                const u = exercise.params.units;
                if (!allowedUnits || !Array.isArray(u) || u.length < 2 || u.some((x) => !allowedUnits.includes(x))) {
                    return { valid: false, reason: 'units invalide pour metric (au moins 2 unités du unitType demandé).' };
                }
            }
        }

        if (exercise.engine === 'audio-spelling' && exercise.params.lang !== undefined && !['fr', 'en'].includes(exercise.params.lang)) {
            return { valid: false, reason: 'lang invalide pour audio-spelling (fr ou en attendu).' };
        }
        if (exercise.engine === 'audio-spelling' && exercise.params.unit !== undefined && !['mot', 'syllabe'].includes(exercise.params.unit)) {
            // unit : ce que la dictée fait écrire (la consigne le dit) ; une phrase est reconnue à ses espaces.
            return { valid: false, reason: 'unit invalide pour audio-spelling (mot ou syllabe attendu).' };
        }

        if (exercise.engine === 'conjugation' && exercise.params.persons !== undefined) {
            const validPersons = ['Je', 'Tu', 'Il', 'Elle', 'On', 'Nous', 'Vous', 'Ils', 'Elles'];
            const pr = exercise.params.persons;
            if (!Array.isArray(pr) || pr.length === 0 || pr.some((x) => !validPersons.includes(x))) {
                return { valid: false, reason: 'persons invalide pour conjugation (liste non vide parmi Je, Tu, Il, Elle, On, Nous, Vous, Ils, Elles).' };
            }
        }

        return { valid: true };
    },

    validateExerciseData(exercise, dataSet) {
        if (!exercise?.params?.dataFile) {
            return { valid: true };
        }

        if (!this.isPlainObject(dataSet)) {
            return { valid: false, reason: 'dataset absent ou invalide.' };
        }

        if (exercise.params?.type === 'factual-qcm') {
            return this.validateFactualDataset(exercise, dataSet);
        }

        if (exercise.engine === 'board-interactive') {
            return this.validateBoardDataset(exercise, dataSet);
        }

        if (exercise.engine === 'timeline') {
            return this.validateTimelineDataset(exercise, dataSet);
        }

        if (exercise.engine === 'matching') {
            return this.validateMatchingDataset(exercise, dataSet);
        }

        if (exercise.engine === 'word-order') {
            return this.validateWordOrderDataset(exercise, dataSet);
        }

        return { valid: true };
    },

    validateFactualDataset(exercise, dataSet) {
        if (!this.isPlainObject(dataSet.categories)) {
            return { valid: false, reason: 'dataset documentaire sans categories.' };
        }

        const pool = dataSet.categories[exercise.params.category];
        if (!Array.isArray(pool) || pool.length === 0) {
            return { valid: false, reason: `Catégorie documentaire introuvable (${exercise.params.category}).` };
        }

        const invalidItem = pool.find((item) =>
            !this.isPlainObject(item) ||
            !this.isSafeLessonText(item.question) ||
            !Array.isArray(item.choices) ||
            item.choices.length < 2 ||
            !item.choices.every((choice) => this.isSafeLessonText(choice)) ||
            !this.isNonEmptyString(item.answer) ||
            !item.choices.includes(item.answer) ||
            (item.context !== undefined && !this.isSafeLessonText(item.context)) ||
            (item.audio !== undefined && !this.isSafeLessonText(item.audio)) ||
            (item.explanation !== undefined && !this.isSafeLessonText(item.explanation))
        );

        if (invalidItem) {
            return { valid: false, reason: `question documentaire invalide ou non sûre dans ${exercise.params.category}.` };
        }

        return { valid: true };
    },

    validateBoardDataset(exercise, dataSet) {
        if (!this.isPlainObject(dataSet.categories)) {
            return { valid: false, reason: 'dataset interactif sans categories.' };
        }

        const pool = dataSet.categories[exercise.params.category];
        if (!Array.isArray(pool) || pool.length === 0) {
            return { valid: false, reason: `Catégorie interactive introuvable (${exercise.params.category}).` };
        }

        for (const item of pool) {
            if (exercise.params.type === 'map-locate') {
                if (!this.isPlainObject(item)
                    || !this.isSafeLessonText(item.targetZoneId)
                    || !/^[a-z0-9-]+$/i.test(item.targetZoneId)
                    || !this.isSafeLessonText(item.targetLabel)
                    || (item.prompt !== undefined && !this.isSafeLessonText(item.prompt))) {
                    return { valid: false, reason: `map-locate invalide dans ${exercise.params.category}.` };
                }
                continue;
            }

            if (exercise.params.type === 'memory-match') {
                const pairs = Array.isArray(item.pairs) ? item.pairs : [];
                const validPairs = pairs.length >= 3 && pairs.every((pair) =>
                    Array.isArray(pair) && pair.length === 2
                    && this.isSafeLessonText(pair[0]) && this.isSafeLessonText(pair[1])
                );
                if (!this.isPlainObject(item)
                    || (item.title !== undefined && !this.isSafeLessonText(item.title))
                    || (item.explanation !== undefined && !this.isSafeLessonText(item.explanation))
                    || !validPairs) {
                    return { valid: false, reason: `memory-match invalide dans ${exercise.params.category}.` };
                }
                continue;
            }

            if (!this.isPlainObject(item) || !this.isSafeLessonText(item.prompt) || !this.isPlainObject(item.board)) {
                return { valid: false, reason: `Entrée interactive invalide dans ${exercise.params.category}.` };
            }

            if (exercise.params.type === 'tap-features') {
                const features = Array.isArray(item.features) && item.features.length > 0;
                const validFeatures = features && item.features.every((feature) =>
                    this.isPlainObject(feature)
                    && this.isNonEmptyString(feature.id)
                    && Number.isFinite(Number(feature.x))
                    && Number.isFinite(Number(feature.y))
                    && typeof feature.correct === 'boolean'
                );
                if (!validFeatures) {
                    return { valid: false, reason: `tap-features invalide dans ${exercise.params.category}.` };
                }
            }

            if (exercise.params.type === 'shape-classify') {
                const figures = Array.isArray(item.figures) && item.figures.length > 0;
                const buckets = Array.isArray(item.buckets) && item.buckets.length > 1;
                const answer = this.isPlainObject(item.answer);
                if (!figures || !buckets || !answer) {
                    return { valid: false, reason: `shape-classify invalide dans ${exercise.params.category}.` };
                }
            }

            if (exercise.params.type === 'point-on-grid') {
                const target = item.task?.target;
                if (!this.isPlainObject(item.task) || !Array.isArray(target) || target.length !== 2) {
                    return { valid: false, reason: `point-on-grid invalide dans ${exercise.params.category}.` };
                }
                // La grille a width colonnes et height lignes, numérotées à partir de 0 :
                // une cible au-delà (ex. (8 ; 8) sur 10 × 8) n'a aucune intersection à toucher.
                const largeur = Number(item.board?.width);
                const hauteur = Number(item.board?.height);
                if (Number.isFinite(largeur) && Number.isFinite(hauteur)
                    && (!(Number(target[0]) >= 0) || !(Number(target[1]) >= 0) || Number(target[0]) > largeur - 1 || Number(target[1]) > hauteur - 1)) {
                    return { valid: false, reason: `point-on-grid : cible hors du quadrillage dans ${exercise.params.category}.` };
                }
                // board.outline (facultatif) : contour dessiné derrière la grille, suite de points [x, y] de la grille.
                const contour = item.board?.outline;
                if (contour !== undefined && (!Array.isArray(contour) || contour.length < 3
                    || contour.some((p) => !Array.isArray(p) || p.length !== 2 || !Number.isFinite(Number(p[0])) || !Number.isFinite(Number(p[1]))))) {
                    return { valid: false, reason: `point-on-grid : contour invalide dans ${exercise.params.category}.` };
                }
            }

            if (exercise.params.type === 'symmetry-complete') {
                const givenPoints = Array.isArray(item.givenPoints) && item.givenPoints.length > 0;
                const targetPoints = Array.isArray(item.targetPoints) && item.targetPoints.length > 0;
                if (!givenPoints || !targetPoints) {
                    return { valid: false, reason: `symmetry-complete invalide dans ${exercise.params.category}.` };
                }
            }

            if (exercise.params.type === 'number-line-place') {
                const tickCount = Number(item.board?.tickCount);
                const targetIndex = Number(item.task?.targetIndex);
                const boardValid = this.isPlainObject(item.board) && Number.isInteger(tickCount) && tickCount >= 2;
                const targetValid = this.isPlainObject(item.task) && Number.isInteger(targetIndex) && targetIndex >= 0 && targetIndex < tickCount;
                if (!boardValid || !targetValid) {
                    return { valid: false, reason: `number-line-place invalide dans ${exercise.params.category}.` };
                }
            }

            if (exercise.params.type === 'number-line-frame') {
                const tickCount = Number(item.board?.tickCount);
                const boardValid = this.isPlainObject(item.board) && Number.isInteger(tickCount) && tickCount >= 2;
                const indices = Array.isArray(item.targetIndices) ? item.targetIndices.map((value) => Number(value)) : [];
                const indicesValid = indices.length === 2
                    && indices.every((value) => Number.isInteger(value) && value >= 0 && value < tickCount)
                    && indices[0] !== indices[1];
                if (!boardValid || !indicesValid) {
                    return { valid: false, reason: `number-line-frame invalide dans ${exercise.params.category}.` };
                }
            }

            if (exercise.params.type === 'angle-measure') {
                const answerDegrees = Number(item.answerDegrees);
                const answerValid = Number.isFinite(answerDegrees) && answerDegrees >= 0 && answerDegrees <= 360;
                const choices = Array.isArray(item.choices) ? item.choices.map((value) => Number(value)) : [];
                const choicesValid = choices.length >= 3
                    && choices.every((value) => Number.isFinite(value) && value >= 0 && value <= 360)
                    && choices.includes(answerDegrees);
                // Champs facultatifs du tracé : orientation du rapporteur (baseAngle, degrés) et graduation de degré en degré (fine).
                const drawing = item.drawing && typeof item.drawing === 'object' ? item.drawing : {};
                const baseAngleValid = drawing.baseAngle === undefined
                    || (Number.isFinite(Number(drawing.baseAngle)) && Math.abs(Number(drawing.baseAngle)) <= 360);
                const fineValid = drawing.fine === undefined || typeof drawing.fine === 'boolean';
                if (!answerValid || !choicesValid || !baseAngleValid || !fineValid) {
                    return { valid: false, reason: `angle-measure invalide dans ${exercise.params.category}.` };
                }
            }

            if (exercise.params.type === 'construction-report') {
                const width = Number(item.board?.width);
                const height = Number(item.board?.height);
                const boardValid = Number.isInteger(width) && width >= 2 && Number.isInteger(height) && height >= 2;
                const inGrid = (point) => Array.isArray(point) && point.length === 2
                    && Number.isInteger(Number(point[0])) && Number.isInteger(Number(point[1]))
                    && Number(point[0]) >= 0 && Number(point[0]) < width
                    && Number(point[1]) >= 0 && Number(point[1]) < height;
                const centerValid = boardValid && inGrid(item.center);
                const radius = Number(item.radius);
                const radiusValid = Number.isInteger(radius) && radius >= 1;
                const candidates = Array.isArray(item.candidates) ? item.candidates : [];
                let candidatesValid = candidates.length >= 2 && candidates.every(inGrid);
                let exactCount = 0;
                if (centerValid && radiusValid && candidatesValid) {
                    for (const point of candidates) {
                        const dx = Number(point[0]) - Number(item.center[0]);
                        const dy = Number(point[1]) - Number(item.center[1]);
                        if (dx * dx + dy * dy === radius * radius) exactCount++;
                    }
                }
                if (!centerValid || !radiusValid || !candidatesValid || exactCount !== 1) {
                    return { valid: false, reason: `construction-report invalide dans ${exercise.params.category}.` };
                }
            }
        }

        return { valid: true };
    },

    validateMatchingDataset(exercise, dataSet) {
        if (!this.isPlainObject(dataSet.categories)) {
            return { valid: false, reason: 'dataset appariement sans categories.' };
        }

        const pool = dataSet.categories[exercise.params.category];
        if (!Array.isArray(pool) || pool.length === 0) {
            return { valid: false, reason: `Catégorie d'appariement introuvable (${exercise.params.category}).` };
        }

        const invalidItem = pool.find((item) =>
            !this.isPlainObject(item) ||
            (item.title !== undefined && !this.isSafeLessonText(item.title)) ||
            (item.explanation !== undefined && !this.isSafeLessonText(item.explanation)) ||
            !Array.isArray(item.pairs) ||
            item.pairs.length < 2 ||
            item.pairs.some((pair) =>
                !Array.isArray(pair) ||
                pair.length !== 2 ||
                !this.isSafeLessonText(pair[0]) ||
                !this.isSafeLessonText(pair[1])
            )
        );

        if (invalidItem) {
            return { valid: false, reason: `appariement invalide ou non sûr dans ${exercise.params.category}.` };
        }

        return { valid: true };
    },

    validateWordOrderDataset(exercise, dataSet) {
        if (!this.isPlainObject(dataSet.categories)) {
            return { valid: false, reason: 'dataset remise en ordre sans categories.' };
        }

        const pool = dataSet.categories[exercise.params.category];
        if (!Array.isArray(pool) || pool.length === 0) {
            return { valid: false, reason: `Catégorie remise en ordre introuvable (${exercise.params.category}).` };
        }

        const invalidItem = pool.find((item) => {
            if (!this.isPlainObject(item)) return true;
            const sentenceOk = Array.isArray(item.sentences)
                ? item.sentences.length >= 3 && item.sentences.every((s) => this.isSafeLessonText(s))
                : this.isSafeLessonText(item.sentence) && item.sentence.trim().split(/\s+/).length >= 3;
            if (!sentenceOk) return true;
            if (item.instruction !== undefined && !this.isSafeLessonText(item.instruction)) return true;
            if (item.explanation !== undefined && !this.isSafeLessonText(item.explanation)) return true;
            // variantes : autres phrases correctes, faites exactement des mêmes mots que `sentence`
            if (item.variantes !== undefined) {
                const mots = (s) => String(s).trim().split(/\s+/).sort().join('\u0001');
                if (!Array.isArray(item.variantes) || Array.isArray(item.sentences) || typeof item.sentence !== 'string'
                    || item.variantes.some((v) => !this.isSafeLessonText(v) || mots(v) !== mots(item.sentence))) return true;
            }
            return false;
        });

        if (invalidItem) {
            return { valid: false, reason: `phrase invalide dans ${exercise.params.category}.` };
        }

        return { valid: true };
    },

    validateTimelineDataset(exercise, dataSet) {
        if (!this.isPlainObject(dataSet.grades)) {
            return { valid: false, reason: 'dataset frise sans grades.' };
        }

        const gradeId = String(exercise.params.grade || '').toLowerCase();
        const gradeData = dataSet.grades[gradeId];
        if (!this.isPlainObject(gradeData)) {
            return { valid: false, reason: `grade de frise introuvable (${gradeId}).` };
        }

        const events = Array.isArray(gradeData.events) ? gradeData.events : [];
        const timelines = Array.isArray(gradeData.timelines) ? gradeData.timelines : [];
        const periods = Array.isArray(gradeData.periods) ? gradeData.periods : [];

        if (events.length === 0 || timelines.length === 0) {
            return { valid: false, reason: 'dataset frise incomplet : events/timelines manquants.' };
        }

        const eventIds = events.map((event) => event?.id).filter(Boolean);
        if (this.hasDuplicates(eventIds)) {
            return { valid: false, reason: "dataset frise invalide : id d'events dupliqués." };
        }

        const periodIds = periods.map((period) => period?.id).filter(Boolean);
        const timeline = timelines.find((item) => item?.id === exercise.params.timelineId);
        if (!timeline) {
            return { valid: false, reason: `timeline introuvable (${exercise.params.timelineId}).` };
        }

        if (!Array.isArray(timeline.items) || timeline.items.length < 1) {
            return { valid: false, reason: `timeline invalide (${exercise.params.timelineId}) : items manquants.` };
        }

        if (!this.isNonEmptyString(timeline.mode) || !['order', 'place'].includes(timeline.mode)) {
            return { valid: false, reason: `timeline invalide (${exercise.params.timelineId}) : mode inconnu.` };
        }

        if (timeline.mode !== exercise.params.mode) {
            return { valid: false, reason: `timeline incohérente (${exercise.params.timelineId}) : mode inattendu.` };
        }

        const eventMap = new Map(events.map((event) => [event.id, event]));
        const missingItems = timeline.items.filter((id) => !eventMap.has(id));
        if (missingItems.length > 0) {
            return { valid: false, reason: `timeline invalide (${exercise.params.timelineId}) : events introuvables (${missingItems.join(', ')}).` };
        }

        const invalidEvent = events.find((event) =>
            !this.isPlainObject(event) ||
            !this.isNonEmptyString(event.id) ||
            !this.isNonEmptyString(event.label) ||
            !Number.isFinite(Number(event.year)) ||
            !this.isNonEmptyString(event.period)
        );
        if (invalidEvent) {
            return { valid: false, reason: `event de frise invalide (${invalidEvent?.id || 'sans id'}).` };
        }

        if (periods.length > 0) {
            const unknownPeriod = events.find((event) => !periodIds.includes(event.period));
            if (unknownPeriod) {
                return { valid: false, reason: `event de frise avec période inconnue (${unknownPeriod.id}).` };
            }
        }

        if (timeline.mode === 'place') {
            const range = Array.isArray(timeline.range) ? timeline.range : null;
            if (!range || range.length !== 2 || !Number.isFinite(Number(range[0])) || !Number.isFinite(Number(range[1]))) {
                return { valid: false, reason: `timeline place invalide (${exercise.params.timelineId}) : range absent ou invalide.` };
            }
            if (!Number.isFinite(Number(timeline.step)) || Number(timeline.step) <= 0) {
                return { valid: false, reason: `timeline place invalide (${exercise.params.timelineId}) : step invalide.` };
            }
        }

        return { valid: true };
    },

    validateProblem(problem) {
        if (!problem || typeof problem !== 'object') {
            return { valid: false, reason: 'Réponse moteur absente.' };
        }

        if (problem.answer === undefined || problem.answer === null) {
            return { valid: false, reason: 'Réponse moteur sans answer.' };
        }

        return { valid: true };
    }
};

window.Validators = Validators;

