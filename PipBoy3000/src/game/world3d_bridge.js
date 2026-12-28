// Pip-Boy 3003 — Optionale 3D-Ansichts-Brücke (Lazy-Loader & 2D-Fallback)
//
// Wichtig: 2D bleibt jederzeit der Standard. Dieses Modul hält nur den Schalter,
// lädt bei Bedarf einmalig `world3d.js` nach und fällt ohne WebGL oder bei
// Ladefehlern sofort sauber auf das klassische 2D-Canvas zurück.

(() => {
    let _loadPromise = null;
    let _webglSupported = null;
    let _loading = false;
    let _holoOverride = null;
    let _vats3dOverride = null;
    let _lastError = null;
    let _loadTimeoutMs = 15000;
    let _bgPreloadTimer = null;
    let _cachedBundleVersion = null;
    let _warmupPromise = null;

    function get3dCacheName() {
        return `pipboy3000-3d-${getVersion()}`;
    }

    function getBundleUrl() {
        return `world3d.js?v=${encodeURIComponent(getVersion())}`;
    }

    function postSwMessage(msg) {
        try {
            if (typeof navigator !== 'undefined' && navigator.serviceWorker && navigator.serviceWorker.controller) {
                navigator.serviceWorker.controller.postMessage(msg);
            }
        } catch (_) {}
    }

    async function writeBundleToBrowserCache() {
        const ver = getVersion();
        const url = getBundleUrl();
        postSwMessage({ type: 'PRECACHE_3D', url });
        if (typeof window === 'undefined' || !window.caches || typeof window.caches.open !== 'function') {
            return { cached: false, cacheName: get3dCacheName(), supported: false };
        }
        if (typeof window.fetch !== 'function') {
            return { cached: false, cacheName: get3dCacheName(), supported: false };
        }
        try {
            const cacheName = get3dCacheName();
            const cache = await window.caches.open(cacheName);
            const existing = await cache.match(url) || await cache.match('world3d.js', { ignoreSearch: true });
            if (!existing) {
                const res = await window.fetch(url, { cache: 'default' });
                if (!res || !res.ok) return { cached: false, cacheName, supported: true };
                await cache.put(url, res.clone());
                await cache.put('world3d.js', res);
            }
            _cachedBundleVersion = ver;
            if (typeof window.caches.keys === 'function') {
                const keys = await window.caches.keys();
                await Promise.all(
                    keys.filter(k => k.startsWith('pipboy3000-3d-') && k !== cacheName)
                        .map(k => window.caches.delete(k).catch(() => false))
                );
            }
            return { cached: true, cacheName, supported: true };
        } catch (_) {
            return { cached: false, cacheName: get3dCacheName(), supported: true };
        }
    }

    function formatDiagMsg(err) {
        if (!err) return 'Unbekannter Fehler';
        if (typeof err === 'string') return err;
        return err.message || String(err);
    }

    function recordDiag(stage, err, opts = {}) {
        const message = formatDiagMsg(err);
        _lastError = {
            at: new Date().toISOString(),
            stage: String(stage || 'unknown'),
            message
        };
        const line = `[World3D:${_lastError.stage}] ${message}`;
        try {
            if (opts.level === 'warn' && typeof console !== 'undefined' && typeof console.warn === 'function') {
                console.warn(line);
            } else if (typeof console !== 'undefined' && typeof console.error === 'function') {
                console.error(line);
            }
        } catch (_) {}
        return _lastError;
    }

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
                recordDiag('detectWebGL', 'canvas.getContext nicht verfügbar', { level: 'warn' });
                return false;
            }
            const gl = testCanvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false })
                || testCanvas.getContext('webgl', { failIfMajorPerformanceCaveat: false })
                || testCanvas.getContext('experimental-webgl', { failIfMajorPerformanceCaveat: false });
            _webglSupported = Boolean(gl);
            if (gl && typeof gl.getExtension === 'function') {
                try {
                    const loseExt = gl.getExtension('WEBGL_lose_context');
                    if (loseExt && typeof loseExt.loseContext === 'function') loseExt.loseContext();
                } catch (_) {}
            }
            if (!_webglSupported) {
                recordDiag('detectWebGL', 'Kein WebGL/WebGL2-Kontext verfügbar', { level: 'warn' });
            }
        } catch (err) {
            _webglSupported = false;
            recordDiag('detectWebGL', err, { level: 'warn' });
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

    function readConfiguredCam() {
        try {
            const p = window.PipSettings?.get?.('camera3dPreset');
            if (p === 'chase' || p === 'top' || p === 'fps') return p;
        } catch (_) {}
        return 'iso';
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

    function applyEngineSettings(engine) {
        if (!engine) return;
        if (typeof engine.setQuality === 'function' && window.World3D && typeof window.World3D.getQuality === 'function') {
            engine.setQuality(window.World3D.getQuality());
        }
        if (typeof engine.setAutoQuality === 'function' && window.World3D && typeof window.World3D.isAutoQualityEnabled === 'function') {
            engine.setAutoQuality(window.World3D.isAutoQualityEnabled());
        }
        if (typeof engine.setCameraPreset === 'function' && window.World3D && typeof window.World3D.getCameraPreset === 'function') {
            engine.setCameraPreset(window.World3D.getCameraPreset(), { silent: true });
        }
    }

    function loadEngineScript() {
        if (typeof window !== 'undefined' && window.World3DEngine) {
            applyEngineSettings(window.World3DEngine);
            return Promise.resolve(window.World3DEngine);
        }
        if (_loadPromise) return _loadPromise;
        if (typeof document === 'undefined' || !document.head) {
            const err = new Error('No DOM document for world3d.js');
            recordDiag('loadEngineScript:dom', err);
            return Promise.reject(err);
        }
        _loading = true;
        _loadPromise = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            const src = `world3d.js?v=${encodeURIComponent(getVersion())}`;
            script.src = src;
            script.async = true;
            let settled = false;
            let timeoutId = null;

            const cleanupScript = (removeEl) => {
                if (timeoutId) {
                    clearTimeout(timeoutId);
                    timeoutId = null;
                }
                script.onload = null;
                script.onerror = null;
                if (removeEl && script.parentElement) {
                    try { script.parentElement.removeChild(script); } catch (_) {}
                }
            };

            const failLoad = (stage, msg) => {
                if (settled) return;
                settled = true;
                _loading = false;
                _loadPromise = null;
                cleanupScript(true);
                const err = new Error(msg);
                recordDiag(stage, err);
                reject(err);
            };

            timeoutId = setTimeout(() => {
                failLoad('loadEngineScript:timeout', `Zeitüberschreitung (${_loadTimeoutMs} ms) beim Laden von ${src}`);
            }, Math.max(10, Number(_loadTimeoutMs) || 15000));

            script.onload = () => {
                if (settled) return;
                if (window.World3DEngine) {
                    settled = true;
                    _loading = false;
                    _loadPromise = null;
                    _lastError = null;
                    cleanupScript(false);
                    applyEngineSettings(window.World3DEngine);
                    writeBundleToBrowserCache().catch(() => {});
                    resolve(window.World3DEngine);
                } else {
                    failLoad('loadEngineScript:missing_engine', 'World3DEngine fehlt nach Laden von world3d.js');
                }
            };
            script.onerror = () => {
                failLoad('loadEngineScript:network', `Skriptfehler beim Laden von ${src}`);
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
            mapBtn.setAttribute('aria-pressed', is3d ? 'true' : 'false');
        }

        const holoBtn = document.getElementById('worldmap-holo-btn');
        if (holoBtn) {
            const hOn = window.World3D.isWorldMapHoloEnabled();
            holoBtn.textContent = hOn ? '2D KARTE' : '3D HOLO';
            holoBtn.setAttribute('aria-pressed', hOn ? 'true' : 'false');
        }

        const vatsBtn = document.getElementById('btn-vats-3d-toggle');
        if (vatsBtn) {
            const vOn = window.World3D.isVats3dEnabled();
            vatsBtn.textContent = vOn ? '2D' : '3D';
            vatsBtn.setAttribute('aria-pressed', vOn ? 'true' : 'false');
        }

        const duelCamBtn = document.getElementById('btn-vats-duel-cam');
        if (duelCamBtn) {
            const vOn = window.World3D.isVats3dEnabled();
            const isDuel = window.World3D.getVatsCameraMode() === 'duel';
            duelCamBtn.classList.toggle('hidden', !vOn);
            duelCamBtn.textContent = isDuel ? '🎥 DUELL' : '🎯 FOKUS';
            duelCamBtn.setAttribute('aria-pressed', isDuel ? 'true' : 'false');
        }

        const sectorCamBtn = document.getElementById('world3d-cam-btn');
        if (sectorCamBtn) {
            const preset = window.World3D.getCameraPreset();
            const labels = { iso: '🎥 ISO', chase: '🎥 FOLGE', top: '🛰️ TAKTIK', fps: '🎯 FPS' };
            sectorCamBtn.textContent = labels[preset] || '🎥 ISO';
            sectorCamBtn.dataset.cameraPreset = preset;
            sectorCamBtn.setAttribute('aria-label', `3D-Kameramodus wechseln (${preset}, Taste V)`);
        }
        const fpsBtn = document.getElementById('world3d-fps-btn');
        if (fpsBtn) {
            const isFps = window.World3D.getCameraPreset() === 'fps';
            fpsBtn.setAttribute('aria-pressed', isFps ? 'true' : 'false');
        }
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

        isInteracting: function() {
            return Boolean(
                typeof window !== 'undefined' &&
                window.World3DEngine &&
                typeof window.World3DEngine.isInteracting === 'function' &&
                window.World3DEngine.isInteracting()
            );
        },

        preload: function(opts = {}) {
            const allowPreload = opts.force === true || this.isEnabled() || this.getPreloadMode() === 'always';
            if (!allowPreload || !detectWebGL()) return Promise.resolve(null);
            const shouldWarmup = opts.warmup !== false;
            if (typeof window !== 'undefined' && window.World3DEngine) {
                if (shouldWarmup && typeof window.World3DEngine.warmup === 'function') {
                    try { window.World3DEngine.warmup({ compileShaders: opts.compileShaders === true }); } catch (_) {}
                }
                return Promise.resolve(window.World3DEngine);
            }
            writeBundleToBrowserCache().catch(() => {});
            return loadEngineScript()
                .then((engine) => {
                    if (engine && shouldWarmup && typeof engine.warmup === 'function') {
                        try { engine.warmup({ compileShaders: opts.compileShaders === true }); } catch (_) {}
                    }
                    return engine;
                })
                .catch((err) => {
                    recordDiag('preload', err, { level: 'warn' });
                    return null;
                });
        },

        getPreloadMode: function() {
            try {
                if (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function') {
                    const m = window.PipSettings.get('preload3d');
                    if (m === 'off' || m === 'wifi' || m === 'always') return m;
                }
            } catch (_) {}
            return 'wifi';
        },

        setPreloadMode: function(mode) {
            const next = (mode === 'off' || mode === 'always') ? mode : 'wifi';
            try {
                if (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.set === 'function') {
                    window.PipSettings.set('preload3d', next);
                }
            } catch (_) {}
            return next;
        },

        cacheBundle: function() {
            return writeBundleToBrowserCache();
        },

        clearCache: async function() {
            _cachedBundleVersion = null;
            postSwMessage({ type: 'CLEAR_3D_CACHE' });
            if (typeof window === 'undefined' || !window.caches || typeof window.caches.keys !== 'function') {
                return { cleared: false };
            }
            try {
                const keys = await window.caches.keys();
                const targets = keys.filter(k => k.startsWith('pipboy3000-3d-'));
                await Promise.all(targets.map(k => window.caches.delete(k).catch(() => false)));
                return { cleared: true, removedCount: targets.length };
            } catch (_) {
                return { cleared: false };
            }
        },

        getCacheStatus: async function() {
            const ver = getVersion();
            const cacheName = get3dCacheName();
            let cached = _cachedBundleVersion === ver;
            if (!cached && typeof window !== 'undefined' && window.caches && typeof window.caches.open === 'function') {
                try {
                    const cache = await window.caches.open(cacheName);
                    const hit = await cache.match(getBundleUrl()) || await cache.match('world3d.js', { ignoreSearch: true });
                    cached = Boolean(hit);
                    if (cached) _cachedBundleVersion = ver;
                } catch (_) {}
            }
            const engineLoaded = Boolean(typeof window !== 'undefined' && window.World3DEngine);
            const warmInfo = (engineLoaded && typeof window.World3DEngine.getWarmupInfo === 'function')
                ? window.World3DEngine.getWarmupInfo()
                : { warmed: false, warmupMs: 0, texturesReady: false, sharedGeometries: 0, sharedMaterials: 0 };
            return {
                cached,
                cacheName,
                version: ver,
                engineLoaded,
                warmed: Boolean(warmInfo.warmed),
                warmupMs: warmInfo.warmupMs || 0,
                preloadMode: this.getPreloadMode(),
                webgl: detectWebGL()
            };
        },

        warmup: function(opts = {}) {
            if (_warmupPromise) return _warmupPromise;
            _warmupPromise = (async () => {
                await writeBundleToBrowserCache().catch(() => {});
                const canRunEngine = detectWebGL() || opts.force === true;
                if (canRunEngine && typeof document !== 'undefined' && document.head) {
                    try {
                        const engine = await loadEngineScript();
                        if (engine && typeof engine.warmup === 'function') {
                            engine.warmup({ compileShaders: opts.compileShaders === true });
                        }
                    } catch (err) {
                        recordDiag('warmup', err, { level: 'warn' });
                    }
                }
                return this.getCacheStatus();
            })().finally(() => {
                _warmupPromise = null;
            });
            return _warmupPromise;
        },

        scheduleBackgroundPreload: function(opts = {}) {
            const mode = this.getPreloadMode();
            if (mode === 'off') return false;
            const conn = typeof navigator !== 'undefined' ? (navigator.connection || navigator.mozConnection || navigator.webkitConnection) : null;
            const saveData = Boolean(conn && conn.saveData);
            const online = typeof navigator === 'undefined' || navigator.onLine !== false;
            if (mode === 'wifi' && (!online || saveData)) return false;
            if (_bgPreloadTimer) {
                clearTimeout(_bgPreloadTimer);
                _bgPreloadTimer = null;
            }
            const delay = Number.isFinite(Number(opts.delayMs))
                ? Math.max(0, Number(opts.delayMs))
                : (mode === 'always' ? 250 : 1800);
            _bgPreloadTimer = setTimeout(() => {
                _bgPreloadTimer = null;
                if (typeof document !== 'undefined' && document.hidden) return;
                this.warmup({ compileShaders: false }).catch(() => {});
            }, delay);
            if (typeof _bgPreloadTimer?.unref === 'function') _bgPreloadTimer.unref();
            return true;
        },

        stopBackgroundPreload: function() {
            if (_bgPreloadTimer) {
                clearTimeout(_bgPreloadTimer);
                _bgPreloadTimer = null;
            }
        },

        supportsWebGL: function() {
            return detectWebGL();
        },

        getLastError: function() {
            return _lastError ? { ..._lastError } : null;
        },

        _setLoadTimeoutMs: function(ms) {
            const n = Number(ms);
            if (Number.isFinite(n) && n > 0) _loadTimeoutMs = n;
        },

        syncButtons: function() {
            updateUiIndicators();
        },

        setMode: async function(mode, opts = {}) {
            const target = mode === '3d' ? '3d' : '2d';
            if (target === '2d') {
                writeConfiguredMode('2d');
                this.unmount();
                if (typeof document !== 'undefined' && document.querySelector('[data-coop-combat-overlay]')) {
                    this.unmountVats();
                }
                updateUiIndicators();
                if (typeof Game !== 'undefined' && Game.state && Game.state.view === 'map') {
                    if (typeof Game.renderStaticMap === 'function') Game.renderStaticMap();
                    if (typeof Game.draw === 'function') Game.draw();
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
                    if (engine && typeof engine.mount === 'function') {
                        const mounted = engine.mount();
                        if (!mounted) throw new Error('World3DEngine.mount() lieferte false');
                    }
                    if (typeof Game.draw === 'function') Game.draw();
                }
                return '3d';
            } catch (err) {
                recordDiag('setMode', err);
                writeConfiguredMode('2d');
                this.unmount();
                updateUiIndicators();
                if (!opts.silent && typeof UI !== 'undefined' && typeof UI.log === 'function') {
                    UI.log('ℹ️ 3D-Modul konnte nicht geladen werden — zurück zu klassischem 2D.', 'text-yellow-400');
                }
                return '2d';
            }
        },

        canSwitchInGame: function() {
            if (typeof Game === 'undefined' || !Game.state || Game.state.isGameOver) return false;
            if (Game.state.view !== 'map') return false;
            if (typeof UI !== 'undefined' && typeof UI.isCombatActive === 'function' && UI.isCombatActive()) return false;
            if (typeof MiniGames !== 'undefined' && MiniGames.active) return false;
            if (typeof window !== 'undefined' && window.CoopSaveGuard && typeof window.CoopSaveGuard.isLocked === 'function' && window.CoopSaveGuard.isLocked()) return false;
            if (typeof window !== 'undefined' && window.CoopReloadBarrier && typeof window.CoopReloadBarrier.isBlocked === 'function' && window.CoopReloadBarrier.isBlocked()) return false;
            return true;
        },

        switchModeWithSaveAndReload: async function(mode) {
            const target = mode === '3d' ? '3d' : '2d';
            if (!this.canSwitchInGame()) {
                return { ok: false, reason: 'not_in_world' };
            }
            if (target === '3d' && !detectWebGL()) {
                writeConfiguredMode('2d');
                this.unmount();
                updateUiIndicators();
                return { ok: false, reason: 'no_webgl' };
            }
            writeConfiguredMode(target);
            updateUiIndicators();
            if (target === '2d') {
                this.unmount();
            } else {
                postSwMessage({ type: 'PRECACHE_3D', url: getBundleUrl() });
            }
            if (typeof Game !== 'undefined' && Game.state && typeof Game.saveGame === 'function') {
                try {
                    const saveRes = Game.saveGame(true);
                    const pending = [Promise.resolve(saveRes)];
                    if (typeof Network !== 'undefined' && Network.pendingSaves && typeof Network.pendingSaves[Symbol.iterator] === 'function') {
                        for (const p of Network.pendingSaves) pending.push(Promise.resolve(p));
                    }
                    await Promise.race([
                        Promise.allSettled(pending),
                        new Promise((resolve) => setTimeout(resolve, 4000))
                    ]);
                } catch (_) { /* Lokal in localStorage bereits gesichert */ }
            }
            if (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.reloadGame === 'function') {
                window.PipSettings.reloadGame();
            } else if (typeof window !== 'undefined' && window.location && typeof window.location.reload === 'function') {
                window.location.reload();
            }
            return { ok: true, mode: target };
        },

        toggleMode: function() {
            const next = this.isEnabled() ? '2d' : '3d';
            return this.setMode(next);
        },

        ensureReadyForMapView: function() {
            updateUiIndicators();
            const clearBadge = () => {
                if (typeof document !== 'undefined') {
                    const b = document.getElementById('world3d-loading-badge');
                    if (b && b.parentElement) b.remove();
                }
            };
            const fallbackTo2d = (stage, err, toastMsg) => {
                clearBadge();
                recordDiag(stage, err);
                writeConfiguredMode('2d');
                this.unmount();
                updateUiIndicators();
                if (typeof Game !== 'undefined' && Game.state && Game.state.view === 'map') {
                    if (typeof Game.renderStaticMap === 'function') Game.renderStaticMap();
                    if (typeof Game.draw === 'function') Game.draw();
                }
                if (toastMsg && typeof UI !== 'undefined' && typeof UI.log === 'function') {
                    UI.log(toastMsg, 'text-yellow-400');
                }
            };
            if (!this.isEnabled()) {
                clearBadge();
                this.unmount();
                return;
            }
            if (!detectWebGL()) {
                fallbackTo2d('ensureReadyForMapView:no_webgl', 'WebGL nicht unterstützt', 'ℹ️ 3D-Ansicht benötigt WebGL — bleibe bei klassischem 2D.');
                return;
            }
            if (typeof window !== 'undefined' && window.World3DEngine) {
                clearBadge();
                try {
                    window.World3DEngine.setCameraPreset?.(readConfiguredCam(), { silent: true });
                    const mounted = window.World3DEngine.mount();
                    if (!mounted) {
                        fallbackTo2d('ensureReadyForMapView:mount_false', 'World3DEngine.mount() lieferte false', 'ℹ️ 3D-Karte konnte nicht initialisiert werden — auf 2D umgeschaltet.');
                    } else if (typeof Game !== 'undefined' && Game.state && Game.state.view === 'map' && typeof Game.draw === 'function') {
                        Game.draw();
                    }
                } catch (err) {
                    fallbackTo2d('ensureReadyForMapView:mount_error', err, 'ℹ️ 3D-Initialisierung fehlgeschlagen — auf 2D umgeschaltet.');
                }
                return;
            }
            if (typeof document !== 'undefined') {
                const mv = document.getElementById('map-view');
                if (mv && !document.getElementById('world3d-loading-badge')) {
                    const badge = document.createElement('div');
                    badge.id = 'world3d-loading-badge';
                    badge.className = 'absolute top-2 left-1/2 -translate-x-1/2 z-30 px-3 py-1 bg-black/85 border border-cyan-400/70 rounded-full text-[11px] font-mono text-cyan-300 pointer-events-none whitespace-nowrap shadow-[0_0_12px_rgba(34,211,238,0.28)]';
                    badge.textContent = '⏳ 3D-DIORAMA WIRD INITIALISIERT…';
                    mv.appendChild(badge);
                }
            }
            loadEngineScript()
                .then((engine) => {
                    clearBadge();
                    updateUiIndicators();
                    if (this.isEnabled() && typeof Game !== 'undefined' && Game.state && Game.state.view === 'map') {
                        try {
                            if (engine && typeof engine.mount === 'function') {
                                engine.setCameraPreset?.(readConfiguredCam(), { silent: true });
                                const mounted = engine.mount();
                                if (!mounted) {
                                    fallbackTo2d('ensureReadyForMapView:async_mount_false', 'World3DEngine.mount() nach Laden lieferte false', 'ℹ️ 3D-Karte konnte nicht initialisiert werden — auf 2D umgeschaltet.');
                                    return;
                                }
                            }
                            if (typeof Game.draw === 'function') Game.draw();
                        } catch (err) {
                            fallbackTo2d('ensureReadyForMapView:async_mount_error', err, 'ℹ️ 3D-Initialisierung fehlgeschlagen — auf 2D umgeschaltet.');
                        }
                    }
                })
                .catch((err) => {
                    fallbackTo2d('ensureReadyForMapView:load_error', err, 'ℹ️ 3D-Modul konnte nicht geladen werden — zurück zu klassischem 2D.');
                });
        },

        sync: function(game, visualPos, timePhase, weatherStatus) {
            if (!this.isEnabled()) return false;
            if (typeof window === 'undefined' || !window.World3DEngine) return false;
            if (!game || !game.state || game.state.view !== 'map') return false;
            try {
                if (!window.World3DEngine.isMounted()) {
                    window.World3DEngine.setCameraPreset?.(readConfiguredCam(), { silent: true });
                    const mounted = window.World3DEngine.mount();
                    if (!mounted) {
                        recordDiag('sync:mount_false', 'mount() in sync() lieferte false', { level: 'warn' });
                        writeConfiguredMode('2d');
                        this.unmount();
                        updateUiIndicators();
                        return false;
                    }
                }
                return window.World3DEngine.sync(game, visualPos, timePhase, weatherStatus);
            } catch (err) {
                recordDiag('sync:error', err);
                writeConfiguredMode('2d');
                this.unmount();
                updateUiIndicators();
                if (typeof UI !== 'undefined' && typeof UI.log === 'function') {
                    UI.log('ℹ️ 3D-Darstellung fehlgeschlagen — auf 2D umgeschaltet.', 'text-yellow-400');
                }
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

        getOrbitYaw: function() {
            if (!this.isActive()) return 0;
            const yaw = (typeof window !== 'undefined' && window.World3DEngine && window.World3DEngine.orbit)
                ? Number(window.World3DEngine.orbit.yaw)
                : 0;
            return Number.isFinite(yaw) ? yaw : 0;
        },

        getCameraPreset: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.getCameraPreset === 'function') {
                return window.World3DEngine.getCameraPreset();
            }
            try {
                if (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function') {
                    const p = window.PipSettings.get('camera3dPreset');
                    if (p === 'iso' || p === 'chase' || p === 'top' || p === 'fps') return p;
                }
            } catch (_) {}
            return 'iso';
        },

        setCameraPreset: function(preset, opts = {}) {
            const next = (preset === 'chase' || preset === 'top' || preset === 'fps') ? preset : 'iso';
            if (!opts.fromSettings) {
                try {
                    if (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.set === 'function') {
                        window.PipSettings.set('camera3dPreset', next);
                    }
                } catch (_) {}
            }
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.setCameraPreset === 'function') {
                window.World3DEngine.setCameraPreset(next, opts);
            }
            updateUiIndicators();
            if (!opts.silent && typeof Game !== 'undefined' && Game.state && Game.state.view === 'map' && typeof Game.draw === 'function') {
                Game.draw();
            }
            return next;
        },

        cycleCameraPreset: function() {
            const order = ['iso', 'chase', 'top'];
            const cur = this.getCameraPreset();
            const next = cur === 'fps' ? 'iso' : order[(order.indexOf(cur) + 1) % order.length];
            const res = this.setCameraPreset(next);
            if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
                window.PipAudio.play('click');
            }
            return res;
        },

        resetCamera: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.resetCamera === 'function') {
                return window.World3DEngine.resetCamera();
            }
            return this.resetZoom();
        },

        getLightningState: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.getLightningState === 'function') {
                return window.World3DEngine.getLightningState();
            }
            return null;
        },

        unmount: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.unmount === 'function') {
                window.World3DEngine.unmount();
            }
        },

        isWorldMapHoloEnabled: function() {
            if (typeof _holoOverride === 'boolean') return _holoOverride;
            return this.isEnabled();
        },

        isWorldMapHoloActive: function() {
            return Boolean(
                this.isWorldMapHoloEnabled() &&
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
                _holoOverride = false;
                this.unmountWorldMap();
                updateUiIndicators();
                if (typeof UI !== 'undefined' && typeof UI.renderWorldMap === 'function' && typeof Game !== 'undefined' && Game.state && Game.state.view === 'worldmap') {
                    if (UI.mapState) UI.mapState.needsRender = true;
                    UI.renderWorldMap();
                }
                return false;
            }
            if (!detectWebGL()) {
                _holoOverride = false;
                updateUiIndicators();
                if (!opts.silent && typeof UI !== 'undefined' && typeof UI.log === 'function') {
                    UI.log('ℹ️ 3D-Weltkarten-Hologramm benötigt WebGL — bleibe bei 2D-Weltkarte.', 'text-yellow-400');
                }
                return false;
            }
            _holoOverride = true;
            updateUiIndicators();
            try {
                const engine = await loadEngineScript();
                updateUiIndicators();
                if (this.isWorldMapHoloEnabled() && typeof Game !== 'undefined' && Game.state && Game.state.view === 'worldmap') {
                    if (engine && typeof engine.mountWorldMap === 'function') engine.mountWorldMap();
                    if (typeof UI !== 'undefined' && typeof UI.renderWorldMap === 'function') UI.renderWorldMap();
                }
                return true;
            } catch (err) {
                recordDiag('setWorldMapHolo', err);
                _holoOverride = false;
                this.unmountWorldMap();
                updateUiIndicators();
                return false;
            }
        },

        toggleWorldMapHolo: function() {
            return this.setWorldMapHolo(!this.isWorldMapHoloEnabled());
        },

        ensureReadyForWorldMap: function() {
            updateUiIndicators();
            if (!this.isWorldMapHoloEnabled()) {
                this.unmountWorldMap();
                return;
            }
            if (!detectWebGL()) {
                _holoOverride = false;
                this.unmountWorldMap();
                updateUiIndicators();
                return;
            }
            if (typeof window !== 'undefined' && window.World3DEngine) {
                try {
                    window.World3DEngine.mountWorldMap();
                } catch (err) {
                    recordDiag('ensureReadyForWorldMap:mount', err);
                    _holoOverride = false;
                    this.unmountWorldMap();
                    updateUiIndicators();
                }
                return;
            }
            loadEngineScript()
                .then((engine) => {
                    updateUiIndicators();
                    if (this.isWorldMapHoloEnabled() && typeof Game !== 'undefined' && Game.state && Game.state.view === 'worldmap') {
                        if (engine && typeof engine.mountWorldMap === 'function') engine.mountWorldMap();
                        if (typeof UI !== 'undefined' && typeof UI.renderWorldMap === 'function') UI.renderWorldMap();
                    }
                })
                .catch((err) => {
                    recordDiag('ensureReadyForWorldMap:load', err);
                    _holoOverride = false;
                    this.unmountWorldMap();
                    updateUiIndicators();
                });
        },

        syncWorldMap: function(ui, game) {
            if (!this.isWorldMapHoloEnabled()) return false;
            if (typeof window === 'undefined' || !window.World3DEngine) return false;
            try {
                if (!window.World3DEngine.isWorldMapMounted()) {
                    window.World3DEngine.mountWorldMap();
                }
                return window.World3DEngine.syncWorldMap(ui, game);
            } catch (err) {
                recordDiag('syncWorldMap', err);
                _holoOverride = false;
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
            } catch (err) {
                recordDiag('setVats3d', err);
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
                try {
                    window.World3DEngine.mountVats(enemy);
                } catch (err) {
                    recordDiag('ensureReadyForVats:mount', err);
                    _vats3dOverride = false;
                    this.unmountVats();
                    updateUiIndicators();
                }
                return;
            }
            loadEngineScript()
                .then((engine) => {
                    updateUiIndicators();
                    const curEnemy = enemy || (typeof Game !== 'undefined' && Game.state && Game.state.enemy) || (typeof Combat !== 'undefined' && Combat.enemy);
                    const hasFrame = typeof document !== 'undefined' && Boolean(document.querySelector('.vats-monster-frame'));
                    if (this.isVats3dEnabled() && curEnemy && ((typeof Game !== 'undefined' && Game.state && Game.state.view === 'combat') || hasFrame)) {
                        if (engine && typeof engine.mountVats === 'function') engine.mountVats(curEnemy);
                    }
                })
                .catch((err) => {
                    recordDiag('ensureReadyForVats:load', err);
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

        getVatsProjectedAnchors: function(bodyParts) {
            if (this.isVats3dEnabled() && typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.getVatsProjectedAnchors === 'function') {
                return window.World3DEngine.getVatsProjectedAnchors(bodyParts);
            }
            return null;
        },

        triggerVatsHit: function(kind, outcome, partKey) {
            if (this.isVats3dEnabled() && typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.triggerVatsHit === 'function') {
                window.World3DEngine.triggerVatsHit(kind, outcome, partKey);
            }
        },

        triggerEnemyCounterHit: function() {
            if (this.isVats3dEnabled() && typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.triggerEnemyCounterHit === 'function') {
                window.World3DEngine.triggerEnemyCounterHit();
            }
        },

        triggerPlayerHeal: function() {
            if (this.isVats3dEnabled() && typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.triggerPlayerHeal === 'function') {
                window.World3DEngine.triggerPlayerHeal();
            }
        },

        triggerCompanionAttack: function(isCrit) {
            if (this.isVats3dEnabled() && typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.triggerCompanionAttack === 'function') {
                window.World3DEngine.triggerCompanionAttack(Boolean(isCrit));
            }
        },

        getVatsCameraMode: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.getVatsCameraMode === 'function') {
                return window.World3DEngine.getVatsCameraMode();
            }
            return 'duel';
        },

        setVatsCameraMode: function(mode) {
            if (this.isVats3dEnabled() && typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.setVatsCameraMode === 'function') {
                const res = window.World3DEngine.setVatsCameraMode(mode);
                updateUiIndicators();
                return res;
            }
            return 'duel';
        },

        toggleVatsCameraMode: function() {
            const cur = this.getVatsCameraMode();
            return this.setVatsCameraMode(cur === 'duel' ? 'vats' : 'duel');
        },

        unmountVats: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.unmountVats === 'function') {
                window.World3DEngine.unmountVats();
            } else if (typeof document !== 'undefined') {
                const img = document.getElementById('enemy-img');
                if (img) img.classList.remove('opacity-0');
            }
        },

        isSceneActive: function() {
            return Boolean(
                this.isEnabled() &&
                typeof window !== 'undefined' &&
                window.World3DEngine &&
                typeof window.World3DEngine.isSceneMounted === 'function' &&
                window.World3DEngine.isSceneMounted()
            );
        },

        ensureReadyForScene: function(hostEl, kind, opts = {}) {
            if (!hostEl) return;
            if (!this.isEnabled() || !detectWebGL()) {
                hostEl.classList.add('hidden');
                this.unmountScene();
                return;
            }
            const applyMount = (engine) => {
                if (!engine || typeof engine.mountScene !== 'function') return false;
                if (!hostEl.isConnected || !this.isEnabled()) return false;
                // Bühne vor mountScene einblenden, damit clientWidth/clientHeight reale Layoutmaße
                // liefern statt hidden (0x0 -> Fallback 440x200) in schmale Hochkant-Stages zu quetschen.
                hostEl.classList.remove('hidden');
                const ok = engine.mountScene(hostEl, kind, opts);
                hostEl.classList.toggle('hidden', !ok);
                if (ok && typeof engine.resizeScene === 'function' && typeof requestAnimationFrame === 'function') {
                    requestAnimationFrame(() => {
                        if (hostEl.isConnected && typeof engine.isSceneMounted === 'function' && engine.isSceneMounted()) {
                            engine.resizeScene();
                        }
                    });
                }
                return ok;
            };
            if (typeof window !== 'undefined' && window.World3DEngine) {
                applyMount(window.World3DEngine);
                return;
            }
            loadEngineScript()
                .then((engine) => applyMount(engine))
                .catch((err) => {
                    recordDiag('ensureReadyForScene:load', err, { level: 'warn' });
                    hostEl.classList.add('hidden');
                    this.unmountScene();
                });
        },

        syncScene: function(kind, opts = {}) {
            if (!this.isSceneActive()) return false;
            return Boolean(window.World3DEngine.syncScene(kind, opts));
        },

        unmountScene: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.unmountScene === 'function') {
                window.World3DEngine.unmountScene();
            }
        },

        ensureReadyForVault: function(hostEl) {
            if (!hostEl || !this.isEnabled() || !detectWebGL()) return;
            const applyMount = (engine) => {
                if (!engine || typeof engine.mountVault !== 'function') return;
                if (!hostEl.isConnected || !this.isEnabled()) return;
                if (engine.mountVault(hostEl)) {
                    hostEl.classList.add('has-vault-3d');
                }
            };
            if (typeof window !== 'undefined' && window.World3DEngine) {
                applyMount(window.World3DEngine);
                return;
            }
            loadEngineScript()
                .then((engine) => applyMount(engine))
                .catch((err) => {
                    recordDiag('ensureReadyForVault:load', err, { level: 'warn' });
                });
        },

        unmountVault: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.unmountVault === 'function') {
                window.World3DEngine.unmountVault();
            }
        },

        isPreviewActive: function() {
            return Boolean(
                this.isEnabled() &&
                typeof window !== 'undefined' &&
                window.World3DEngine &&
                typeof window.World3DEngine.isPreviewMounted === 'function' &&
                window.World3DEngine.isPreviewMounted()
            );
        },

        ensureReadyForPreview: function(hostEl, itemDef, invItem = null, opts = {}) {
            if (!hostEl || !itemDef) return;
            const fallbackEl = opts.fallbackEl || null;
            if (!this.isEnabled() || !detectWebGL()) {
                hostEl.classList.add('hidden');
                if (fallbackEl) fallbackEl.classList.remove('hidden');
                this.unmountPreview();
                return;
            }
            const applyMount = (engine) => {
                if (!engine || typeof engine.mountPreview !== 'function') return false;
                if (!hostEl.isConnected || !this.isEnabled()) return false;
                hostEl.classList.remove('hidden');
                const ok = engine.mountPreview(hostEl, itemDef, invItem);
                hostEl.classList.toggle('hidden', !ok);
                if (fallbackEl) fallbackEl.classList.toggle('hidden', ok);
                if (ok && typeof engine.resizePreview === 'function' && typeof requestAnimationFrame === 'function') {
                    requestAnimationFrame(() => {
                        if (hostEl.isConnected && typeof engine.isPreviewMounted === 'function' && engine.isPreviewMounted()) {
                            engine.resizePreview();
                        }
                    });
                }
                return ok;
            };
            if (typeof window !== 'undefined' && window.World3DEngine) {
                applyMount(window.World3DEngine);
                return;
            }
            loadEngineScript()
                .then((engine) => applyMount(engine))
                .catch((err) => {
                    recordDiag('ensureReadyForPreview:load', err, { level: 'warn' });
                    hostEl.classList.add('hidden');
                    if (fallbackEl) fallbackEl.classList.remove('hidden');
                    this.unmountPreview();
                });
        },

        unmountPreview: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.unmountPreview === 'function') {
                window.World3DEngine.unmountPreview();
            }
        },

        focusEncounter: function(tx, ty) {
            if (this.isEnabled() && typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.focusEncounter === 'function') {
                return Boolean(window.World3DEngine.focusEncounter(tx, ty));
            }
            return false;
        },

        triggerTerrainEventFx: function(tx, ty, kind) {
            if (this.isEnabled() && typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.triggerTerrainEventFx === 'function') {
                return Boolean(window.World3DEngine.triggerTerrainEventFx(tx, ty, kind));
            }
            return false;
        },

        clearEncounterFocus: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.clearEncounterFocus === 'function') {
                window.World3DEngine.clearEncounterFocus();
            }
        },

        getQuality: function() {
            try {
                if (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function') {
                    const q = window.PipSettings.get('quality3d');
                    if (q === 'low' || q === 'medium' || q === 'high') return q;
                }
            } catch (_) {}
            return 'medium';
        },

        applyQuality: function(tier) {
            const q = (tier === 'low' || tier === 'high') ? tier : 'medium';
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.setQuality === 'function') {
                return window.World3DEngine.setQuality(q);
            }
            return q;
        },

        isAutoQualityEnabled: function() {
            try {
                if (typeof window !== 'undefined' && window.PipSettings && typeof window.PipSettings.get === 'function') {
                    return window.PipSettings.get('autoQuality3d') !== false;
                }
            } catch (_) {}
            return true;
        },

        setAutoQuality: function(enabled) {
            const next = Boolean(enabled);
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.setAutoQuality === 'function') {
                return window.World3DEngine.setAutoQuality(next);
            }
            return next;
        },

        getPerfStats: function() {
            if (typeof window !== 'undefined' && window.World3DEngine && typeof window.World3DEngine.getPerfStats === 'function') {
                return window.World3DEngine.getPerfStats();
            }
            return null;
        }
    };
})();
