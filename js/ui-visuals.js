const UIVisuals = {
    drawSvgTarget(p) {
        const d = p.data || {};
        const s = 200;
        const c = s / 2;
        const sortedZones = [...(d.zonesDefinitions || [])].sort((a, b) => b - a);
        const colors = ['#4A90E2', '#FF6B6B', '#FFD700', '#48bb78', '#9F7AEA'];

        // Le dessin s'adapte à la largeur de la carte (voir .target-svg) : une taille
        // fixe en pixels le réduisait à ~100 px à côté de la consigne sur téléphone.
        let svg = `<svg class="target-svg" viewBox="0 0 ${s} ${s}" role="img" aria-label="Cible avec ses zones et les flèches plantées">`;

        if (sortedZones.length === 0) return svg + `<text x="100" y="100">Erreur Zone</text></svg>`;

        const n = sortedZones.length;
        const band = 90 / n;
        const radiusOf = (i) => 90 - (i * band);
        const halo = 'fill="#1a202c" stroke="white" stroke-width="5" stroke-linejoin="round" paint-order="stroke"';

        sortedZones.forEach((val, i) => {
            const r = radiusOf(i);
            svg += `<circle cx="${c}" cy="${c}" r="${r}" fill="${colors[i % colors.length]}" stroke="white" stroke-width="2"/>`;
        });

        // Valeur de chaque zone : gros chiffre sombre à liseré blanc (lisible sur bleu,
        // rouge et jaune), toujours en haut de sa bande, y compris dans le disque central.
        sortedZones.forEach((val, i) => {
            const r = radiusOf(i);
            const fs = Math.min(24, band * 0.78);
            const y = c - r + band / 2 + fs * 0.35;
            svg += `<text x="${c}" y="${y.toFixed(1)}" text-anchor="middle" font-size="${fs.toFixed(1)}" font-weight="800" ${halo}>${val}</text>`;
        });

        // Les flèches sont réparties par zone (et non à l'angle tiré par le moteur) pour
        // ne jamais se chevaucher ni recouvrir un chiffre : anneaux = arc qui évite le haut
        // (où sont les chiffres), disque central = emplacements fixes sous son chiffre.
        const coreSlots = {
            1: [[0, 10]],
            2: [[-9, 10], [9, 10]],
            3: [[-12, 7], [12, 7], [0, 20]],
            4: [[-13, 6], [13, 6], [-7, 19], [7, 19]],
            5: [[-15, 5], [0, 5], [15, 5], [-8, 19], [8, 19]]
        };
        const byZone = new Map();
        (d.hits || []).forEach(h => {
            const zoneIdx = sortedZones.indexOf(h.val);
            if (zoneIdx === -1) return;
            if (!byZone.has(zoneIdx)) byZone.set(zoneIdx, []);
            byZone.get(zoneIdx).push(h);
        });
        byZone.forEach((hits, zoneIdx) => {
            const k = hits.length;
            const isCore = zoneIdx === n - 1;
            const r = radiusOf(zoneIdx);
            const scale = r / 30;
            // Même rayon partout, un peu réduit dans le disque central quand il accueille
            // 4 flèches ou plus (sinon elles se touchent).
            const dotR = Math.max(5.5, Math.min(8.5, band * 0.3)) * (isCore && k >= 4 ? 0.75 : 1);
            const slots = isCore ? (coreSlots[Math.min(k, 5)] || coreSlots[5]) : null;
            hits.forEach((h, j) => {
                let tx;
                let ty;
                if (isCore) {
                    const slot = slots[j % slots.length];
                    tx = c + slot[0] * scale;
                    ty = c + slot[1] * scale;
                } else {
                    const deg = ((Number(h.angle) || 0) * 180 / Math.PI) % 360;
                    const jitter = ((deg % 40) + 40) % 40 - 20;
                    const arc = 270 / k;
                    const angle = -45 + arc * (j + 0.5) + Math.max(-arc * 0.3, Math.min(arc * 0.3, jitter));
                    const rad = angle * Math.PI / 180;
                    const ringR = r - band / 2;
                    tx = c + ringR * Math.cos(rad);
                    ty = c + ringR * Math.sin(rad);
                }
                svg += `<circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="${dotR.toFixed(1)}" fill="#1a202c" stroke="white" stroke-width="2.5"/>`;
            });
        });

        const legende = d.caption ? `<div class="clock-caption">${SecurityUtils.escapeHtml(String(d.caption))}</div>` : '';
        return `<div class="visual-card visual-card--target">${legende}${svg}</svg></div>`;
    },

    getDivisionSteps(dividend, divisor) {
        const dividendStr = dividend.toString();
        const steps = [];
        let currentPart = "";

        for (let i = 0; i < dividendStr.length; i++) {
            currentPart += dividendStr[i];
            const currentVal = parseInt(currentPart, 10);
            const q = Math.floor(currentVal / divisor);

            if (q > 0 || i === dividendStr.length - 1) {
                const sub = q * divisor;
                const remainder = currentVal - sub;

                steps.push({
                    sub: sub,
                    rem: remainder,
                    nextDigit: dividendStr[i + 1] || "",
                    endIndex: i,
                    partLength: currentPart.length
                });

                currentPart = remainder.toString();
                if (remainder === 0) currentPart = "";
            }
        }

        return steps;
    },

    drawSquare(p) {
        const d = p.data || {};
        const nums = d.numbers || [];
        const gridSize = Math.sqrt(nums.length || 9);
        const selected = d.selectedIndices || [];
        const solutionCount = d.solutionCount || 3;

        return `<div class="square-container">
            <div class="target-badge">CIBLE : ${d.target || "?"}</div>
            <div class="square-hint">Touche ${solutionCount} nombres dont la somme fait ${d.target || "?"}</div>
            <div class="square-grid" style="--square-cols:${gridSize}">
                ${nums.map((n, idx) => {
                    const isSelected = selected.includes(idx);
                    return `<div class="number-card ${isSelected ? 'selected' : ''}" data-idx="${idx}">${n}</div>`;
                }).join('')}
            </div>
        </div>`;
    },

    drawBird(p) {
        const d = p.data || {};
        const duration = d.duration || 8;
        // Plus la traversée est rapide (vitesse/duration faible), plus le
        // ciel est chargé en nuages : le décor reflète visuellement la
        // difficulté plutôt que de rester identique à tous les niveaux.
        const cloudCount = duration <= 4 ? 5 : (duration <= 6 ? 4 : 3);
        const cloudsHtml = Array.from({ length: cloudCount }, (_, i) => {
            const layer = (i % 3) + 1;
            const topPercent = 8 + ((i * 37) % 70);
            const delay = (i * (duration / cloudCount)).toFixed(1);
            return `<div class="sky-cloud sky-cloud--layer${layer}" style="--cloud-top:${topPercent}%; --cloud-delay:-${delay}s; --cloud-duration:${duration * (1.4 + layer * 0.3)}s;"></div>`;
        }).join('');

        return `<div class="sky-container visual-card visual-card--bird">
            ${cloudsHtml}
            <div class="bird-container" style="--bird-duration:${duration}s;">
                <div class="bird-bubble">${d.question || "?"}</div>
                <div class="bird-sprite">
                    <span class="bird-sprite-wing bird-sprite-wing--back"></span>
                    <span class="bird-sprite-body"></span>
                    <span class="bird-sprite-wing bird-sprite-wing--front"></span>
                </div>
            </div>
        </div>`;
    },

    drawFractionWedges(n, d, radius, center) {
        let paths = "";
        for (let i = 0; i < d; i++) {
            const a1 = (i * 2 * Math.PI) / d - Math.PI / 2;
            const a2 = ((i + 1) * 2 * Math.PI) / d - Math.PI / 2;
            const x1 = center + radius * Math.cos(a1);
            const y1 = center + radius * Math.sin(a1);
            const x2 = center + radius * Math.cos(a2);
            const y2 = center + radius * Math.sin(a2);
            const color = i < n ? 'var(--color-primary)' : 'white';
            paths += `<path d="M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z" fill="${color}" stroke="var(--color-text)" stroke-width="2" />`;
        }
        return paths;
    },

    drawFraction(p) {
        const d = p.data || {};
        const denom = d.d || 1;
        const num = d.n || 0;
        const paths = this.drawFractionWedges(num, denom, 60, 80);
        // Sans énoncé, « ? / 4 » ne disait pas ce qu'on attend : on nomme la tâche.
        return `<div class="fraction-display visual-card visual-card--fraction"><div class="fraction-caption">Combien de parts sont coloriées ?</div><svg viewBox="0 0 160 160" width="140" height="140">${paths}</svg></div>`;
    },

    drawFractionOperation(p) {
        const d = p.data || {};
        const radius = 45, center = 55, size = 110;
        const pie1 = this.drawFractionWedges(d.n1 || 0, d.d1 || 1, radius, center);
        const pie2 = this.drawFractionWedges(d.n2 || 0, d.d2 || 1, radius, center);
        const opSymbol = d.operatorSymbol || '+';

        return `
            <div class="fraction-op-display visual-card visual-card--fraction-op">
                <div class="fraction-op-row">
                    <svg viewBox="0 0 ${size} ${size}" width="100" height="100">${pie1}</svg>
                    <span class="fraction-op-symbol">${opSymbol}</span>
                    <svg viewBox="0 0 ${size} ${size}" width="100" height="100">${pie2}</svg>
                    <span class="fraction-op-symbol">=</span>
                    <span class="fraction-op-result-placeholder">?/${d.commonD || '?'}</span>
                </div>
                <div class="fraction-op-labels">
                    <span>${d.n1}/${d.d1}</span>
                    <span class="fraction-op-symbol-label">${opSymbol}</span>
                    <span>${d.n2}/${d.d2}</span>
                </div>
            </div>`;
    },

    drawClockCard(p) {
        const d = p.data || {};
        const mins = d.minutes || 0;
        const hours = d.hours || 0;
        const s = 160;
        const c = s / 2;
        const r = 70;
        const ma = (mins / 60) * 360;
        const ha = ((hours % 12) / 12) * 360 + (mins / 60) * 30;

        const periodInfo = (d.periodText ? `<div class="period-badge">${d.periodIcon || '\u{1F550}'} ${SecurityUtils.escapeHtml(String(d.periodText))}</div>` : '')
            + (d.caption ? `<div class="clock-caption">${SecurityUtils.escapeHtml(String(d.caption))}${d.captionHint ? `<span class="clock-caption-hint">${SecurityUtils.escapeHtml(String(d.captionHint))}</span>` : ''}</div>` : '');

        // Cadran blanc : chiffres, aiguilles et contour gardent la couleur du texte du thème CLAIR (#243447).
        // Avec var(--color-text), le thème sombre les peignait en clair sur le blanc : chiffres et aiguille des heures illisibles.
        let svg = `<svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><circle cx="${c}" cy="${c}" r="${r}" fill="white" stroke="#243447" stroke-width="3"/>`;

        // Graduations des minutes (cadran lu « à la minute près ») : 60 traits, plus longs toutes
        // les 5 minutes. Sans elles, seule l'estimation à l'œil permettait de lire 13 h 33.
        if (d.minuteTicks) {
            for (let i = 0; i < 60; i++) {
                const a = (i * 6) * (Math.PI / 180);
                const outer = r - 1;
                const inner = r - (i % 5 === 0 ? 8 : 5);
                svg += `<line x1="${c + outer * Math.sin(a)}" y1="${c - outer * Math.cos(a)}" x2="${c + inner * Math.sin(a)}" y2="${c - inner * Math.cos(a)}" stroke="#243447" stroke-width="${i % 5 === 0 ? 2 : 1}"/>`;
            }
        }

        for (let i = 1; i <= 12; i++) {
            const a = (i * 30) * (Math.PI / 180);
            const x = c + (r - 16) * Math.sin(a);
            const y = c - (r - 16) * Math.cos(a);
            svg += `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" font-size="12px" font-weight="bold" fill="#243447">${i}</text>`;
        }

        svg += `<line x1="${c}" y1="${c}" x2="${c + 35 * Math.sin(ha * Math.PI / 180)}" y2="${c - 35 * Math.cos(ha * Math.PI / 180)}" stroke="#243447" stroke-width="6" stroke-linecap="round"/>`;
        svg += `<line x1="${c}" y1="${c}" x2="${c + 52 * Math.sin(ma * Math.PI / 180)}" y2="${c - 52 * Math.cos(ma * Math.PI / 180)}" stroke="var(--color-secondary)" stroke-width="4" stroke-linecap="round"/>`;
        svg += `<circle cx="${c}" cy="${c}" r="4" fill="#243447"/>`;
        svg += `</svg>`;

        return `<div class="visual-card visual-card--clock clock-card">${periodInfo}${svg}</div>`;
    },

    drawTimeMemoCard(p) {
        const d = p.data || {};
        const text = d.memoText || "1 h = 60 min";

        const memoHtml = d.showMemo ? `
            <div class="time-memo-badge">
                RAPPEL : ${text}
            </div>` : '';

        return `
            <div class="time-memo-card visual-card visual-card--time">
                ${memoHtml}
                <div class="time-memo-question">${p.question}</div>
                <div class="time-memo-spacer"></div>
            </div>`;
    },

    drawMoneyCard(p) {
        const d = p.data || {};
        const specs = { 1: { kind: 'coin', tone: 'bronze' }, 2: { kind: 'coin', tone: 'silver' }, 5: { kind: 'bill', tone: 'green' }, 10: { kind: 'bill', tone: 'red' }, 20: { kind: 'bill', tone: 'blue' }, 50: { kind: 'bill', tone: 'gold' } };
        const hits = d.hits || [];

        const items = hits.map((item) => {
            const val = (typeof item === 'object') ? item.val : item;
            const spec = specs[val] || specs[1];
            const isBill = spec.kind === 'bill';
            const billExtras = isBill
                ? '<span class="money-token-stars">★ ★ ★</span><span class="money-token-window"></span><span class="money-token-serial">EU' + val + '00000</span>'
                : '';
            return `
                <div class="money-token money-token--${spec.kind} money-token--${spec.tone}">
                    ${billExtras}
                    <span class="money-token-value">${val}</span>
                    <span class="money-token-currency">€</span>
                </div>`;
        }).join('');

        return `
            <div class="money-card visual-card visual-card--money">
                <div class="money-stage">
                    ${items || '<div class="money-empty-state">Aucune piece a afficher</div>'}
                </div>
            </div>`;
    },

    drawBarChart(p) {
        const d = p.data || {};
        const bars = Array.isArray(d.bars) ? d.bars : [];
        const tones = ['blue', 'red', 'green', 'gold', 'silver'];
        const maxVal = Math.max(1, ...bars.map((b) => Number(b.value) || 0));

        const barsHtml = bars.map((bar, i) => {
            const heightPercent = Math.max(6, Math.round((Number(bar.value) / maxVal) * 100));
            const tone = tones[i % tones.length];
            return `
                <div class="bar-chart-col">
                    <div class="bar-chart-value">${SecurityUtils.escapeHtml(String(bar.value))}</div>
                    <div class="bar-chart-bar bar-chart-bar--${tone}" style="--bar-frac:${(heightPercent / 100).toFixed(3)}"></div>
                    <div class="bar-chart-label">${SecurityUtils.escapeHtml(String(bar.label))}</div>
                </div>`;
        }).join('');

        return `
            <div class="bar-chart-card visual-card visual-card--barchart">
                ${d.unit ? `<div class="bar-chart-unit">${SecurityUtils.escapeHtml(String(d.unit))}</div>` : ''}
                <div class="bar-chart-grid">
                    ${barsHtml}
                </div>
            </div>`;
    },

    drawDataTable(p) {
        const d = p.data || {};
        const rowLabels = Array.isArray(d.rowLabels) ? d.rowLabels : [];
        const colLabels = Array.isArray(d.colLabels) ? d.colLabels : [];
        const grid = Array.isArray(d.grid) ? d.grid : [];

        const headHtml = colLabels.map((c) => `<th>${SecurityUtils.escapeHtml(String(c))}</th>`).join('');
        const rowsHtml = rowLabels.map((rowLabel, r) => {
            const cellsHtml = (grid[r] || []).map((val) => `<td>${SecurityUtils.escapeHtml(String(val))}</td>`).join('');
            return `<tr><th scope="row">${SecurityUtils.escapeHtml(String(rowLabel))}</th>${cellsHtml}</tr>`;
        }).join('');

        return `
            <div class="data-table-card visual-card visual-card--datatable">
                ${d.unit ? `<div class="bar-chart-unit">${SecurityUtils.escapeHtml(String(d.unit))}</div>` : ''}
                <div class="data-table-scroll">
                    <table class="data-table-grid">
                        <thead><tr><th>&nbsp;</th>${headHtml}</tr></thead>
                        <tbody>${rowsHtml}</tbody>
                    </table>
                </div>
            </div>`;
    },

    drawPieChart(p) {
        const d = p.data || {};
        const slices = Array.isArray(d.slices) ? d.slices : [];
        const tones = ['blue', 'red', 'green', 'gold', 'silver'];
        const size = 160;
        const radius = size / 2;
        const cx = radius;
        const cy = radius;

        let cumulativePct = 0;
        const paths = slices.map((slice, i) => {
            const startAngle = (cumulativePct / 100) * 2 * Math.PI - Math.PI / 2;
            cumulativePct += Number(slice.pct) || 0;
            const endAngle = (cumulativePct / 100) * 2 * Math.PI - Math.PI / 2;
            const largeArc = (Number(slice.pct) || 0) > 50 ? 1 : 0;
            const x1 = cx + radius * Math.cos(startAngle);
            const y1 = cy + radius * Math.sin(startAngle);
            const x2 = cx + radius * Math.cos(endAngle);
            const y2 = cy + radius * Math.sin(endAngle);
            const tone = tones[i % tones.length];
            const d_attr = `M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
            return `<path d="${d_attr}" class="pie-chart-slice pie-chart-slice--${tone}"></path>`;
        }).join('');

        const legendHtml = slices.map((slice, i) => {
            const tone = tones[i % tones.length];
            return `
                <div class="pie-chart-legend-item">
                    <span class="pie-chart-legend-swatch pie-chart-legend-swatch--${tone}"></span>
                    <span class="pie-chart-legend-label">${SecurityUtils.escapeHtml(String(slice.label))}</span>
                </div>`;
        }).join('');

        return `
            <div class="pie-chart-card visual-card visual-card--piechart">
                ${d.unit ? `<div class="bar-chart-unit">${SecurityUtils.escapeHtml(String(d.unit))}</div>` : ''}
                <div class="pie-chart-body">
                    <svg viewBox="0 0 ${size} ${size}" width="150" height="150" class="pie-chart-svg">${paths}</svg>
                    <div class="pie-chart-legend">${legendHtml}</div>
                </div>
            </div>`;
    },

    drawCountingCard(p) {
        const d = p.data || {};
        const tens = d.tens || 0;
        const units = d.units || 0;

        const tensHtml = Array.from({ length: tens }, () => `
            <div class="ten-stack">
                ${Array.from({ length: 10 }, () => '<div class="ten-stack-cube"></div>').join('')}
            </div>
        `).join('');

        const unitsHtml = Array.from({ length: units }, () => '<div class="unit-cube"></div>').join('');

        return `
            <div class="counting-card visual-card visual-card--counting">
                <div class="counting-stage">
                    ${tensHtml}
                    ${units > 0 ? `<div class="units-grid">${unitsHtml}</div>` : ''}
                </div>
            </div>`;
    },

    drawConversionCard(p) {
        const d = p.data || {};
        let cols = ['km', 'hm', 'dam', 'm', 'dm', 'cm', 'mm'];
        if (d.type === 'masse') cols = ['kg', 'hg', 'dag', 'g', 'dg', 'cg', 'mg'];
        if (d.type === 'capacite') cols = ['kL', 'hL', 'daL', 'L', 'dL', 'cL', 'mL'];
        if (d.type === 'aire') cols = ['m²', 'dm²', 'cm²', 'mm²'];
        // Unités restreintes au programme du niveau : pas de tableau à 7 colonnes (hg, dag... hors
        // programme), mais la relation entre les deux unités (d.memo, calculée par le moteur).
        const restricted = Array.isArray(d.units) && d.units.length > 0;

        const headerHtml = cols.map((unit) => {
            const isHighlight = unit === d.u1 || unit === d.u2;
            return `<div class="conversion-unit ${isHighlight ? 'conversion-unit--active' : ''}">${unit}</div>`;
        }).join('');

        return `
            <div class="conversion-card visual-card visual-card--conversion">
                <div class="conversion-prompt">
                    <span class="conversion-value">${d.val}</span>
                    <span class="conversion-source">${d.u1}</span>
                    <span class="conversion-arrow">-&gt;</span>
                    <span class="conversion-target-value">?</span>
                    <span class="conversion-target">${d.u2}</span>
                </div>
                ${restricted ? '' : `<div class="conversion-grid">
                    ${headerHtml}
                </div>`}
                <div class="conversion-hint">${restricted ? SecurityUtils.escapeHtml(String(d.memo || '')) : "Utilise le tableau pour t'aider."}</div>
            </div>`;
    },

    drawDivisionCard(p, input) {
        const d = p.data || {};
        const dividend = d.dividend || 0;
        const divisor = d.divisor || 1;
        // « entier » : 502 : 4 se lit 125,5 ; on attend 125 (le reste n'est pas demandé).
        const resultLabel = d.askRemainder ? 'Reste' : 'Quotient entier';
        const divStr = dividend.toString();
        const width = divStr.length;
        const steps = this.getDivisionSteps(dividend, divisor);
        const typedInput = (input !== undefined && input !== null && input !== '') ? String(input) : '';
        // maskCount : nombre de cases masquées à partir de startIndex (le reste en entier,
        // pas son seul dernier chiffre) ; blankCount : cases vides d'une soustraction cachée.
        const buildDigits = (value, startIndex, colorLast = false, maskCount = 0, signChar = '', blankCount = 0) => {
            const str = value.toString();
            const cells = Array.from({ length: width }, () => '&nbsp;');
            str.split('').forEach((char, offset) => {
                const targetIndex = startIndex + offset;
                if (targetIndex >= 0 && targetIndex < width) cells[targetIndex] = char;
            });
            // Le signe « − » se place juste à gauche du nombre soustrait, dans la
            // cellule précédente de la grille, et non dans la marge : sinon il
            // flotte à un endroit différent d'une ligne à l'autre.
            const signIndex = startIndex - 1;
            if (signChar && signIndex >= 0 && signIndex < width) cells[signIndex] = signChar;

            // Saisie rangée à droite dans les cases masquées : « 14 » s'écrit 1 4, jamais 1 14.
            const typed = typedInput.slice(-Math.max(maskCount, 1));
            return cells.map((char, idx) => {
                const filledChars = str.length;
                const isLast = idx === (startIndex + filledChars - 1) && char.trim() !== '';
                if (maskCount > 0 && idx >= startIndex && idx < startIndex + maskCount) {
                    const typedIdx = typed.length - (startIndex + maskCount - idx);
                    const shown = typedIdx >= 0 ? SecurityUtils.escapeHtml(typed[typedIdx]) : '?';
                    return `<span class="division-cell division-cell-masked">${shown}</span>`;
                }
                if (blankCount > 0 && idx >= startIndex && idx < startIndex + blankCount) {
                    return `<span class="division-cell division-cell-blank">&nbsp;</span>`;
                }
                if (signChar && idx === signIndex) return `<span class="division-cell division-cell-sign">${char}</span>`;
                const cls = (colorLast && isLast) ? 'division-cell division-cell-next' : 'division-cell';
                return `<span class="${cls}">${char}</span>`;
            }).join('');
        };
        const buildRow = (sign, value, startIndex, variant = '', underlineLength = 0, colorLast = false, maskCount = 0, blankCount = 0) => {
            const rowClass = variant ? ` division-row--${variant}` : '';
            const lineStart = underlineLength > 0 ? 2 + startIndex : 0;
            const lineEnd = underlineLength > 0 ? lineStart + underlineLength : 0;
            const lineHtml = underlineLength > 0
                ? `<span class="division-row-line" style="grid-column:${lineStart} / ${lineEnd};"></span>`
                : '';
            // Colonne de marge utilisée seulement si le nombre commence tout à gauche.
            const marginSign = startIndex === 0 ? sign : '';
            return `
                <div class="division-row${rowClass}">
                    <span class="division-sign">${marginSign || '&nbsp;'}</span>
                    ${buildDigits(value, startIndex, colorLast, maskCount, startIndex > 0 ? sign : '', blankCount)}
                    ${lineHtml}
                </div>`;
        };

        // En mode "Reste", les étapes précédentes servent d'appui, mais la dernière
        // étape est cachée : sa soustraction est une case vide et le reste est
        // masqué en entier. Sinon la réponse se réduisait à une seule soustraction
        // visible (« 126 − 119 = ? ») sans jamais diviser.
        // En mode "Quotient", la grille ne montre que le dividende : chaque produit
        // soustrait (diviseur × chiffre du quotient) laissait lire le quotient en
        // divisant ces produits par le diviseur (« 1 958 : 15 » affichait 15, 45, 0 → 130).
        let workRows = buildRow('', divStr, 0);
        const visibleSteps = d.askRemainder ? steps : [];
        visibleSteps.forEach((step, stepIndex) => {
            const subStr = step.sub.toString();
            const subStart = step.endIndex - subStr.length + 1;
            if (stepIndex === steps.length - 1) {
                // Autant de cases masquées que de chiffres du plus grand reste possible
                // (diviseur − 1) : la longueur du reste ne se lit pas non plus.
                const maskLen = Math.min(String(Math.max(divisor - 1, 0)).length, step.endIndex + 1);
                workRows += buildRow('-', '', subStart, 'sub', subStr.length, false, 0, subStr.length);
                workRows += buildRow('', '', step.endIndex - maskLen + 1, 'result', 0, false, maskLen);
                return;
            }
            const fullRemStr = `${step.rem}${step.nextDigit || ''}`;
            const remEnd = step.nextDigit ? step.endIndex + 1 : step.endIndex;
            const remStart = remEnd - fullRemStr.length + 1;
            workRows += buildRow('-', subStr, subStart, 'sub', subStr.length);
            workRows += buildRow('', fullRemStr, remStart, 'result', 0, !!step.nextDigit);
        });

        // En mode "Reste", la saisie se fait directement dans le calcul (case
        // masquée ci-dessus, à la place géométrique réelle du reste) : le
        // panneau latéral n'affiche alors que le diviseur, sans dupliquer une
        // seconde zone de saisie/deuxième "?" pour la même réponse.
        const quotientPanelHtml = d.askRemainder ? '' : `
                        <div class="division-quotient-panel">
                            <div class="division-quotient-value">${input || '?'}</div>
                            <div class="division-quotient-label">${resultLabel}</div>
                        </div>`;

        return `
            <div class="division-card visual-card visual-card--division">
                <div class="division-layout">
                    <div class="division-work" style="--division-width:${width};">
                        ${workRows}
                    </div>
                    <div class="division-side">
                        <div class="division-divisor">${divisor}</div>
                        ${quotientPanelHtml}
                    </div>
                </div>
            </div>`;
    },

    drawOperationPosedCard(p) {
        const d = p.data || {};
        const a = d.a || 0;
        const b = d.b || 0;
        const operator = d.operator || 'add';
        const symbol = d.operatorSymbol || '+';
        const decimals = Number(d.decimals) || 0;
        // Colonne virgule sur les lignes d'opérande : seulement pour add/sub
        // (les 2 opérandes partagent le même nombre de décimales, la virgule
        // tombe donc dans la même colonne sur les deux lignes). Pour mult
        // (décimal × entier), la convention française pose la multiplication
        // comme si les 2 facteurs étaient entiers — virgule ignorée pendant
        // le calcul, replacée seulement dans le résultat — donc pas de
        // colonne virgule sur les lignes d'opérande, seulement sur celle du
        // résultat.
        const operandsShowComma = decimals > 0 && operator !== 'mult';
        // padStart garantit au moins 1 chiffre avant la virgule (ex.
        // value=7, decimals=1 → "07" → "0,7") ; jamais déclenché par les
        // plages rnd() actuelles (toutes ≥10) mais robuste si un futur
        // contenu combinait un niveau bas avec decimals=2.
        const padScaled = (value, withComma) => withComma ? value.toString().padStart(decimals + 1, '0') : value.toString();
        const aStr = padScaled(a, operandsShowComma);
        const bStr = padScaled(b, operandsShowComma);
        const result = operator === 'add' ? a + b : (operator === 'sub' ? a - b : a * b);
        const resultStr = padScaled(result, decimals > 0);
        // width couvre l'historique (opérandes + le "+1" existant pour
        // mult) ET la vraie longueur du résultat, qui peut dépasser celle
        // des opérandes (retenue qui crée un chiffre de plus, produit d'une
        // multiplication) — correctif au passage, purement cosmétique
        // (jamais lié à la validation) : la ligne de résultat n'affichait
        // pas assez de cellules "?" dans ce cas. +1 case en plus quand une
        // virgule doit être affichée (elle occupe sa propre colonne).
        const legacyWidth = Math.max(aStr.length, bStr.length) + (operator === 'mult' ? 1 : 0) + (operandsShowComma ? 1 : 0);
        const width = Math.max(legacyWidth, resultStr.length + (decimals > 0 ? 1 : 0));
        // Colonne absolue (depuis la gauche) où la virgule tombe, commune à
        // toutes les lignes qui en affichent une (opérandes, retenues,
        // résultat) : `decimals` cases avant la fin de la ligne.
        const commaCol = decimals > 0 ? width - decimals - 1 : -1;

        // Construit une ligne de `width` cases en partant de la droite : les
        // `decimals` derniers chiffres, une virgule si `showComma`, puis le
        // reste des chiffres, puis des cases vides pour compléter à `width`.
        const buildRow = (str, showComma, colorClass = '', blankTail = 0) => {
            const chars = str.split('');
            const cellsFromRight = [];
            if (showComma) {
                for (let k = 0; k < decimals; k++) {
                    // `blankTail` : cases laissées vides à droite (« 12,4 » posé sur deux décimales).
                    const chiffre = chars.pop() || '';
                    cellsFromRight.push(`<span class="operation-cell${colorClass ? ' ' + colorClass : ''}">${k < blankTail ? '&nbsp;' : chiffre}</span>`);
                }
                cellsFromRight.push('<span class="operation-cell operation-cell--comma">,</span>');
            }
            while (chars.length) {
                cellsFromRight.push(`<span class="operation-cell${colorClass ? ' ' + colorClass : ''}">${chars.pop()}</span>`);
            }
            while (cellsFromRight.length < width) {
                cellsFromRight.push('<span class="operation-cell">&nbsp;</span>');
            }
            return cellsFromRight.reverse().join('');
        };
        const buildDigitRow = (str, colorClass = '', blankTail = 0) => buildRow(str, operandsShowComma, colorClass, blankTail);
        // Premier terme à une seule décimale (`mixed`) : la dernière case reste vide, à compléter par un zéro.
        const aBlankTail = operandsShowComma && Number.isInteger(d.aDecimals) && d.aDecimals < decimals ? decimals - d.aDecimals : 0;

        // Calcule les retenues (addition) ou emprunts (soustraction) colonne
        // par colonne, de droite à gauche, pour les afficher au-dessus du
        // premier terme — c'est le repère visuel qui manque le plus aux
        // enfants pour comprendre où "ça déborde". Opère sur les chiffres
        // bruts (virgule ignorée) : add/sub partagent le même nombre de
        // décimales des deux côtés, donc une addition/soustraction chiffre
        // à chiffre sur les entiers à l'échelle équivaut exactement à
        // l'opération décimale alignée par la virgule.
        const carries = [];
        if (operator === 'add') {
            let carry = 0;
            const aDigits = aStr.split('').reverse().map(Number);
            const bDigits = bStr.split('').reverse().map(Number);
            for (let i = 0; i < width; i++) {
                const sum = (aDigits[i] || 0) + (bDigits[i] || 0) + carry;
                carry = sum >= 10 ? 1 : 0;
                carries.unshift(i < width - 1 ? carry : 0);
            }
        } else if (operator === 'sub') {
            let borrow = 0;
            const aDigits = aStr.split('').reverse().map(Number);
            const bDigits = bStr.split('').reverse().map(Number);
            for (let i = 0; i < width; i++) {
                const need = (aDigits[i] || 0) - borrow < (bDigits[i] || 0);
                carries.unshift(need ? 1 : 0);
                borrow = need ? 1 : 0;
            }
        }
        // Les retenues sont une aide : les exercices dont l'objet est de les repérer (`showCarries: false`) ne les dessinent pas.
        const hasCarryRow = operator !== 'mult' && d.showCarries !== false && carries.some((c) => c);
        const carryRowHtml = hasCarryRow
            ? `<div class="operation-row operation-row--carry">${carries.map((c, i) => i === commaCol
                ? '<span class="operation-cell">&nbsp;</span>'
                : `<span class="operation-cell operation-cell--carry">${c ? (operator === 'add' ? '1' : '•') : '&nbsp;'}</span>`
              ).join('')}</div>`
            : '';

        const resultCells = Array.from({ length: width }, (_, i) => i === commaCol
            ? '<span class="operation-cell operation-cell--comma">,</span>'
            : '<span class="operation-cell operation-cell--empty">?</span>'
        ).join('');

        return `
            <div class="operation-posed-card visual-card visual-card--operation-posed">
                <div class="operation-layout" style="--operation-width:${width};">
                    ${carryRowHtml}
                    <div class="operation-row">${buildDigitRow(aStr, '', aBlankTail)}</div>
                    <div class="operation-row operation-row--operand">
                        <span class="operation-sign">${symbol}</span>
                        ${buildDigitRow(bStr)}
                    </div>
                    <div class="operation-line"></div>
                    <div class="operation-row operation-row--result">${resultCells}</div>
                </div>
            </div>`;
    }
};
