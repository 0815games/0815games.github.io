// [2026-11-24] data_minigames.js - Konsolidierte Minispiele mit einheitlichem Lebenszyklus

window.MiniGames = {
    active: null,
    practiceMode: false,
    _practiceExit: null,

    _cleanup: function() {
        if (this.defusal && this.defusal.gameLoop) {
            clearInterval(this.defusal.gameLoop);
            this.defusal.gameLoop = null;
        }
        if (this.defusal) this.defusal.isRunning = false;

        if (this.dice && this.dice._rollInterval) {
            clearInterval(this.dice._rollInterval);
            this.dice._rollInterval = null;
        }
        if (this.dice && this.dice._doneTimer) {
            clearTimeout(this.dice._doneTimer);
            this.dice._doneTimer = null;
        }
        if (this.dice) this.dice.rolling = false;

        if (this.hacking && this.hacking._endTimer) {
            clearTimeout(this.hacking._endTimer);
            this.hacking._endTimer = null;
        }
        if (this.lockpicking && this.lockpicking._endTimer) {
            clearTimeout(this.lockpicking._endTimer);
            this.lockpicking._endTimer = null;
        }
        if (this.memory) {
            if (this.memory._playTimer) {
                clearInterval(this.memory._playTimer);
                this.memory._playTimer = null;
            }
            if (this.memory._startTimer) {
                clearTimeout(this.memory._startTimer);
                this.memory._startTimer = null;
            }
            if (this.memory._endTimer) {
                clearTimeout(this.memory._endTimer);
                this.memory._endTimer = null;
            }
            if (Array.isArray(this.memory._stepTimers)) {
                this.memory._stepTimers.forEach(t => clearTimeout(t));
                this.memory._stepTimers = [];
            }
            this.memory.showing = false;
            this.memory.activeCell = null;
        }
        if (this.wiring && this.wiring._endTimer) {
            clearTimeout(this.wiring._endTimer);
            this.wiring._endTimer = null;
        }
        if (this.safecracker && this.safecracker._endTimer) {
            clearTimeout(this.safecracker._endTimer);
            this.safecracker._endTimer = null;
        }
    },

    _complete: function({ success = null, onSuccess = null, onFail = null, delay = 0 } = {}) {
        const rueckruf = success === true ? onSuccess : (success === false ? onFail : null);
        const wasPractice = Boolean(this.practiceMode);
        const practiceExit = this._practiceExit;
        const practiceType = this.active;
        const finishNow = () => {
            this.practiceMode = false;
            this._practiceExit = null;
            this._cleanup();
            if (typeof UI !== 'undefined' && typeof UI.stopMinigame === 'function') {
                UI.stopMinigame();
            }
            if (success === null && typeof Game !== 'undefined' && Game.state) {
                Game.state.inDialog = false;
            }
            if (typeof rueckruf === 'function') {
                rueckruf();
            }
            if (wasPractice && typeof practiceExit === 'function') {
                practiceExit({ type: practiceType, success });
            }
        };

        const effectiveDelay = (wasPractice && delay > 250) ? 250 : delay;
        if (effectiveDelay > 0 && success !== null) {
            return setTimeout(finishNow, effectiveDelay);
        }
        finishNow();
        return null;
    },

    // --- HACKING ---
    hacking: {
        words: [], password: "", wordLen: 4, attempts: 4, logs: [],
        onSuccess: null, onFail: null, _done: false, _endTimer: null,

        init: function(onSuccess, onFail, diff = 1) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            MiniGames._cleanup();
            this.onSuccess = (typeof onSuccess === 'function') ? onSuccess : null;
            this.onFail = (typeof onFail === 'function') ? onFail : null;
            this._done = false;
            this._endTimer = null;

            const int = (typeof Game !== 'undefined' && Game.getStat) ? (Game.getStat('INT') || 1) : 5;
            const diffNum = Math.max(1, Number(diff) || 1);
            const targetCount = Math.max(4, Math.min(12, 11 + Math.floor(diffNum / 3) - Math.min(7, int)));

            const dataWords = (typeof window !== 'undefined' && window.GameData && window.GameData.hackWords) || {};
            const pool = diffNum >= 7 && Array.isArray(dataWords.hard)
                ? dataWords.hard
                : (diffNum >= 4 && Array.isArray(dataWords.medium)
                    ? dataWords.medium
                    : (Array.isArray(dataWords.easy) && dataWords.easy.length >= 8
                        ? dataWords.easy
                        : ["PASS", "FAIL", "DATA", "CODE", "HACK", "BIOS", "BOOT", "USER", "ROOT", "WIFI", "LINK", "NODE", "CORE", "DISK", "FILE", "SAVE", "LOAD", "EXIT"]));

            this.words = [];
            const copy = [...pool];
            while (this.words.length < targetCount && copy.length > 0) {
                const idx = Math.floor(Math.random() * copy.length);
                const w = copy.splice(idx, 1)[0];
                if (!this.words.includes(w)) this.words.push(w);
            }

            this.password = this.words[Math.floor(Math.random() * this.words.length)] || "PASS";
            this.wordLen = this.password.length;
            const extraTry = (typeof window !== 'undefined' && window.CompanionSystem && typeof window.CompanionSystem.getStage3PerkBonus === 'function')
                ? window.CompanionSystem.getStage3PerkBonus('hack_attempts')
                : 0;
            this.attempts = 4 + extraTry;
            this.logs = ["> ROBCO TERM-LINK v3.1", "> SYSTEM LOCKED", `> PASSWORT (${this.wordLen} ZEICHEN) EINGEBEN`];

            if (typeof UI !== 'undefined' && typeof UI.renderHacking === 'function') UI.renderHacking();
        },

        checkWord: function(word) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this._done || this.attempts <= 0 || !word) return;

            let likeness = 0;
            const len = this.password.length || word.length;
            for (let i = 0; i < len; i++) {
                if (word[i] === this.password[i]) likeness++;
            }

            this.logs.unshift(`> ${word}: ${likeness}/${len} MATCH`);
            this.attempts--;

            if (word === this.password) {
                this._done = true;
                this.logs.unshift("> ACCESS GRANTED");
                this._endTimer = setTimeout(() => this.end(true), 700);
            } else if (this.attempts <= 0) {
                this._done = true;
                this.logs.unshift(`> SYSTEM LOCKOUT (${this.password})`);
                this._endTimer = setTimeout(() => this.end(false), 900);
            }

            if (typeof UI !== 'undefined' && typeof UI.renderHacking === 'function') UI.renderHacking();
        },

        end: function(success = null) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this._endTimer) { clearTimeout(this._endTimer); this._endTimer = null; }
            this._done = true;

            const onSuccess = this.onSuccess;
            const onFail = this.onFail;
            this.onSuccess = null;
            this.onFail = null;

            if (success === true) {
                if (!MiniGames.practiceMode && typeof Game !== 'undefined' && typeof Game.updateQuestProgress === 'function') {
                    Game.updateQuestProgress('hack', 'terminal', 1);
                }
                if (typeof UI !== 'undefined' && UI.log) UI.log(MiniGames.practiceMode ? "[TRAINING] Terminal erfolgreich gehackt!" : "Terminal gehackt!", "text-green-400");
                this._endTimer = MiniGames._complete({ success: true, onSuccess, onFail, delay: 700 });
            } else if (success === false) {
                if (typeof UI !== 'undefined' && UI.log) UI.log("Zugriff verweigert.", "text-red-500");
                this._endTimer = MiniGames._complete({ success: false, onSuccess, onFail, delay: 700 });
            } else {
                if (typeof UI !== 'undefined' && UI.log) UI.log("Terminal-Sitzung abgebrochen.", "text-yellow-400");
                MiniGames._complete({ success: null });
            }
        }
    },

    // --- LOCKPICKING ---
    lockpicking: {
        difficulty: 'easy', diffLevel: 2, tolerance: 12,
        lockAngle: 0, currentAngle: 0, sweetSpot: 0, health: 100,
        sparesUsed: 0, lastSpareNotice: '',
        onSuccess: null, onFail: null, _done: false, _endTimer: null,

        getSpareCount: function() {
            const inv = (typeof Game !== 'undefined' && Game.state && Array.isArray(Game.state.inventory))
                ? Game.state.inventory
                : [];
            return inv.reduce((sum, it) => (it && it.id === 'lockpick' ? sum + (Number(it.count) || 0) : sum), 0);
        },

        init: function(onSuccessOrDiff = 'easy', onFail = null, diffArg = null) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            MiniGames._cleanup();
            if (typeof onSuccessOrDiff === 'function') {
                this.onSuccess = onSuccessOrDiff;
                this.onFail = (typeof onFail === 'function') ? onFail : null;
                diffArg = diffArg || 1;
            } else {
                this.onSuccess = null;
                this.onFail = (typeof onFail === 'function') ? onFail : null;
                diffArg = onSuccessOrDiff || 'easy';
            }

            if (typeof diffArg === 'number') {
                this.diffLevel = Math.max(1, Math.min(10, Math.round(diffArg)));
                this.difficulty = this.diffLevel >= 7 ? 'hard' : (this.diffLevel >= 4 ? 'medium' : 'easy');
            } else {
                this.difficulty = String(diffArg || 'easy');
                this.diffLevel = this.difficulty === 'hard' ? 8 : (this.difficulty === 'medium' ? 5 : 2);
            }

            const per = (typeof Game !== 'undefined' && Game.getStat) ? (Game.getStat('PER') || 1) : 5;
            this.tolerance = Math.max(5, Math.min(18, 14 - this.diffLevel + Math.floor(per / 3)));
            this.lockAngle = 0;
            this.currentAngle = 0;
            this.health = 100;
            this.sparesUsed = 0;
            this.lastSpareNotice = '';
            this._done = false;
            this._endTimer = null;
            this.sweetSpot = Math.floor(Math.random() * 160) - 80;

            if (typeof UI !== 'undefined' && typeof UI.renderLockpicking === 'function') UI.renderLockpicking(true);
        },

        rotatePin: function(delta) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this._done) return;
            this.currentAngle = Math.max(-90, Math.min(90, this.currentAngle + (Number(delta) || 0)));
            if (typeof UI !== 'undefined' && typeof UI.renderLockpicking === 'function') UI.renderLockpicking(false);
        },

        rotateLock: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this._done) return;
            const dist = Math.abs(this.currentAngle - this.sweetSpot);
            const maxRot = Math.max(0, Math.min(88, 90 - dist));
            this.lockAngle = maxRot;

            if (dist <= this.tolerance) {
                this.lockAngle = 90;
                this._done = true;
                if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('craft');
                this._endTimer = setTimeout(() => this.end(true), 450);
            } else {
                const wear = 10 + Math.floor(this.diffLevel * 1.2);
                this.health = Math.max(0, this.health - wear);
                if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('click');
                if (this.health <= 0) {
                    const spares = this.getSpareCount();
                    if (spares > 0 && MiniGames.practiceMode) {
                        this.health = 100;
                        this.lockAngle = 0;
                        this.sparesUsed++;
                        this.lastSpareNotice = '[TRAINING] Ersatz-Haarklammer simuliert (kein Verbrauch).';
                        if (typeof UI !== 'undefined' && UI.log) {
                            UI.log('🔧 [TRAINING] Haarklammer verbogen — im Ernstfall würde 1 Ersatz verbraucht.', 'text-yellow-300');
                        }
                    } else if (spares > 0 && typeof Game !== 'undefined' && typeof Game.removeFromInventory === 'function' && Game.removeFromInventory('lockpick', 1)) {
                        this.health = 100;
                        this.lockAngle = 0;
                        this.sparesUsed++;
                        const left = this.getSpareCount();
                        this.lastSpareNotice = `Ersatz-Haarklammer eingesetzt! (noch ${left})`;
                        if (typeof UI !== 'undefined' && UI.log) {
                            UI.log(`🔧 Haarklammer verbogen – Ersatz eingesetzt (noch ${left} im Rucksack).`, 'text-yellow-300');
                        }
                    } else {
                        this._done = true;
                        this._endTimer = setTimeout(() => this.end(false), 300);
                    }
                }
            }
            if (typeof UI !== 'undefined' && typeof UI.renderLockpicking === 'function') UI.renderLockpicking(false);
        },

        releaseLock: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this._done) return;
            this.lockAngle = 0;
            if (typeof UI !== 'undefined' && typeof UI.renderLockpicking === 'function') UI.renderLockpicking(false);
        },

        end: function(success = null) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this._endTimer) { clearTimeout(this._endTimer); this._endTimer = null; }
            this._done = true;

            const onSuccess = this.onSuccess;
            const onFail = this.onFail;
            this.onSuccess = null;
            this.onFail = null;

            if (success === true) {
                if (typeof UI !== 'undefined' && UI.log) UI.log("Schloss geknackt!", "text-green-400");
                MiniGames._complete({ success: true, onSuccess, onFail });
            } else if (success === false) {
                if (typeof UI !== 'undefined' && UI.log) UI.log("Dietrich abgebrochen!", "text-red-500");
                MiniGames._complete({ success: false, onSuccess, onFail });
            } else {
                if (typeof UI !== 'undefined' && UI.log) UI.log("Schlossknacken abgebrochen.", "text-yellow-400");
                MiniGames._complete({ success: null });
            }
        }
    },

    // --- DICE GAME (3 Dice) ---
    dice: {
        d1: 1, d2: 1, d3: 1, rolling: false, onComplete: null, customResolver: false,
        _rollInterval: null, _doneTimer: null,

        init: function(onComplete = null, opts = null) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            MiniGames._cleanup();
            this.d1 = 1; this.d2 = 1; this.d3 = 1;
            this.rolling = false;
            this.onComplete = (typeof onComplete === 'function') ? onComplete : null;
            this.customResolver = Boolean(opts && opts.customResolver);
            this.render();
        },

        roll: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this.rolling) return;
            this.rolling = true;
            if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('click');
            let rolls = 0;
            this._rollInterval = setInterval(() => {
                this.d1 = Math.floor(Math.random() * 6) + 1;
                this.d2 = Math.floor(Math.random() * 6) + 1;
                this.d3 = Math.floor(Math.random() * 6) + 1;
                this.render();
                rolls++;
                if (rolls >= 10) {
                    clearInterval(this._rollInterval);
                    this._rollInterval = null;
                    this.rolling = false;
                    this.finish();
                }
            }, 100);
        },

        finish: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
            const sum = this.d1 + this.d2 + this.d3;
            const luck = (typeof Game !== 'undefined' && Game.getStat) ? (Game.getStat('LUC') || 1) : 1;
            const bonus = Math.floor(luck / 2);
            const total = sum + bonus;

            this.render(total);

            const isPractice = Boolean(MiniGames.practiceMode);
            if (!this.customResolver && !isPractice) {
                if (typeof Game !== 'undefined' && typeof Game.gambleLegendaryLoot === 'function') {
                    Game.gambleLegendaryLoot(total);
                } else if (typeof Game !== 'undefined' && Game.state) {
                    if (typeof UI !== 'undefined' && UI.log) UI.log(`Ergebnis: ${total}`, "text-yellow-400");
                    Game.state.caps += total * 10;
                    if (typeof Game.saveGame === 'function') Game.saveGame();
                }
            } else if (isPractice && typeof UI !== 'undefined' && UI.log) {
                UI.log(`[TRAINING] Würfel-Ergebnis: ${total} (${sum} + ${bonus} LUC) — ohne Einsatz.`, "text-yellow-300");
            }

            const done = this.onComplete;
            const practiceExit = MiniGames._practiceExit;
            this.onComplete = null;
            this.customResolver = false;
            this._doneTimer = setTimeout(() => {
                this._doneTimer = null;
                if (isPractice) {
                    MiniGames.practiceMode = false;
                    MiniGames._practiceExit = null;
                }
                if (typeof UI !== 'undefined' && typeof UI.stopMinigame === 'function') UI.stopMinigame();
                if (typeof done === 'function') done(total, sum, bonus);
                if (isPractice && typeof practiceExit === 'function') practiceExit({ type: 'dice', success: true, total });
            }, isPractice ? 1600 : 2500);
        },

        abort: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
            const wasPractice = Boolean(MiniGames.practiceMode);
            const practiceExit = MiniGames._practiceExit;
            if (this._rollInterval) { clearInterval(this._rollInterval); this._rollInterval = null; }
            if (this._doneTimer) { clearTimeout(this._doneTimer); this._doneTimer = null; }
            this.rolling = false;
            this.onComplete = null;
            this.customResolver = false;
            MiniGames.practiceMode = false;
            MiniGames._practiceExit = null;
            if (typeof UI !== 'undefined' && typeof UI.stopMinigame === 'function') UI.stopMinigame();
            if (wasPractice && typeof practiceExit === 'function') practiceExit({ type: 'dice', success: null });
        },

        render: function(finalResult = null) {
            if (typeof UI !== 'undefined' && typeof UI.renderDice === 'function') UI.renderDice(this, finalResult);
        }
    },

    // --- BOMB DEFUSAL (TIMING) ---
    defusal: {
        round: 1, maxRounds: 3, cursor: 50, direction: 1, speed: 1.5, zoneStart: 40, zoneWidth: 20,
        gameLoop: null, isRunning: false, hasCut: false,
        onSuccess: null, onFail: null, _endTimer: null,

        init: function(onSuccess, onFail) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            MiniGames._cleanup();
            this.onSuccess = (typeof onSuccess === 'function') ? onSuccess : null;
            this.onFail = (typeof onFail === 'function') ? onFail : null;

            this.round = 1; this.maxRounds = 3; this.isRunning = true; this.hasCut = false; this._endTimer = null;
            this.setupRound();

            this.gameLoop = setInterval(() => this.update(), 20);
            if (typeof UI !== 'undefined' && typeof UI.renderDefusal === 'function') UI.renderDefusal();
        },

        setupRound: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
            const agi = (typeof Game !== 'undefined' && Game.getStat) ? (Game.getStat('AGI') || 1) : 5;
            const per = (typeof Game !== 'undefined' && Game.getStat) ? (Game.getStat('PER') || 1) : 5;

            const baseSpeed = 1.5 + (this.round * 0.5);
            this.speed = Math.max(0.5, baseSpeed - (agi * 0.15));

            const baseWidth = 25 - (this.round * 3);
            this.zoneWidth = Math.max(5, baseWidth + (per * 2));

            const maxStart = 100 - this.zoneWidth;
            this.zoneStart = Math.floor(Math.random() * maxStart);

            this.cursor = Math.random() < 0.5 ? 0 : 100;
            this.direction = this.cursor === 0 ? 1 : -1;
        },

        update: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (!this.isRunning) return;

            this.cursor += this.speed * this.direction;

            if (this.cursor >= 100) { this.cursor = 100; this.direction = -1; }
            else if (this.cursor <= 0) { this.cursor = 0; this.direction = 1; }

            if (typeof UI !== 'undefined' && typeof UI.renderDefusal === 'function') UI.renderDefusal();
        },

        cutWire: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (!this.isRunning) return;
            this.hasCut = true;

            const hit = this.cursor >= this.zoneStart && this.cursor <= (this.zoneStart + this.zoneWidth);

            if (hit) {
                if (this.round >= this.maxRounds) {
                    this.end(true);
                } else {
                    this.round++;
                    this.setupRound();
                }
            } else {
                this.end(false);
            }
        },

        end: function(success = null) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            this.isRunning = false;
            if (this.gameLoop) { clearInterval(this.gameLoop); this.gameLoop = null; }
            if (this._endTimer) { clearTimeout(this._endTimer); this._endTimer = null; }

            const onSuccess = this.onSuccess;
            const onFail = this.onFail;
            this.onSuccess = null;
            this.onFail = null;

            if (success === null && !this.hasCut) {
                if (typeof UI !== 'undefined' && UI.log) UI.log("Entschärfung vor erstem Schnitt abgebrochen.", "text-yellow-400");
                MiniGames._complete({ success: null });
                return;
            }

            const resultSuccess = success === true;
            const isPractice = Boolean(MiniGames.practiceMode);
            if (resultSuccess) {
                if (typeof UI !== 'undefined' && UI.log) UI.log(isPractice ? "[TRAINING] Bombe erfolgreich entschärft!" : "Bombe entschärft!", "text-green-400 font-bold");
                if (!isPractice && typeof Game !== 'undefined' && typeof Game.gainExp === 'function') Game.gainExp(50);
            } else {
                if (typeof UI !== 'undefined' && UI.log) {
                    UI.log(isPractice ? "[TRAINING] Fehlschnitt! Im Ernstfall kostet dies TP & +15 RAD." : "BOOM! Explosion!", "text-red-500 font-bold blink-red");
                }
                if (!isPractice && typeof Game !== 'undefined') {
                    if (typeof Game.addRadiation === 'function') Game.addRadiation(15);
                    else if (Game.state) Game.state.rads = (Game.state.rads || 0) + 15;

                    // Nur ohne Aufrufer-Rückruf selbst TP abziehen (sonst übernimmt der Truhen-Rückruf).
                    if (!onFail && Game.state) {
                        Game.state.hp = Math.max(0, (Game.state.hp || 0) - 25);
                    }
                    if (typeof UI !== 'undefined' && typeof UI.update === 'function') UI.update();
                }
            }

            this._endTimer = MiniGames._complete({
                success: resultSuccess,
                onSuccess,
                onFail,
                delay: 1500
            });
        }
    },

    // --- MEMORY OVERRIDE (CHEST UNLOCK) ---
    memory: {
        sequence: [], playerInput: [], showing: false, activeCell: null, onSuccess: null,
        _playTimer: null, _startTimer: null, _endTimer: null, _stepTimers: [], _done: false,

        init: function(callback) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            MiniGames._cleanup();
            this.onSuccess = (typeof callback === 'function') ? callback : null;
            this.sequence = [];
            this.playerInput = [];
            this.showing = false;
            this.activeCell = null;
            this._done = false;
            this._stepTimers = [];

            const int = (typeof Game !== 'undefined' && Game.getStat) ? (Game.getStat('INT') || 1) : 5;
            const len = Math.max(3, 7 - Math.floor(int / 3));

            for (let i = 0; i < len; i++) {
                this.sequence.push(Math.floor(Math.random() * 9));
            }

            this._startTimer = setTimeout(() => this.playSequence(), 500);
            if (typeof UI !== 'undefined' && typeof UI.renderMemory === 'function') UI.renderMemory();
        },

        playSequence: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
            this.showing = true;
            this.playerInput = [];
            let i = 0;

            this._playTimer = setInterval(() => {
                if (MiniGames.active !== 'memory' || this._done) {
                    clearInterval(this._playTimer);
                    this._playTimer = null;
                    return;
                }
                this.activeCell = this.sequence[i];
                if (typeof UI !== 'undefined' && typeof UI.renderMemory === 'function') UI.renderMemory();

                const offTimer = setTimeout(() => {
                    this.activeCell = null;
                    if (typeof UI !== 'undefined' && typeof UI.renderMemory === 'function') UI.renderMemory();
                }, 400);
                this._stepTimers.push(offTimer);

                i++;
                if (i >= this.sequence.length) {
                    clearInterval(this._playTimer);
                    this._playTimer = null;
                    const readyTimer = setTimeout(() => {
                        this.showing = false;
                        if (typeof UI !== 'undefined' && typeof UI.renderMemory === 'function') UI.renderMemory();
                        if (typeof UI !== 'undefined' && UI.log) UI.log("Code wiederholen...", "text-blue-400");
                    }, 500);
                    this._stepTimers.push(readyTimer);
                }
            }, 800);
        },

        input: function(idx) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this.showing || this._done) return;

            this.playerInput.push(idx);
            this.activeCell = idx;
            if (typeof UI !== 'undefined' && typeof UI.renderMemory === 'function') UI.renderMemory();
            const flashTimer = setTimeout(() => {
                this.activeCell = null;
                if (typeof UI !== 'undefined' && typeof UI.renderMemory === 'function') UI.renderMemory();
            }, 150);
            this._stepTimers.push(flashTimer);

            const currentStep = this.playerInput.length - 1;
            if (this.playerInput[currentStep] !== this.sequence[currentStep]) {
                this._done = true;
                this.end(false);
                return;
            }

            if (this.playerInput.length === this.sequence.length) {
                this._done = true;
                this._endTimer = setTimeout(() => this.end(true), 300);
            }
        },

        end: function(success = null) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            this._done = true;
            const onSuccess = this.onSuccess;
            this.onSuccess = null;

            if (success === true) {
                if (typeof UI !== 'undefined' && UI.log) UI.log(MiniGames.practiceMode ? "[TRAINING] Sicherheitssperre deaktiviert!" : "Sicherheitssperre deaktiviert!", "text-green-400 font-bold");
                MiniGames._complete({ success: true, onSuccess });
            } else if (success === false) {
                const isPractice = Boolean(MiniGames.practiceMode);
                if (typeof UI !== 'undefined' && UI.log) UI.log(isPractice ? "[TRAINING] Falsche Sequenz — im Ernstfall -10 TP!" : "FEHLER! Alarm ausgelöst!", "text-red-500 font-bold");
                if (typeof UI !== 'undefined' && typeof UI.shakeView === 'function') UI.shakeView();
                if (!isPractice && typeof Game !== 'undefined' && Game.state && Game.state.hp) {
                    Game.state.hp = Math.max(1, Game.state.hp - 10);
                    if (typeof UI !== 'undefined' && typeof UI.update === 'function') UI.update();
                }
                this._endTimer = MiniGames._complete({ success: false, delay: 1200 });
            } else {
                if (typeof UI !== 'undefined' && UI.log) UI.log("Sicherheits-Override abgebrochen.", "text-yellow-400");
                MiniGames._complete({ success: null });
            }
        }
    },

    // --- WIRING (SCHALTKREIS-ÜBERBRÜCKUNG) ---
    wiring: {
        size: 3, grid: [], movesLeft: 16, maxMoves: 16, diffLevel: 2,
        cursorR: 0, cursorC: 0, solved: false,
        onSuccess: null, onFail: null, _done: false, _endTimer: null,

        // Ports: [N, E, S, W] bei rot = 0
        BASE_PORTS: {
            straight: [1, 0, 1, 0],
            corner: [1, 1, 0, 0],
            tee: [1, 1, 1, 0],
            cross: [1, 1, 1, 1]
        },

        getPorts: function(tile) {
            if (!tile) return [0, 0, 0, 0];
            const base = this.BASE_PORTS[tile.kind] || [0, 0, 0, 0];
            const rot = ((Number(tile.rot) || 0) % 4 + 4) % 4;
            return [
                base[(4 - rot) % 4],
                base[(5 - rot) % 4],
                base[(6 - rot) % 4],
                base[(7 - rot) % 4]
            ];
        },

        _findMatchingShape: function(reqDirs) {
            const kinds = ['straight', 'corner', 'tee', 'cross'];
            for (const kind of kinds) {
                for (let rot = 0; rot < 4; rot++) {
                    const p = this.getPorts({ kind, rot });
                    if (reqDirs.every((v, idx) => !v || p[idx] === 1)) {
                        // Bevorzuge passgenauen Typ (straight/corner vor tee/cross)
                        const exact = reqDirs.every((v, idx) => p[idx] === (v ? 1 : 0));
                        if (exact) return { kind, rot };
                    }
                }
            }
            return { kind: 'cross', rot: 0 };
        },

        _buildRandomPath: function(size) {
            // Garantiert einfacher Pfad von (0,0) nach (size-1, size-1)
            const visited = Array.from({ length: size }, () => Array(size).fill(false));
            const path = [];
            const dirs = [[0, 1], [1, 0], [0, -1], [-1, 0]];
            const dfs = (r, c) => {
                visited[r][c] = true;
                path.push([r, c]);
                if (r === size - 1 && c === size - 1) return true;
                // Leichte Tendenz Richtung Ziel unten rechts für flüssige Pfade
                const sorted = [...dirs].sort(() => Math.random() - 0.42);
                for (const [dr, dc] of sorted) {
                    const nr = r + dr, nc = c + dc;
                    if (nr >= 0 && nr < size && nc >= 0 && nc < size && !visited[nr][nc]) {
                        if (dfs(nr, nc)) return true;
                    }
                }
                path.pop();
                return false;
            };
            dfs(0, 0);
            if (path.length < 2) {
                // Fallback deterministischer L-Pfad
                const fallback = [];
                for (let c = 0; c < size; c++) fallback.push([0, c]);
                for (let r = 1; r < size; r++) fallback.push([r, size - 1]);
                return fallback;
            }
            return path;
        },

        init: function(onSuccess = null, onFail = null, diff = 1) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            MiniGames._cleanup();
            this.onSuccess = (typeof onSuccess === 'function') ? onSuccess : null;
            this.onFail = (typeof onFail === 'function') ? onFail : null;
            this._done = false;
            this._endTimer = null;
            this.solved = false;
            this.diffLevel = Math.max(1, Math.min(10, Math.round(Number(diff) || 1)));
            this.size = this.diffLevel >= 5 ? 4 : 3;
            const intStat = (typeof Game !== 'undefined' && Game.getStat) ? (Game.getStat('INT') || 1) : 5;
            this.maxMoves = (this.size === 3 ? 16 : 24) + Math.floor(intStat / 2);
            this.movesLeft = this.maxMoves;
            this.cursorR = 0;
            this.cursorC = 0;

            const path = this._buildRandomPath(this.size);
            const pathSet = new Set(path.map(([r, c]) => `${r},${c}`));
            const grid = Array.from({ length: this.size }, () => Array(this.size).fill(null));
            const decoKinds = ['straight', 'corner', 'tee'];

            for (let i = 0; i < path.length; i++) {
                const [r, c] = path[i];
                const req = [0, 0, 0, 0];
                if (i === 0) req[3] = 1; // Eingang von links (W)
                else {
                    const [pr, pc] = path[i - 1];
                    if (pr < r) req[0] = 1;
                    else if (pr > r) req[2] = 1;
                    else if (pc < c) req[3] = 1;
                    else if (pc > c) req[1] = 1;
                }
                if (i === path.length - 1) req[1] = 1; // Ausgang nach rechts (E)
                else {
                    const [nr, nc] = path[i + 1];
                    if (nr < r) req[0] = 1;
                    else if (nr > r) req[2] = 1;
                    else if (nc < c) req[3] = 1;
                    else if (nc > c) req[1] = 1;
                }
                const shape = this._findMatchingShape(req);
                grid[r][c] = { kind: shape.kind, rot: shape.rot, solvedRot: shape.rot, powered: false, isPath: true };
            }

            for (let r = 0; r < this.size; r++) {
                for (let c = 0; c < this.size; c++) {
                    if (!grid[r][c]) {
                        const kind = decoKinds[Math.floor(Math.random() * decoKinds.length)];
                        const rot = Math.floor(Math.random() * 4);
                        grid[r][c] = { kind, rot, solvedRot: rot, powered: false, isPath: false };
                    }
                }
            }

            // Pfad-Teile verdrehen, sodass der Stromkreis am Anfang unterbrochen ist
            const scrambleTarget = Math.min(path.length, this.size === 3 ? 4 : 6);
            const candidates = path.filter(([r, c]) => grid[r][c].kind !== 'cross');
            for (let s = 0; s < scrambleTarget && candidates.length > 0; s++) {
                const [sr, sc] = candidates[s % candidates.length];
                const step = grid[sr][sc].kind === 'straight' ? 1 : (1 + Math.floor(Math.random() * 3));
                grid[sr][sc].rot = (grid[sr][sc].rot + step) % 4;
            }
            this.grid = grid;
            if (this.computePower() && candidates.length > 0) {
                const [sr, sc] = candidates[0];
                grid[sr][sc].rot = (grid[sr][sc].rot + 1) % 4;
                this.computePower();
            }

            if (typeof UI !== 'undefined' && typeof UI.renderWiring === 'function') UI.renderWiring(true);
        },

        computePower: function() {
            const n = this.size;
            for (let r = 0; r < n; r++) {
                for (let c = 0; c < n; c++) {
                    if (this.grid[r] && this.grid[r][c]) this.grid[r][c].powered = false;
                }
            }
            const startTile = this.grid[0] && this.grid[0][0];
            if (!startTile) return false;
            const startPorts = this.getPorts(startTile);
            if (!startPorts[3]) {
                this.solved = false;
                return false;
            }

            const q = [[0, 0]];
            startTile.powered = true;
            const dirs = [[-1, 0, 0, 2], [0, 1, 1, 3], [1, 0, 2, 0], [0, -1, 3, 1]];
            for (let i = 0; i < q.length; i++) {
                const [r, c] = q[i];
                const p = this.getPorts(this.grid[r][c]);
                for (const [dr, dc, outDir, inDir] of dirs) {
                    if (!p[outDir]) continue;
                    const nr = r + dr, nc = c + dc;
                    if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue;
                    const nextTile = this.grid[nr][nc];
                    if (!nextTile || nextTile.powered) continue;
                    const np = this.getPorts(nextTile);
                    if (np[inDir]) {
                        nextTile.powered = true;
                        q.push([nr, nc]);
                    }
                }
            }
            const endTile = this.grid[n - 1] && this.grid[n - 1][n - 1];
            const endPorts = this.getPorts(endTile);
            this.solved = Boolean(endTile && endTile.powered && endPorts[1] === 1);
            return this.solved;
        },

        rotate: function(r, c) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this._done) return;
            const tile = this.grid[r] && this.grid[r][c];
            if (!tile) return;
            this.cursorR = r;
            this.cursorC = c;
            tile.rot = (tile.rot + 1) % 4;
            this.movesLeft = Math.max(0, this.movesLeft - 1);
            if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('click');

            const ok = this.computePower();
            if (ok) {
                this._done = true;
                if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('craft');
                this._endTimer = setTimeout(() => this.end(true), 500);
            } else if (this.movesLeft <= 0) {
                this._done = true;
                this._endTimer = setTimeout(() => this.end(false), 550);
            }
            if (typeof UI !== 'undefined' && typeof UI.renderWiring === 'function') UI.renderWiring(false);
        },

        moveCursor: function(dr, dc) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this._done) return;
            this.cursorR = (this.cursorR + dr + this.size) % this.size;
            this.cursorC = (this.cursorC + dc + this.size) % this.size;
            if (typeof UI !== 'undefined' && typeof UI.renderWiring === 'function') UI.renderWiring(false);
        },

        rotateSelected: function() {
            this.rotate(this.cursorR, this.cursorC);
        },

        end: function(success = null) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this._endTimer) { clearTimeout(this._endTimer); this._endTimer = null; }
            this._done = true;
            const onSuccess = this.onSuccess;
            const onFail = this.onFail;
            this.onSuccess = null;
            this.onFail = null;

            if (success === true) {
                const isPractice = Boolean(MiniGames.practiceMode);
                if (!isPractice && typeof Game !== 'undefined' && typeof Game.updateQuestProgress === 'function') {
                    Game.updateQuestProgress('hack', 'terminal', 1);
                }
                if (typeof UI !== 'undefined' && UI.log) UI.log(isPractice ? "⚡ [TRAINING] Schaltkreis überbrückt!" : "⚡ Schaltkreis überbrückt! Strom fließt.", "text-green-400 font-bold");
                this._endTimer = MiniGames._complete({ success: true, onSuccess, onFail, delay: 450 });
            } else if (success === false) {
                const isPractice = Boolean(MiniGames.practiceMode);
                if (typeof UI !== 'undefined' && UI.log) UI.log(isPractice ? "⚡ [TRAINING] Kurzschluss im Training — im Ernstfall -8 TP." : "⚡ Kurzschluss im Schaltkasten! (-8 TP)", "text-red-500 font-bold");
                if (!isPractice && !onFail && typeof Game !== 'undefined' && Game.state && Game.state.hp) {
                    Game.state.hp = Math.max(1, Game.state.hp - 8);
                    if (typeof UI !== 'undefined' && typeof UI.update === 'function') UI.update();
                }
                this._endTimer = MiniGames._complete({ success: false, onSuccess, onFail, delay: 650 });
            } else {
                if (typeof UI !== 'undefined' && UI.log) UI.log("Schaltkreis-Überbrückung abgebrochen.", "text-yellow-400");
                MiniGames._complete({ success: null });
            }
        }
    },

    // --- SAFECRACKER (ZAHLENSCHLOSS-KOMBINATION) ---
    safecracker: {
        digits: 3, secret: [], guess: [], cursor: 0, attempts: 5, maxAttempts: 5,
        history: [], diffLevel: 2, hasPerHint: false,
        onSuccess: null, onFail: null, _done: false, _endTimer: null,

        init: function(onSuccess = null, onFail = null, diff = 1) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            MiniGames._cleanup();
            this.onSuccess = (typeof onSuccess === 'function') ? onSuccess : null;
            this.onFail = (typeof onFail === 'function') ? onFail : null;
            this._done = false;
            this._endTimer = null;
            this.diffLevel = Math.max(1, Math.min(10, Math.round(Number(diff) || 1)));
            this.digits = this.diffLevel >= 6 ? 4 : 3;

            const per = (typeof Game !== 'undefined' && Game.getStat) ? (Game.getStat('PER') || 1) : 5;
            const luc = (typeof Game !== 'undefined' && Game.getStat) ? (Game.getStat('LUC') || 1) : 5;
            this.hasPerHint = per >= 6;
            this.maxAttempts = 5 + ((per >= 6 || luc >= 6) ? 1 : 0);
            this.attempts = this.maxAttempts;
            this.cursor = 0;
            this.secret = Array.from({ length: this.digits }, () => Math.floor(Math.random() * 10));
            this.guess = Array(this.digits).fill(0);
            this.history = [];

            if (typeof UI !== 'undefined' && typeof UI.renderSafecracker === 'function') UI.renderSafecracker(true);
        },

        selectDial: function(idx) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this._done) return;
            this.cursor = ((Number(idx) || 0) % this.digits + this.digits) % this.digits;
            if (typeof UI !== 'undefined' && typeof UI.renderSafecracker === 'function') UI.renderSafecracker(false);
        },

        stepDigit: function(idx, delta) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this._done) return;
            const pos = ((Number(idx) || 0) % this.digits + this.digits) % this.digits;
            this.cursor = pos;
            this.guess[pos] = ((this.guess[pos] || 0) + (Number(delta) || 0) + 10) % 10;
            if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('click');
            if (typeof UI !== 'undefined' && typeof UI.renderSafecracker === 'function') UI.renderSafecracker(false);
        },

        setDigit: function(idx, digit) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this._done) return;
            const pos = ((Number(idx) || 0) % this.digits + this.digits) % this.digits;
            const val = Math.max(0, Math.min(9, Number(digit) || 0));
            this.guess[pos] = val;
            this.cursor = (pos + 1) % this.digits;
            if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('click');
            if (typeof UI !== 'undefined' && typeof UI.renderSafecracker === 'function') UI.renderSafecracker(false);
        },

        submit: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this._done || this.attempts <= 0) return;
            const g = [...this.guess];
            const s = [...this.secret];
            const marks = Array(this.digits).fill('miss');
            const usedSecret = Array(this.digits).fill(false);

            let exact = 0;
            for (let i = 0; i < this.digits; i++) {
                if (g[i] === s[i]) {
                    marks[i] = 'exact';
                    usedSecret[i] = true;
                    exact++;
                }
            }
            let misplaced = 0;
            for (let i = 0; i < this.digits; i++) {
                if (marks[i] === 'exact') continue;
                const foundIdx = s.findIndex((val, si) => !usedSecret[si] && val === g[i]);
                if (foundIdx !== -1) {
                    marks[i] = 'misplaced';
                    usedSecret[foundIdx] = true;
                    misplaced++;
                }
            }

            let hint = '';
            if (this.hasPerHint && exact < this.digits) {
                const missIdx = marks.findIndex(m => m !== 'exact');
                if (missIdx !== -1) {
                    hint = g[missIdx] < s[missIdx] ? `Walze ${missIdx + 1}: ▲ höher` : `Walze ${missIdx + 1}: ▼ tiefer`;
                }
            }

            this.attempts--;
            this.history.unshift({ guess: g, marks, exact, misplaced, hint });

            if (exact === this.digits) {
                this._done = true;
                if (typeof window !== 'undefined' && window.PipAudio) window.PipAudio.play('craft');
                this._endTimer = setTimeout(() => this.end(true), 550);
            } else if (this.attempts <= 0) {
                this._done = true;
                this._endTimer = setTimeout(() => this.end(false), 750);
            } else if (typeof window !== 'undefined' && window.PipAudio) {
                window.PipAudio.play('click');
            }
            if (typeof UI !== 'undefined' && typeof UI.renderSafecracker === 'function') UI.renderSafecracker(false);
        },

        end: function(success = null) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            if (this._endTimer) { clearTimeout(this._endTimer); this._endTimer = null; }
            this._done = true;
            const onSuccess = this.onSuccess;
            const onFail = this.onFail;
            this.onSuccess = null;
            this.onFail = null;

            if (success === true) {
                if (typeof UI !== 'undefined' && UI.log) UI.log(`🔓 Zahlenschloss geknackt! (Code ${this.secret.join('')})`, "text-green-400 font-bold");
                this._endTimer = MiniGames._complete({ success: true, onSuccess, onFail, delay: 450 });
            } else if (success === false) {
                if (typeof UI !== 'undefined' && UI.log) UI.log(`🔒 Tresor gesperrt! Richtiger Code war ${this.secret.join('')}.`, "text-red-500");
                this._endTimer = MiniGames._complete({ success: false, onSuccess, onFail, delay: 650 });
            } else {
                if (typeof UI !== 'undefined' && UI.log) UI.log("Tresor-Knacken abgebrochen.", "text-yellow-400");
                MiniGames._complete({ success: null });
            }
        }
    }
};
