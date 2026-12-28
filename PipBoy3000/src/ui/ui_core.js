// [2026-01-17 17:45:00] ui_core.js - Auto-Generate Account Name from Email

const UI = {
    els: {},
    lastInputTime: Date.now(),
    biomeColors: (typeof window.GameData !== 'undefined') ? window.GameData.colors : {},

    // States
    loginBusy: false,
    isRegistering: false,
    charSelectMode: false,
    deleteMode: false,
    currentSaves: {},
    selectedSlot: -1,
    isSystemReady: false, 
    
    // Focus System
    focusIndex: -1,
    focusableEls: [],
    inputMethod: 'touch', 

    // Queue System für Toasts (Max 1)
    toastQueue: [],
    isToastShowing: false,

    // --- NEW LOG SYSTEM (QUEUE BASED) ---
    log: function(message, colorClass = "text-green-500", options = null) {
        if (typeof window !== 'undefined' && window.PipSettings && !window.PipSettings.get('notifications')) return;
        this.toastQueue.push({
            message,
            colorClass,
            noBugButton: Boolean(options && options.noBugButton)
        });
        this.processToastQueue();
    },

    toast: function(message, colorClass = "text-green-500", options = null) {
        return this.log(message, colorClass, options);
    },

    processToastQueue: function() {
        if (this.isToastShowing || this.toastQueue.length === 0) return;

        const container = this.els.toastContainer || document.getElementById('game-toast-container');
        if(!container) return;
        const gameScreen = document.getElementById('game-screen');
        const mainPanel = document.getElementById('main-panel');
        const pipboyCase = document.getElementById('pipboy-case');
        const gameVisible = Boolean(gameScreen && !gameScreen.classList.contains('hidden') && gameScreen.style.display !== 'none');
        if (gameVisible && mainPanel && container.parentElement !== mainPanel) {
            mainPanel.appendChild(container);
        } else if (!gameVisible && pipboyCase && container.parentElement !== pipboyCase) {
            pipboyCase.appendChild(container);
        }

        this.isToastShowing = true;
        const item = this.toastQueue.shift(); 

        let borderColor = "border-green-500"; 
        let icon = "ℹ️"; 
        const isErrorToast = item.colorClass.includes("red");

        if(isErrorToast) { borderColor = "border-red-600"; icon = "⚠️"; }
        else if(item.colorClass.includes("yellow") || item.colorClass.includes("orange")) { borderColor = "border-yellow-500"; icon = "⚡"; }
        else if(item.colorClass.includes("blue") || item.colorClass.includes("cyan")) { borderColor = "border-blue-500"; icon = "💾"; }
        else if(item.colorClass.includes("gray")) { borderColor = "border-gray-500"; icon = "📝"; }

        const el = document.createElement('div');
        
        el.className = `
            pointer-events-auto bg-black/95 border-l-4 ${borderColor} p-3 
            shadow-[0_0_15px_rgba(0,0,0,0.8)] animate-slide-in 
            flex items-start justify-between gap-4 transition-all duration-300 ease-out 
            mb-1 w-fit max-w-[90vw] md:max-w-md self-start rounded-r
        `;

        const bugBtnHtml = (isErrorToast && !item.noBugButton)
            ? '<button type="button" data-bug-toast-btn="1" class="bug-toast-btn">🐞 MELDEN</button>'
            : '';

        el.innerHTML = `<div class="flex items-center gap-3 min-w-0"><span class="text-lg opacity-80 select-none shrink-0">${icon}</span><span class="font-mono text-sm md:text-base font-bold ${item.colorClass} tracking-wide drop-shadow-md break-words">${item.message}</span></div><div class="flex items-center gap-1.5 self-start shrink-0">${bugBtnHtml}<button type="button" data-toast-close="1" class="text-gray-600 hover:text-black font-bold text-xs mt-0.5 px-1">✕</button></div>`;

        const closeToast = () => {
            if (el.classList.contains('closing')) return; 
            el.classList.add('closing'); 
            el.classList.add('opacity-0', '-translate-x-full');
            setTimeout(() => {
                if(el.parentNode) el.remove();
                this.isToastShowing = false;
                setTimeout(() => this.processToastQueue(), 150);
            }, 300); 
        };

        const closeBtn = el.querySelector('[data-toast-close="1"]');
        if (closeBtn) closeBtn.onclick = closeToast;
        const bugBtn = el.querySelector('[data-bug-toast-btn="1"]');
        if (bugBtn) {
            bugBtn.onclick = () => {
                closeToast();
                if (typeof this.openQuickBugReport === 'function') {
                    this.openQuickBugReport('error-toast', item.message);
                } else if (typeof this.openBugModal === 'function') {
                    this.openBugModal(item.message);
                }
            };
        }
        container.innerHTML = ''; 
        container.appendChild(el);

        const duration = isErrorToast ? 4000 : 2500;
        setTimeout(() => { if(document.body.contains(el)) closeToast(); }, duration);
    },

    error: function(msg) {
        console.error(`ERROR: ${msg}`);
        if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('error');
        this.log(`ERROR: ${msg}`, "text-red-500 blink-red");
        this.openBugModal(msg);
    },

    showLoadingSequence: function() {
        return new Promise(resolve => {
            const prevOverlay = document.getElementById('pip-loading-overlay');
            if (prevOverlay) prevOverlay.remove();

            const conn = (typeof navigator !== 'undefined' && (navigator.connection || navigator.mozConnection || navigator.webkitConnection)) || null;
            const effType = conn && conn.effectiveType ? String(conn.effectiveType) : '';
            const isSlowNet = Boolean(conn && (conn.saveData || /(^|-)2g$|3g/i.test(effType))) ||
                Boolean(document.body && document.body.classList && document.body.classList.contains('reduced-fx'));

            const pipboyCase = document.getElementById('pipboy-case');
            const overlay = document.createElement('div');
            overlay.id = 'pip-loading-overlay';
            overlay.className = (pipboyCase ? "pip-crt-overlay crt-effect-container " : "fixed inset-0 ") +
                "z-[9999] bg-black flex flex-col items-center justify-center p-3 sm:p-6 font-vt323 text-green-500 cursor-wait select-none";
            const spinOuter = isSlowNet ? '' : 'animate-spin';
            const spinInner = isSlowNet ? '' : 'animate-spin-reverse';
            const pulseCore = isSlowNet ? '' : 'animate-pulse';
            overlay.innerHTML = `<div class="scanline"></div><div class="crt-glass-sheen" aria-hidden="true"></div><div class="crt-vignette" aria-hidden="true"></div><div class="w-[min(94vw,38rem)] max-h-[90dvh] overflow-y-auto relative z-20 border-2 border-[#39ff14] bg-[#010901] p-4 sm:p-6 shadow-[0_0_28px_rgba(57,255,20,0.25),inset_0_0_16px_rgba(57,255,20,0.08)] flex flex-col gap-3 sm:gap-4"><div class="boot-term-header"><span class="boot-term-ident"><span class="boot-led" aria-hidden="true"></span>ROBCO-OS // UPLINK</span><span class="boot-term-meta">${isSlowNet ? 'LOW-BW' : 'CRT-3003'}</span></div><div class="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 border border-green-900/70 bg-[#021203]/85 p-3"><div class="flex items-center gap-3 w-full sm:w-auto"><div class="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 flex items-center justify-center border border-[#39ff14]/50 bg-[#031a04] rounded"><svg viewBox="0 0 64 64" class="w-11 h-11 sm:w-12 sm:h-12 text-[#39ff14]" fill="none" aria-hidden="true"><circle cx="32" cy="32" r="24" stroke="currentColor" stroke-width="2" stroke-dasharray="6 4" opacity="0.65"/><circle cx="32" cy="24" r="9" stroke="currentColor" stroke-width="2.2" fill="rgba(57,255,20,0.12)"/><path d="M27 23h3m4 0h3M28 28c2.2 2 5.8 2 8 0" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M18 47c1.8-8.5 7.2-13 14-13s12.2 4.5 14 13" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="rgba(57,255,20,0.1)"/><path d="M10 18c3-4 7-6 11-7M54 18c-3-4-7-6-11-7" stroke="#facc15" stroke-width="2" stroke-linecap="round" opacity="0.85"/></svg></div><div class="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0 flex items-center justify-center"><div class="absolute inset-0 rounded-full border-2 border-transparent border-t-[#39ff14] border-b-[#39ff14] ${spinOuter} opacity-75"></div><div class="absolute inset-1.5 rounded-full border border-dashed border-yellow-400/60 ${spinInner}"></div><div class="w-5 h-5 rounded-full bg-[#39ff14] ${pulseCore} shadow-[0_0_12px_#39ff14]"></div></div></div><div class="min-w-0 flex-1 w-full text-center sm:text-left"><div class="text-xl sm:text-2xl font-bold text-yellow-400 tracking-widest leading-none">PLEASE STAND BY</div><div id="load-text" class="text-xs sm:text-sm text-green-400 font-mono mt-1 truncate">INITIALIZING...</div></div><div id="load-percent" class="text-2xl sm:text-3xl font-bold text-green-400 font-mono shrink-0">0%</div></div><div class="boot-progress-track"><div id="load-bar-fill" class="h-full bg-green-500 w-0 shadow-[0_0_10px_#39ff14] transition-all duration-200 ease-out"></div><div class="boot-progress-segments"></div></div><div class="boot-terminal-box"><div class="boot-terminal-promptbar"><span class="truncate">root@pipboy-3003:~# ./sync_wasteland</span><span class="shrink-0">[LIVE]</span></div><div id="load-term-log" class="px-2.5 py-2 font-mono text-xs leading-snug text-green-300 h-24 sm:h-28 overflow-hidden flex flex-col justify-end"><div>&gt; MOUNTING PIP-BOY BUS...</div></div></div><div class="flex items-center justify-between gap-2 text-[11px] font-mono text-green-500/90"><span class="truncate">${isSlowNet ? 'SPARMODUS AKTIV · SCHNELLE SYNCHRONISATION' : 'VAULT-TEC UPLINK BEREIT'}</span><button type="button" id="btn-loading-skip" class="action-button shrink-0 text-xs px-2.5 py-1 min-h-0 m-0 border-green-700 text-green-300">WEITER ›</button></div></div>`;
            (pipboyCase || document.body).appendChild(overlay);

            const steps = [
                { t: "LOADING ASSETS...", p: 15 },
                { t: "DECRYPTING SAVE DATA...", p: 30 },
                { t: "SYNCHRONIZING PIP-BOY...", p: 55 },
                { t: "ESTABLISHING UPLINK...", p: 75 },
                { t: "RENDERING WASTELAND...", p: 90 },
                { t: "SYSTEM READY.", p: 100 }
            ];

            let step = 0;
            let finished = false;
            const bar = overlay.querySelector('#load-bar-fill');
            const txt = overlay.querySelector('#load-text');
            const pct = overlay.querySelector('#load-percent');
            const termLog = overlay.querySelector('#load-term-log');
            const skipBtn = overlay.querySelector('#btn-loading-skip');

            let interval = null;
            let safetyTimer = null;
            let fadeTimer = null;
            let removeTimer = null;

            const cleanupAndResolve = (immediate = false) => {
                if (finished) return;
                finished = true;
                if (interval) { clearInterval(interval); interval = null; }
                if (safetyTimer) { clearTimeout(safetyTimer); safetyTimer = null; }
                if (fadeTimer) { clearTimeout(fadeTimer); fadeTimer = null; }
                if (removeTimer) { clearTimeout(removeTimer); removeTimer = null; }
                if (immediate) {
                    overlay.remove();
                    resolve();
                    return;
                }
                overlay.classList.add('opacity-0', 'duration-300');
                removeTimer = setTimeout(() => {
                    overlay.remove();
                    resolve();
                }, 320);
            };

            if (skipBtn) {
                skipBtn.onclick = () => cleanupAndResolve(true);
            }

            const stepDelay = isSlowNet ? 110 : 210;
            safetyTimer = setTimeout(() => cleanupAndResolve(true), 2800);

            interval = setInterval(() => {
                if (finished) return;
                if (step >= steps.length) {
                    clearInterval(interval);
                    interval = null;
                    fadeTimer = setTimeout(() => cleanupAndResolve(false), isSlowNet ? 120 : 280);
                    return;
                }
                const s = steps[step];
                if (bar) bar.style.width = s.p + "%";
                if (txt) txt.textContent = s.t;
                if (pct) pct.textContent = s.p + "%";
                if (termLog) {
                    const line = document.createElement('div');
                    if (s.p === 100) line.className = 'text-[#39ff14] font-bold';
                    line.textContent = `> ${s.t}`;
                    termLog.appendChild(line);
                }
                step++;
            }, stepDelay);
        });
    },

    showCombatEffect: function(mainText, subText, color="red", duration=1000) {
        const view = document.getElementById('view-container');
        if(!view) return;
        const el = document.createElement('div');
        el.className = "click-effect-overlay"; 
        el.style.animation = `clickEffectAnim ${duration/1000}s ease-out forwards`;
        el.innerHTML = `<div class="click-effect-text" style="color:${color}; text-shadow: 0 0 20px ${color}">${mainText}</div><div class="click-effect-sub" style="border-color:${color}">${subText}</div>`;
        view.appendChild(el);
        setTimeout(() => { if(el) el.remove(); }, duration);
    },

    triggerInventoryAlert: function() {
        if(this.els.btnInv) this.els.btnInv.classList.add('alert-glow-yellow');
        if(this.els.btnMenu) this.els.btnMenu.classList.add('alert-glow-yellow');
    },

    resetInventoryAlert: function() {
        if(this.els.btnInv) this.els.btnInv.classList.remove('alert-glow-yellow');
        if(this.els.btnMenu) this.els.btnMenu.classList.remove('alert-glow-yellow');
    },

    syncInventoryAlert: function() {
        const hasUnread = Boolean(
            typeof Game !== 'undefined' && Game.state && (
                (Game.state.unreadNewItems && typeof Game.state.unreadNewItems === 'object')
                    ? Object.keys(Game.state.unreadNewItems).length > 0
                    : (Array.isArray(Game.state.inventory) && Game.state.inventory.some(it => it && it.isNew))
            )
        );
        if (hasUnread) this.triggerInventoryAlert();
        else this.resetInventoryAlert();
    },

    // Prueft, ob der Spielschirm aktiv ist. Nur dann gibt es oben den Header
    // mit TP/KK/MUN, unter dem sich jedes Burger-Fenster oeffnen muss.
    imSpielSichtbar: function() {
        const gs = document.getElementById('game-screen');
        const mc = document.getElementById('main-content');
        if (!gs || !mc) return false;
        if (gs.classList.contains('hidden')) return false;
        if (gs.style && gs.style.display === 'none') return false;
        return true;
    },

    // Zielcontainer fuer Fenster: im Spiel immer #main-content (unter dem
    // Header, quasi im Kartenbereich), auf dem Login-Schirm #pipboy-case.
    spielFensterZiel: function() {
        if (this.imSpielSichtbar()) return document.getElementById('main-content');
        return document.getElementById('pipboy-case') || document.body;
    },

    haengeFensterEin: function(el) {
        if (!el) return;
        const ziel = this.spielFensterZiel();
        if (ziel && el.parentElement !== ziel) ziel.appendChild(el);
    },

    menueSeite: function(system) {
        const main = document.getElementById('menu-main');
        const unter = document.getElementById('menu-system');
        const knopf = document.getElementById('btn-menu-system');
        if(main) main.hidden = !!system;
        if(unter) unter.hidden = !system;
        if(knopf) knopf.setAttribute('aria-expanded', String(!!system));
        if(typeof this.refreshFocusables === 'function') this.refreshFocusables();
    },

    schliesseMenue: function() {
        this.menueSeite(false);
        const nav = (this.els && this.els.navMenu) || document.getElementById('main-nav');
        if (nav) {
            nav.classList.add('hidden');
            nav.style.display = 'none';
        }
    },

    schliesseHandbuch: function() {
        const manual = document.getElementById('manual-overlay');
        if (manual) {
            manual.classList.add('hidden');
            manual.style.display = 'none';
        }
        if (typeof Game !== 'undefined' && Game.state) Game.state.inDialog = false;
        if (typeof this.update === 'function') this.update(true);
    },

    schliesseBugModal: function() {
        const bug = document.getElementById('bug-report-overlay');
        const keepCoopInDialog = Boolean(bug && bug.dataset && bug.dataset.coopBugNoInDialog === '1');
        if (bug) {
            if (Array.isArray(bug._pausierteDialogLayer)) {
                for (const item of bug._pausierteDialogLayer) {
                    if (!item || !item.el) continue;
                    item.el.style.pointerEvents = item.pointerEvents;
                    if (item.ariaHidden === null) item.el.removeAttribute('aria-hidden');
                    else item.el.setAttribute('aria-hidden', item.ariaHidden);
                }
            }
            if (typeof bug._removeEscapeFallback === 'function') {
                try { bug._removeEscapeFallback(); } catch (_) {}
            }
            bug.remove();
        }
        if (!keepCoopInDialog && typeof Game !== 'undefined' && Game.state) Game.state.inDialog = false;
        if (typeof this.update === 'function') this.update(true);
    },

    // Schliesst offene Burger-Unterfenster, damit beim Wechsel ueber den
    // sichtbar bleibenden Header nie zwei Fenster uebereinander stehen.
    schliesseUnterfenster: function(ausnahmeId) {
        if (ausnahmeId !== 'manual-overlay') {
            const manual = document.getElementById('manual-overlay');
            if (manual && !manual.classList.contains('hidden')) this.schliesseHandbuch();
        }
        if (ausnahmeId !== 'patch-notes-overlay') {
            const patch = document.getElementById('patch-notes-overlay');
            if (patch && !patch.classList.contains('hidden')) {
                if (typeof this.hidePatchNotes === 'function') this.hidePatchNotes();
                else { patch.classList.add('hidden'); patch.style.display = 'none'; }
            }
        }
        if (ausnahmeId !== 'nav-eingabe') {
            const nav = document.getElementById('nav-eingabe');
            if (nav && (!nav.classList.contains('hidden') || nav.style.display === 'flex')) {
                if (typeof this.schliesseNavigation === 'function') this.schliesseNavigation();
                else { nav.classList.add('hidden'); nav.style.display = 'none'; }
            }
        }
        if (ausnahmeId !== 'player-list-overlay') {
            const pl = document.getElementById('player-list-overlay');
            if (pl) { pl.classList.add('hidden'); pl.style.display = 'none'; }
        }
        if (ausnahmeId !== 'coop-tutorial-overlay' && typeof this.closeCoopTutorial === 'function' && !this.closeCoopTutorial._isChunkStub) {
            this.closeCoopTutorial();
        }
        if (ausnahmeId !== 'worldmap-poi-overlay') {
            if (typeof this.closeWorldPoiWindow === 'function') this.closeWorldPoiWindow();
            else {
                const poiOv = document.getElementById('worldmap-poi-overlay');
                if (poiOv) { poiOv.classList.add('hidden'); poiOv.style.display = 'none'; }
            }
        }
        if (ausnahmeId !== 'bug-report-overlay') {
            const bug = document.getElementById('bug-report-overlay');
            if (bug) this.schliesseBugModal();
        }
        if (ausnahmeId !== 'ui-dialog-overlay') {
            const dlg = document.getElementById('ui-dialog-overlay');
            if (dlg && dlg.style.display && dlg.style.display !== 'none') {
                dlg.style.display = 'none';
                dlg.innerHTML = '';
                if (typeof Game !== 'undefined' && Game.state) Game.state.inDialog = false;
            }
        }
    },

    schliesseMenueUndUnterfenster: function(ausnahmeId) {
        this.schliesseMenue();
        this.schliesseUnterfenster(ausnahmeId);
    },

    // Einheitliche Bewegungssperre für alle offenen Menüs, Popups und Overlays –
    // auch für ältere Fenster, die nur `.hidden` oder `style.display` umschalten,
    // ohne `Game.state.inDialog` zu setzen.
    istBlockierendesOverlayOffen: function() {
        if (typeof document === 'undefined') return false;
        if (document.body && document.body.classList && document.body.classList.contains('fenster-offen')) return true;
        const ids = [
            'main-nav',
            'manual-overlay',
            'patch-notes-overlay',
            'player-list-overlay',
            'nav-eingabe',
            'bug-report-overlay',
            'ui-dialog-overlay',
            'dialog-overlay',
            'controls-overlay',
            'reset-overlay',
            'worldmap-poi-overlay'
        ];
        for (const id of ids) {
            const el = document.getElementById(id);
            if (!el || el.hidden) continue;
            if (el.classList && el.classList.contains('hidden')) continue;
            if (id === 'dialog-overlay' || id === 'ui-dialog-overlay' || id === 'reset-overlay') {
                if (!el.style || !el.style.display || el.style.display === 'none') continue;
            } else if (el.style && el.style.display === 'none') {
                continue;
            }
            return true;
        }
        return false;
    },

    setConnectionState: function(status) {
        const v = this.els.version;
        if(!v) return;
        if(status === 'online') { v.className = "text-[#39ff14] font-bold tracking-widest"; v.style.textShadow = "0 0 5px #39ff14"; } 
        else if (status === 'offline') { v.className = "text-red-500 font-bold tracking-widest"; v.style.textShadow = "0 0 5px red"; } 
        else { v.className = "text-yellow-400 font-bold tracking-widest animate-pulse"; }
    },

    init: function() {
        const toastCont = document.getElementById('game-toast-container');
        if(toastCont) {
            toastCont.classList.remove('w-72', 'md:w-96', 'items-end', 'top-24', 'top-20', 'right-4'); 
            toastCont.classList.add('w-auto', 'items-start', 'top-3', 'left-3', 'max-w-[calc(100%-1.5rem)]', 'md:max-w-[400px]'); 
        }

        // Versionspruefung anwerfen, sobald die Oberflaeche steht. Sie laeuft
        // danach alle 60 s und meldet eine neue Fassung ueber den Balken unten.
        // Fehler hier duerfen den Start nicht aufhalten.
        if (typeof this.starteUpdatePruefung === 'function') {
            try { this.starteUpdatePruefung(); } catch (e) { console.warn('Update-Pruefung:', e && e.message); }
        }

        this.els = {
            touchArea: document.getElementById('main-content'),
            view: document.getElementById('view-container'),
            toastContainer: toastCont, 
            hp: document.getElementById('val-hp'),
            hpBar: document.getElementById('bar-hp'),
            expBarTop: document.getElementById('bar-exp-top'),
            lvl: document.getElementById('val-lvl'),
            xpTxt: document.getElementById('val-xp-txt'),
            caps: document.getElementById('val-caps'),
            name: document.getElementById('val-name'),
            headerCharInfo: document.getElementById('header-char-info'),
            version: document.getElementById('version-display'),
            joyBase: null, joyStick: null,
            dialog: document.getElementById('dialog-overlay'),
            btnInv: document.getElementById('btn-inv'),
            btnWiki: document.getElementById('btn-wiki'),
            btnMap: document.getElementById('btn-map'),
            btnChar: document.getElementById('btn-char'),
            btnQuests: document.getElementById('btn-quests'),
            btnBugReport: document.getElementById('btn-bug-report'),
            btnMenuSave: document.getElementById('btn-menu-save'),
            btnLogout: document.getElementById('btn-logout'),
            btnMenu: document.getElementById('btn-menu-toggle'),
            navMenu: document.getElementById('main-nav'),
            playerCount: document.getElementById('val-players'),
            playerList: document.getElementById('player-list-overlay'),
            playerListContent: document.getElementById('player-list-content'),
            loginScreen: document.getElementById('login-screen'),
            loginStatus: document.getElementById('login-status'),
            inputEmail: document.getElementById('login-email'),
            inputPass: document.getElementById('login-pass'),
            btnLogin: document.getElementById('btn-login'),
            btnToggleRegister: document.getElementById('btn-toggle-register'),
            loginTitle: document.getElementById('login-title'),
            charSelectScreen: document.getElementById('char-select-screen'),
            charSlotsList: document.getElementById('char-slots-list'),
            newCharOverlay: document.getElementById('new-char-overlay'),
            inputNewCharName: document.getElementById('new-char-name'),
            chkHardcoreMode: document.getElementById('new-char-hardcore'),
            selSeasonMod: document.getElementById('new-char-season-mod'),
            btnCreateCharConfirm: document.getElementById('btn-create-char'),
            btnCharDeleteAction: document.getElementById('btn-char-delete-action'),
            btnCharBack: document.getElementById('btn-char-back'),
            deleteOverlay: document.getElementById('delete-confirm-overlay'),
            deleteTargetName: document.getElementById('delete-target-name'),
            deleteInput: document.getElementById('delete-input'),
            btnDeleteConfirm: document.getElementById('btn-delete-confirm'),
            btnDeleteCancel: document.getElementById('btn-delete-cancel'),
            spawnScreen: document.getElementById('spawn-screen'),
            spawnMsg: document.getElementById('spawn-msg'),
            spawnList: document.getElementById('spawn-list'),
            btnSpawnRandom: document.getElementById('btn-spawn-random'),
            gameScreen: document.getElementById('game-screen'),
            gameOver: document.getElementById('game-over-screen')
        };
        
        if (this.els.btnBugReport) this.els.btnBugReport.addEventListener('click', () => {
            if (typeof this.openQuickBugReport === 'function') this.openQuickBugReport('manual');
            else this.openBugModal();
        });
        if(this.els.btnInv) this.els.btnInv.addEventListener('click', () => {
            if (typeof this.syncInventoryAlert === 'function') this.syncInventoryAlert();
        });
        if(this.els.headerCharInfo) {
            const openChar = () => {
                if (typeof this.isCombatActive === 'function' && this.isCombatActive()) {
                    if (typeof this.notifyCombatLocked === 'function') this.notifyCombatLocked();
                    return;
                }
                if (typeof this.isMenuLocked === 'function' && this.isMenuLocked('char')) {
                    if (typeof this.notifyMenuLocked === 'function') this.notifyMenuLocked();
                    return;
                }
                this.switchView('char');
            };
            this.els.headerCharInfo.addEventListener('click', openChar);
            this.els.headerCharInfo.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openChar();
                }
            });
        }
        if (this.els.playerCount) {
            this.els.playerCount.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (typeof this.togglePlayerList === 'function') this.togglePlayerList();
                }
            });
        }

        // [FIX] Button Listener für Register Toggle (ohne Name Input)
        if(this.els.btnToggleRegister) {
             this.els.btnToggleRegister.onclick = () => {
                 this.isRegistering = !this.isRegistering;
                 this.els.loginTitle.textContent = this.isRegistering ? "NEUEN ACCOUNT REGISTRIEREN" : "AUTHENTICATION REQUIRED";
                 this.els.btnLogin.textContent = this.isRegistering ? "REGISTRIEREN" : "LOGIN";
                 this.els.btnToggleRegister.textContent = this.isRegistering ? "Zurück zum Login" : "Noch kein Account? Hier registrieren";
             }
        }

        if (this.els.selSeasonMod) {
            this.els.selSeasonMod.addEventListener('change', () => {
                if (typeof this.updateNewCharSeasonHint === 'function') this.updateNewCharSeasonHint();
            });
        }
        window.Game = Game;
        window.UI = this;

        if (typeof this.applySettings === 'function') this.applySettings();
        if (!this._clickAudioBound && typeof document !== 'undefined') {
            this._clickAudioBound = true;
            document.addEventListener('click', (e) => {
                if (!window.PipAudio) return;
                const btn = e.target && e.target.closest && e.target.closest('.action-button, .header-btn, .pip-card, .city-card');
                if (btn) window.PipAudio.play('click');
            }, true);
        }

        if(this.initInput) this.initInput();
        if(typeof this.initBugReportTriggers === 'function') this.initBugReportTriggers();
        if (!this._visibilityUpdateBound && typeof document !== 'undefined') {
            this._visibilityUpdateBound = true;
            document.addEventListener('visibilitychange', () => {
                if (!document.hidden && this.update) this.update(true);
            });
        }
        if (this._uiUpdateTimer) {
            clearInterval(this._uiUpdateTimer);
            this._uiUpdateTimer = null;
        }
        this._uiUpdateTimer = setInterval(() => {
            if (typeof document !== 'undefined' && document.hidden) return;
            if (this.update) this.update();
        }, 1000);
        if (typeof this._uiUpdateTimer?.unref === 'function') this._uiUpdateTimer.unref();
        if (!this._unloadCleanupBound && typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
            this._unloadCleanupBound = true;
            const cleanup = () => {
                if (typeof this.stoppeHintergrundTimer === 'function') this.stoppeHintergrundTimer();
            };
            window.addEventListener('pagehide', cleanup);
            window.addEventListener('unload', cleanup);
        }
        if (typeof window !== 'undefined' && typeof this.loadChunk === 'function') {
            const conn = typeof navigator !== 'undefined' ? (navigator.connection || navigator.mozConnection || navigator.webkitConnection) : null;
            const saveData = Boolean(conn && conn.saveData);
            const online = typeof navigator === 'undefined' || navigator.onLine !== false;
            if (online && !saveData && !this._wikiPrefetchTimer) {
                this._wikiPrefetchTimer = setTimeout(() => {
                    this._wikiPrefetchTimer = null;
                    if (typeof document !== 'undefined' && document.hidden) return;
                    if (typeof this.loadSocialChunk === 'function' && !window.SocialViewsLoaded) this.loadSocialChunk();
                    if (typeof this.loadTownChunk === 'function' && !window.TownViewsLoaded) this.loadTownChunk();
                    if (typeof this.loadCombatChunk === 'function' && !window.CombatViewsLoaded) this.loadCombatChunk();
                    if (typeof this.loadWikiChunk === 'function' && !window.WikiRenderLoaded) this.loadWikiChunk();
                }, 2500);
                if (typeof this._wikiPrefetchTimer?.unref === 'function') this._wikiPrefetchTimer.unref();
            }
        }
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.scheduleBackgroundPreload === 'function') {
            window.World3D.scheduleBackgroundPreload();
        }
    },

    stoppeHintergrundTimer: function() {
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.stopBackgroundPreload === 'function') {
            window.World3D.stopBackgroundPreload();
        }
        if (typeof window !== 'undefined' && window.WorldWorker && typeof window.WorldWorker.terminate === 'function') {
            window.WorldWorker.terminate();
        }
        if (this._uiUpdateTimer) {
            clearInterval(this._uiUpdateTimer);
            this._uiUpdateTimer = null;
        }
        if (this._wikiPrefetchTimer) {
            clearTimeout(this._wikiPrefetchTimer);
            this._wikiPrefetchTimer = null;
        }
        if (this._questTrackerTimer) {
            clearTimeout(this._questTrackerTimer);
            this._questTrackerTimer = null;
        }
        if (this.updateUI && typeof this.updateUI.stop === 'function') {
            this.updateUI.stop();
        }
        if (typeof this.stoppeAfkSchutz === 'function') {
            this.stoppeAfkSchutz();
        }
        if (typeof Game !== 'undefined' && Game.departingNPCs && typeof Game.departingNPCs.stop === 'function') {
            Game.departingNPCs.stop();
        }
    },

    // Barrierefreiheit: Tastatur-Fokusfalle für modale Overlays + Rückkehr zum Auslöser
    _getFocusableElements: function(container) {
        if (!container || typeof container.querySelectorAll !== 'function') return [];
        const sel = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
        return [...container.querySelectorAll(sel)].filter((el) => {
            if (!el || el.hidden || el.closest('[hidden]')) return false;
            if (el.style && el.style.display === 'none') return false;
            return true;
        });
    },

    activateFocusTrap: function(container) {
        if (typeof document === 'undefined' || !container) return;
        this.releaseFocusTrap({ restoreFocus: false });
        const active = document.activeElement;
        this._focusTrapReturnEl = (active && active !== document.body && !container.contains(active)) ? active : null;
        this._focusTrapEl = container;
        if (!container.hasAttribute('role')) container.setAttribute('role', 'dialog');
        container.setAttribute('aria-modal', 'true');

        this._focusTrapHandler = (e) => {
            if (e.key !== 'Tab' || !this._focusTrapEl) return;
            const focusables = this._getFocusableElements(this._focusTrapEl);
            if (!focusables.length) {
                e.preventDefault();
                return;
            }
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            const cur = document.activeElement;
            if (e.shiftKey) {
                if (!this._focusTrapEl.contains(cur) || cur === first) {
                    e.preventDefault();
                    last.focus();
                }
            } else {
                if (!this._focusTrapEl.contains(cur) || cur === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };
        document.addEventListener('keydown', this._focusTrapHandler, true);

        const focusables = this._getFocusableElements(container);
        if (focusables.length && !container.contains(document.activeElement)) {
            try { focusables[0].focus({ preventScroll: true }); } catch (_) { try { focusables[0].focus(); } catch (__) {} }
        }
    },

    releaseFocusTrap: function({ restoreFocus = true } = {}) {
        if (this._focusTrapHandler && typeof document !== 'undefined') {
            document.removeEventListener('keydown', this._focusTrapHandler, true);
        }
        this._focusTrapHandler = null;
        this._focusTrapEl = null;
        const ret = this._focusTrapReturnEl;
        this._focusTrapReturnEl = null;
        if (restoreFocus && ret && typeof ret.focus === 'function' && typeof document !== 'undefined' && document.contains(ret)) {
            try { ret.focus({ preventScroll: true }); } catch (_) { try { ret.focus(); } catch (__) {} }
        }
    },

    restoreOverlay: function() {
        let overlay = document.getElementById('ui-dialog-overlay');
        const ziel = document.getElementById('main-content') || document.body;
        if(!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'ui-dialog-overlay';
            overlay.className = "unter-header-fenster bg-black/88 pointer-events-auto";
            overlay.setAttribute('role', 'dialog');
            overlay.setAttribute('aria-modal', 'true');
            overlay.setAttribute('aria-label', 'Pip-Boy Dialog');
            overlay.style.display = 'none';
            ziel.appendChild(overlay);
            this.els.dialog = overlay;
        } else if (overlay.parentElement !== ziel) {
            ziel.appendChild(overlay);
            this.els.dialog = overlay;
        }
        overlay.onclick = (e) => {
            if(e.target === overlay) {
                e.preventDefault();
                e.stopPropagation();
                UI.leaveDialog();
            }
        };
        delete overlay.dataset.menuSubwindow;
        this.ensureJoystick();
        return overlay;
    },

    ensureJoystick: function() {
        if(!document.getElementById('joystick-base')) {
            document.body.insertAdjacentHTML('beforeend', `
<div id="joystick-base" aria-hidden="true" style="position: absolute; width: 100px; height: 100px; border-radius: 50%; border: 2px solid rgba(57, 255, 20, 0.5); background: rgba(0, 0, 0, 0.2); display: none; pointer-events: none; z-index: 9999;"></div>
<div id="joystick-stick" aria-hidden="true" style="position: absolute; width: 50px; height: 50px; border-radius: 50%; background: rgba(57, 255, 20, 0.8); display: none; pointer-events: none; z-index: 10000; box-shadow: 0 0 10px #39ff14;"></div>`);
        }
        this.els.joyBase = document.getElementById('joystick-base');
        this.els.joyStick = document.getElementById('joystick-stick');
    },

    leaveDialog: function() {
        if (typeof this._cancelVaultCinematic === 'function' && !this._cancelVaultCinematic._isChunkStub) this._cancelVaultCinematic();
        if (typeof window.World3D !== 'undefined' && typeof window.World3D.unmountPreview === 'function') {
            window.World3D.unmountPreview();
        }
        if (typeof window.World3D !== 'undefined' && typeof window.World3D.clearEncounterFocus === 'function') {
            window.World3D.clearEncounterFocus();
        }
        if(typeof Game !== 'undefined' && Game.state) {
            Game.state.inDialog = false;
            delete Game.state._encounterTarget;
        }
        if(this._activeEscHandler) {
            document.removeEventListener('keydown', this._activeEscHandler);
            this._activeEscHandler = null;
        }
        const overlay = (this.els && this.els.dialog) || document.getElementById('ui-dialog-overlay');
        if(overlay) {
            delete overlay.dataset.menuSubwindow;
            overlay.style.display = 'none';
            overlay.innerHTML = '';
        }
        this.releaseFocusTrap({ restoreFocus: true });
        if(typeof this.update === 'function') this.update();
        if(document.getElementById('inventory-list')) {
            if(typeof UI.renderInventory === 'function' && !UI.renderInventory._isChunkStub) UI.renderInventory();
        }
        if (typeof UI !== 'undefined' && UI.tutorialNachWarnung && !UI.tutorialNachWarnung._isChunkStub) UI.tutorialNachWarnung();
    },

    _trapEscKey: function() {
        if(this._activeEscHandler) document.removeEventListener('keydown', this._activeEscHandler);
        this._activeEscHandler = (e) => {
            if(e.key === "Escape") {
                e.preventDefault();
                e.stopPropagation();
                UI.leaveDialog();
            }
        };
        document.addEventListener('keydown', this._activeEscHandler);
        const overlay = (this.els && this.els.dialog) || document.getElementById('ui-dialog-overlay');
        if (overlay && overlay.style.display !== 'none') {
            this.activateFocusTrap(overlay);
        }
    },

    _trapEigeneOverlays: function() {
        if (this._eigenerEscHandler) document.removeEventListener('keydown', this._eigenerEscHandler);
        this._eigenerEscHandler = (e) => {
            if (e.key !== 'Escape') return;
            const manual = document.getElementById('manual-overlay');
            const notizen = document.getElementById('patch-notes-overlay');
            const nav = document.getElementById('nav-eingabe');
            const bug = document.getElementById('bug-report-overlay');
            const pl = document.getElementById('player-list-overlay');
            const poi = document.getElementById('worldmap-poi-overlay');
            if (bug) {
                e.preventDefault(); e.stopPropagation();
                if (typeof UI.schliesseBugModal === 'function') UI.schliesseBugModal();
                else bug.remove();
            } else if (poi && !poi.classList.contains('hidden') && poi.style.display !== 'none') {
                e.preventDefault(); e.stopPropagation();
                if (typeof UI.closeWorldPoiWindow === 'function') UI.closeWorldPoiWindow();
            } else if (manual && !manual.classList.contains('hidden')) {
                e.preventDefault(); e.stopPropagation();
                if (typeof UI.schliesseHandbuch === 'function') UI.schliesseHandbuch();
                else { manual.classList.add('hidden'); manual.style.display = 'none'; }
            } else if (notizen && !notizen.classList.contains('hidden')) {
                e.preventDefault(); e.stopPropagation();
                if (typeof UI.hidePatchNotes === 'function') UI.hidePatchNotes();
            } else if (nav && !nav.classList.contains('hidden')) {
                e.preventDefault(); e.stopPropagation();
                if (typeof UI.schliesseNavigation === 'function') UI.schliesseNavigation();
            } else if (pl && !pl.classList.contains('hidden') && pl.style.display === 'flex') {
                e.preventDefault(); e.stopPropagation();
                if (typeof UI.togglePlayerList === 'function') UI.togglePlayerList();
            }
        };
        document.addEventListener('keydown', this._eigenerEscHandler);
    },

    isMobile: function() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || (navigator.maxTouchPoints && navigator.maxTouchPoints > 0);
    },

    promptRenderModeOnStart: function() {
        if (typeof document === 'undefined' || !document.body) return Promise.resolve('2d');
        if (typeof this._closeRenderModePrompt === 'function') {
            this._closeRenderModePrompt(null);
        }
        return new Promise((resolve) => {
            const currentMode = (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function' && window.PipSettings.get('renderMode') === '3d')
                ? (window.PipSettings.get('camera3dPreset') === 'fps' ? 'fps' : '3d')
                : '2d';
            const hasWebGL = Boolean(typeof window !== 'undefined' && window.World3D && typeof window.World3D.supportsWebGL === 'function' && window.World3D.supportsWebGL());
            const preloadMode = (typeof window !== 'undefined' && window.World3D && typeof window.World3D.getPreloadMode === 'function')
                ? window.World3D.getPreloadMode()
                : 'wifi';
            const engineWarmed = Boolean(typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.getWarmupInfo === 'function' && window.World3DEngine.getWarmupInfo().warmed);
            const prevFocus = document.activeElement;
            const host = document.getElementById('pipboy-case') || document.body;

            const overlay = document.createElement('div');
            overlay.id = 'render-mode-prompt-overlay';
            overlay.className = 'pip-crt-overlay z-[2000] bg-black/92 flex flex-col items-center justify-center p-3';
            const mkChoice = (id, mode, activeCls, idleCls, title, badgeCls, badgeTxt, badgeId, desc) => `<button type="button" id="${id}" data-start-render-mode="${mode}" class="action-button w-full text-left p-2.5 flex flex-col gap-0.5 ${currentMode === mode ? activeCls : idleCls}"><div class="flex items-center justify-between gap-2 w-full"><span class="font-bold text-base tracking-wider">${title}</span><span ${badgeId ? `id="${badgeId}" ` : ''}class="text-[10px] font-mono px-1.5 py-0.5 border bg-black/70 ${badgeCls}">${badgeTxt}</span></div><span class="text-xs font-mono opacity-85">${desc}</span></button>`;
            const wglNote = hasWebGL ? '' : ' (kein WebGL → 2D)';
            overlay.innerHTML = `<section class="pip-modal-box max-w-md w-full flex flex-col gap-3 border-2 border-[#39ff14] bg-[#020c02] p-4 shadow-[0_0_32px_rgba(57,255,20,0.3)]" role="dialog" aria-modal="true" aria-labelledby="render-mode-prompt-title"><div class="flex items-center justify-between text-[10px] font-mono tracking-[0.25em] text-green-500 border-b border-green-900 pb-1.5 uppercase"><span>ROBCO INDUSTRIES // ANSICHT</span><span>PRE-LAUNCH</span></div><div><h2 id="render-mode-prompt-title" class="pip-title text-2xl sm:text-3xl tracking-wider leading-tight">GRAFIK-MODUS WÄHLEN</h2><p class="text-xs sm:text-sm font-mono text-green-300/90 mt-1 leading-snug">Wie möchtest du das Ödland diesmal betreten?</p></div><div class="flex flex-col gap-2">${mkChoice('btn-render-choice-2d', '2d', 'border-[#39ff14] bg-green-950/60 text-[#39ff14]', 'border-green-700 text-green-300', 'STANDARD 2D', 'border-green-600/80 text-[#39ff14]', currentMode === '2d' ? 'AKTUELL · EMPFOHLEN' : 'EMPFOHLEN', '', 'Klassische Pip-Boy-Ansicht · volle Übersicht &amp; stabile Performance')}${mkChoice('btn-render-choice-3d', '3d', 'border-cyan-400 bg-cyan-950/60 text-cyan-200', 'border-cyan-700/80 text-cyan-300', 'EXPERIMENTELLES 3D', 'border-cyan-600/80 text-cyan-300', engineWarmed ? '⚡ CACHE BEREIT' : (currentMode === '3d' ? 'AKTUELL · BETA' : 'BETA'), 'render-choice-3d-badge', 'Low-Poly-3D-Diorama für Spielwelt, Weltkarte &amp; V.A.T.S.' + wglNote)}${mkChoice('btn-render-choice-fps', 'fps', 'border-yellow-400 bg-yellow-950/50 text-yellow-200', 'border-yellow-700/80 text-yellow-300', '🎯 EGO-SHOOTER 3D (FPS)', 'border-yellow-500/80 text-yellow-300', currentMode === 'fps' ? 'AKTUELL · NEU' : 'NEU · HYBRID', '', 'Ego-Ansicht (Querformat) mit Waffe, Fadenkreuz &amp; Echtzeit-Schuss' + wglNote)}</div><label class="flex items-center gap-2 text-[11px] font-mono text-cyan-300/90 border border-cyan-900/70 bg-cyan-950/20 px-2.5 py-1.5 cursor-pointer select-none"><input id="chk-preload-3d-start" type="checkbox" class="accent-cyan-400" ${preloadMode === 'always' ? 'checked' : ''}><span>⚡ 3D-Engine &amp; Texturen beim Laden im Browser-Cache vorhalten</span></label><div class="text-[11px] font-mono text-yellow-300/90 border border-yellow-700/50 bg-yellow-950/25 px-2.5 py-1.5 leading-snug">Hinweis: Späterer Wechsel in den Einstellungen möglich (Speichern &amp; Neustart).</div><button type="button" id="btn-render-choice-cancel" class="action-button w-full border-red-700/80 text-red-400 text-xs py-2">ABBRECHEN (ESC)</button></section>`;

            const btn2d = overlay.querySelector('#btn-render-choice-2d');
            const btn3d = overlay.querySelector('#btn-render-choice-3d');
            const btnFps = overlay.querySelector('#btn-render-choice-fps');
            const btnCancel = overlay.querySelector('#btn-render-choice-cancel');
            const chkPreload3d = overlay.querySelector('#chk-preload-3d-start');
            const badge3d = overlay.querySelector('#render-choice-3d-badge');
            const buttons = [btn2d, btn3d, btnFps, btnCancel].filter(Boolean);

            if (badge3d && window.World3D && typeof window.World3D.getCacheStatus === 'function') {
                window.World3D.getCacheStatus().then((st) => {
                    if (st && (st.cached || st.warmed) && badge3d.isConnected) {
                        badge3d.textContent = st.warmed ? '⚡ CACHE & WARM' : '💾 IM CACHE';
                    }
                }).catch(() => {});
            }
            if (chkPreload3d && window.World3D && typeof window.World3D.setPreloadMode === 'function') {
                chkPreload3d.onchange = () => {
                    window.World3D.setPreloadMode(chkPreload3d.checked ? 'always' : 'wifi');
                    if (chkPreload3d.checked && typeof window.World3D.cacheBundle === 'function') {
                        window.World3D.cacheBundle().catch(() => {});
                    }
                };
            }

            let done = false;
            const finish = (choice) => {
                if (done) return;
                done = true;
                this._closeRenderModePrompt = null;
                document.removeEventListener('keydown', onKey, true);
                if (overlay.parentElement) overlay.remove();
                if (prevFocus && prevFocus.isConnected && typeof prevFocus.focus === 'function') {
                    prevFocus.focus();
                }
                resolve(choice);
            };
            this._closeRenderModePrompt = finish;

            const onKey = (event) => {
                if (event.key === 'Escape') {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                    finish(null);
                } else if (event.key === 'Tab' && buttons.length) {
                    event.preventDefault();
                    event.stopImmediatePropagation();
                    const pos = buttons.indexOf(document.activeElement);
                    buttons[(pos + (event.shiftKey ? buttons.length - 1 : 1) + buttons.length) % buttons.length].focus();
                }
            };

            if (btn2d) btn2d.onclick = () => { if (window.PipAudio) window.PipAudio.play('click'); finish('2d'); };
            if (btn3d) btn3d.onclick = () => { if (window.PipAudio) window.PipAudio.play('click'); finish('3d'); };
            if (btnFps) btnFps.onclick = () => { if (window.PipAudio) window.PipAudio.play('click'); finish('fps'); };
            if (btnCancel) btnCancel.onclick = () => { if (window.PipAudio) window.PipAudio.play('click'); finish(null); };
            overlay.addEventListener('click', (event) => { if (event.target === overlay) finish(null); });
            document.addEventListener('keydown', onKey, true);
            host.appendChild(overlay);
            if (currentMode === 'fps' && btnFps) btnFps.focus();
            else if (currentMode === '3d' && btn3d) btn3d.focus();
            else if (btn2d) btn2d.focus();
        });
    },

    startGame: async function(saveData, slotIndex, newName=null, options=null) {
        // Ein asynchron begonnener Start darf keinen geschützten Gastzustand
        // ersetzen – auch nicht, wenn die Sperre während der Animation kurz
        // gesetzt und anschließend wieder aufgehoben wurde.
        const guard=window.CoopSaveGuard, guardGeneration=guard && guard.generation();
        if ((guard && guard.isLocked()) || (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked())) {
            if (this.els.loginStatus) this.els.loginStatus.textContent='GAST-WIEDERHERSTELLUNG ERFORDERLICH – SPIELSTART GESPERRT';
            if (this.charSelectMode && typeof this.syncCharCoopRecoveryBanner === 'function') {
                this.syncCharCoopRecoveryBanner(this.currentSaves);
            }
            if (typeof this.log==='function') this.log('GAST-WIEDERHERSTELLUNG ERFORDERLICH', 'text-red-500'); return false;
        }
        if (this.charSelectMode && !(options && options.skipRenderModePrompt) && typeof this.promptRenderModeOnStart === 'function') {
            const chosenMode = await this.promptRenderModeOnStart();
            if (!chosenMode) return false;
            const wants3d = chosenMode === '3d' || chosenMode === 'fps';
            if (wants3d && window.World3D && typeof window.World3D.supportsWebGL === 'function' && !window.World3D.supportsWebGL()) {
                if (window.PipSettings) window.PipSettings.set('renderMode', '2d');
                if (typeof window.World3D.syncButtons === 'function') window.World3D.syncButtons();
                if (typeof this.log === 'function') this.log('ℹ️ 3D-Ansicht benötigt WebGL — bleibe bei klassischem 2D.', 'text-yellow-400');
            } else {
                if (window.PipSettings) {
                    window.PipSettings.set('renderMode', wants3d ? '3d' : '2d');
                    if (chosenMode === 'fps') window.PipSettings.set('camera3dPreset', 'fps');
                    else if (chosenMode === '3d' && window.PipSettings.get('camera3dPreset') === 'fps') window.PipSettings.set('camera3dPreset', 'iso');
                }
                if (window.World3D && typeof window.World3D.syncButtons === 'function') window.World3D.syncButtons();
            }
            if ((guard && (guard.isLocked() || guard.generation()!==guardGeneration)) ||
                (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked())) {
                if (typeof this.log==='function') this.log('SPIELSTART WEGEN GAST-SPEICHERSCHUTZ ABGEBROCHEN', 'text-red-500');
                return false;
            }
        }
        this.charSelectMode = false;
        this.els.charSelectScreen.style.display = 'none';
        if (window.World3D && typeof window.World3D.unmountScene === 'function') {
            window.World3D.unmountScene();
        }
        let preloadPromise = null;
        const preloadMode = (window.World3D && typeof window.World3D.getPreloadMode === 'function')
            ? window.World3D.getPreloadMode()
            : 'wifi';
        const is3dEnabled = Boolean(window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled());
        if (window.World3D && typeof window.World3D.preload === 'function' && (is3dEnabled || preloadMode === 'always')) {
            preloadPromise = window.World3D.preload({ force: preloadMode === 'always', warmup: true });
        }

        await this.showLoadingSequence();
        if (preloadPromise && typeof window !== 'undefined' && !window.World3DEngine) {
            await Promise.race([
                preloadPromise,
                new Promise((resolve) => setTimeout(resolve, is3dEnabled ? 1800 : 1200))
            ]);
        }
        if ((guard && (guard.isLocked() || guard.generation()!==guardGeneration)) ||
            (window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked())) {
            if (typeof this.log==='function') this.log('SPIELSTART WEGEN GAST-SPEICHERSCHUTZ ABGEBROCHEN', 'text-red-500');
            return false;
        }

        if (this.els.gameScreen) {
            this.els.gameScreen.style.display = 'flex';
            this.els.gameScreen.classList.remove('hidden');
            this.els.gameScreen.classList.remove('opacity-0');
        }

        // Fenster, die auf dem Login-Schirm nach #pipboy-case gehaengt
        // wurden (dort gibt es keinen Header), gehoeren im Spiel zurueck
        // unter den Header in #main-content. Sonst bliebe ein offenes
        // Fenster mit z-index 1000 ueber #game-header stehen.
        const mainContent = document.getElementById('main-content');
        if (mainContent) {
            for (const id of ['manual-overlay', 'patch-notes-overlay']) {
                const fenster = document.getElementById(id);
                if (fenster && fenster.parentElement !== mainContent) {
                    mainContent.appendChild(fenster);
                }
            }
        }
        const mainPanel = document.getElementById('main-panel');
        const toastCont = document.getElementById('game-toast-container');
        if (mainPanel && toastCont && toastCont.parentElement !== mainPanel) {
            mainPanel.appendChild(toastCont);
        }
        
        const isNewGame = !saveData;
        Game.init(saveData, null, slotIndex, newName, options);
        // Bestehende Online-Charaktere anmelden; neue Charaktere werden nach
        // ihrer ersten bestätigten Cloud-Speicherung erneut berücksichtigt.
        if (!isNewGame && window.Social && typeof window.Social.automatischRegistrieren === 'function') {
            window.Social.automatischRegistrieren().catch(() => {});
        }
        
        if(this.isMobile() && isNewGame) this.showMobileControlsHint();
        if(typeof Network !== 'undefined') Network.startPresence();
        if (typeof this.startSocialNotice === 'function') this.startSocialNotice();
    },

    // Bei einer geschützten Gastwelt darf weder manueller Logout noch ein
    // erzwungener Sitzungsverlust den einzigen Laufzeitstand verwerfen.
    // Das ist Quarantäne, keine automatische Recovery oder Logout-Freigabe.
    quarantineGuestLogout: function() {
        if (!(window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) &&
            !(window.CoopReloadBarrier && window.CoopReloadBarrier.isBlocked())) return false;
        const guard=window.CoopInputGuard;
        if (guard && !guard.isLocked() && typeof guard.lockEmergency==='function') {
            try { guard.lockEmergency(); } catch (error) { console.error('Gast-Eingabesicherung fehlgeschlagen:', error); }
        }
        if (typeof this.log==='function') this.log('GAST-SITZUNG UNTERBROCHEN – FORTSCHRITT NICHT FREIGEGEBEN', 'text-red-500');
        return true;
    },

    logout: async function(msg, skipSave = false) {
        if (this.quarantineGuestLogout()) return false;
        if (typeof this.cancelSectorAutoWalk === 'function') this.cancelSectorAutoWalk();
        if (typeof this.stopJoystick === 'function') this.stopJoystick();
        const guard=window.CoopSaveGuard, guardGeneration=guard && guard.generation();
        if (window.CoopSession && typeof window.CoopSession.isActive === 'function' && window.CoopSession.isActive() && !skipSave) {
            await Promise.race([window.CoopSession.leave().catch(() => {}), new Promise(resolve => setTimeout(resolve, 1500))]);
        }
        if (typeof this.stopFriendsRefresh === 'function') this.stopFriendsRefresh();
        if (typeof this.stopSocialNotice === 'function') this.stopSocialNotice();
        // Freigabe ist best effort: offline blockiert Logout nicht. Nach Ablauf
        // der Test-Einladung verfällt die Reservierung auch serverseitig.
        if (typeof Social !== 'undefined' && Social._teamReservation && !skipSave) {
            await Promise.race([Social.truppBeimLogoutFreigeben().catch(() => {}), new Promise(resolve => setTimeout(resolve, 1000))]);
        }
        // Während der asynchronen Truppfreigabe kann ein Gastübergang
        // begonnen haben. Dann darf der Zustand ebenfalls nicht gelöscht werden.
        if (this.quarantineGuestLogout()) return false;
        if (guard && guard.generation()!==guardGeneration) {
            if (typeof this.log==='function') this.log('ABMELDUNG WEGEN GASTÜBERGANG ABGEBROCHEN', 'text-red-500');
            return false;
        }
        if (typeof this._closeRenderModePrompt === 'function') this._closeRenderModePrompt(null);
        if (typeof this._cancelVaultCinematic === 'function') this._cancelVaultCinematic();
        if (typeof this._cancelCityCinematic === 'function') this._cancelCityCinematic();
        this.loginBusy = false;
        this.selectedSlot = -1; 
        this.charSelectMode = false; 
        
        if(Game.state) { if (!skipSave && !Game.state.isGameOver) Game.saveGame(true); Game.state = null; }
        if(typeof Network !== 'undefined') { await Network.disconnect(); }
        
        if (this.els.gameScreen) {
            this.els.gameScreen.classList.add('hidden', 'opacity-0');
            this.els.gameScreen.style.display = 'none';
        }
        const goEl = (this.els && this.els.gameOver) || document.getElementById('game-over-screen');
        if (goEl) {
            goEl.classList.add('hidden');
            goEl.style.display = 'none';
            const goStage = goEl.querySelector('#gameover-3d-stage');
            if (goStage) {
                goStage.classList.add('hidden');
                goStage.innerHTML = '';
            }
        }
        if(this.els.charSelectScreen) this.els.charSelectScreen.style.display = 'none'; 
        if(this.els.newCharOverlay) this.els.newCharOverlay.classList.add('hidden');
        if(typeof window !== 'undefined' && window.World3D && typeof window.World3D.unmountScene === 'function') window.World3D.unmountScene();
        if(this.els.deleteOverlay) this.els.deleteOverlay.style.display = 'none';
        if(this.els.spawnScreen) this.els.spawnScreen.style.display = 'none';

        if (this.els.loginScreen) {
            this.els.loginScreen.style.display = 'flex';
            this.els.loginScreen.classList.remove('hidden');
        }
        if (this.els.loginStatus) {
            this.els.loginStatus.textContent = msg || "AUSGELOGGT";
            this.els.loginStatus.className = "mt-4 text-yellow-400";
        }
        if (this.els.inputPass) this.els.inputPass.value = "";
        
        this.schliesseMenueUndUnterfenster();
        if (typeof Tutorial !== 'undefined' && Tutorial.ausblenden) Tutorial.ausblenden();
        const tutFeld = document.getElementById('tutorial-feld');
        if (tutFeld) tutFeld.hidden = true;
        const tutZeiger = document.getElementById('tutorial-zeiger');
        if (tutZeiger) tutZeiger.remove();
    },

    // Startet das Spiel ohne Firebase.
    //
    // Es gibt genau einen Spielstand im localStorage (`pipboy_save`), und
    // Game.init/saveGame kommen ohne Netz aus. Der Offline-Weg ist damit
    // schon vorhanden - er war nur nicht erreichbar, wenn die drei
    // Firebase-Skripte vom CDN nicht kamen. Dann blieb der Login stehen,
    // weil Network.init() `active` auf false setzt und jeder
    // Anmeldeversuch mit "Verbindung unterbrochen" endet.
    startOffline: async function() {
        this.isSystemReady = true;

        let save = null;
        try {
            const roh = localStorage.getItem('pipboy_save');
            if(roh) save = JSON.parse(roh);
        } catch(e) { save = null; }

        this.selectedSlot = 0;
        this.loginBusy = false;

        // Fehler hier duerfen nicht still verschwinden: ein Start, der nichts
        // tut, sieht fuer den Spieler aus wie der Absturz, den dieser Weg
        // gerade verhindern soll.
        try {
            await this.startGame(save, 0, save ? null : 'SURVIVOR');
        } catch(e) {
            console.error("Offline-Start fehlgeschlagen:", e);
            this.isSystemReady = true;
            if (this.els.gameScreen) {
                this.els.gameScreen.classList.add('hidden', 'opacity-0');
                this.els.gameScreen.style.display = 'none';
            }
            if(this.els.loginScreen) this.els.loginScreen.style.display = 'flex';
            showCrashReport("OFFLINE_START_FAILED", {
                msg: (e && e.message) || String(e),
                stack: (e && e.stack) || 'N/A'
            });
        }
    },

    attemptLogin: async function() {
        if(!this.isSystemReady) {
            this.els.loginStatus.textContent = "SYSTEM INITIALIZING... PLEASE WAIT";
            this.els.loginStatus.className = "mt-4 text-blue-400 animate-pulse";
            return;
        }
        if(this.loginBusy) return;
        this.loginBusy = true;
        const email = this.els.inputEmail.value.trim();
        const pass = this.els.inputPass.value.trim();
        
        this.els.loginStatus.textContent = "VERBINDE MIT VAULT-TEC...";
        this.els.loginStatus.className = "mt-4 text-yellow-400 animate-pulse";
        try {
            if(typeof Network === 'undefined') throw new Error("Netzwerkfehler");
            Network.init();
            let saves = null;
            if (this.isRegistering) {
                if (email.length < 5 || pass.length < 6) throw new Error("Daten unvollständig (PW min 6)");
                
                // [FIX] Auto-Generierter Name aus Email
                const generatedName = email.split('@')[0].toUpperCase();
                
                saves = await Network.register(email, pass, generatedName);
            } else {
                if (email.length < 5 || pass.length < 1) throw new Error("Bitte E-Mail und Passwort eingeben");
                saves = await Network.login(email, pass);
            }
            // Auch nicht ausgewählte, bereits gespeicherte Charaktere des
            // Accounts für die Suche erfassen. Fehler blockieren Login nicht.
            if (window.Social && typeof window.Social.registriereGespeicherteCharaktere === 'function') {
                window.Social.registriereGespeicherteCharaktere(saves || {}).then(errors => {
                    if (errors.length) console.warn('Nicht alle Charaktere konnten für die Freundesuche registriert werden.', errors);
                }).catch(e => console.warn('Namensregistrierung:', e));
            }
            this.selectedSlot = -1; 
            if(this.renderCharacterSelection) this.renderCharacterSelection(saves || {});
        } catch(e) {
            let msg = e.message;
            if(msg && (msg.includes("INVALID_LOGIN_CREDENTIALS") || msg.includes("INVALID_EMAIL"))) msg = "E-Mail oder Passwort falsch!";
            else if (e.code === "auth/email-already-in-use") msg = "E-Mail wird bereits verwendet!";
            else if (e.code === "auth/invalid-email") msg = "Ungültige E-Mail-Adresse!";
            else if (e.code === "auth/wrong-password") msg = "Falsches Passwort!";
            else if (e.code === "auth/user-not-found") msg = "Benutzer nicht gefunden!";
            this.els.loginStatus.textContent = "FEHLER: " + msg;
            this.els.loginStatus.className = "mt-4 text-red-500 font-bold blink-red";
        } finally {
            this.loginBusy = false;
        }
    },

    handleSaveClick: function() {
        if (typeof this.isCombatActive === 'function' && this.isCombatActive()) {
            if (typeof this.notifyCombatLocked === 'function') this.notifyCombatLocked();
            return;
        }
        if (typeof this.isMenuLocked === 'function' && this.isMenuLocked()) {
            if (typeof this.notifyMenuLocked === 'function') this.notifyMenuLocked();
            return;
        }
        if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) {
            const pending=Game.saveGame(true);
            if (pending && typeof pending.then==='function') {
                pending.then(ok=>{ if (typeof this.log==='function') this.log(ok ? 'GAST-SPEICHERUNG BESTÄTIGT' : 'GAST-SPEICHERUNG NICHT BESTÄTIGT', ok ? 'text-green-400' : 'text-red-500'); });
            } else if (typeof this.log==='function') this.log('SPEICHERSCHUTZ AKTIV', 'text-yellow-400');
            return;
        }
        Game.saveGame(true);
        const btn = this.els.btnMenuSave;
        if (btn) {
            const originalText = btn.textContent;
            const originalClass = btn.className;
            btn.textContent = "SAVED!";
            btn.className = "header-btn bg-[#39ff14] text-black border-[#39ff14] w-full text-left";
            setTimeout(() => { btn.textContent = originalText; btn.className = originalClass; }, 1000);
        }
    },

    selectSpawn: function(mode) {
        this.els.spawnScreen.style.display = 'none';
        if(mode === 'random') { this.startGame(null, this.selectedSlot, null); }
    },
    
    selectSlot: function(index) {
        if (typeof index !== 'number' || index < 0 || index > 4) {
            this.selectedSlot = -1;
            if (this.els?.charSlotsList && this.els.charSlotsList.children) {
                const slots = this.els.charSlotsList.children;
                for (let i = 0; i < slots.length; i++) {
                    slots[i].classList.remove('active-slot', 'is-expanded');
                    slots[i].setAttribute('aria-expanded', 'false');
                    const toggleBtn = slots[i].querySelector && slots[i].querySelector('.char-slot-toggle');
                    if (toggleBtn) toggleBtn.textContent = '▸';
                }
            }
            if (this.els?.btnCharDeleteAction) {
                this.els.btnCharDeleteAction.disabled = true;
                this.els.btnCharDeleteAction.classList.add('opacity-50', 'cursor-not-allowed');
            }
            if (typeof this.syncCharSelect3dPreview === 'function') this.syncCharSelect3dPreview(-1);
            return;
        }
        if (this.selectedSlot === index) { this.triggerCharSlot(); return; }
        this.selectedSlot = index;
        if (this.els?.charSlotsList && this.els.charSlotsList.children) {
            const slots = this.els.charSlotsList.children;
            for (let i = 0; i < slots.length; i++) {
                const isTarget = i === index;
                slots[i].classList.toggle('active-slot', isTarget);
                slots[i].classList.toggle('is-expanded', isTarget);
                slots[i].setAttribute('aria-expanded', isTarget ? 'true' : 'false');
                const toggleBtn = slots[i].querySelector && slots[i].querySelector('.char-slot-toggle');
                if (toggleBtn) toggleBtn.textContent = isTarget ? '▾' : '▸';
            }
            if (slots[index] && typeof slots[index].scrollIntoView === 'function') {
                slots[index].scrollIntoView({ block: 'nearest' });
            }
        }
        const save = this.currentSaves ? this.currentSaves[index] : null;
        if (this.els?.btnCharDeleteAction) {
            if (save) {
                this.els.btnCharDeleteAction.disabled = false;
                this.els.btnCharDeleteAction.classList.remove('opacity-50', 'cursor-not-allowed');
            } else {
                this.els.btnCharDeleteAction.disabled = true;
                this.els.btnCharDeleteAction.classList.add('opacity-50', 'cursor-not-allowed');
            }
        }
        if (typeof this.syncCharSelect3dPreview === 'function') this.syncCharSelect3dPreview(index);
    },

    syncCharSelect3dPreview: function(slotIndex) {
        if (typeof document === 'undefined' || typeof window === 'undefined') return false;
        const stageEl = document.getElementById('char-select-3d-stage');
        if (!stageEl) return false;
        const screen = document.getElementById('char-select-screen');
        const save = (typeof slotIndex === 'number' && slotIndex >= 0 && this.currentSaves) ? this.currentSaves[slotIndex] : null;
        if (!screen || screen.style.display === 'none' || !save || !window.World3D || typeof window.World3D.ensureReadyForScene !== 'function' || !window.World3D.isEnabled()) {
            stageEl.classList.add('hidden');
            if (window.World3D && typeof window.World3D.unmountScene === 'function' && stageEl.contains(document.getElementById('scene-3d-canvas'))) {
                window.World3D.unmountScene();
            }
            return false;
        }
        stageEl.classList.remove('hidden');
        window.World3D.ensureReadyForScene(stageEl, 'char', {
            subView: 'select',
            previewState: { equip: save.equip || {}, perkLevels: save.perkLevels || {} }
        });
        return true;
    },

    toggleCharSlot: function(index, event) {
        if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
        if (this.selectedSlot === index) {
            this.selectSlot(-1);
        } else {
            this.selectSlot(index);
        }
    },

    navigateCharSlot: function(delta) {
        let newIndex = this.selectedSlot === -1
            ? (delta < 0 ? 4 : 0)
            : (this.selectedSlot + delta);
        if (newIndex < 0) newIndex = 4;
        if (newIndex > 4) newIndex = 0;
        this.selectSlot(newIndex);
    },

    triggerCharSlot: function() {
        if (this.selectedSlot === -1) return;
        const save = this.currentSaves[this.selectedSlot];
        if (save) {
            if ((save.hp !== undefined && save.hp <= 0) || save.isGameOver === true) return;
            this.startGame(save, this.selectedSlot);
        } else {
            this.els.newCharOverlay.classList.remove('hidden');
            this.els.inputNewCharName.value = "";
            if (this.els.chkHardcoreMode) this.els.chkHardcoreMode.checked = false;
            if (this.els.selSeasonMod) {
                this.els.selSeasonMod.value = '';
                if (typeof this.updateNewCharSeasonHint === 'function') this.updateNewCharSeasonHint();
            }
            if (typeof this.resetNewCharSpecial === 'function') this.resetNewCharSpecial('balanced');
            if (typeof this.syncNewChar3dPreview === 'function') this.syncNewChar3dPreview();
            this.els.inputNewCharName.focus();
        }
    },

    updateNewCharSeasonHint: function() {
        const tag = document.getElementById('new-char-season-tag');
        const hint = document.getElementById('new-char-season-hint');
        const sel = this.els && this.els.selSeasonMod;
        const sm = (typeof window !== 'undefined') ? window.SeasonModifiers : null;
        if (tag && sm) tag.textContent = `SAISON ${sm.getCurrentSeasonKey()}`;
        if (!hint || !sel) return;
        const mod = sm ? sm.getModifier(sel.value) : null;
        hint.textContent = mod
            ? `${mod.icon} ${mod.label}: ${mod.shortDesc} · Trophäe: ${mod.trophyLabel}`
            : 'Freiwillige Zusatzregeln schalten eine Saison-Trophäe in der Ruhmeshalle frei (ab Lvl 5 oder 1 Boss).';
    },

    triggerDeleteSlot: function() {
        if(this.selectedSlot === -1) return;
        const save = this.currentSaves[this.selectedSlot];
        if(!save) return;
        this.deleteMode = true;
        this.els.deleteOverlay.style.display = 'flex';
        this.els.deleteTargetName.textContent = save.playerName || "UNBEKANNT";
        this.els.deleteInput.value = "";
        this.els.btnDeleteConfirm.disabled = true;
        this.els.btnDeleteConfirm.classList.add('border-red-500', 'text-red-500');
        this.els.btnDeleteConfirm.classList.remove('border-green-500', 'text-green-500', 'animate-pulse');
        this.els.deleteInput.focus();
    },

    closeDeleteOverlay: function() {
        this.deleteMode = false;
        this.els.deleteOverlay.style.display = 'none';
        this.els.charSelectScreen.focus();
    }
};

window.UI = UI;
console.log("UI Core Loaded.");
