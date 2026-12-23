const UIDocumentary = {
    // ui-documentary.js n'est chargé que dans le flux SPA complet (index.html),
    // toujours après security.js — pas de fallback local nécessaire ici,
    // contrairement à ui.js qui doit aussi fonctionner depuis preview-local.html.
    _escape(value) {
        return SecurityUtils.escapeHtml(value);
    },

    _safeAttr(value) {
        return SecurityUtils.escapeAttr(value);
    },

    drawTimelineOrder(p) {
        const d = p.data || {};
        const cards = Array.isArray(d.cards) ? d.cards : [];
        const currentOrder = Array.isArray(d.currentOrder) ? d.currentOrder : cards.map((card) => card.id);
        const orderedCards = currentOrder
            .map((id) => cards.find((card) => card.id === id))
            .filter(Boolean);
        const selectedId = d.selectedId || "";

        return `
            <div class="timeline-card timeline-card--order">
                <div class="timeline-badge">FRISE</div>
                <div class="timeline-title">${this._escape(d.title || "Remets dans l'ordre")}</div>
                <div class="timeline-helper">Sélectionne un repère puis déplace-le avec les flèches.</div>
                <div class="timeline-order-list">
                    ${orderedCards.map((card, index) => `
                        <button class="timeline-event-card ${selectedId === card.id ? 'is-selected' : ''}" data-val="timeline-order:${this._safeAttr(card.id)}">
                            <span class="timeline-event-rank">${index + 1}</span>
                            <span class="timeline-event-icon">${this._escape(card.icon || '\u{1F4CD}')}</span>
                            <span class="timeline-event-text">${this._escape(card.label)}</span>
                        </button>
                    `).join('')}
                </div>
                <div class="timeline-controls">
                    <button class="btn btn--soft key timeline-control" data-val="timeline-move-left">\u2190 Plus ancien</button>
                    <button class="btn btn--soft key timeline-control" data-val="timeline-move-right">Plus r\u00e9cent \u2192</button>
                </div>
            </div>`;
    },

    drawTimelinePlace(p) {
        const d = p.data || {};
        const selectedYear = (d.selectedYear ?? "").toString();
        const markers = Array.isArray(d.markers) ? d.markers : [];
        const range = Array.isArray(d.range) ? d.range : [0, 1];
        const start = Number(range[0] || 0);
        const end = Number(range[1] || 1);

        return `
            <div class="timeline-card timeline-card--place">
                <div class="timeline-badge">FRISE</div>
                <div class="timeline-title">${this._escape(d.title || "Place sur la frise")}</div>
                <div class="timeline-target">
                    <span class="timeline-target-icon">${this._escape(d.icon || '\u{1F4CD}')}</span>
                    <span class="timeline-target-label">${this._escape(d.prompt || "Repère historique")}</span>
                </div>
                <div class="timeline-helper">Choisis la date juste sur la graduation.</div>
                <div class="timeline-ruler">
                    <div class="timeline-ruler-ends">
                        <span>${start}</span>
                        <span>${end}</span>
                    </div>
                    <div class="timeline-ruler-line"></div>
                    <div class="timeline-ruler-slots">
                        ${markers.map((year, index) => `
                            <button class="timeline-slot ${selectedYear === year.toString() ? 'is-selected' : ''} ${index % 2 === 0 ? 'is-top' : 'is-bottom'}" data-val="timeline-place:${this._safeAttr(year)}">
                                <span class="timeline-slot-stem"></span>
                                <span class="timeline-slot-tick"></span>
                                <span class="timeline-slot-label">${this._escape(year)}</span>
                            </button>
                        `).join('')}
                    </div>
                </div>
            </div>`;
    },

    drawMatching(p) {
        const d = p.data || {};
        const left = Array.isArray(d.left) ? d.left : [];
        const right = Array.isArray(d.right) ? d.right : [];
        const matches = d.matches || {};
        const selectedLeft = d.selectedLeft;
        const revealed = !!d.revealed;
        const matchedRightIds = new Set(Object.values(matches));
        const leftIdsInMatchOrder = Object.keys(matches).map(Number);
        const badgeNumber = (leftId) => leftIdsInMatchOrder.indexOf(leftId) + 1;

        return `
            <div class="matching-card">
                <div class="matching-helper">Touche un élément à gauche, puis sa correspondance à droite.</div>
                <div class="matching-columns">
                    <div class="matching-column matching-column--left">
                        ${left.map((entry) => {
                            const isMatched = Object.prototype.hasOwnProperty.call(matches, entry.id);
                            const isSelected = selectedLeft === entry.id;
                            let stateCls = isMatched ? 'is-matched' : '';
                            let isWrong = false;
                            if (revealed && isMatched) {
                                isWrong = matches[entry.id] !== entry.id;
                                stateCls = isWrong ? 'is-incorrect' : 'is-correct';
                            }
                            const cls = ['matching-item', stateCls, isSelected ? 'is-selected' : ''].filter(Boolean).join(' ');
                            const badge = isMatched ? `<span class="matching-badge">${badgeNumber(entry.id)}</span>` : '';
                            const correctEntry = isWrong ? right.find((r) => r.id === entry.id) : null;
                            const hint = correctEntry
                                ? `<div class="matching-hint">Bonne réponse : ${this._escape(correctEntry.label)}</div>`
                                : '';
                            return `<div class="matching-pair">
                                <button class="${cls}" data-val="matching-select:left:${this._safeAttr(entry.id)}" ${isMatched ? 'disabled' : ''}>${badge}${this._escape(entry.label)}</button>
                                ${hint}
                            </div>`;
                        }).join('')}
                    </div>
                    <div class="matching-column matching-column--right">
                        ${right.map((entry) => {
                            const isMatched = matchedRightIds.has(entry.id);
                            let stateCls = isMatched ? 'is-matched' : '';
                            let badge = '';
                            if (isMatched) {
                                const pairedLeftId = Number(Object.keys(matches).find((leftId) => matches[leftId] === entry.id));
                                badge = `<span class="matching-badge">${badgeNumber(pairedLeftId)}</span>`;
                                if (revealed) stateCls = (pairedLeftId === entry.id) ? 'is-correct' : 'is-incorrect';
                            }
                            const cls = ['matching-item', stateCls].filter(Boolean).join(' ');
                            return `<button class="${cls}" data-val="matching-select:right:${this._safeAttr(entry.id)}" ${isMatched ? 'disabled' : ''}>${badge}${this._escape(entry.label)}</button>`;
                        }).join('')}
                    </div>
                </div>
            </div>`;
    },

    drawWordOrder(p) {
        const d = p.data || {};
        const words = Array.isArray(d.words) ? d.words : [];
        const picked = Array.isArray(d.picked) ? d.picked : [];
        const revealed = !!d.revealed;
        const isStorySequence = !!d.isStorySequence;
        const pickedIds = new Set(picked.map((w) => w.id));
        const available = words.filter((w) => !pickedIds.has(w.id));

        const correctOrder = Array.isArray(d.sentence)
            ? d.sentence
            : (typeof d.sentence === 'string' ? d.sentence.trim().split(/\s+/) : words.map((w) => w.label));

        const tokenCls = isStorySequence ? 'word-order-token word-order-token--sentence' : 'word-order-token';
        const joiner = isStorySequence ? '' : ' ';

        // Ce qu'on range décide de la consigne : des nombres ou des mois ne forment pas une phrase.
        const tousNumeriques = words.length > 0 && words.every((w) => /^\d+$/.test(String(w.label).trim()));
        const NOMS_MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
        const tousMois = words.length > 0 && words.every((w) => NOMS_MOIS.includes(String(w.label).trim().toLowerCase()));

        let pickedHtml;
        if (picked.length) {
            pickedHtml = picked.map((w, pos) => {
                let cls = `${tokenCls} word-order-token--picked`;
                if (revealed) {
                    const isCorrect = correctOrder[pos] === w.label;
                    cls += isCorrect ? ' is-correct' : ' is-incorrect';
                }
                const interactive = revealed ? 'disabled' : `data-val="word-order-remove:${pos}"`;
                return `<button class="${cls}" ${interactive}>${this._escape(w.label)}</button>`;
            }).join(joiner);
        } else {
            // Le placeholder suit ce qu'on range (nombres, mois, phrases, mots).
            const amorce = isStorySequence
                ? 'Touche les phrases ci-dessous pour reconstituer le récit&hellip;'
                : (tousNumeriques
                    ? 'Touche les nombres ci-dessous pour les ranger&hellip;'
                    : (tousMois
                        ? 'Touche les mois ci-dessous pour les ranger&hellip;'
                        : 'Touche les mots ci-dessous dans le bon ordre&hellip;'));
            pickedHtml = `<span class="word-order-placeholder">${amorce}</span>`;
        }

        const availableHtml = available.map((w) => `
            <button class="${tokenCls} word-order-token--available" data-val="word-order-pick:${this._safeAttr(w.id)}">
                ${this._escape(w.label)}
            </button>
        `).join('');

        const correctPhraseHtml = revealed && !available.length
            ? `<div class="word-order-correct-phrase">${correctOrder.map((s) => this._escape(s)).join(isStorySequence ? '<br>' : ' ')}</div>`
            : '';

        return `
            <div class="word-order-card${isStorySequence ? ' word-order-card--story' : ''}">
                <div class="word-order-helper">${isStorySequence ? 'Reconstitue le récit en touchant les phrases dans le bon ordre.' : (tousNumeriques ? 'Range les nombres en les touchant dans le bon ordre.' : (tousMois ? 'Range les mois en les touchant dans le bon ordre.' : 'Construis la phrase en touchant les mots dans le bon ordre.'))}</div>
                <div class="word-order-sentence">
                    ${pickedHtml}
                </div>
                ${correctPhraseHtml}
                <div class="word-order-divider"></div>
                <div class="word-order-bank">
                    ${availableHtml}
                </div>
            </div>`;
    },

    // Schéma d'une figure composée (calcul d'aire) : deux rectangles en L, en T ou accolés, ou un rectangle dont un
    // coin est retiré. Tout est reconstruit à partir de nombres et d'une forme de la liste blanche (rien de ce qui
    // vient des données n'est inséré tel quel) ; les cotes sont celles de l'énoncé, le calcul reste à faire.
    _figureAire(fig) {
        if (!fig || typeof fig !== 'object') return '';
        const forme = ['L', 'T', 'accole', 'retrait'].includes(fig.forme) ? fig.forme : null;
        const unite = fig.unite === 'm' ? 'm' : 'cm';
        const dim = (v) => (Array.isArray(v) && v.length === 2 && v.every((n) => Number.isFinite(Number(n)) && Number(n) > 0 && Number(n) <= 100))
            ? v.map(Number) : null;
        const a = dim(fig.a);
        const b = dim(fig.b);
        if (!forme || !a || !b) return '';
        const [aw, ah] = a;
        const [bw, bh] = b;

        // Rectangles [x, y, largeur, hauteur] dans l'unité de la figure, et cotes [valeur, x, y, décalage x, décalage y, ancrage]
        let rects; let polygone = null; let coupe = null; let W; let H; let cotes;
        if (forme === 'L') {
            W = Math.max(aw, bw); H = ah + bh;
            rects = [[0, 0, aw, ah], [0, ah, bw, bh]];
            cotes = [[aw, aw / 2, 0, 0, -6, 'middle'], [ah, 0, ah / 2, -6, 4, 'end'], [bw, bw / 2, H, 0, 14, 'middle'], [bh, bw, ah + bh / 2, 6, 4, 'start']];
        } else if (forme === 'T') {
            W = Math.max(aw, bw); H = ah + bh;
            rects = [[0, 0, aw, ah], [(W - bw) / 2, ah, bw, bh]];
            cotes = [[aw, aw / 2, 0, 0, -6, 'middle'], [ah, 0, ah / 2, -6, 4, 'end'], [bw, W / 2, H, 0, 14, 'middle'], [bh, (W + bw) / 2, ah + bh / 2, 6, 4, 'start']];
        } else if (forme === 'accole') {
            W = aw + bw; H = Math.max(ah, bh);
            rects = [[0, H - ah, aw, ah], [aw, H - bh, bw, bh]];
            cotes = [[aw, aw / 2, H, 0, 14, 'middle'], [ah, 0, H - ah / 2, -6, 4, 'end'], [bw, aw + bw / 2, H, 0, 14, 'middle'], [bh, W, H - bh / 2, 6, 4, 'start']];
        } else {
            // retrait : rectangle a, dont un carré ou rectangle b est découpé dans le coin supérieur droit
            if (bw >= aw || bh >= ah) return '';
            W = aw; H = ah;
            rects = [];
            polygone = [[0, 0], [aw - bw, 0], [aw - bw, bh], [aw, bh], [aw, ah], [0, ah]];
            coupe = [aw - bw, 0, bw, bh];
            cotes = [[aw, aw / 2, H, 0, 14, 'middle'], [ah, 0, ah / 2, -6, 4, 'end'], [bw, aw - bw / 2, 0, 0, -6, 'middle'], [bh, aw, bh / 2, 6, 4, 'start']];
        }

        // Largeur de la boîte constante (les cotes gardent la même taille d'une figure à l'autre), figure centrée.
        const vw = 280; const padTop = 18; const padBottom = 24;
        const scale = Math.min(200 / W, 120 / H);
        const padX = (vw - W * scale) / 2;
        const vh = Math.round(H * scale + padTop + padBottom);
        const X = (u) => Math.round((padX + u * scale) * 100) / 100;
        const Y = (u) => Math.round((padTop + u * scale) * 100) / 100;
        const S = (u) => Math.round(u * scale * 100) / 100;

        const formes = [];
        if (polygone) {
            formes.push(`<polygon class="factual-figure-a" points="${polygone.map(([x, y]) => `${X(x)},${Y(y)}`).join(' ')}" />`);
            formes.push(`<rect class="factual-figure-coupe" x="${X(coupe[0])}" y="${Y(coupe[1])}" width="${S(coupe[2])}" height="${S(coupe[3])}" />`);
        } else {
            rects.forEach(([x, y, w, h], i) => {
                formes.push(`<rect class="${i === 0 ? 'factual-figure-a' : 'factual-figure-b'}" x="${X(x)}" y="${Y(y)}" width="${S(w)}" height="${S(h)}" />`);
            });
        }
        const textes = cotes.map(([valeur, x, y, dx, dy, ancrage]) =>
            `<text class="factual-figure-cote" x="${X(x) + dx}" y="${Y(y) + dy}" text-anchor="${ancrage}">${valeur} ${unite}</text>`);

        return `
            <svg class="factual-figure" viewBox="0 0 ${vw} ${vh}" role="img" aria-label="Schéma de la figure">
                ${formes.join('')}
                ${textes.join('')}
            </svg>`;
    },

    // Quadrillage à lire (repérage) : colonnes et lignes numérotées à partir du coin en haut à gauche, comme les plateaux de
    // placement ; les points portent une lettre. Nombres entiers bornés et lettres majuscules seules : rien d'autre n'est inséré.
    _figureQuadrillage(fig) {
        if (!fig || typeof fig !== 'object') return '';
        const entier = (v, min, max) => (Number.isInteger(Number(v)) && Number(v) >= min && Number(v) <= max ? Number(v) : null);
        const largeur = entier(fig.largeur, 2, 12);
        const hauteur = entier(fig.hauteur, 2, 12);
        if (largeur === null || hauteur === null || !Array.isArray(fig.points) || !fig.points.length) return '';
        const points = [];
        for (const pt of fig.points.slice(0, 5)) {
            const x = entier(pt && pt.x, 0, largeur);
            const y = entier(pt && pt.y, 0, hauteur);
            const nom = typeof (pt && pt.nom) === 'string' && /^[A-F]$/.test(pt.nom) ? pt.nom : null;
            if (x === null || y === null || nom === null) return '';
            points.push({ x, y, nom });
        }
        const vw = 280; const margeG = 28; const margeD = 16; const margeH = 24; const margeB = 12;
        const pas = Math.min((vw - margeG - margeD) / largeur, 170 / hauteur);
        const gauche = margeG + ((vw - margeG - margeD) - pas * largeur) / 2;
        const vh = Math.round(margeH + pas * hauteur + margeB);
        const arrondi = (n) => Math.round(n * 100) / 100;
        const X = (c) => arrondi(gauche + c * pas);
        const Y = (l) => arrondi(margeH + l * pas);
        const traits = [];
        for (let c = 0; c <= largeur; c++) traits.push(`<line class="factual-figure-grille" x1="${X(c)}" y1="${Y(0)}" x2="${X(c)}" y2="${Y(hauteur)}" />`);
        for (let l = 0; l <= hauteur; l++) traits.push(`<line class="factual-figure-grille" x1="${X(0)}" y1="${Y(l)}" x2="${X(largeur)}" y2="${Y(l)}" />`);
        const graduations = [];
        for (let c = 0; c <= largeur; c++) graduations.push(`<text class="factual-figure-graduation" x="${X(c)}" y="${Y(0) - 8}" text-anchor="middle">${c}</text>`);
        for (let l = 0; l <= hauteur; l++) graduations.push(`<text class="factual-figure-graduation" x="${X(0) - 8}" y="${Y(l) + 4}" text-anchor="end">${l}</text>`);
        const reperes = points.map(({ x, y, nom }) =>
            `<circle class="factual-figure-point" cx="${X(x)}" cy="${Y(y)}" r="5" /><text class="factual-figure-cote" x="${X(x) + 8}" y="${Y(y) + (y === 0 ? 17 : -7)}" text-anchor="start">${nom}</text>`);
        return `
            <svg class="factual-figure" viewBox="0 0 ${vw} ${vh}" role="img" aria-label="Quadrillage avec des points repérés par des lettres">
                ${traits.join('')}
                ${graduations.join('')}
                ${reperes.join('')}
            </svg>`;
    },

    // Plan d'un lieu vu de dessus (école, quartier) : des rectangles nommés sur une grille, une légende de couleurs facultative
    // et la flèche du nord facultative. Nombres entiers bornés et noms courts aux caractères autorisés : tout ce qui sort de
    // ces règles fait renoncer au schéma (le texte de l'énoncé reste lisible) ; les noms sont de toute façon échappés.
    _figurePlan(fig) {
        if (!fig || typeof fig !== 'object') return '';
        const entier = (v, min, max) => (Number.isInteger(Number(v)) && Number(v) >= min && Number(v) <= max ? Number(v) : null);
        const nomValide = (s, max) => typeof s === 'string' && s.length >= 1 && s.length <= max && /^[\p{L}0-9' -]+$/u.test(s);
        const largeur = entier(fig.largeur, 4, 10);
        const hauteur = entier(fig.hauteur, 3, 7);
        if (largeur === null || hauteur === null || !Array.isArray(fig.lieux) || !fig.lieux.length || fig.lieux.length > 8) return '';
        const lieux = [];
        for (const lieu of fig.lieux) {
            const x = entier(lieu && lieu.x, 0, largeur - 1);
            const y = entier(lieu && lieu.y, 0, hauteur - 1);
            const l = entier(lieu && lieu.l, 1, largeur);
            const h = entier(lieu && lieu.h, 1, hauteur);
            const couleur = lieu && lieu.couleur !== undefined ? entier(lieu.couleur, 1, 4) : 1;
            if (x === null || y === null || l === null || h === null || couleur === null || x + l > largeur || y + h > hauteur || !nomValide(lieu.nom, 14)) return '';
            lieux.push({ x, y, l, h, couleur, nom: lieu.nom });
        }
        const legende = [];
        if (fig.legende !== undefined) {
            if (!Array.isArray(fig.legende) || fig.legende.length > 4) return '';
            for (const ligne of fig.legende) {
                const couleur = entier(ligne && ligne.couleur, 1, 4);
                if (couleur === null || !nomValide(ligne.texte, 18)) return '';
                legende.push({ couleur, texte: ligne.texte });
            }
        }
        const nord = fig.nord === true;
        const vw = 300; const margeG = 8; const margeD = nord ? 34 : 8; const margeH = 8;
        const pas = Math.min((vw - margeG - margeD) / largeur, 150 / hauteur);
        const arrondi = (n) => Math.round(n * 100) / 100;
        const X = (c) => arrondi(margeG + c * pas);
        const Y = (l) => arrondi(margeH + l * pas);
        const bas = Y(hauteur);
        const lignesLegende = Math.ceil(legende.length / 2);
        const vh = Math.round(bas + 10 + (lignesLegende ? 6 + lignesLegende * 18 : 0));
        const rects = lieux.map(({ x, y, l, h, couleur, nom }) => {
            const taille = Math.max(8, Math.min(12, (0.9 * l * pas) / (nom.length * 0.56)));
            return `<rect class="factual-plan-lieu factual-plan-c${couleur}" x="${X(x)}" y="${Y(y)}" width="${arrondi(l * pas)}" height="${arrondi(h * pas)}" />`
                + `<text class="factual-plan-nom" x="${arrondi(X(x) + (l * pas) / 2)}" y="${arrondi(Y(y) + (h * pas) / 2 + taille * 0.35)}" text-anchor="middle" font-size="${arrondi(taille)}">${this._escape(nom)}</text>`;
        });
        const boussole = nord
            ? `<polygon class="factual-plan-nord" points="${vw - 20},${margeH + 16} ${vw - 25},${margeH + 28} ${vw - 15},${margeH + 28}" />`
                + `<line class="factual-plan-nord-tige" x1="${vw - 20}" y1="${margeH + 28}" x2="${vw - 20}" y2="${margeH + 48}" />`
                + `<text class="factual-figure-cote" x="${vw - 20}" y="${margeH + 12}" text-anchor="middle">N</text>`
            : '';
        const cles = legende.map(({ couleur, texte }, i) => {
            const cx = margeG + (i % 2) * 140;
            const cy = bas + 16 + Math.floor(i / 2) * 18;
            return `<rect class="factual-plan-lieu factual-plan-c${couleur}" x="${cx}" y="${cy - 10}" width="14" height="12" />`
                + `<text class="factual-plan-legende" x="${cx + 20}" y="${cy}" text-anchor="start">${this._escape(texte)}</text>`;
        });
        return `
            <svg class="factual-figure" viewBox="0 0 ${vw} ${vh}" role="img" aria-label="Plan avec des lieux nommés">
                ${rects.join('')}
                ${boussole}
                ${cles.join('')}
            </svg>`;
    },

    drawFactualCard(p) {
        const d = p.data || {};
        const subjectTitle = this._escape(d.subjectTitle || "Question");
        const prompt = this._escape(d.prompt || p.question || "");
        const context = this._escape((d.context || "").toString().trim());
        const subjectId = (d.subjectId || "general").toString().replace(/[^a-z0-9-]/gi, "").toLowerCase();
        const figure = d.figure && d.figure.forme === 'quadrillage' ? this._figureQuadrillage(d.figure)
            : (d.figure && d.figure.forme === 'plan' ? this._figurePlan(d.figure) : this._figureAire(d.figure));

        const audio = d.audio?.text ? d.audio : null;
        const say = audio ? `data-say="${this._escape(audio.text)}" data-say-lang="${audio.lang === 'en' ? 'en' : 'fr'}"` : '';
        // Sans voix dans cette langue, on montre le texte : la question reste faisable.
        const listen = !audio ? '' : (window.App?.canSpeak?.(audio.lang) === false
            ? `<div class="factual-listen-text" lang="${audio.lang === 'en' ? 'en' : 'fr'}">« ${this._escape(audio.text)} »</div>`
            : `<div class="factual-listen">
                    <button type="button" class="btn factual-listen-btn" ${say}>🔊 Écouter</button>
                    <button type="button" class="btn factual-listen-btn" ${say} data-say-slow="1">🐢 Lentement</button>
                </div>`);

        return `
            <div class="factual-card factual-card-${subjectId}">
                <div class="factual-badge">${subjectTitle}</div>
                ${context ? `
                    <div class="factual-context-block">
                        <div class="factual-context-label">Texte</div>
                        <div class="factual-context">${context}</div>
                    </div>
                ` : ""}
                <div class="factual-question-label">Question</div>
                <div class="factual-question">${prompt}</div>
                ${listen}
                ${figure}
            </div>
        `;
    }
};
