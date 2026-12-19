// Pip-Boy 3003 — Optionale 3D-Ansichts-Brücke (Lazy-Loader & 2D-Fallback)
//
// Wichtig: 2D bleibt jederzeit der Standard. Dieses Modul hält nur den Schalter,
// lädt bei Bedarf einmalig `world3d.js` nach und fällt ohne WebGL oder bei
// Ladefehlern sofort sauber auf das klassische 2D-Canvas zurück.

(() => {
    let _loadPromise = null;
    let _loadFailed = false;
    let _webglSupported = null;
    let _loading = false;
    let _holoEnabled = false;
    let _vats3dOverride = null;

    try {
        if (typeof localStorage !== 'undefined') {
            _holoEnabled = localStorage.getItem('pipboy_worldmap_holo') === '1';
        }
    } catch (_) {}

    function getVersion() {
        try {
            if (typeof document !== 'undefined') {
                const meta = document.querySelector('meta[name="pipboy-build"]');
                const v = meta && meta.getAttribute('content');
                if (v) return v.trim();
            }
        } catch (_) {}
        return 'local';
    }

    function detectWebGL() {
        if (_webglSupported !== null) return _webglSupported;
        if (typeof document === 'undefined') {
            _webglSupported = false;
            return false;
        }
        try {
            const testCanvas = document.createElement('canvas');
            if (!testCanvas || typeof testCanvas.getContext !== 'function') {
                _webglSupported = false;
                return false;
            }
            const gl = testCanvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false })
                || testCanvas.getContext('webgl', { failIfMajorPerformanceCaveat: false })
                || testCanvas.getContext('experimental-webgl', { failIfMajorPerformanceCaveat: false });
            _webglSupported = Boolean(gl);
        } catch (_) {
            _webglSupported = false;
        }
        return _webglSupported;
    }

    function readConfiguredMode() {
        try {
            if (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function') {
                return window.PipSettings.get('renderMode') === '3d' ? '3d' : '2d';
            }
        } catch (_) {}
        return '2d';
    }

    function writeConfiguredMode(mode) {
        const next = mode === '3d' ? '3d' : '2d';
        try {
            if (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.set === 'function') {
                window.PipSettings.set('renderMode', next);
            }
        } catch (_) {}
        return next;
    }

    function loadEngineScript() {
        if (typeof window !== 'undefined' && window.World3DEngine) {
            return Promise.resolve(window.World3DEngine);
        }
        if (_loadFailed) return Promise.reject(new Error('world3d.js failed earlier'));
        if (_loadPromise) return _loadPromise;
        if (typeof document === 'undefined' || !document.head) {
            return Promise.reject(new Error('No DOM document for world3d.js'));
        }
        _loading = true;
        _loadPromise = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = `world3d.js?v=${encodeURIComponent(getVersion())}`;
            script.async = true;
            script.onload = () => {
                _loading = false;
                if (window.World3DEngine) resolve(window.World3DEngine);
                else {
                    _loadFailed = true;
                    reject(new Error('World3DEngine missing after script load'));
                }
            };
            script.onerror = () => {
                _loading = false;
                _loadFailed = true;
                reject(new Error('Could not load world3d.js'));
            };
            document.head.appendChild(script);
        });
        return _loadPromise;
    }

    function updateUiIndicators() {
        if (typeof document === 'undefined') return;
        const mode = window.World3D.getMode();
        const is3d = mode === '3d';

        const mapBtn = document.getElementById('btn-toggle-3d');
        if (mapBtn) {
            mapBtn.textContent = is3d ? (_loading ? '3D…' : '2D') : '3D';
            mapBtn.title = is3d
                ? 'Zurück zur klassischen 2D-Pip-Boy-Karte'
                : 'Optionale 3D-Diorama-Ansicht einschalten';
            mapBtn.setAttribute('aria-pressed', is3d ? 'true' : 'false');
            mapBtn.classList.toggle('border-cyan-400', is3d);
            mapBtn.classList.toggle('text-cyan-300', is3d);
            mapBtn.classList.toggle('bg-cyan-950/60', is3d);
            mapBtn.classList.toggle('border-green-700', !is3d);
            mapBtn.classList.toggle('text-[#39ff14]', !is3d);
        }

        const holoBtn = document.getElementById('worldmap-holo-btn');
        if (holoBtn) {
            holoBtn.textContent = _holoEnabled ? '2D KARTE' : '3D HOLO';
            holoBtn.setAttribute('aria-pressed', _holoEnabled ? 'true' : 'false');
            holoBtn.classList.toggle('border-cyan-400', _holoEnabled);
            holoBtn.classList.toggle('text-cyan-300', _holoEnabled);
            holoBtn.classList.toggle('bg-cyan-950/60', _holoEnabled);
        }

        const vatsBtn = document.getElementById('btn-vats-3d-toggle');
        if (vatsBtn) {
            const vOn = window.World3D.isVats3dEnabled();
            vatsBtn.textContent = vOn ? '2D' : '3D';
            vatsBtn.setAttribute('aria-pressed', vOn ? 'true' : 'false');
            vatsBtn.classList.toggle('border-cyan-400', vOn);
            vatsBtn.classList.toggle('text-cyan-300', vOn);
            vatsBtn.classList.toggle('bg-cyan-950/75', vOn);
        }

        document.querySelectorAll('[data-render-mode-choice]').forEach((btn) => {
            const val = btn.getAttribute('data-render-mode-choice');
            const active = val === mode;
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
            btn.classList.toggle('border-[#39ff14]', active && val === '2d');
            btn.classList.toggle('text-[#39ff14]', active && val === '2d');
            btn.classList.toggle('bg-green-950/60', active && val === '2d');
            btn.classList.toggle('border-cyan-400', active && val === '3d');
            btn.classList.toggle('text-cyan-300', active && val === '3d');
            btn.classList.toggle('bg-cyan-950/60', active && val === '3d');
            btn.classList.toggle('font-bold', active);
            btn.classList.toggle('border-green-900', !active);
            btn.classList.toggle('text-green-600', !active);
        });
    }

    window.World3D = {
        getMode: function() {
            return readConfiguredMode();
        },

        isEnabled: function() {
            return readConfiguredMode() === '3d';
        },

        isActive: function() {
            return Boolean(
                this.isEnabled() &&
                typeof window !== 'undefined' &&
                window.World3DEngine &&
                typeof window.World3DEngine.isMounted === 'function' &&
                window.World3DEngine.isMounted() &&
                typeof Game !== 'undefined' &&
                Game.state &&
                Game.state.view === 'map'
            );
        },

        supportsWebGL: function() {
            return detectWebGL();
        },

        syncButtons: function() {
            updateUiIndicators();
        },

        setMode: async function(mode, opts = {}) {
            const target = mode === '3d' ? '3d' : '2d';
            if (target === '2d') {
                writeConfiguredMode('2d');
                this.unmount();
                updateUiIndicators();
                if (typeof Game !== 'undefined' && Game.state && Game.state.view === 'map' && typeof Game.draw === 'function') {
                    Game.draw();
                }
                return '2d';
            }

            if (!detectWebGL()) {
                writeConfiguredMode('2d');
                this.unmount();
                updateUiIndicators();
                if (!opts.silent && typeof UI !== 'undefined' && typeof UI.log === 'function') {
                    UI.log('ℹ️ 3D-Ansicht benötigt WebGL — bleibe bei klassischem 2D.', 'text-yellow-400');
                }
                return '2d';
            }

            writeConfiguredMode('3d');
            updateUiIndicators();

            try {
                const engine = await loadEngineScript();
                updateUiIndicators();
                if (this.getMode() === '3d' && typeof Game !== 'undefined' && Game.state && Game.state.view === 'map') {
                    if (engine && typeof engine.mount === 'function') engine.mount();
                    if (typeof Game.draw === 'function') Game.draw();
                }
                return '3d';
            } catch (err) {
                writeConfiguredMode('2d');
                this.unmount();
                updateUiIndicators();
                if (!opts.silent && typeof UI !== 'undefined' && typeof UI.log === 'function') {
                    UI.log('ℹ️ 3D-Modul konnte nicht geladen werden — zurück zu klassischem 2D.', 'text-yellow-400');
                }
                return '2d';
            }
        },

        toggleMode: function() {
            const next = this.isEnabled() ? '2d' : '3d';
            return this.setMode(next);
        },

        ensureReadyForMapView: function() {
            updateUiIndicators();
            if (!this.isEnabled()) {
                this.unmount();
                return;
            }
            if (!detectWebGL()) {
                writeConfiguredMode('2d');
                this.unmount();
                updateUiIndicators();
                return;
            }
            if (typeof window !== 'undefined' && window.World3DEngine) {
                window.World3DEngine.mount();
                return;
            }
            loadEngineScript()
                .then((engine) => {
                    updateUiIndicators();
                    if (this.isEnabled() && typeof Game !== 'undefined' && Game.state && Game.state.view === 'map') {
                        if (engine && typeof engine.mount === 'function') engine.mount();
                        if (typeof Game.draw === 'function') Game.draw();
                    }
                })
                .catch(() => {
                    writeConfiguredMode('2d');
                    this.unmount();
                    updateUiIndicators();
                });
        },

        sync: function(game, visualPos, timePhase, weatherStatus) {
            if (!this.isEnabled()) return false;
            if (typeof window === 'undefined' || !window.World3DEngine) return false;
            if (!game || !game.state || game.state.view !== 'map') return false;
            try {
                if (!window.World3DEngine.isMounted()) {
                    window.World3DEngine.mount();
                }
                return window.World3DEngine.sync(game, visualPos, timePhase, weatherStatus);
            } catch (_) {
                writeConfiguredMode('2d');
                this.unmount();
                updateUiIndicators();
                return false;
            }
        },

        zoom: function(delta) {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.zoom === 'function') {
                return window.World3DEngine.zoom(delta);
            }
            return null;
        },

        resetZoom: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.resetZoom === 'function') {
                return window.World3DEngine.resetZoom();
            }
            return null;
        },

        unmount: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.unmount === 'function') {
                window.World3DEngine.unmount();
            }
        },

        isWorldMapHoloEnabled: function() {
            return Boolean(_holoEnabled);
        },

        isWorldMapHoloActive: function() {
            return Boolean(
                _holoEnabled &&
                typeof window !== 'undefined' &&
                window.World3DEngine &&
                typeof window.World3DEngine.isWorldMapMounted === 'function' &&
                window.World3DEngine.isWorldMapMounted() &&
                typeof Game !== 'undefined' &&
                Game.state &&
                Game.state.view === 'worldmap'
            );
        },

        setWorldMapHolo: async function(enabled, opts = {}) {
            const want = Boolean(enabled);
            if (!want) {
                _holoEnabled = false;
                try { if (typeof localStorage !== 'undefined') localStorage.setItem('pipboy_worldmap_holo', '0'); } catch (_) {}
                this.unmountWorldMap();
                updateUiIndicators();
                if (typeof UI !== 'undefined' && typeof UI.renderWorldMap === 'function' && typeof Game !== 'undefined' && Game.state && Game.state.view === 'worldmap') {
                    if (UI.mapState) UI.mapState.needsRender = true;
                    UI.renderWorldMap();
                }
                return false;
            }
            if (!detectWebGL()) {
                _holoEnabled = false;
                try { if (typeof localStorage !== 'undefined') localStorage.setItem('pipboy_worldmap_holo', '0'); } catch (_) {}
                updateUiIndicators();
                if (!opts.silent && typeof UI !== 'undefined' && typeof UI.log === 'function') {
                    UI.log('ℹ️ 3D-Weltkarten-Hologramm benötigt WebGL — bleibe bei 2D-Weltkarte.', 'text-yellow-400');
                }
                return false;
            }
            _holoEnabled = true;
            try { if (typeof localStorage !== 'undefined') localStorage.setItem('pipboy_worldmap_holo', '1'); } catch (_) {}
            updateUiIndicators();
            try {
                const engine = await loadEngineScript();
                updateUiIndicators();
                if (_holoEnabled && typeof Game !== 'undefined' && Game.state && Game.state.view === 'worldmap') {
                    if (engine && typeof engine.mountWorldMap === 'function') engine.mountWorldMap();
                    if (typeof UI !== 'undefined' && typeof UI.renderWorldMap === 'function') UI.renderWorldMap();
                }
                return true;
            } catch (_) {
                _holoEnabled = false;
                this.unmountWorldMap();
                updateUiIndicators();
                return false;
            }
        },

        toggleWorldMapHolo: function() {
            return this.setWorldMapHolo(!_holoEnabled);
        },

        ensureReadyForWorldMap: function() {
            updateUiIndicators();
            if (!_holoEnabled) {
                this.unmountWorldMap();
                return;
            }
            if (!detectWebGL()) {
                _holoEnabled = false;
                this.unmountWorldMap();
                updateUiIndicators();
                return;
            }
            if (typeof window !== 'undefined' && window.World3DEngine) {
                window.World3DEngine.mountWorldMap();
                return;
            }
            loadEngineScript()
                .then((engine) => {
                    updateUiIndicators();
                    if (_holoEnabled && typeof Game !== 'undefined' && Game.state && Game.state.view === 'worldmap') {
                        if (engine && typeof engine.mountWorldMap === 'function') engine.mountWorldMap();
                        if (typeof UI !== 'undefined' && typeof UI.renderWorldMap === 'function') UI.renderWorldMap();
                    }
                })
                .catch(() => {
                    _holoEnabled = false;
                    this.unmountWorldMap();
                    updateUiIndicators();
                });
        },

        syncWorldMap: function(ui, game) {
            if (!_holoEnabled) return false;
            if (typeof window === 'undefined' || !window.World3DEngine) return false;
            try {
                if (!window.World3DEngine.isWorldMapMounted()) {
                    window.World3DEngine.mountWorldMap();
                }
                return window.World3DEngine.syncWorldMap(ui, game);
            } catch (_) {
                _holoEnabled = false;
                this.unmountWorldMap();
                updateUiIndicators();
                return false;
            }
        },

        zoomWorldMap: function(factor) {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.zoomWorldMap === 'function') {
                return window.World3DEngine.zoomWorldMap(factor);
            }
            return null;
        },

        centerWorldMapOnPlayer: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.centerWorldMapOnPlayer === 'function') {
                window.World3DEngine.centerWorldMapOnPlayer();
                return true;
            }
            return false;
        },

        unmountWorldMap: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.unmountWorldMap === 'function') {
                window.World3DEngine.unmountWorldMap();
            }
        },

        isVats3dEnabled: function() {
            if (typeof _vats3dOverride === 'boolean') return _vats3dOverride;
            return this.isEnabled();
        },

        setVats3d: async function(enabled, opts = {}) {
            const want = Boolean(enabled);
            if (!want) {
                _vats3dOverride = false;
                this.unmountVats();
                updateUiIndicators();
                return false;
            }
            if (!detectWebGL()) {
                _vats3dOverride = false;
                this.unmountVats();
                updateUiIndicators();
                if (!opts.silent && typeof UI !== 'undefined' && typeof UI.log === 'function') {
                    UI.log('ℹ️ 3D-V.A.T.S. benötigt WebGL — bleibe bei 2D-Scanner.', 'text-yellow-400');
                }
                return false;
            }
            _vats3dOverride = true;
            updateUiIndicators();
            try {
                const engine = await loadEngineScript();
                updateUiIndicators();
                const enemy = (typeof Game !== 'undefined' && Game.state && Game.state.enemy) || (typeof Combat !== 'undefined' && Combat.enemy);
                if (this.isVats3dEnabled() && typeof Game !== 'undefined' && Game.state && Game.state.view === 'combat' && enemy) {
                    if (engine && typeof engine.mountVats === 'function') engine.mountVats(enemy);
                }
                return true;
            } catch (_) {
                _vats3dOverride = false;
                this.unmountVats();
                updateUiIndicators();
                return false;
            }
        },

        toggleVats3d: function() {
            return this.setVats3d(!this.isVats3dEnabled());
        },

        ensureReadyForVats: function(enemy) {
            updateUiIndicators();
            if (!this.isVats3dEnabled()) {
                this.unmountVats();
                return;
            }
            if (!detectWebGL()) {
                _vats3dOverride = false;
                this.unmountVats();
                updateUiIndicators();
                return;
            }
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.mountVats === 'function') {
                window.World3DEngine.mountVats(enemy);
                return;
            }
            loadEngineScript()
                .then((engine) => {
                    updateUiIndicators();
                    const curEnemy = enemy || (typeof Game !== 'undefined' && Game.state && Game.state.enemy) || (typeof Combat !== 'undefined' && Combat.enemy);
                    if (this.isVats3dEnabled() && typeof Game !== 'undefined' && Game.state && Game.state.view === 'combat' && curEnemy) {
                        if (engine && typeof engine.mountVats === 'function') engine.mountVats(curEnemy);
                    }
                })
                .catch(() => {
                    _vats3dOverride = false;
                    this.unmountVats();
                    updateUiIndicators();
                });
        },

        setVatsPartFocus: function(partKey) {
            if (this.isVats3dEnabled() && typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.setVatsPartFocus === 'function') {
                window.World3DEngine.setVatsPartFocus(partKey);
            }
        },

        triggerVatsHit: function(kind, outcome, partKey) {
            if (this.isVats3dEnabled() && typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.triggerVatsHit === 'function') {
                window.World3DEngine.triggerVatsHit(kind, outcome, partKey);
            }
        },

        unmountVats: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.unmountVats === 'function') {
                window.World3DEngine.unmountVats();
            }
        }
    };
})();
