// Pip-Boy 3003: Systemeinstellungen & synthetisches Pip-Boy Audio (Web Audio API)

(function() {
    const STORAGE_KEY = 'pipboy_settings';

    const DEFAULTS = {
        notifications: true,
        questBanners: true,
        socialPopups: true,
        combatLog: false,
        sound: true,
        soundVolume: 0.5,
        haptics: true,
        particles: true,
        crtEffects: true,
        crtArtworkTint: false,
        pipTheme: 'green',
        animations: true,
        dayNightLighting: true
    };

    function sanitize(raw) {
        const out = { ...DEFAULTS };
        if (!raw || typeof raw !== 'object') return out;
        for (const key of ['notifications', 'questBanners', 'socialPopups', 'combatLog', 'sound', 'haptics', 'particles', 'crtEffects', 'crtArtworkTint', 'animations', 'dayNightLighting']) {
            if (typeof raw[key] === 'boolean') out[key] = raw[key];
        }
        if (['green', 'amber', 'cyan'].includes(raw.pipTheme)) {
            out.pipTheme = raw.pipTheme;
        }
        if (typeof raw.soundVolume === 'number' && Number.isFinite(raw.soundVolume)) {
            out.soundVolume = Math.max(0, Math.min(1, raw.soundVolume));
        }
        return out;
    }

    function load() {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return { ...DEFAULTS };
            return sanitize(JSON.parse(raw));
        } catch (e) {
            return { ...DEFAULTS };
        }
    }

    let current = load();

    function save() {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
        } catch (e) { /* Speicher voll oder gesperrt: ignorieren */ }
    }

    window.PipSettings = {
        DEFAULTS: { ...DEFAULTS },
        getAll: function() { return { ...current }; },
        get: function(key) {
            return Object.prototype.hasOwnProperty.call(current, key) ? current[key] : DEFAULTS[key];
        },
        set: function(key, value) {
            if (!Object.prototype.hasOwnProperty.call(DEFAULTS, key)) return;
            current = sanitize({ ...current, [key]: value });
            save();
            this.apply();
        },
        reset: function() {
            current = { ...DEFAULTS };
            save();
            this.apply();
            return { ...current };
        },
        apply: function() {
            if (typeof document === 'undefined' || !document.body) return;
            document.body.classList.toggle('no-crt', !current.crtEffects);
            document.body.classList.toggle('reduced-fx', !current.animations);
            document.body.classList.toggle('crt-artwork-tint', !!current.crtArtworkTint);
            if (current.pipTheme && current.pipTheme !== 'green') {
                document.body.dataset.pipTheme = current.pipTheme;
            } else {
                delete document.body.dataset.pipTheme;
            }
            const socialPopup = document.getElementById('social-popup');
            if (socialPopup && !current.socialPopups) {
                socialPopup.hidden = true;
            }
            if (!current.particles && typeof Game !== 'undefined') {
                Game.particles = [];
                Game.weatherParticles = [];
            }
            if (typeof UI !== 'undefined' && typeof UI.syncCombatLogVisibility === 'function') {
                UI._combatLogOpen = Boolean(current.combatLog);
                UI.syncCombatLogVisibility();
            }
        }
    };

    window.PipAudio = {
        _ctx: null,
        _ensureCtx: function() {
            if (typeof window === 'undefined') return null;
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return null;
            if (!this._ctx) {
                try { this._ctx = new Ctx(); } catch (e) { return null; }
            }
            if (this._ctx.state === 'suspended' && typeof this._ctx.resume === 'function') {
                this._ctx.resume().catch(() => {});
            }
            return this._ctx;
        },
        _tone: function(freq, duration, type = 'square', gainPeak = 0.08, delay = 0, endFreq = null) {
            if (!window.PipSettings || !window.PipSettings.get('sound')) return;
            const vol = window.PipSettings.get('soundVolume');
            if (!vol || vol <= 0) return;
            const ctx = this._ensureCtx();
            if (!ctx) return;

            try {
                const start = ctx.currentTime + delay;
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = type;
                osc.frequency.setValueAtTime(freq, start);
                if (endFreq !== null) {
                    osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), start + duration);
                }
                const peak = Math.max(0.001, gainPeak * vol);
                gain.gain.setValueAtTime(0.0001, start);
                gain.gain.linearRampToValueAtTime(peak, start + 0.01);
                gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(start);
                osc.stop(start + duration + 0.02);
            } catch (e) { /* AudioContext-Fehler im Hintergrund abfangen */ }
        },
        vibrate: function(pattern) {
            if (!window.PipSettings || !window.PipSettings.get('haptics')) return;
            if (typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return;
            try { navigator.vibrate(pattern); } catch (_) { /* ignore */ }
        },
        play: function(kind) {
            switch (kind) {
                case 'click':
                    this._tone(880, 0.045, 'square', 0.045, 0, 620);
                    break;
                case 'open':
                    this._tone(520, 0.06, 'triangle', 0.06, 0, 780);
                    break;
                case 'shot_laser':
                    this._tone(1320, 0.09, 'sawtooth', 0.075, 0, 320);
                    this._tone(960, 0.07, 'sine', 0.04, 0.02, 240);
                    break;
                case 'shot_plasma':
                    this._tone(420, 0.12, 'sawtooth', 0.08, 0, 180);
                    this._tone(840, 0.09, 'triangle', 0.06, 0.03, 520);
                    break;
                case 'shot_gun':
                    this._tone(180, 0.08, 'sawtooth', 0.09, 0, 58);
                    this._tone(110, 0.11, 'square', 0.06, 0.01, 45);
                    break;
                case 'shot_melee':
                    this._tone(310, 0.07, 'triangle', 0.065, 0, 110);
                    break;
                case 'hit':
                    this._tone(210, 0.09, 'sawtooth', 0.09, 0, 95);
                    this.vibrate(18);
                    break;
                case 'crit':
                    this._tone(340, 0.08, 'sawtooth', 0.10, 0, 680);
                    this._tone(740, 0.14, 'square', 0.09, 0.07, 440);
                    this.vibrate([22, 28, 42]);
                    break;
                case 'miss':
                    this._tone(280, 0.10, 'sine', 0.05, 0, 140);
                    break;
                case 'damage':
                    this._tone(140, 0.14, 'sawtooth', 0.10, 0, 65);
                    this.vibrate(38);
                    break;
                case 'ping':
                    this._tone(980, 0.07, 'sine', 0.06, 0, 1240);
                    this._tone(1240, 0.11, 'sine', 0.04, 0.07, 980);
                    this.vibrate(14);
                    break;
                case 'trade':
                    this._tone(587, 0.08, 'triangle', 0.07, 0);
                    this._tone(880, 0.12, 'triangle', 0.07, 0.07);
                    break;
                    break;
                case 'quest':
                    this._tone(523, 0.11, 'triangle', 0.08, 0);
                    this._tone(659, 0.11, 'triangle', 0.08, 0.10);
                    this._tone(784, 0.22, 'triangle', 0.09, 0.20);
                    break;
                case 'levelup':
                    this._tone(440, 0.10, 'square', 0.07, 0);
                    this._tone(554, 0.10, 'square', 0.07, 0.09);
                    this._tone(659, 0.10, 'square', 0.07, 0.18);
                    this._tone(880, 0.24, 'square', 0.08, 0.27);
                    this.vibrate([20, 35, 20, 35]);
                    break;
                case 'gate':
                    this._tone(95, 0.45, 'sawtooth', 0.08, 0, 58);
                    this._tone(160, 0.25, 'triangle', 0.05, 0.22, 120);
                    break;
                case 'geiger':
                    this._tone(1800, 0.015, 'square', 0.04, 0);
                    this._tone(2400, 0.012, 'square', 0.03, 0.05);
                    this._tone(1500, 0.015, 'square', 0.04, 0.11);
                    break;
                case 'loot':
                    this._tone(660, 0.07, 'triangle', 0.07, 0);
                    this._tone(990, 0.12, 'triangle', 0.07, 0.06);
                    break;
                case 'campfire':
                    this._tone(320, 0.08, 'sine', 0.04, 0, 480);
                    break;
                case 'craft':
                    this._tone(420, 0.06, 'triangle', 0.07, 0, 560);
                    this._tone(680, 0.09, 'square', 0.06, 0.07, 880);
                    break;
                case 'error':
                    this._tone(190, 0.18, 'square', 0.08, 0, 130);
                    break;
                default:
                    this._tone(660, 0.05, 'triangle', 0.05);
            }
        },
        _radioTimer: null,
        _radioStep: 0,
        _radioNotes: [220, 261.63, 329.63, 293.66, 220, 246.94, 329.63, 196],
        isRadioOn: function() {
            return !!this._radioTimer;
        },
        toggleRadio: function() {
            if (this._radioTimer) {
                clearInterval(this._radioTimer);
                this._radioTimer = null;
                this.play('click');
                return false;
            }
            if (!window.PipSettings || !window.PipSettings.get('sound')) {
                if (typeof UI !== 'undefined' && UI.log) UI.log('Aktiviere zuerst Pip-Boy Töne in den Einstellungen.', 'text-yellow-400');
                return false;
            }
            this._radioStep = 0;
            this._radioTimer = setInterval(() => {
                if (!window.PipSettings || !window.PipSettings.get('sound')) {
                    clearInterval(this._radioTimer);
                    this._radioTimer = null;
                    return;
                }
                const note = this._radioNotes[this._radioStep % this._radioNotes.length];
                this._tone(note, 0.48, 'triangle', 0.025, 0);
                if (this._radioStep % 4 === 0) this._tone(note * 0.5, 0.65, 'sine', 0.02, 0.02);
                this._radioStep++;
            }, 680);
            this.play('open');
            if (typeof window !== 'undefined' && window.WastelandRadio && typeof Game !== 'undefined' && Game.state) {
                window.WastelandRadio.broadcast(Game.state, true);
            }
            return true;
        }
    };
})();

