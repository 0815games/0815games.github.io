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
        radioVolume: 0.4,
        radioTrack: 0,
        haptics: true,
        particles: true,
        crtEffects: true,
        crtArtworkTint: false,
        pipTheme: 'green',
        fontSize: 'normal',
        highContrast: false,
        animations: true,
        dayNightLighting: true,
        renderMode: '2d',
        quality3d: 'medium',
        autoQuality3d: true,
        camera3dPreset: 'iso',
        controls3dMode: 'stick_cam',
        cameraSensitivity3d: 1.0,
        stickDeadzone3d: 'normal',
        invertCameraY3d: false,
        preload3d: 'wifi'
    };

    function sanitize(raw) {
        const out = { ...DEFAULTS };
        if (!raw || typeof raw !== 'object') return out;
        for (const key of ['notifications', 'questBanners', 'socialPopups', 'combatLog', 'sound', 'haptics', 'particles', 'crtEffects', 'crtArtworkTint', 'highContrast', 'animations', 'dayNightLighting', 'autoQuality3d', 'invertCameraY3d']) {
            if (typeof raw[key] === 'boolean') out[key] = raw[key];
        }
        if (['green', 'amber', 'cyan'].includes(raw.pipTheme)) {
            out.pipTheme = raw.pipTheme;
        }
        if (['2d', '3d'].includes(raw.renderMode)) {
            out.renderMode = raw.renderMode;
        }
        if (['low', 'medium', 'high'].includes(raw.quality3d)) {
            out.quality3d = raw.quality3d;
        }
        if (['iso', 'chase', 'top'].includes(raw.camera3dPreset)) {
            out.camera3dPreset = raw.camera3dPreset;
        }
        if (['stick_cam', 'autorun_cam', 'tap_cam'].includes(raw.controls3dMode)) {
            out.controls3dMode = raw.controls3dMode;
        }
        if (['tight', 'normal', 'wide'].includes(raw.stickDeadzone3d)) {
            out.stickDeadzone3d = raw.stickDeadzone3d;
        } else if (typeof raw.stickDeadzone3d === 'number' && Number.isFinite(raw.stickDeadzone3d)) {
            out.stickDeadzone3d = Math.max(6, Math.min(24, Math.round(raw.stickDeadzone3d)));
        }
        if (typeof raw.cameraSensitivity3d === 'number' && Number.isFinite(raw.cameraSensitivity3d)) {
            out.cameraSensitivity3d = Math.max(0.5, Math.min(2.0, Math.round(raw.cameraSensitivity3d * 20) / 20));
        }
        if (['off', 'wifi', 'always'].includes(raw.preload3d)) {
            out.preload3d = raw.preload3d;
        }
        if (['normal', 'large', 'xlarge'].includes(raw.fontSize)) {
            out.fontSize = raw.fontSize;
        }
        if (typeof raw.soundVolume === 'number' && Number.isFinite(raw.soundVolume)) {
            out.soundVolume = Math.max(0, Math.min(1, raw.soundVolume));
        }
        if (typeof raw.radioVolume === 'number' && Number.isFinite(raw.radioVolume)) {
            out.radioVolume = Math.max(0, Math.min(1, raw.radioVolume));
        }
        if (typeof raw.radioTrack === 'number' && Number.isFinite(raw.radioTrack)) {
            out.radioTrack = Math.max(0, Math.min(3, Math.floor(raw.radioTrack)));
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
        reloadGame: function() {
            if (typeof window !== 'undefined' && window.location && typeof window.location.reload === 'function') {
                window.location.reload();
            }
        },
        apply: function() {
            if (typeof document === 'undefined' || !document.body) return;
            document.body.classList.toggle('no-crt', !current.crtEffects);
            document.body.classList.toggle('reduced-fx', !current.animations);
            document.body.classList.toggle('crt-artwork-tint', !!current.crtArtworkTint);
            document.body.classList.toggle('high-contrast', !!current.highContrast);
            const fontScale = current.fontSize === 'xlarge' ? '1.24' : (current.fontSize === 'large' ? '1.12' : '1');
            if (document.documentElement) {
                document.documentElement.style.setProperty('--pip-font-scale', fontScale);
                document.documentElement.dataset.pipFontSize = current.fontSize || 'normal';
            }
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
            if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.applyQuality === 'function') {
                window.World3D.applyQuality(current.quality3d || 'medium');
            }
            if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.setAutoQuality === 'function') {
                window.World3D.setAutoQuality(current.autoQuality3d !== false);
            }
            if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.setCameraPreset === 'function') {
                window.World3D.setCameraPreset(current.camera3dPreset || 'iso', { fromSettings: true });
            }
            if (typeof UI !== 'undefined' && typeof UI.sync3dTouchControls === 'function') {
                UI.sync3dTouchControls();
            }
        }
    };

    window.PipAudio = {
        _ctx: null,
        _noiseBuffer: null,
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
        _getNoiseBuffer: function(ctx) {
            if (!ctx || typeof ctx.createBuffer !== 'function') return null;
            if (this._noiseBuffer && this._noiseBufferCtx === ctx) return this._noiseBuffer;
            try {
                const sampleRate = ctx.sampleRate || 44100;
                const length = Math.max(1024, Math.floor(sampleRate * 1.0));
                const buf = ctx.createBuffer(1, length, sampleRate);
                const data = buf.getChannelData(0);
                for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
                this._noiseBuffer = buf;
                this._noiseBufferCtx = ctx;
                return buf;
            } catch (e) {
                return null;
            }
        },
        _getVol: function(channel = 'sfx') {
            if (!window.PipSettings || !window.PipSettings.get('sound')) return 0;
            const key = channel === 'radio' ? 'radioVolume' : 'soundVolume';
            const vol = window.PipSettings.get(key);
            return (typeof vol === 'number' && Number.isFinite(vol) && vol > 0) ? vol : 0;
        },
        _tone: function(freq, duration, type = 'square', gainPeak = 0.08, delay = 0, endFreq = null, channel = 'sfx') {
            const vol = this._getVol(channel);
            if (!vol) return;
            const ctx = this._ensureCtx();
            if (!ctx) return;

            try {
                const start = (ctx.currentTime || 0) + delay;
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
        _noise: function(duration, filterType = 'lowpass', freq = 1000, gainPeak = 0.08, delay = 0, endFreq = null, q = 1, channel = 'sfx') {
            const vol = this._getVol(channel);
            if (!vol) return;
            const ctx = this._ensureCtx();
            const buf = this._getNoiseBuffer(ctx);
            if (!ctx || !buf || typeof ctx.createBufferSource !== 'function') return;

            try {
                const start = (ctx.currentTime || 0) + delay;
                const src = ctx.createBufferSource();
                src.buffer = buf;
                src.loop = duration > 0.9;
                const gain = ctx.createGain();
                const peak = Math.max(0.001, gainPeak * vol);
                gain.gain.setValueAtTime(0.0001, start);
                gain.gain.linearRampToValueAtTime(peak, start + Math.min(0.012, duration * 0.25));
                gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

                if (typeof ctx.createBiquadFilter === 'function') {
                    const filter = ctx.createBiquadFilter();
                    filter.type = filterType;
                    filter.frequency.setValueAtTime(Math.max(40, freq), start);
                    if (endFreq !== null && typeof filter.frequency.exponentialRampToValueAtTime === 'function') {
                        filter.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), start + duration);
                    }
                    if (filter.Q) filter.Q.value = q;
                    src.connect(filter);
                    filter.connect(gain);
                } else {
                    src.connect(gain);
                }
                gain.connect(ctx.destination);
                src.start(start);
                src.stop(start + duration + 0.02);
            } catch (e) { /* Noise-Audio-Fehler abfangen */ }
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
                case 'vats_open':
                    this._tone(440, 0.06, 'square', 0.065, 0, 660);
                    this._tone(880, 0.09, 'triangle', 0.075, 0.05, 1175);
                    break;
                case 'vats_lock':
                    this._tone(1040, 0.025, 'square', 0.038, 0, 1240);
                    break;
                case 'shot_laser':
                    this._tone(1320, 0.09, 'sawtooth', 0.075, 0, 320);
                    this._tone(960, 0.07, 'sine', 0.04, 0.02, 240);
                    this._noise(0.06, 'highpass', 2600, 0.04, 0, 900, 1.8);
                    break;
                case 'shot_plasma':
                    this._tone(420, 0.12, 'sawtooth', 0.08, 0, 180);
                    this._tone(840, 0.09, 'triangle', 0.06, 0.03, 520);
                    this._noise(0.11, 'bandpass', 1800, 0.05, 0.01, 520, 2.5);
                    break;
                case 'shot_gun':
                    this._noise(0.11, 'lowpass', 1250, 0.14, 0, 180, 0.8);
                    this._tone(160, 0.09, 'triangle', 0.09, 0, 48);
                    break;
                case 'shot_melee':
                    this._noise(0.08, 'bandpass', 1100, 0.075, 0, 340, 1.4);
                    this._tone(310, 0.07, 'triangle', 0.055, 0, 110);
                    break;
                case 'explosion':
                    this._noise(0.38, 'lowpass', 920, 0.18, 0, 95, 0.7);
                    this._tone(115, 0.34, 'sine', 0.14, 0, 28);
                    this.vibrate([30, 20, 45]);
                    break;
                case 'emp':
                    this._noise(0.22, 'bandpass', 2600, 0.11, 0, 380, 3.0);
                    this._tone(1560, 0.18, 'sawtooth', 0.08, 0, 190);
                    this.vibrate([18, 18, 28]);
                    break;
                case 'hit':
                    this._noise(0.07, 'lowpass', 720, 0.085, 0, 180);
                    this._tone(210, 0.09, 'sawtooth', 0.08, 0, 95);
                    this.vibrate(18);
                    break;
                case 'crit':
                    this._noise(0.12, 'bandpass', 1400, 0.09, 0, 420);
                    this._tone(340, 0.08, 'sawtooth', 0.10, 0, 680);
                    this._tone(740, 0.14, 'square', 0.09, 0.07, 440);
                    this.vibrate([22, 28, 42]);
                    break;
                case 'miss':
                    this._noise(0.06, 'highpass', 1400, 0.03, 0, 600);
                    this._tone(280, 0.10, 'sine', 0.045, 0, 140);
                    break;
                case 'damage':
                    this._noise(0.12, 'lowpass', 580, 0.11, 0, 120);
                    this._tone(140, 0.14, 'sawtooth', 0.09, 0, 65);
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
                    this._noise(0.42, 'lowpass', 340, 0.085, 0, 90);
                    this._tone(95, 0.45, 'sawtooth', 0.08, 0, 58);
                    this._tone(160, 0.25, 'triangle', 0.05, 0.22, 120);
                    break;
                case 'geiger':
                    this._noise(0.012, 'highpass', 3200, 0.06, 0);
                    this._noise(0.010, 'highpass', 3800, 0.05, 0.038);
                    this._noise(0.014, 'highpass', 2900, 0.065, 0.095);
                    this._noise(0.011, 'highpass', 3500, 0.045, 0.142);
                    break;
                case 'weather_rain':
                    this._noise(0.45, 'bandpass', 1600, 0.035, 0, 1200, 0.7);
                    break;
                case 'weather_radstorm':
                    this._noise(0.55, 'lowpass', 520, 0.07, 0, 180, 1.1);
                    this._tone(72, 0.50, 'sine', 0.05, 0, 54);
                    break;
                case 'loot':
                    this._tone(660, 0.07, 'triangle', 0.07, 0);
                    this._tone(990, 0.12, 'triangle', 0.07, 0.06);
                    break;
                case 'campfire':
                    this._noise(0.09, 'bandpass', 2400, 0.025, 0, 1600, 2.0);
                    this._tone(320, 0.08, 'sine', 0.04, 0, 480);
                    break;
                case 'cook_sizzle':
                    this._noise(0.26, 'bandpass', 3200, 0.04, 0, 2100, 1.8);
                    this._noise(0.18, 'bandpass', 4200, 0.03, 0.22, 2600, 2.2);
                    this._tone(240, 0.14, 'sine', 0.035, 0.04, 340);
                    break;
                case 'cook_burnt':
                    this._noise(0.28, 'lowpass', 1800, 0.06, 0, 420, 1.2);
                    this._tone(260, 0.14, 'sawtooth', 0.065, 0, 140);
                    this._tone(145, 0.22, 'square', 0.055, 0.12, 92);
                    break;
                case 'craft':
                    this._noise(0.06, 'bandpass', 1800, 0.05, 0, 900);
                    this._tone(420, 0.06, 'triangle', 0.07, 0, 560);
                    this._tone(680, 0.09, 'square', 0.06, 0.07, 880);
                    break;
                case 'ui':
                    this._tone(920, 0.035, 'triangle', 0.04, 0, 740);
                    break;
                case 'heal':
                    this._noise(0.18, 'highpass', 2400, 0.045, 0, 1200, 1.4);
                    this._tone(523.25, 0.11, 'triangle', 0.055, 0.03, 659.25);
                    this._tone(783.99, 0.18, 'sine', 0.05, 0.10, 987.77);
                    this.vibrate([12, 24, 16]);
                    break;
                case 'companion_attack':
                    this._noise(0.07, 'bandpass', 1500, 0.065, 0, 460, 1.5);
                    this._tone(360, 0.08, 'sawtooth', 0.06, 0, 160);
                    this._tone(540, 0.07, 'triangle', 0.045, 0.04, 720);
                    this.vibrate(14);
                    break;
                case 'footstep':
                    this._noise(0.035, 'lowpass', 720, 0.022, 0, 260, 0.9);
                    break;
                case 'footstep_water':
                    this._noise(0.08, 'bandpass', 1900, 0.032, 0, 780, 1.6);
                    this._tone(420, 0.05, 'sine', 0.015, 0.01, 240);
                    break;
                case 'footstep_stone':
                    this._noise(0.028, 'bandpass', 1450, 0.026, 0, 520, 1.2);
                    this._tone(190, 0.03, 'triangle', 0.016, 0, 110);
                    break;
                case 'cave_drip':
                    this._tone(1180, 0.065, 'sine', 0.022, 0, 1740);
                    this._tone(1680, 0.045, 'sine', 0.012, 0.08, 1220);
                    break;
                case 'wind_gust':
                    this._noise(0.65, 'bandpass', 620, 0.026, 0, 290, 1.1);
                    break;
                case 'wind_breeze':
                    this._noise(0.85, 'bandpass', 420, 0.015, 0, 220, 0.9);
                    break;
                case 'night_crickets':
                    this._tone(3400, 0.032, 'sine', 0.012, 0, 3650);
                    this._tone(3450, 0.032, 'sine', 0.011, 0.065, 3600);
                    break;
                case 'town_chatter':
                    this._noise(0.32, 'bandpass', 760, 0.016, 0, 520, 1.6);
                    this._tone(210, 0.06, 'triangle', 0.012, 0.08, 250);
                    break;
                case 'error':
                    this._tone(190, 0.18, 'square', 0.08, 0, 130);
                    break;
                default:
                    this._tone(660, 0.05, 'triangle', 0.05);
            }
        },
        _lastAmbienceGeigerMs: 0,
        _lastAmbienceEnvMs: 0,
        _lastFootstepMs: 0,
        playGeigerPulse: function(intensity = 0.5) {
            const norm = Math.max(0.05, Math.min(1, Number(intensity) || 0.5));
            const clicks = norm >= 0.78 ? 4 : (norm >= 0.45 ? 3 : (norm >= 0.2 ? 2 : 1));
            for (let i = 0; i < clicks; i++) {
                const freq = 2800 + ((i * 530) % 1200);
                const delay = i === 0 ? 0 : (0.028 + i * (0.042 - norm * 0.018));
                this._noise(0.011, 'highpass', freq, 0.035 + norm * 0.035, Math.max(0, delay));
            }
            return clicks;
        },
        playFootstep: function(tileCh = '.', nowMs = Date.now()) {
            const interval = (tileCh === '~' || tileCh === 'b' || tileCh === 'p') ? 320 : 280;
            if (nowMs - this._lastFootstepMs < interval) return false;
            this._lastFootstepMs = nowMs;
            if (tileCh === '~' || tileCh === 'b' || tileCh === 'p') {
                this.play('footstep_water');
                return 'footstep_water';
            }
            if (tileCh === '=' || tileCh === '#' || tileCh === 'D' || tileCh === '^' || tileCh === 'Y' || tileCh === '+') {
                this.play('footstep_stone');
                return 'footstep_stone';
            }
            this.play('footstep');
            return 'footstep';
        },
        tickAmbience: function(opts = {}) {
            if (!window.PipSettings || !window.PipSettings.get('sound')) return { geiger: false, env: null };
            const nowMs = Number.isFinite(opts.nowMs) ? opts.nowMs : Date.now();
            const radIntensity = Math.max(0, Math.min(1, Number(opts.radIntensity) || 0));
            let geigerPlayed = false;
            if (radIntensity >= 0.08) {
                const geigerInterval = Math.round(2200 - radIntensity * 1850);
                if (nowMs - this._lastAmbienceGeigerMs >= Math.max(240, geigerInterval)) {
                    this._lastAmbienceGeigerMs = nowMs;
                    this.playGeigerPulse(radIntensity);
                    geigerPlayed = true;
                }
            }
            let envPlayed = null;
            const weatherKind = String(opts.weatherKind || 'clear').toLowerCase();
            const isDungeon = Boolean(opts.isDungeon);
            const inCityHub = Boolean(opts.inCityHub);
            const isNight = Boolean(opts.isNight);
            const envInterval = isDungeon ? 5200 : (inCityHub ? 7400 : (weatherKind === 'rain' || weatherKind === 'radstorm' ? 3800 : (weatherKind === 'clear' ? 7000 : 5800)));
            if (nowMs - this._lastAmbienceEnvMs >= envInterval) {
                if (isDungeon) {
                    this._lastAmbienceEnvMs = nowMs;
                    this.play('cave_drip');
                    envPlayed = 'cave_drip';
                } else if (inCityHub) {
                    this._lastAmbienceEnvMs = nowMs;
                    this.play('town_chatter');
                    envPlayed = 'town_chatter';
                } else if (weatherKind === 'radstorm') {
                    this._lastAmbienceEnvMs = nowMs;
                    this.play('weather_radstorm');
                    envPlayed = 'weather_radstorm';
                } else if (weatherKind === 'rain') {
                    this._lastAmbienceEnvMs = nowMs;
                    this.play('weather_rain');
                    envPlayed = 'weather_rain';
                } else if (weatherKind === 'dust' || weatherKind === 'sandstorm' || weatherKind === 'fog' || weatherKind === 'ash') {
                    this._lastAmbienceEnvMs = nowMs;
                    this.play('wind_gust');
                    envPlayed = 'wind_gust';
                } else if (isNight) {
                    this._lastAmbienceEnvMs = nowMs;
                    this.play('night_crickets');
                    envPlayed = 'night_crickets';
                } else {
                    this._lastAmbienceEnvMs = nowMs;
                    this.play('wind_breeze');
                    envPlayed = 'wind_breeze';
                }
            }
            return { geiger: geigerPlayed, env: envPlayed };
        },
        _radioTimer: null,
        _radioStep: 0,
        _radioTracks: [
            {
                id: 'wasteland_blues',
                name: 'Ödland-Blues (92.4 FM)',
                tempoMs: 680,
                wave: 'triangle',
                notes: [220, 261.63, 329.63, 293.66, 220, 246.94, 329.63, 196, 174.61, 220, 261.63, 246.94]
            },
            {
                id: 'mojave_night',
                name: 'Mojave-Nacht (Sternenlicht AM)',
                tempoMs: 760,
                wave: 'sine',
                notes: [146.83, 220, 261.63, 293.66, 329.63, 293.66, 220, 196, 174.61, 196, 220, 146.83]
            },
            {
                id: 'bunker_echo',
                name: 'Bunker-Echo (Enklave-Relais)',
                tempoMs: 840,
                wave: 'sine',
                notes: [130.81, 196, 233.08, 196, 155.56, 233.08, 261.63, 196, 130.81, 174.61, 196, 155.56]
            },
            {
                id: 'sector_silence',
                name: 'Sektor-Stille (Geiger-Ambient)',
                tempoMs: 920,
                wave: 'triangle',
                notes: [110, 0, 164.81, 0, 196, 164.81, 0, 130.81, 0, 146.83, 0, 110]
            }
        ],
        getRadioTracks: function() {
            return this._radioTracks.map((t, idx) => ({ index: idx, id: t.id, name: t.name }));
        },
        getRadioTrack: function() {
            const idx = window.PipSettings ? Number(window.PipSettings.get('radioTrack') || 0) : 0;
            return this._radioTracks[((idx % this._radioTracks.length) + this._radioTracks.length) % this._radioTracks.length];
        },
        setRadioTrack: function(index) {
            const len = this._radioTracks.length;
            const norm = ((Math.floor(Number(index) || 0) % len) + len) % len;
            if (window.PipSettings) window.PipSettings.set('radioTrack', norm);
            this._radioStep = 0;
            if (this._radioTimer) {
                clearInterval(this._radioTimer);
                this._radioTimer = null;
                this._startRadioLoop();
            }
            return this.getRadioTrack();
        },
        nextRadioTrack: function() {
            const cur = window.PipSettings ? Number(window.PipSettings.get('radioTrack') || 0) : 0;
            return this.setRadioTrack(cur + 1);
        },
        _startRadioLoop: function() {
            const track = this.getRadioTrack();
            this._radioStep = 0;
            this._noise(0.16, 'bandpass', 1900, 0.035, 0, 1100, 1.5, 'radio');
            this._radioTimer = setInterval(() => {
                if (!window.PipSettings || !window.PipSettings.get('sound')) {
                    clearInterval(this._radioTimer);
                    this._radioTimer = null;
                    return;
                }
                const active = this.getRadioTrack();
                const note = active.notes[this._radioStep % active.notes.length];
                if (note > 0) {
                    this._tone(note, 0.56, active.wave || 'triangle', 0.032, 0, null, 'radio');
                }
                if (this._radioStep % 4 === 0) {
                    const bass = (note > 0 ? note : 146.83) * 0.5;
                    this._tone(bass, 0.72, 'sine', 0.025, 0.02, null, 'radio');
                    if (active.id === 'sector_silence') {
                        this._noise(0.18, 'bandpass', 1400, 0.015, 0.05, 800, 1.0, 'radio');
                    }
                }
                this._radioStep++;
            }, track.tempoMs || 680);
        },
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
            this._startRadioLoop();
            this.play('open');
            if (typeof window !== 'undefined' && window.WastelandRadio && typeof Game !== 'undefined' && Game.state) {
                window.WastelandRadio.broadcast(Game.state, true);
            }
            return true;
        }
    };

    function sanitizeParsedValue(val) {
        if (Array.isArray(val)) return val.map(sanitizeParsedValue);
        if (val && typeof val === 'object') {
            const clean = {};
            for (const key of Object.keys(val)) {
                if (key === '__proto__' || key === 'constructor' || key === 'prototype') continue;
                clean[key] = sanitizeParsedValue(val[key]);
            }
            return clean;
        }
        return val;
    }

    window.PipSaveBackup = {
        getCurrentState: function() {
            if (typeof Game !== 'undefined' && Game.state) return Game.state;
            try {
                const raw = localStorage.getItem('pipboy_save');
                return raw ? JSON.parse(raw) : null;
            } catch (_) {
                return null;
            }
        },
        serializeSave: function(state) {
            const src = state || this.getCurrentState();
            if (!src || typeof src !== 'object') return null;
            const copy = sanitizeParsedValue(JSON.parse(JSON.stringify(src)));
            delete copy.enemy;
            copy.inDialog = false;
            return JSON.stringify({
                format: 'pipboy3000-save',
                version: 1,
                exportedAt: new Date().toISOString(),
                state: copy
            }, null, 2);
        },
        validateImport: function(rawText) {
            if (typeof rawText !== 'string' || !rawText.trim()) {
                return { ok: false, error: 'Leere Datei oder kein JSON-Text.' };
            }
            let parsed;
            try {
                parsed = sanitizeParsedValue(JSON.parse(rawText));
            } catch (e) {
                return { ok: false, error: 'Ungültiges JSON-Format.' };
            }
            const candidate = (parsed && parsed.format === 'pipboy3000-save' && parsed.state && typeof parsed.state === 'object')
                ? parsed.state
                : parsed;
            if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
                return { ok: false, error: 'Kein gültiger Pip-Boy Spielstand.' };
            }
            if (typeof candidate.playerName !== 'string' || !candidate.playerName.trim()) {
                return { ok: false, error: 'Spielstand enthält keinen gültigen Charakternamen.' };
            }
            if (typeof candidate.lvl !== 'number' || !Number.isFinite(candidate.lvl) || candidate.lvl < 1) {
                return { ok: false, error: 'Spielstand enthält kein gültiges Level.' };
            }
            if (!candidate.stats || typeof candidate.stats !== 'object' || !Array.isArray(candidate.inventory) || !candidate.player || typeof candidate.player !== 'object') {
                return { ok: false, error: 'Unvollständige Spielstand-Struktur (stats/inventory/player).' };
            }
            if (candidate.isGameOver === true || (typeof candidate.hp === 'number' && candidate.hp <= 0)) {
                return { ok: false, error: 'Verstorbene Permadeath-Spielstände können nicht importiert werden.' };
            }
            return { ok: true, state: candidate };
        },
        exportToFile: function() {
            const state = this.getCurrentState();
            const json = this.serializeSave(state);
            if (!json) {
                if (typeof UI !== 'undefined' && UI.log) UI.log('Kein aktiver Spielstand zum Exportieren vorhanden.', 'text-yellow-400');
                return null;
            }
            const safeName = String(state.playerName || 'survivor').replace(/[^a-zA-Z0-9_-]/g, '_').slice(0, 24) || 'survivor';
            const lvl = Number(state.lvl || 1);
            const filename = `pipboy-save-${safeName}-lvl${lvl}.json`;
            try {
                if (typeof Blob !== 'undefined' && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function' && typeof document !== 'undefined') {
                    const blob = new Blob([json], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = filename;
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    setTimeout(() => { try { URL.revokeObjectURL(url); } catch (_) {} }, 1000);
                }
            } catch (_) { /* Download im Headless/Test-DOM still übergehen */ }
            if (typeof UI !== 'undefined' && UI.log) UI.log(`💾 Backup exportiert: ${filename}`, 'text-[#39ff14]');
            if (window.PipAudio) window.PipAudio.play('craft');
            return json;
        },
        importFromText: function(rawText) {
            if (window.CoopSaveGuard && window.CoopSaveGuard.isLocked && window.CoopSaveGuard.isLocked()) {
                return { ok: false, error: 'Import während einer aktiven Koop-Gast-Sitzung gesperrt.' };
            }
            const check = this.validateImport(rawText);
            if (!check.ok) {
                if (typeof UI !== 'undefined' && UI.log) UI.log(`❌ Save-Import fehlgeschlagen: ${check.error}`, 'text-red-400');
                if (window.PipAudio) window.PipAudio.play('error');
                return check;
            }
            const imported = check.state;
            const slotIndex = (typeof Game !== 'undefined' && Game.state && typeof Game.state.saveSlot === 'number')
                ? Game.state.saveSlot
                : (typeof imported.saveSlot === 'number' ? imported.saveSlot : 0);
            try { localStorage.setItem('pipboy_save', JSON.stringify(imported)); } catch (_) {}
            if (typeof Game !== 'undefined' && typeof Game.init === 'function') {
                Game.init(imported, null, slotIndex, null);
                if (typeof Game.saveGame === 'function') Game.saveGame(true);
            }
            if (typeof UI !== 'undefined') {
                if (typeof UI.leaveDialog === 'function') UI.leaveDialog();
                if (typeof UI.switchView === 'function') UI.switchView('map');
                if (typeof UI.log === 'function') UI.log(`📂 Spielstand geladen: ${imported.playerName} (Level ${imported.lvl})`, 'text-[#39ff14] font-bold');
            }
            if (window.PipAudio) window.PipAudio.play('quest');
            return { ok: true, name: imported.playerName, lvl: imported.lvl };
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
            overlay.dataset.menuSubwindow = '1';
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
            const radioPct = Math.round((typeof s.radioVolume === 'number' ? s.radioVolume : 0.4) * 100);
            const curTrack = (window.PipAudio && typeof window.PipAudio.getRadioTrack === 'function')
                ? window.PipAudio.getRadioTrack()
                : { name: 'Ödland-Blues (92.4 FM)' };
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

            const canSwitchRenderMode = (typeof window !== 'undefined' && window.World3D && typeof window.World3D.canSwitchInGame === 'function')
                ? window.World3D.canSwitchInGame()
                : Boolean(typeof Game !== 'undefined' && Game.state && !Game.state.isGameOver && Game.state.view === 'map');
            const renderModeDesc = canSwitchRenderMode
                ? 'Wechsel zwischen Standard 2D und Experimentellem 3D. Beim Umschalten wird dein Spielstand gespeichert und das Spiel neu geladen.'
                : '<span class="text-yellow-400">🔒 Wechsel nur in der Spielwelt (Karten-Ansicht, außerhalb von Kampf &amp; Minispielen) möglich.</span>';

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
                                    <span class="text-green-300 font-bold">SFX-LAUTSTÄRKE</span>
                                    <span id="settings-vol-label" class="text-yellow-400 font-mono font-bold">${volPct}%</span>
                                </div>
                                <div class="flex items-center gap-3">
                                    <input id="settings-vol-range" type="range" min="0" max="100" step="5" value="${volPct}" class="w-full accent-[#39ff14] cursor-pointer" ${s.sound ? '' : 'disabled'}>
                                    <button type="button" id="btn-settings-test-sound" class="action-button shrink-0 text-xs px-2 py-1" ${s.sound ? '' : 'disabled'}>TEST</button>
                                </div>
                                <div class="flex justify-between items-center text-sm pt-1 border-t border-green-900/50">
                                    <span class="text-green-300 font-bold">RADIO-LAUTSTÄRKE</span>
                                    <span id="settings-radio-vol-label" class="text-cyan-300 font-mono font-bold">${radioPct}%</span>
                                </div>
                                <div class="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                                    <input id="settings-radio-vol-range" type="range" min="0" max="100" step="5" value="${radioPct}" class="w-full min-w-0 accent-[#39ff14] cursor-pointer" ${s.sound ? '' : 'disabled'}>
                                    <button type="button" id="btn-settings-radio-track" class="action-button pip-setting-btn shrink-0 w-full sm:w-auto sm:max-w-[235px] border-cyan-500 text-cyan-300" title="${curTrack.name}" ${s.sound ? '' : 'disabled'}><span class="block w-full truncate text-center">📻 ${curTrack.name}</span></button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div class="text-yellow-400 font-bold text-xs tracking-[0.2em] mb-2 uppercase">Grafik & Effekte</div>
                        <div class="space-y-2">
                            <div class="pip-card flex flex-col gap-2 p-3">
                                <div class="text-green-300 font-bold text-base tracking-wide">KARTEN-ANSICHT (2D / 3D)</div>
                                <div id="settings-rendermode-desc" class="text-green-600 font-mono text-xs">${renderModeDesc}</div>
                                <div class="grid grid-cols-2 gap-2">
                                    <button type="button" data-setting-rendermode="2d" ${canSwitchRenderMode ? '' : 'disabled'} class="action-button pip-setting-btn ${s.renderMode !== '3d' ? 'border-green-400 text-[#39ff14] bg-green-950/60 font-bold' : 'border-green-800 text-green-500'} ${canSwitchRenderMode ? '' : 'opacity-50 cursor-not-allowed'}">STANDARD 2D</button>
                                    <button type="button" data-setting-rendermode="3d" ${canSwitchRenderMode ? '' : 'disabled'} class="action-button pip-setting-btn ${s.renderMode === '3d' ? 'border-cyan-400 text-cyan-300 bg-cyan-950/50 font-bold' : 'border-cyan-800 text-cyan-500'} ${canSwitchRenderMode ? '' : 'opacity-50 cursor-not-allowed'}">EXPERIMENTELLES 3D (BETA)</button>
                                </div>
                            </div>
                            <div class="pip-card flex flex-col gap-2 p-3">
                                <div class="text-green-300 font-bold text-base tracking-wide">3D-GRAFIKQUALITÄT</div>
                                <div class="text-green-600 font-mono text-xs">Steuert Schatten, Auflösung und Partikeldichte (sofort aktiv, ohne Neustart).</div>
                                <div class="grid grid-cols-3 gap-1.5 sm:gap-2">
                                    <button type="button" data-setting-quality3d="low" class="action-button pip-setting-btn ${s.quality3d === 'low' ? 'border-green-400 text-[#39ff14] bg-green-950/60 font-bold' : 'border-green-800 text-green-500'}">LEISTUNG</button>
                                    <button type="button" data-setting-quality3d="medium" class="action-button pip-setting-btn ${(s.quality3d || 'medium') === 'medium' ? 'border-cyan-400 text-cyan-300 bg-cyan-950/50 font-bold' : 'border-cyan-800 text-cyan-500'}">AUSGEWOGEN</button>
                                    <button type="button" data-setting-quality3d="high" class="action-button pip-setting-btn ${s.quality3d === 'high' ? 'border-yellow-400 text-yellow-300 bg-yellow-950/50 font-bold' : 'border-yellow-800 text-yellow-500'}">ULTRA</button>
                                </div>
                                <button type="button" data-setting-autoquality3d="1" class="action-button pip-setting-btn mt-1 ${s.autoQuality3d !== false ? 'border-green-400 text-[#39ff14] bg-green-950/60 font-bold' : 'border-green-800 text-green-500'}">AUTO-FPS-SKALIERUNG & LOD: ${s.autoQuality3d !== false ? 'AKTIV' : 'AUS'}</button>
                                <div class="text-green-600 font-mono text-[11px] pt-1 border-t border-green-900/50">3D-Kameramodus auf der Sektorkarte (Taste V):</div>
                                <div class="grid grid-cols-3 gap-1.5 sm:gap-2">
                                    <button type="button" data-setting-cam3d="iso" class="action-button pip-setting-btn ${(s.camera3dPreset || 'iso') === 'iso' ? 'border-green-400 text-[#39ff14] bg-green-950/60 font-bold' : 'border-green-800 text-green-500'}">ISOMETRISCH</button>
                                    <button type="button" data-setting-cam3d="chase" class="action-button pip-setting-btn ${s.camera3dPreset === 'chase' ? 'border-cyan-400 text-cyan-300 bg-cyan-950/50 font-bold' : 'border-cyan-800 text-cyan-500'}">VERFOLGER</button>
                                    <button type="button" data-setting-cam3d="top" class="action-button pip-setting-btn ${s.camera3dPreset === 'top' ? 'border-yellow-400 text-yellow-300 bg-yellow-950/50 font-bold' : 'border-yellow-800 text-yellow-500'}">TAKTIK</button>
                                </div>
                                <div class="text-green-600 font-mono text-[11px] pt-1.5 mt-1 border-t border-green-900/50">3D-Handysteuerung (Touch-Variante):</div>
                                <div class="grid grid-cols-3 gap-1.5 sm:gap-2">
                                    <button type="button" data-setting-ctrl3d="stick_cam" class="action-button pip-setting-btn ${(s.controls3dMode || 'stick_cam') === 'stick_cam' ? 'border-green-400 text-[#39ff14] bg-green-950/60 font-bold' : 'border-green-800 text-green-500'}">🕹️ STICK + KAMERA</button>
                                    <button type="button" data-setting-ctrl3d="autorun_cam" class="action-button pip-setting-btn ${s.controls3dMode === 'autorun_cam' ? 'border-cyan-400 text-cyan-300 bg-cyan-950/50 font-bold' : 'border-cyan-800 text-cyan-500'}">🏃 LAUF + KAMERA</button>
                                    <button type="button" data-setting-ctrl3d="tap_cam" class="action-button pip-setting-btn ${s.controls3dMode === 'tap_cam' ? 'border-yellow-400 text-yellow-300 bg-yellow-950/50 font-bold' : 'border-yellow-800 text-yellow-500'}">👆 TIPP + KAMERA</button>
                                </div>
                                <div class="text-[11px] font-mono text-green-400/85">${s.controls3dMode === 'autorun_cam' ? 'Lauf-Knopf halten / Auto-Lauf sperren; Kamera per Wischen drehen.' : (s.controls3dMode === 'tap_cam' ? 'Feld antippen zum Hinlaufen; Wischen dreht die 3D-Kamera.' : 'Touch-Standard: Linker Stick läuft stufenlos, rechts Kamera drehen.')}</div>
                                <div class="pt-1.5 mt-1 border-t border-green-900/50 space-y-1.5">
                                    <div class="flex justify-between items-center text-[11px] font-mono">
                                        <span class="text-green-300 font-bold">3D-KAMERA-EMPFINDLICHKEIT</span>
                                        <span id="settings-3d-sens-label" class="text-cyan-300 font-bold">${Math.round((s.cameraSensitivity3d || 1) * 100)}%</span>
                                    </div>
                                    <div class="flex items-center gap-2">
                                        <input id="settings-3d-sens-range" type="range" min="50" max="200" step="10" value="${Math.round((s.cameraSensitivity3d || 1) * 100)}" class="w-full accent-[#39ff14] cursor-pointer">
                                        <button type="button" id="btn-3d-invert-y" class="action-button pip-setting-btn shrink-0 ${s.invertCameraY3d ? 'border-yellow-400 text-yellow-300 bg-yellow-950/40 font-bold' : 'border-green-800 text-green-400'}">Y-ACHSE: ${s.invertCameraY3d ? 'UMGEKEHRT' : 'NORMAL'}</button>
                                    </div>
                                    <div class="flex justify-between items-center text-[11px] font-mono">
                                        <span class="text-green-600">Stick-Totzone (Touch-Genauigkeit):</span>
                                        <span id="settings-3d-deadzone-label" class="text-cyan-300 font-bold">${typeof s.stickDeadzone3d === 'number' ? s.stickDeadzone3d : (s.stickDeadzone3d === 'tight' ? 8 : (s.stickDeadzone3d === 'wide' ? 22 : 14))} px</span>
                                    </div>
                                    <input id="settings-3d-deadzone-range" type="range" min="6" max="24" step="1" value="${typeof s.stickDeadzone3d === 'number' ? s.stickDeadzone3d : (s.stickDeadzone3d === 'tight' ? 8 : (s.stickDeadzone3d === 'wide' ? 22 : 14))}" class="w-full accent-[#39ff14] cursor-pointer">
                                    <div class="grid grid-cols-3 gap-1.5 sm:gap-2">
                                        <button type="button" data-setting-deadzone3d="tight" class="action-button pip-setting-btn ${s.stickDeadzone3d === 'tight' || s.stickDeadzone3d === 8 ? 'border-green-400 text-[#39ff14] bg-green-950/60 font-bold' : 'border-green-800 text-green-500'}">ENG (8px)</button>
                                        <button type="button" data-setting-deadzone3d="normal" class="action-button pip-setting-btn ${(s.stickDeadzone3d || 'normal') === 'normal' || s.stickDeadzone3d === 14 ? 'border-cyan-400 text-cyan-300 bg-cyan-950/50 font-bold' : 'border-cyan-800 text-cyan-500'}">NORMAL (14px)</button>
                                        <button type="button" data-setting-deadzone3d="wide" class="action-button pip-setting-btn ${s.stickDeadzone3d === 'wide' || s.stickDeadzone3d === 22 ? 'border-yellow-400 text-yellow-300 bg-yellow-950/50 font-bold' : 'border-yellow-800 text-yellow-500'}">WEIT (22px)</button>
                                    </div>
                                </div>
                                <div class="text-green-600 font-mono text-[11px] pt-1.5 mt-1 border-t border-green-900/50">3D-Browser-Cache &amp; Vorladen (für schnelleren, ruckelfreien 3D-Start):</div>
                                <div class="grid grid-cols-3 gap-1.5 sm:gap-2">
                                    <button type="button" data-setting-preload3d="off" class="action-button pip-setting-btn ${s.preload3d === 'off' ? 'border-yellow-400 text-yellow-300 bg-yellow-950/40 font-bold' : 'border-green-800 text-green-500'}">AUS</button>
                                    <button type="button" data-setting-preload3d="wifi" class="action-button pip-setting-btn ${(s.preload3d || 'wifi') === 'wifi' ? 'border-green-400 text-[#39ff14] bg-green-950/60 font-bold' : 'border-green-800 text-green-500'}">LEERLAUF</button>
                                    <button type="button" data-setting-preload3d="always" class="action-button pip-setting-btn ${s.preload3d === 'always' ? 'border-cyan-400 text-cyan-300 bg-cyan-950/50 font-bold' : 'border-cyan-800 text-cyan-500'}">BEIM START</button>
                                </div>
                                <div id="settings-3d-cache-status" class="text-[11px] font-mono text-cyan-300/90">⏳ 3D-Cache-Status wird geprüft…</div>
                                <div class="grid grid-cols-2 gap-1.5 sm:gap-2">
                                    <button type="button" id="btn-3d-warmup-now" class="action-button pip-setting-btn border-cyan-500 text-cyan-300 font-bold">⚡ 3D VORLADEN</button>
                                    <button type="button" id="btn-3d-cache-clear" class="action-button pip-setting-btn border-red-800 text-red-400">🗑️ CACHE LEEREN</button>
                                </div>
                            </div>
                            <div class="pip-card flex flex-col gap-2 p-3">
                                <div class="text-green-300 font-bold text-base tracking-wide">PHOSPHOR-FARBSCHEMA</div>
                                <div class="text-green-600 font-mono text-xs">Wähle die klassische Röhrenfarbe deines Pip-Boy.</div>
                                <div class="grid grid-cols-3 gap-1.5 sm:gap-2">
                                    <button type="button" data-setting-theme="green" class="action-button pip-setting-btn ${s.pipTheme === 'green' ? 'border-green-400 text-[#39ff14] bg-green-950/60 font-bold' : 'border-green-800 text-green-500'}">VAULT-GRÜN</button>
                                    <button type="button" data-setting-theme="amber" class="action-button pip-setting-btn ${s.pipTheme === 'amber' ? 'border-yellow-400 text-yellow-300 bg-yellow-950/50 font-bold' : 'border-yellow-800 text-yellow-500'}">MOJAVE-AMBER</button>
                                    <button type="button" data-setting-theme="cyan" class="action-button pip-setting-btn ${s.pipTheme === 'cyan' ? 'border-cyan-400 text-cyan-300 bg-cyan-950/50 font-bold' : 'border-cyan-800 text-cyan-500'}">VAULT-CYAN</button>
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
                    <div>
                        <div class="text-yellow-400 font-bold text-xs tracking-[0.2em] mb-2 uppercase">Barrierefreiheit &amp; Lesbarkeit</div>
                        <div class="space-y-2">
                            <div class="pip-card flex flex-col gap-2 p-3">
                                <div class="text-green-300 font-bold text-base tracking-wide">SCHRIFTGRÖSSE</div>
                                <div class="text-green-600 font-mono text-xs">Skaliert Texte und Menüs für bessere Lesbarkeit.</div>
                                <div class="grid grid-cols-3 gap-1.5 sm:gap-2">
                                    <button type="button" data-setting-fontsize="normal" class="action-button pip-setting-btn ${s.fontSize === 'normal' ? 'border-green-400 text-[#39ff14] bg-green-950/60 font-bold' : 'border-green-800 text-green-500'}">NORMAL</button>
                                    <button type="button" data-setting-fontsize="large" class="action-button pip-setting-btn ${s.fontSize === 'large' ? 'border-green-400 text-[#39ff14] bg-green-950/60 font-bold' : 'border-green-800 text-green-500'}">GROSS (+12%)</button>
                                    <button type="button" data-setting-fontsize="xlarge" class="action-button pip-setting-btn ${s.fontSize === 'xlarge' ? 'border-green-400 text-[#39ff14] bg-green-950/60 font-bold' : 'border-green-800 text-green-500'}">EXTRA (+24%)</button>
                                </div>
                            </div>
                            ${row('highContrast', 'HOHER KONTRAST', 'Verstärkt Rahmen, Texthelligkeit und Fokus-Markierungen.', s.highContrast)}
                        </div>
                    </div>
                    <div>
                        <div class="text-yellow-400 font-bold text-xs tracking-[0.2em] mb-2 uppercase">Spielstand &amp; JSON-Backup</div>
                        <div class="pip-card flex flex-col gap-2 p-3">
                            <div class="text-green-600 font-mono text-xs">Sichere deinen Spielstand lokal als JSON-Datei oder stelle ein Backup wieder her.</div>
                            <div class="grid grid-cols-2 gap-2">
                                <button type="button" id="btn-save-export" class="action-button pip-setting-btn border-cyan-500 text-cyan-300 font-bold">💾 EXPORTIEREN</button>
                                <button type="button" id="btn-save-import" class="action-button pip-setting-btn border-yellow-500 text-yellow-300 font-bold">📂 IMPORTIEREN</button>
                            </div>
                            <input id="input-save-import" type="file" accept="application/json,.json" class="hidden" aria-label="Spielstand-JSON importieren">
                        </div>
                    </div>
                </div>
                <div class="flex gap-2 mt-4 pt-3 border-t border-green-900/60 shrink-0">
                    <button type="button" id="btn-settings-reset" class="action-button pip-setting-btn flex-1 text-yellow-400 border-yellow-600">STANDARD</button>
                    <button type="button" id="btn-settings-close" class="action-button pip-setting-btn flex-1 border-red-500 text-red-400">SCHLIESSEN (ESC)</button>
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

            box.querySelectorAll('[data-setting-rendermode]').forEach(btn => {
                btn.onclick = async () => {
                    const mode = btn.getAttribute('data-setting-rendermode') === '3d' ? '3d' : '2d';
                    const allowed = (typeof window !== 'undefined' && window.World3D && typeof window.World3D.canSwitchInGame === 'function')
                        ? window.World3D.canSwitchInGame()
                        : Boolean(typeof Game !== 'undefined' && Game.state && !Game.state.isGameOver && Game.state.view === 'map');
                    if (!allowed) {
                        if (typeof UI !== 'undefined' && typeof UI.log === 'function') {
                            UI.log('🔒 Grafik-Modus kann nur in der Spielwelt gewechselt werden.', 'text-yellow-400');
                        }
                        return;
                    }
                    const currentMode = window.PipSettings.get('renderMode') === '3d' ? '3d' : '2d';
                    if (mode === currentMode) {
                        if (window.PipAudio) window.PipAudio.play('click');
                        return;
                    }
                    if (mode === '3d' && window.World3D && typeof window.World3D.supportsWebGL === 'function' && !window.World3D.supportsWebGL()) {
                        if (typeof window !== 'undefined' && window.PipDialog && typeof window.PipDialog.info === 'function') {
                            await window.PipDialog.info({
                                titel: '3D NICHT VERFÜGBAR',
                                text: 'Dieses Gerät oder dieser Browser unterstützt kein WebGL. Standard 2D bleibt aktiv.'
                            });
                        } else if (typeof UI !== 'undefined' && typeof UI.log === 'function') {
                            UI.log('ℹ️ 3D-Ansicht benötigt WebGL — bleibe bei Standard 2D.', 'text-yellow-400');
                        }
                        return;
                    }
                    if (window.PipAudio) window.PipAudio.play('click');
                    const confirmed = (typeof window !== 'undefined' && window.PipDialog && typeof window.PipDialog.confirm === 'function')
                        ? await window.PipDialog.confirm({
                            titel: 'ANSICHT WECHSELN?',
                            text: `Zu ${mode === '3d' ? 'Experimentellem 3D' : 'Standard 2D'} wechseln? Dein aktueller Spielstand wird vorher gespeichert und das Spiel wird neu geladen.`,
                            bestaetigen: 'SPEICHERN & NEU LADEN',
                            abbrechen: 'ABBRECHEN'
                        })
                        : true;
                    if (!confirmed) return;
                    if (window.World3D && typeof window.World3D.switchModeWithSaveAndReload === 'function') {
                        await window.World3D.switchModeWithSaveAndReload(mode);
                    } else {
                        window.PipSettings.set('renderMode', mode);
                        if (typeof Game !== 'undefined' && Game.state && typeof Game.saveGame === 'function') {
                            await Promise.resolve(Game.saveGame(true));
                        }
                        if (typeof window.PipSettings.reloadGame === 'function') {
                            window.PipSettings.reloadGame();
                        }
                    }
                };
            });

            box.querySelectorAll('[data-setting-quality3d]').forEach(btn => {
                btn.onclick = () => {
                    const q = btn.getAttribute('data-setting-quality3d');
                    const next = ['low', 'medium', 'high'].includes(q) ? q : 'medium';
                    window.PipSettings.set('quality3d', next);
                    if (window.World3D && typeof window.World3D.applyQuality === 'function') {
                        window.World3D.applyQuality(next);
                    }
                    if (window.PipAudio) window.PipAudio.play('click');
                    renderBody();
                };
            });

            box.querySelectorAll('[data-setting-autoquality3d]').forEach(btn => {
                btn.onclick = () => {
                    const next = window.PipSettings.get('autoQuality3d') === false;
                    window.PipSettings.set('autoQuality3d', next);
                    if (window.World3D && typeof window.World3D.setAutoQuality === 'function') {
                        window.World3D.setAutoQuality(next);
                    }
                    if (window.PipAudio) window.PipAudio.play('click');
                    renderBody();
                };
            });

            box.querySelectorAll('[data-setting-cam3d]').forEach(btn => {
                btn.onclick = () => {
                    const raw = btn.getAttribute('data-setting-cam3d');
                    const next = ['iso', 'chase', 'top'].includes(raw) ? raw : 'iso';
                    window.PipSettings.set('camera3dPreset', next);
                    if (window.World3D && typeof window.World3D.setCameraPreset === 'function') {
                        window.World3D.setCameraPreset(next, { fromSettings: true });
                    }
                    if (window.PipAudio) window.PipAudio.play('click');
                    renderBody();
                };
            });

            box.querySelectorAll('[data-setting-ctrl3d]').forEach(btn => {
                btn.onclick = () => {
                    const raw = btn.getAttribute('data-setting-ctrl3d');
                    const next = ['stick_cam', 'autorun_cam', 'tap_cam'].includes(raw) ? raw : 'stick_cam';
                    window.PipSettings.set('controls3dMode', next);
                    if (typeof UI !== 'undefined' && typeof UI.sync3dTouchControls === 'function') {
                        UI.sync3dTouchControls();
                    }
                    if (window.PipAudio) window.PipAudio.play('click');
                    renderBody();
                };
            });

            const sensRange = box.querySelector('#settings-3d-sens-range');
            const sensLabel = box.querySelector('#settings-3d-sens-label');
            if (sensRange) {
                sensRange.oninput = () => {
                    const v = Math.max(0.5, Math.min(2.0, Number(sensRange.value) / 100));
                    if (sensLabel) sensLabel.textContent = `${Math.round(v * 100)}%`;
                    window.PipSettings.set('cameraSensitivity3d', v);
                };
            }

            const invertYBtn = box.querySelector('#btn-3d-invert-y');
            if (invertYBtn) {
                invertYBtn.onclick = () => {
                    const next = !window.PipSettings.get('invertCameraY3d');
                    window.PipSettings.set('invertCameraY3d', next);
                    if (window.PipAudio) window.PipAudio.play('click');
                    renderBody();
                };
            }

            const dzRange = box.querySelector('#settings-3d-deadzone-range');
            const dzLabel = box.querySelector('#settings-3d-deadzone-label');
            if (dzRange) {
                dzRange.oninput = () => {
                    const px = Math.max(6, Math.min(24, Math.round(Number(dzRange.value) || 14)));
                    if (dzLabel) dzLabel.textContent = `${px} px`;
                    window.PipSettings.set('stickDeadzone3d', px);
                };
            }

            box.querySelectorAll('[data-setting-deadzone3d]').forEach(btn => {
                btn.onclick = () => {
                    const raw = btn.getAttribute('data-setting-deadzone3d');
                    const next = ['tight', 'normal', 'wide'].includes(raw) ? raw : 'normal';
                    window.PipSettings.set('stickDeadzone3d', next);
                    if (window.PipAudio) window.PipAudio.play('click');
                    renderBody();
                };
            });

            const refresh3dCacheStatus = async () => {
                const statusEl = box.querySelector('#settings-3d-cache-status');
                if (!statusEl) return;
                if (!window.World3D || typeof window.World3D.getCacheStatus !== 'function') {
                    statusEl.textContent = 'ℹ️ 3D-Cache-Status in dieser Umgebung nicht aktiv.';
                    return;
                }
                const info = await window.World3D.getCacheStatus().catch(() => null);
                if (!statusEl.isConnected || !info) return;
                if (info.cached && info.warmed) {
                    statusEl.textContent = `✓ Im Browser-Cache (${info.cacheName}) & vorgeladen (${info.warmupMs} ms)`;
                    statusEl.className = 'text-[11px] font-mono text-[#39ff14] font-bold';
                } else if (info.cached) {
                    statusEl.textContent = `💾 Im Browser-Cache (${info.cacheName}) — Texturen warten auf Start`;
                    statusEl.className = 'text-[11px] font-mono text-cyan-300';
                } else if (info.warmed) {
                    statusEl.textContent = `⚡ Engine im Arbeitsspeicher vorgeladen (${info.warmupMs} ms)`;
                    statusEl.className = 'text-[11px] font-mono text-cyan-300';
                } else {
                    statusEl.textContent = '⏳ Noch nicht im Browser-Cache — wird bei Bedarf oder per Klick vorgeladen';
                    statusEl.className = 'text-[11px] font-mono text-green-500';
                }
            };
            refresh3dCacheStatus();

            box.querySelectorAll('[data-setting-preload3d]').forEach(btn => {
                btn.onclick = () => {
                    const raw = btn.getAttribute('data-setting-preload3d');
                    const next = ['off', 'wifi', 'always'].includes(raw) ? raw : 'wifi';
                    window.PipSettings.set('preload3d', next);
                    if (window.World3D && typeof window.World3D.scheduleBackgroundPreload === 'function') {
                        if (next === 'off' && typeof window.World3D.stopBackgroundPreload === 'function') {
                            window.World3D.stopBackgroundPreload();
                        } else {
                            window.World3D.scheduleBackgroundPreload({ delayMs: next === 'always' ? 100 : 1200 });
                        }
                    }
                    if (window.PipAudio) window.PipAudio.play('click');
                    renderBody();
                };
            });

            const warmBtn = box.querySelector('#btn-3d-warmup-now');
            if (warmBtn) {
                warmBtn.onclick = async () => {
                    const statusEl = box.querySelector('#settings-3d-cache-status');
                    warmBtn.disabled = true;
                    warmBtn.textContent = '⏳ LADE 3D…';
                    if (statusEl) statusEl.textContent = '⏳ Lade 3D-Engine in Browser-Cache & wärme Texturen vor…';
                    try {
                        if (window.World3D && typeof window.World3D.warmup === 'function') {
                            await window.World3D.warmup({ force: true, compileShaders: true });
                        }
                        if (window.PipAudio) window.PipAudio.play('loot');
                    } finally {
                        if (warmBtn.isConnected) {
                            warmBtn.disabled = false;
                            warmBtn.textContent = '⚡ 3D VORLADEN';
                        }
                        await refresh3dCacheStatus();
                    }
                };
            }

            const clearCacheBtn = box.querySelector('#btn-3d-cache-clear');
            if (clearCacheBtn) {
                clearCacheBtn.onclick = async () => {
                    if (window.World3D && typeof window.World3D.clearCache === 'function') {
                        await window.World3D.clearCache();
                    }
                    if (window.PipAudio) window.PipAudio.play('click');
                    await refresh3dCacheStatus();
                };
            }

            box.querySelectorAll('[data-setting-theme]').forEach(btn => {
                btn.onclick = () => {
                    const theme = btn.getAttribute('data-setting-theme');
                    window.PipSettings.set('pipTheme', theme);
                    if (window.PipAudio) window.PipAudio.play('click');
                    renderBody();
                };
            });

            box.querySelectorAll('[data-setting-fontsize]').forEach(btn => {
                btn.onclick = () => {
                    const sz = btn.getAttribute('data-setting-fontsize');
                    window.PipSettings.set('fontSize', sz);
                    if (window.PipAudio) window.PipAudio.play('click');
                    renderBody();
                };
            });

            const exportBtn = box.querySelector('#btn-save-export');
            if (exportBtn) {
                exportBtn.onclick = () => {
                    if (window.PipSaveBackup) window.PipSaveBackup.exportToFile();
                };
            }

            const importBtn = box.querySelector('#btn-save-import');
            const importInput = box.querySelector('#input-save-import');
            if (importBtn && importInput) {
                importBtn.onclick = () => importInput.click();
                importInput.onchange = () => {
                    const file = importInput.files && importInput.files[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = () => {
                        if (window.PipSaveBackup) window.PipSaveBackup.importFromText(String(reader.result || ''));
                    };
                    reader.readAsText(file);
                };
            }

            const range = box.querySelector('#settings-vol-range');
            const volLabel = box.querySelector('#settings-vol-label');
            if (range) {
                range.oninput = () => {
                    const v = Number(range.value) / 100;
                    if (volLabel) volLabel.textContent = `${range.value}%`;
                    window.PipSettings.set('soundVolume', v);
                };
            }

            const radioRange = box.querySelector('#settings-radio-vol-range');
            const radioVolLabel = box.querySelector('#settings-radio-vol-label');
            if (radioRange) {
                radioRange.oninput = () => {
                    const v = Number(radioRange.value) / 100;
                    if (radioVolLabel) radioVolLabel.textContent = `${radioRange.value}%`;
                    window.PipSettings.set('radioVolume', v);
                };
            }

            const trackBtn = box.querySelector('#btn-settings-radio-track');
            if (trackBtn) {
                trackBtn.onclick = () => {
                    if (window.PipAudio && typeof window.PipAudio.nextRadioTrack === 'function') {
                        window.PipAudio.nextRadioTrack();
                        window.PipAudio.play('click');
                        renderBody();
                    }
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
                    const activeRenderMode = window.PipSettings.get('renderMode');
                    window.PipSettings.reset();
                    if (typeof Game !== 'undefined' && Game.state && activeRenderMode === '3d') {
                        window.PipSettings.set('renderMode', activeRenderMode);
                    }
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
