function collectVertexDirections(marker, lines, eps = 0.01) {
    const mx = Number(marker.x);
    const my = Number(marker.y);
    const isSamePoint = (px, py) => Math.abs(px - mx) <= eps && Math.abs(py - my) <= eps;
    const directions = [];
    (Array.isArray(lines) ? lines : []).forEach((line) => {
        const x1 = Number(line.x1), y1 = Number(line.y1);
        const x2 = Number(line.x2), y2 = Number(line.y2);
        if (x1 === x2 && y1 === y2) return;
        if (isSamePoint(x1, y1)) directions.push({ dx: x2 - x1, dy: y2 - y1 });
        else if (isSamePoint(x2, y2)) directions.push({ dx: x1 - x2, dy: y1 - y2 });
    });
    return directions;
}

function pickTwoDistinctDirections(directions) {
    for (let i = 0; i < directions.length; i += 1) {
        for (let j = i + 1; j < directions.length; j += 1) {
            const a = directions[i], b = directions[j];
            const cross = a.dx * b.dy - a.dy * b.dx;
            if (Math.abs(cross) > 1e-6) return [a, b];
        }
    }
    return [directions[0], directions[1]];
}

// Convention pour les futurs contributeurs de contenu : un marker
// {type:'right-angle', x, y} doit correspondre à un point qui est
// l'extrémité d'au moins deux lignes de drawing.lines (les deux côtés de
// l'angle à marquer). Si le marker ne touche aucune ligne, le chevron
// retombe sur l'orientation historique bas-droite (45°) — non bloquant,
// mais préférez toujours dessiner les deux côtés dans drawing.lines.
function resolveChevronLegs(directions) {
    const norm = (d) => {
        const len = Math.hypot(d.dx, d.dy) || 1;
        return { dx: d.dx / len, dy: d.dy / len };
    };
    if (directions.length === 0) {
        return [{ dx: 1, dy: 0 }, { dx: 0, dy: 1 }]; // repli : chevron bas-droite historique
    }
    if (directions.length === 1) {
        const u = norm(directions[0]);
        // deuxième jambe perpendiculaire à l'unique côté connu
        return [u, { dx: -u.dy, dy: u.dx }];
    }
    const [d1, d2] = pickTwoDistinctDirections(directions);
    return [norm(d1), norm(d2)];
}

