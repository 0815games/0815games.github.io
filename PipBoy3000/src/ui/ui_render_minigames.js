// [2026-11-24] ui_render_minigames.js - Konsolidierte Minispiel-UI

Object.assign(UI, {

    getMinigameInfo: function(type) {
        let title = "MINIGAME", text = "";

        if(type === 'hacking') {
            title = "TERMINAL HACKING";
            text = "Finde das korrekte Passwort.<br>Match = Anzahl korrekter Buchstaben an der richtigen Position.<br><span class='text-yellow-400'>Bei 0 Versuchen sperrt sich das Terminal.</span>";
        } else if (type === 'lockpicking') {
            title = "SCHLOSS KNACKEN";
            text = "Bewege Maus/Touch oder drücke A / D (Pfeile), um den Dietrich zu platzieren.<br>Drücke LEERTASTE oder 'DREHEN', um das Schloss zu testen.<br><span class='text-yellow-400'>Haarklammern im Rucksack dienen bei Bruch automatisch als Ersatz!</span>";
        } else if (type === 'dice') {
            title = "LEGENDÄRE BEUTE-CHANCE";
            text = "Ein legendäres Monster hat das Würfelspiel freigeschaltet!<br>Würfle eine hohe Augenzahl für starken Loot.<br>Dein Glück (LUC) Attribut gibt einen Bonus auf das Ergebnis.";
        } else if (type === 'defusal') {
            title = "BOMBE ENTSCHÄRFEN";
            text = "Reaktionstest: Drücke LEERTASTE oder 'CUT WIRE', genau wenn der gelbe Balken über dem grünen Bereich ist.<br>Du musst 3 Kabel trennen.<br><span class='text-red-500 animate-pulse'>WARNUNG: Bei Fehler explodiert die Bombe (Schaden + Strahlung)!</span>";
        } else if (type === 'memory') {
            title = "SECURITY OVERRIDE";
            text = "Merk dir die Sequenz! Die Felder leuchten auf. Wiederhole die Reihenfolge danach per Klick oder Ziffern 1–9.<br><span class='text-red-500'>ACHTUNG: Falsche Eingabe löst Abwehrmechanismus aus (Schaden)!</span>";
        } else if (type === 'wiring') {
            title = "SCHALTKREIS-ÜBERBRÜCKUNG";
            text = "Drehe die Leiterbahnen per Klick/Tap (oder Pfeile + LEERTASTE), damit Strom von <span class='text-[#39ff14]'>⚡ IN</span> links oben nach <span class='text-yellow-300'>🔓 OUT</span> rechts unten fließt.<br><span class='text-cyan-300'>INT erhöht das Zug-Budget!</span>";
        } else if (type === 'safecracker') {
            title = "TRESOR-KNACKER";
            text = "Finde den geheimen Zahlencode mit + / - oder Zifferntasten 0–9.<br><span class='text-[#39ff14]'>█ Grün</span> = richtige Stelle • <span class='text-yellow-300'>▓ Gelb</span> = Ziffer im Code an anderer Stelle.<br><span class='text-cyan-300'>PER ≥ 6 liefert Richtungshinweise (▲/▼) &amp; Bonusversuch!</span>";
        }

        return { title, text };
    },

    hasMinigame: function(type) {
        return typeof MiniGames !== 'undefined' && !!MiniGames[type];
    },

    startMinigame: function(type, ...args) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const walkGeneration = window.CoopWalkActionGuard?.generation();
        const walkCurrent = () => !window.CoopWalkActionGuard?.isBlocked() && window.CoopWalkActionGuard?.generation() === walkGeneration;

        if (!this.hasMinigame(type)) {
            if (typeof console !== 'undefined') console.warn(`startMinigame: unbekanntes Minispiel "${type}"`);
            return false;
        }

        const launch = () => {
            if (!walkCurrent()) return;
            MiniGames.active = type;
            if (type !== 'dice') {
                if (typeof Game !== 'undefined' && Game.state) Game.state.view = type;
                if (typeof UI.toggleControls === 'function') UI.toggleControls(false);
            }
            if (typeof MiniGames[type].init === 'function') {
                try { MiniGames[type].init(...args); } catch(e) { console.error(e); }
            }
        };

        if (!Game || !Game.state) {
            launch();
            return true;
        }

        if(!Game.state.tutorialsSeen) Game.state.tutorialsSeen = {};

        setTimeout(() => {
            if (!walkCurrent()) return;
            if(!Game.state.tutorialsSeen[type]) {
                this.showMinigameTutorial(type, () => {
                    if (!walkCurrent()) return;
                    Game.state.tutorialsSeen[type] = true;
                    if (typeof Game.saveGame === 'function') Game.saveGame();
                    launch();
                });
            } else {
                launch();
            }
        }, 50);
        return true;
    },

    showMinigameTutorial: function(type, onConfirm) {
        const info = this.getMinigameInfo(type);

        if(this.els && this.els.dialog) {
            this.els.dialog.style.display = 'flex';
            this.els.dialog.innerHTML = `
                <div class="pip-modal-box text-center pointer-events-auto relative z-[3000] mx-4">
                    <h3 class="pip-title text-2xl mb-3 border-b-2 border-green-700 pb-2">${info.title}</h3>
                    <div class="text-green-300 mb-6 font-mono text-sm leading-relaxed min-h-[80px] flex flex-col items-center justify-center gap-2">
                        <p>${info.text}</p>
                    </div>
                    <div class="flex justify-center">
                        <button type="button" id="btn-tutorial-start" class="action-button w-full font-bold">
                            SYSTEM STARTEN
                        </button>
                    </div>
                </div>
            `;

            const btn = document.getElementById('btn-tutorial-start');
            if(btn) {
                btn.onclick = () => {
                    this.els.dialog.style.display = 'none';
                    this.els.dialog.innerHTML = '';
                    if(onConfirm) onConfirm();
                };
            }
        } else if (typeof window !== 'undefined' && window.PipDialog) {
            window.PipDialog.info({titel: info.title, text: info.text.replace(/<[^>]*>?/gm, "\n"), bestaetigen: 'SYSTEM STARTEN'}).then(() => { if(onConfirm) onConfirm(); });
        } else if (onConfirm) {
            onConfirm();
        }
    },

    stopMinigame: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (typeof MiniGames !== 'undefined' && typeof MiniGames._cleanup === 'function') {
            MiniGames._cleanup();
        } else if (typeof MiniGames !== 'undefined' && MiniGames.defusal && MiniGames.defusal.gameLoop) {
            clearInterval(MiniGames.defusal.gameLoop);
        }

        const wasView = (typeof Game !== 'undefined' && Game.state) ? Game.state.view : null;
        if (typeof MiniGames !== 'undefined') MiniGames.active = null;

        const dice = document.getElementById('dice-overlay');
        if(dice) dice.classList.add('hidden');

        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.unmountScene === 'function') {
            window.World3D.unmountScene();
        }

        if (wasView === 'dice') return;

        if(typeof UI.switchView === 'function') {
            UI.switchView('map');
        } else {
            if(typeof Game !== 'undefined' && Game.state) Game.state.view = 'map';
            if(this.els && this.els.view) this.els.view.innerHTML = '';
        }
    },

    _syncMinigame3dStage: function(type, mgState, hostEl) {
        if (typeof document === 'undefined' || typeof window === 'undefined' || !window.World3D || !window.World3D.isEnabled || !window.World3D.isEnabled()) {
            const existing = document.getElementById('minigame-3d-stage');
            if (existing) existing.classList.add('hidden');
            return;
        }
        const host = typeof hostEl === 'string' ? document.querySelector(hostEl) : hostEl;
        if (!host) return;
        let stage = document.getElementById('minigame-3d-stage');
        if (!stage) {
            stage = document.createElement('div');
            stage.id = 'minigame-3d-stage';
            stage.className = 'w-full max-w-md h-28 sm:h-36 border border-green-700/80 bg-[#020c03] rounded overflow-hidden mx-auto mb-2 shrink-0';
            host.insertBefore(stage, host.firstChild);
        } else if (stage.parentElement !== host) {
            host.insertBefore(stage, host.firstChild);
        }
        stage.classList.remove('hidden');
        if (typeof window.World3D.ensureReadyForScene === 'function') {
            window.World3D.ensureReadyForScene(stage, 'minigame', { minigameType: type, mgState });
        }
    },

    syncPracticeBanner: function() {
        const existing = document.getElementById('minigame-practice-banner');
        const activePractice = typeof MiniGames !== 'undefined' && Boolean(MiniGames.practiceMode);
        if (!activePractice) {
            if (existing) existing.remove();
            return;
        }
        if (existing || !this.els || !this.els.view) return;
        const root = this.els.view.firstElementChild;
        if (!root) return;
        const banner = document.createElement('div');
        banner.id = 'minigame-practice-banner';
        banner.className = 'w-full text-center text-[11px] font-mono font-bold tracking-widest bg-cyan-950/80 border border-cyan-500 text-cyan-200 px-2 py-1 mb-2 shrink-0';
        banner.textContent = '🎓 TRAININGS-SIMULATOR · KEIN SCHADEN & KEIN ITEM-VERBRAUCH';
        root.insertBefore(banner, root.firstChild);
    },

    // --- HACKING ---
    renderHacking: function() {
        const h = MiniGames.hacking;
        if(!h || !this.els || !this.els.view) return;

        if(!document.getElementById('hacking-game-root')) {
            this.els.view.innerHTML = `
                <div id="hacking-game-root" class="w-full h-full flex flex-col p-3 font-mono text-green-500 bg-[#020702] overflow-hidden relative">
                    <div class="flex justify-between items-center border-b-2 border-green-700 mb-2 pb-1">
                        <div>
                            <div class="text-[10px] text-green-600 tracking-[0.2em]">ROBCO INDUSTRIES (TM) TERMLINK</div>
                            <span class="font-bold tracking-wider text-yellow-400">PASSWORT-TERMINAL</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <button type="button" class="border border-green-500 px-2 text-xs hover:bg-green-900" onclick="UI.showMiniGameHelp('hacking')">?</button>
                            <span id="hack-attempts" class="animate-pulse text-yellow-400 text-xs sm:text-sm">VERSUCHE: ${'█ '.repeat(h.attempts)}</span>
                        </div>
                    </div>
                    <div class="flex-grow flex flex-col sm:flex-row gap-4 overflow-hidden relative min-h-0">
                        <div id="hack-words" class="grid grid-cols-1 sm:grid-cols-2 content-start gap-x-4 gap-y-1 text-sm overflow-y-auto flex-1 pr-1"></div>
                        <div class="sm:w-2/5 border-t sm:border-t-0 sm:border-l border-green-900 pt-2 sm:pt-0 sm:pl-3 text-xs overflow-y-auto flex flex-col-reverse min-h-[90px]" id="hack-log">
                            ${h.logs.map(l => `<div>${l}</div>`).join('')}
                        </div>
                    </div>
                    <div class="flex justify-between items-center pt-2 border-t border-green-900/60 mt-2">
                        <span class="text-[11px] text-green-600">&gt; <span class="animate-pulse">_</span></span>
                        <button type="button" class="border border-red-500 text-red-400 px-3 py-1 text-xs hover:bg-red-950" onclick="MiniGames.hacking.end(null)">ABBRECHEN (ESC)</button>
                    </div>
                </div>
            `;
        } else {
            const log = document.getElementById('hack-log');
            if(log) log.innerHTML = h.logs.map(l => `<div>${l}</div>`).join('');
            const attempts = document.getElementById('hack-attempts');
            if(attempts) attempts.textContent = `VERSUCHE: ${'█ '.repeat(Math.max(0, h.attempts))}`;
        }

        const wordContainer = document.getElementById('hack-words');
        if(wordContainer && wordContainer.innerHTML === '') {
            const junk = '!@#$%^&*()_+-=[]{};:,./?';
            const mkNoise = (n) => Array.from({length: n}, () => junk[Math.floor(Math.random() * junk.length)]).join('');
            h.words.forEach((word, idx) => {
                const hex = `0x${(0xF900 + idx * 12).toString(16).toUpperCase().padStart(4, '0')}`;
                const pre = mkNoise(2 + (idx % 3));
                const post = mkNoise(2 + ((idx + 1) % 3));
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = "hack-row text-left flex items-center gap-1";
                btn.innerHTML = `<span class="hack-hex">${hex}</span><span class="opacity-45">${pre}</span><span class="font-bold tracking-wider">${word}</span><span class="opacity-45">${post}</span>`;
                btn.onclick = () => MiniGames.hacking.checkWord(word);
                wordContainer.appendChild(btn);
            });
        }
        this._syncMinigame3dStage('hacking', h, '#hacking-game-root');
        this.syncPracticeBanner();
    },

    // --- LOCKPICKING ---
    renderLockpicking: function(init=false) {
        const lp = MiniGames.lockpicking;
        if (!lp) return;

        if((init || !document.getElementById('lockpicking-root')) && this.els && this.els.view) {
            const diffText = lp.difficulty === 'hard' ? 'SCHWER' : (lp.difficulty === 'medium' ? 'MITTEL' : 'LEICHT');
            this.els.view.innerHTML = `
                <div id="lockpicking-root" class="w-full h-full flex flex-col items-center justify-center bg-black relative select-none p-3">
                    <div class="absolute top-2 left-3 text-xs font-mono text-yellow-400 border border-green-800 bg-black/80 px-2 py-0.5">SCHLOSS: ${diffText}</div>
                    <button type="button" class="absolute top-2 right-3 border border-green-500 text-green-500 px-2 font-bold hover:bg-green-900 z-50" onclick="UI.showMiniGameHelp('lockpicking')">?</button>

                    <div class="lock-container" id="lock-zone">
                        <div class="lock-inner" id="lock-rotator">
                             <div class="lock-center"></div>
                        </div>
                        <div class="bobby-pin" id="bobby-pin"></div>
                        <div class="screwdriver"></div>
                    </div>

                    <div class="w-56 mt-4 font-mono text-xs">
                        <div class="flex justify-between text-green-300 mb-1">
                            <span>DIETRICH</span>
                            <span id="lockpick-health-text">${lp.health}%</span>
                        </div>
                        <div class="w-full h-2 border border-green-700 bg-black overflow-hidden">
                            <div id="lockpick-health-bar" class="h-full bg-[#39ff14] transition-all" style="width:${lp.health}%"></div>
                        </div>
                        <div class="flex justify-between text-[11px] text-cyan-300/90 mt-1.5">
                            <span>🔧 Haarklammern (Ersatz):</span>
                            <span id="lockpick-spare-count" class="font-bold">${typeof lp.getSpareCount === 'function' ? lp.getSpareCount() : 0}</span>
                        </div>
                        <div id="lockpick-spare-notice" class="text-[10px] text-yellow-300 h-4 text-center mt-0.5"></div>
                    </div>

                    <div class="mt-4 text-center text-xs sm:text-sm text-green-300 font-mono">
                        <p class="mb-1">MAUS / TOUCH / A-D: Dietrich drehen</p>
                        <p>LEERTASTE / KNOPF: Schloss testen</p>
                    </div>

                    <div class="flex gap-3 mt-4 items-center">
                        <button type="button" id="btn-pin-left" class="border border-green-600 text-green-300 px-3 py-2 font-mono text-lg hover:bg-green-900/40" aria-label="Dietrich links">◀</button>
                        <button type="button" id="btn-turn-lock" class="border-2 border-yellow-400 bg-yellow-900/30 text-yellow-400 w-40 h-12 text-lg font-bold tracking-widest active:bg-yellow-400 active:text-black hover:bg-yellow-500/20">
                            DREHEN
                        </button>
                        <button type="button" id="btn-pin-right" class="border border-green-600 text-green-300 px-3 py-2 font-mono text-lg hover:bg-green-900/40" aria-label="Dietrich rechts">▶</button>
                    </div>

                    <button type="button" class="absolute bottom-3 right-3 border border-red-500 text-red-400 px-3 py-1 text-xs hover:bg-red-950" onclick="MiniGames.lockpicking.end(null)">ABBRECHEN (ESC)</button>
                </div>
            `;

            const root = document.getElementById('lockpicking-root');
            const btn = document.getElementById('btn-turn-lock');
            const btnLeft = document.getElementById('btn-pin-left');
            const btnRight = document.getElementById('btn-pin-right');

            const tryRotate = (e) => {
                if(e && e.preventDefault) e.preventDefault();
                MiniGames.lockpicking.rotateLock();
            };
            const stopRotate = (e) => {
                if(e && e.preventDefault) e.preventDefault();
                MiniGames.lockpicking.releaseLock();
            };

            if(btn) {
                btn.addEventListener('touchstart', tryRotate);
                btn.addEventListener('touchend', stopRotate);
                btn.addEventListener('mousedown', tryRotate);
                btn.addEventListener('mouseup', stopRotate);
            }
            if(btnLeft) btnLeft.addEventListener('click', () => MiniGames.lockpicking.rotatePin(-8));
            if(btnRight) btnRight.addEventListener('click', () => MiniGames.lockpicking.rotatePin(8));

            const updatePinPosition = (clientX) => {
                 if(MiniGames.active !== 'lockpicking') return;
                 const screenWidth = window.innerWidth || 320;
                 const percentage = Math.max(0, Math.min(1, clientX / screenWidth));
                 const angle = (percentage * 180) - 90;
                 MiniGames.lockpicking.currentAngle = angle;
                 const pin = document.getElementById('bobby-pin');
                 if(pin) pin.style.transform = `rotate(${angle}deg)`;
                 if(window.World3D && window.World3D.isEnabled && window.World3D.isEnabled()) {
                     window.World3D.syncScene('minigame', { minigameType: 'lockpicking', mgState: MiniGames.lockpicking });
                 }
            };

            if(root) {
                root.addEventListener('mousemove', (e) => updatePinPosition(e.clientX));
                root.addEventListener('touchmove', (e) => {
                    if(e.touches && e.touches[0]) updatePinPosition(e.touches[0].clientX);
                }, { passive: true });
            }
        }

        const pin = document.getElementById('bobby-pin');
        const lock = document.getElementById('lock-rotator');
        const hpBar = document.getElementById('lockpick-health-bar');
        const hpText = document.getElementById('lockpick-health-text');
        const spareCount = document.getElementById('lockpick-spare-count');
        const spareNotice = document.getElementById('lockpick-spare-notice');

        if(pin) pin.style.transform = `rotate(${lp.currentAngle}deg)`;
        if(lock) lock.style.transform = `rotate(${lp.lockAngle}deg)`;
        if(hpBar) hpBar.style.width = `${Math.max(0, lp.health)}%`;
        if(hpText) hpText.textContent = `${Math.max(0, lp.health)}%`;
        if(spareCount && typeof lp.getSpareCount === 'function') spareCount.textContent = String(lp.getSpareCount());
        if(spareNotice) spareNotice.textContent = lp.lastSpareNotice || '';
        this._syncMinigame3dStage('lockpicking', lp, '#lockpicking-root');
        this.syncPracticeBanner();
    },

    // --- DICE ---
    renderDice: function(game, finalResult = null) {
        let container = document.getElementById('dice-overlay');
        const mountParent = document.getElementById('main-content') || document.getElementById('view-container') || document.body;

        if(!container) {
            container = document.createElement('div');
            container.id = 'dice-overlay';
            mountParent.appendChild(container);
        } else if (mountParent && container.parentElement !== mountParent) {
            mountParent.appendChild(container);
        }

        container.className = 'unter-header-fenster z-[950] pointer-events-auto bg-black/90';

        const luck = (typeof Game !== 'undefined' && Game.getStat) ? (Game.getStat('LUC') || 1) : 1;
        const bonus = Math.floor(luck / 2);

        let resultHtml = '';
        if (finalResult !== null) {
            resultHtml = `<div class="mt-4 text-3xl font-bold text-green-400 animate-pulse border-2 border-green-500 bg-black/80 p-2">ERGEBNIS: ${finalResult}</div>`;
        }

        const isPractice = Boolean(MiniGames.practiceMode);
        const canAbort = Boolean(!game.rolling && finalResult === null && (isPractice || game.customResolver));

        container.innerHTML = `
            <div class="w-full h-full flex flex-col items-center justify-center p-4 overflow-y-auto">
                <div class="border-4 border-yellow-500 p-6 sm:p-8 bg-[#1a1100] shadow-[0_0_50px_#ffd700] text-center w-full max-w-md relative">
                    ${isPractice ? '<div class="text-[11px] font-mono font-bold tracking-widest bg-cyan-950/90 border border-cyan-500 text-cyan-200 px-2 py-1 mb-3">🎓 TRAININGS-SIMULATOR · OHNE EINSATZ</div>' : ''}
                    <h2 class="text-4xl font-bold text-yellow-400 mb-6 font-vt323 tracking-widest animate-pulse">LEGENDÄRE BEUTE-CHANCE</h2>
                    <div class="flex justify-center gap-4 mb-8">
                        <div class="w-20 h-20 bg-black border-2 border-yellow-600 flex items-center justify-center text-5xl text-yellow-500 font-bold shadow-inner">
                            ${game.d1}
                        </div>
                        <div class="w-20 h-20 bg-black border-2 border-yellow-600 flex items-center justify-center text-5xl text-yellow-500 font-bold shadow-inner">
                            ${game.d2}
                        </div>
                        <div class="w-20 h-20 bg-black border-2 border-yellow-600 flex items-center justify-center text-5xl text-yellow-500 font-bold shadow-inner">
                            ${game.d3 || 1}
                        </div>
                    </div>
                    <div class="text-yellow-200 font-mono text-sm mb-6 bg-black/40 p-2 rounded">
                        Glück (LUC): <span class="text-[#39ff14] font-bold">${luck}</span>
                        <span class="text-gray-400">|</span> Bonus: <span class="text-[#39ff14] font-bold">+${bonus}</span>
                    </div>
                    ${!game.rolling && finalResult === null ?
                        `<button type="button" onclick="MiniGames.dice.roll()" class="w-full py-4 text-2xl font-bold bg-yellow-600 text-black hover:bg-yellow-400 transition-all border-2 border-yellow-400 uppercase tracking-widest shadow-lg cursor-pointer">🎲 WÜRFELN</button>` :
                        `<div class="text-yellow-500 text-xl font-bold h-16 flex items-center justify-center">${finalResult !== null ? (isPractice ? 'Training abgeschlossen!' : 'Loot wird berechnet...') : 'ROLLING...'}</div>`
                    }
                    ${canAbort ? `<button type="button" onclick="MiniGames.dice.abort()" class="mt-3 w-full py-1.5 text-xs border border-red-500 text-red-400 hover:bg-red-950 font-mono cursor-pointer">ABBRECHEN (ESC)</button>` : ''}
                    ${resultHtml}
                </div>
            </div>
        `;
        const diceCard = container.querySelector('.border-4');
        this._syncMinigame3dStage('dice', game, diceCard || container);
    },

    // --- DEFUSAL ---
    renderDefusal: function() {
        const game = MiniGames.defusal;
        if(!game) return;

        if(!document.getElementById('defusal-game-root') && this.els && this.els.view) {
             this.els.view.innerHTML = `
                <div id="defusal-game-root" class="w-full h-full flex flex-col items-center justify-center bg-black p-4 select-none relative font-mono text-green-500">
                    <div class="border-2 border-green-500 bg-[#001100] p-6 w-full max-w-lg shadow-[0_0_20px_#0f0] relative">
                        <div class="flex justify-between items-center border-b border-green-700 pb-2 mb-4">
                            <h2 class="text-2xl font-bold tracking-widest animate-pulse text-red-500">BOMB DEFUSAL</h2>
                            <button type="button" class="border border-green-500 px-2 text-xs hover:bg-green-900" onclick="UI.showMiniGameHelp('defusal')">?</button>
                        </div>

                        <div id="defusal-lights" class="flex justify-center gap-4 mb-6"></div>

                        <div class="w-full h-12 border-2 border-green-500 relative bg-black overflow-hidden mb-6">
                            <div id="defusal-zone" class="absolute top-0 bottom-0 bg-green-500/30 border-x border-green-500"></div>
                            <div id="defusal-cursor" class="absolute top-0 bottom-0 w-1.5 bg-yellow-300 shadow-[0_0_10px_#fde047]"></div>
                        </div>

                        <button type="button" onmousedown="MiniGames.defusal.cutWire()" ontouchstart="event.preventDefault(); MiniGames.defusal.cutWire()"
                            class="w-full py-4 text-xl font-bold bg-red-900/30 border-2 border-red-500 text-red-400 hover:bg-red-500 hover:text-black transition-all uppercase tracking-widest active:scale-95">
                            ✂️ CUT WIRE (LEERTASTE)
                        </button>

                        <button type="button" id="btn-defusal-abort" onclick="MiniGames.defusal.end(null)"
                            class="mt-3 w-full py-1.5 text-xs border border-green-800 text-green-400 hover:border-yellow-500 hover:text-yellow-300">
                            ZURÜCKTRETEN (VOR 1. SCHNITT)
                        </button>
                    </div>

                    <div class="absolute bottom-3 text-xs text-green-500/80 text-center">
                        PER erhöht Breite • AGI senkt Tempo
                    </div>
                </div>
            `;
        }

        const cursor = document.getElementById('defusal-cursor');
        if(cursor) cursor.style.left = game.cursor + '%';

        const zone = document.getElementById('defusal-zone');
        if(zone) {
            zone.style.left = game.zoneStart + '%';
            zone.style.width = game.zoneWidth + '%';
        }

        const abortBtn = document.getElementById('btn-defusal-abort');
        if(abortBtn) abortBtn.classList.toggle('hidden', Boolean(game.hasCut));

        const lightsContainer = document.getElementById('defusal-lights');
        if(lightsContainer) {
            const lightsHtml = [1, 2, 3].map(i => {
                let color = "bg-green-950";
                if (i < game.round) color = "bg-green-500 shadow-[0_0_10px_#0f0]";
                if (i === game.round) color = "bg-red-500 animate-ping";
                return `<div class="w-4 h-4 rounded-full ${color} border border-green-900"></div>`;
            }).join('');

            if(lightsContainer.innerHTML !== lightsHtml) {
                lightsContainer.innerHTML = lightsHtml;
            }
        }
        this._syncMinigame3dStage('defusal', game, '#defusal-game-root');
        this.syncPracticeBanner();
    },

    // --- MEMORY UI ---
    renderMemory: function() {
        const game = MiniGames.memory;
        if(!game) return;

        if(!document.getElementById('memory-game-root') && this.els && this.els.view) {
            this.els.view.innerHTML = `
                <div id="memory-game-root" class="w-full h-full flex flex-col items-center justify-center bg-black p-4 select-none relative font-mono text-green-500">
                    <div class="border-2 border-green-500 bg-[#001100] p-6 shadow-[0_0_25px_#0f0] flex flex-col items-center gap-4">
                        <div class="flex justify-between items-center w-full border-b border-green-700 pb-2 gap-4">
                            <h2 class="text-xl font-bold tracking-widest animate-pulse">SECURITY OVERRIDE</h2>
                            <button type="button" class="border border-green-500 px-2 text-xs hover:bg-green-900" onclick="UI.showMiniGameHelp('memory')">?</button>
                        </div>

                        <div class="grid grid-cols-3 gap-3 bg-black border border-green-900 p-3">
                            ${[0,1,2,3,4,5,6,7,8].map(i => `
                                <button type="button" id="mem-btn-${i}" onclick="MiniGames.memory.input(${i})"
                                    class="w-16 h-16 border-2 border-green-800 bg-black hover:border-green-400 active:bg-green-900 transition-all shadow-inner relative">
                                    <span class="absolute top-0.5 left-1 text-[10px] text-green-700">${i + 1}</span>
                                    <div class="absolute inset-2 bg-green-500 opacity-0 transition-opacity duration-100" id="mem-light-${i}"></div>
                                </button>
                            `).join('')}
                        </div>

                        <div id="mem-status" class="text-center text-xs h-4"></div>

                        <button type="button" onclick="MiniGames.memory.end(null)" class="w-full border border-red-500 text-red-400 py-1 text-xs hover:bg-red-950">
                            ABBRECHEN (ESC)
                        </button>
                    </div>
                </div>
            `;
        }

        const status = document.getElementById('mem-status');
        if(status) {
            status.innerHTML = game.showing
                ? '<span class="text-red-400 animate-pulse">DATEN EMPFANG...</span>'
                : `<span class="text-green-400">EINGABE (${game.playerInput.length} / ${game.sequence.length})</span>`;
        }

        for(let i=0; i<9; i++) {
            const light = document.getElementById(`mem-light-${i}`);
            if(light) {
                if(game.activeCell === i) {
                    light.style.opacity = '1';
                    light.classList.add('shadow-[0_0_15px_#0f0]');
                } else {
                    light.style.opacity = '0';
                    light.classList.remove('shadow-[0_0_15px_#0f0]');
                }
            }
        }
        this._syncMinigame3dStage('memory', game, '#memory-game-root');
        this.syncPracticeBanner();
    },

    // --- WIRING UI ---
    renderWiring: function() {
        const game = MiniGames.wiring;
        if (!game || !this.els || !this.els.view) return;

        if (!document.getElementById('wiring-game-root')) {
            this.els.view.innerHTML = `
                <div id="wiring-game-root" class="w-full h-full flex flex-col items-center justify-center bg-black p-3 select-none relative font-mono text-green-500 overflow-y-auto">
                    <div class="border-2 border-green-500 bg-[#001100] p-4 sm:p-5 w-full max-w-md shadow-[0_0_25px_rgba(57,255,20,0.35)] flex flex-col gap-3">
                        <div class="flex justify-between items-center border-b border-green-800 pb-2 gap-2">
                            <div>
                                <div class="text-[10px] text-cyan-400 tracking-widest">ROBCO SCHALTKASTEN</div>
                                <h2 class="text-lg sm:text-xl font-bold tracking-wider text-[#39ff14]">SCHALTKREIS-ÜBERBRÜCKUNG</h2>
                            </div>
                            <button type="button" class="border border-green-500 px-2 py-0.5 text-xs hover:bg-green-900" onclick="UI.showMiniGameHelp('wiring')">?</button>
                        </div>
                        <div class="flex justify-between items-center text-xs bg-black/70 border border-green-900 px-2.5 py-1.5">
                            <span id="wiring-status" class="text-yellow-300 font-bold">STROM UNTERBROCHEN</span>
                            <span id="wiring-moves" class="text-cyan-300 font-bold">ZÜGE: ${game.movesLeft}</span>
                        </div>
                        <div class="flex items-center justify-center gap-2">
                            <div class="flex flex-col justify-between self-stretch py-2 text-[10px] font-bold text-[#39ff14]">
                                <span>⚡ IN</span>
                                <span></span>
                            </div>
                            <div id="wiring-grid" class="grid gap-1.5 bg-black border border-green-800 p-2"></div>
                            <div class="flex flex-col justify-between self-stretch py-2 text-[10px] font-bold text-yellow-300">
                                <span></span>
                                <span id="wiring-out-badge">🔓 OUT</span>
                            </div>
                        </div>
                        <div class="text-[11px] text-green-400/80 text-center">
                            Tippen / Klicken dreht Leitung um 90° · Pfeile + LEERTASTE
                        </div>
                        <button type="button" onclick="MiniGames.wiring.end(null)" class="w-full border border-red-500 text-red-400 py-1.5 text-xs hover:bg-red-950">
                            ABBRECHEN (ESC)
                        </button>
                    </div>
                </div>
            `;
        }

        const statusEl = document.getElementById('wiring-status');
        const movesEl = document.getElementById('wiring-moves');
        const outBadge = document.getElementById('wiring-out-badge');
        const gridEl = document.getElementById('wiring-grid');

        if (statusEl) {
            statusEl.textContent = game.solved ? '⚡ STROMKREIS GESCHLOSSEN!' : 'STROM UNTERBROCHEN';
            statusEl.className = game.solved ? 'text-[#39ff14] font-bold animate-pulse' : 'text-yellow-300 font-bold';
        }
        if (movesEl) {
            movesEl.textContent = `ZÜGE: ${game.movesLeft}`;
            movesEl.className = game.movesLeft <= 4 ? 'text-red-400 font-bold animate-pulse' : 'text-cyan-300 font-bold';
        }
        if (outBadge) {
            outBadge.className = game.solved ? 'text-[#39ff14] font-bold animate-pulse' : 'text-yellow-300 font-bold';
        }
        if (gridEl) {
            gridEl.style.gridTemplateColumns = `repeat(${game.size}, minmax(0, 1fr))`;
            const cellSize = game.size === 3 ? 'w-16 h-16 sm:w-20 sm:h-20' : 'w-14 h-14 sm:w-16 sm:h-16';
            gridEl.innerHTML = game.grid.map((row, r) => row.map((tile, c) => {
                const ports = game.getPorts(tile);
                const stroke = tile.powered ? '#39ff14' : '#166534';
                const glow = tile.powered ? 'filter:drop-shadow(0 0 4px #39ff14);' : '';
                const isCursor = game.cursorR === r && game.cursorC === c;
                const borderCls = isCursor ? 'border-yellow-400 ring-1 ring-yellow-400/70' : (tile.powered ? 'border-green-500' : 'border-green-900');
                const segs = [
                    ports[0] ? `<line x1="50" y1="50" x2="50" y2="0" stroke="${stroke}" stroke-width="14" stroke-linecap="round"/>` : '',
                    ports[1] ? `<line x1="50" y1="50" x2="100" y2="50" stroke="${stroke}" stroke-width="14" stroke-linecap="round"/>` : '',
                    ports[2] ? `<line x1="50" y1="50" x2="50" y2="100" stroke="${stroke}" stroke-width="14" stroke-linecap="round"/>` : '',
                    ports[3] ? `<line x1="50" y1="50" x2="0" y2="50" stroke="${stroke}" stroke-width="14" stroke-linecap="round"/>` : ''
                ].join('');
                return `
                    <button type="button" data-wire-r="${r}" data-wire-c="${c}"
                        onclick="MiniGames.wiring.rotate(${r}, ${c})"
                        class="${cellSize} border-2 ${borderCls} bg-[#020d03] hover:border-green-400 active:scale-95 transition-all flex items-center justify-center p-1 cursor-pointer"
                        aria-label="Feld ${r + 1},${c + 1} drehen">
                        <svg viewBox="0 0 100 100" class="w-full h-full" style="${glow}">
                            <circle cx="50" cy="50" r="10" fill="${stroke}"/>
                            ${segs}
                        </svg>
                    </button>
                `;
            }).join('')).join('');
        }
        this._syncMinigame3dStage('wiring', game, '#wiring-game-root');
        this.syncPracticeBanner();
    },

    // --- SAFECRACKER UI ---
    renderSafecracker: function() {
        const game = MiniGames.safecracker;
        if (!game || !this.els || !this.els.view) return;

        if (!document.getElementById('safecracker-game-root')) {
            this.els.view.innerHTML = `
                <div id="safecracker-game-root" class="w-full h-full flex flex-col items-center justify-center bg-black p-3 select-none relative font-mono text-green-500 overflow-y-auto">
                    <div class="border-2 border-green-500 bg-[#001100] p-4 sm:p-5 w-full max-w-md shadow-[0_0_25px_rgba(57,255,20,0.35)] flex flex-col gap-3">
                        <div class="flex justify-between items-center border-b border-green-800 pb-2 gap-2">
                            <div>
                                <div class="text-[10px] text-yellow-400 tracking-widest">VAULT-TEC KOMBINATIONSSCHLOSS</div>
                                <h2 class="text-lg sm:text-xl font-bold tracking-wider text-[#39ff14]">TRESOR-KNACKER</h2>
                            </div>
                            <button type="button" class="border border-green-500 px-2 py-0.5 text-xs hover:bg-green-900" onclick="UI.showMiniGameHelp('safecracker')">?</button>
                        </div>
                        <div class="flex justify-between items-center text-xs bg-black/70 border border-green-900 px-2.5 py-1.5">
                            <span class="text-green-300">CODE: ${game.digits} STELLEN</span>
                            <span id="safe-attempts" class="text-yellow-300 font-bold">VERSUCHE: ${game.attempts}</span>
                        </div>
                        <div id="safe-dials" class="flex justify-center gap-3 py-2"></div>
                        <button type="button" id="safe-submit-btn" onclick="MiniGames.safecracker.submit()"
                            class="action-button w-full py-2.5 font-bold tracking-wider text-base">
                            🔓 KOMBINATION TESTEN (ENTER)
                        </button>
                        <div id="safe-history" class="border border-green-900 bg-black/80 p-2 min-h-[84px] max-h-36 overflow-y-auto text-xs space-y-1"></div>
                        <div class="text-[11px] text-green-400/80 text-center">
                            +/- oder Ziffern 0–9 · Pfeile wählen Walze
                        </div>
                        <button type="button" onclick="MiniGames.safecracker.end(null)" class="w-full border border-red-500 text-red-400 py-1.5 text-xs hover:bg-red-950">
                            ABBRECHEN (ESC)
                        </button>
                    </div>
                </div>
            `;
        }

        const attemptsEl = document.getElementById('safe-attempts');
        if (attemptsEl) {
            attemptsEl.textContent = `VERSUCHE: ${game.attempts}`;
            attemptsEl.className = game.attempts <= 2 ? 'text-red-400 font-bold animate-pulse' : 'text-yellow-300 font-bold';
        }

        const dialsEl = document.getElementById('safe-dials');
        if (dialsEl) {
            dialsEl.innerHTML = game.guess.map((val, idx) => {
                const active = game.cursor === idx;
                const borderCls = active ? 'border-yellow-400 shadow-[0_0_12px_rgba(250,204,21,0.35)]' : 'border-green-700';
                return `
                    <div class="flex flex-col items-center gap-1">
                        <button type="button" onclick="MiniGames.safecracker.stepDigit(${idx}, 1)"
                            class="w-12 h-8 border border-green-700 bg-green-950/40 hover:bg-green-900 text-[#39ff14] font-bold text-lg leading-none" aria-label="Walze ${idx + 1} hoch">+</button>
                        <button type="button" onclick="MiniGames.safecracker.selectDial(${idx})"
                            class="w-12 h-14 border-2 ${borderCls} bg-black text-3xl font-bold font-vt323 text-[#39ff14] flex items-center justify-center">${val}</button>
                        <button type="button" onclick="MiniGames.safecracker.stepDigit(${idx}, -1)"
                            class="w-12 h-8 border border-green-700 bg-green-950/40 hover:bg-green-900 text-[#39ff14] font-bold text-lg leading-none" aria-label="Walze ${idx + 1} runter">-</button>
                    </div>
                `;
            }).join('');
        }

        const histEl = document.getElementById('safe-history');
        if (histEl) {
            if (!game.history || game.history.length === 0) {
                histEl.innerHTML = '<div class="text-green-600 text-center py-2">Noch kein Code getestet.</div>';
            } else {
                histEl.innerHTML = game.history.map(entry => {
                    const cells = entry.guess.map((d, i) => {
                        const m = entry.marks[i];
                        const cls = m === 'exact'
                            ? 'bg-green-900/70 border-[#39ff14] text-[#39ff14]'
                            : (m === 'misplaced' ? 'bg-yellow-900/50 border-yellow-400 text-yellow-300' : 'bg-black border-green-950 text-gray-500');
                        return `<span class="inline-block w-6 text-center border ${cls} font-bold">${d}</span>`;
                    }).join(' ');
                    const hintHtml = entry.hint ? `<span class="text-cyan-300 text-[10px]">${entry.hint}</span>` : '';
                    return `<div class="flex items-center justify-between gap-2 border-b border-green-950/70 pb-1">
                        <div class="flex items-center gap-1">${cells}</div>
                        <div class="flex items-center gap-2 text-[11px]">
                            <span class="text-[#39ff14]">█${entry.exact}</span>
                            <span class="text-yellow-300">▓${entry.misplaced}</span>
                            ${hintHtml}
                        </div>
                    </div>`;
                }).join('');
            }
        }
        this._syncMinigame3dStage('safecracker', game, '#safecracker-game-root');
        this.syncPracticeBanner();
    },

    showMiniGameHelp: function(type) {
        const info = this.getMinigameInfo(type);

        if (typeof this.showInfoDialog === 'function') {
            this.showInfoDialog(info.title, info.text);
        } else if (typeof window !== 'undefined' && window.PipDialog) {
            window.PipDialog.info({titel: info.title, text: info.text.replace(/<[^>]*>?/gm, '')});
        }
    },

    MINIGAME_TRAINING_CATALOG: [
        { id: 'lockpicking', icon: '🔓', name: 'Schlossknacken', where: 'Supermarkt-Rolltor (S) & Truhen' },
        { id: 'hacking', icon: '💻', name: 'Terminal-Hacking', where: 'Militärbunker (A), Terminals & Geisterstadt' },
        { id: 'wiring', icon: '⚡', name: 'Schaltkreis-Überbrückung', where: 'Funkturm (K), Relais & Stahl-Zitadelle' },
        { id: 'safecracker', icon: '🔢', name: 'Tresor-Knacker', where: 'Tresor-Truhen & Vault-Safes' },
        { id: 'defusal', icon: '💣', name: 'Bombe entschärfen', where: 'Raider-Lager (R), Bomben-Truhen & Ventile' },
        { id: 'memory', icon: '🧠', name: 'Security Override', where: 'Sicherheits-Truhen & Speziallager' },
        { id: 'dice', icon: '🎲', name: 'Würfelspiel', where: 'Rusty Springs Saloon & Legendäre Beute' }
    ],

    startMinigamePractice: function(type, opts = {}) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!this.hasMinigame(type)) return false;

        if (this.els && this.els.dialog) {
            this.els.dialog.style.display = 'none';
            this.els.dialog.innerHTML = '';
        }
        if (typeof Game !== 'undefined' && Game.state) {
            Game.state.inDialog = false;
            if (!Game.state.minigameTrained) Game.state.minigameTrained = {};
        }

        const tutorialWarOffen = Boolean(typeof window !== 'undefined' && window.Tutorial && window.Tutorial.offen);
        if (tutorialWarOffen && typeof window.Tutorial.ausblenden === 'function') {
            window.Tutorial.ausblenden();
        }

        const reopenTrainer = Boolean(opts && opts.reopenTrainer);
        const fromTutorial = Boolean(opts && opts.fromTutorial);
        const onDone = (opts && typeof opts.onDone === 'function') ? opts.onDone : null;

        MiniGames.practiceMode = true;
        MiniGames._practiceExit = (res) => {
            if (typeof Game !== 'undefined' && Game.state) {
                if (!Game.state.minigameTrained) Game.state.minigameTrained = {};
                Game.state.minigameTrained[type] = true;
                if (typeof Game.saveGame === 'function') Game.saveGame();
            }
            const info = UI.getMinigameInfo(type);
            if (typeof UI.log === 'function') {
                UI.log(`🎓 Training '${info.title}' beendet (${res && res.success === true ? 'geschafft' : 'geübt'}).`, 'text-cyan-300');
            }
            if ((tutorialWarOffen || fromTutorial) && typeof window !== 'undefined' && window.Tutorial) {
                if (Game?.state?.tutorial === 'laeuft') {
                    window.Tutorial.vielleichtStarten();
                    if (typeof window.Tutorial.pruefen === 'function') window.Tutorial.pruefen();
                }
            } else if (reopenTrainer) {
                setTimeout(() => UI.openMinigameTrainer(opts), 30);
            }
            if (onDone) onDone(res);
        };

        const started = type === 'dice'
            ? this.startMinigame('dice', null, { customResolver: true })
            : this.startMinigame(type, () => {}, () => {}, 1);

        if (!started) {
            MiniGames.practiceMode = false;
            MiniGames._practiceExit = null;
            return false;
        }
        return true;
    },

    openMinigameTrainer: function(opts = {}) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        const overlay = typeof this.restoreOverlay === 'function' ? this.restoreOverlay() : this.els?.dialog;
        if (!overlay) return false;

        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        if (typeof this._trapEscKey === 'function') this._trapEscKey();
        if (typeof Game !== 'undefined' && Game.state) {
            Game.state.inDialog = true;
            if (!Game.state.minigameTrained) Game.state.minigameTrained = {};
        }

        const trained = (typeof Game !== 'undefined' && Game.state && Game.state.minigameTrained) || {};
        const catalog = this.MINIGAME_TRAINING_CATALOG || [];
        const trainedCount = catalog.filter(m => Boolean(trained[m.id])).length;
        const fromTutorial = Boolean(opts && opts.fromTutorial);

        const box = document.createElement('div');
        box.id = 'minigame-trainer-modal';
        box.className = 'bg-black border-2 border-green-500 p-4 sm:p-5 shadow-[0_0_25px_rgba(57,255,20,0.4)] max-w-lg w-full max-h-[85vh] overflow-y-auto overflow-x-hidden overscroll-contain box-border pointer-events-auto font-mono';
        box.style.touchAction = 'pan-y';
        box.onclick = (e) => e.stopPropagation();

        const rowsHtml = catalog.map(m => {
            const done = Boolean(trained[m.id]);
            return `
                <div class="flex items-center justify-between gap-2 w-full min-w-0 border ${done ? 'border-green-500 bg-green-950/30' : 'border-green-900 bg-black/80'} p-2.5 overflow-hidden">
                    <div class="flex-1 min-w-0 text-left overflow-hidden">
                        <div class="flex items-center gap-2 text-sm font-bold ${done ? 'text-[#39ff14]' : 'text-green-200'} min-w-0">
                            <span class="shrink-0">${m.icon}</span>
                            <span class="truncate">${m.name}</span>
                            ${done ? '<span class="text-[10px] px-1.5 py-0.5 bg-green-900/70 border border-green-500 text-[#39ff14] shrink-0">✔ GEÜBT</span>' : ''}
                        </div>
                        <div class="text-[11px] text-green-400/80 truncate mt-0.5">${m.where}</div>
                    </div>
                    <button type="button" data-train-game="${m.id}" class="action-button text-xs px-3 py-1.5 shrink-0 font-bold">
                        ÜBEN
                    </button>
                </div>`;
        }).join('');

        box.innerHTML = `
            <div class="flex items-center justify-between border-b border-green-700 pb-2 mb-3 gap-2">
                <div>
                    <div class="text-[10px] text-cyan-400 tracking-widest">VAULT-TEC SIMULATOR</div>
                    <h3 class="text-xl font-bold text-[#39ff14] tracking-wider">🎮 MINISPIEL-TRAINING</h3>
                </div>
                <span class="text-xs px-2 py-0.5 border border-cyan-700 text-cyan-300 font-bold">${trainedCount}/${catalog.length} GEÜBT</span>
            </div>
            <p class="text-xs text-green-200 mb-3 leading-relaxed text-left">
                Trainiere alle 7 Minispiele risikofrei — kein Verlust von Haarklammern, TP oder Kronkorken. Im Ödland findest du sie an verschlossenen Türen (<span class="text-yellow-300">S/A/K/R</span>), Truhen und in Städten.
            </p>
            <div class="flex flex-col gap-2 mb-4">
                ${rowsHtml}
            </div>
            <button type="button" id="btn-close-minigame-trainer" class="action-button w-full py-2 font-bold border-green-700 text-green-300">
                SCHLIESSEN (ESC)
            </button>
        `;

        overlay.appendChild(box);

        box.querySelectorAll('[data-train-game]').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-train-game');
                this.startMinigamePractice(id, {
                    fromTutorial,
                    reopenTrainer: !fromTutorial
                });
            });
        });

        const closeBtn = box.querySelector('#btn-close-minigame-trainer');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                if (typeof this.leaveDialog === 'function') this.leaveDialog();
                else {
                    overlay.style.display = 'none';
                    overlay.innerHTML = '';
                    if (Game?.state) Game.state.inDialog = false;
                }
            });
        }
        return true;
    }
});
