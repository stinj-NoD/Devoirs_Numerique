/*
 * Devoir Numerique - Bootstrap Runtime
 * Fallbacks non-inline + registration SW
 */
(function () {
    const Sec = window.SecurityUtils || {
        escapeHtml: (v) => String(v ?? ''),
        clampNumber: (v, min, max, fallback = 0) => {
            const n = Number(v);
            if (!Number.isFinite(n)) return fallback;
            return Math.min(max, Math.max(min, n));
        }
    };

    window.dnOpenGradesFallback = async function () {
        try {
            if (window.App && typeof window.App.loadGradesMenu === 'function') {
                await window.App.loadGradesMenu();
                const gradesScreen = document.getElementById('screen-grades');
                if (gradesScreen && gradesScreen.classList.contains('active')) return true;
            }
        } catch (error) {
            console.error('loadGradesMenu a échoué', error);
        }

        try {
            const response = await fetch('data/index.json', { cache: 'no-store' });
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const data = await response.json();
            const grades = Array.isArray(data && data.grades) ? data.grades : [];
            if (!grades.length) throw new Error('Aucun niveau trouvé');
            window.__dnGradesFallback = grades;

            if (window.Storage && typeof window.Storage.getCurrentUser === 'function' && window.UI) {
                const user = window.Storage.getCurrentUser() || 'Invité';
                if (typeof window.UI.updateHeader === 'function') window.UI.updateHeader(`Joueur : ${user}`);

                const gradesList = document.getElementById('grades-list');
                if (gradesList) {
                    gradesList.innerHTML = '';
                    grades.forEach((grade, index) => {
                        const rawIcon = (grade?.icon || '').toString().trim();
                        const gradeIcon = (!rawIcon || ['📘', '📗', '📕', '📙', '📚'].includes(rawIcon)) ? '🎒' : rawIcon;
                        const card = document.createElement('button');
                        card.type = 'button';
                        card.className = 'card menu-card';
                        card.innerHTML = `
                            <span class="card-icon">${Sec.escapeHtml(gradeIcon)}</span>
                            <div class="card-content">
                                <span class="card-title">${Sec.escapeHtml(grade.title || 'Classe')}</span>
                                ${grade.subtitle ? `<span class="card-subtitle">${Sec.escapeHtml(grade.subtitle)}</span>` : ''}
                            </div>
                        `;
                        card.addEventListener('click', () => window.dnSelectGradeFallback(index));
                        gradesList.appendChild(card);
                    });
                }
                if (typeof window.UI.showScreen === 'function') window.UI.showScreen('screen-grades');
                return true;
            }
        } catch (error) {
            console.error('Fallback ouverture niveaux impossible', error);
        }
        return false;
    };

    window.dnSelectGradeFallback = function (index) {
        const grades = Array.isArray(window.__dnGradesFallback) ? window.__dnGradesFallback : [];
        const safeIndex = Sec.clampNumber(index, 0, Math.max(0, grades.length - 1), -1);
        const grade = grades[safeIndex];
        if (!grade) return false;
        if (window.App && typeof window.App.loadGrade === 'function') window.App.loadGrade(grade);
        return false;
    };

    window.dnCreateProfileFallback = async function (event) {
        if (event) {
            event.preventDefault?.();
            event.stopPropagation?.();
            event.stopImmediatePropagation?.();
        }

        const input = document.getElementById('new-profile-name');
        const name = input ? input.value : '';

        if (window.App && typeof window.App.createProfile === 'function') {
            try {
                await window.App.createProfile();
                return false;
            } catch (error) {
                console.error('App.createProfile a échoué', error);
            }
        }

        if (window.Storage && typeof window.Storage.addProfile === 'function' && typeof window.Storage.setCurrentUser === 'function') {
            const result = window.Storage.addProfile(name);
            if (result && result.ok) {
                window.Storage.setCurrentUser(result.cleanName);
                if (input) input.value = '';
                const opened = await window.dnOpenGradesFallback();
                if (!opened && window.App && typeof window.App.renderProfilesScreen === 'function') {
                    window.App.renderProfilesScreen();
                }
                return false;
            }

            const messages = {
                empty: "Merci d'entrer un prénom.",
                invalid: "Ce prénom contient uniquement des caractères non autorisés.",
                too_short: "Merci d'entrer au moins 2 caractères.",
                duplicate: "Ce profil existe déjà."
            };
            const message = messages[result && result.code] || "Merci d'entrer un prénom valide.";
            alert(message);
            return false;
        }

        alert("Le module de création de profil n'est pas disponible.");
        return false;
    };

    window.dnHandleProfileKey = function (event) {
        if (event && event.key === 'Enter') {
            window.dnCreateProfileFallback(event);
            return false;
        }
        return true;
    };

    function bindProfileInlineFallback() {
        const input = document.getElementById('new-profile-name');
        const button = document.getElementById('btn-add-profile');
        const toggle = document.getElementById('btn-new-profile-toggle');
        const form = document.getElementById('profile-form');

        if (button) {
            button.addEventListener('click', (event) => {
                window.dnCreateProfileFallback(event);
            }, true);
        }

        if (input) {
            input.addEventListener('keydown', (event) => {
                if (event.key === 'Enter') window.dnCreateProfileFallback(event);
            }, true);
        }

        if (toggle && form && input) {
            toggle.addEventListener('click', () => {
                form.classList.remove('is-collapsed');
                toggle.hidden = true;
                // focus() SYNCHRONE dans le geste utilisateur : condition
                // indispensable pour que iOS/iPadOS fasse monter le clavier
                // virtuel (aucun setTimeout/await avant cet appel).
                input.focus();
            });
        }

        bindProfileKeyboard(input);
    }

    function isIPad() {
        const ua = navigator.userAgent || '';
        if (/iPad/i.test(ua)) return true; // anciens iPadOS
        // iPadOS 13+ se présente comme un Mac : Mac + multi-touch = iPad
        // (aucun Mac de bureau n'a d'écran tactile).
        return /Mac/i.test(ua) && (navigator.maxTouchPoints || 0) > 1;
    }

    // Clavier virtuel AZERTY optionnel du formulaire profil. Le clavier
    // natif reste le défaut partout ; sur iPad uniquement (où il ne monte
    // pas de façon fiable, constaté sur iPadOS 15.8), un bouton propose
    // d'ouvrir le clavier interne. Jamais imposé aux autres plateformes.
    function bindProfileKeyboard(input) {
        const container = document.getElementById('profile-keyboard');
        const toggle = document.getElementById('btn-profile-keyboard');
        if (!container || !toggle || !input) return;

        const LABEL_SHOW = '⌨️ Afficher le clavier';
        const LABEL_HIDE = '⌨️ Masquer le clavier';
        let rendered = false;

        function close() {
            container.hidden = true;
            input.removeAttribute('inputmode');
            toggle.textContent = LABEL_SHOW;
        }

        function open() {
            // Rendu paresseux : le clavier n'existe dans le DOM que si un
            // enfant l'a demandé au moins une fois.
            // UIKeyboards est un const top-level (binding global lexical) :
            // accessible en bare, pas via window.
            if (!rendered && typeof UIKeyboards !== 'undefined' && typeof UIKeyboards.renderProfileKeyboard === 'function') {
                UIKeyboards.renderProfileKeyboard(container);
                rendered = true;
            }
            container.hidden = false;
            // Tant que le clavier interne est ouvert, on évite que le natif
            // vienne se superposer si l'enfant retape dans le champ.
            input.setAttribute('inputmode', 'none');
            toggle.textContent = LABEL_HIDE;
        }

        window.dnResetProfileKeyboard = close;

        if (isIPad()) toggle.hidden = false;

        toggle.addEventListener('click', () => {
            if (container.hidden) open();
            else close();
        });

        container.addEventListener('click', (event) => {
            const key = event.target.closest('.key');
            if (!key || !key.hasAttribute('data-val')) return;
            const val = key.getAttribute('data-val');

            if (val === 'ok') {
                window.dnCreateProfileFallback(event);
                return;
            }
            if (val === 'backspace') {
                input.value = input.value.slice(0, -1);
                return;
            }
            const max = input.maxLength > 0 ? input.maxLength : 15;
            if (input.value.length < max) input.value += val;
        });
    }

    // --- Mises à jour de l'application -------------------------------------
    // Détection : reg.update() au chargement, au retour au premier plan, à la
    // reconnexion et toutes les 30 min (sw.js est enregistré avec
    // updateViaCache:'none', donc sw.js et version.js ne passent jamais par le
    // cache HTTP). Application : jamais automatique, un bandeau « Actualiser »
    // laisse l'enfant ou le parent choisir le moment ; il reste caché pendant
    // un exercice ou un quiz.
    const UPDATE_CHECK_MIN_GAP_MS = 10 * 60 * 1000;
    const UPDATE_CHECK_INTERVAL_MS = 30 * 60 * 1000;
    const UPDATE_INSTALL_TIMEOUT_MS = 60 * 1000;
    const UPDATE_APPLY_FALLBACK_MS = 15 * 1000;
    const WARMUP_DELAY_MS = 8 * 1000;
    const BUSY_SCREENS = ['screen-game', 'screen-quiz-play'];

    const Updates = {
        reg: null,
        pending: false,
        dismissed: false,
        applying: false,
        reloading: false,
        hadController: false,
        lastCheck: 0,
        banner: null,

        currentScreenId() {
            return document.querySelector('.screen.active, .screen.active--back')?.id || '';
        },

        isBusy() {
            return BUSY_SCREENS.includes(this.currentScreenId());
        },

        ensureBanner() {
            if (this.banner) return this.banner;
            const el = document.createElement('div');
            el.id = 'update-banner';
            el.className = 'update-banner';
            el.setAttribute('role', 'status');
            el.hidden = true;
            el.innerHTML =
                '<span class="update-banner-text">✨ Nouvelle version disponible</span>' +
                '<button type="button" class="update-banner-btn">Actualiser</button>' +
                '<button type="button" class="update-banner-close" aria-label="Plus tard" title="Plus tard">✕</button>';
            el.querySelector('.update-banner-btn').addEventListener('click', () => this.apply());
            el.querySelector('.update-banner-close').addEventListener('click', () => {
                this.dismissed = true;
                this.renderBanner();
            });
            // Dans #app (et non dans <body>) pour hériter des jetons du thème sombre.
            (document.getElementById('app') || document.body).appendChild(el);
            this.banner = el;
            return el;
        },

        renderBanner() {
            const show = this.pending && !this.dismissed && !this.isBusy();
            if (!show && !this.banner) return;
            this.ensureBanner().hidden = !show;
        },

        markPending() {
            this.pending = true;
            this.dismissed = false;
            this.renderBanner();
        },

        // Surveille les nouveaux workers : « installed » alors qu'un worker
        // contrôle déjà la page = une version prête, en attente d'activation.
        watch(reg) {
            this.reg = reg;
            this.hadController = !!navigator.serviceWorker.controller;
            const track = (worker) => {
                if (!worker) return;
                const onState = () => {
                    if (worker.state === 'installed' && navigator.serviceWorker.controller) this.markPending();
                };
                worker.addEventListener('statechange', onState);
                onState();
            };
            track(reg.waiting); // installée lors d'une visite précédente
            reg.addEventListener('updatefound', () => track(reg.installing));
        },

        check(force = false) {
            if (!this.reg || navigator.onLine === false) return Promise.resolve(false);
            const now = Date.now();
            if (!force && now - this.lastCheck < 60 * 1000) return Promise.resolve(false);
            this.lastCheck = now;
            return this.reg.update().then(() => true).catch(() => false);
        },

        // Active la version prête puis recharge (via « controllerchange »).
        apply() {
            this.applying = true;
            const waiting = this.reg && this.reg.waiting;
            if (!waiting) {
                this.reloadOnce();
                return;
            }
            waiting.postMessage({ type: 'SKIP_WAITING' });
            // Filet : si le changement de worker n'arrive jamais, on recharge quand même.
            setTimeout(() => this.reloadOnce(), UPDATE_APPLY_FALLBACK_MS);
        },

        reloadOnce() {
            if (this.reloading) return;
            this.reloading = true;
            window.location.reload();
        },

        // Vérification demandée (menu « Mettre à jour l'application ») : renvoie
        // 'applying' | 'uptodate' | 'error'. onDownloading() est appelé si une
        // version est en cours de téléchargement.
        async checkNow(options = {}) {
            if (!this.reg) return 'error';
            try {
                await this.reg.update();
            } catch (error) {
                return 'error';
            }
            this.lastCheck = Date.now();

            const installing = this.reg.installing;
            if (installing && installing.state === 'installing') {
                if (typeof options.onDownloading === 'function') options.onDownloading();
                await new Promise((resolve) => {
                    const timer = setTimeout(resolve, UPDATE_INSTALL_TIMEOUT_MS);
                    installing.addEventListener('statechange', () => {
                        if (installing.state !== 'installing') {
                            clearTimeout(timer);
                            resolve();
                        }
                    });
                });
            }

            if (this.reg.waiting || this.pending) {
                this.apply();
                return 'applying';
            }
            return this.reg.installing ? 'error' : 'uptodate';
        },

        // Télécharge les cartes du Grimoire en arrière-plan (une fois par appareil) :
        // elles ne font plus partie de l'installation d'une version (voir sw.js).
        scheduleWarmup() {
            if (navigator.connection && navigator.connection.saveData) return;
            const run = () => navigator.serviceWorker.ready
                .then((reg) => { if (reg.active) reg.active.postMessage({ type: 'WARM_CARDS' }); })
                .catch(() => {});
            setTimeout(() => {
                if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 10000 });
                else run();
            }, WARMUP_DELAY_MS);
        }
    };

    function registerServiceWorker() {
        const isLocalLive =
            ['localhost', '127.0.0.1', '::1'].includes(window.location.hostname) ||
            /^192\.168\./.test(window.location.hostname);

        if (!('serviceWorker' in navigator) || window.location.protocol === 'file:') return;

        window.addEventListener('load', () => {
            if (isLocalLive) {
                const cacheResetDone = sessionStorage.getItem('dn_local_sw_reset') === '1';
                navigator.serviceWorker.getRegistrations()
                    .then((registrations) => Promise.all(registrations.map((registration) => registration.unregister())))
                    .then(() => {
                        if (!window.caches) return Promise.resolve();
                        return caches.keys().then((keys) => Promise.all(keys.map((key) => caches.delete(key))));
                    })
                    .then(() => {
                        console.log('[SW] desactive en live local');
                        if (!cacheResetDone) {
                            sessionStorage.setItem('dn_local_sw_reset', '1');
                            window.location.reload();
                            return;
                        }
                        sessionStorage.removeItem('dn_local_sw_reset');
                    })
                    .catch((err) => console.warn('[SW] nettoyage local impossible', err));
                return;
            }

            // Le rechargement n'a lieu que si l'utilisateur a demandé la mise à jour :
            // plus de rechargement parasite à la première installation, ni en plein exercice.
            navigator.serviceWorker.addEventListener('controllerchange', () => {
                if (Updates.applying) {
                    Updates.reloadOnce();
                } else if (Updates.hadController) {
                    // Une autre fenêtre a activé une nouvelle version : celle-ci reste
                    // sur l'ancien code tant qu'on ne la recharge pas.
                    Updates.markPending();
                }
            });

            navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' })
                .then((reg) => {
                    Updates.watch(reg);
                    console.log('[SW] inscrit', reg.scope);

                    // Sur iOS/Safari (surtout en PWA plein écran), le contrôle de
                    // mise à jour natif est peu fiable et peut ne jamais se
                    // déclencher pendant des jours : on le provoque nous-mêmes.
                    Updates.check(true);
                    Updates.scheduleWarmup();

                    document.addEventListener('visibilitychange', () => {
                        if (document.visibilityState === 'visible'
                            && Date.now() - Updates.lastCheck >= UPDATE_CHECK_MIN_GAP_MS) {
                            Updates.check();
                        }
                    });
                    window.addEventListener('online', () => Updates.check());
                    setInterval(() => {
                        if (document.visibilityState === 'visible') Updates.check();
                    }, UPDATE_CHECK_INTERVAL_MS);
                    window.addEventListener('dn:screenchange', () => Updates.renderBanner());

                    window.dnUpdates = {
                        check: (force) => Updates.check(force),
                        checkNow: (options) => Updates.checkNow(options),
                        apply: () => Updates.apply(),
                        hasPending: () => Updates.pending
                    };
                })
                .catch((err) => console.log('[SW] echec', err));
        });
    }

    function renderAppVersionLabel() {
        const label = document.getElementById('app-version-label');
        if (label && typeof window.APP_VERSION === 'string') {
            label.textContent = 'v' + window.APP_VERSION;
        }
    }

    window.addEventListener('DOMContentLoaded', () => {
        bindProfileInlineFallback();
        renderAppVersionLabel();
        registerServiceWorker();
    });
})();