const UIBoard = {
    _escape(value) {
        return SecurityUtils.escapeHtml(value);
    },

    /**
     * Calcule un nouveau viewBox zoomé/déplacé, toujours contenu dans
     * baseBox (jamais plus dézoomé que la carte source, jamais de pan qui
     * sortirait du cadre). factor > 1 = zoom avant (viewBox plus petit).
     * Le zoom est centré sur (focusX, focusY) exprimé en coordonnées SVG.
     */
    zoomViewBox(currentBox, baseBox, factor, focusX, focusY) {
        const [cx, cy, cw, ch] = currentBox;
        const [bx, by, bw, bh] = baseBox;
        const minW = bw * 0.06; // zoom max ~x16, largement assez pour toucher un petit pays
        const maxW = bw;        // jamais plus large que la carte source (= dézoomé au max)
        let nw = Math.min(maxW, Math.max(minW, cw / factor));
        let nh = nw * (ch / cw);
        const fx = focusX ?? (cx + cw / 2);
        const fy = focusY ?? (cy + ch / 2);
        // Le point sous le doigt/curseur reste fixe pendant le zoom.
        const ratioX = cw ? (fx - cx) / cw : 0.5;
        const ratioY = ch ? (fy - cy) / ch : 0.5;
        let nx = fx - ratioX * nw;
        let ny = fy - ratioY * nh;
        nx = Math.min(Math.max(bx, nx), bx + bw - nw);
        ny = Math.min(Math.max(by, ny), by + bh - nh);
        return [nx, ny, nw, nh];
    },

    /** Déplace le viewBox de (dx, dy) en coordonnées SVG, sans sortir de baseBox. */
    panViewBox(currentBox, baseBox, dx, dy) {
        const [cx, cy, cw, ch] = currentBox;
        const [bx, by, bw, bh] = baseBox;
        let nx = Math.min(Math.max(bx, cx + dx), bx + bw - cw);
        let ny = Math.min(Math.max(by, cy + dy), by + bh - ch);
        return [nx, ny, cw, ch];
    },

    render(problem) {
        const data = problem?.data || {};
        switch (data.boardKind) {
            case 'tap-features':
                return this.renderTapFeatures(problem);
            case 'shape-classify':
                return this.renderShapeClassify(problem);
            case 'point-on-grid':
                return this.renderPointOnGrid(problem);
            case 'symmetry-complete':
                return this.renderSymmetryComplete(problem);
            case 'map-locate':
                return this.renderMapLocate(problem);
            case 'memory-match':
                return this.renderMemoryMatch(problem);
            case 'fraction-build':
                return this.renderFractionBuild(problem);
            case 'angle-classify':
                return this.renderAngleClassify(problem);
            case 'angle-measure':
                return this.renderAngleMeasure(problem);
            case 'construction-report':
                return this.renderConstructionReport(problem);
            case 'number-line-place':
                return this.renderNumberLinePlace(problem);
            case 'number-line-frame':
                return this.renderNumberLineFrame(problem);
            default:
                return `<div class="board-card"><p>Moteur interactif prêt, activité non reconnue.</p></div>`;
        }
    },

    renderAngleClassify(problem) {
        const data = problem.data || {};
        const board = data.board || { width: 10, height: 6 };
        const drawing = data.drawing || {};
        const buckets = Array.isArray(data.buckets) ? data.buckets : [];
        const revealed = !!data.revealed;
        const selectedId = data.userState?.selectedId || null;
        const answerId = data.answerId || '';
        const width = Number(board.width) || 10;
        const height = Number(board.height) || 6;
        const size = 280;
        const pad = 24;
        // Pas d'échelle unique (isotrope) : un board non carré ne doit pas
        // déformer les angles dessinés (une droite à 45° dans les données
        // doit rester à 45° à l'écran), sinon un angle droit peut sembler
        // aigu/obtus selon le ratio width/height du board.
        const step = Math.min((size - pad * 2) / Math.max(width, 1), (size - pad * 2) / Math.max(height, 1));
        const offsetX = (size - width * step) / 2;
        const offsetY = (size - height * step) / 2;
        const toX = (value) => offsetX + Number(value) * step;
        const toY = (value) => offsetY + Number(value) * step;

        const lines = (Array.isArray(drawing.lines) ? drawing.lines : []).map((line) => `
            <line
                x1="${toX(line.x1)}"
                y1="${toY(line.y1)}"
                x2="${toX(line.x2)}"
                y2="${toY(line.y2)}"
                class="board-shape-line"
            />
        `).join('');

        let arc = '';
        if (drawing.arc && Array.isArray(drawing.arc.vertex) && Array.isArray(drawing.arc.start) && Array.isArray(drawing.arc.end)) {
            const a = drawing.arc;
            const vx = toX(a.vertex[0]), vy = toY(a.vertex[1]);
            const sx = toX(a.start[0]), sy = toY(a.start[1]);
            const ex = toX(a.end[0]), ey = toY(a.end[1]);
            const radius = Math.hypot(sx - vx, sy - vy);
            const largeArc = a.largeArc ? 1 : 0;
            const path = `M ${vx} ${vy} L ${sx} ${sy} A ${radius} ${radius} 0 ${largeArc} 0 ${ex} ${ey} Z`;
            arc = `<path d="${this._escape(path)}" class="board-angle-arc" />`;
        }

        const bucketButtons = buckets.map((bucket) => {
            let stateCls = selectedId === bucket.id ? 'is-selected' : '';
            if (revealed && selectedId === bucket.id) {
                stateCls = bucket.id === answerId ? 'is-correct' : 'is-incorrect';
            } else if (revealed && bucket.id === answerId) {
                stateCls = 'is-correct';
            }
            return `
                <button
                    type="button"
                    class="board-bucket board-angle-choice ${stateCls}"
                    data-val="board-pick-angle:${SecurityUtils.sanitizeId(bucket.id)}"
                    ${revealed ? 'disabled' : ''}
                >
                    <span class="board-bucket-title">${this._escape(bucket.label || bucket.id)}</span>
                </button>
            `;
        }).join('');

        return `
            <div class="board-card">
                <div class="board-panel">
                    <svg class="board-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="Angle à classer">
                        ${lines}
                        ${arc}
                    </svg>
                </div>
                <div class="board-panel">
                    <div class="board-bucket-list board-angle-list">${bucketButtons}</div>
                </div>
            </div>
        `;
    },

    renderAngleMeasure(problem) {
        const data = problem.data || {};
        const board = data.board || { width: 10, height: 6 };
        const drawing = data.drawing || {};
        const choices = Array.isArray(data.choices) ? data.choices : [];
        const revealed = !!data.revealed;
        const selectedDegrees = data.userState?.selectedDegrees;
        const answerDegrees = Number(data.answerDegrees);
        const width = Number(board.width) || 10;
        const height = Number(board.height) || 6;
        const size = 280;
        const pad = 24;
        // Pas d'échelle unique (isotrope), même raison que renderAngleClassify :
        // un board non carré ne doit jamais déformer l'angle dessiné.
        const step = Math.min((size - pad * 2) / Math.max(width, 1), (size - pad * 2) / Math.max(height, 1));
        const offsetX = (size - width * step) / 2;
        const offsetY = (size - height * step) / 2;
        const toX = (value) => offsetX + Number(value) * step;
        const toY = (value) => offsetY + Number(value) * step;

        const lines = (Array.isArray(drawing.lines) ? drawing.lines : []).map((line) => `
            <line
                x1="${toX(line.x1)}"
                y1="${toY(line.y1)}"
                x2="${toX(line.x2)}"
                y2="${toY(line.y2)}"
                class="board-shape-line"
            />
        `).join('');

        let arc = '';
        if (drawing.arc && Array.isArray(drawing.arc.vertex) && Array.isArray(drawing.arc.start) && Array.isArray(drawing.arc.end)) {
            const a = drawing.arc;
            const vx = toX(a.vertex[0]), vy = toY(a.vertex[1]);
            const sx = toX(a.start[0]), sy = toY(a.start[1]);
            const ex = toX(a.end[0]), ey = toY(a.end[1]);
            const radius = Math.hypot(sx - vx, sy - vy);
            const largeArc = a.largeArc ? 1 : 0;
            const path = `M ${vx} ${vy} L ${sx} ${sy} A ${radius} ${radius} 0 ${largeArc} 0 ${ex} ${ey} Z`;
            arc = `<path d="${this._escape(path)}" class="board-angle-arc" />`;
        }

        // Rapporteur semi-circulaire centré sur le sommet de l'angle, posé sur son
        // premier côté : `drawing.baseAngle` (degrés, 0 = premier côté vers la droite)
        // le fait tourner avec le tracé, comme on tourne un vrai rapporteur ; `drawing.fine`
        // ajoute les graduations de degré en degré (de base : tous les 10°). Les repères
        // sont chiffrés (tous les 30°, ou tous les 10° en mode fin) ; la réponse se fait par choix.
        let protractor = '';
        // Cadrage au plus près du rapporteur : la moitié vide du carré le rendait illisible sur téléphone.
        let cadre = `0 0 ${size} ${size}`;
        if (drawing.arc && Array.isArray(drawing.arc.vertex)) {
            const vx = toX(drawing.arc.vertex[0]), vy = toY(drawing.arc.vertex[1]);
            const protractorRadius = Math.min(size, size) * 0.32;
            const baseAngle = Number.isFinite(Number(drawing.baseAngle)) ? Number(drawing.baseAngle) : 0;
            const fine = drawing.fine === true;
            const round2 = (value) => Math.round(value * 100) / 100;
            const pointAt = (deg, radius) => {
                const rad = (Math.PI * (baseAngle + deg)) / 180;
                return [round2(vx + radius * Math.cos(rad)), round2(vy - radius * Math.sin(rad))];
            };
            const ticks = [];
            for (let deg = 0; deg <= 180; deg += fine ? 1 : 10) {
                const isMajor = fine ? deg % 10 === 0 : deg % 30 === 0;
                const isMedium = fine && !isMajor && deg % 5 === 0;
                const tickLength = isMajor ? 10 : (isMedium ? 7 : (fine ? 4 : 5));
                const [x1, y1] = pointAt(deg, protractorRadius - tickLength);
                const [x2, y2] = pointAt(deg, protractorRadius);
                ticks.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="board-protractor-tick${isMajor ? ' board-protractor-tick--major' : ''}" />`);
            }
            const labels = [];
            for (let deg = 0; deg <= 180; deg += fine ? 10 : 30) {
                const [lx, ly] = pointAt(deg, protractorRadius + 11);
                labels.push(`<text x="${lx}" y="${ly}" class="board-protractor-label">${deg}</text>`);
            }
            const [startX, startY] = pointAt(0, protractorRadius);
            const [endX, endY] = pointAt(180, protractorRadius);
            const bords = [[vx, vy]];
            for (let deg = 0; deg <= 180; deg += 10) bords.push(pointAt(deg, protractorRadius + 22));
            (Array.isArray(drawing.lines) ? drawing.lines : []).forEach((l) => bords.push([toX(l.x1), toY(l.y1)], [toX(l.x2), toY(l.y2)]));
            const xs = bords.map((b) => b[0]), ys = bords.map((b) => b[1]);
            const x0 = Math.min(...xs) - 6, y0 = Math.min(...ys) - 6;
            cadre = [x0, y0, Math.max(...xs) + 6 - x0, Math.max(...ys) + 10 - y0].map(round2).join(' ');
            protractor = `
                <g class="board-protractor" aria-hidden="true">
                    <path d="M ${startX} ${startY} A ${protractorRadius} ${protractorRadius} 0 0 0 ${endX} ${endY}" class="board-protractor-arc" />
                    <line x1="${startX}" y1="${startY}" x2="${endX}" y2="${endY}" class="board-protractor-arc" />
                    ${ticks.join('')}
                    ${labels.join('')}
                </g>
            `;
        }

        const choiceButtons = choices.map((deg) => {
            let stateCls = selectedDegrees === deg ? 'is-selected' : '';
            if (revealed && selectedDegrees === deg) {
                stateCls = deg === answerDegrees ? 'is-correct' : 'is-incorrect';
            } else if (revealed && deg === answerDegrees) {
                stateCls = 'is-correct';
            }
            return `
                <button
                    type="button"
                    class="board-bucket board-angle-choice ${stateCls}"
                    data-val="board-pick-angle-degrees:${SecurityUtils.sanitizeId(String(deg))}"
                    ${revealed ? 'disabled' : ''}
                >
                    <span class="board-bucket-title">${deg}°</span>
                </button>
            `;
        }).join('');

        return `
            <div class="board-card">
                <div class="board-panel">
                    <svg class="board-svg board-svg--angle" viewBox="${cadre}" role="img" aria-label="Angle à mesurer avec un rapporteur">
                        ${protractor}
                        ${lines}
                        ${arc}
                    </svg>
                </div>
                <div class="board-panel">
                    <div class="board-bucket-list board-angle-list">${choiceButtons}</div>
                </div>
            </div>
        `;
    },

    renderTapFeatures(problem) {
        const data = problem.data || {};
        const board = data.board || { width: 10, height: 6 };
        const drawing = data.drawing || {};
        const features = Array.isArray(data.features) ? data.features : [];
        const selectedIds = Array.isArray(data.userState?.selectedIds) ? data.userState.selectedIds : [];
        const selectedSet = new Set(selectedIds);
        const width = Number(board.width) || 10;
        const height = Number(board.height) || 6;
        const size = 320;
        const pad = 24;
        // Pas d'échelle unique (isotrope) : un board non carré (ex. 10x6) ne
        // doit pas déformer les angles — une droite à 45° dans les données
        // doit rester visuellement à 45°, donc stepX === stepY. On centre le
        // dessin dans le viewBox carré plutôt que d'étirer un axe.
        const step = Math.min((size - pad * 2) / Math.max(width, 1), (size - pad * 2) / Math.max(height, 1));
        const offsetX = (size - width * step) / 2;
        const offsetY = (size - height * step) / 2;
        const toX = (value) => offsetX + Number(value) * step;
        const toY = (value) => offsetY + Number(value) * step;

        const lines = (Array.isArray(drawing.lines) ? drawing.lines : []).map((line) => `
            <line
                x1="${toX(line.x1)}"
                y1="${toY(line.y1)}"
                x2="${toX(line.x2)}"
                y2="${toY(line.y2)}"
                class="board-shape-line"
            />
        `).join('');

        const circles = (Array.isArray(drawing.circles) ? drawing.circles : []).map((circle) => `
            <circle
                cx="${toX(circle.x)}"
                cy="${toY(circle.y)}"
                r="${Number(circle.r || 1) * step}"
                class="board-shape-line"
                fill="none"
            />
        `).join('');

        // drawing.texts : étiquettes posées sur le dessin (nom d'une ville, d'un composant).
        const texts = (Array.isArray(drawing.texts) ? drawing.texts : []).map((item) => `
            <text x="${toX(item.x)}" y="${toY(item.y)}" class="board-map-label" text-anchor="${item.anchor === 'end' ? 'end' : (item.anchor === 'middle' ? 'middle' : 'start')}">${this._escape(item.text)}</text>
        `).join('');

        // drawing.markersOnReveal : le codage d'angle droit marque justement les sommets à toucher ;
        // affiché d'emblée il dessine la réponse. Il n'apparaît alors qu'à la correction.
        const showMarkers = !drawing.markersOnReveal || !!data.revealed;
        const markers = (showMarkers ? (Array.isArray(drawing.markers) ? drawing.markers : []) : []).map((marker) => {
            if (marker.type !== 'right-angle') return '';
            const x = toX(marker.x);
            const y = toY(marker.y);
            const sizeMark = 16;
            const directions = collectVertexDirections(marker, Array.isArray(drawing.lines) ? drawing.lines : []);
            const [legA, legB] = resolveChevronLegs(directions);
            const p1x = x + legA.dx * sizeMark, p1y = y + legA.dy * sizeMark;
            const p2x = x + legB.dx * sizeMark, p2y = y + legB.dy * sizeMark;
            return `<path d="M ${p1x} ${p1y} L ${x} ${y} L ${p2x} ${p2y}" class="board-right-angle-marker" />`;
        }).join('');

        const hotspots = features.map((feature, index) => {
            const isSelected = selectedSet.has(feature.id);
            const cx = toX(feature.x);
            const cy = toY(feature.y);
            return `
                <g class="board-feature ${isSelected ? 'is-selected' : ''}" data-val="board-toggle-feature:${SecurityUtils.sanitizeId(feature.id)}" role="button" tabindex="0" aria-label="Point ${index + 1}" aria-pressed="${isSelected}">
                    <circle cx="${cx}" cy="${cy}" r="18" class="board-feature-hit"></circle>
                    <circle cx="${cx}" cy="${cy}" r="8" class="board-feature-core"></circle>
                </g>
            `;
        }).join('');

        return `
            <div class="board-card">
                <div class="board-toolbar">
                    <div class="board-status">${selectedIds.length} élément${selectedIds.length > 1 ? 's' : ''} choisi${selectedIds.length > 1 ? 's' : ''}</div>
                    <div class="board-toolbar-actions">
                        <button type="button" class="btn board-action" data-val="board-reset">Réinitialiser</button>
                        <button type="button" class="btn btn--success board-action" data-val="board-submit">Valider</button>
                    </div>
                </div>
                <div class="board-panel">
                    <svg class="board-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="Figure géométrique interactive">
                        ${lines}
                        ${circles}
                        ${markers}
                        ${texts}
                        ${hotspots}
                    </svg>
                </div>
            </div>
        `;
    },

    /** Petit dessin d'une figure du classement (contour en currentColor : lisible en thèmes clair et sombre). */
    _shapeIcon(shape) {
        const formes = {
            carre: '<rect x="11" y="6" width="26" height="26" />',
            rectangle: '<rect x="5" y="9" width="38" height="20" />',
            losange: '<polygon points="24,3 44,19 24,35 4,19" />',
            cercle: '<circle cx="24" cy="19" r="15" />',
            triangle: '<polygon points="6,33 41,29 16,5" />',
            'triangle-equilateral': '<polygon points="24,5 42,34 6,34" />',
            'triangle-isocele': '<polygon points="24,3 36,35 12,35" />',
            parallelogramme: '<polygon points="9,32 35,32 43,8 17,8" />',
            'triangle-rectangle': '<polygon points="9,5 9,33 40,33" />',
            'triangle-obtus': '<polygon points="4,31 30,31 43,9" />',
            pentagone: '<polygon points="24,3 40,15 34,34 14,34 8,15" />',
            hexagone: '<polygon points="7,19 16,4 32,4 41,19 32,34 16,34" />'
        };
        const dessin = formes[String(shape || '')];
        if (!dessin) return '';
        return `<svg class="board-shape-icon" viewBox="0 0 48 38" aria-hidden="true" focusable="false">${dessin}</svg>`;
    },

    renderShapeClassify(problem) {
        const data = problem.data || {};
        const figures = Array.isArray(data.figures) ? data.figures : [];
        const buckets = Array.isArray(data.buckets) ? data.buckets : [];
        const state = data.userState || {};
        const assignments = state.assignments || {};
        const answerMap = data.answerMap || {};
        const revealed = !!data.revealed;
        const selectedFigureId = state.selectedFigureId || '';
        const unassigned = figures.filter((figure) => !assignments[figure.id]);

        const figureCards = unassigned.map((figure) => `
            <button
                type="button"
                class="board-chip ${selectedFigureId === figure.id ? 'is-selected' : ''}"
                data-val="board-select-figure:${SecurityUtils.sanitizeId(figure.id)}"
                ${revealed ? 'disabled' : ''}
            >
                ${this._shapeIcon(figure.shape)}
                <span class="board-chip-label">${this._escape(figure.label || figure.shape || figure.id)}</span>
            </button>
        `).join('');

        const bucketCards = buckets.map((bucket) => {
            const items = figures.filter((figure) => assignments[figure.id] === bucket.id);
            let stateCls = '';
            if (revealed && items.length > 0) {
                const allCorrect = items.every((item) => answerMap[item.id] === bucket.id);
                stateCls = allCorrect ? 'is-correct' : 'is-incorrect';
            }
            const itemLabels = items.map((item) => {
                if (!revealed) return this._escape(item.label || item.shape || item.id);
                const isCorrect = answerMap[item.id] === bucket.id;
                return `<span class="${isCorrect ? 'is-correct' : 'is-incorrect'}">${this._escape(item.label || item.shape || item.id)}</span>`;
            }).join(' · ');
            return `
                <button
                    type="button"
                    class="board-bucket ${stateCls}"
                    data-val="board-assign-bucket:${SecurityUtils.sanitizeId(bucket.id)}"
                    ${revealed ? 'disabled' : ''}
                >
                    <span class="board-bucket-title">${this._escape(bucket.label || bucket.id)}</span>
                    <span class="board-bucket-hint">${items.length > 0 ? itemLabels : 'Dépose ici'}</span>
                </button>
            `;
        }).join('');

        return `
            <div class="board-card">
                <div class="board-toolbar">
                    <button type="button" class="btn board-action" data-val="board-reset" ${revealed ? 'disabled' : ''}>Réinitialiser</button>
                    <button type="button" class="btn btn--success board-action" data-val="board-submit" ${revealed ? 'disabled' : ''}>Valider</button>
                </div>
                <div class="board-panel">
                    <div class="board-panel-title">Figures</div>
                    <div class="board-chip-list">${figureCards || '<span class="board-empty">Toutes les figures sont rangées.</span>'}</div>
                </div>
                <div class="board-panel">
                    <div class="board-panel-title">Catégories</div>
                    <div class="board-bucket-list">${bucketCards}</div>
                </div>
            </div>
        `;
    },

    renderPointOnGrid(problem) {
        const data = problem.data || {};
        const board = data.board || { width: 8, height: 8 };
        const point = data.userState?.point || null;
        const task = data.task || {};
        const revealed = !!data.revealed;
        const size = 280;
        const cols = Number(board.width) || 8;
        const rows = Number(board.height) || 8;
        const margin = 24;
        const stepX = (size - margin * 2) / Math.max(cols - 1, 1);
        const stepY = (size - margin * 2) / Math.max(rows - 1, 1);

        // board.outline : contour (ex. la France) dessiné derrière la grille, en coordonnées de la grille.
        const contour = Array.isArray(board.outline) ? board.outline : [];
        const outline = contour.length >= 3
            ? `<polygon class="board-outline" points="${contour.map((p) => `${margin + Number(p[0]) * stepX},${margin + Number(p[1]) * stepY}`).join(' ')}" />`
            : '';

        const verticals = Array.from({ length: cols }, (_, index) => {
            const x = margin + index * stepX;
            return `<line x1="${x}" y1="${margin}" x2="${x}" y2="${size - margin}" class="board-grid-line" />`;
        }).join('');

        const horizontals = Array.from({ length: rows }, (_, index) => {
            const y = margin + index * stepY;
            return `<line x1="${margin}" y1="${y}" x2="${size - margin}" y2="${y}" class="board-grid-line" />`;
        }).join('');

        // Numéros des axes, à partir de 0 comme les cibles des banques : le coin
        // en haut à gauche est (0 ; 0). `board.axisLabels: false` les masque.
        const axisLabels = board.axisLabels === false ? '' : [
            ...Array.from({ length: cols }, (_, index) =>
                `<text x="${margin + index * stepX}" y="${margin - 10}" class="board-axis-label" text-anchor="middle">${index}</text>`),
            ...Array.from({ length: rows }, (_, index) =>
                `<text x="${margin - 11}" y="${margin + index * stepY + 4}" class="board-axis-label" text-anchor="end">${index}</text>`)
        ].join('');

        const points = [];
        for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++) {
                const cx = margin + x * stepX;
                const cy = margin + y * stepY;
                const isActive = point && Number(point[0]) === x && Number(point[1]) === y;
                const interactiveAttrs = revealed ? '' : `data-val="board-place-point:${x}:${y}" role="button" tabindex="0" aria-label="Point (${x} ; ${y})" aria-pressed="${isActive}"`;
                points.push(`
                    <g class="board-grid-node ${isActive ? 'is-active' : ''}" ${interactiveAttrs}>
                        <circle cx="${cx}" cy="${cy}" r="${isActive ? 12 : 10}" class="board-grid-hit"></circle>
                        <circle cx="${cx}" cy="${cy}" r="${isActive ? 6 : 3.5}" class="board-grid-dot"></circle>
                    </g>
                `);
            }
        }

        return `
            <div class="board-card">
                <div class="board-toolbar">
                    <div class="board-status">${revealed
                        ? `${this._escape(task.label || 'Point')} : ${point ? `(${point[0]} ; ${point[1]})` : 'non placé'}`
                        : (point ? 'Point placé — vérifie bien avant de valider !' : 'Touche une intersection du quadrillage.')}</div>
                    <div class="board-toolbar-actions">
                        <button type="button" class="btn board-action" data-val="board-reset" ${revealed ? 'disabled' : ''}>Réinitialiser</button>
                        <button type="button" class="btn btn--success board-action" data-val="board-submit" ${revealed ? 'disabled' : ''}>Valider</button>
                    </div>
                </div>
                <div class="board-panel">
                    <svg class="board-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="Quadrillage interactif">
                        ${outline}
                        ${verticals}
                        ${horizontals}
                        ${axisLabels}
                        ${points.join('')}
                    </svg>
                </div>
            </div>
        `;
    },

    renderConstructionReport(problem) {
        const data = problem.data || {};
        const board = data.board || { width: 10, height: 10 };
        const center = Array.isArray(data.center) && data.center.length === 2 ? data.center : [0, 0];
        const radius = Number(data.radius) || 1;
        const candidates = Array.isArray(data.candidates) ? data.candidates : [];
        const revealed = !!data.revealed;
        const selectedIndex = Number.isInteger(data.userState?.selectedIndex) ? data.userState.selectedIndex : null;
        const size = 300;
        const cols = Number(board.width) || 10;
        const rows = Number(board.height) || 10;
        const margin = 24;
        // Pas d'échelle unique (isotrope) : le cercle du compas doit rester
        // un vrai cercle même si la grille n'est pas carrée (cols !== rows).
        const step = Math.min((size - margin * 2) / Math.max(cols - 1, 1), (size - margin * 2) / Math.max(rows - 1, 1));
        const toX = (value) => margin + Number(value) * step;
        const toY = (value) => margin + Number(value) * step;

        const verticals = Array.from({ length: cols }, (_, index) => {
            const x = margin + index * step;
            return `<line x1="${x}" y1="${margin}" x2="${x}" y2="${size - margin}" class="board-grid-line" />`;
        }).join('');

        const horizontals = Array.from({ length: rows }, (_, index) => {
            const y = margin + index * step;
            return `<line x1="${margin}" y1="${y}" x2="${size - margin}" y2="${y}" class="board-grid-line" />`;
        }).join('');

        const answerIndex = candidates.findIndex((point) => {
            const dx = Number(point[0]) - Number(center[0]);
            const dy = Number(point[1]) - Number(center[1]);
            return dx * dx + dy * dy === radius * radius;
        });

        // Le cercle du compas n'est dessiné qu'à la révélation : l'afficher
        // avant donnerait directement la réponse (le cercle passe par le bon
        // point). Après validation, il sert de correction visuelle ("voilà le
        // cercle que le compas aurait tracé").
        const compassCircle = revealed
            ? `<circle cx="${toX(center[0])}" cy="${toY(center[1])}" r="${radius * step}" class="board-compass-circle" aria-hidden="true" />`
            : '';

        const centerMarker = `
            <g class="board-compass-center" aria-hidden="true">
                <circle cx="${toX(center[0])}" cy="${toY(center[1])}" r="7" class="board-compass-center-dot"></circle>
            </g>
        `;

        const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
        const candidateNodes = candidates.map((point, index) => {
            const cx = toX(point[0]);
            const cy = toY(point[1]);
            const label = letters[index] || String(index + 1);
            const isSelected = selectedIndex === index;
            let stateCls = isSelected ? 'is-active' : '';
            if (revealed) {
                if (index === answerIndex) stateCls = 'is-correct';
                else if (isSelected) stateCls = 'is-incorrect';
            }
            // Étiquette décalée vers l'intérieur du plateau pour ne jamais
            // sortir du cadre sur les points proches des bords.
            const labelX = cx + (Number(point[0]) > (cols - 1) / 2 ? -20 : 10);
            const labelY = cy + (Number(point[1]) < (rows - 1) / 2 ? 22 : -12);
            const interactiveAttrs = revealed ? '' : `data-val="board-pick-candidate:${index}" role="button" tabindex="0" aria-label="Point ${label}" aria-pressed="${isSelected}"`;
            return `
                <g class="board-grid-node board-candidate ${stateCls}" ${interactiveAttrs}>
                    <circle cx="${cx}" cy="${cy}" r="16" class="board-grid-hit"></circle>
                    <circle cx="${cx}" cy="${cy}" r="${isSelected || (revealed && index === answerIndex) ? 6.5 : 5}" class="board-grid-dot"></circle>
                    <text x="${labelX}" y="${labelY}" class="board-candidate-label">${label}</text>
                </g>
            `;
        }).join('');

        const radiusLabel = `${radius} carreau${radius > 1 ? 'x' : ''}`;
        const statusText = revealed
            ? (selectedIndex === answerIndex
                ? `Bravo ! Ce point est bien à ${this._escape(radiusLabel)} du centre.`
                : `La pointe du crayon arrivait sur le point ${this._escape(letters[answerIndex] || String(answerIndex + 1))}, à ${this._escape(radiusLabel)} du centre.`)
            : (selectedIndex !== null
                ? 'Point choisi — vérifie la distance avant de valider !'
                : `Écartement du compas : ${this._escape(radiusLabel)}. Compte les carreaux depuis le point rouge.`);

        return `
            <div class="board-card">
                <div class="board-toolbar">
                    <div class="board-status">${statusText}</div>
                    <div class="board-toolbar-actions">
                        <button type="button" class="btn board-action" data-val="board-reset" ${revealed ? 'disabled' : ''}>Réinitialiser</button>
                        <button type="button" class="btn btn--success board-action" data-val="board-submit" ${revealed ? 'disabled' : ''}>Valider</button>
                    </div>
                </div>
                <div class="board-panel">
                    <svg class="board-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="Quadrillage avec un centre de compas et des points candidats">
                        ${verticals}
                        ${horizontals}
                        ${compassCircle}
                        ${centerMarker}
                        ${candidateNodes}
                    </svg>
                </div>
            </div>
        `;
    },

    /**
     * Rendu commun aux 2 sous-types number-line : une ligne horizontale avec
     * tickCount graduations régulières, seules celles listées dans
     * board.labels affichent leur valeur (évite de surcharger visuellement
     * une ligne à beaucoup de graduations). Les positions cliquables sont
     * les graduations elles-mêmes (nœuds discrets), jamais un point libre le
     * long de la ligne — même principe que renderPointOnGrid.
     *
     * Deux modes pour board.labels selon sa longueur :
     * - longueur === tickCount : labels positionnels, affichés tels quels à
     *   chaque graduation (texte libre, ex. fractions "1/8", "2/8"...) — le
     *   seul mode qui permette d'afficher un texte non numérique, car aucune
     *   comparaison de valeur n'est possible sur une fraction.
     * - longueur différente : ancien mode « sous-ensemble de valeurs » —
     *   labels est une liste de valeurs numériques à faire correspondre à la
     *   valeur réelle (min + pas régulier) de chaque graduation ; seules les
     *   graduations correspondantes affichent leur valeur calculée.
     */
    _renderNumberLineTicks(board, width, margin, y) {
        const tickCount = Math.max(2, Number(board.tickCount) || 2);
        const min = Number(board.min) || 0;
        const max = Number.isFinite(Number(board.max)) ? Number(board.max) : min + tickCount - 1;
        const rawLabels = Array.isArray(board.labels) ? board.labels : [];
        const positional = rawLabels.length === tickCount;
        const numericLabels = positional ? [] : rawLabels.map((value) => Number(value));
        const step = (width - margin * 2) / (tickCount - 1);
        const ticks = [];
        for (let index = 0; index < tickCount; index++) {
            const x = margin + index * step;
            const realValue = min + (index * (max - min)) / (tickCount - 1);
            const showLabel = positional || numericLabels.some((value) => Math.abs(value - realValue) < 1e-6);
            // Entiers à partir de 1 000 : « 10000 » s'écrit « 10 000 » (espace insécable)
            const brut = positional ? rawLabels[index] : realValue;
            const displayLabel = (typeof brut === 'number' && Number.isInteger(brut) && Math.abs(brut) >= 1000)
                ? String(brut).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
                : String(brut);
            ticks.push({ index, x, y, realValue, showLabel, displayLabel });
        }
        // Étiquettes qui se chevauchent : à 320 unités de large, 11 graduations laissent ~27 unités
        // à chacune, un « 10 000 » en gras en demande ~47 (les étiquettes se touchaient et se lisaient
        // « 10002000300040005000 »). On n'écrit alors qu'une étiquette sur deux, ou sur trois...
        const labelled = ticks.filter((t) => t.showLabel);
        if (labelled.length > 1) {
            const widest = Math.max(...labelled.map((t) => Array.from(t.displayLabel).length * 7.8));
            const gap = Math.min(...labelled.slice(1).map((t, k) => t.x - labelled[k].x));
            const skip = Math.max(1, Math.ceil(widest / (gap * 0.95)));
            if (skip > 1) labelled.forEach((t, k) => { if (k % skip !== 0) t.showLabel = false; });
        }
        return { ticks, y, step };
    },

    renderNumberLinePlace(problem) {
        const data = problem.data || {};
        const board = data.board || { min: 0, max: 10, tickCount: 11 };
        const task = data.task || {};
        const tickIndex = Number.isInteger(data.userState?.tickIndex) ? data.userState.tickIndex : null;
        const revealed = !!data.revealed;
        const width = 320;
        const height = 70;
        const margin = 24;
        const { ticks, y } = this._renderNumberLineTicks(board, width, margin, height / 2);

        const line = `<line x1="${margin}" y1="${y}" x2="${width - margin}" y2="${y}" class="board-numberline-line" />`;
        const nodes = ticks.map(({ index, x, showLabel, displayLabel }) => {
            const isActive = tickIndex === index;
            const interactiveAttrs = revealed ? '' : `data-val="board-place-tick:${index}" role="button" tabindex="0" aria-label="Graduation ${this._escape(displayLabel)}" aria-pressed="${isActive}"`;
            return `
                <g class="board-grid-node ${isActive ? 'is-active' : ''}" ${interactiveAttrs}>
                    <circle cx="${x}" cy="${y}" r="${isActive ? 12 : 10}" class="board-grid-hit"></circle>
                    <circle cx="${x}" cy="${y}" r="${isActive ? 6 : 3.5}" class="board-grid-dot"></circle>
                    ${showLabel ? `<text x="${x}" y="${y + 26}" class="board-numberline-label" text-anchor="middle">${this._escape(displayLabel)}</text>` : ''}
                </g>
            `;
        }).join('');

        return `
            <div class="board-card">
                <div class="board-toolbar">
                    <div class="board-status">${revealed
                        ? `${this._escape(task.label || 'Nombre')} : ${tickIndex !== null ? this._escape(ticks[tickIndex]?.displayLabel ?? '') : 'non placé'}`
                        : (tickIndex !== null ? 'Point placé — vérifie bien avant de valider !' : 'Touche une graduation de la ligne.')}</div>
                    <div class="board-toolbar-actions">
                        <button type="button" class="btn board-action" data-val="board-reset" ${revealed ? 'disabled' : ''}>Réinitialiser</button>
                        <button type="button" class="btn btn--success board-action" data-val="board-submit" ${revealed ? 'disabled' : ''}>Valider</button>
                    </div>
                </div>
                <div class="board-panel">
                    <svg class="board-svg board-svg--numberline" viewBox="0 0 ${width} ${height}" role="img" aria-label="Ligne numérique graduée">
                        ${line}
                        ${nodes}
                    </svg>
                </div>
            </div>
        `;
    },

    renderNumberLineFrame(problem) {
        const data = problem.data || {};
        const board = data.board || { min: 0, max: 100, tickCount: 11 };
        const tickIndices = Array.isArray(data.userState?.tickIndices) ? data.userState.tickIndices : [];
        const revealed = !!data.revealed;
        const width = 320;
        const height = 70;
        const margin = 24;
        const { ticks, y } = this._renderNumberLineTicks(board, width, margin, height / 2);

        const line = `<line x1="${margin}" y1="${y}" x2="${width - margin}" y2="${y}" class="board-numberline-line" />`;
        const nodes = ticks.map(({ index, x, showLabel, displayLabel }) => {
            const isActive = tickIndices.includes(index);
            const interactiveAttrs = revealed ? '' : `data-val="board-toggle-tick:${index}" role="button" tabindex="0" aria-label="Graduation ${this._escape(displayLabel)}" aria-pressed="${isActive}"`;
            return `
                <g class="board-grid-node ${isActive ? 'is-active' : ''}" ${interactiveAttrs}>
                    <circle cx="${x}" cy="${y}" r="${isActive ? 12 : 10}" class="board-grid-hit"></circle>
                    <circle cx="${x}" cy="${y}" r="${isActive ? 6 : 3.5}" class="board-grid-dot"></circle>
                    ${showLabel ? `<text x="${x}" y="${y + 26}" class="board-numberline-label" text-anchor="middle">${this._escape(displayLabel)}</text>` : ''}
                </g>
            `;
        }).join('');

        return `
            <div class="board-card">
                <div class="board-toolbar">
                    <div class="board-status">${revealed
                        ? `Bornes choisies : ${tickIndices.length ? tickIndices.map((i) => this._escape(ticks[i]?.displayLabel ?? '')).join(' et ') : 'aucune'}`
                        : `Touche les 2 graduations qui encadrent le nombre (${tickIndices.length}/2 choisies).`}</div>
                    <div class="board-toolbar-actions">
                        <button type="button" class="btn board-action" data-val="board-reset" ${revealed ? 'disabled' : ''}>Réinitialiser</button>
                        <button type="button" class="btn btn--success board-action" data-val="board-submit" ${revealed || tickIndices.length !== 2 ? 'disabled' : ''}>Valider</button>
                    </div>
                </div>
                <div class="board-panel">
                    <svg class="board-svg board-svg--numberline" viewBox="0 0 ${width} ${height}" role="img" aria-label="Ligne numérique graduée">
                        ${line}
                        ${nodes}
                    </svg>
                </div>
            </div>
        `;
    },

    renderSymmetryComplete(problem) {
        const data = problem.data || {};
        const board = data.board || { width: 10, height: 8 };
        const placedPoints = Array.isArray(data.userState?.placedPoints) ? data.userState.placedPoints : [];
        const givenPoints = Array.isArray(data.givenPoints) ? data.givenPoints : [];
        const axis = data.axis || null;
        const size = 320;
        const cols = Number(board.width) || 10;
        const rows = Number(board.height) || 8;
        const margin = 24;
        const stepX = (size - margin * 2) / Math.max(cols - 1, 1);
        const stepY = (size - margin * 2) / Math.max(rows - 1, 1);

        const verticals = Array.from({ length: cols }, (_, index) => {
            const x = margin + index * stepX;
            return `<line x1="${x}" y1="${margin}" x2="${x}" y2="${size - margin}" class="board-grid-line" />`;
        }).join('');

        const horizontals = Array.from({ length: rows }, (_, index) => {
            const y = margin + index * stepY;
            return `<line x1="${margin}" y1="${y}" x2="${size - margin}" y2="${y}" class="board-grid-line" />`;
        }).join('');

        let axisLine = '';
        if (axis && axis.type === 'vertical') {
            axisLine = `<line x1="${margin + Number(axis.x || 0) * stepX}" y1="${margin}" x2="${margin + Number(axis.x || 0) * stepX}" y2="${size - margin}" class="board-axis-line" />`;
        } else if (axis && axis.type === 'horizontal') {
            axisLine = `<line x1="${margin}" y1="${margin + Number(axis.y || 0) * stepY}" x2="${size - margin}" y2="${margin + Number(axis.y || 0) * stepY}" class="board-axis-line" />`;
        } else if (axis && axis.type === 'diagonal') {
            // Axe oblique d'un nœud à un autre de la grille. À réserver aux plateaux carrés (largeur = hauteur) :
            // sur des cases rectangulaires, l'axe et la figure ne seraient plus perpendiculaires à l'écran.
            axisLine = `<line x1="${margin + Number(axis.x1 || 0) * stepX}" y1="${margin + Number(axis.y1 || 0) * stepY}" x2="${margin + Number(axis.x2 || 0) * stepX}" y2="${margin + Number(axis.y2 || 0) * stepY}" class="board-axis-line" />`;
        } else if (axis && axis.type === 'point') {
            // Centre de symétrie : une croix et la lettre O.
            const ox = margin + Number(axis.x || 0) * stepX;
            const oy = margin + Number(axis.y || 0) * stepY;
            axisLine = `<g class="board-center-mark"><line x1="${ox - 8}" y1="${oy}" x2="${ox + 8}" y2="${oy}" /><line x1="${ox}" y1="${oy - 8}" x2="${ox}" y2="${oy + 8}" /><text x="${ox + 11}" y="${oy - 9}" class="board-center-label">O</text></g>`;
        }

        const toKey = (point) => `${Number(point[0])},${Number(point[1])}`;
        const placedSet = new Set(placedPoints.map(toKey));

        const fixed = givenPoints.map((point) => {
            const cx = margin + Number(point[0]) * stepX;
            const cy = margin + Number(point[1]) * stepY;
            return `<circle cx="${cx}" cy="${cy}" r="6" class="board-fixed-point" />`;
        }).join('');

        const interactive = [];
        for (let y = 0; y < rows; y++) {
            for (let x = 0; x < cols; x++) {
                const key = `${x},${y}`;
                const cx = margin + x * stepX;
                const cy = margin + y * stepY;
                const isPlaced = placedSet.has(key);
                interactive.push(`
                    <g class="board-grid-node ${isPlaced ? 'is-active' : ''}" data-val="board-toggle-point:${x}:${y}" role="button" tabindex="0" aria-label="Point (${x} ; ${y})" aria-pressed="${isPlaced}">
                        <circle cx="${cx}" cy="${cy}" r="${isPlaced ? 12 : 10}" class="board-grid-hit"></circle>
                        <circle cx="${cx}" cy="${cy}" r="${isPlaced ? 6 : 3}" class="board-grid-dot"></circle>
                    </g>
                `);
            }
        }

        return `
            <div class="board-card">
                <div class="board-toolbar">
                    <div class="board-status">${placedPoints.length} point${placedPoints.length > 1 ? 's' : ''} placé${placedPoints.length > 1 ? 's' : ''}</div>
                    <div class="board-toolbar-actions">
                        <button type="button" class="btn board-action" data-val="board-reset">Réinitialiser</button>
                        <button type="button" class="btn btn--success board-action" data-val="board-submit">Valider</button>
                    </div>
                </div>
                <div class="board-panel">
                    <svg class="board-svg" viewBox="0 0 ${size} ${size}" role="img" aria-label="Figure à compléter par symétrie">
                        ${verticals}
                        ${horizontals}
                        ${axisLine}
                        ${fixed}
                        ${interactive.join('')}
                    </svg>
                </div>
            </div>
        `;
    },

    // Le tracé est une suite de nombres, jamais du texte : escapeHtml() le couperait à
    // 5 000 caractères. On contrôle donc ses caractères.
    _mapPath(node, onlyData = false) {
        const d = node.getAttribute('d') || '';
        if (!/^[MmLlHhVvCcSsQqTtAaZz0-9.,\-\s]+$/.test(d)) return '';
        if (onlyData) return d;
        return `<path d="${d}"${node.hasAttribute('data-join') ? ' class="board-map-join"' : ''} />`;
    },

    renderMapLocate(problem) {
        const data = problem.data || {};
        const mapSvgRaw = (data.mapSvg || '').toString();
        const targetZoneId = (data.targetZoneId || '').toString();
        const targetLabel = data.targetLabel || '';
        const revealed = !!data.revealed;
        const selectedZoneId = data.userState?.selectedZoneId || null;

        let viewBox = '0 0 800 800';
        let svgFullViewBox = viewBox;
        let pathsHtml = '<text x="400" y="400" text-anchor="middle" class="board-map-error">Carte indisponible</text>';
        let landHtml = '';
        let contextHtml = '';
        let ringsHtml = '';
        let tagsHtml = '';

        try {
            const parser = new DOMParser();
            const doc = parser.parseFromString(mapSvgRaw, 'image/svg+xml');
            const svgEl = doc.querySelector('svg');
            const parserError = doc.querySelector('parsererror');
            if (svgEl && !parserError) {
                viewBox = svgEl.getAttribute('viewBox') || viewBox;
                // Un peu de mer autour : aucune côte ne touche le bord de l'écran.
                const [vx, vy, vw, vh] = viewBox.split(/\s+/).map(Number);
                const pad = Math.max(vw, vh) * 0.03;
                if (pad > 0) viewBox = [vx - pad, vy - pad, vw + 2 * pad, vh + 2 * pad].map((n) => +n.toFixed(2)).join(' ');
                svgFullViewBox = viewBox;

                if (data.computedViewBox) {
                    // Le cadrage a déjà été calculé pour cette question (au
                    // premier rendu) : on le réutilise tel quel, y compris le
                    // zoom/pan manuel que l'enfant a pu faire depuis — sinon
                    // cliquer sur une zone (qui redéclenche un rendu à l'état
                    // révélé) ferait "sauter" la carte à sa position d'origine.
                    viewBox = data.computedViewBox;
                } else {
                    // Cadrage initial : toujours la carte entière telle que
                    // scopée par son propre fichier SVG (chaque carte — Asie,
                    // Europe, régions de France, monde... — a un viewBox déjà
                    // limité au bon territoire, pas un unique fichier "monde"
                    // qu'il faudrait recadrer nous-mêmes). Zoomer d'emblée sur
                    // la cible masquait le contexte et pouvait, avec le
                    // décalage aléatoire, sortir complètement la cible du
                    // cadre — l'enfant utilise maintenant les boutons +/- et
                    // le glisser-déposer pour zoomer lui-même si besoin.
                    data.computedViewBox = viewBox;
                }

                const paths = Array.from(doc.querySelectorAll('path[id]'));
                const zoneName = (node) => node.getAttribute('data-name') || node.id;
                // Pastille cliquable autour des tout petits pays : leur rayon est tenu à jour par UI.bindMapPan.
                const anchor = (node) => (node.getAttribute('data-c') || '').split(' ').map(Number);
                // Continents et régions sont des assemblages : un second aplat bouche les fentes entre leurs morceaux.
                const composite = !/-countries$/.test(data.mapId || '');
                landHtml = paths.map((node) => this._mapPath(node)).join('');
                pathsHtml = paths.map((node) => {
                    const zoneId = node.id;
                    const zone = this._mapPath(node, true);
                    if (!zone) return '';
                    let stateCls = `tone-${Number(node.getAttribute('data-tone')) % 5 || 0}`;
                    if (revealed && zoneId === targetZoneId) stateCls += ' is-correct';
                    else if (revealed && zoneId === selectedZoneId) stateCls += ' is-incorrect';
                    const safeZoneId = SecurityUtils.sanitizeId ? SecurityUtils.sanitizeId(zoneId) : zoneId.replace(/[^a-zA-Z0-9-]/g, '');
                    const pick = revealed ? '' : `data-val="board-select-zone:${safeZoneId}"`;
                    const interactiveAttrs = revealed ? '' : `${pick} role="button" tabindex="0" aria-label="${this._escape(zoneName(node))}"`;
                    const [cx, cy] = anchor(node);
                    const placed = Number.isFinite(cx) && Number.isFinite(cy);
                    if (placed && node.hasAttribute('data-small')) {
                        ringsHtml += `<circle class="board-map-ring ${stateCls}" cx="${cx}" cy="${cy}" r="0" aria-hidden="true" ${pick} />`;
                    }
                    if (placed && /is-(in)?correct/.test(stateCls)) {
                        tagsHtml += `<span class="map-tag ${stateCls}" data-map-tag="${cx} ${cy}">${zoneId === targetZoneId ? '✓' : '✗'} ${this._escape(zoneName(node))}</span>`;
                    }
                    return `<path class="board-map-zone ${stateCls}" d="${zone}" data-zone-name="${this._escape(zoneName(node))}" ${placed ? `data-anchor="${cx} ${cy}"` : ''} ${interactiveAttrs} />`
                        + (composite ? `<path class="board-map-fill ${stateCls}" d="${zone}" />` : '');
                }).join('');

                const context = data.mapContextSvg ? parser.parseFromString(data.mapContextSvg, 'image/svg+xml') : null;
                if (context && !context.querySelector('parsererror')) {
                    contextHtml = Array.from(context.querySelectorAll('path')).map((node) => this._mapPath(node)).join('');
                }
            }
        } catch (err) {
            pathsHtml = '<text x="400" y="400" text-anchor="middle" class="board-map-error">Carte indisponible</text>';
        }

        const statusText = revealed
            ? (selectedZoneId === targetZoneId ? `Bravo, c'était ${this._escape(targetLabel)} !` : `La bonne réponse était ${this._escape(targetLabel)}.`)
            : `Touche ${this._escape(targetLabel)} sur la carte.`;

        // baseViewBox sert de référence pour les limites de zoom/pan (on ne
        // s'éloigne jamais de la carte source, on ne zoome jamais plus loin
        // qu'elle). Toujours le viewBox complet du SVG, indépendamment du
        // cadrage initial actuellement affiché.
        const baseViewBox = svgFullViewBox || viewBox;

        const [, , baseW, baseH] = baseViewBox.split(/\s+/).map(Number);
        const ratio = baseW > 0 && baseH > 0 ? (baseW / baseH).toFixed(3) : 1;

        // De bas en haut : hauts-fonds autour des côtes, tranche du relief, voisins, zones à toucher.
        return `
            <div class="board-card board-card--map">
                <p class="map-status" aria-live="polite">${statusText}</p>
                <div class="map-stage" style="--map-ratio: ${ratio}">
                    <div class="board-panel--map">
                        <svg class="board-map-svg${revealed ? ' is-revealed' : ''}" viewBox="${this._escape(viewBox)}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Carte interactive, glisser pour se déplacer" data-board-map-svg data-base-viewbox="${this._escape(baseViewBox)}">
                            <defs><g id="board-map-land">${landHtml}</g><g id="board-map-context">${contextHtml}</g></defs>
                            <g class="board-map-shore"><use href="#board-map-context" /><use href="#board-map-land" /></g>
                            <use class="board-map-context" href="#board-map-context" />
                            <use class="board-map-edge" href="#board-map-land" />
                            ${pathsHtml}
                            ${ringsHtml}
                        </svg>
                    </div>
                    ${tagsHtml}
                </div>
                <div class="board-zoom-controls">
                    <button type="button" class="btn board-zoom-btn" data-val="board-zoom-in" aria-label="Zoomer">+</button>
                    <button type="button" class="btn board-zoom-btn" data-val="board-zoom-out" aria-label="Dézoomer">−</button>
                </div>
            </div>
        `;
    },

    renderMemoryMatch(problem) {
        const data = problem.data || {};
        const cards = Array.isArray(data.cards) ? data.cards : [];
        const totalPairs = Number(data.totalPairs) || 0;
        const flippedIds = Array.isArray(data.userState?.flippedIds) ? data.userState.flippedIds : [];
        const matchedPairIds = Array.isArray(data.userState?.matchedPairIds) ? data.userState.matchedPairIds : [];
        const flippedSet = new Set(flippedIds);
        const matchedSet = new Set(matchedPairIds);
        const isLocked = !!data.locked;

        const cardsHtml = cards.map((card) => {
            const isFlipped = flippedSet.has(card.id);
            const isMatched = matchedSet.has(card.pairId);
            const isFaceUp = isFlipped || isMatched;
            const stateCls = isMatched ? 'is-matched' : (isFlipped ? 'is-flipped' : '');
            const disabled = (isFaceUp || isLocked) ? 'disabled' : '';
            return `
                <button
                    type="button"
                    class="board-memory-card ${stateCls}"
                    data-val="board-flip-card:${SecurityUtils.sanitizeId(card.id)}"
                    aria-label="${isFaceUp ? this._escape(card.label) : 'Carte cachée'}"
                    aria-pressed="${isFaceUp}"
                    ${disabled}
                >
                    <span class="board-memory-card-face board-memory-card-back">?</span>
                    <span class="board-memory-card-face board-memory-card-front">${this._escape(card.label)}</span>
                </button>
            `;
        }).join('');

        return `
            <div class="board-card">
                <div class="board-toolbar">
                    <div class="board-status">${matchedSet.size} / ${totalPairs} paire${totalPairs > 1 ? 's' : ''} trouvée${matchedSet.size > 1 ? 's' : ''}</div>
                </div>
                <div class="board-panel board-memory-grid" style="--memory-cols: ${Math.min(4, Math.ceil(Math.sqrt(cards.length)))}">
                    ${cardsHtml}
                </div>
            </div>
        `;
    },

    renderFractionBuild(problem) {
        const data = problem.data || {};
        const denominator = Number(data.denominator) || 1;
        const numerator = Number(data.numerator) || 0;
        const selectedSlices = Array.isArray(data.userState?.selectedSlices) ? data.userState.selectedSlices : [];
        const selectedSet = new Set(selectedSlices);
        const revealed = !!data.revealed;

        const radius = 60;
        const center = 80;
        let slicesHtml = '';
        for (let i = 0; i < denominator; i++) {
            const a1 = (i * 2 * Math.PI) / denominator - Math.PI / 2;
            const a2 = ((i + 1) * 2 * Math.PI) / denominator - Math.PI / 2;
            const x1 = center + radius * Math.cos(a1);
            const y1 = center + radius * Math.sin(a1);
            const x2 = center + radius * Math.cos(a2);
            const y2 = center + radius * Math.sin(a2);
            const isSelected = selectedSet.has(i);
            const stateCls = isSelected ? 'is-selected' : '';
            const interactiveAttrs = revealed ? '' : `data-val="board-toggle-slice:${i}" role="button" tabindex="0" aria-label="Part ${i + 1} sur ${denominator}" aria-pressed="${isSelected}"`;
            slicesHtml += `<path class="board-fraction-slice ${stateCls}" d="M ${center} ${center} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z" ${interactiveAttrs} />`;
        }

        const statusText = revealed
            ? (selectedSet.size === numerator ? `Bravo, ${numerator}/${denominator} !` : `La bonne réponse était ${numerator}/${denominator}.`)
            : `${selectedSet.size} part${selectedSet.size > 1 ? 's' : ''} sélectionnée${selectedSet.size > 1 ? 's' : ''} sur ${denominator}`;

        return `
            <div class="board-card">
                <div class="board-toolbar">
                    <div class="board-status">${statusText}</div>
                    <div class="board-toolbar-actions">
                        <button type="button" class="btn board-action" data-val="board-reset" ${revealed ? 'disabled' : ''}>Réinitialiser</button>
                        <button type="button" class="btn btn--success board-action" data-val="board-submit" ${revealed ? 'disabled' : ''}>Valider</button>
                    </div>
                </div>
                <div class="board-panel">
                    <svg class="board-svg" viewBox="0 0 160 160" role="img" aria-label="Disque de fraction interactif">
                        ${slicesHtml}
                    </svg>
                </div>
            </div>
        `;
    }
};

window.UIBoard = UIBoard;
