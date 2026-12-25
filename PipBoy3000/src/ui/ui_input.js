// [2026-01-17 22:00:00] ui_input.js - Fix: Removed Access to Deleted Name Input

Object.assign(UI, {
    
    touchState: {
        active: false, id: null, startX: 0, startY: 0, currentX: 0, currentY: 0, moveDir: { x: 0, y: 0 }, timer: null, stepsTaken: 0
    },

    _newCharSpecialDraft: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },

    resetNewCharSpecial: function(preset = 'balanced') {
        const presets = {
            balanced: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
            sniper:   { STR: 3, PER: 8, END: 4, CHA: 3, INT: 5, AGI: 7, LUC: 5 },
            brawler:  { STR: 8, PER: 4, END: 7, CHA: 3, INT: 4, AGI: 5, LUC: 4 },
            crafter:  { STR: 4, PER: 5, END: 4, CHA: 5, INT: 8, AGI: 4, LUC: 5 },
            trader:   { STR: 4, PER: 4, END: 4, CHA: 8, INT: 5, AGI: 4, LUC: 6 }
        };
        const chosen = presets[preset] || presets.balanced;
        this._newCharSpecialDraft = { ...chosen };
        this._newCharSpecialPreset = preset;
        this.renderNewCharSpecial();
        if (typeof this.syncNewChar3dPreview === 'function') this.syncNewChar3dPreview();
    },

    syncNewChar3dPreview: function() {
        if (typeof document === 'undefined' || typeof window === 'undefined') return false;
        const overlay = document.getElementById('new-char-overlay');
        const stageEl = document.getElementById('new-char-3d-stage');
        if (!stageEl || !overlay || overlay.classList.contains('hidden')) return false;
        if (!window.World3D || typeof window.World3D.ensureReadyForScene !== 'function' || !window.World3D.isEnabled()) {
            stageEl.classList.add('hidden');
            return false;
        }
        const preset = String(this._newCharSpecialPreset || 'balanced');
        const loadouts = {
            sniper:  { body: { id: 'leather_armor' }, head: { id: 'wasteland_hat' }, weapon: { id: 'hunting_rifle', ammoType: 'ammo_308' } },
            brawler: { body: { id: 'combat_armor' }, head: { id: 'combat_helmet' }, weapon: { id: 'power_fist' } },
            crafter: { body: { id: 'vault_suit' }, head: { id: 'gas_mask' }, weapon: { id: 'laser_pistol', ammoType: 'ammo_ec' } },
            trader:  { body: { id: 'leather_armor' }, head: { id: 'wasteland_hat' }, weapon: { id: '10mm_pistol', ammoType: 'ammo_10mm' } },
            balanced:{ body: { id: 'vault_suit' }, head: null, weapon: { id: '10mm_pistol', ammoType: 'ammo_10mm' } }
        };
        const equip = loadouts[preset] || loadouts.balanced;
        window.World3D.ensureReadyForScene(stageEl, 'char', {
            subView: 'create',
            preset,
            previewState: { equip }
        });
        return true;
    },

    adjustNewCharSpecial: function(key, delta) {
        const draft = this._newCharSpecialDraft || (this._newCharSpecialDraft = { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 });
        const cur = Number(draft[key] || 5);
        const totalUsed = Object.values(draft).reduce((s, v) => s + Number(v || 0), 0);
        const rem = 35 - totalUsed;
        if (delta > 0 && (cur >= 10 || rem <= 0)) return;
        if (delta < 0 && cur <= 1) return;
        draft[key] = cur + delta;
        this._newCharSpecialPreset = 'custom';
        this.renderNewCharSpecial();
    },

    renderNewCharSpecial: function() {
        const rowsEl = document.getElementById('new-char-special-rows');
        const poolEl = document.getElementById('new-char-special-pool');
        if (!rowsEl || !poolEl) return;
        const draft = this._newCharSpecialDraft || { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 };
        const totalUsed = Object.values(draft).reduce((s, v) => s + Number(v || 0), 0);
        const rem = 35 - totalUsed;
        poolEl.textContent = `REST: ${rem} PKT`;
        poolEl.className = `text-xs font-mono font-bold ${rem > 0 ? 'text-yellow-400 animate-pulse' : 'text-green-400'}`;

        document.querySelectorAll('[data-special-preset]').forEach(btn => {
            const on = btn.dataset.specialPreset === this._newCharSpecialPreset;
            btn.classList.toggle('bg-[#39ff14]', on);
            btn.classList.toggle('text-black', on);
            btn.classList.toggle('font-bold', on);
            btn.classList.toggle('text-green-300', !on);
        });

        const shortInfo = {
            STR: 'Nahkampf + Slots',
            PER: 'V.A.T.S.-Treffer',
            END: 'Max-HP + RAD-Schutz',
            CHA: 'Preise + Begleiter',
            INT: '+XP + Kochen + Hack',
            AGI: 'Ausweichen + Flucht',
            LUC: 'Krit + Würfelspiel'
        };
        rowsEl.innerHTML = Object.keys(shortInfo).map(k => {
            const val = Number(draft[k] || 5);
            return `<div class="flex items-center justify-between gap-2 border-b border-green-900/40 py-0.5">
                <div class="flex items-baseline gap-1.5 min-w-0">
                    <span class="text-[#39ff14] font-bold w-8">${k}</span>
                    <span class="text-[10px] text-green-500 truncate">${shortInfo[k]}</span>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                    <button type="button" data-special-step="${k}:-1" class="w-6 h-5 border border-green-700 text-green-300 hover:bg-green-900/60 font-bold leading-none" ${val <= 1 ? 'disabled' : ''}>-</button>
                    <span class="w-5 text-center text-yellow-300 font-bold">${val}</span>
                    <button type="button" data-special-step="${k}:1" class="w-6 h-5 border border-green-700 text-green-300 hover:bg-green-900/60 font-bold leading-none" ${val >= 10 || rem <= 0 ? 'disabled' : ''}>+</button>
                </div>
            </div>`;
        }).join('');
        rowsEl.querySelectorAll('[data-special-step]').forEach(btn => {
            btn.onclick = () => {
                const [k, d] = btn.dataset.specialStep.split(':');
                this.adjustNewCharSpecial(k, Number(d));
            };
        });
    },

    initInput: function() {
        // --- AUTHENTIFIZIERUNG ---
        if(this.els.btnLogin) this.els.btnLogin.onclick = () => this.attemptLogin();
        
        if(this.els.btnToggleRegister) {
            this.els.btnToggleRegister.onclick = () => {
                this.isRegistering = !this.isRegistering;
                const isReg = this.isRegistering;
                this.els.loginTitle.textContent = isReg ? "NEUEN ACCOUNT ERSTELLEN" : "AUTHENTICATION REQUIRED";
                
                // [FIX] Diese Zeile verursachte den Crash, da das Feld in index.html gelöscht wurde:
                // this.els.inputName.style.display = isReg ? 'block' : 'none'; 
                
                this.els.btnLogin.textContent = isReg ? "REGISTRIEREN" : "LOGIN";
                this.els.btnToggleRegister.textContent = isReg ? "Zurück zum Login" : "Noch kein Account? Hier registrieren";
            };
        }

        // Event Listener für Enter-Taste (Login)
        // inputName ist hier null, aber die if(el) Prüfung fängt das sicher ab.
        [this.els.inputEmail, this.els.inputPass, this.els.inputName].forEach(el => {
            if(el) {
                el.addEventListener("keydown", (e) => {
                    if (e.key === "Enter") {
                        e.stopPropagation(); 
                        e.preventDefault();
                        this.attemptLogin();
                    }
                });
            }
        });
        
        // --- CHARAKTER ERSTELLUNG ---
        document.querySelectorAll('[data-special-preset]').forEach(btn => {
            btn.addEventListener('click', () => this.resetNewCharSpecial(btn.dataset.specialPreset));
        });
        if (document.getElementById('new-char-special-rows')) {
            this.resetNewCharSpecial('balanced');
        }

        if(this.els.inputNewCharName) {
            this.els.inputNewCharName.addEventListener("keydown", (e) => {
                e.stopPropagation(); 
                if (e.key === "Enter") {
                    e.preventDefault();
                    if(this.els.btnCreateCharConfirm) {
                        this.els.btnCreateCharConfirm.click();
                    }
                }
            });
        }

        // --- DER ERSTELLEN-BUTTON (LOGIK MIT NETZWERK-PRÜFUNG) ---
        if(this.els.btnCreateCharConfirm) {
            this.els.btnCreateCharConfirm.onclick = async () => {
                const name = this.els.inputNewCharName.value.trim().toUpperCase();
                
                // 1. Validierung
                if(name.length < 3) { 
                    UI.showInfoDialog("NAMEN SPERRE", "Der Name ist zu kurz.<br>Mindestens 3 Zeichen erforderlich.");
                    return; 
                }

                const btn = this.els.btnCreateCharConfirm;
                const originalText = btn.textContent;

                // 2. Button sperren & Feedback
                btn.textContent = "PRÜFE...";
                btn.disabled = true;
                btn.classList.add('opacity-50', 'cursor-not-allowed');

                try {
                    // 3. Verfügbarkeit prüfen
                    let isFree = true;
                    if(typeof Network !== 'undefined' && Network.checkNameAvailability) {
                        isFree = await Network.checkNameAvailability(name);
                    } else {
                        console.warn("Netzwerk-Modul nicht bereit, überspringe Namensprüfung.");
                    }
                    
                    if(!isFree) {
                        UI.showInfoDialog("IDENTITÄT ABGELEHNT", `
                            Der Name <span class="text-[#39ff14] font-bold">'${name}'</span> ist bereits vergeben.<br><br>
                            <span class="text-xs text-red-400 uppercase tracking-widest">>> Ein lebender Bewohner nutzt diesen Namen bereits.</span>
                        `);
                        // Reset
                        btn.textContent = originalText;
                        btn.disabled = false;
                        btn.classList.remove('opacity-50', 'cursor-not-allowed');
                        return;
                    }

                    // 4. Alles OK -> Spiel starten
                    const draftStats = this._newCharSpecialDraft || { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 };
                    const totalDraft = Object.values(draftStats).reduce((s, v) => s + Number(v || 0), 0);
                    if (totalDraft !== 35) {
                        UI.showInfoDialog("S.P.E.C.I.A.L. UNVOLLSTÄNDIG", `Bitte verteile alle <b>${35 - totalDraft}</b> verbleibenden Startpunkte auf deine Attribute.`);
                        btn.textContent = originalText;
                        btn.disabled = false;
                        btn.classList.remove('opacity-50', 'cursor-not-allowed');
                        return;
                    }
                    const hardcoreMode = Boolean(this.els.chkHardcoreMode && this.els.chkHardcoreMode.checked);
                    const seasonModifier = (this.els.selSeasonMod && this.els.selSeasonMod.value) ? this.els.selSeasonMod.value : null;
                    this.els.newCharOverlay.classList.add('hidden');
                    this.startGame(null, this.selectedSlot, name, { hardcoreMode, seasonModifier, stats: { ...draftStats } });
                    
                    // Cleanup
                    btn.textContent = originalText;
                    btn.disabled = false;
                    btn.classList.remove('opacity-50', 'cursor-not-allowed');

                } catch(e) {
                    console.error("Char Create Error:", e);
                    UI.showInfoDialog("SYSTEM FEHLER", "Konnte Verfügbarkeit nicht prüfen.<br>Netzwerkfehler.");
                    btn.textContent = originalText;
                    btn.disabled = false;
                    btn.classList.remove('opacity-50', 'cursor-not-allowed');
                }
            };
        }

        // --- CHARAKTER AUSWAHL & LÖSCHEN ---
        if (this.els.btnCharDeleteAction) this.els.btnCharDeleteAction.onclick = () => this.triggerDeleteSlot();
        if (this.els.btnCharBack) this.els.btnCharBack.onclick = () => this.logout("ZURÜCK ZUM LOGIN");
        
        if(this.els.btnDeleteCancel) this.els.btnDeleteCancel.onclick = () => this.closeDeleteOverlay();
        
        if(this.els.deleteInput) {
            this.els.deleteInput.addEventListener('input', () => {
                const target = this.els.deleteTargetName.textContent;
                const input = this.els.deleteInput.value.toUpperCase();
                const isValid = (target === input);
                this.els.btnDeleteConfirm.disabled = !isValid;
                
                if(isValid) {
                    this.els.btnDeleteConfirm.classList.replace('border-red-500', 'border-green-500');
                    this.els.btnDeleteConfirm.classList.replace('text-red-500', 'text-green-500');
                    this.els.btnDeleteConfirm.classList.add('animate-pulse');
                } else {
                    this.els.btnDeleteConfirm.classList.replace('border-green-500', 'border-red-500');
                    this.els.btnDeleteConfirm.classList.replace('text-green-500', 'text-red-500');
                    this.els.btnDeleteConfirm.classList.remove('animate-pulse');
                }
            });

            // Enter-Taste zum Löschen
            this.els.deleteInput.addEventListener('keydown', (e) => {
                if (e.key === "Enter" && !this.els.btnDeleteConfirm.disabled) {
                    e.preventDefault();
                    this.els.btnDeleteConfirm.click();
                }
            });
        }
        
        if(this.els.btnDeleteConfirm) {
            this.els.btnDeleteConfirm.onclick = async () => {
                if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked()) return;
                if(this.selectedSlot === -1) return;
                
                this.els.deleteTargetName.textContent = "CHAR WIRD GELÖSCHT...";
                this.els.btnDeleteConfirm.disabled = true;
                
                await Network.deleteSlot(this.selectedSlot);
                this.closeDeleteOverlay();
                this.selectedSlot = -1;
                const snapshot = await Network.db.ref('saves/' + Network.myId).once('value');
                const saves = snapshot.val() || {};
                for (const key of Object.keys(saves)) if (saves[key] && saves[key]._deleted) delete saves[key];
                this.renderCharacterSelection(saves);
            };
        }

        // --- ALLGEMEINE CONTROLS ---
        if(this.els.btnMenuSave) this.els.btnMenuSave.onclick = () => this.handleSaveClick();
        if(this.els.btnLogout) this.els.btnLogout.onclick = () => {
            if (typeof this.isCombatActive === 'function' && this.isCombatActive()) {
                if (typeof this.notifyCombatLocked === 'function') this.notifyCombatLocked();
                return;
            }
            if (typeof this.isMenuLocked === 'function' && this.isMenuLocked()) {
                if (typeof this.notifyMenuLocked === 'function') this.notifyMenuLocked();
                return;
            }
            this.logout('MANUELL AUSGELOGGT');
        };

        if(this.els.btnMenu) {
            this.els.btnMenu.onclick = (e) => {
                e.stopPropagation();
                this.toggleMenu();
            };
        }

        const systemKnopf = document.getElementById('btn-menu-system');
        const zurueckKnopf = document.getElementById('btn-menu-back');
        if(systemKnopf) systemKnopf.onclick = () => { this.menueSeite(true); if(zurueckKnopf) zurueckKnopf.focus(); };
        if(zurueckKnopf) zurueckKnopf.onclick = () => { this.menueSeite(false); if(systemKnopf) systemKnopf.focus(); };

        const btnCharHeader = document.getElementById('header-char-info');
        if(btnCharHeader) {
            btnCharHeader.onclick = () => {
                if (typeof this.isCombatActive === 'function' && this.isCombatActive()) {
                    if (typeof this.notifyCombatLocked === 'function') this.notifyCombatLocked();
                    return;
                }
                if (typeof this.isMenuLocked === 'function' && this.isMenuLocked('char')) {
                    if (typeof this.notifyMenuLocked === 'function') this.notifyMenuLocked();
                    return;
                }
                if (Game.state.statPoints > 0) this.charTab = 'stats';
                else if (Game.state.perkPoints > 0) this.charTab = 'perks';
                else this.charTab = 'status'; 
                this.switchView('char');
            };
        }

        // --- NAVIGATION & VIEWS ---
        const navMap = {
            'btn-inv': 'inventory', 'btn-char': 'char', 'btn-map': 'map',
            // Das Template heißt views/quests.html; 'journal' hatte keines und
            // lief beim Klick auf AUFGABEN in einen 404 (docs/ANALYSE.md, B8).
            'btn-quests': 'quests', 'btn-wiki': 'wiki', 'btn-friends': 'friends'
        };

        for (const [id, view] of Object.entries(navMap)) {
            const el = document.getElementById(id);
            if(el) el.onclick = () => {
                if (typeof this.isCombatLocked === 'function' && this.isCombatLocked(view)) {
                    if (typeof this.notifyCombatLocked === 'function') this.notifyCombatLocked();
                    return;
                }
                if (typeof this.isMenuLocked === 'function' && this.isMenuLocked(view)) {
                    if (typeof this.notifyMenuLocked === 'function') this.notifyMenuLocked();
                    return;
                }
                if(view === 'char') this.charTab = 'status'; 
                // switchView schließt das Menü bereits über schliesseMenueUndUnterfenster.
                this.switchView(view);
            };
        }

        // Burger-Menü auch bei Tippen auf nicht-klickbare Container (z.B. Charakter-Ansicht auf iOS Safari)
        // zuverlässig über pointerdown im Capture-Phase schließen.
        const closeNavOnOutsidePress = (e) => {
            if (!this.els.navMenu || this.els.navMenu.classList.contains('hidden')) return;
            const t = e.target;
            if (!t || !document.contains(t)) return;
            if (this.els.navMenu.contains(t)) return;
            if (this.els.btnMenu && (t === this.els.btnMenu || this.els.btnMenu.contains(t))) return;
            if (t.closest && t.closest('#update-banner, #afk-popup, #tutorial-feld, #tutorial-zeiger, #coop-tutorial-overlay, #vault-anim-layer, #game-toast-container, #crash-overlay, #social-popup, #coop-hud')) return;
            if (typeof this.schliesseMenue === 'function') this.schliesseMenue();
            else this.toggleMenu();
            if (typeof this.refreshFocusables === 'function') this.refreshFocusables();
        };
        document.addEventListener('pointerdown', closeNavOnOutsidePress, true);

        // Klick-Logik für Maps & Container-Exits
        document.addEventListener('click', (e) => {
            // Ein Knopf, dessen onclick den eigenen Bereich neu gezeichnet hat
            // (z.B. Reiterwechsel in Patch-Notizen oder Wiki), haengt beim
            // Aufsteigen des Klicks nicht mehr im Dokument - kein "Klick daneben".
            if (!e.target || !document.contains(e.target)) return;
            // Fenster und Blasen liegen absichtlich ausserhalb der Ansicht.
            // Ohne diese Ausnahme gilt jeder Klick darauf als "daneben" und
            // wirft den Spieler aus dem Inventar zurueck auf die Karte:
            //   #update-banner  - "SPAETER" und "JETZT LADEN" loesten das aus
            //   #afk-popup      - "ICH BIN DA" ebenfalls
            //   #tutorial-feld  - die Sprechblase (kommt mit dem Tutorial)
            if (e.target && e.target.closest &&
                e.target.closest('#update-banner, #afk-popup, #tutorial-feld, #tutorial-zeiger, #coop-tutorial-overlay, #vault-anim-layer, #game-toast-container, #crash-overlay, #social-popup, #coop-hud')) return;
            if(this.els.navMenu && !this.els.navMenu.classList.contains('hidden')) {
                const onMenuBtn = this.els.btnMenu && (e.target === this.els.btnMenu || this.els.btnMenu.contains(e.target));
                if (!this.els.navMenu.contains(e.target) && !onMenuBtn) {
                    if (typeof this.schliesseMenue === 'function') this.schliesseMenue();
                    else this.toggleMenu();
                }
            }
            if (Game.state && !['map', 'combat', 'city', 'hacking', 'lockpicking', 'defusal', 'memory', 'wiring', 'safecracker'].includes(Game.state.view) &&
                !Game.state.view.includes('shop') && !Game.state.view.includes('crafting') &&
                !Game.state.view.includes('clinic') && !Game.state.view.includes('vault')) {
                 const inUnterfenster = e.target && e.target.closest && e.target.closest(
                     '#game-header, #main-nav, .unter-header-fenster, #ui-dialog-overlay, #manual-overlay, #patch-notes-overlay, #nav-eingabe, #bug-report-overlay, #player-list-overlay'
                 );
                 const viewContainer = document.getElementById('view-container');
                 if (!inUnterfenster && viewContainer && !viewContainer.contains(e.target)) this.switchView('map');
            }
        });
        
        if(this.els.log && this.els.log.parentElement) {
            this.els.log.parentElement.addEventListener('click', () => {
                if (Game.state && !Game.state.inDialog &&
                    !(typeof this.isMenuLocked === 'function' && this.isMenuLocked()) &&
                    !['map', 'combat', 'hacking', 'lockpicking', 'defusal', 'memory', 'wiring', 'safecracker'].includes(Game.state.view)) {
                     if (Game.state.view === 'city') { Game.leaveCity(); return; }
                     this.switchView('map');
                }
            });
        }

        if(this.els.playerCount) this.els.playerCount.onclick = () => {
            if (typeof this.isMenuLocked === 'function' && this.isMenuLocked()) {
                if (typeof this.notifyMenuLocked === 'function') this.notifyMenuLocked();
                return;
            }
            this.togglePlayerList();
        };
        if(this.els.btnInv) this.els.btnInv.onclick = () => this.toggleView('inventory');
        if(this.els.btnWiki) this.els.btnWiki.onclick = () => this.toggleView('wiki');
        if(this.els.btnMap) this.els.btnMap.onclick = () => this.toggleView('worldmap');
        if(this.els.btnChar) this.els.btnChar.onclick = () => { this.charTab = 'status'; this.toggleView('char'); };
        if(this.els.btnQuests) this.els.btnQuests.onclick = () => this.toggleView('quests');
        if(this.els.btnSpawnRandom) this.els.btnSpawnRandom.onclick = () => this.selectSpawn(null);

        // --- TOUCH & MOUSE EVENTS ---
        if(this.els.touchArea) {
            this.els.touchArea.addEventListener('touchstart', (e) => this.handleTouchStart(e), {passive: false});
            this.els.touchArea.addEventListener('touchmove', (e) => this.handleTouchMove(e), {passive: false});
            this.els.touchArea.addEventListener('touchend', (e) => this.handleTouchEnd(e));
            this.els.touchArea.addEventListener('touchcancel', (e) => this.handleTouchEnd(e));
        }

        ['mousemove', 'mousedown', 'touchstart', 'wheel'].forEach(evt => {
            window.addEventListener(evt, (e) => {
                this.lastInputTime = Date.now();
                if (this.inputMethod !== 'touch') {
                    this.focusIndex = -1;
                    this.updateFocusVisuals();
                    this.inputMethod = 'touch';
                }
                
                if(Game.state && Game.state.view === 'lockpicking' && evt === 'mousemove') {
                    const center = window.innerWidth / 2;
                    let angle = ((e.clientX - center) / (window.innerWidth/3)) * 90;
                    angle = Math.max(-90, Math.min(90, angle));
                    
                    if(MiniGames?.lockpicking) {
                        MiniGames.lockpicking.currentAngle = angle;
                        UI.renderLockpicking();
                    }
                }
            }, { passive: true });
        });

        window.addEventListener('keydown', (e) => {
            this.lastInputTime = Date.now();
            this.inputMethod = 'key';
            const preventKeys = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " ", "Space", "PageUp", "PageDown", "Home", "End"];
            const zielTag = (e.target && typeof e.target.tagName === 'string') ? e.target.tagName.toLowerCase() : '';
            if (!['input', 'textarea'].includes(zielTag)) {
                if(preventKeys.includes(e.key)) e.preventDefault();
            }
            this.handleKeyDown(e);
        }, { passive: false });
        
        window.addEventListener('keyup', (e) => {
            if (['w', 'W', 'a', 'A', 's', 'S', 'd', 'D', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
                this._keyWalkStreak = 0;
                const normKey = String(e.key || '').toLowerCase();
                if (this._heldMoveKey && this._heldMoveKey === normKey) {
                    this.stopKeyHoldWalk();
                }
            }
             if (Game.state?.view === 'lockpicking') {
                if ([' ', 'ArrowUp', 'w', 'Enter'].includes(e.key)) MiniGames.lockpicking.releaseLock();
            }
        });
        window.addEventListener('blur', () => {
            this.stopKeyHoldWalk();
        });
    },

    handleKeyDown: function(e) {
        if (window.CoopInputGuard && window.CoopInputGuard.isLocked()) return;
        if (document.getElementById('vault-anim-layer') || document.getElementById('city-anim-layer')) return;
        if (this.deleteMode) return;

        // Steht ein Fenster (AFK, Update) oder die Permadeath-Warnung, gehoert
        // die Tastatur dem Fenster. Sonst bewegt Escape oder eine Pfeiltaste
        // das Spiel DAHINTER - und im Update-Fall steht dann "SPAETER" ueber
        // einer Ansicht, die man schon verlassen hat. Escape bleibt fuer das
        // offene Menue zustaendig, damit man sich nicht aussperrt.
        if (!e.__fenster && typeof document !== 'undefined' && document.body &&
            document.body.classList.contains('fenster-offen')) {
            const menueOffen = this.els.navMenu && !this.els.navMenu.classList.contains('hidden');
            if (e.key !== 'Escape' || !menueOffen) return;
        }

        if (this.charSelectMode) {
            if (typeof document !== 'undefined' && document.getElementById('render-mode-prompt-overlay')) return;
            if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') this.navigateCharSlot(-1);
            else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') this.navigateCharSlot(1);
            else if (e.key === 'Enter' || e.key === ' ') this.triggerCharSlot();
            else if (['Delete', 'Backspace'].includes(e.key)) this.triggerDeleteSlot();
            return;
        }

        if (!Game.state || Game.state.isGameOver) {
            if(this.els.gameOver && !this.els.gameOver.classList.contains('hidden') && (e.key === 'Enter' || e.key === ' ')) location.reload();
            return;
        }
        
        if (typeof MiniGames !== 'undefined' && MiniGames.active === 'dice' && !MiniGames.dice.rolling) {
            if (e.key === ' ' || e.key === 'Enter') { MiniGames.dice.roll(); return; }
            if (e.key === 'Escape' && (MiniGames.practiceMode || MiniGames.dice.customResolver) && typeof MiniGames.dice.abort === 'function') {
                MiniGames.dice.abort();
                return;
            }
        }

        if (Game.state.view === 'lockpicking') {
            if (['ArrowLeft', 'a', 'A'].includes(e.key)) MiniGames.lockpicking.rotatePin(-5);
            else if (['ArrowRight', 'd', 'D'].includes(e.key)) MiniGames.lockpicking.rotatePin(5);
            else if ([' ', 'ArrowUp', 'w', 'W', 'Enter'].includes(e.key)) MiniGames.lockpicking.rotateLock();
            else if (e.key === 'Escape') MiniGames.lockpicking.end(null);
            return;
        }
        
        if (Game.state.view === 'hacking') {
             if (e.key === 'Escape') MiniGames.hacking.end(null);
             return;
        }

        if (Game.state.view === 'defusal') {
            if ([' ', 'Enter'].includes(e.key)) MiniGames.defusal.cutWire();
            else if (e.key === 'Escape') MiniGames.defusal.end(null);
            return;
        }

        if (Game.state.view === 'memory') {
            if (/^[1-9]$/.test(e.key)) MiniGames.memory.input(Number(e.key) - 1);
            else if (e.key === 'Escape') MiniGames.memory.end(null);
            return;
        }

        if (Game.state.view === 'wiring') {
            if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') MiniGames.wiring.moveCursor(-1, 0);
            else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') MiniGames.wiring.moveCursor(1, 0);
            else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') MiniGames.wiring.moveCursor(0, -1);
            else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') MiniGames.wiring.moveCursor(0, 1);
            else if (e.key === ' ' || e.key === 'Enter') MiniGames.wiring.rotateSelected();
            else if (e.key === 'Escape') MiniGames.wiring.end(null);
            return;
        }

        if (Game.state.view === 'safecracker') {
            if (/^[0-9]$/.test(e.key)) MiniGames.safecracker.setDigit(MiniGames.safecracker.cursor, Number(e.key));
            else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') MiniGames.safecracker.selectDial(MiniGames.safecracker.cursor - 1);
            else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') MiniGames.safecracker.selectDial(MiniGames.safecracker.cursor + 1);
            else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') MiniGames.safecracker.stepDigit(MiniGames.safecracker.cursor, 1);
            else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') MiniGames.safecracker.stepDigit(MiniGames.safecracker.cursor, -1);
            else if (e.key === ' ' || e.key === 'Enter') MiniGames.safecracker.submit();
            else if (e.key === 'Escape') MiniGames.safecracker.end(null);
            return;
        }

        const navEingabeEl = typeof document !== 'undefined' ? document.getElementById('nav-eingabe') : null;
        const navEingabeOffen = Boolean(
            navEingabeEl && !navEingabeEl.classList.contains('hidden') && navEingabeEl.style.display !== 'none'
        );

        if(e.key === 'Escape') {
            if (navEingabeOffen && typeof this.schliesseNavigation === 'function') {
                e.preventDefault();
                this.schliesseNavigation();
                return;
            }
            const poiOv = typeof document !== 'undefined' ? document.getElementById('worldmap-poi-overlay') : null;
            if (poiOv && !poiOv.classList.contains('hidden') && poiOv.style.display !== 'none') {
                e.preventDefault();
                if (typeof this.closeWorldPoiWindow === 'function') this.closeWorldPoiWindow();
                return;
            }
            if (Game.state.inDialog) return;
            if(this.els.playerList?.style.display === 'flex') this.togglePlayerList();
            else if(this.els.navMenu && !this.els.navMenu.classList.contains('hidden')) {
                const system = document.getElementById('menu-system');
                if(system && !system.hidden) { this.menueSeite(false); document.getElementById('btn-menu-system')?.focus(); }
                else this.toggleMenu();
            }
            else if(Game.state.view === 'combat') {
                if (typeof Combat !== 'undefined' && typeof Combat.flee === 'function') Combat.flee();
            }
            else if(Game.state.view === 'city') Game.leaveCity();
            else if(['shop', 'clinic', 'crafting'].includes(Game.state.view)) UI.renderCity?.();
            else if(Game.state.view !== 'map') this.switchView('map');
            else this.toggleMenu();
            return;
        }

        if (navEingabeOffen) {
            const aktiv = typeof document !== 'undefined' ? document.activeElement : null;
            const inZahlenfeld = Boolean(aktiv && navEingabeEl.contains(aktiv) && aktiv.tagName === 'INPUT');
            if (inZahlenfeld) {
                if (e.key === 'Enter' && typeof this.setzeNavigation === 'function') {
                    e.preventDefault();
                    this.setzeNavigation();
                }
                // Zahlen, Pfeiltasten und Tab im Eingabefeld gehoeren dem Feld
                // selbst und duerfen nicht als Fokus-Sprung abgefangen werden.
                return;
            }
        }

        const focusTag = (e.target && typeof e.target.tagName === 'string') ? e.target.tagName.toLowerCase() : '';
        if (['input', 'textarea', 'select'].includes(focusTag) || e.target?.isContentEditable) {
            return;
        }

        if (Game.state.inDialog) {
            if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') this.navigateFocus('up');
            else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') this.navigateFocus('down');
            else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') this.navigateFocus('left');
            else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') this.navigateFocus('right');
            else if (e.key === 'Enter' || e.key === ' ') this.triggerFocus();
            return;
        }

        if (Game.state.view === 'combat') {
            this.handleCombatKey(e);
            return;
        }

        const isMenuOpen = this.els.navMenu && !this.els.navMenu.classList.contains('hidden');
        const hasOverlay = typeof this.istBlockierendesOverlayOffen === 'function' && this.istBlockierendesOverlayOffen();
        if (Game.state.view !== 'map' || isMenuOpen || hasOverlay) {
            if (isMenuOpen && !hasOverlay) {
                const systemPage = document.getElementById('menu-system');
                const focused = this.focusableEls[this.focusIndex];
                if ((e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') && focused && focused.id === 'btn-menu-system') {
                    this.menueSeite(true);
                    this.focusIndex = 0;
                    this.refreshFocusables();
                    return;
                }
                if ((e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') && systemPage && !systemPage.hidden) {
                    this.menueSeite(false);
                    this.refreshFocusables();
                    const sysBtnIdx = this.focusableEls.findIndex(el => el.id === 'btn-menu-system');
                    if (sysBtnIdx >= 0) {
                        this.focusIndex = sysBtnIdx;
                        this.updateFocusVisuals();
                    }
                    return;
                }
            }
            if (['ArrowUp', 'w', 'W'].includes(e.key)) this.navigateFocus('up');
            else if (['ArrowDown', 's', 'S'].includes(e.key)) this.navigateFocus('down');
            else if (['ArrowLeft', 'a', 'A'].includes(e.key)) this.navigateFocus('left');
            else if (['ArrowRight', 'd', 'D'].includes(e.key)) this.navigateFocus('right');
            else if (['Enter', ' '].includes(e.key)) this.triggerFocus();
            return;
        }

        if (Game.state.view === 'map') {
            const coopWalking = window.CoopSession && typeof window.CoopSession.isWalking === 'function' && window.CoopSession.isWalking();
            const moveFn = coopWalking ? (dx, dy) => window.CoopSession.move(dx, dy) : (dx, dy) => Game.move(dx, dy);
            let moveDir = null;
            if (['w', 'W', 'ArrowUp'].includes(e.key)) moveDir = [0, -1];
            else if (['s', 'S', 'ArrowDown'].includes(e.key)) moveDir = [0, 1];
            else if (['a', 'A', 'ArrowLeft'].includes(e.key)) moveDir = [-1, 0];
            else if (['d', 'D', 'ArrowRight'].includes(e.key)) moveDir = [1, 0];

            if (moveDir && !e.metaKey && !e.ctrlKey && !e.altKey) {
                const normKey = String(e.key || '').toLowerCase();
                if (e.repeat && this._keyHoldTimer && this._heldMoveKey === normKey) {
                    return;
                }
                const nowMs = Date.now();
                if (e.repeat && (nowMs - (this._lastKeyWalkAt || 0)) < 175) return;
                this._lastKeyWalkAt = nowMs;
                this.cancelSectorAutoWalk();
                const prevSec = Game.state.sector ? `${Game.state.sector.x},${Game.state.sector.y}` : '';
                const prevDl = Game.state.dungeonLevel || 0;
                const step = this.resolveMapMoveDirection(moveDir[0], moveDir[1]);
                moveFn(step.dx, step.dy);
                const stillSameMap = Boolean(
                    Game && Game.state && Game.state.view === 'map' && !Game.state.inDialog && !Game.state.isGameOver &&
                    (Game.state.sector ? `${Game.state.sector.x},${Game.state.sector.y}` : '') === prevSec &&
                    (Game.state.dungeonLevel || 0) === prevDl
                );
                if (!stillSameMap) {
                    this.stopKeyHoldWalk();
                    return;
                }
                if (!e.repeat || this._heldMoveKey !== normKey || !this._keyHoldTimer) {
                    this.startKeyHoldWalk(normKey, moveDir);
                }
                return;
            } else if ((e.key === 'e' || e.key === 'E' || e.key === 'Enter') && !Game.state.inDialog && window.TownHub && window.TownHub.isActive(Game.state)) {
                if (window.TownHub.interactNearby(Game)) {
                    e.preventDefault();
                    return;
                }
            }
            else if (e.key === '+' || e.key === '=') { this.zoomSectorMap(0.15); return; }
            else if (e.key === '-') { this.zoomSectorMap(-0.15); return; }
            else if (e.key === '0') { this.resetSectorMapZoom(); return; }
            if (coopWalking) return;
            
            const k = e.key.toLowerCase();
            if(k === 'i') this.switchView('inventory');
            else if(k === 'c') { this.charTab = 'status'; this.switchView('char'); }
            else if(k === 'm') this.switchView('map');
            else if(k === 'j') this.switchView('quests');
            else if(k === 'v' && typeof window !== 'undefined' && window.World3D && typeof window.World3D.isActive === 'function' && window.World3D.isActive() && typeof window.World3D.cycleCameraPreset === 'function') {
                window.World3D.cycleCameraPreset();
            }
        }
    },

    // --- SEKTORKARTEN-ZOOM, KAMERA-RELATIVE STEUERUNG, HOVER & KLICK-/TAP-TO-MOVE ---
    resolveMapMoveDirection: function(screenDx, screenDy) {
        const ix = Number(screenDx) || 0;
        const iy = Number(screenDy) || 0;
        if (ix === 0 && iy === 0) return { dx: 0, dy: 0 };

        let yaw = 0;
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.isActive === 'function' && window.World3D.isActive()) {
            if (typeof window.World3D.getOrbitYaw === 'function') {
                yaw = window.World3D.getOrbitYaw();
            } else if (window.World3DEngine && window.World3DEngine.orbit) {
                yaw = Number(window.World3DEngine.orbit.yaw) || 0;
            }
        }
        if (!Number.isFinite(yaw) || Math.abs(yaw) < 1e-4) {
            if (Math.abs(ix) >= Math.abs(iy)) return { dx: ix > 0 ? 1 : -1, dy: 0 };
            return { dx: 0, dy: iy > 0 ? 1 : -1 };
        }

        // Kamera bei (targetX + sin(yaw)*h, y, targetZ + cos(yaw)*h) schaut auf Target:
        // Bildschirm-Hoch (ix=0, iy=-1) -> (-sin(yaw), -cos(yaw)); Rechts (ix=1, iy=0) -> (cos(yaw), -sin(yaw))
        const cosY = Math.cos(yaw);
        const sinY = Math.sin(yaw);
        const worldDx = ix * cosY + iy * sinY;
        const worldDy = -ix * sinY + iy * cosY;

        if (Math.abs(worldDx) >= Math.abs(worldDy)) {
            return { dx: worldDx >= 0 ? 1 : -1, dy: 0 };
        }
        return { dx: 0, dy: worldDy >= 0 ? 1 : -1 };
    },

    zoomSectorMap: function(delta) {
        const cur = (typeof window !== 'undefined' && typeof window.__pipMapZoom === 'number') ? window.__pipMapZoom : 1.0;
        const next = Math.round(Math.max(0.75, Math.min(1.65, cur + (Number(delta) || 0))) * 100) / 100;
        if (typeof window !== 'undefined') window.__pipMapZoom = next;
        try { if (typeof localStorage !== 'undefined') localStorage.setItem('pipboy_map_zoom', String(next)); } catch (_) {}
        this.syncSectorMapZoomLabel();
        if (typeof window !== 'undefined' && window.World3D && window.World3D.isActive()) {
            window.World3D.zoom(delta);
        }
        if (typeof Game !== 'undefined' && Game.state && Game.state.view === 'map' && typeof Game.draw === 'function') {
            Game.draw();
        }
        return next;
    },

    resetSectorMapZoom: function() {
        if (typeof window !== 'undefined') window.__pipMapZoom = 1.0;
        try { if (typeof localStorage !== 'undefined') localStorage.setItem('pipboy_map_zoom', '1'); } catch (_) {}
        this.syncSectorMapZoomLabel();
        if (typeof window !== 'undefined' && window.World3D && window.World3D.isActive()) {
            window.World3D.resetZoom();
        }
        if (typeof Game !== 'undefined' && Game.state && Game.state.view === 'map' && typeof Game.draw === 'function') {
            Game.draw();
        }
        return 1.0;
    },

    syncSectorMapZoomLabel: function() {
        const btn = document.getElementById('btn-map-zoom-reset');
        if (!btn) return;
        const z = (typeof window !== 'undefined' && typeof window.__pipMapZoom === 'number') ? window.__pipMapZoom : 1.0;
        btn.textContent = `${z.toFixed(1)}×`;
    },

    stopKeyHoldWalk: function() {
        if (this._keyHoldTimer) {
            clearInterval(this._keyHoldTimer);
            this._keyHoldTimer = null;
        }
        this._heldMoveKey = null;
        this._heldMoveDir = null;
        this._keyWalkStreak = 0;
    },

    startKeyHoldWalk: function(normKey, moveDir) {
        this.stopKeyHoldWalk();
        if (!normKey || !Array.isArray(moveDir)) return;
        this._heldMoveKey = normKey;
        this._heldMoveDir = [moveDir[0], moveDir[1]];
        const tick = () => {
            if (!this._heldMoveKey || !this._heldMoveDir) { this.stopKeyHoldWalk(); return; }
            if (window.CoopInputGuard && window.CoopInputGuard.isLocked()) { this.stopKeyHoldWalk(); return; }
            if (typeof Game === 'undefined' || !Game || !Game.state || Game.state.view !== 'map' || Game.state.inDialog || Game.state.isGameOver || !Game.state.player) {
                this.stopKeyHoldWalk();
                return;
            }
            if (typeof this.istBlockierendesOverlayOffen === 'function' && this.istBlockierendesOverlayOffen()) {
                this.stopKeyHoldWalk();
                return;
            }
            if (typeof document !== 'undefined' && document.hidden) {
                this.stopKeyHoldWalk();
                return;
            }
            const prevSec = Game.state.sector ? `${Game.state.sector.x},${Game.state.sector.y}` : '';
            const prevDl = Game.state.dungeonLevel || 0;
            const coopWalking = window.CoopSession && typeof window.CoopSession.isWalking === 'function' && window.CoopSession.isWalking();
            const step = this.resolveMapMoveDirection(this._heldMoveDir[0], this._heldMoveDir[1]);
            this._lastKeyWalkAt = Date.now();
            if (coopWalking) window.CoopSession.move(step.dx, step.dy);
            else Game.move(step.dx, step.dy);
            if (!Game || !Game.state || Game.state.view !== 'map' || Game.state.inDialog || Game.state.isGameOver ||
                (Game.state.sector ? `${Game.state.sector.x},${Game.state.sector.y}` : '') !== prevSec ||
                (Game.state.dungeonLevel || 0) !== prevDl) {
                this.stopKeyHoldWalk();
            }
        };
        this._keyHoldTimer = setInterval(tick, 195);
        if (this._keyHoldTimer && typeof this._keyHoldTimer.unref === 'function') {
            this._keyHoldTimer.unref();
        }
    },

    cancelSectorAutoWalk: function() {
        if (this._autoWalkTimer) {
            clearInterval(this._autoWalkTimer);
            this._autoWalkTimer = null;
        }
        this.stopKeyHoldWalk();
        if (typeof window !== 'undefined') {
            window.__pipMapPath = null;
        }
    },

    _isClientInRadar: function(clientX, clientY) {
        if (typeof Game === 'undefined' || !Game.state || Game.state.view !== 'map') return false;
        if (Game.state.inDialog || Game.state.showRadar === false) return false;
        const cvs = document.getElementById('game-canvas');
        if (!cvs || typeof cvs.getBoundingClientRect !== 'function') return false;
        const rect = cvs.getBoundingClientRect();
        if (!rect || rect.width < 300 || rect.height <= 0) return false;
        const r = Game._lastRadarRect && Game._lastRadarRect.viewW > 0
            ? Game._lastRadarRect
            : (() => {
                const compact = rect.width < 640;
                const size = compact ? 64 : 76;
                return {
                    x: rect.width - size - (compact ? 12 : 14),
                    y: compact ? 28 : 36,
                    size,
                    viewW: rect.width,
                    viewH: rect.height
                };
            })();
        const px = (clientX - rect.left) * ((r.viewW || rect.width) / rect.width);
        const py = (clientY - rect.top) * ((r.viewH || rect.height) / rect.height);
        const pad = 6;
        return px >= (r.x - pad) && px <= (r.x + r.size + pad) && py >= (r.y - pad) && py <= (r.y + r.size + pad);
    },

    _clientToMapTile: function(clientX, clientY) {
        const cvs = document.getElementById('game-canvas');
        if (!cvs || typeof Game === 'undefined' || !Game.state || !Game.state.currentMap) return null;
        const rect = typeof cvs.getBoundingClientRect === 'function' ? cvs.getBoundingClientRect() : null;
        if (!rect || rect.width <= 0 || rect.height <= 0) return null;
        const zoom = (typeof window !== 'undefined' && typeof window.__pipMapZoom === 'number') ? window.__pipMapZoom : 1.0;
        const camX = (Game.camera && typeof Game.camera.x === 'number') ? Game.camera.x : 0;
        const camY = (Game.camera && typeof Game.camera.y === 'number') ? Game.camera.y : 0;
        const ts = Game.TILE || 30;
        const wx = ((clientX - rect.left) / zoom) + Math.floor(camX);
        const wy = ((clientY - rect.top) / zoom) + Math.floor(camY);
        const tx = Math.floor(wx / ts);
        const ty = Math.floor(wy / ts);
        const mw = Game.MAP_W || 50;
        const mh = Game.MAP_H || 50;
        if (tx >= 0 && tx < mw && ty >= 0 && ty < mh) return { x: tx, y: ty };

        const inDungeon = (Game.state.dungeonLevel || 0) > 0;
        const inCityHub = Boolean(typeof window !== 'undefined' && window.TownHub && window.TownHub.isActive(Game.state));
        if (!inDungeon && !inCityHub && tx >= -4 && tx < mw + 4 && ty >= -4 && ty < mh + 4) {
            const cx = Math.max(0, Math.min(mw - 1, tx));
            const cy = Math.max(0, Math.min(mh - 1, ty));
            const overX = tx < 0 ? tx : (tx >= mw ? tx - (mw - 1) : 0);
            const overY = ty < 0 ? ty : (ty >= mh ? ty - (mh - 1) : 0);
            const exitDx = Math.abs(overX) >= Math.abs(overY) ? (overX < 0 ? -1 : 1) : 0;
            const exitDy = exitDx !== 0 ? 0 : (overY < 0 ? -1 : 1);
            return { x: cx, y: cy, exitDx, exitDy, isBorderExit: true };
        }
        return null;
    },

    _describeMapTile: function(tx, ty) {
        if (typeof Game === 'undefined' || !Game.state || !Game.state.currentMap) return null;
        const map = Game.state.currentMap;
        const t = map[ty] && map[ty][tx];
        if (!t) return null;
        const px = Game.state.player ? Game.state.player.x : 0;
        const py = Game.state.player ? Game.state.player.y : 0;

        if (typeof window !== 'undefined' && window.TownHub && window.TownHub.isActive(Game.state)) {
            const isGhost = Game.state.inCityHub === 'ghost_city';
            const distCity = Math.hypot(tx - px, ty - py);
            if (!isGhost || distCity <= 8) {
                const stHit = window.TownHub.getStationAt(Game.state, tx, ty);
                if (stHit) {
                    return { label: `${stHit.icon} ${stHit.label}`, interactive: true };
                }
                const npc = Array.isArray(Game.state.townNpcs) && Game.state.townNpcs.find(n => n && n.x === tx && n.y === ty);
                if (npc) {
                    const tag = npc.role === 'guard' ? '🛡️ ' : (npc.role === 'trader' ? '🎒 ' : '💬 ');
                    return { label: `${tag}${npc.name} (Ansprechen)`, interactive: true };
                }
            }
        }

        const elev = (typeof window !== 'undefined' && window.TerrainSystem)
            ? window.TerrainSystem.getTacticalElevation(Game.state, px, py)
            : { losBonus: 0 };
        const maxSight = 10 + (elev.losBonus || 0);
        const dist = Math.hypot(tx - px, ty - py);
        if (dist > maxSight || (typeof Game.checkLineOfSight === 'function' && !Game.checkLineOfSight(px, py, tx, ty))) {
            return null;
        }
        if (typeof window !== 'undefined' && window.TerrainSystem && !(Game.state.dungeonLevel > 0)) {
            const tev = window.TerrainSystem.getEventAt(Game.state, tx, ty);
            if (tev) {
                const evLabels = {
                    radio_tower: '📡 Funkmast (Radarscan)',
                    buried_cache: '⛏️ Bergfuß-Versteck (Ausgraben)',
                    scrap_car: '🚗 Schrottauto (Plündern)',
                    toxic_barrel: '🛢️ Gift-Fass (Klick: Sprengen)',
                    plasma_relay: '⚡ Plasma-Relais (Anzapfen)',
                    biolum_spores: '🍄 Biolumineszente Sporen (Nacht-Ernte)',
                    wild_campfire: '🔥 Wildnis-Lagerfeuer (Späher-Rast)'
                };
                return {
                    label: evLabels[tev.type] || '✨ Sektor-Objekt',
                    interactive: true
                };
            }
        }
        if ((Game.state.dungeonLevel || 0) > 0 && typeof window !== 'undefined' && window.DungeonMechanisms) {
            const sw = window.DungeonMechanisms.getSwitchAt(Game.state, tx, ty);
            if (sw) {
                return {
                    label: sw.activated ? '💻 Konsole (Bereits gehackt)' : '💻 Sicherheits-Konsole (Hacken: Tor & Turm)',
                    interactive: !sw.activated
                };
            }
            const gate = window.DungeonMechanisms.getGateAt(Game.state, tx, ty);
            if (gate && !gate.opened) {
                return { label: '🔒 Abkürzungs-Schott (Verriegelt · Konsole aktivieren)', interactive: false };
            }
            const tur = window.DungeonMechanisms.getTurretAt(Game.state, tx, ty);
            if (tur) {
                return { label: tur.friendly ? '🤖 Verbündeter Geschützturm' : '🚨 Feindlicher Geschützturm (per Konsole hackbar)', interactive: false };
            }
        }
        if (Game.state.camp && Game.state.camp.sector && Game.state.sector &&
            Game.state.camp.sector.x === Game.state.sector.x &&
            Game.state.camp.sector.y === Game.state.sector.y &&
            Game.state.camp.x === tx && Game.state.camp.y === ty) {
            return { label: '⛺ Eigenes Lager', interactive: true };
        }
        if (t === 'M') {
            const mInfo = Array.isArray(Game.state.monsters)
                ? Game.state.monsters.find(m => m && m.x === tx && m.y === ty)
                : null;
            if (mInfo) {
                const icon = (mInfo.isBoss || mInfo.isLegendary) ? '👑' : '⚠️';
                const lv = mInfo.level ? ` · Lv.${mInfo.level}` : '';
                const tag = mInfo.isBoss ? ' (BOSS)' : (mInfo.isLegendary ? ' (LEGENDÄR)' : '');
                const alertTxt = mInfo.alerted ? ' · 🔥 ALARMIERT — VERFOLGT DICH (Sichtlinie/Abstand brechen)' : ' · 👁️ Patrouille (Sichtkegel)';
                return { label: `${icon} ${mInfo.name || 'Gegner'}${lv}${tag}${alertTxt}`, interactive: true };
            }
            return { label: '⚠️ Gegner', interactive: true };
        }
        if (t === '#') {
            const inDungeon = (Game.state.dungeonLevel || 0) > 0;
            return {
                label: inDungeon ? '🧱 Dungeon-Mauer (unpassierbar)' : '🏚️ Hausruine / Mauer (unpassierbar · Sichtschutz)',
                interactive: false
            };
        }
        if (t === '=') {
            return { label: '🛣️ Alte Straße', interactive: false };
        }
        const doorDungeonMap = { S: 'market', A: 'military', R: 'raider', K: 'tower' };
        const labels = {
            V: '☢️ Vault 101',
            C: '🏙️ Stadt / Siedlung',
            O: '🌴 Oase Neu-Arroyo',
            Z: '🛡️ Stahl-Zitadelle',
            G: '🏚️ Geisterstadt',
            S: '🛒 Supermarkt (Dungeon)',
            H: '🕳️ Höhle (Dungeon)',
            A: '🎖️ Militärbunker (Dungeon)',
            R: '💀 Raider-Lager (Dungeon)',
            K: '📡 Funkturm (Dungeon)',
            N: '🐪 Karawane',
            X: '📦 Truhe',
            M: '⚠️ Gegner',
            W: '🧭 Ödland-Wanderer',
            '!': '✨ Ödland-Ereignis',
            v: '⬇️ Tiefer (Dungeon)',
            E: '🚪 Ausgang',
            b: '💧 Brunnen',
            p: '💧 Pfütze'
        };
        if (labels[t]) {
            let lbl = labels[t];
            if (doorDungeonMap[t] && typeof window !== 'undefined' && window.DoorSecurity && typeof window.DoorSecurity.isUnlocked === 'function') {
                const unlocked = window.DoorSecurity.isUnlocked(Game.state, doorDungeonMap[t]);
                lbl += unlocked ? ' · 🔓 Offen' : ' · 🔒 Verriegelt';
            }
            return { label: lbl, interactive: true };
        }
        if (!(Game.state.dungeonLevel > 0)) {
            if (t === 'h') return { label: '▲ Anhöhe (+2 Sicht · +10% V.A.T.S.)', interactive: false };
            if (t === '^') return { label: '⛰️ Bergpass (+3 Sicht · +14% V.A.T.S.)', interactive: false };
            if (t === 'Y') return { label: '🏔️ Gipfel (+4 Sicht · +18% V.A.T.S.)', interactive: false };
            if (t === '~') return { label: '🌊 Tiefes Wasser (unpassierbar · Brücke + nutzen)', interactive: false };
            const inCityHub = Boolean(typeof window !== 'undefined' && window.TownHub && window.TownHub.isActive(Game.state));
            const mw = Game.MAP_W || 50;
            const mh = Game.MAP_H || 50;
            if (!inCityHub && px === tx && py === ty && (tx === 0 || tx === mw - 1 || ty === 0 || ty === mh - 1)) {
                return { label: '🚪 Erneut klicken: Sektor verlassen', interactive: true };
            }
        }
        return { label: null, interactive: false };
    },

    _findSectorPath: function(sx, sy, tx, ty, maxSteps = 56) {
        if (typeof Game === 'undefined' || !Game.state || !Game.state.currentMap) return null;
        const map = Game.state.currentMap;
        const mw = Game.MAP_W || 50;
        const mh = Game.MAP_H || 50;
        if (tx < 0 || tx >= mw || ty < 0 || ty >= mh) return null;
        if (sx === tx && sy === ty) return null;
        const inDungeon = (Game.state.dungeonLevel || 0) > 0;
        const inCityHub = Boolean(typeof window !== 'undefined' && window.TownHub && window.TownHub.isActive(Game.state));
        const blocked = inDungeon
            ? new Set(['#', '^', 'Y', 't', '~'])
            : new Set(['#', 't', '~']);
        const closedGates = new Set();
        if (inDungeon && typeof window !== 'undefined' && window.DungeonMechanisms) {
            const dMech = window.DungeonMechanisms.getLevelData(Game.state);
            if (dMech && Array.isArray(dMech.gates)) {
                for (const g of dMech.gates) {
                    if (g && !g.opened) closedGates.add(`${g.x},${g.y}`);
                }
            }
        }
        const stopOnTile = inCityHub
            ? new Set(['W', 'E'])
            : new Set(['X', 'M', 'W', 'V', 'C', 'O', 'Z', 'G', 'S', 'H', 'A', 'R', 'K', 'N', 'v', 'E', 'b', 'p', '!']);
        const targetTile = map[ty] && map[ty][tx];
        if (blocked.has(targetTile) || closedGates.has(`${tx},${ty}`)) return null;

        const key = (x, y) => y * mw + x;
        const visited = new Uint8Array(mw * mh);
        const parent = new Int32Array(mw * mh).fill(-1);
        const dist = new Int16Array(mw * mh).fill(-1);
        const startK = key(sx, sy);
        const targetK = key(tx, ty);
        const queue = [startK];
        visited[startK] = 1;
        dist[startK] = 0;

        const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
        let head = 0;
        let found = false;
        while (head < queue.length) {
            const cur = queue[head++];
            if (cur === targetK) { found = true; break; }
            const d = dist[cur];
            if (d >= maxSteps) continue;
            const cx = cur % mw;
            const cy = (cur - cx) / mw;
            for (let i = 0; i < 4; i++) {
                const nx = cx + dirs[i][0];
                const ny = cy + dirs[i][1];
                if (nx < 0 || nx >= mw || ny < 0 || ny >= mh) continue;
                const nk = key(nx, ny);
                if (visited[nk]) continue;
                const t = map[ny] && map[ny][nx];
                if (blocked.has(t) || closedGates.has(`${nx},${ny}`)) continue;
                if (nk !== targetK && stopOnTile.has(t)) continue;
                visited[nk] = 1;
                parent[nk] = cur;
                dist[nk] = d + 1;
                queue.push(nk);
            }
        }
        if (!found) return null;
        const path = [];
        let cur = targetK;
        while (cur !== -1 && cur !== startK) {
            const cx = cur % mw;
            const cy = (cur - cx) / mw;
            path.push({ x: cx, y: cy });
            cur = parent[cur];
        }
        path.reverse();
        return path.length ? path : null;
    },

    askStartRangedCombat: function(creature, tx, ty, engageInfo, onContinueWalk) {
        if (typeof document === 'undefined' || !document.body) return false;
        if (!Game || !Game.state || Game.state.inDialog || Game.state.isGameOver || Game.state.view !== 'map') return false;
        if (document.getElementById('ranged-combat-prompt')) return false;

        this.cancelSectorAutoWalk();
        if (typeof this.stopJoystick === 'function') this.stopJoystick();
        if (typeof this.stop3dTouchControls === 'function') this.stop3dTouchControls();

        const targetName = (creature && creature.name) || 'Ödland-Kreatur';
        const targetLvl = (creature && creature.level) ? `Lv.${creature.level}` : '';
        const dist = (engageInfo && engageInfo.dist) || 2;
        const range = (engageInfo && engageInfo.range) || 5;
        const wpn = (engageInfo && engageInfo.weapon) || (typeof Combat !== 'undefined' && Combat.getSafeWeapon ? Combat.getSafeWeapon() : null);
        const wName = (wpn && ((wpn.props && wpn.props.name) || wpn.name)) || 'Fernkampfwaffe';
        const ammoStr = (engageInfo && Number.isFinite(engageInfo.ammoLeft)) ? ` · Munition: ${engageInfo.ammoLeft}` : '';

        Game.state.inDialog = true;
        const overlay = document.createElement('div');
        overlay.id = 'ranged-combat-prompt';
        overlay.className = 'fixed inset-0 z-[120] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4';
        overlay.innerHTML = `
            <div class="w-full max-w-md border-2 border-[#39ff14] bg-[#041204] p-4 rounded shadow-[0_0_28px_rgba(57,255,20,0.3)] space-y-3 font-mono">
                <div class="flex items-center justify-between border-b border-green-800 pb-2">
                    <div class="text-yellow-300 font-bold text-base tracking-wider">🎯 ZIEL IN FEUERREICHWEITE</div>
                    <span class="text-xs px-2 py-0.5 border border-cyan-500 text-cyan-200 bg-cyan-950/60">📏 ${dist} / ${range} FELDER</span>
                </div>
                <div class="text-sm text-green-200 leading-relaxed">
                    <div class="font-bold text-red-300 text-base mb-1">⚠️ ${targetName} ${targetLvl}</div>
                    <div>Mit <span class="text-[#39ff14] font-bold">${wName}</span>${ammoStr} besteht freie Sichtlinie auf ${dist} ${dist === 1 ? 'Feld' : 'Felder'} Distanz. Kampf jetzt aus der Distanz starten?</div>
                </div>
                <div class="flex flex-col sm:flex-row gap-2 pt-1">
                    <button type="button" id="btn-ranged-prompt-start" class="action-button flex-1 py-2 border-2 border-[#39ff14] bg-green-950/70 text-[#39ff14] hover:bg-[#39ff14] hover:text-black font-bold text-sm">🎯 KAMPF STARTEN</button>
                    <button type="button" id="btn-ranged-prompt-cancel" class="action-button flex-1 py-2 border border-green-700 text-green-300 hover:border-yellow-400 text-sm">🚶 NÄHER / WEITER</button>
                </div>
            </div>
        `;
        document.body.appendChild(overlay);

        const close = () => {
            if (overlay.parentElement) overlay.parentElement.removeChild(overlay);
            if (Game && Game.state) Game.state.inDialog = false;
        };

        overlay.querySelector('#btn-ranged-prompt-start').onclick = () => {
            close();
            if (!Game || !Game.state) return;
            const map = Game.state.currentMap;
            let removedCreature = creature;
            if (typeof SectorCreatures !== 'undefined' && typeof SectorCreatures.removeAt === 'function') {
                const rem = SectorCreatures.removeAt(Game.state, tx, ty);
                if (rem) removedCreature = rem;
            }
            if (map && map[ty] && map[ty][tx] === 'M') {
                const restore = (removedCreature && removedCreature.underTile && removedCreature.underTile !== 'M') ? removedCreature.underTile : '.';
                map[ty][tx] = restore;
                if (restore !== '.' && typeof Game.renderStaticMap === 'function') Game.renderStaticMap();
            }
            const enemyPayload = removedCreature
                ? { ...removedCreature, startDistance: dist }
                : { id: 'raider', name: 'Ödland-Gegner', hp: 30, dmg: 6, xp: 15, startDistance: dist };
            if (typeof Game.startCombat === 'function') {
                Game.startCombat(enemyPayload);
            } else if (typeof Combat !== 'undefined' && typeof Combat.start === 'function') {
                Combat.start(enemyPayload, { startDistance: dist });
            }
        };

        overlay.querySelector('#btn-ranged-prompt-cancel').onclick = () => {
            if (creature) creature._rangedPromptSuppressed = true;
            close();
            if (typeof onContinueWalk === 'function') onContinueWalk();
        };
        return true;
    },

    _startSectorAutoWalk: function(tx, ty, opts = {}) {
        if (window.CoopInputGuard && window.CoopInputGuard.isLocked()) return false;
        if (!Game || !Game.state || Game.state.view !== 'map' || Game.state.inDialog || Game.state.isGameOver) return false;
        if (typeof this.istBlockierendesOverlayOffen === 'function' && this.istBlockierendesOverlayOffen()) return false;
        const px = Game.state.player ? Game.state.player.x : 0;
        const py = Game.state.player ? Game.state.player.y : 0;
        const mw = Game.MAP_W || 50;
        const mh = Game.MAP_H || 50;
        const inDungeon = (Game.state.dungeonLevel || 0) > 0;
        const inCityHub = Boolean(typeof window !== 'undefined' && window.TownHub && window.TownHub.isActive(Game.state));

        let goalX = Math.max(0, Math.min(mw - 1, tx));
        let goalY = Math.max(0, Math.min(mh - 1, ty));
        let exitDx = 0;
        let exitDy = 0;

        if (!inDungeon && !inCityHub) {
            if (opts && (opts.exitDx || opts.exitDy)) {
                exitDx = opts.exitDx || 0;
                exitDy = opts.exitDy || 0;
            } else if (tx < 0 || tx >= mw || ty < 0 || ty >= mh) {
                const overX = tx < 0 ? tx : (tx >= mw ? tx - (mw - 1) : 0);
                const overY = ty < 0 ? ty : (ty >= mh ? ty - (mh - 1) : 0);
                exitDx = Math.abs(overX) >= Math.abs(overY) ? (overX < 0 ? -1 : 1) : 0;
                exitDy = exitDx !== 0 ? 0 : (overY < 0 ? -1 : 1);
            } else if (px === goalX && py === goalY && (goalX === 0 || goalX === mw - 1 || goalY === 0 || goalY === mh - 1)) {
                const tileInfo = typeof this._describeMapTile === 'function' ? this._describeMapTile(goalX, goalY) : null;
                const nonBorderExitInteractive = tileInfo && tileInfo.interactive && !String(tileInfo.label || '').includes('Sektor verlassen');
                if (!nonBorderExitInteractive) {
                    const rot = Game.state.player ? (Game.state.player.rot || 0) : 0;
                    const fx = Math.sin(rot);
                    const fy = -Math.cos(rot);
                    if ((goalX === 0 || goalX === mw - 1) && (goalY === 0 || goalY === mh - 1)) {
                        const candDx = goalX === 0 ? -1 : 1;
                        const candDy = goalY === 0 ? -1 : 1;
                        if (Math.abs(fx) >= Math.abs(fy)) exitDx = candDx;
                        else exitDy = candDy;
                    } else if (goalX === 0) exitDx = -1;
                    else if (goalX === mw - 1) exitDx = 1;
                    else if (goalY === 0) exitDy = -1;
                    else if (goalY === mh - 1) exitDy = 1;
                }
            }

            // Wenn Klick außerhalb des Rands auf ein blockiertes Randfeld fiel, bis zu ±2 Felder ausweichen
            if ((exitDx !== 0 || exitDy !== 0) && Game.state.currentMap) {
                const blockedEdge = new Set(['#', 't', '~']);
                const map = Game.state.currentMap;
                if (blockedEdge.has(map[goalY]?.[goalX])) {
                    for (const off of [1, -1, 2, -2]) {
                        const cx = exitDx !== 0 ? goalX : Math.max(0, Math.min(mw - 1, goalX + off));
                        const cy = exitDy !== 0 ? goalY : Math.max(0, Math.min(mh - 1, goalY + off));
                        if (!blockedEdge.has(map[cy]?.[cx])) {
                            goalX = cx;
                            goalY = cy;
                            break;
                        }
                    }
                }
            }
        }

        if (inCityHub) {
            const clickedSt = window.TownHub.getStationAt(Game.state, tx, ty);
            if (clickedSt) {
                if (px === clickedSt.x && py === clickedSt.y) {
                    window.TownHub.triggerStation(Game, clickedSt);
                    return true;
                }
                goalX = clickedSt.x;
                goalY = clickedSt.y;
                if (Game.state._cityPadCooldownKey === `${goalX},${goalY}`) {
                    delete Game.state._cityPadCooldownKey;
                }
            }
        }

        if (!inDungeon && !inCityHub && typeof window !== 'undefined' && window.TerrainSystem) {
            const ev = window.TerrainSystem.getEventAt(Game.state, tx, ty);
            if (ev && window.TerrainSystem.canRemoteInteract(ev, px, py, Game.state)) {
                this.cancelSectorAutoWalk();
                window.TerrainSystem.triggerEventAt(Game, tx, ty);
                if (typeof UI !== 'undefined' && typeof UI.update === 'function') UI.update();
                return true;
            }
        }
        if (inDungeon && typeof window !== 'undefined' && window.DungeonMechanisms) {
            const sw = window.DungeonMechanisms.getSwitchAt(Game.state, tx, ty);
            if (sw && !sw.activated && (Math.abs(sw.x - px) + Math.abs(sw.y - py) <= 1)) {
                this.cancelSectorAutoWalk();
                window.DungeonMechanisms.activateSwitch(Game, tx, ty);
                if (typeof UI !== 'undefined' && typeof UI.update === 'function') UI.update();
                return true;
            }
        }

        if (!inCityHub && Game.state.currentMap && Game.state.currentMap[goalY] && Game.state.currentMap[goalY][goalX] === 'M' && !opts.forceWalk) {
            if (typeof Combat !== 'undefined' && typeof Combat.canEngageAtRange === 'function') {
                const creature = (typeof SectorCreatures !== 'undefined' && typeof SectorCreatures.getAt === 'function')
                    ? SectorCreatures.getAt(Game.state, goalX, goalY)
                    : (Array.isArray(Game.state.monsters) ? Game.state.monsters.find(m => m && m.x === goalX && m.y === goalY) : null);
                const eng = Combat.canEngageAtRange(Game.state, creature || { x: goalX, y: goalY }, goalX, goalY);
                if (eng && eng.ok && typeof this.askStartRangedCombat === 'function') {
                    this.cancelSectorAutoWalk();
                    this.askStartRangedCombat(creature, goalX, goalY, eng, () => {
                        this._startSectorAutoWalk(goalX, goalY, { ...opts, forceWalk: true });
                    });
                    return true;
                }
            }
        }

        if (px === goalX && py === goalY && (exitDx !== 0 || exitDy !== 0)) {
            this.cancelSectorAutoWalk();
            const coopWalking = window.CoopSession && typeof window.CoopSession.isWalking === 'function' && window.CoopSession.isWalking();
            if (coopWalking) window.CoopSession.move(exitDx, exitDy);
            else Game.move(exitDx, exitDy);
            return true;
        }

        const MAX_WALK_STEPS = (opts && Number.isFinite(Number(opts.maxSteps)) && Number(opts.maxSteps) > 0)
            ? Math.min(30, Math.floor(Number(opts.maxSteps)))
            : 5;
        const rawPath = this._findSectorPath(px, py, goalX, goalY);
        if (!rawPath || !rawPath.length) return false;
        const path = rawPath.slice(0, MAX_WALK_STEPS);
        if (!inDungeon && !inCityHub && (exitDx !== 0 || exitDy !== 0) && path.length < MAX_WALK_STEPS && rawPath.length < MAX_WALK_STEPS) {
            path.push({ x: goalX + exitDx, y: goalY + exitDy, isBorderExit: true });
        }

        this.cancelSectorAutoWalk();
        if (typeof window !== 'undefined') window.__pipMapPath = path.slice();

        const stepOnce = () => {
            if (window.CoopInputGuard && window.CoopInputGuard.isLocked()) { this.cancelSectorAutoWalk(); return; }
            if (!Game || !Game.state || Game.state.view !== 'map' || Game.state.inDialog || Game.state.isGameOver || !Game.state.player) { this.cancelSectorAutoWalk(); return; }
            if (typeof this.istBlockierendesOverlayOffen === 'function' && this.istBlockierendesOverlayOffen()) { this.cancelSectorAutoWalk(); return; }
            const activePath = typeof window !== 'undefined' ? window.__pipMapPath : null;
            if (!Array.isArray(activePath) || !activePath.length) { this.cancelSectorAutoWalk(); return; }

            const next = activePath[0];
            const curX = Game.state.player.x;
            const curY = Game.state.player.y;
            const dx = next.x - curX;
            const dy = next.y - curY;
            if (Math.abs(dx) + Math.abs(dy) !== 1) {
                this.cancelSectorAutoWalk();
                return;
            }
            const prevSec = Game.state.sector ? `${Game.state.sector.x},${Game.state.sector.y}` : '';
            const prevDl = Game.state.dungeonLevel || 0;
            const coopWalking = window.CoopSession && typeof window.CoopSession.isWalking === 'function' && window.CoopSession.isWalking();
            if (coopWalking) window.CoopSession.move(dx, dy);
            else Game.move(dx, dy);

            if (!Game || !Game.state || Game.state.isGameOver || !Game.state.player) {
                this.cancelSectorAutoWalk();
                return;
            }
            const moved = Game.state.player.x === next.x && Game.state.player.y === next.y;
            const stillMap = Game.state.view === 'map' && !Game.state.inDialog &&
                (Game.state.sector ? `${Game.state.sector.x},${Game.state.sector.y}` : '') === prevSec &&
                (Game.state.dungeonLevel || 0) === prevDl;

            if (!stillMap || !moved) {
                this.cancelSectorAutoWalk();
                return;
            }
            activePath.shift();
            if (!activePath.length) this.cancelSectorAutoWalk();
        };

        stepOnce();
        if (typeof window !== 'undefined' && Array.isArray(window.__pipMapPath) && window.__pipMapPath.length > 0) {
            this._autoWalkTimer = setInterval(stepOnce, 195);
        }
        return true;
    },

    bindSectorMapControls: function() {
        const cvs = document.getElementById('game-canvas');
        if (!cvs || cvs.dataset.mapControlsBound === '1') return;
        cvs.dataset.mapControlsBound = '1';

        cvs.addEventListener('wheel', (e) => {
            if (!Game || !Game.state || Game.state.view !== 'map') return;
            e.preventDefault();
            const step = e.deltaY < 0 ? 0.12 : -0.12;
            this.zoomSectorMap(step);
        }, { passive: false });

        cvs.addEventListener('mousemove', (e) => {
            if (!Game || !Game.state || Game.state.view !== 'map') return;
            const tipEl = document.getElementById('map-tile-tooltip');
            if (this._isClientInRadar(e.clientX, e.clientY)) {
                if (this._lastMapHoverKey === 'radar') return;
                this._lastMapHoverKey = 'radar';
                if (typeof window !== 'undefined') window.__pipMapHover = null;
                if (tipEl) {
                    tipEl.textContent = '🗺️ Weltkarte öffnen';
                    tipEl.classList.remove('hidden');
                }
                cvs.style.cursor = 'pointer';
                return;
            }
            const tile = this._clientToMapTile(e.clientX, e.clientY);
            if (!tile) {
                if (this._lastMapHoverKey === 'none') return;
                this._lastMapHoverKey = 'none';
                if (typeof window !== 'undefined') window.__pipMapHover = null;
                if (tipEl) tipEl.classList.add('hidden');
                cvs.style.cursor = 'default';
                return;
            }
            const hoverKey = `${tile.x},${tile.y}`;
            if (this._lastMapHoverKey === hoverKey) return;
            this._lastMapHoverKey = hoverKey;
            const info = this._describeMapTile(tile.x, tile.y);
            if (typeof window !== 'undefined') {
                window.__pipMapHover = info ? { x: tile.x, y: tile.y, interactive: info.interactive } : null;
            }
            if (info && info.label) {
                if (tipEl) {
                    tipEl.textContent = info.label;
                    tipEl.classList.remove('hidden');
                }
                cvs.style.cursor = 'pointer';
            } else {
                if (tipEl) tipEl.classList.add('hidden');
                cvs.style.cursor = info ? 'crosshair' : 'default';
            }
        });

        cvs.addEventListener('mouseleave', () => {
            this._lastMapHoverKey = null;
            if (typeof window !== 'undefined') window.__pipMapHover = null;
            const tipEl = document.getElementById('map-tile-tooltip');
            if (tipEl) tipEl.classList.add('hidden');
            cvs.style.cursor = 'default';
        });

        cvs.addEventListener('click', (e) => {
            if (!Game || !Game.state || Game.state.view !== 'map') return;
            if (this._skipNextCanvasClick) {
                this._skipNextCanvasClick = false;
                return;
            }
            if (this._isClientInRadar(e.clientX, e.clientY)) {
                if (typeof this.switchView === 'function') this.switchView('worldmap');
                return;
            }
            const tile = this._clientToMapTile(e.clientX, e.clientY);
            if (tile) this._startSectorAutoWalk(tile.x, tile.y, tile.isBorderExit ? { exitDx: tile.exitDx, exitDy: tile.exitDy } : undefined);
        });
    },
    
    // --- TOUCH JOYSTICK ---
    handleTouchStart: function(e) {
        if (window.CoopInputGuard && window.CoopInputGuard.isLocked()) return;
        if (e.target && e.target.id === 'world3d-canvas') return;
        if(e.target.tagName === 'BUTTON' || e.target.closest('button') || e.target.closest('.no-joystick') || e.target.closest('#val-sector-display') || e.target.closest('[data-coop-interactive]') || e.target.closest('.coop-sector-lab')) return;
        if(!Game.state || Game.state.view !== 'map' || Game.state.inDialog || this.touchState.active) return;
        if (typeof this.istBlockierendesOverlayOffen === 'function' && this.istBlockierendesOverlayOffen()) return;
        const touch = e.changedTouches[0];
        if (e.target && e.target.id === 'game-canvas' && touch && this._isClientInRadar(touch.clientX, touch.clientY)) {
            this._pendingRadarTap = { id: touch.identifier, x: touch.clientX, y: touch.clientY, at: Date.now() };
            return;
        }
        Object.assign(this.touchState, {
            active: true, id: touch.identifier, startX: touch.clientX, startY: touch.clientY,
            currentX: touch.clientX, currentY: touch.clientY, moveDir: {x:0, y:0},
            startTime: Date.now(), maxMove: 0, movedStep: false, stepsTaken: 0, targetId: e.target ? e.target.id : ''
        });
        this.showJoystick(touch.clientX, touch.clientY);
        if(this.touchState.timer) clearInterval(this.touchState.timer);
        this.touchState.timer = setInterval(() => this.processJoystickMovement(), 260);
    },

    handleTouchMove: function(e) {
        if (this._pendingRadarTap) {
            for (let i = 0; i < e.changedTouches.length; i++) {
                const t = e.changedTouches[i];
                if (t.identifier === this._pendingRadarTap.id) {
                    if (Math.hypot(t.clientX - this._pendingRadarTap.x, t.clientY - this._pendingRadarTap.y) > 16) {
                        this._pendingRadarTap = null;
                    }
                    break;
                }
            }
        }
        if(!this.touchState.active) return;
        let touch = null;
        for(let i=0; i<e.changedTouches.length; i++) {
            if(e.changedTouches[i].identifier === this.touchState.id) {
                touch = e.changedTouches[i];
                break;
            }
        }
        if(!touch) return;
        e.preventDefault();
        this.touchState.currentX = touch.clientX;
        this.touchState.currentY = touch.clientY;
        const dragDist = Math.hypot(touch.clientX - this.touchState.startX, touch.clientY - this.touchState.startY);
        if (dragDist > (this.touchState.maxMove || 0)) this.touchState.maxMove = dragDist;
        this.updateJoystickVisuals();
        this.calculateDirection();
    },

    handleTouchEnd: function(e) {
        if (this._pendingRadarTap) {
            for (let i = 0; i < e.changedTouches.length; i++) {
                const t = e.changedTouches[i];
                if (t.identifier === this._pendingRadarTap.id) {
                    const tap = this._pendingRadarTap;
                    this._pendingRadarTap = null;
                    const dist = Math.hypot(t.clientX - tap.x, t.clientY - tap.y);
                    if (dist < 18 && Date.now() - tap.at < 360) {
                        this._skipNextCanvasClick = true;
                        if (typeof this.switchView === 'function') this.switchView('worldmap');
                    }
                    return;
                }
            }
        }
        if(!this.touchState.active) return;
        let touch = null;
        for(let i=0; i<e.changedTouches.length; i++) {
            if(e.changedTouches[i].identifier === this.touchState.id) {
                touch = e.changedTouches[i];
                break;
            }
        }
        if(!touch) return;
        const elapsed = Date.now() - (this.touchState.startTime || 0);
        const isQuickCanvasTap = elapsed < 220 && (this.touchState.maxMove || 0) < 12 &&
            !this.touchState.movedStep && this.touchState.targetId === 'game-canvas';
        this.stopJoystick();
        if (isQuickCanvasTap) {
            this._skipNextCanvasClick = true;
            const tile = this._clientToMapTile(touch.clientX, touch.clientY);
            if (tile) this._startSectorAutoWalk(tile.x, tile.y, tile.isBorderExit ? { exitDx: tile.exitDx, exitDy: tile.exitDy } : undefined);
        }
    },

    stopJoystick: function() {
        if(this.touchState.timer) {
            clearInterval(this.touchState.timer);
            this.touchState.timer = null;
        }
        this.touchState.active = false;
        this.touchState.id = null;
        this.touchState.moveDir = {x:0, y:0};
        this.touchState.stepsTaken = 0;
        this.hideJoystick();
    },

    calculateDirection: function() {
        const dx = this.touchState.currentX - this.touchState.startX;
        const dy = this.touchState.currentY - this.touchState.startY;
        const threshold = 20;
        if (Math.abs(dx) < threshold && Math.abs(dy) < threshold) {
            this.touchState.moveDir = {x:0, y:0};
            return;
        }
        if (Math.abs(dx) > Math.abs(dy)) {
            this.touchState.moveDir = { x: dx > 0 ? 1 : -1, y: 0 };
        } else {
            this.touchState.moveDir = { x: 0, y: dy > 0 ? 1 : -1 };
        }
    },

    processJoystickMovement: function() {
        if (window.CoopInputGuard && window.CoopInputGuard.isLocked()) return;
        if (!Game || !Game.state || Game.state.isGameOver || Game.state.view !== 'map' || Game.state.inDialog || !Game.state.player) {
            this.stopJoystick();
            return;
        }
        if (typeof this.istBlockierendesOverlayOffen === 'function' && this.istBlockierendesOverlayOffen()) {
            this.stopJoystick();
            return;
        }
        const d = this.touchState.moveDir;
        if(d.x !== 0 || d.y !== 0) {
            if ((this.touchState.stepsTaken || 0) >= 5) {
                this.stopJoystick();
                return;
            }
            this.touchState.movedStep = true;
            this.touchState.stepsTaken = (this.touchState.stepsTaken || 0) + 1;
            this.cancelSectorAutoWalk();
            const step = this.resolveMapMoveDirection(d.x, d.y);
            if (window.CoopSession && typeof window.CoopSession.isWalking === 'function' && window.CoopSession.isWalking()) {
                window.CoopSession.move(step.dx, step.dy);
            } else {
                Game.move(step.dx, step.dy);
            }
        }
    },

    showJoystick: function(x, y) {
        if(!this.els.joyBase) this.restoreOverlay();
        if(this.els.joyBase) {
            this.els.joyBase.style.left = (x - 50) + 'px';
            this.els.joyBase.style.top = (y - 50) + 'px';
            this.els.joyBase.style.display = 'block';
        }
        if(this.els.joyStick) {
            this.els.joyStick.style.left = (x - 25) + 'px';
            this.els.joyStick.style.top = (y - 25) + 'px';
            this.els.joyStick.style.display = 'block';
        }
    },

    updateJoystickVisuals: function() {
        if(!this.els.joyBase) return;
        const dx = this.touchState.currentX - this.touchState.startX;
        const dy = this.touchState.currentY - this.touchState.startY;
        const dist = Math.sqrt(dx*dx + dy*dy);
        const maxDist = 40;
        let visualX = dx;
        let visualY = dy;
        if(dist > maxDist) {
            const ratio = maxDist / dist;
            visualX = dx * ratio;
            visualY = dy * ratio;
        }
        this.els.joyStick.style.transform = `translate(${visualX}px, ${visualY}px)`;
    },

    hideJoystick: function() {
        if(this.els.joyBase) this.els.joyBase.style.display = 'none';
        if(this.els.joyStick) {
            this.els.joyStick.style.display = 'none';
            this.els.joyStick.style.transform = 'translate(0px, 0px)';
        }
    },

    get3dControlMode: function() {
        const mode = (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function')
            ? window.PipSettings.get('controls3dMode')
            : 'stick_cam';
        return ['stick_cam', 'autorun_cam', 'tap_cam'].includes(mode) ? mode : 'stick_cam';
    },

    get3dStickDeadzonePx: function() {
        const dz = (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function')
            ? window.PipSettings.get('stickDeadzone3d')
            : 'normal';
        if (typeof dz === 'number' && Number.isFinite(dz)) return Math.max(6, Math.min(24, Math.round(dz)));
        if (dz === 'tight') return 8;
        if (dz === 'wide') return 22;
        return 14;
    },

    cycle3dControlMode: function() {
        const order = ['stick_cam', 'autorun_cam', 'tap_cam'];
        const cur = this.get3dControlMode();
        const next = order[(order.indexOf(cur) + 1) % order.length];
        if (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.set === 'function') {
            window.PipSettings.set('controls3dMode', next);
        }
        this.sync3dTouchControls();
        const labels = {
            stick_cam: '🕹️ Stick + Kamera',
            autorun_cam: '🏃 Lauf-Knopf + Kamera',
            tap_cam: '👆 Feld antippen + Kamera'
        };
        if (typeof this.log === 'function') {
            this.log(`3D-Handysteuerung: ${labels[next] || next}`, 'text-cyan-300');
        }
        if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
            window.PipAudio.play('ui');
        }
        return next;
    },

    isTouchDevice: function() {
        if (this._seenTouchInput) return true;
        if (typeof window === 'undefined') return false;
        if ('ontouchstart' in window) return true;
        if (typeof navigator !== 'undefined' && Number(navigator.maxTouchPoints || 0) > 0) return true;
        if (typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches) return true;
        return false;
    },

    stop3dTouchControls: function() {
        const st = this._touch3dState;
        if (!st) return;
        if (st.timer) {
            clearInterval(st.timer);
            st.timer = null;
        }
        st.stickActive = false;
        st.stickId = null;
        st.dir = { x: 0, y: 0 };
        st.runHeld = false;
        st.autoRun = false;
        if (typeof document !== 'undefined') {
            const knob = document.getElementById('touch-3d-stick-knob');
            if (knob) knob.style.transform = 'translate(0px, 0px)';
            const runBtn = document.getElementById('btn-3d-run');
            if (runBtn) runBtn.classList.remove('active');
            const autoBtn = document.getElementById('btn-3d-autorun');
            if (autoBtn) {
                autoBtn.classList.remove('active');
                autoBtn.textContent = '🔒 AUTO-LAUF';
            }
        }
    },

    _step3dContinuous: function(dx, dy) {
        if (window.CoopInputGuard && window.CoopInputGuard.isLocked()) return false;
        if (!Game || !Game.state || Game.state.isGameOver || Game.state.view !== 'map' || Game.state.inDialog || !Game.state.player) {
            this.stop3dTouchControls();
            return false;
        }
        if (typeof this.istBlockierendesOverlayOffen === 'function' && this.istBlockierendesOverlayOffen()) {
            this.stop3dTouchControls();
            return false;
        }
        if (!dx && !dy) return false;
        this.cancelSectorAutoWalk();
        const step = this.resolveMapMoveDirection(dx, dy);
        if (window.CoopSession && typeof window.CoopSession.isWalking === 'function' && window.CoopSession.isWalking()) {
            window.CoopSession.move(step.dx, step.dy);
        } else {
            Game.move(step.dx, step.dy);
        }
        return true;
    },

    init3dTouchControls: function(stageEl) {
        if (typeof document === 'undefined' || !stageEl) return;
        let root = document.getElementById('touch-3d-controls');
        if (!root || root.parentElement !== stageEl) {
            if (root && root.parentElement) root.parentElement.removeChild(root);
            root = document.createElement('div');
            root.id = 'touch-3d-controls';
            root.className = 'hidden no-joystick';
            root.innerHTML = `
                <div id="touch-3d-stick-pad" class="hidden" aria-label="Bewegungs-Stick">
                    <div id="touch-3d-stick-knob"></div>
                </div>
                <div id="touch-3d-run-panel" class="hidden">
                    <button type="button" id="btn-3d-run" class="touch-3d-action-btn">🏃 LAUFEN</button>
                    <button type="button" id="btn-3d-autorun" class="touch-3d-action-btn">🔒 AUTO-LAUF</button>
                </div>
            `;
            stageEl.appendChild(root);

            if (!this._touch3dState) {
                this._touch3dState = { stickActive: false, stickId: null, dir: { x: 0, y: 0 }, runHeld: false, autoRun: false, timer: null };
            }
            const st = this._touch3dState;
            const ensureLoop = () => {
                if (st.timer) return;
                st.timer = setInterval(() => {
                    if (st.stickActive && (st.dir.x !== 0 || st.dir.y !== 0)) {
                        this._step3dContinuous(st.dir.x, st.dir.y);
                    } else if (st.runHeld || st.autoRun) {
                        this._step3dContinuous(0, -1);
                    } else {
                        clearInterval(st.timer);
                        st.timer = null;
                    }
                }, 205);
            };

            const pad = root.querySelector('#touch-3d-stick-pad');
            const knob = root.querySelector('#touch-3d-stick-knob');
            const updateStickFromEvent = (clientX, clientY) => {
                const rect = pad.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                const dx = clientX - cx;
                const dy = clientY - cy;
                const dist = Math.hypot(dx, dy);
                const maxR = 34;
                const deadzone = this.get3dStickDeadzonePx();
                const ratio = dist > maxR && dist > 0 ? (maxR / dist) : 1;
                if (knob) knob.style.transform = `translate(${dx * ratio}px, ${dy * ratio}px)`;
                const prevX = st.dir.x;
                const prevY = st.dir.y;
                if (dist < deadzone) {
                    st.dir = { x: 0, y: 0 };
                } else if (Math.abs(dx) > Math.abs(dy)) {
                    st.dir = { x: dx > 0 ? 1 : -1, y: 0 };
                } else {
                    st.dir = { x: 0, y: dy > 0 ? 1 : -1 };
                }
                if (pad && pad.dataset) {
                    pad.dataset.dir = st.dir.x > 0 ? 'E' : (st.dir.x < 0 ? 'W' : (st.dir.y > 0 ? 'S' : (st.dir.y < 0 ? 'N' : '')));
                }
                if ((st.dir.x !== prevX || st.dir.y !== prevY) && (st.dir.x !== 0 || st.dir.y !== 0)
                    && typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.vibrate === 'function') {
                    window.PipAudio.vibrate(8);
                }
            };

            if (pad) {
                pad.addEventListener('pointerdown', (e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    this._seenTouchInput = true;
                    st.stickActive = true;
                    st.stickId = e.pointerId;
                    try { pad.setPointerCapture(e.pointerId); } catch (_) {}
                    updateStickFromEvent(e.clientX, e.clientY);
                    if (st.dir.x !== 0 || st.dir.y !== 0) this._step3dContinuous(st.dir.x, st.dir.y);
                    ensureLoop();
                });
                pad.addEventListener('pointermove', (e) => {
                    if (!st.stickActive || e.pointerId !== st.stickId) return;
                    e.stopPropagation();
                    e.preventDefault();
                    updateStickFromEvent(e.clientX, e.clientY);
                });
                const endStick = (e) => {
                    if (!st.stickActive || (e && e.pointerId !== st.stickId)) return;
                    st.stickActive = false;
                    st.stickId = null;
                    st.dir = { x: 0, y: 0 };
                    if (pad.dataset) pad.dataset.dir = '';
                    if (knob) knob.style.transform = 'translate(0px, 0px)';
                };
                pad.addEventListener('pointerup', endStick);
                pad.addEventListener('pointercancel', endStick);
            }

            const runBtn = root.querySelector('#btn-3d-run');
            const autoBtn = root.querySelector('#btn-3d-autorun');
            if (runBtn) {
                const startHold = (e) => {
                    e.stopPropagation();
                    e.preventDefault();
                    this._seenTouchInput = true;
                    st.runHeld = true;
                    runBtn.classList.add('active');
                    this._step3dContinuous(0, -1);
                    ensureLoop();
                };
                const endHold = (e) => {
                    if (e) e.stopPropagation();
                    st.runHeld = false;
                    runBtn.classList.remove('active');
                };
                runBtn.addEventListener('pointerdown', startHold);
                runBtn.addEventListener('pointerup', endHold);
                runBtn.addEventListener('pointercancel', endHold);
                runBtn.addEventListener('pointerleave', endHold);
            }
            if (autoBtn) {
                autoBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    this._seenTouchInput = true;
                    st.autoRun = !st.autoRun;
                    autoBtn.classList.toggle('active', st.autoRun);
                    autoBtn.textContent = st.autoRun ? '⏹ AUTO-STOP' : '🔒 AUTO-LAUF';
                    if (st.autoRun) {
                        this._step3dContinuous(0, -1);
                        ensureLoop();
                    }
                });
            }
        }
        this.sync3dTouchControls();
    },

    sync3dTouchControls: function() {
        if (typeof document === 'undefined') return;
        const mode = this.get3dControlMode();
        const isMap = Boolean(typeof Game !== 'undefined' && Game.state && Game.state.view === 'map' && !Game.state.inDialog && !Game.state.isGameOver);
        const touch = this.isTouchDevice();
        const ctrlBtn = document.getElementById('world3d-ctrl-btn');
        if (ctrlBtn) {
            const labels = { stick_cam: '🕹️ STICK', autorun_cam: '🏃 LAUF', tap_cam: '👆 TIPP' };
            ctrlBtn.textContent = labels[mode] || '🕹️ STICK';
            ctrlBtn.dataset.controls3dMode = mode;
            ctrlBtn.classList.toggle('hidden', !(isMap && touch));
        }
        const root = document.getElementById('touch-3d-controls');
        if (!root) return;
        const showOverlay = isMap && touch && mode !== 'tap_cam';
        root.classList.toggle('hidden', !showOverlay);
        const stickPad = document.getElementById('touch-3d-stick-pad');
        const runPanel = document.getElementById('touch-3d-run-panel');
        if (stickPad) stickPad.classList.toggle('hidden', mode !== 'stick_cam');
        if (runPanel) runPanel.classList.toggle('hidden', mode !== 'autorun_cam');
        if (mode !== 'stick_cam' && mode !== 'autorun_cam') {
            this.stop3dTouchControls();
        }
    },

    toggleMenu: function() {
        if(!this.els.navMenu) return;
        // Verwaistes inDialog-Flag ohne aktives Overlay heilen, wenn der Spieler das Menü öffnet.
        if (typeof Game !== 'undefined' && Game.state && Game.state.inDialog
            && typeof this.getMenuLockReason === 'function' && !this.getMenuLockReason()) {
            const dlg = typeof document !== 'undefined' ? document.getElementById('ui-dialog-overlay') : null;
            const isSystemSubwindow = Boolean(dlg && dlg.style.display !== 'none' && dlg.dataset && dlg.dataset.menuSubwindow === '1');
            if (!isSystemSubwindow) Game.state.inDialog = false;
        }
        const isHidden = this.els.navMenu.classList.contains('hidden');
        if(isHidden) {
            this.menueSeite(false);
            if (typeof this.updateButtonStates === 'function') {
                this.updateButtonStates(typeof Game !== 'undefined' && Game.state ? Game.state.view : undefined);
            }
            this.els.navMenu.classList.remove('hidden');
            this.els.navMenu.style.display = 'flex';
        } else {
            this.els.navMenu.classList.add('hidden');
            this.els.navMenu.style.display = 'none';
            this.menueSeite(false);
        }
        this.focusIndex = -1;
        this.refreshFocusables();
        if (typeof Tutorial !== 'undefined' && Tutorial.offen && !Tutorial.aktionLaeuft && typeof Tutorial.pruefen === 'function') {
            Tutorial.pruefen();
        }
    },

    _isVisibleFocusable: function(el) {
        if (!el || el.disabled) return false;
        if (el.hidden || el.getAttribute('aria-hidden') === 'true') return false;
        if (el.closest('[hidden], .hidden')) return false;
        const closedDetails = el.closest('details:not([open])');
        if (closedDetails && !el.closest('summary')) return false;
        if (el.style && (el.style.display === 'none' || el.style.visibility === 'hidden')) return false;
        if (typeof window !== 'undefined' && typeof window.getComputedStyle === 'function') {
            const st = window.getComputedStyle(el);
            if (st && (st.display === 'none' || st.visibility === 'hidden')) return false;
        }
        return true;
    },

    _getActiveFocusContainer: function() {
        const doc = typeof document !== 'undefined' ? document : null;
        if (!doc) return this.els.view;

        const checkOpen = (id) => {
            const el = doc.getElementById(id);
            if (!el) return null;
            if (el.hidden || el.classList.contains('hidden')) return null;
            if (el.style && el.style.display === 'none') return null;
            return el;
        };

        const overlayIds = [
            'bug-report-overlay',
            'pip-dialog-overlay',
            'nav-eingabe',
            'worldmap-poi-overlay',
            'manual-overlay',
            'patch-notes-overlay',
            'player-list-overlay'
        ];
        for (const id of overlayIds) {
            const ov = checkOpen(id);
            if (ov) return ov;
        }
        if (Game.state && Game.state.inDialog && this.els.dialog && this.els.dialog.style.display !== 'none') {
            return this.els.dialog;
        }
        if (this.els.navMenu && !this.els.navMenu.classList.contains('hidden') && this.els.navMenu.style.display !== 'none') {
            return this.els.navMenu;
        }
        return this.els.view;
    },

    handleCombatKey: function(e) {
        if (typeof Combat === 'undefined') return;
        const k = e.key;
        const isUp = k === 'ArrowUp' || k === 'w' || k === 'W';
        const isDown = k === 'ArrowDown' || k === 's' || k === 'S';
        const isLeft = k === 'ArrowLeft' || k === 'a' || k === 'A';
        const isRight = k === 'ArrowRight' || k === 'd' || k === 'D';
        const isConfirm = k === ' ' || k === 'Enter';

        const len = (Combat.bodyParts && Combat.bodyParts.length) ? Combat.bodyParts.length : 3;
        const doc = typeof document !== 'undefined' ? document : null;
        const secondaryBtns = doc
            ? Array.from(doc.querySelectorAll(
                '#combat-companion-stance button:not([disabled]), #vats-tactical-bar button:not([disabled]), #btn-combat-flee:not([disabled]), #btn-combat-log-toggle:not([disabled])'
            )).filter((el) => this._isVisibleFocusable(el))
            : [];

        if (this._combatFocusEl && (!this._isVisibleFocusable(this._combatFocusEl) || !doc?.contains(this._combatFocusEl))) {
            this._combatFocusEl = null;
        }

        if (isConfirm) {
            if (this._combatFocusEl) {
                this._combatFocusEl.click();
            } else {
                Combat.confirmSelection();
            }
            return;
        }

        if (!isUp && !isDown && !isLeft && !isRight) return;

        // Auf einer der unteren Aktions-Leisten (Stance, Taktik, Flucht, Log)
        if (this._combatFocusEl) {
            const idx = secondaryBtns.indexOf(this._combatFocusEl);
            if (isLeft || isRight) {
                const next = this._pickSpatialCandidate(secondaryBtns, idx, isLeft ? 'left' : 'right');
                if (next >= 0 && secondaryBtns[next]) {
                    this._setCombatSecondaryFocus(secondaryBtns[next]);
                    return;
                }
            }
            if (isUp) {
                const upIdx = this._pickSpatialCandidate(secondaryBtns, idx, 'up', false);
                if (upIdx >= 0 && upIdx !== idx && secondaryBtns[upIdx]) {
                    this._setCombatSecondaryFocus(secondaryBtns[upIdx]);
                } else {
                    this._combatFocusEl = null;
                    Combat.selectPart(Math.max(0, len - 1));
                }
                return;
            }
            if (isDown) {
                const downIdx = this._pickSpatialCandidate(secondaryBtns, idx, 'down', false);
                if (downIdx >= 0 && downIdx !== idx && secondaryBtns[downIdx]) {
                    this._setCombatSecondaryFocus(secondaryBtns[downIdx]);
                } else {
                    this._combatFocusEl = null;
                    Combat.selectPart(0);
                }
                return;
            }
            return;
        }

        // Auf den Körperteil-Zielen (V.A.T.S.)
        if (isLeft) {
            Combat.moveSelection(-1);
        } else if (isRight) {
            Combat.moveSelection(1);
        } else if (isUp) {
            const cur = Number.isInteger(Combat.selectedPart) ? Combat.selectedPart : 0;
            if (cur <= 0 && secondaryBtns.length > 0) {
                this._setCombatSecondaryFocus(secondaryBtns[secondaryBtns.length - 1]);
            } else {
                Combat.moveSelection(-1);
            }
        } else if (isDown) {
            const cur = Number.isInteger(Combat.selectedPart) ? Combat.selectedPart : 0;
            if (cur >= len - 1 && secondaryBtns.length > 0) {
                this._setCombatSecondaryFocus(secondaryBtns[0]);
            } else {
                Combat.moveSelection(1);
            }
        }
    },

    _setCombatSecondaryFocus: function(el) {
        this._combatFocusEl = el || null;
        if (typeof document !== 'undefined') {
            document.querySelectorAll('.key-focus').forEach(node => node.classList.remove('key-focus'));
        }
        if (el) {
            el.classList.add('key-focus');
            if (typeof el.scrollIntoView === 'function') {
                try { el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' }); } catch (_) {}
            }
        }
    },

    _pickSpatialCandidate: function(list, currentIdx, dir, allowWrap = true) {
        if (!Array.isArray(list) || list.length === 0) return -1;
        if (list.length === 1) return 0;
        const cur = currentIdx >= 0 && currentIdx < list.length ? list[currentIdx] : null;
        if (!cur) return (dir === 'up' || dir === 'left') ? list.length - 1 : 0;

        const rects = list.map((el) => {
            if (typeof el.getBoundingClientRect !== 'function') return { left: 0, right: 0, top: 0, bottom: 0, width: 0, height: 0 };
            return el.getBoundingClientRect();
        });
        const hasLayout = rects.some(r => r.width > 0 && r.height > 0);
        if (!hasLayout) {
            const step = (dir === 'up' || dir === 'left') ? -1 : 1;
            const next = currentIdx + step;
            if (next < 0) return allowWrap ? list.length - 1 : -1;
            if (next >= list.length) return allowWrap ? 0 : -1;
            return next;
        }

        const cRect = rects[currentIdx];
        const cx = cRect.left + cRect.width / 2;
        const cy = cRect.top + cRect.height / 2;

        let bestIdx = -1;
        let bestScore = Infinity;

        for (let i = 0; i < list.length; i++) {
            if (i === currentIdx) continue;
            const r = rects[i];
            if (r.width === 0 && r.height === 0) continue;
            const tx = r.left + r.width / 2;
            const ty = r.top + r.height / 2;
            const dx = tx - cx;
            const dy = ty - cy;

            if (dir === 'up' && dy >= -4) continue;
            if (dir === 'down' && dy <= 4) continue;
            if (dir === 'left' && dx >= -4) continue;
            if (dir === 'right' && dx <= 4) continue;

            const primary = (dir === 'up' || dir === 'down') ? Math.abs(dy) : Math.abs(dx);
            const ortho = (dir === 'up' || dir === 'down') ? Math.abs(dx) : Math.abs(dy);
            const score = primary + ortho * 2.2;
            if (score < bestScore) {
                bestScore = score;
                bestIdx = i;
            }
        }

        if (bestIdx !== -1) return bestIdx;
        if (!allowWrap) return -1;
        const fallbackStep = (dir === 'up' || dir === 'left') ? -1 : 1;
        return (currentIdx + fallbackStep + list.length) % list.length;
    },

    refreshFocusables: function() {
        const container = this._getActiveFocusContainer();
        if (!container) return;

        const selector = 'button:not([disabled]), [role="tab"]:not([disabled]), a[href], input[type="checkbox"]:not([disabled]), [data-key-nav]:not([disabled])';
        const candidates = Array.from(container.querySelectorAll(selector));
        this.focusableEls = candidates.filter(el => this._isVisibleFocusable(el));

        if (this.inputMethod === 'touch') {
            this.focusIndex = -1;
        } else {
            if (this.focusIndex >= this.focusableEls.length) this.focusIndex = 0;
            if (this.focusIndex < 0 && this.focusableEls.length > 0) this.focusIndex = 0;
        }

        this.updateFocusVisuals();
    },

    navigateFocus: function(deltaOrDir) {
        if (this.focusableEls.length === 0) this.refreshFocusables();
        if (this.focusableEls.length === 0) return;

        if (typeof deltaOrDir === 'string') {
            if (this.focusIndex === -1) {
                this.focusIndex = (deltaOrDir === 'up' || deltaOrDir === 'left') ? this.focusableEls.length - 1 : 0;
            } else {
                const picked = this._pickSpatialCandidate(this.focusableEls, this.focusIndex, deltaOrDir, true);
                if (picked !== -1) this.focusIndex = picked;
            }
        } else {
            const delta = Number(deltaOrDir) || 0;
            if (this.focusIndex === -1) {
                this.focusIndex = delta > 0 ? 0 : this.focusableEls.length - 1;
            } else {
                this.focusIndex += delta;
            }
            if (this.focusIndex < 0) this.focusIndex = this.focusableEls.length - 1;
            if (this.focusIndex >= this.focusableEls.length) this.focusIndex = 0;
        }

        this.updateFocusVisuals();
    },

    updateFocusVisuals: function() {
        document.querySelectorAll('.key-focus').forEach(el => el.classList.remove('key-focus'));
        if (this.inputMethod === 'key' && this.focusIndex !== -1 && this.focusableEls[this.focusIndex]) {
            const el = this.focusableEls[this.focusIndex];
            el.classList.add('key-focus');
            if (typeof el.scrollIntoView === 'function') {
                try { el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' }); } catch (_) {}
            }
        }
    },

    triggerFocus: function() {
        const container = this._getActiveFocusContainer();
        const active = (typeof document !== 'undefined') ? document.activeElement : null;
        if (this.focusIndex === -1 && active && container && container.contains(active) && this._isVisibleFocusable(active)) {
            active.click();
            return;
        }
        if (this.focusableEls.length === 0 || this.focusIndex < 0 || this.focusIndex >= this.focusableEls.length) {
            this.refreshFocusables();
        }
        const el = this.focusableEls[this.focusIndex];
        if (el && this._isVisibleFocusable(el)) {
            if (typeof el.focus === 'function') {
                try { el.focus({ preventScroll: true }); } catch (_) {}
            }
            el.click();
        }
    }
});
