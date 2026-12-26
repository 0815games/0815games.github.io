// Dedicated WebWorker für MapGen (Sektor-/Dungeon-Generierung) & Kachel-Pathfinding.
// Läuft gebündelt als `worker_world.js` abseits des UI-Main-Threads.

(function initWorldWorker() {
    if (typeof self === 'undefined' || typeof self.addEventListener !== 'function') return;
    // Im Browser-Hauptfenster nicht registrieren, falls jemand das Skript direkt lädt
    if (typeof document !== 'undefined') return;

    const handleTask = (op, payload = {}) => {
        const wg = (typeof WorldGen !== 'undefined' ? WorldGen : (self.WorldGen || null));
        if (!wg) throw new Error('WorldGen im Worker nicht initialisiert');

        if (op === 'generateSector') {
            const width = Math.max(10, Number(payload.width) || 50);
            const height = Math.max(10, Number(payload.height) || 50);
            const sx = parseInt(payload.sx, 10) || 0;
            const sy = parseInt(payload.sy, 10) || 0;
            const seed = Number(payload.seed);
            if (Number.isFinite(seed) && seed > 0 && typeof wg.setSeed === 'function') {
                wg.setSeed(seed);
            }
            const biome = typeof wg.getSectorBiome === 'function' ? wg.getSectorBiome(sx, sy) : 'wasteland';
            const layout = wg.createSector(width, height, sx, sy);
            const key = `${sx},${sy}`;
            const campSec = payload.campSector;
            const hasCampHere = Boolean(campSec && Number(campSec.x) === sx && Number(campSec.y) === sy);
            if (hasCampHere && Array.isArray(layout)) {
                for (let ty = 0; ty < layout.length; ty++) {
                    const row = layout[ty];
                    if (!Array.isArray(row)) continue;
                    for (let tx = 0; tx < row.length; tx++) {
                        if (row[tx] === 'b' || row[tx] === 'p') row[tx] = '.';
                    }
                }
            } else if (typeof wg.placeWaterSources === 'function') {
                wg.placeWaterSources(layout, sx, sy);
            }
            const roads = (wg.sectorRoads && Array.isArray(wg.sectorRoads[key])) ? wg.sectorRoads[key].slice() : [];
            return { sx, sy, seed: wg._seed, biome, layout, roads, waterApplied: true };
        }

        if (op === 'generateDungeon') {
            const width = Math.max(10, Number(payload.width) || 50);
            const height = Math.max(10, Number(payload.height) || 50);
            const type = payload.type || 'cave';
            const level = Number(payload.level) || 1;
            const seed = payload.seed != null ? Number(payload.seed) : null;
            const maxLevel = Number(payload.maxLevel) || 3;
            return wg.generateDungeonLayout(width, height, type, level, seed, maxLevel);
        }

        if (op === 'findPath') {
            return wg.findTilePath(
                payload.map,
                Number(payload.sx),
                Number(payload.sy),
                Number(payload.tx),
                Number(payload.ty),
                payload.options || {}
            );
        }

        throw new Error(`Unbekannte Worker-Operation: ${String(op)}`);
    };

    self.addEventListener('message', (event) => {
        const data = event && event.data;
        if (!data || data.id == null) return;
        try {
            const result = handleTask(data.op, data.payload || {});
            self.postMessage({ id: data.id, ok: true, result });
        } catch (err) {
            self.postMessage({ id: data.id, ok: false, error: (err && err.message) || String(err) });
        }
    });
})();