Object.assign(UI, {
    applySettings: function() {
        if (window.PipSettings) window.PipSettings.apply();
    },

    showSettings: function() {
        if (typeof this.schliesseMenueUndUnterfenster === 'function') {
            this.schliesseMenueUndUnterfenster('ui-dialog-overlay');
        }
        const overlay = this.restoreOverlay();
        overlay.style.display = 'flex';
        overlay.innerHTML = '';
        if (Game && Game.state) Game.state.inDialog = true;
        if (typeof this._trapEscKey === 'function') this._trapEscKey();
        if (window.PipAudio) window.PipAudio.play('open');

        const box = document.createElement('div');
        box.className = 'pip-modal-box max-w-lg max-h-[85vh] flex flex-col pointer-events-auto';
        box.onclick = (e) => e.stopPropagation();

        const renderBody = () => {
            const s = window.PipSettings.getAll();
            const volPct = Math.round(s.soundVolume * 100);
            const row = (key, label, desc, val) => `
                <div class="pip-card flex items-center justify-between gap-3 p-3">
                    <div class="min-w-0">
                        <div class="text-green-300 font-bold text-base tracking-wide">${label}</div>
                        <div class="text-green-600 font-mono text-xs">${desc}</div>
                    </div>
                    <button type="button" data-setting-toggle="${key}" class="action-button shrink-0 min-w-[74px] text-center text-sm ${val ? 'border-green-400 text-[#39ff14] bg-green-950/60' : 'border-red-700 text-red-400 bg-black'}">
                        ${val ? 'EIN' : 'AUS'}
                    </button>
                </div>`;

            box.innerHTML = `
                <div class="pip-header mb-3">
                    <h2 class="pip-title">SYSTEM-EINSTELLUNGEN</h2>
                </div>
                <div class="flex-1 overflow-y-auto custom-scrollbar space-y-4 pr-1 text-left">
                    <div>
                        <div class="text-yellow-400 font-bold text-xs tracking-[0.2em] mb-2 uppercase">Benachrichtigungen</div>
                        <div class="space-y-2">
                            ${row('notifications', 'HUD-BENACHRICHTIGUNGEN', 'Zeigt Meldungen & Funde als Popup oben rechts.', s.notifications)}
                            ${row('questBanners', 'MISSIONS-BANNER', 'Große Einblendung beim Abschluss einer Mission.', s.questBanners)}
                            ${row('socialPopups', 'FREUNDE-FUNK', 'Hinweise bei eingehenden Freundschaftsanfragen.', s.socialPopups)}
                        </div>
                    </div>
                    <div>
                        <div class="text-yellow-400 font-bold text-xs tracking-[0.2em] mb-2 uppercase">Töne & Audio</div>
                        <div class="space-y-2">
                            ${row('sound', 'PIP-BOY TÖNE', 'Synthetische Klick-, Kampf- und Signal-Töne.', s.sound)}
                            ${row('haptics', 'VIBRATION / HAPTIK', 'Kurzes Vibrieren bei Treffern, Krits & Pings (Mobil).', s.haptics)}
                            <div class="pip-card flex flex-col gap-2 p-3">
                                <div class="flex justify-between items-center text-sm">
                                    <span class="text-green-300 font-bold">LAUTSTÄRKE</span>
                                    <span id="settings-vol-label" class="text-yellow-400 font-mono font-bold">${volPct}%</span>
                                </div>
                                <div class="flex items-center gap-3">
                                    <input id="settings-vol-range" type="range" min="0" max="100" step="5" value="${volPct}" class="w-full accent-[#39ff14] cursor-pointer" ${s.sound ? '' : 'disabled'}>
                                    <button type="button" id="btn-settings-test-sound" class="action-button shrink-0 text-xs px-2 py-1" ${s.sound ? '' : 'disabled'}>TEST</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div class="text-yellow-400 font-bold text-xs tracking-[0.2em] mb-2 uppercase">Grafik & Effekte</div>
                        <div class="space-y-2">
                            <div class="pip-card flex flex-col gap-2 p-3">
                                <div class="text-green-300 font-bold text-base tracking-wide">PHOSPHOR-FARBSCHEMA</div>
                                <div class="text-green-600 font-mono text-xs">Wähle die klassische Röhrenfarbe deines Pip-Boy.</div>
                                <div class="grid grid-cols-3 gap-2">
                                    <button type="button" data-setting-theme="green" class="action-button text-xs py-1 ${s.pipTheme === 'green' ? 'border-green-400 text-[#39ff14] bg-green-950/60 font-bold' : 'border-green-800 text-green-500'}">VAULT-GRÜN</button>
                                    <button type="button" data-setting-theme="amber" class="action-button text-xs py-1 ${s.pipTheme === 'amber' ? 'border-yellow-400 text-yellow-300 bg-yellow-950/50 font-bold' : 'border-yellow-800 text-yellow-500'}">MOJAVE-AMBER</button>
                                    <button type="button" data-setting-theme="cyan" class="action-button text-xs py-1 ${s.pipTheme === 'cyan' ? 'border-cyan-400 text-cyan-300 bg-cyan-950/50 font-bold' : 'border-cyan-800 text-cyan-500'}">VAULT-CYAN</button>
                                </div>
                            </div>
                            ${row('particles', 'PARTIKEL & WETTER', 'Asche, Regen, Rad-Stürme und Treffer-Funken.', s.particles)}
                            ${row('crtEffects', 'CRT-BILDSCHIRM-EFFEKT', 'Scanlines und leichtes Röhrenmonitor-Flimmern.', s.crtEffects)}
                            ${row('crtArtworkTint', 'CRT-ARTWORK-FILTER', 'Tönt alle Bilder klassisch in der Phosphor-Farbe ein.', s.crtArtworkTint)}
                            ${row('animations', 'ANIMATIONEN & ÜBERGÄNGE', 'Vault-/Stadt-Sequenzen und Bildschirm-Rütteln.', s.animations)}
                            ${row('dayNightLighting', 'TAG-/NACHT-LICHT & LAMPE', 'Dynamische Dunkelheit und Taschenlampenkegel.', s.dayNightLighting)}
                            ${row('combatLog', 'V.A.T.S. KAMPF-LOG', 'Zeigt die Schadens- & Trefferleiste im Kampf standardmäßig an.', s.combatLog)}
                        </div>
                    </div>
                </div>
                <div class="flex gap-2 mt-4 pt-3 border-t border-green-900/60 shrink-0">
                    <button type="button" id="btn-settings-reset" class="action-button flex-1 text-yellow-400 border-yellow-600 text-sm">STANDARD</button>
                    <button type="button" id="btn-settings-close" class="action-button flex-1 border-red-500 text-red-400 text-sm">SCHLIESSEN (ESC)</button>
                </div>
            `;

            box.querySelectorAll('[data-setting-toggle]').forEach(btn => {
                btn.onclick = () => {
                    const key = btn.getAttribute('data-setting-toggle');
                    const next = !window.PipSettings.get(key);
                    window.PipSettings.set(key, next);
                    if (window.PipAudio && next) window.PipAudio.play('click');
                    renderBody();
                };
            });

            box.querySelectorAll('[data-setting-theme]').forEach(btn => {
                btn.onclick = () => {
                    const theme = btn.getAttribute('data-setting-theme');
                    window.PipSettings.set('pipTheme', theme);
                    if (window.PipAudio) window.PipAudio.play('click');
                    renderBody();
                };
            });

            const range = box.querySelector('#settings-vol-range');
            const volLabel = box.querySelector('#settings-vol-label');
            if (range) {
                range.oninput = () => {
                    const v = Number(range.value) / 100;
                    if (volLabel) volLabel.textContent = `${range.value}%`;
                    window.PipSettings.set('soundVolume', v);
                };
            }

            const testBtn = box.querySelector('#btn-settings-test-sound');
            if (testBtn) {
                testBtn.onclick = () => {
                    if (window.PipAudio) window.PipAudio.play('quest');
                };
            }

            const resetBtn = box.querySelector('#btn-settings-reset');
            if (resetBtn) {
                resetBtn.onclick = () => {
                    window.PipSettings.reset();
                    if (window.PipAudio) window.PipAudio.play('click');
                    renderBody();
                };
            }

            const closeBtn = box.querySelector('#btn-settings-close');
            if (closeBtn) {
                closeBtn.onclick = () => this.leaveDialog();
            }
        };

        renderBody();
        overlay.appendChild(box);
    }
});
