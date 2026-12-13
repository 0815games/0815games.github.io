// [2026-01-17 22:00:00] ui_input.js - Fix: Removed Access to Deleted Name Input

Object.assign(UI, {
    
    touchState: {
        active: false, id: null, startX: 0, startY: 0, currentX: 0, currentY: 0, moveDir: { x: 0, y: 0 }, timer: null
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
                    const hardcoreMode = Boolean(this.els.chkHardcoreMode && this.els.chkHardcoreMode.checked);
                    this.els.newCharOverlay.classList.add('hidden');
                    this.startGame(null, this.selectedSlot, name, { hardcoreMode });
                    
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
        if (this.els.btnCharSelectAction) this.els.btnCharSelectAction.onclick = () => this.triggerCharSlot();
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
                const snapshot = await Network.db.ref('saves/' + Network.myId).once('value');
                const saves = snapshot.val() || {};
                for (const key of Object.keys(saves)) if (saves[key] && saves[key]._deleted) delete saves[key];
                this.renderCharacterSelection(saves);
            };
        }

        // --- ALLGEMEINE CONTROLS ---
        if(this.els.btnSave) this.els.btnSave.onclick = () => this.handleSaveClick();
        if(this.els.btnMenuSave) this.els.btnMenuSave.onclick = () => this.handleSaveClick();
        if(this.els.btnLogout) this.els.btnLogout.onclick = () => this.logout('MANUELL AUSGELOGGT');
        if(this.els.btnReset) this.els.btnReset.onclick = () => this.handleReset();
        if(this.els.btnConfirmReset) this.els.btnConfirmReset.onclick = () => this.confirmReset();
        if(this.els.btnCancelReset) this.els.btnCancelReset.onclick = () => this.cancelReset();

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
                if(view === 'char') this.charTab = 'status'; 
                // switchView schließt das Menü bereits über schliesseMenueUndUnterfenster.
                this.switchView(view);
            };
        }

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
                if (!this.els.navMenu.contains(e.target) && e.target !== this.els.btnMenu) {
                    this.toggleMenu();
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
                if (Game.state && !['map', 'combat', 'hacking', 'lockpicking', 'defusal', 'memory', 'wiring', 'safecracker'].includes(Game.state.view)) {
                     if (Game.state.view === 'city') { Game.leaveCity(); return; }
                     this.switchView('map');
                }
            });
        }

        if(this.els.playerCount) this.els.playerCount.onclick = () => this.togglePlayerList();
        if(this.els.btnInv) this.els.btnInv.onclick = () => this.toggleView('inventory');
        if(this.els.btnWiki) this.els.btnWiki.onclick = () => this.toggleView('wiki');
        if(this.els.btnMap) this.els.btnMap.onclick = () => this.toggleView('worldmap');
        if(this.els.btnChar) this.els.btnChar.onclick = () => { this.charTab = 'status'; this.toggleView('char'); };
        if(this.els.btnQuests) this.els.btnQuests.onclick = () => this.toggleView('quests');
        if(this.els.btnSpawnRandom) this.els.btnSpawnRandom.onclick = () => this.selectSpawn(null);

        const btnDpad = document.getElementById('btn-toggle-dpad');
        if(btnDpad) btnDpad.onclick = () => {
            const dpad = document.getElementById('dpad-overlay');
            if(dpad) dpad.classList.toggle('hidden');
        };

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
             if (Game.state?.view === 'lockpicking') {
                if ([' ', 'ArrowUp', 'w', 'Enter'].includes(e.key)) MiniGames.lockpicking.releaseLock();
            }
        });
    },

    handleKeyDown: function(e) {
        if (window.CoopInputGuard && window.CoopInputGuard.isLocked()) return;
        if (document.getElementById('vault-anim-layer')) return;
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
            if(['w', 'ArrowUp'].includes(e.key)) moveFn(0, -1);
            else if(['s', 'ArrowDown'].includes(e.key)) moveFn(0, 1);
            else if(['a', 'ArrowLeft'].includes(e.key)) moveFn(-1, 0);
            else if(['d', 'ArrowRight'].includes(e.key)) moveFn(1, 0);
            if (coopWalking) return;
            
            const k = e.key.toLowerCase();
            if(k === 'i') this.switchView('inventory');
            else if(k === 'c') { this.charTab = 'status'; this.switchView('char'); }
            else if(k === 'm') this.switchView('map');
            else if(k === 'j') this.switchView('quests');
        }
    },
    
    // --- TOUCH JOYSTICK ---
    handleTouchStart: function(e) {
        if (window.CoopInputGuard && window.CoopInputGuard.isLocked()) return;
        if(e.target.tagName === 'BUTTON' || e.target.closest('button') || e.target.closest('.no-joystick') || e.target.closest('#val-sector-display') || e.target.closest('[data-coop-interactive]') || e.target.closest('.coop-sector-lab')) return;
        if(!Game.state || Game.state.view !== 'map' || Game.state.inDialog || this.touchState.active) return;
        if (typeof this.istBlockierendesOverlayOffen === 'function' && this.istBlockierendesOverlayOffen()) return;
        const touch = e.changedTouches[0];
        Object.assign(this.touchState, {
            active: true, id: touch.identifier, startX: touch.clientX, startY: touch.clientY,
            currentX: touch.clientX, currentY: touch.clientY, moveDir: {x:0, y:0}
        });
        this.showJoystick(touch.clientX, touch.clientY);
        if(this.touchState.timer) clearInterval(this.touchState.timer);
        this.touchState.timer = setInterval(() => this.processJoystickMovement(), 150);
    },

    handleTouchMove: function(e) {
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
        this.updateJoystickVisuals();
        this.calculateDirection();
    },

    handleTouchEnd: function(e) {
        if(!this.touchState.active) return;
        let found = false;
        for(let i=0; i<e.changedTouches.length; i++) {
            if(e.changedTouches[i].identifier === this.touchState.id) {
                found = true;
                break;
            }
        }
        if(!found) return;
        this.stopJoystick();
    },

    stopJoystick: function() {
        if(this.touchState.timer) {
            clearInterval(this.touchState.timer);
            this.touchState.timer = null;
        }
        this.touchState.active = false;
        this.touchState.id = null;
        this.touchState.moveDir = {x:0, y:0};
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
        if (typeof this.istBlockierendesOverlayOffen === 'function' && this.istBlockierendesOverlayOffen()) {
            this.stopJoystick();
            return;
        }
        const d = this.touchState.moveDir;
        if(d.x !== 0 || d.y !== 0) {
            if (window.CoopSession && typeof window.CoopSession.isWalking === 'function' && window.CoopSession.isWalking()) {
                window.CoopSession.move(d.x, d.y);
            } else {
                Game.move(d.x, d.y);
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

    toggleMenu: function() {
        if(!this.els.navMenu) return;
        const isHidden = this.els.navMenu.classList.contains('hidden');
        if(isHidden) {
            this.menueSeite(false);
            this.els.navMenu.classList.remove('hidden');
            this.els.navMenu.style.display = 'flex';
        } else {
            this.els.navMenu.classList.add('hidden');
            this.els.navMenu.style.display = 'none';
            this.menueSeite(false);
        }
        this.focusIndex = -1;
        this.refreshFocusables();
    },

    _isVisibleFocusable: function(el) {
        if (!el || el.disabled) return false;
        if (el.hidden || el.getAttribute('aria-hidden') === 'true') return false;
        if (el.closest('[hidden], .hidden')) return false;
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
            'changelog-overlay',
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
