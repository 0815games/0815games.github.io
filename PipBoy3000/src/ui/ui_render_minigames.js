// [2026-11-24] ui_render_minigames.js - Konsolidierte Minispiel-UI

Object.assign(UI, {

    getMinigameInfo: function(type) {
        let title = "MINIGAME", text = "";

        if(type === 'hacking') {
            title = "TERMINAL HACKING";
            text = "Finde das korrekte Passwort.<br>Match = Anzahl korrekter Buchstaben an der richtigen Position.<br><span class='text-yellow-400'>Bei 0 Versuchen sperrt sich das Terminal.</span>";
        } else if (type === 'lockpicking') {
            title = "SCHLOSS KNACKEN";
            text = "Bewege Maus/Touch oder drücke A / D (Pfeile), um den Dietrich zu platzieren.<br>Drücke LEERTASTE oder 'DREHEN', um das Schloss zu testen.<br><span class='text-yellow-400'>Dietrich bricht ab, wenn die Haltbarkeit auf 0% fällt!</span>";
        } else if (type === 'dice') {
            title = "LEGENDÄRE BEUTE-CHANCE";
            text = "Ein legendäres Monster hat das Würfelspiel freigeschaltet!<br>Würfle eine hohe Augenzahl für starken Loot.<br>Dein Glück (LUC) Attribut gibt einen Bonus auf das Ergebnis.";
        } else if (type === 'defusal') {
            title = "BOMBE ENTSCHÄRFEN";
            text = "Reaktionstest: Drücke LEERTASTE oder 'CUT WIRE', genau wenn der gelbe Balken über dem grünen Bereich ist.<br>Du musst 3 Kabel trennen.<br><span class='text-red-500 animate-pulse'>WARNUNG: Bei Fehler explodiert die Bombe (Schaden + Strahlung)!</span>";
        } else if (type === 'memory') {
            title = "SECURITY OVERRIDE";
            text = "Merk dir die Sequenz! Die Felder leuchten auf. Wiederhole die Reihenfolge danach per Klick oder Ziffern 1–9.<br><span class='text-red-500'>ACHTUNG: Falsche Eingabe löst Abwehrmechanismus aus (Schaden)!</span>";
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

        if (wasView === 'dice') return;

        if(typeof UI.switchView === 'function') {
            UI.switchView('map');
        } else {
            if(typeof Game !== 'undefined' && Game.state) Game.state.view = 'map';
            if(this.els && this.els.view) this.els.view.innerHTML = '';
        }
    },

    renderMinigame: function() {
       if (typeof MiniGames === 'undefined' || !MiniGames.active) return;

       if (MiniGames.active === 'hacking') UI.renderHacking();
       if (MiniGames.active === 'lockpicking') UI.renderLockpicking();
       if (MiniGames.active === 'defusal') UI.renderDefusal();
       if (MiniGames.active === 'memory') UI.renderMemory();
    },

    // --- HACKING ---
    renderHacking: function() {
        const h = MiniGames.hacking;
        if(!h || !this.els || !this.els.view) return;

        if(!document.getElementById('hacking-game-root')) {
            this.els.view.innerHTML = `
                <div id="hacking-game-root" class="w-full h-full flex flex-col p-3 font-mono text-green-500 bg-black overflow-hidden relative">
                    <div class="flex justify-between items-center border-b border-green-500 mb-2 pb-1">
                        <span class="font-bold tracking-wider">ROBCO TERM-LINK</span>
                        <div class="flex items-center gap-2">
                            <button type="button" class="border border-green-500 px-2 text-xs hover:bg-green-900" onclick="UI.showMiniGameHelp('hacking')">?</button>
                            <span id="hack-attempts" class="animate-pulse text-yellow-400 text-xs sm:text-sm">VERSUCHE: ${'█ '.repeat(h.attempts)}</span>
                        </div>
                    </div>
                    <div class="flex-grow flex flex-col sm:flex-row gap-4 overflow-hidden relative min-h-0">
                        <div id="hack-words" class="flex flex-col flex-wrap content-start gap-x-6 gap-y-1 text-sm overflow-y-auto flex-1"></div>
                        <div class="sm:w-2/5 border-t sm:border-t-0 sm:border-l border-green-900 pt-2 sm:pt-0 sm:pl-3 text-xs overflow-y-auto flex flex-col-reverse min-h-[90px]" id="hack-log">
                            ${h.logs.map(l => `<div>${l}</div>`).join('')}
                        </div>
                    </div>
                    <div class="flex justify-end pt-2 border-t border-green-900/60 mt-2">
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
            h.words.forEach(word => {
                const hex = `0x${Math.floor(Math.random()*65535).toString(16).toUpperCase().padStart(4, '0')}`;
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = "hack-row text-left";
                btn.innerHTML = `<span class="hack-hex">${hex}</span> ${word}`;
                btn.onclick = () => MiniGames.hacking.checkWord(word);
                wordContainer.appendChild(btn);
            });
        }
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

                    <div class="w-48 mt-4 font-mono text-xs">
                        <div class="flex justify-between text-green-300 mb-1">
                            <span>DIETRICH</span>
                            <span id="lockpick-health-text">${lp.health}%</span>
                        </div>
                        <div class="w-full h-2 border border-green-700 bg-black overflow-hidden">
                            <div id="lockpick-health-bar" class="h-full bg-[#39ff14] transition-all" style="width:${lp.health}%"></div>
                        </div>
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

        if(pin) pin.style.transform = `rotate(${lp.currentAngle}deg)`;
        if(lock) lock.style.transform = `rotate(${lp.lockAngle}deg)`;
        if(hpBar) hpBar.style.width = `${Math.max(0, lp.health)}%`;
        if(hpText) hpText.textContent = `${Math.max(0, lp.health)}%`;
    },

    // --- DICE ---
    renderDice: function(game, finalResult = null) {
        let container = document.getElementById('dice-overlay');

        if(!container) {
            container = document.createElement('div');
            container.id = 'dice-overlay';
            container.className = 'hidden fixed inset-0 z-[2000] pointer-events-auto';
            document.body.appendChild(container);
        }

        container.classList.remove('hidden');

        const luck = (typeof Game !== 'undefined' && Game.getStat) ? (Game.getStat('LUC') || 1) : 1;
        const bonus = Math.floor(luck / 2);

        let resultHtml = '';
        if (finalResult !== null) {
            resultHtml = `<div class="mt-4 text-3xl font-bold text-green-400 animate-pulse border-2 border-green-500 bg-black/80 p-2">ERGEBNIS: ${finalResult}</div>`;
        }

        container.innerHTML = `
            <div class="fixed inset-0 z-[2000] bg-black/90 flex flex-col items-center justify-center p-6">
                <div class="border-4 border-yellow-500 p-8 bg-[#1a1100] shadow-[0_0_50px_#ffd700] text-center w-full max-w-md relative">
                    <h2 class="text-4xl font-bold text-yellow-400 mb-6 font-vt323 tracking-widest animate-pulse">WASTELAND GAMBLE</h2>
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
                        `<div class="text-yellow-500 text-xl font-bold h-16 flex items-center justify-center">${finalResult !== null ? 'Loot wird berechnet...' : 'ROLLING...'}</div>`
                    }
                    ${resultHtml}
                </div>
            </div>
        `;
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
    },

    showMiniGameHelp: function(type) {
        const info = this.getMinigameInfo(type);

        if (typeof this.showInfoDialog === 'function') {
            this.showInfoDialog(info.title, info.text);
        } else if (typeof window !== 'undefined' && window.PipDialog) {
            window.PipDialog.info({titel: info.title, text: info.text.replace(/<[^>]*>?/gm, '')});
        }
    }
});
