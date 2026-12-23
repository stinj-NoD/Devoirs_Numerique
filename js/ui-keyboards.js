const UIKeyboards = {
    // ui-keyboards.js n'est chargé que dans le flux SPA complet (index.html),
    // toujours après security.js — pas de fallback local nécessaire ici,
    // contrairement à ui.js qui doit aussi fonctionner depuis preview-local.html.
    _escape(value) {
        return SecurityUtils.escapeHtml(value);
    },

    _safeAttr(value) {
        return SecurityUtils.escapeAttr(value);
    },

    initKeyboard(callback) {
        const container = document.querySelector('.keyboard-container');
        if (container) {
            container.onclick = (e) => {
                const key = e.target.closest('.key');
                if (key && key.hasAttribute('data-val')) {
                    callback(key.getAttribute('data-val'), key);
                }
            };
            // La réponse tapée se cale juste au-dessus du clavier, dont la hauteur varie.
            if (typeof ResizeObserver === 'function' && !this._clavierObserve) {
                this._clavierObserve = new ResizeObserver(() => {
                    document.getElementById('screen-game')?.style.setProperty('--clavier-h', `${container.offsetHeight}px`);
                });
                this._clavierObserve.observe(container);
            }
        }
    },

    updateKeyboardLayout(type, data = null) {
        const numKb = document.getElementById('keyboard-num');
        const boolKb = document.getElementById('keyboard-boolean');
        const answerZone = document.getElementById('user-answer');
        const container = numKb?.closest('.keyboard-container');

        if (!numKb) return;

        numKb.style.display = "none";
        if (boolKb) boolKb.style.display = "none";
        if (answerZone) answerZone.style.display = "flex";
        numKb.dataset.layout = (type === 'boolean' || type === 'qcm') ? 'choices' : 'keys';
        numKb.classList.remove('is-long-choices');

        try {
            if (type === "boolean" || type === "qcm") {
                let choices = ["VRAI", "FAUX"];
                if (data) {
                    choices = data.choices || (data.data?.choices) || choices;
                }
                this.renderQCM(choices);
                numKb.style.display = "grid";
                if (answerZone) answerZone.style.display = "none";
                if (container) container.style.display = "";
            } else if (type === "board" || type === "matching" || type === "word-order") {
                numKb.innerHTML = "";
                numKb.style.display = "none";
                if (answerZone) answerZone.style.display = "none";
                if (container) container.style.display = "none";
            } else if (type === "selection") {
                numKb.innerHTML = `<button class="btn btn--success key action ok wide-btn" data-val="ok">VALIDER LA S\u00c9LECTION</button>`;
                numKb.style.display = "grid";
                numKb.style.gridTemplateColumns = "1fr";
                if (container) container.style.display = "";
            } else if (type === "alpha") {
                this.renderAlphaKeyboard();
                numKb.style.display = "block";
                if (container) container.style.display = "";
            } else if (type === "roman") {
                this.renderRomanKeyboard();
                numKb.style.display = "block";
                if (container) container.style.display = "";
            } else {
                this.restoreNumericKeyboard();
                numKb.style.display = "grid";
                if (container) container.style.display = "";
            }
        } catch (e) {
            console.error("UI: Erreur Layout Clavier", e);
            this.restoreNumericKeyboard();
            numKb.style.display = "grid";
            if (container) container.style.display = "";
        }
    },

    restoreNumericKeyboard() {
        const kb = document.getElementById('keyboard-num');
        if (!kb) return;

        kb.style.gridTemplateColumns = "repeat(3, 1fr)";

        let html = "123456789".split("").map(v =>
            `<button class="btn key" data-val="${this._safeAttr(v)}">${this._escape(v)}</button>`
        ).join("");

        // Au CP, aucun nombre à virgule : la touche ne ferait que tromper l'enfant.
        const gradeId = window.App?.state?.currentGrade?.gradeId;
        html += gradeId === 'cp'
            ? `<span class="key-spacer" aria-hidden="true"></span>`
            : `<button class="btn key key-comma" data-val="," aria-label="Virgule">,</button>`;
        html += `<button class="btn key" data-val="0">0</button>`;
        html += `<button class="btn btn--danger key del key-delete" data-val="backspace" aria-label="Effacer">&#9003;</button>`;
        html += `<button class="btn btn--success key action ok key-ok key-ok-wide" data-val="ok" aria-label="Valider la réponse">OK</button>`;

        kb.innerHTML = html;
    },

    renderAlphaKeyboard() {
        const kb = document.getElementById('keyboard-num');
        if (!kb) return;

        kb.style.gridTemplateColumns = "none";
        const rows = ["azertyuiop", "qsdfghjklm", "wxcvbn"];

        let html = '<div class="alpha-keyboard">';

        // \u00ab \u0153 \u00bb (\u0153) : sans lui, \u0152IL et C\u0152UR \u00e9taient impossibles \u00e0 taper
        // en dict\u00e9e, alors que la r\u00e9ponse attendue les contient.
        // Deux rangées : sur une seule, chaque accent faisait 19 px de large sur téléphone.
        ['éèêëàâçî', "ïôœûù-'"].forEach((accents) => {
            html += `<div class="kb-row accent-row">` + accents.split('').map((a) =>
                `<button class="btn key letter-key" data-val="${this._safeAttr(a)}">${this._escape(a)}</button>`
            ).join('') + `</div>`;
        });

        rows.forEach(row => {
            html += `<div class="kb-row">`;
            row.split('').forEach(char => {
                html += `<button class="btn key letter-key" data-val="${this._safeAttr(char)}">${this._escape(char)}</button>`;
            });
            html += `</div>`;
        });

        html += `<div class="kb-row kb-row-actions">
            <button class="btn btn--danger key action del key-delete key-flex-2" data-val="backspace" aria-label="Effacer">&#9003;</button>
            <button class="btn key space-key key-flex-5" data-val=" ">ESPACE</button>
            <button class="btn btn--success key action ok key-ok key-flex-3" data-val="ok" aria-label="Valider la réponse">OK</button>
        </div></div>`;

        kb.innerHTML = html;
    },

    // Clavier AZERTY autonome pour la création de profil : indépendant du
    // clavier d'exercice (#keyboard-num), rendu dans le conteneur fourni.
    // Palliatif iPadOS où le clavier natif ne monte pas de façon fiable.
    renderProfileKeyboard(container) {
        if (!container) return;

        const rows = ["azertyuiop", "qsdfghjklm", "wxcvbn"];
        let html = '<div class="alpha-keyboard">';

        html += `<div class="kb-row accent-row">` + "éèêëàâçîïôûù-".split('').map(a =>
            `<button type="button" class="btn key letter-key" data-val="${this._safeAttr(a)}">${this._escape(a)}</button>`
        ).join('') + `</div>`;

        rows.forEach(row => {
            html += `<div class="kb-row">`;
            row.split('').forEach(char => {
                html += `<button type="button" class="btn key letter-key" data-val="${this._safeAttr(char)}">${this._escape(char)}</button>`;
            });
            html += `</div>`;
        });

        html += `<div class="kb-row kb-row-actions">
            <button type="button" class="btn btn--danger key action del key-delete key-flex-2" data-val="backspace" aria-label="Effacer">&#9003;</button>
            <button type="button" class="btn key space-key key-flex-5" data-val=" ">ESPACE</button>
            <button type="button" class="btn btn--success key action ok key-ok key-flex-3" data-val="ok" aria-label="Créer le profil">OK</button>
        </div></div>`;

        container.innerHTML = html;
    },

    renderRomanKeyboard() {
        const kb = document.getElementById('keyboard-num');
        if (!kb) return;

        kb.style.gridTemplateColumns = "none";
        kb.style.display = "block";

        const html = `
    <div class="roman-keyboard">
        <div class="roman-keyboard-row">
            ${["I", "V", "X", "L"].map(k =>
                `<button class="btn key roman-key" data-val="${this._safeAttr(k)}">${this._escape(k)}</button>`
            ).join('')}
        </div>

        <div class="roman-keyboard-row">
            ${["C", "D", "M"].map(k =>
                `<button class="btn key roman-key" data-val="${this._safeAttr(k)}">${this._escape(k)}</button>`
            ).join('')}
            <div class="roman-keyboard-spacer"></div>
        </div>

        <div class="roman-keyboard-row roman-keyboard-actions">
            <button class="btn btn--danger key action del key-delete roman-action-key roman-action-key-delete" data-val="backspace" aria-label="Effacer">&#9003;</button>
            <button class="btn btn--success key action ok key-ok roman-action-key roman-action-key-ok" data-val="ok" aria-label="Valider la réponse">VALIDER</button>
        </div>
    </div>`;

        kb.innerHTML = html;
    },

	    renderQCM(choices) {
        const kb = document.getElementById('keyboard-num');
        if (!kb || !Array.isArray(choices) || choices.length === 0) return;

        // Libellés longs : 2 colonnes sur grand écran, une seule sur téléphone (voir
        // .is-long-choices), pour garder un texte lisible sans le rétrécir.
        const hasLongLabel = choices.some(v => String(v).length > 12);
        kb.classList.toggle('is-long-choices', hasLongLabel);
        const cols = (choices.length > 3 || hasLongLabel) ? 2 : Math.min(choices.length, 3);
        kb.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;
        kb.style.gap = "10px";

        // With an odd count in a 2-column grid, the last button would sit alone
        // at half width; make it span the full row instead.
        const lastSpansRow = cols === 2 && choices.length % 2 === 1;

	        kb.innerHTML = choices.map((v, index) => {
                const safeLabel = this._escape(v);
                const safeValue = this._safeAttr(v);
	            let cssClass = "btn key";
	            if (v === "VRAI" || v === ">") cssClass += " btn-true";
	            else if (v === "FAUX" || v === "<") cssClass += " btn-false";
	            else cssClass += " btn-neutral";

	            if (['<', '>', '='].includes(v)) cssClass += " qcm-symbol";
	            const spanStyle = (lastSpansRow && index === choices.length - 1) ? ' style="grid-column: 1 / -1;"' : '';
	            return `<button class="${cssClass}" data-val="${safeValue}"${spanStyle}>${safeLabel}</button>`;
	        }).join("");
	    }
};
