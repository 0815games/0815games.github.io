// Main-Thread-Client für `worker_world.js` (MapGen & Pathfinding im WebWorker).
// Degradiert in JSDOM, file:// oder bei blockierten Workern sauber auf synchrones WorldGen.

(function initWorldWorkerClient() {
    const MAX_CACHE_ENTRIES = 24;
    const MAX_DUNGEON_CACHE = 8;
    const REQUEST_TIMEOUT_MS = 6000;

    let _worker = null;
    let _workerFailed = false;
    let _nextId = 1;
    const _pending = new Map();
    const _sectorCache = new Map(); // key: `${seed}:${sx},${sy}` -> { layout, biome, roads, waterApplied }
    const _inflightSectors = new Map();
    const _dungeonCache = new Map(); // key: `${seed}:${type}:${level}:${maxLevel}` -> { map, startX, startY }
    const _inflightDungeons = new Map();

    const getBuildVersion = () => {
        if (typeof document === 'undefined') return '';
        const meta = document.querySelector('meta[name="pipboy-build"]');
        return meta && meta.content ? String(meta.content).trim() : '';
    };

    const isSupported = () => {
        if (_workerFailed) return false;
        if (typeof Worker !== 'function') return false;
        if (typeof location !== 'undefined' && location.protocol === 'file:') return false;
        return true;
    };

    const failAllPending = (reason) => {
        for (const [, entry] of _pending) {
            clearTimeout(entry.timer);
            entry.reject(new Error(reason || 'Worker beendet'));
        }
        _pending.clear();
    };

    const ensureWorker = () => {
        if (!isSupported()) return null;
        if (_worker) return _worker;
        try {
            const ver = getBuildVersion();
            const url = 'worker_world.js' + (ver ? '?v=' + encodeURIComponent(ver) : '');
            const w = new Worker(url);
            w.onmessage = (ev) => {
                const msg = ev && ev.data;
                if (!msg || msg.id == null) return;
                const entry = _pending.get(msg.id);
                if (!entry) return;
                _pending.delete(msg.id);
                clearTimeout(entry.timer);
                if (msg.ok) entry.resolve(msg.result);
                else entry.reject(new Error(msg.error || 'Worker-Fehler'));
            };
            w.onerror = () => {
                _workerFailed = true;
                try { w.terminate(); } catch (_) {}
                _worker = null;
                failAllPending('Worker-Initialisierung fehlgeschlagen');
            };
            _worker = w;
            return _worker;
        } catch (_) {
            _workerFailed = true;
            _worker = null;
            return null;
        }
    };

    const callWorker = (op, payload) => {
        const w = ensureWorker();
        if (!w) return Promise.reject(new Error('WebWorker nicht verfügbar'));
        const id = _nextId++;
        return new Promise((resolve, reject) => {
            const timer = setTimeout(() => {
                _pending.delete(id);
                reject(new Error(`Worker-Timeout (${op})`));
            }, REQUEST_TIMEOUT_MS);
            if (typeof timer?.unref === 'function') timer.unref();
            _pending.set(id, { resolve, reject, timer });
            try {
                w.postMessage({ id, op, payload });
            } catch (err) {
                clearTimeout(timer);
                _pending.delete(id);
                reject(err);
            }
        });
    };

    const cacheKey = (seed, sx, sy) => `${Number(seed) || 0}:${parseInt(sx, 10)},${parseInt(sy, 10)}`;
    const dungeonCacheKey = (seed, type, level, maxLevel) => `${seed == null ? 'auto' : Number(seed)}:${String(type || 'cave')}:${Number(level) || 1}:${Number(maxLevel) || 3}`;

    const putCache = (key, data) => {
        if (!data || !Array.isArray(data.layout)) return;
        if (_sectorCache.size >= MAX_CACHE_ENTRIES) {
            const firstKey = _sectorCache.keys().next().value;
            if (firstKey !== undefined) _sectorCache.delete(firstKey);
        }
        _sectorCache.set(key, data);
    };

    const putDungeonCache = (key, data) => {
        if (!data || !Array.isArray(data.map) || !data.map.length) return;
        if (_dungeonCache.size >= MAX_DUNGEON_CACHE) {
            const firstKey = _dungeonCache.keys().next().value;
            if (firstKey !== undefined) _dungeonCache.delete(firstKey);
        }
        _dungeonCache.set(key, data);
    };

    const syncGenerateSector = ({ seed, width, height, sx, sy, campSector }) => {
        const wg = typeof WorldGen !== 'undefined' ? WorldGen : (typeof window !== 'undefined' ? window.WorldGen : null);
        if (!wg) return { sx, sy, biome: 'wasteland', layout: [], roads: [], fromWorker: false };
        if (Number.isFinite(Number(seed)) && Number(seed) > 0 && typeof wg.setSeed === 'function') {
            wg.setSeed(Number(seed));
        }
        const biome = typeof wg.getSectorBiome === 'function' ? wg.getSectorBiome(sx, sy) : 'wasteland';
        const layout = wg.createSector(width, height, sx, sy);
        const key = `${sx},${sy}`;
        const hasCamp = Boolean(campSector && Number(campSector.x) === sx && Number(campSector.y) === sy);
        if (!hasCamp && typeof wg.placeWaterSources === 'function') {
            wg.placeWaterSources(layout, sx, sy);
        }
        const roads = (wg.sectorRoads && Array.isArray(wg.sectorRoads[key])) ? wg.sectorRoads[key].slice() : [];
        return { sx, sy, seed: wg._seed, biome, layout, roads, waterApplied: true, fromWorker: false };
    };

    const WorldWorker = {
        isSupported,

        hasActiveWorker: () => Boolean(_worker && !_workerFailed),

        getCacheSize: () => _sectorCache.size,

        getDungeonCacheSize: () => _dungeonCache.size,

        clearCache: () => {
            _sectorCache.clear();
            _inflightSectors.clear();
            _dungeonCache.clear();
            _inflightDungeons.clear();
        },

        takeCachedSector: (seed, sx, sy) => {
            const key = cacheKey(seed, sx, sy);
            const hit = _sectorCache.get(key) || null;
            if (hit) _sectorCache.delete(key);
            return hit;
        },

        takeCachedDungeon: (seed, type, level, maxLevel) => {
            const key = dungeonCacheKey(seed, type, level, maxLevel);
            const hit = _dungeonCache.get(key) || null;
            if (hit) _dungeonCache.delete(key);
            return hit;
        },

        generateSectorAsync: async (opts = {}) => {
            const width = Math.max(10, Number(opts.width) || 50);
            const height = Math.max(10, Number(opts.height) || 50);
            const sx = parseInt(opts.sx, 10) || 0;
            const sy = parseInt(opts.sy, 10) || 0;
            const seed = Number(opts.seed) || (typeof WorldGen !== 'undefined' ? WorldGen._seed : 0);
            const campSector = opts.campSector || null;

            if (isSupported()) {
                try {
                    const res = await callWorker('generateSector', { seed, width, height, sx, sy, campSector });
                    return { ...res, fromWorker: true };
                } catch (_) {
                    // Fallback auf Hauptthread
                }
            }
            return syncGenerateSector({ seed, width, height, sx, sy, campSector });
        },

        generateDungeonAsync: async (opts = {}) => {
            const width = Math.max(10, Number(opts.width) || 50);
            const height = Math.max(10, Number(opts.height) || 50);
            const type = opts.type || 'cave';
            const level = Number(opts.level) || 1;
            const seed = opts.seed != null ? Number(opts.seed) : null;
            const maxLevel = Number(opts.maxLevel) || 3;

            if (isSupported()) {
                try {
                    const res = await callWorker('generateDungeon', { width, height, type, level, seed, maxLevel });
                    return { ...res, fromWorker: true };
                } catch (_) {
                    // Fallback auf Hauptthread
                }
            }
            const wg = typeof WorldGen !== 'undefined' ? WorldGen : (typeof window !== 'undefined' ? window.WorldGen : null);
            const res = wg ? wg.generateDungeonLayout(width, height, type, level, seed, maxLevel) : { map: [], startX: 1, startY: 1 };
            return { ...res, fromWorker: false };
        },

        findPathAsync: async ({ map, sx, sy, tx, ty, options = {} } = {}) => {
            const wg = typeof WorldGen !== 'undefined' ? WorldGen : (typeof window !== 'undefined' ? window.WorldGen : null);
            const serialOpts = {
                maxSteps: options.maxSteps,
                inDungeon: Boolean(options.inDungeon),
                inCityHub: Boolean(options.inCityHub),
                blocked: options.blocked instanceof Set ? [...options.blocked] : options.blocked,
                closedGates: options.closedGates instanceof Set ? [...options.closedGates] : options.closedGates,
                stopOnTile: options.stopOnTile instanceof Set ? [...options.stopOnTile] : options.stopOnTile
            };

            if (isSupported()) {
                try {
                    return await callWorker('findPath', { map, sx, sy, tx, ty, options: serialOpts });
                } catch (_) {
                    // Fallback auf Hauptthread
                }
            }
            return wg && typeof wg.findTilePath === 'function'
                ? wg.findTilePath(map, sx, sy, tx, ty, options)
                : null;
        },

        prefetchAdjacentSectors: (seed, sx, sy, width, height, existingWorldData = {}, campSector = null) => {
            if (!isSupported()) return Promise.resolve(0);
            const wMax = typeof WorldGen !== 'undefined' && Number(WorldGen.WORLD_W) ? WorldGen.WORLD_W : 10;
            const hMax = typeof WorldGen !== 'undefined' && Number(WorldGen.WORLD_H) ? WorldGen.WORLD_H : 10;
            const neighbors = [
                [sx + 1, sy], [sx - 1, sy], [sx, sy + 1], [sx, sy - 1]
            ].filter(([nx, ny]) => nx >= 0 && nx < wMax && ny >= 0 && ny < hMax);

            const jobs = [];
            for (const [nx, ny] of neighbors) {
                const secKey = `${nx},${ny}`;
                if (existingWorldData && existingWorldData[secKey]) continue;
                const ck = cacheKey(seed, nx, ny);
                if (_sectorCache.has(ck) || _inflightSectors.has(ck)) continue;
                const p = WorldWorker.generateSectorAsync({ seed, width, height, sx: nx, sy: ny, campSector })
                    .then((res) => {
                        if (res && Array.isArray(res.layout)) {
                            putCache(ck, res);
                            return 1;
                        }
                        return 0;
                    })
                    .catch(() => 0)
                    .finally(() => _inflightSectors.delete(ck));
                _inflightSectors.set(ck, p);
                jobs.push(p);
            }
            return Promise.all(jobs).then((arr) => arr.reduce((a, b) => a + b, 0));
        },

        prefetchDungeonFloor: (opts = {}) => {
            if (!isSupported()) return Promise.resolve(false);
            const width = Math.max(10, Number(opts.width) || 50);
            const height = Math.max(10, Number(opts.height) || 50);
            const type = opts.type || 'cave';
            const level = Number(opts.level) || 1;
            const seed = opts.seed != null ? Number(opts.seed) : null;
            const maxLevel = Number(opts.maxLevel) || 3;
            const key = dungeonCacheKey(seed, type, level, maxLevel);
            if (_dungeonCache.has(key)) return Promise.resolve(true);
            if (_inflightDungeons.has(key)) return _inflightDungeons.get(key);
            const p = WorldWorker.generateDungeonAsync({ width, height, type, level, seed, maxLevel })
                .then((res) => {
                    if (res && Array.isArray(res.map) && res.map.length) {
                        putDungeonCache(key, res);
                        return true;
                    }
                    return false;
                })
                .catch(() => false)
                .finally(() => _inflightDungeons.delete(key));
            _inflightDungeons.set(key, p);
            return p;
        },

        terminate: () => {
            if (_worker) {
                try { _worker.terminate(); } catch (_) {}
                _worker = null;
            }
            failAllPending('Worker gestoppt');
            _sectorCache.clear();
            _inflightSectors.clear();
            _dungeonCache.clear();
            _inflightDungeons.clear();
        }
    };

    if (typeof window !== 'undefined') window.WorldWorker = WorldWorker;
})();
