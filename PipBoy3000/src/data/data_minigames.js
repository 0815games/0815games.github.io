// [2026-11-24] data_minigames.js - Konsolidierte Minispiele mit einheitlichem Lebenszyklus

window.MiniGames = {
    active: null,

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
    },

    _complete: function({ success = null, onSuccess = null, onFail = null, delay = 0 } = {}) {
        const rueckruf = success === true ? onSuccess : (success === false ? onFail : null);
        const finishNow = () => {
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
        };

        if (delay > 0 && success !== null) {
            return setTimeout(finishNow, delay);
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
                if (typeof Game !== 'undefined' && typeof Game.updateQuestProgress === 'function') {
                    Game.updateQuestProgress('hack', 'terminal', 1);
                }
                if (typeof UI !== 'undefined' && UI.log) UI.log("Terminal gehackt!", "text-green-400");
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
        onSuccess: null, onFail: null, _done: false, _endTimer: null,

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
                this._endTimer = setTimeout(() => this.end(true), 450);
            } else {
                const wear = 10 + Math.floor(this.diffLevel * 1.2);
                this.health = Math.max(0, this.health - wear);
                if (this.health <= 0) {
                    this._done = true;
                    this._endTimer = setTimeout(() => this.end(false), 300);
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
        d1: 1, d2: 1, d3: 1, rolling: false, onComplete: null,
        _rollInterval: null, _doneTimer: null,

        init: function(onComplete = null) { if (window.CoopWalkActionGuard?.isBlocked()) return;
            MiniGames._cleanup();
            this.d1 = 1; this.d2 = 1; this.d3 = 1;
            this.rolling = false;
            this.onComplete = (typeof onComplete === 'function') ? onComplete : null;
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

            if (typeof Game !== 'undefined' && typeof Game.gambleLegendaryLoot === 'function') {
                Game.gambleLegendaryLoot(total);
            } else if (typeof Game !== 'undefined' && Game.state) {
                if (typeof UI !== 'undefined' && UI.log) UI.log(`Ergebnis: ${total}`, "text-yellow-400");
                Game.state.caps += total * 10;
                if (typeof Game.saveGame === 'function') Game.saveGame();
            }

            const done = this.onComplete;
            this.onComplete = null;
            this._doneTimer = setTimeout(() => {
                this._doneTimer = null;
                if (typeof UI !== 'undefined' && typeof UI.stopMinigame === 'function') UI.stopMinigame();
                if (typeof done === 'function') done();
            }, 2500);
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
            if (resultSuccess) {
                if (typeof UI !== 'undefined' && UI.log) UI.log("Bombe entschärft!", "text-green-400 font-bold");
                if (typeof Game !== 'undefined' && typeof Game.gainExp === 'function') Game.gainExp(50);
            } else {
                if (typeof UI !== 'undefined' && UI.log) UI.log("BOOM! Explosion!", "text-red-500 font-bold blink-red");
                if (typeof Game !== 'undefined') {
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
                if (typeof UI !== 'undefined' && UI.log) UI.log("Sicherheitssperre deaktiviert!", "text-green-400 font-bold");
                MiniGames._complete({ success: true, onSuccess });
            } else if (success === false) {
                if (typeof UI !== 'undefined' && UI.log) UI.log("FEHLER! Alarm ausgelöst!", "text-red-500 font-bold");
                if (typeof UI !== 'undefined' && typeof UI.shakeView === 'function') UI.shakeView();
                if (typeof Game !== 'undefined' && Game.state && Game.state.hp) {
                    Game.state.hp = Math.max(1, Game.state.hp - 10);
                    if (typeof UI !== 'undefined' && typeof UI.update === 'function') UI.update();
                }
                this._endTimer = MiniGames._complete({ success: false, delay: 1200 });
            } else {
                if (typeof UI !== 'undefined' && UI.log) UI.log("Sicherheits-Override abgebrochen.", "text-yellow-400");
                MiniGames._complete({ success: null });
            }
        }
    }
};
