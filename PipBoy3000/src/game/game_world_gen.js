// [2026-02-21 13:05:00] game_world_gen.js - POI Offset Spawns

const _SECTOR_PASSABLE_TILES = new Set([
    '.', ',', '_', ';', '"', 'h', '=', '+', 'r', 'v', 'E', 'B',
    '!', 'b', 'p', 'N', 'W', 'V', 'C', 'O', 'Z', 'G', 'S', 'H', 'A', 'R', 'K'
]);

function _ensureReachableChests(map, width, height) {
    if (!Array.isArray(map) || height <= 0 || width <= 0) return;
    const chests = [];
    for (let y = 0; y < height; y++) {
        const row = map[y];
        if (!row) continue;
        for (let x = 0; x < width; x++) {
            if (row[x] === 'X') chests.push({ x, y });
        }
    }
    if (chests.length === 0) return;

    const size = width * height;
    const idx = (x, y) => y * width + x;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];

    // Startpunkt nahe der Sektor-Mitte (25,25) wählen
    let sx = Math.min(width - 1, Math.max(0, Math.floor(width / 2)));
    let sy = Math.min(height - 1, Math.max(0, Math.floor(height / 2)));
    if (!_SECTOR_PASSABLE_TILES.has(map[sy]?.[sx])) {
        let foundStart = false;
        for (let r = 1; r < Math.max(width, height) && !foundStart; r++) {
            for (let dy = -r; dy <= r && !foundStart; dy++) {
                for (let dx = -r; dx <= r && !foundStart; dx++) {
                    const nx = sx + dx, ny = sy + dy;
                    if (nx >= 0 && nx < width && ny >= 0 && ny < height && _SECTOR_PASSABLE_TILES.has(map[ny]?.[nx])) {
                        sx = nx; sy = ny; foundStart = true;
                    }
                }
            }
        }
        if (!foundStart) return;
    }

    const reachable = new Uint8Array(size);
    const bfsFrom = (seeds) => {
        const q = [];
        for (let i = 0; i < seeds.length; i++) {
            const k = seeds[i];
            if (!reachable[k]) {
                reachable[k] = 1;
                q.push(k);
            }
        }
        for (let head = 0; head < q.length; head++) {
            const cur = q[head];
            const cx = cur % width;
            const cy = (cur - cx) / width;
            for (let d = 0; d < 4; d++) {
                const nx = cx + dirs[d][0];
                const ny = cy + dirs[d][1];
                if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
                const nk = idx(nx, ny);
                if (reachable[nk]) continue;
                if (!_SECTOR_PASSABLE_TILES.has(map[ny]?.[nx])) continue;
                reachable[nk] = 1;
                q.push(nk);
            }
        }
    };

    bfsFrom([idx(sx, sy)]);

    const isChestReachable = (c) => dirs.some(([dx, dy]) => {
        const nx = c.x + dx, ny = c.y + dy;
        return nx >= 0 && nx < width && ny >= 0 && ny < height && reachable[idx(nx, ny)] === 1;
    });

    const tileCost = (t) => {
        if (_SECTOR_PASSABLE_TILES.has(t)) return 0;
        if (t === '#' || t === 't') return 1;
        if (t === '^') return 4;
        if (t === 'Y') return 8;
        if (t === '~') return 12;
        if (t === 'X') return 9999;
        return 2;
    };

    for (const chest of chests) {
        if (isChestReachable(chest)) continue;

        // Kürzesten Durchbruch von einer Nachbarzelle der Kiste zum erreichbaren Bereich suchen (Dijkstra mit kleinem Grid)
        const dist = new Int32Array(size).fill(1e9);
        const parent = new Int32Array(size).fill(-1);
        const pq = [];
        for (const [dx, dy] of dirs) {
            const nx = chest.x + dx, ny = chest.y + dy;
            if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
            const t = map[ny]?.[nx];
            if (t === 'X') continue;
            const k = idx(nx, ny);
            const c = tileCost(t);
            if (c < dist[k]) {
                dist[k] = c;
                pq.push(k);
            }
        }

        let targetK = -1;
        while (pq.length > 0) {
            // Minimal-Element (bei maximal ~2500 Tiles sehr schnell)
            let bestPos = 0;
            for (let i = 1; i < pq.length; i++) {
                if (dist[pq[i]] < dist[pq[bestPos]]) bestPos = i;
            }
            const cur = pq[bestPos];
            pq[bestPos] = pq[pq.length - 1];
            pq.pop();

            if (reachable[cur]) {
                targetK = cur;
                break;
            }

            const cx = cur % width;
            const cy = (cur - cx) / width;
            for (const [dx, dy] of dirs) {
                const nx = cx + dx, ny = cy + dy;
                if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
                const nk = idx(nx, ny);
                const t = map[ny]?.[nx];
                if (t === 'X') continue;
                const nd = dist[cur] + tileCost(t);
                if (nd < dist[nk]) {
                    dist[nk] = nd;
                    parent[nk] = cur;
                    pq.push(nk);
                }
            }
        }

        if (targetK !== -1) {
            const opened = [];
            let cur = targetK;
            while (cur !== -1) {
                const cx = cur % width;
                const cy = (cur - cx) / width;
                const t = map[cy]?.[cx];
                if (!_SECTOR_PASSABLE_TILES.has(t) && t !== 'X') {
                    map[cy][cx] = t === '~' ? '+' : '.';
                }
                opened.push(cur);
                cur = parent[cur];
            }
            bfsFrom(opened);
        }
    }
}

const WorldGen = window.WorldGen = {
    _seed: 12345,
    _worldFeaturesSeed: null,
    _rivers: null,
    _lakes: null,
    _craters: null,
    locations: { vault: {x:4, y:4}, city: {x:7, y:7}, ghostTown: {x:2, y:8}, oasis: {x:2, y:3}, citadel: {x:8, y:2}, overlord: {x:8, y:8} }, 
    sectorRoads: {}, 

    // Separate mutable generator state for a speculative map. The methods are
    // shared but all data are copied; the running world's RNG, locations and
    // roads must not change when a multiplayer target is prepared.
    createIsolated: function() {
        const isolated = {};
        for (const [key, value] of Object.entries(this)) {
            isolated[key] = typeof value === 'function' ? value : JSON.parse(JSON.stringify(value));
        }
        return isolated;
    },

    setSeed: function(val) {
        this._seed = val % 2147483647;
        if (this._seed <= 0) this._seed += 2147483646;
        this.calculateLocations(); 
    },

    rand: function() {
        this._seed = (this._seed * 16807) % 2147483647;
        return (this._seed - 1) / 2147483646;
    },

    _ensureWorldFeatures: function(seedOverride) {
        const baseSeed = Math.abs(Math.floor(seedOverride || this._seed || 12345)) || 12345;
        if (this._worldFeaturesSeed === baseSeed && Array.isArray(this._rivers) && Array.isArray(this._craters)) {
            return;
        }
        let s = baseSeed % 2147483647;
        if (s <= 0) s += 2147483646;
        const rng = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

        // 3-4 seed-einzigartige Flüsse (2 primär vertikal/diagonal, 1-2 horizontal/quer)
        this._rivers = [
            {
                axis: 'x',
                base: 65 + rng() * 140,
                amp1: 24 + rng() * 34,
                freq1: 0.011 + rng() * 0.014,
                phase1: rng() * Math.PI * 2,
                amp2: 8 + rng() * 14,
                freq2: 0.032 + rng() * 0.02,
                phase2: rng() * Math.PI * 2,
                drift: (rng() - 0.5) * 0.28,
                width: 2.1 + rng() * 1.1
            },
            {
                axis: 'x',
                base: 290 + rng() * 150,
                amp1: 26 + rng() * 36,
                freq1: 0.012 + rng() * 0.013,
                phase1: rng() * Math.PI * 2,
                amp2: 9 + rng() * 12,
                freq2: 0.035 + rng() * 0.018,
                phase2: rng() * Math.PI * 2,
                drift: (rng() - 0.5) * 0.25,
                width: 2.2 + rng() * 1.2
            },
            {
                axis: 'y',
                base: 140 + rng() * 240,
                amp1: 28 + rng() * 40,
                freq1: 0.010 + rng() * 0.012,
                phase1: rng() * Math.PI * 2,
                amp2: 8 + rng() * 13,
                freq2: 0.028 + rng() * 0.02,
                phase2: rng() * Math.PI * 2,
                drift: (rng() - 0.5) * 0.24,
                width: 2.3 + rng() * 1.3
            }
        ];

        // 2-3 natürliche Seen / Senken
        this._lakes = [];
        const lakeCount = 2 + Math.floor(rng() * 2);
        for (let i = 0; i < lakeCount; i++) {
            this._lakes.push({
                cx: 60 + rng() * 380,
                cy: 60 + rng() * 380,
                rx: 9 + rng() * 11,
                ry: 7 + rng() * 9,
                rot: rng() * Math.PI
            });
        }

        // 1-2 einzigartige Vorkriegs-Einschlagkrater
        this._craters = [];
        const craterCount = 1 + (rng() > 0.45 ? 1 : 0);
        for (let i = 0; i < craterCount; i++) {
            this._craters.push({
                cx: 85 + rng() * 330,
                cy: 85 + rng() * 330,
                radius: 26 + rng() * 18
            });
        }

        this._worldFeaturesSeed = baseSeed;
    },

    calculateLocations: function() {
        let tempSeed = this._seed;
        const pseudoRand = () => {
            tempSeed = (tempSeed * 16807) % 2147483647;
            return (tempSeed - 1) / 2147483646;
        };
        this._ensureWorldFeatures(this._seed);

        const isTaken = (x, y, list) => list.some(l => l && l.x === x && l.y === y);
        const pickFree = (candidates, fallbackRng, takenList) => {
            if (candidates.length > 0) {
                const idx = Math.floor(fallbackRng() * Math.min(candidates.length, 6));
                return { x: candidates[idx].x, y: candidates[idx].y };
            }
            let guard = 0, p;
            do {
                p = { x: Math.floor(fallbackRng() * 8) + 1, y: Math.floor(fallbackRng() * 8) + 1 };
                guard++;
            } while (isTaken(p.x, p.y, takenList) && guard < 120);
            return p;
        };

        // 1. Vault 101: fester Startpunkt im Zentrum der Weltkarte [4, 4]
        this.locations.vault = { x: 4, y: 4 };
        const taken = [this.locations.vault];

        // 2. Rusty Springs: Handelsstadt mit gutem Abstand zum Vault
        const cityCands = [];
        for (let sy = 1; sy <= 8; sy++) for (let sx = 1; sx <= 8; sx++) {
            if (isTaken(sx, sy, taken)) continue;
            const d = Math.abs(sx - this.locations.vault.x) + Math.abs(sy - this.locations.vault.y);
            if (d >= 3 && d <= 8) cityCands.push({ x: sx, y: sy, score: -Math.abs(d - 5) });
        }
        cityCands.sort((a, b) => b.score - a.score);
        this.locations.city = pickFree(cityCands, pseudoRand, taken);
        taken.push(this.locations.city);

        // 3. Geisterstadt: entlegener Sektor, bevorzugt weit weg vom Vault
        const ghostCands = [];
        for (let sy = 1; sy <= 8; sy++) for (let sx = 1; sx <= 8; sx++) {
            if (isTaken(sx, sy, taken)) continue;
            const dv = Math.abs(sx - this.locations.vault.x) + Math.abs(sy - this.locations.vault.y);
            const dc = Math.abs(sx - this.locations.city.x) + Math.abs(sy - this.locations.city.y);
            ghostCands.push({ x: sx, y: sy, score: dv * 1.4 + dc * 0.7 });
        }
        ghostCands.sort((a, b) => b.score - a.score);
        this.locations.ghostTown = pickFree(ghostCands, pseudoRand, taken);
        taken.push(this.locations.ghostTown);

        // 4. Oase Neu-Arroyo: bevorzugt in wasser-/grünnahen oder west/südlichen Regionen
        const oasisCands = [];
        for (let sy = 1; sy <= 8; sy++) for (let sx = 1; sx <= 8; sx++) {
            if (isTaken(sx, sy, taken)) continue;
            const gx = sx * 50 + 25, gy = sy * 50 + 25;
            const moist = this.fbmNoise(gx * 0.006, gy * 0.006, (this._seed || 1) + 200, 3);
            const dMin = Math.min(...taken.map(t => Math.abs(sx - t.x) + Math.abs(sy - t.y)));
            oasisCands.push({ x: sx, y: sy, score: moist * 4 + Math.min(dMin, 4) });
        }
        oasisCands.sort((a, b) => b.score - a.score);
        this.locations.oasis = pickFree(oasisCands, pseudoRand, taken);
        taken.push(this.locations.oasis);

        // 5. Stahl-Zitadelle: bevorzugt auf erhöhtem Terrain / Gebirgsnähe
        const citCands = [];
        for (let sy = 1; sy <= 8; sy++) for (let sx = 1; sx <= 8; sx++) {
            if (isTaken(sx, sy, taken)) continue;
            const gx = sx * 50 + 25, gy = sy * 50 + 25;
            const elev = this.getElevationAtGlobal ? this.getElevationAtGlobal(gx, gy) : 0.5;
            const dMin = Math.min(...taken.map(t => Math.abs(sx - t.x) + Math.abs(sy - t.y)));
            citCands.push({ x: sx, y: sy, score: elev * 4 + Math.min(dMin, 4) });
        }
        citCands.sort((a, b) => b.score - a.score);
        this.locations.citadel = pickFree(citCands, pseudoRand, taken);
        taken.push(this.locations.citadel);

        // 6. Overlord-Bunker: geheimer Vorkriegs-Zentralbunker in einer entlegenen Sektor-Zone
        const ovCands = [];
        for (let sy = 1; sy <= 8; sy++) for (let sx = 1; sx <= 8; sx++) {
            if (isTaken(sx, sy, taken)) continue;
            const dv = Math.abs(sx - this.locations.vault.x) + Math.abs(sy - this.locations.vault.y);
            const dMin = Math.min(...taken.map(t => Math.abs(sx - t.x) + Math.abs(sy - t.y)));
            ovCands.push({ x: sx, y: sy, score: dv * 1.1 + dMin * 1.5 });
        }
        ovCands.sort((a, b) => b.score - a.score);
        this.locations.overlord = pickFree(ovCands, pseudoRand, taken);

        this.sectorRoads = {}; 
        this.generateGlobalPath(this.locations.vault, this.locations.city, pseudoRand);
        this.generateGlobalPath(this.locations.city, this.locations.ghostTown, pseudoRand); 
        this.generateGlobalPath(this.locations.city, this.locations.oasis, pseudoRand);
        this.generateGlobalPath(this.locations.city, this.locations.citadel, pseudoRand);
        // Zusätzliche Überlandverbindung für lebendiges Straßennetz
        this.generateGlobalPath(this.locations.vault, this.locations.oasis, pseudoRand);
    },

    generateGlobalPath: function(start, end, rng) {
        let curr = { x: start.x, y: start.y };
        const target = { x: end.x, y: end.y };
        let steps = 0;
        while ((curr.x !== target.x || curr.y !== target.y) && steps < 30) {
            let next = { x: curr.x, y: curr.y };
            if (curr.x !== target.x && (curr.y === target.y || rng() > 0.5)) {
                next.x += (target.x > curr.x) ? 1 : -1;
            } else {
                next.y += (target.y > curr.y) ? 1 : -1;
            }
            this.addRoadSegment(curr, next);
            curr = next;
            steps++;
        }
    },

    addRoadSegment: function(s1, s2) {
        let dirFromS1 = '';
        if (s2.y < s1.y) dirFromS1 = 'N'; if (s2.y > s1.y) dirFromS1 = 'S';
        if (s2.x > s1.x) dirFromS1 = 'E'; if (s2.x < s1.x) dirFromS1 = 'W';
        const s1Key = `${s1.x},${s1.y}`; const s2Key = `${s2.x},${s2.y}`;
        if (!this.sectorRoads[s1Key]) this.sectorRoads[s1Key] = [];
        if (!this.sectorRoads[s1Key].includes(dirFromS1)) this.sectorRoads[s1Key].push(dirFromS1);
        
        let dirFromS2 = '';
        if (dirFromS1 === 'N') dirFromS2 = 'S'; if (dirFromS1 === 'S') dirFromS2 = 'N';
        if (dirFromS1 === 'E') dirFromS2 = 'W'; if (dirFromS1 === 'W') dirFromS2 = 'E';
        if (!this.sectorRoads[s2Key]) this.sectorRoads[s2Key] = [];
        if (!this.sectorRoads[s2Key].includes(dirFromS2)) this.sectorRoads[s2Key].push(dirFromS2);
    },

    getStartSector: function() { return this.locations.vault; },

    noise: function(nx, ny) {
        const val = Math.sin(nx * 12.9898 + ny * 78.233) * 43758.5453;
        return val - Math.floor(val); 
    },
    _hash2: function(ix, iy, seed) {
        let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed | 0, 1442695041);
        n = (n ^ (n >>> 13)) | 0;
        n = Math.imul(n, 1274126177);
        return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
    },
    valueNoise: function(x, y, seed = 1) {
        const ix = Math.floor(x);
        const iy = Math.floor(y);
        const fx = x - ix;
        const fy = y - iy;
        const ux = fx * fx * (3 - 2 * fx);
        const uy = fy * fy * (3 - 2 * fy);
        const a = this._hash2(ix, iy, seed);
        const b = this._hash2(ix + 1, iy, seed);
        const c = this._hash2(ix, iy + 1, seed);
        const d = this._hash2(ix + 1, iy + 1, seed);
        return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
    },
    fbmNoise: function(x, y, seed = 1, octaves = 3) {
        let total = 0;
        let amp = 1;
        let freq = 1;
        let norm = 0;
        for (let i = 0; i < octaves; i++) {
            total += this.valueNoise(x * freq, y * freq, (seed | 0) + i * 1013) * amp;
            norm += amp;
            amp *= 0.5;
            freq *= 2.03;
        }
        const v = norm > 0 ? total / norm : 0.5;
        // Kontrast-Dehnung, damit volle [0..1]-Spannweite für vielfältige Biome entsteht
        return Math.max(0, Math.min(1, (v - 0.5) * 1.95 + 0.5));
    },
    smoothNoise: function(x, y, seed) {
        return this.valueNoise(x, y, Math.floor(seed || 1));
    },
    getCraterInfo: function(gx, gy) {
        this._ensureWorldFeatures(this._seed);
        if (!Array.isArray(this._craters)) return null;
        for (const c of this._craters) {
            const d = Math.hypot(gx - c.cx, gy - c.cy);
            if (d <= c.radius + 5) return { dist: d, radius: c.radius, norm: d / c.radius };
        }
        return null;
    },
    getElevationAtGlobal: function(gx, gy) {
        const seed = this._seed || 12345;
        let elev = this.fbmNoise(gx * 0.0055, gy * 0.0055, seed + 101, 3);
        const cr = this.getCraterInfo(gx, gy);
        if (cr) {
            if (cr.norm < 0.72) elev = Math.max(0.05, elev - 0.42 * (1 - cr.norm / 0.72));
            else if (cr.norm <= 1.12) elev = Math.min(1.0, elev + 0.34 * (1 - Math.abs(cr.norm - 0.92) / 0.2));
        }
        return elev;
    },
    isGlobalRiver: function(gx, gy) {
        this._ensureWorldFeatures(this._seed);
        if (Array.isArray(this._rivers)) {
            for (const rv of this._rivers) {
                if (rv.axis === 'x') {
                    const center = rv.base + gy * rv.drift + Math.sin(gy * rv.freq1 + rv.phase1) * rv.amp1 + Math.sin(gy * rv.freq2 + rv.phase2) * rv.amp2;
                    if (Math.abs(gx - center) < rv.width) return true;
                } else {
                    const center = rv.base + gx * rv.drift + Math.cos(gx * rv.freq1 + rv.phase1) * rv.amp1 + Math.sin(gx * rv.freq2 + rv.phase2) * rv.amp2;
                    if (Math.abs(gy - center) < rv.width) return true;
                }
            }
        }
        if (Array.isArray(this._lakes)) {
            const cos = Math.cos, sin = Math.sin;
            for (const lk of this._lakes) {
                const dx = gx - lk.cx, dy = gy - lk.cy;
                if (Math.abs(dx) > lk.rx + 4 || Math.abs(dy) > lk.ry + 4) continue;
                const ca = cos(lk.rot), sa = sin(lk.rot);
                const ux = dx * ca + dy * sa;
                const uy = -dx * sa + dy * ca;
                const wob = (this.valueNoise(gx * 0.12, gy * 0.12, (this._seed || 1) + 55) - 0.5) * 0.28;
                if ((ux * ux) / (lk.rx * lk.rx) + (uy * uy) / (lk.ry * lk.ry) <= 1.0 + wob) return true;
            }
        }
        return false;
    },
    getBiomeAtGlobal: function(gx, gy) {
        const seed = this._seed || 12345;
        const moisture = this.fbmNoise(gx * 0.0042, gy * 0.0042, seed + 207, 3);
        const heat = this.fbmNoise(gx * 0.0038 + 40, gy * 0.0038 + 40, seed + 887, 3);
        const urban = this.fbmNoise(gx * 0.0052 + 120, gy * 0.0052 + 120, seed + 313, 2);
        const elev = this.getElevationAtGlobal(gx, gy);
        const cr = this.getCraterInfo(gx, gy);
        if (cr && cr.norm < 0.78) return 'glassed_crater';
        if (elev > 0.77) return 'mountain';
        if (urban > 0.62 && moisture > 0.56 && elev < 0.60) return 'flooded_valley';
        if (urban > 0.76 && heat < 0.72) return 'city';
        if (moisture > 0.58 && heat > 0.58) return 'jungle';
        if (moisture > 0.58 && heat >= 0.38 && heat <= 0.58) return 'swamp';
        if (moisture > 0.51 && heat < 0.48) return 'forest';
        if (heat > 0.59 && moisture < 0.48) return 'desert';
        return 'wasteland';
    },

    getSectorBiome: function(sx, sy) {
        if (this.locations) {
            if ((this.locations.city && sx === this.locations.city.x && sy === this.locations.city.y)
                || (this.locations.oasis && sx === this.locations.oasis.x && sy === this.locations.oasis.y)
                || (this.locations.citadel && sx === this.locations.citadel.x && sy === this.locations.citadel.y)) {
                return 'city';
            }
            if (this.locations.vault && sx === this.locations.vault.x && sy === this.locations.vault.y) {
                return this.getBiomeAtGlobal(sx * 50 + 25, sy * 50 + 25);
            }
        }
        this._ensureWorldFeatures(this._seed);
        if (Array.isArray(this._craters)) {
            for (const c of this._craters) {
                if (Math.floor(c.cx / 50) === sx && Math.floor(c.cy / 50) === sy) return 'glassed_crater';
            }
        }
        return this.getBiomeAtGlobal(sx * 50 + 25, sy * 50 + 25);
    },

    getCaravanRoute: function() {
        const seen = new Set();
        const route = [];
        const addStop = (x, y) => {
            if (!Number.isFinite(x) || !Number.isFinite(y)) return;
            if (x < 0 || y < 0 || x >= 10 || y >= 10) return;
            if (this.locations) {
                const blocked = [this.locations.vault, this.locations.city, this.locations.ghostTown, this.locations.oasis, this.locations.citadel];
                if (blocked.some(l => l && l.x === x && l.y === y)) return;
            }
            const k = `${x},${y}`;
            if (seen.has(k)) return;
            seen.add(k);
            route.push({ x, y });
        };

        if (this.sectorRoads && typeof this.sectorRoads === 'object') {
            const roadKeys = Object.keys(this.sectorRoads).filter(k => Array.isArray(this.sectorRoads[k]) && this.sectorRoads[k].length > 0).sort();
            for (const k of roadKeys) {
                const [rx, ry] = k.split(',').map(Number);
                addStop(rx, ry);
            }
        }
        if (route.length === 0) {
            const c = this.locations?.city || { x: 7, y: 7 };
            addStop(Math.max(0, c.x - 1), c.y);
            addStop(Math.min(9, c.x + 1), c.y);
            addStop(c.x, Math.max(0, c.y - 1));
            addStop(c.x, Math.min(9, c.y + 1));
        }
        return route;
    },

    getActiveCaravanSector: function(worldMinutes = 0) {
        const route = this.getCaravanRoute();
        if (!route.length) return null;
        const mins = Math.max(0, Math.floor(Number(worldMinutes) || 0));
        const slot = Math.floor(mins / 180);
        return route[slot % route.length];
    },

    getCaravanRouteStatus: function(worldMinutes = 0) {
        const route = this.getCaravanRoute();
        if (!route.length) return null;
        const mins = Math.max(0, Math.floor(Number(worldMinutes) || 0));
        const slot = Math.floor(mins / 180);
        const idx = slot % route.length;
        const current = route[idx];
        const next = route[(idx + 1) % route.length];
        const etaMinutes = Math.max(1, 180 - (mins % 180));
        const label = next ? `Kurs [${next.x},${next.y}] (${etaMinutes}m)` : `[${current.x},${current.y}]`;
        return { current, next, slot, etaMinutes, label };
    },

    getSectorDanger: function(sx, sy) {
        const vx = this.locations && this.locations.vault ? Number(this.locations.vault.x) : 4;
        const vy = this.locations && this.locations.vault ? Number(this.locations.vault.y) : 4;
        const dist = Math.abs((Number(sx) || 0) - vx) + Math.abs((Number(sy) || 0) - vy);

        if (this.locations) {
            if (this.locations.overlord && sx === this.locations.overlord.x && sy === this.locations.overlord.y) {
                return { minLvl: 8, maxLvl: 10, tier: 'EXTREM', shortLabel: 'LVL 8-10', label: 'OVERLORD (LVL 8–10)', color: '#ef4444', textClass: 'text-red-400' };
            }
            if (this.locations.ghostTown && sx === this.locations.ghostTown.x && sy === this.locations.ghostTown.y) {
                return { minLvl: 6, maxLvl: 10, tier: 'EXTREM', shortLabel: 'LVL 6-10', label: 'EXTREM (LVL 6–10)', color: '#ef4444', textClass: 'text-red-400' };
            }
            if ((this.locations.vault && sx === this.locations.vault.x && sy === this.locations.vault.y) ||
                (this.locations.city && sx === this.locations.city.x && sy === this.locations.city.y) ||
                (this.locations.oasis && sx === this.locations.oasis.x && sy === this.locations.oasis.y)) {
                return { minLvl: 1, maxLvl: 2, tier: 'SICHER', shortLabel: 'LVL 1-2', label: 'SICHER (LVL 1–2)', color: '#39ff14', textClass: 'text-[#39ff14]' };
            }
            if (this.locations.citadel && sx === this.locations.citadel.x && sy === this.locations.citadel.y) {
                return { minLvl: 1, maxLvl: 3, tier: 'SICHER', shortLabel: 'LVL 1-3', label: 'BEFESTIGT (LVL 1–3)', color: '#39ff14', textClass: 'text-[#39ff14]' };
            }
        }

        const biome = this.getSectorBiome(sx, sy);
        let score = dist;
        if (biome === 'desert' || biome === 'glassed_crater') score += 2;
        else if (biome === 'swamp' || biome === 'mountain' || biome === 'city' || biome === 'jungle' || biome === 'flooded_valley') score += 1;

        if (score <= 2) {
            return { minLvl: 1, maxLvl: 2, tier: 'NIEDRIG', shortLabel: 'LVL 1-2', label: 'NIEDRIG (LVL 1–2)', color: '#39ff14', textClass: 'text-[#39ff14]' };
        }
        if (score <= 4) {
            return { minLvl: 2, maxLvl: 4, tier: 'MITTEL', shortLabel: 'LVL 2-4', label: 'MITTEL (LVL 2–4)', color: '#facc15', textClass: 'text-yellow-300' };
        }
        if (score <= 6) {
            return { minLvl: 4, maxLvl: 6, tier: 'HOCH', shortLabel: 'LVL 4-6', label: 'HOCH (LVL 4–6)', color: '#fb923c', textClass: 'text-orange-400' };
        }
        return { minLvl: 6, maxLvl: 10, tier: 'EXTREM', shortLabel: 'LVL 6-10', label: 'EXTREM (LVL 6–10)', color: '#ef4444', textClass: 'text-red-400' };
    },

    createSector: function(width, height, sx, sy) {
        let map = Array(height).fill().map(() => Array(width).fill('.'));
        const worldSeed = this._seed;
        let sRngState = Math.abs((sx * 73856093) ^ (sy * 19349663) ^ ((worldSeed || 12345) * 83492791)) % 2147483647;
        if (sRngState <= 0) sRngState = 12345;
        const sectorRand = () => {
            sRngState = (sRngState * 16807) % 2147483647;
            return (sRngState - 1) / 2147483646;
        };
        try {
        const centerBiome = this.getSectorBiome(sx, sy);
        const nbW = sx > 0 ? this.getSectorBiome(sx - 1, sy) : centerBiome;
        const nbE = sx < 9 ? this.getSectorBiome(sx + 1, sy) : centerBiome;
        const nbN = sy > 0 ? this.getSectorBiome(sx, sy - 1) : centerBiome;
        const nbS = sy < 9 ? this.getSectorBiome(sx, sy + 1) : centerBiome;

        const biomeGround = (b, r1, r2) => {
            if (b === 'desert') return { ground: r1 > 0.88 ? ',' : '_', treeThresh: 0.025 };
            if (b === 'glassed_crater') return { ground: r1 > 0.72 ? ',' : '_', treeThresh: 0.015 };
            if (b === 'flooded_valley') return { ground: r1 > 0.55 ? ',' : '.', treeThresh: 0.09 };
            if (b === 'forest') return { ground: r1 > 0.86 ? '.' : '"', treeThresh: 0.40 };
            if (b === 'jungle') return { ground: r1 > 0.70 ? ';' : '"', treeThresh: 0.48 };
            if (b === 'swamp') return { ground: r1 > 0.82 ? '"' : ';', treeThresh: 0.26 };
            if (b === 'mountain') return { ground: r2 > 0.42 ? ',' : '.', treeThresh: 0.08 };
            if (b === 'city') return { ground: r2 > 0.52 ? ',' : '.', treeThresh: 0.06 };
            return { ground: r1 > 0.88 ? ',' : '.', treeThresh: 0.12 };
        };

        for (let y = 0; y < height; y++) {
            for (let x = 0; x < width; x++) {
                const gx = (sx * width) + x;
                const gy = (sy * height) + y;
                const elevation = this.getElevationAtGlobal(gx, gy);
                const crater = this.getCraterInfo(gx, gy);
                const isRiver = this.isGlobalRiver(gx, gy);

                // Organischer Übergang zu Nachbar-Biomen am Sektorrand (14 Tiles Übergangszone)
                let tileBiome = centerBiome;
                const edgeNoise = (this.valueNoise(gx * 0.16, gy * 0.16, worldSeed + 711) - 0.5) * 6;
                const mixHash = this.noise(gx * 0.73 + 19, gy * 0.73 + 31);
                const blendBand = 14;
                if (nbW !== centerBiome && x + edgeNoise < blendBand) {
                    const w = Math.max(0, Math.min(1, (blendBand - (x + edgeNoise)) / blendBand));
                    if (mixHash < w * 0.65) tileBiome = nbW;
                } else if (nbE !== centerBiome && (width - 1 - x) - edgeNoise < blendBand) {
                    const w = Math.max(0, Math.min(1, (blendBand - ((width - 1 - x) - edgeNoise)) / blendBand));
                    if (mixHash < w * 0.65) tileBiome = nbE;
                }
                if (nbN !== centerBiome && y + edgeNoise < blendBand) {
                    const w = Math.max(0, Math.min(1, (blendBand - (y + edgeNoise)) / blendBand));
                    if ((1 - mixHash) < w * 0.65) tileBiome = nbN;
                } else if (nbS !== centerBiome && (height - 1 - y) - edgeNoise < blendBand) {
                    const w = Math.max(0, Math.min(1, (blendBand - ((height - 1 - y) - edgeNoise)) / blendBand));
                    if ((1 - mixHash) < w * 0.65) tileBiome = nbS;
                }

                const r1 = this.noise(gx * 0.91 + 7, gy * 0.53 + 13);
                const r2 = sectorRand();
                const cfg = biomeGround(tileBiome, r1, r2);
                const ground = cfg.ground;
                const treeThresh = cfg.treeThresh;

                const detail = this.valueNoise(gx * 0.18, gy * 0.18, worldSeed + 300);
                map[y][x] = ground;

                if (isRiver) {
                    map[y][x] = '~';
                } else if (crater && crater.norm < 0.22 && r2 < 0.12) {
                    map[y][x] = 'r';
                } else if (tileBiome === 'glassed_crater' && r2 < 0.032 && !(x === 25 && y === 25)) {
                    map[y][x] = 'r';
                } else if (crater && crater.norm >= 0.80 && crater.norm <= 1.06 && r1 > 0.35) {
                    map[y][x] = r2 > 0.68 ? 'Y' : '^';
                } else if (crater && crater.norm >= 0.70 && crater.norm < 0.80 && r1 > 0.25) {
                    map[y][x] = 'h';
                } else if (elevation > 0.87 || (tileBiome === 'mountain' && elevation > 0.79)) {
                    map[y][x] = 'Y';
                } else if (elevation > 0.74 || (tileBiome === 'mountain' && elevation > 0.65)) {
                    map[y][x] = '^';
                } else if (elevation > 0.58 || (tileBiome === 'mountain' && elevation > 0.49)) {
                    map[y][x] = 'h';
                } else if (detail < treeThresh) {
                    map[y][x] = 't';
                }

                if (x < 2 || x > width - 3 || y < 2 || y > height - 3) {
                    if (['^', 'Y', 't', '#'].includes(map[y][x])) map[y][x] = ground;
                }
            }
        }

        const isSettlementSector = (
            (this.locations.vault && sx === this.locations.vault.x && sy === this.locations.vault.y) ||
            (this.locations.city && sx === this.locations.city.x && sy === this.locations.city.y) ||
            (this.locations.oasis && sx === this.locations.oasis.x && sy === this.locations.oasis.y) ||
            (this.locations.citadel && sx === this.locations.citadel.x && sy === this.locations.citadel.y) ||
            (this.locations.ghostTown && sx === this.locations.ghostTown.x && sy === this.locations.ghostTown.y) ||
            (this.locations.overlord && sx === this.locations.overlord.x && sy === this.locations.overlord.y)
        );

        for (let y = 3; y < height - 5; y += 5) {
            for (let x = 3; x < width - 5; x += 5) {
                const gx = (sx * width) + x;
                const gy = (sy * height) + y;
                const ruinVal = this.valueNoise(gx * 0.05, gy * 0.05, worldSeed + 800);
                const threshold = (centerBiome === 'city' || centerBiome === 'flooded_valley') ? 0.66 : 0.79;
                if (ruinVal > threshold) this.placeHouseRuin(map, x, y, sectorRand);
            }
        }

        if (centerBiome === 'flooded_valley' && !isSettlementSector) {
            const canals = [15, 33];
            for (const cy of canals) {
                for (let x = 4; x < width - 4; x++) {
                    for (let dy = -1; dy <= 1; dy++) {
                        const ty = cy + dy;
                        if (ty !== 25 && (x !== 25 || ty !== 21) && !['C','O','Z','G','V'].includes(map[ty]?.[x])) {
                            map[ty][x] = '~';
                        }
                    }
                }
                for (const bx of [12, 25, 38]) {
                    for (let dy = -1; dy <= 1; dy++) {
                        map[cy + dy][bx] = '+';
                        if (bx + 1 < width - 3) map[cy + dy][bx + 1] = '+';
                    }
                }
            }
        }

        // Straßen zuerst verlegen, damit echte Stadtmauern und Tore sauber daran andocken
        const connections = this.sectorRoads[`${sx},${sy}`] || [];
        const gates = [];
        connections.forEach(dir => {
            let seed = 0; let gate = { x: 25, y: 25 };
            if (dir === 'N') { seed = sx * 1000 + sy; gate = { x: Math.floor(this.seededRand(seed) * (width - 4)) + 2, y: 0 }; }
            if (dir === 'S') { seed = sx * 1000 + (sy + 1); gate = { x: Math.floor(this.seededRand(seed) * (width - 4)) + 2, y: height - 1 }; }
            if (dir === 'W') { seed = sx * 1000 + sy + 5000; gate = { x: 0, y: Math.floor(this.seededRand(seed) * (height - 4)) + 2 }; }
            if (dir === 'E') { seed = (sx + 1) * 1000 + sy + 5000; gate = { x: width - 1, y: Math.floor(this.seededRand(seed) * (height - 4)) + 2 }; }
            gates.push({ ...gate, dir });
        });

        if (gates.length > 0) {
            const center = { x: 25, y: 25 };
            gates.forEach(g => {
                if (isSettlementSector) {
                    const entry = g.dir === 'N' ? { x: 25, y: 13 }
                        : g.dir === 'S' ? { x: 25, y: 31 }
                        : g.dir === 'W' ? { x: 15, y: 22 }
                        : { x: 35, y: 22 };
                    this.buildRoad(map, g, entry);
                    this.buildRoad(map, entry, center);
                } else {
                    this.buildRoad(map, g, center);
                }
            });
        }

        // Hilfsfunktion für solide betretbare Gebäudegrundrisse (#-Mauern + Türöffnung)
        const stampBuilding = (bx, by, bw, bh, doorSide = 'S') => {
            for (let dy = 0; dy < bh; dy++) {
                for (let dx = 0; dx < bw; dx++) {
                    const tx = bx + dx, ty = by + dy;
                    if (tx <= 1 || ty <= 1 || tx >= width - 2 || ty >= height - 2) continue;
                    const border = dy === 0 || dy === bh - 1 || dx === 0 || dx === bw - 1;
                    map[ty][tx] = border ? '#' : '.';
                }
            }
            if (doorSide === 'S') map[by + bh - 1][bx + Math.floor(bw / 2)] = '=';
            if (doorSide === 'N') map[by][bx + Math.floor(bw / 2)] = '=';
            if (doorSide === 'W') map[by + Math.floor(bh / 2)][bx] = '=';
            if (doorSide === 'E') map[by + Math.floor(bh / 2)][bx + bw - 1] = '=';
        };

        // --- EINZIGARTIGE MEHRFELDIGE SIEDLUNGEN & VAULT ---
        if (sx === this.locations.vault.x && sy === this.locations.vault.y) {
            this.placePOI(map, 25, 21, 'V', 8);
            // Schützendes Felsmassiv im Norden hinter der Vault-Tür
            for (let dy = -7; dy <= -3; dy++) {
                for (let dx = -7; dx <= 7; dx++) {
                    if (Math.abs(dx) + Math.abs(dy + 4) > 8) continue;
                    const ny = 21 + dy, nx = 25 + dx;
                    if (ny >= 2 && ny < height - 2 && nx >= 2 && nx < width - 2) {
                        map[ny][nx] = (dy <= -5 || Math.abs(dx) <= 3) ? 'Y' : '^';
                    }
                }
            }
            // Gepanzerter Vault-Vorhof & Sicherheitswall
            for (let x = 20; x <= 30; x++) {
                if (Math.abs(x - 25) > 1) map[24][x] = '#';
            }
            for (let y = 19; y <= 24; y++) {
                map[y][20] = '#';
                map[y][30] = '#';
            }
            stampBuilding(16, 22, 4, 4, 'E');
            stampBuilding(31, 22, 4, 4, 'W');
            for (let py = 22; py <= 27; py++) { map[py][24] = '='; map[py][25] = '='; map[py][26] = '='; }
            map[21][25] = 'V';
        }

        if (sx === this.locations.city.x && sy === this.locations.city.y) {
            this.placePOI(map, 25, 21, 'C', 10);
            // Äußere Schrott-Stadtmauer (x: 16..34, y: 14..30) mit 4 Toren
            for (let x = 16; x <= 34; x++) {
                if (Math.abs(x - 25) > 1) { map[14][x] = '#'; map[30][x] = '#'; }
            }
            for (let y = 14; y <= 30; y++) {
                if (y < 21 || y > 22) { map[y][16] = '#'; map[y][34] = '#'; }
            }
            // Hauptstraßen-Kreuz durch Rusty Springs
            for (let x = 15; x <= 35; x++) { map[21][x] = '='; map[22][x] = '='; }
            for (let y = 13; y <= 31; y++) { map[y][24] = '='; map[y][25] = '='; map[y][26] = '='; }
            // 4 echte mehrfeldige Gebäude-Blöcke (Saloon, Handelsposten, Klinik, Werkstatt)
            stampBuilding(18, 16, 5, 4, 'S');
            stampBuilding(28, 16, 5, 4, 'S');
            stampBuilding(18, 24, 5, 4, 'N');
            stampBuilding(28, 24, 5, 4, 'N');
            // Vorstadt-Baracken außerhalb der Mauer
            stampBuilding(10, 18, 4, 4, 'E');
            stampBuilding(36, 24, 4, 4, 'W');
            map[21][25] = 'C';
        }

        if (this.locations.oasis && sx === this.locations.oasis.x && sy === this.locations.oasis.y) {
            this.placePOI(map, 25, 21, 'O', 10);
            // Grüner Inselgarten + umlaufender Bewässerungsgraben mit 4 Holzbrücken
            for (let dy = -7; dy <= 7; dy++) {
                for (let dx = -8; dx <= 8; dx++) {
                    const ny = 21 + dy, nx = 25 + dx;
                    if (ny < 2 || ny >= height - 2 || nx < 2 || nx >= width - 2) continue;
                    const dist = Math.hypot(dx * 0.88, dy);
                    if (dist <= 4.3) map[ny][nx] = '"';
                    else if (dist <= 6.2) map[ny][nx] = '~';
                }
            }
            // 4 Brücken über die Lagune
            for (let d = -7; d <= 7; d++) {
                if (map[21 + d] && map[21 + d][25] === '~') map[21 + d][25] = '+';
                if (map[21 + d] && map[21 + d][24] === '~') map[21 + d][24] = '+';
                if (map[21] && map[21][25 + d] === '~') map[21][25 + d] = '+';
                if (map[22] && map[22][25 + d] === '~') map[22][25 + d] = '+';
            }
            // Palmenhain & Lehm-Markthäuser am Ufer
            [[-3, -3], [3, -3], [-3, 3], [3, 3], [-8, -2], [8, -2], [-8, 3], [8, 3]].forEach(([dx, dy]) => {
                const ny = 21 + dy, nx = 25 + dx;
                if (map[ny]?.[nx] && map[ny][nx] !== '~' && map[ny][nx] !== '+') map[ny][nx] = 't';
            });
            stampBuilding(13, 17, 4, 4, 'E');
            stampBuilding(33, 23, 4, 4, 'W');
            for (let py = 22; py <= 27; py++) {
                if (map[py][25] !== '+') map[py][25] = '=';
            }
            map[21][25] = 'O';
        }

        if (this.locations.citadel && sx === this.locations.citadel.x && sy === this.locations.citadel.y) {
            this.placePOI(map, 25, 21, 'Z', 10);
            // Befestigte Stahl-Zitadelle mit Eckbastionen, Kasernen & Paradeplatz
            for (let x = 15; x <= 35; x++) {
                if (Math.abs(x - 25) > 1) { map[13][x] = '#'; map[29][x] = '#'; }
            }
            for (let y = 13; y <= 29; y++) {
                if (y < 21 || y > 22) { map[y][15] = '#'; map[y][35] = '#'; }
            }
            // Verstärkte 2x2-Eckbastionen
            [[15, 13], [34, 13], [15, 28], [34, 28]].forEach(([bx, by]) => {
                map[by][bx] = '#'; map[by][bx + 1] = '#';
                map[by + 1][bx] = '#'; map[by + 1][bx + 1] = '#';
            });
            // Parade-Kreuz
            for (let x = 14; x <= 36; x++) { map[21][x] = '='; map[22][x] = '='; }
            for (let y = 12; y <= 31; y++) { map[y][24] = '='; map[y][25] = '='; map[y][26] = '='; }
            // Waffenkammer & Kommando-Bunker
            stampBuilding(17, 15, 5, 4, 'S');
            stampBuilding(28, 15, 5, 4, 'S');
            stampBuilding(17, 24, 5, 4, 'N');
            stampBuilding(28, 24, 5, 4, 'N');
            map[21][25] = 'Z';
        }

        if (sx === this.locations.ghostTown.x && sy === this.locations.ghostTown.y) {
            this.placeGhostTown(map, width, height, sectorRand);
        }

        if (this.locations.overlord && sx === this.locations.overlord.x && sy === this.locations.overlord.y) {
            this.placePOI(map, 25, 21, 'Q', 8);
            for (let x = 18; x <= 32; x++) {
                if (Math.abs(x - 25) > 1) { map[15][x] = '#'; map[27][x] = '#'; }
            }
            for (let y = 15; y <= 27; y++) {
                if (y < 21 || y > 22) { map[y][18] = '#'; map[y][32] = '#'; }
            }
            for (let y = 21; y <= 29; y++) map[y][25] = '=';
            for (let x = 19; x <= 31; x++) map[21][x] = '=';
            map[21][25] = 'Q';
        }

        // Prozedurale Dungeons in Nicht-Hauptsektoren mit sauberer Anbindung an den Sektor-Kern
        const sectorRNG = Math.abs((sx * 17 + sy * 23 + worldSeed) % 100);
        if (!['V', 'C', 'G', 'O', 'Z', 'Q'].includes(map[21][25]) && sectorRNG < 18) {
            let type = 'S';
            if (sectorRNG < 4) type = 'H';
            else if (sectorRNG < 8) type = 'S';
            else if (sectorRNG < 11) type = 'A';
            else if (sectorRNG < 15) type = 'R';
            else type = 'K';
            const dx = 10 + (sectorRNG * 3) % 30;
            const dy = 10 + (sectorRNG * 7) % 30;
            this.placePOI(map, dx, dy, type, 3);
            const anchor = gates.length > 0 ? { x: 25, y: 25 } : this.getRandomEdgePoint(width, height, sectorRand);
            this.buildRoad(map, anchor, { x: dx, y: dy });
        }

        // Fahrender Karawanen-Händler ('N') entlang von Handelsstraßen oder vereinzelt im Ödland
        this.placeCaravanTrader(map, sx, sy, gates);
        // Lebendige Ödland-Wanderer & Siedler ('W')
        this.placeWastelandWanderer(map, sx, sy, gates);
        // Sichtbare Ödland-Ereignisse ('!') statt blinder Zufalls-Popups beim Laufen
        this.placeWastelandEvents(map, sx, sy);

        // Garantieren, dass jede Truhe ('X') vom begehbaren Sektor-Kern aus erreichbar ist
        _ensureReachableChests(map, width, height);

        return map;
        } finally {
            this._seed = worldSeed;
        }
    },

    placeWastelandEvents: function(map, sx, sy) {
        if (!Array.isArray(map) || map.length < 30 || !map[0] || map[0].length < 30) return null;
        if (sx === this.locations.vault.x && sy === this.locations.vault.y) return null;
        if (sx === this.locations.city.x && sy === this.locations.city.y) return null;
        if (sx === this.locations.ghostTown.x && sy === this.locations.ghostTown.y) return null;
        if (this.locations.oasis && sx === this.locations.oasis.x && sy === this.locations.oasis.y) return null;
        if (this.locations.citadel && sx === this.locations.citadel.x && sy === this.locations.citadel.y) return null;

        const seed = Math.abs((sx + 19) * 31337 ^ (sy + 41) * 65521 ^ (this._seed || 12345));
        if ((seed % 100) >= 42) return null;

        const walkable = ['.', '"', '_', ';', ',', 'h'];
        const candidates = [];
        for (let y = 8; y <= 41; y++) {
            for (let x = 8; x <= 41; x++) {
                if (Math.abs(x - 25) + Math.abs(y - 25) < 5) continue;
                if (walkable.includes(map[y] && map[y][x])) candidates.push([x, y]);
            }
        }
        if (candidates.length === 0) return null;
        const pick = candidates[seed % candidates.length];
        map[pick[1]][pick[0]] = '!';
        return { x: pick[0], y: pick[1] };
    },

    placeCaravanTrader: function(map, sx, sy, gates) {
        if (!Array.isArray(map) || map.length < 30 || !map[0] || map[0].length < 30) return null;
        if (sx === this.locations.vault.x && sy === this.locations.vault.y) return null;
        if (sx === this.locations.city.x && sy === this.locations.city.y) return null;
        if (sx === this.locations.ghostTown.x && sy === this.locations.ghostTown.y) return null;
        if (this.locations.oasis && sx === this.locations.oasis.x && sy === this.locations.oasis.y) return null;
        if (this.locations.citadel && sx === this.locations.citadel.x && sy === this.locations.citadel.y) return null;

        const seed = Math.abs((sx + 13) * 73856093 ^ (sy + 29) * 19349663 ^ (this._seed || 12345));
        const hasRoad = Array.isArray(gates) && gates.length > 0;
        if (!hasRoad && (seed % 10) >= 3) return null;

        const walkable = ['.', '"', '_', ';', ',', 'h', '='];
        const candidates = [];
        for (let y = 10; y <= 40; y++) {
            for (let x = 10; x <= 40; x++) {
                if (x === 25 && y === 25) continue;
                const ch = map[y] && map[y][x];
                if (!walkable.includes(ch)) continue;
                if (hasRoad && ch === '=') candidates.push([x, y]);
            }
        }
        const pool = candidates.length > 0 ? candidates : [];
        if (pool.length === 0) {
            for (let y = 14; y <= 36; y++) {
                for (let x = 14; x <= 36; x++) {
                    if (x === 25 && y === 25) continue;
                    if (walkable.includes(map[y]?.[x])) pool.push([x, y]);
                }
            }
        }
        if (pool.length === 0) return null;
        const pick = pool[seed % pool.length];
        map[pick[1]][pick[0]] = 'N';
        return { x: pick[0], y: pick[1] };
    },

    placeWastelandWanderer: function(map, sx, sy, gates) {
        if (!Array.isArray(map) || map.length < 30 || !map[0] || map[0].length < 30) return [];
        if (sx === this.locations.ghostTown.x && sy === this.locations.ghostTown.y) return [];

        const isSettlement = (
            (this.locations.city && sx === this.locations.city.x && sy === this.locations.city.y) ||
            (this.locations.oasis && sx === this.locations.oasis.x && sy === this.locations.oasis.y) ||
            (this.locations.citadel && sx === this.locations.citadel.x && sy === this.locations.citadel.y)
        );
        const seed = Math.abs((sx + 31) * 48271 ^ (sy + 17) * 97531 ^ (this._seed || 12345));
        const hasRoad = Array.isArray(gates) && gates.length > 0;
        if (!isSettlement && !hasRoad && (seed % 10) >= 3) return [];
        if (!isSettlement && hasRoad && (seed % 10) >= 5) return [];

        const targetCount = 1;
        const walkable = ['.', '"', '_', ';', ',', 'h', '='];
        const placed = [];
        for (let n = 0; n < targetCount; n++) {
            const subSeed = Math.abs(seed + (n + 1) * 7919);
            const pool = [];
            const minC = isSettlement ? 18 : 11;
            const maxC = isSettlement ? 32 : 39;
            for (let y = minC; y <= maxC; y++) {
                for (let x = minC; x <= maxC; x++) {
                    if ((x === 25 && y === 25) || (x === 25 && y === 21)) continue;
                    if (!walkable.includes(map[y]?.[x])) continue;
                    if (!isSettlement && hasRoad && map[y][x] === '=') pool.push([x, y]);
                    else if (isSettlement || !hasRoad) pool.push([x, y]);
                }
            }
            if (pool.length === 0) {
                for (let y = 12; y <= 38; y++) {
                    for (let x = 12; x <= 38; x++) {
                        if ((x === 25 && y === 25) || (x === 25 && y === 21)) continue;
                        if (walkable.includes(map[y]?.[x])) pool.push([x, y]);
                    }
                }
            }
            if (pool.length > 0) {
                const pick = pool[subSeed % pool.length];
                map[pick[1]][pick[0]] = 'W';
                placed.push({ x: pick[0], y: pick[1] });
            }
        }
        return placed;
    },

    // Deterministisch und ohne bestehende Orte/Wege zu ueberschreiben. Auch
    // bereits erzeugte Sektoren koennen so beim Laden nachgeruestet werden.
    // Keine Wasserstellen in Stadt-, Vault-, Geisterstadt-, Dungeon- oder Zelt-Sektoren.
    placeWaterSources: function(map, sx, sy) {
        if(!Array.isArray(map) || map.length < 12 || !map[0] || map[0].length < 12) return;
        if(map.some(row => row && row.some(tile => tile === 'b' || tile === 'p'))) return;
        if (this.locations) {
            const locs = [this.locations.vault, this.locations.city, this.locations.ghostTown, this.locations.oasis, this.locations.citadel, this.locations.overlord];
            if (locs.some(l => l && Number(l.x) === Number(sx) && Number(l.y) === Number(sy))) return;
        }
        if (typeof Game !== 'undefined' && Game.state && Game.state.camp && Game.state.camp.sector &&
            Number(Game.state.camp.sector.x) === Number(sx) && Number(Game.state.camp.sector.y) === Number(sy)) {
            return;
        }
        if (map.some(row => row && row.some(tile => ['C', 'O', 'Z', 'G', 'Q', 'S', 'H', 'A', 'R', 'K'].includes(tile)))) return;
        const h = map.length, w = map[0].length;
        const seed = (this._seed || 1) + sx * 7919 + sy * 104729;
        const zufall = n => this.noise(seed * .001 + n * 31.73, sx * 19.37 + sy * 47.19 + n);
        if(zufall(1) >= 0.22) return;
        const type = zufall(2) < 0.5 ? 'b' : 'p';
        // Erreichbar vom Startbereich: nicht in eine abgeschlossene Ruine.
        const frei = t => ['.', ',', '_', ';', '"', 'h', '^', 'Y', '~', '=', '+'].includes(t);
        const startX = Math.min(w - 1, 25), startY = Math.min(h - 1, 25);
        const queue = [[startX, startY]], erreichbar = new Set([`${startX},${startY}`]);
        for(let j = 0; j < queue.length; j++) {
            const [x,y] = queue[j];
            for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]) {
                const nx=x+dx, ny=y+dy, key=`${nx},${ny}`;
                if(nx<0 || ny<0 || nx>=w || ny>=h || erreichbar.has(key) || !frei(map[ny][nx])) continue;
                erreichbar.add(key); queue.push([nx,ny]);
            }
        }
        for(let i = 0; i < 80; i++) {
            const x = 3 + Math.floor(zufall(3+i*2) * (w - 6));
            const y = 3 + Math.floor(zufall(4+i*2) * (h - 6));
            if(Math.abs(x - 25) + Math.abs(y - 25) < 5) continue;
            if(!['.', ',', '_', ';', '"', 'h'].includes(map[y][x])) continue;
            if(![[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy]) => erreichbar.has(`${x+dx},${y+dy}`))) continue;
            map[y][x] = type;
            return;
        }
    },

    placeHouseRuin: function(map, x, y, rngFn = null) {
        const rnd = typeof rngFn === 'function' ? rngFn : () => this.rand();
        const w = 3 + Math.floor(rnd() * 2);
        const h = 3 + Math.floor(rnd() * 2);
        if (x + w >= map[0].length || y + h >= map.length) return;
        for (let dy = 0; dy < h; dy++) for (let dx = 0; dx < w; dx++) {
            if (['~', '^', 'Y', 'V', 'C', 'G', 'O', 'Z', '='].includes(map[y + dy][x + dx])) return;
        }
        const doorChoices = [
            { dx: Math.floor(w / 2), dy: h - 1 },
            { dx: Math.floor(w / 2), dy: 0 },
            { dx: 0, dy: Math.floor(h / 2) },
            { dx: w - 1, dy: Math.floor(h / 2) }
        ];
        const guaranteedDoor = doorChoices[Math.floor(rnd() * doorChoices.length) % doorChoices.length];
        for (let dy = 0; dy < h; dy++) {
            for (let dx = 0; dx < w; dx++) {
                const isDoor = dx === guaranteedDoor.dx && dy === guaranteedDoor.dy;
                if (dy === 0 || dy === h - 1 || dx === 0 || dx === w - 1) {
                    if (isDoor) {
                        map[y + dy][x + dx] = '.';
                    } else if (rnd() > 0.22) {
                        map[y + dy][x + dx] = '#';
                    }
                } else {
                    map[y + dy][x + dx] = '.';
                }
            }
        }
        if (rnd() < 0.3) map[y + Math.floor(h / 2)][x + Math.floor(w / 2)] = 'X';
    },

    placeGhostTown: function(map, w, h, rngFn = null) {
        const rnd = typeof rngFn === 'function' ? rngFn : () => this.rand();
        this.clearArea(map, 25, 25, 19);
        for (let i = 9; i < 41; i++) {
            map[25][i] = '='; map[24][i] = '=';
            map[i][25] = '='; map[i][24] = '=';
        }
        const blocks = [{ x: 12, y: 12 }, { x: 30, y: 12 }, { x: 12, y: 30 }, { x: 30, y: 30 }];
        blocks.forEach((b, idx) => {
            this.placeHouseRuin(map, b.x, b.y, rnd);
            if (rnd() < 0.72) this.placeHouseRuin(map, b.x + 5, b.y, rnd);
            if (rnd() < 0.72) this.placeHouseRuin(map, b.x, b.y + 5, rnd);
            // Begehbare Vorrats-Truhen & Strahlungs-Hotspots in den Ruinenbezirken
            const cx = Math.min(w - 2, b.x + 2);
            const cy = Math.min(h - 2, b.y + 2);
            map[cy][cx] = 'X';
            const rx = idx % 2 === 0 ? cx + 4 : cx - 4;
            const ry = idx < 2 ? cy + 4 : cy - 4;
            if (rx > 1 && rx < w - 1 && ry > 1 && ry < h - 1 && map[ry][rx] !== '=') {
                map[ry][rx] = 'r';
            }
        });
        // Gepflasterter Zugang zum zentralen Geisterstadt-Hub (Y: 21, X: 25)
        for (let y = 21; y <= 25; y++) { map[y][25] = '='; map[y][24] = '='; }
        map[21][24] = '.'; map[21][26] = '.'; map[20][25] = '.';
        map[21][25] = 'G';
    },

    seededRand: function(seed) {
        let t = seed % 2147483647; if (t <= 0) t += 2147483646;
        t = (t * 16807) % 2147483647; return (t - 1) / 2147483646;
    },

    placePOI: function(map, cx, cy, type, radius) {
        const h = map.length; const w = map[0].length;
        for (let dy = -radius; dy <= radius; dy++) for (let dx = -radius; dx <= radius; dx++) {
            const ny = cy + dy, nx = cx + dx;
            if (ny >= 0 && ny < h && nx >= 0 && nx < w) {
                const t = map[ny][nx]; if (['^', 'Y', 't', '~', '#'].includes(t)) map[ny][nx] = '.';
            }
        }
        map[cy][cx] = type;
    },

    getRandomEdgePoint: function(w, h, rngFn = null) {
        const rnd = typeof rngFn === 'function' ? rngFn : () => this.rand();
        const side = Math.floor(rnd() * 4);
        if (side === 0) return { x: Math.floor(rnd() * (w - 4)) + 2, y: 0 };
        if (side === 1) return { x: Math.floor(rnd() * (w - 4)) + 2, y: h - 1 };
        if (side === 2) return { x: 0, y: Math.floor(rnd() * (h - 4)) + 2 };
        return { x: w - 1, y: Math.floor(rnd() * (h - 4)) + 2 };
    },

    buildRoad: function(map, start, end) {
        let x = start.x, y = start.y;
        let steps = 0;
        const protectedTiles = new Set(['V', 'C', 'O', 'Z', 'G', 'S', 'H', 'A', 'R', 'K', 'X', 'N', 'W', '!', 'b', 'p']);

        const isWater = (tx, ty) => {
            if (tx < 0 || tx >= map[0].length || ty < 0 || ty >= map.length) return false;
            return map[ty][tx] === '~' || map[ty][tx] === '+';
        };

        const setRoad = (tx, ty) => {
            if (tx < 0 || tx >= map[0].length || ty < 0 || ty >= map.length) return;
            const t = map[ty][tx];
            if (protectedTiles.has(t)) return;
            if (t === '~' || t === '+') map[ty][tx] = '+';
            else {
                map[ty][tx] = '=';
                for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
                    const ny = ty + dy, nx = tx + dx;
                    if (ny >= 0 && ny < map.length && nx >= 0 && nx < map[0].length) {
                        if (['^', 'Y', 't', '#'].includes(map[ny][nx])) map[ny][nx] = '.';
                    }
                }
            }
        };

        setRoad(x, y);
        while ((x !== end.x || y !== end.y) && steps < 220) {
            steps++;
            const dx = end.x - x;
            const dy = end.y - y;
            // Leichte organische Kurven statt reiner Treppenstufen, ohne das Ziel zu verfehlen
            const wobble = Math.sin(steps * 0.45 + start.x * 0.3 + start.y * 0.2);
            let moveX = Math.abs(dx) > Math.abs(dy) + (wobble > 0.35 ? 1 : wobble < -0.35 ? -1 : 0);
            if (dx === 0) moveX = false;
            else if (dy === 0) moveX = true;

            const nextX = x + (moveX ? (dx > 0 ? 1 : -1) : 0);
            const nextY = y + (!moveX ? (dy > 0 ? 1 : -1) : 0);
            if (isWater(nextX, nextY)) {
                const altX = x + (!moveX ? (dx > 0 ? 1 : -1) : 0);
                const altY = y + (moveX ? (dy > 0 ? 1 : -1) : 0);
                if (!isWater(altX, altY) && (moveX ? dy !== 0 : dx !== 0)) moveX = !moveX;
            }

            if (moveX) x += dx > 0 ? 1 : -1;
            else y += dy > 0 ? 1 : -1;

            if (x < 0 || x >= map[0].length || y < 0 || y >= map.length) continue;
            setRoad(x, y);
            // Symmetrische 2-Tile-Fahrspur mit sauberer Brückenbildung
            if (moveX) setRoad(x, Math.min(map.length - 1, y + 1));
            else setRoad(Math.min(map[0].length - 1, x + 1), y);
        }
    },

    clearArea: function(map, cx, cy, radius) {
        const h = map.length; const w = map[0].length;
        for(let dy=-radius; dy<=radius; dy++) for(let dx=-radius; dx<=radius; dx++) {
            const ny = cy+dy, nx = cx+dx;
            if(ny>=0 && ny<h && nx>=0 && nx<w) { if(['^', 'Y', 't', '#'].includes(map[ny][nx])) map[ny][nx] = '.'; }
        }
    },
    generateDungeonLayout: function(w, h, type = 'cave', level = 1, seed = null, maxLevel = 3) {
        const wallChar = (type === 'cave') ? '^' : '#';
        let s = Math.abs(Math.floor(seed !== null ? seed : ((this._seed || 1) + level * 7919))) % 2147483647;
        if (s <= 0) s = 12345;
        const rng = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };

        const map = Array(h).fill().map(() => Array(w).fill(wallChar));
        const inBounds = (x, y) => x >= 1 && x < w - 1 && y >= 1 && y < h - 1;
        const carve = (x, y, ch = '.') => { if (inBounds(x, y)) map[y][x] = ch; };
        const carveRect = (x0, y0, rw, rh) => {
            for (let y = y0; y < y0 + rh; y++) for (let x = x0; x < x0 + rw; x++) carve(x, y, '.');
        };
        const carveCorridor = (x0, y0, x1, y1, radius = 0) => {
            let cx = x0, cy = y0;
            while (cx !== x1 || cy !== y1) {
                for (let dy = -radius; dy <= radius; dy++) for (let dx = -radius; dx <= radius; dx++) carve(cx + dx, cy + dy, '.');
                if (cx !== x1 && (cy === y1 || rng() < 0.5)) cx += (x1 > cx ? 1 : -1);
                else if (cy !== y1) cy += (y1 > cy ? 1 : -1);
            }
            for (let dy = -radius; dy <= radius; dy++) for (let dx = -radius; dx <= radius; dx++) carve(x1 + dx, y1 + dy, '.');
        };

        const startX = Math.floor(w / 2);
        const startY = h - 2;
        let goal = { x: startX, y: 4 };
        const sideChestCandidates = [];
        const monsterCandidates = [];

        if (type === 'market') {
            // Super-Duper-Mart: Kassenhalle unten, lange Regalreihen mit Quergaengen, Lager hinten
            carveRect(3, h - 10, w - 6, 8);
            carveRect(3, 2, w - 6, 6);
            // Kassen-Inseln im Eingangsbereich
            for (let x = 8; x < w - 8; x += 7) {
                map[h - 6][x] = '#'; map[h - 6][x + 1] = '#';
            }
            // Parallele Regal-Gaenge (Gangbreite 2-3, Regale 2 breit)
            for (let x = 3; x < w - 3; x++) {
                const isAisle = (x % 5 === 0 || x % 5 === 1 || x <= 5 || x >= w - 6);
                for (let y = 8; y < h - 10; y++) {
                    if (isAisle || y === 17 || y === 28) map[y][x] = '.';
                }
            }
            // Gezielte Durchbrueche in Regalen + Gegner zwischen Regalen
            for (let x = 7; x < w - 7; x += 5) {
                const gap1 = 10 + Math.floor(rng() * 5);
                const gap2 = 20 + Math.floor(rng() * 6);
                const gap3 = 31 + Math.floor(rng() * 6);
                for (const gy of [gap1, gap2, gap3]) {
                    map[gy][x] = '.'; map[gy][x + 1] = '.'; map[gy][x + 2] = '.';
                }
                monsterCandidates.push({ x: x - 2, y: 14 }, { x: x - 2, y: 24 }, { x: x - 2, y: 34 });
            }
            goal = { x: rng() < 0.5 ? 6 : w - 7, y: 4 };
            sideChestCandidates.push({ x: 5, y: 17 }, { x: w - 6, y: 28 }, { x: startX, y: 17 });
        } else if (type === 'tower') {
            // Funkturm / Wartungs-Labyrinth: Echtes prozedurales Labyrinth (ungerade Zellen)
            const cellOdd = (v) => (v % 2 === 1 ? v : v - 1);
            const sx = cellOdd(startX), sy = cellOdd(h - 4);
            const stack = [[sx, sy]];
            carve(sx, sy, '.');
            while (stack.length > 0) {
                const [cx, cy] = stack[stack.length - 1];
                const dirs = [[0, -2], [2, 0], [0, 2], [-2, 0]];
                for (let i = dirs.length - 1; i > 0; i--) {
                    const j = Math.floor(rng() * (i + 1));
                    [dirs[i], dirs[j]] = [dirs[j], dirs[i]];
                }
                let moved = false;
                for (const [dx, dy] of dirs) {
                    const nx = cx + dx, ny = cy + dy;
                    if (nx >= 3 && nx <= w - 4 && ny >= 3 && ny <= h - 4 && map[ny][nx] !== '.') {
                        carve(cx + dx / 2, cy + dy / 2, '.');
                        carve(nx, ny, '.');
                        stack.push([nx, ny]);
                        moved = true;
                        break;
                    }
                }
                if (!moved) {
                    if (rng() < 0.12 && cy < h - 10) sideChestCandidates.push({ x: cx, y: cy });
                    stack.pop();
                }
            }
            // Ein paar Schleifen fuer taktische Wege oeffnen
            for (let y = 5; y < h - 7; y += 2) {
                for (let x = 5; x < w - 5; x += 2) {
                    if (map[y][x] === '.' && rng() < 0.08) {
                        const [ox, oy] = rng() < 0.5 ? [1, 0] : [0, 1];
                        carve(x + ox, y + oy, '.');
                    }
                }
            }
            carveRect(startX - 2, h - 5, 5, 4);
            // Weitesten Punkt im Labyrinth per BFS als Ziel finden
            const distMap = new Map([[`${startX},${startY}`, 0]]);
            const q = [[startX, startY]];
            let farthest = { x: sx, y: 5, d: 0 };
            for (let i = 0; i < q.length; i++) {
                const [qx, qy] = q[i];
                const d = distMap.get(`${qx},${qy}`);
                if (d > farthest.d && qy < h - 12) farthest = { x: qx, y: qy, d };
                for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
                    const nx = qx + dx, ny = qy + dy, key = `${nx},${ny}`;
                    if (inBounds(nx, ny) && map[ny][nx] === '.' && !distMap.has(key)) {
                        distMap.set(key, d + 1);
                        q.push([nx, ny]);
                    }
                }
            }
            goal = { x: farthest.x, y: farthest.y };
            carveRect(Math.max(2, goal.x - 1), Math.max(2, goal.y - 1), 3, 3);
            for (let y = 6; y < h - 10; y += 6) {
                for (let x = 6; x < w - 6; x += 6) {
                    if (map[y][x] === '.') monsterCandidates.push({ x, y });
                }
            }
        } else if (type === 'overlord') {
            // Overlord-Bunker: Vorkriegs-Kommandokomplex mit Reaktorhallen & Zentralkern
            carveRect(startX - 3, 4, 7, h - 6);
            const wings = [
                { x: 4, y: 6, rw: 15, rh: 9 }, { x: w - 19, y: 6, rw: 15, rh: 9 },
                { x: 4, y: 19, rw: 15, rh: 10 }, { x: w - 19, y: 19, rw: 15, rh: 10 },
                { x: 4, y: 33, rw: 15, rh: 9 }, { x: w - 19, y: 33, rw: 15, rh: 9 }
            ];
            wings.forEach((r, idx) => {
                carveRect(r.x, r.y, r.rw, r.rh);
                const dy = r.y + Math.floor(r.rh / 2);
                const ds = (idx % 2 === 0) ? r.x + r.rw : startX + 3;
                const de = (idx % 2 === 0) ? startX - 3 : r.x;
                carveCorridor(ds, dy, de, dy, 1);
                map[r.y + 2][r.x + Math.floor(r.rw / 2)] = '#';
                monsterCandidates.push({ x: r.x + Math.floor(r.rw / 2), y: dy });
                sideChestCandidates.push({ x: r.x + 2, y: r.y + r.rh - 3 });
            });
            for (let y = 14; y <= 36; y += 11) {
                map[y][startX - 2] = '#'; map[y][startX + 2] = '#';
                monsterCandidates.push({ x: startX, y: y - 3 });
            }
            carveRect(startX - 6, 3, 13, 8);
            goal = { x: startX, y: 5 };
        } else if (type === 'military') {
            // Militaerbunker: Zentralkorridor + Sicherheitsschleusen + Seitenkammern
            carveRect(startX - 2, 3, 5, h - 5);
            const rooms = [
                { x: 4, y: 5, rw: 14, rh: 8 }, { x: w - 18, y: 5, rw: 14, rh: 8 },
                { x: 4, y: 17, rw: 14, rh: 10 }, { x: w - 18, y: 17, rw: 14, rh: 10 },
                { x: 4, y: 31, rw: 14, rh: 10 }, { x: w - 18, y: 31, rw: 14, rh: 10 }
            ];
            rooms.forEach((r, idx) => {
                carveRect(r.x, r.y, r.rw, r.rh);
                const doorY = r.y + Math.floor(r.rh / 2);
                const doorStart = (idx % 2 === 0) ? r.x + r.rw : startX + 2;
                const doorEnd = (idx % 2 === 0) ? startX - 2 : r.x;
                carveCorridor(doorStart, doorY, doorEnd, doorY, 1);
                monsterCandidates.push({ x: r.x + Math.floor(r.rw / 2), y: r.y + Math.floor(r.rh / 2) });
                sideChestCandidates.push({ x: r.x + 2, y: r.y + 2 });
            });
            // Innere Bunker-Barrieren
            for (let y = 12; y <= 36; y += 12) {
                map[y][startX - 2] = '#'; map[y][startX + 2] = '#';
                monsterCandidates.push({ x: startX, y: y - 4 });
            }
            carveRect(startX - 4, 3, 9, 6);
            goal = { x: startX, y: 5 };
        } else if (type === 'raider') {
            // Raider-Lager: Verschachtelte Schrott-Arenen & Barrikaden-Irrgarten
            carveRect(4, 4, w - 8, h - 6);
            for (let i = 0; i < 24; i++) {
                const bx = 5 + Math.floor(rng() * (w - 14));
                const by = 6 + Math.floor(rng() * (h - 16));
                const horiz = rng() < 0.5;
                const len = 5 + Math.floor(rng() * 8);
                for (let k = 0; k < len; k++) {
                    const wx = horiz ? bx + k : bx, wy = horiz ? by : by + k;
                    if (inBounds(wx, wy) && Math.abs(wx - startX) + Math.abs(wy - startY) > 5) map[wy][wx] = '#';
                }
            }
            for (let i = 0; i < 14; i++) {
                monsterCandidates.push({ x: 6 + Math.floor(rng() * (w - 12)), y: 6 + Math.floor(rng() * (h - 14)) });
            }
            goal = { x: rng() < 0.5 ? 7 : w - 8, y: 6 };
            sideChestCandidates.push({ x: w - goal.x - 1, y: 8 }, { x: 8, y: Math.floor(h / 2) }, { x: w - 9, y: Math.floor(h / 2) });
        } else {
            // Hoehle: Organische Tunnel + verbundene Felskavernen
            const hubs = [
                { x: startX, y: startY - 3, r: 3 },
                { x: 10 + Math.floor(rng() * 10), y: 34, r: 4 },
                { x: w - 12 - Math.floor(rng() * 8), y: 28, r: 4 },
                { x: 12 + Math.floor(rng() * 24), y: 18, r: 5 },
                { x: 8 + Math.floor(rng() * 10), y: 9, r: 4 },
                { x: w - 10 - Math.floor(rng() * 8), y: 8, r: 4 }
            ];
            hubs.forEach(hb => {
                for (let dy = -hb.r; dy <= hb.r; dy++) for (let dx = -hb.r; dx <= hb.r; dx++) {
                    if (dx * dx + dy * dy <= hb.r * hb.r + (rng() * 2)) carve(hb.x + dx, hb.y + dy, '.');
                }
            });
            for (let i = 0; i < hubs.length - 1; i++) {
                carveCorridor(hubs[i].x, hubs[i].y, hubs[i + 1].x, hubs[i + 1].y, 1);
            }
            carveCorridor(hubs[1].x, hubs[1].y, hubs[3].x, hubs[3].y, 1);
            carveCorridor(hubs[2].x, hubs[2].y, hubs[4].x, hubs[4].y, 1);
            goal = { x: hubs[hubs.length - 1].x, y: hubs[hubs.length - 1].y };
            hubs.slice(1).forEach(hb => {
                monsterCandidates.push({ x: hb.x, y: hb.y }, { x: hb.x - 1, y: hb.y + 1 });
            });
            sideChestCandidates.push({ x: hubs[1].x, y: hubs[1].y }, { x: hubs[4].x, y: hubs[4].y });
        }

        // Start- & Ausgangsbereich sicher freihalten
        carveRect(startX - 1, startY - 2, 3, 3);
        map[h - 1][startX] = 'E';
        carve(goal.x, goal.y, '.');

        // BFS-Garantie: Ziel muss vom Start aus erreichbar sein
        const bfsReachable = () => {
            const seen = new Set([`${startX},${startY}`]);
            const q = [[startX, startY]];
            for (let i = 0; i < q.length; i++) {
                const [cx, cy] = q[i];
                for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
                    const nx = cx + dx, ny = cy + dy, k = `${nx},${ny}`;
                    if (inBounds(nx, ny) && map[ny][nx] !== '#' && map[ny][nx] !== '^' && !seen.has(k)) {
                        seen.add(k); q.push([nx, ny]);
                    }
                }
            }
            return seen;
        };
        let reachable = bfsReachable();
        if (!reachable.has(`${goal.x},${goal.y}`)) {
            carveCorridor(startX, startY, goal.x, goal.y, 1);
            reachable = bfsReachable();
        }

        // Ziel setzen: Ebenen unter maxLevel = Abstieg ('v'), Endebene = Boss-Truhe ('X')
        const effectiveMax = Math.max(3, Number(maxLevel) || 3);
        const goalTile = (level >= effectiveMax) ? 'X' : 'v';
        map[goal.y][goal.x] = goalTile;

        // Optionale Neben-Truhen nur vor der Endebene (damit auf Endebene genau die Boss-Truhe 'X' liegt)
        if (level < effectiveMax) {
            let chestsPlaced = 0;
            for (const c of sideChestCandidates) {
                if (chestsPlaced >= 3) break;
                if (inBounds(c.x, c.y) && reachable.has(`${c.x},${c.y}`) &&
                    (c.x !== goal.x || c.y !== goal.y) &&
                    Math.abs(c.x - startX) + Math.abs(c.y - startY) > 6 &&
                    map[c.y][c.x] === '.') {
                    map[c.y][c.x] = 'X';
                    chestsPlaced++;
                }
            }
        }

        // Sichtbare Gegner ('M') entlang begehbarer Felder verteilen
        const targetMonsters = 6 + Math.min(4, level * 2);
        let placedMonsters = 0;
        for (const m of monsterCandidates) {
            if (placedMonsters >= targetMonsters) break;
            if (inBounds(m.x, m.y) && reachable.has(`${m.x},${m.y}`) &&
                map[m.y][m.x] === '.' &&
                Math.abs(m.x - startX) + Math.abs(m.y - startY) >= 5 &&
                Math.abs(m.x - goal.x) + Math.abs(m.y - goal.y) >= 2) {
                map[m.y][m.x] = 'M';
                placedMonsters++;
            }
        }
        // Fallback-Monster falls Kandidaten blockiert waren
        if (placedMonsters < 5) {
            const freeCells = [...reachable].map(k => k.split(',').map(Number)).filter(([fx, fy]) =>
                map[fy][fx] === '.' && Math.abs(fx - startX) + Math.abs(fy - startY) >= 6 &&
                Math.abs(fx - goal.x) + Math.abs(fy - goal.y) >= 2
            );
            for (let i = 0; i < freeCells.length && placedMonsters < 6; i += Math.max(1, Math.floor(freeCells.length / 8))) {
                const [fx, fy] = freeCells[i];
                map[fy][fx] = 'M';
                placedMonsters++;
            }
        }

        return { map, startX, startY };
    },
    _genBox: function(w, h, fill) {
        let map = Array(h).fill().map(() => Array(w).fill('.'));
        for(let y=0; y<h; y++) { map[y][0]=fill; map[y][w-1]=fill; }
        for(let x=0; x<w; x++) { map[0][x]=fill; map[h-1][x]=fill; }
        map[h-1][Math.floor(w/2)] = 'E'; if(fill==='#') map[Math.floor(h/2)][Math.floor(w/2)]='X';
        return {map, startX: Math.floor(w/2), startY: h-2};
    },

    // Deterministischer BFS-Kachel-Pfadfinder (genutzt von UI-Tap-to-Walk und WebWorker)
    findTilePath: function(map, sx, sy, tx, ty, options = {}) {
        if (!Array.isArray(map) || !map.length || !Array.isArray(map[0])) return null;
        const mh = map.length;
        const mw = map[0].length;
        if (sx < 0 || sx >= mw || sy < 0 || sy >= mh || tx < 0 || tx >= mw || ty < 0 || ty >= mh) return null;
        if (sx === tx && sy === ty) return null;

        const maxSteps = Math.max(1, Number(options.maxSteps) || 40);
        const inDungeon = Boolean(options.inDungeon);
        const inCityHub = Boolean(options.inCityHub);

        const blocked = options.blocked instanceof Set
            ? options.blocked
            : new Set(Array.isArray(options.blocked) ? options.blocked : (inDungeon ? ['#', '^', 'Y', 't', '~'] : ['#', 't', '~']));
        const closedGates = options.closedGates instanceof Set
            ? options.closedGates
            : new Set(Array.isArray(options.closedGates) ? options.closedGates : []);
        const stopOnTile = options.stopOnTile instanceof Set
            ? options.stopOnTile
            : new Set(Array.isArray(options.stopOnTile)
                ? options.stopOnTile
                : (inCityHub
                    ? ['W', 'E']
                    : ['X', 'M', 'W', 'V', 'C', 'O', 'Z', 'G', 'S', 'H', 'A', 'R', 'K', 'N', 'v', 'E', 'b', 'p', '!']));

        const targetTile = map[ty] && map[ty][tx];
        if (blocked.has(targetTile) || closedGates.has(`${tx},${ty}`)) return null;

        const key = (x, y) => y * mw + x;
        const visited = new Uint8Array(mw * mh);
        const parent = new Int32Array(mw * mh).fill(-1);
        const dist = new Int16Array(mw * mh).fill(-1);
        const startK = key(sx, sy);
        const targetK = key(tx, ty);
        const queue = [startK];
        visited[startK] = 1;
        dist[startK] = 0;

        const dirs = [[0, -1], [1, 0], [0, 1], [-1, 0]];
        let head = 0;
        let found = false;
        while (head < queue.length) {
            const cur = queue[head++];
            if (cur === targetK) { found = true; break; }
            const d = dist[cur];
            if (d >= maxSteps) continue;
            const cx = cur % mw;
            const cy = (cur - cx) / mw;
            for (let i = 0; i < 4; i++) {
                const nx = cx + dirs[i][0];
                const ny = cy + dirs[i][1];
                if (nx < 0 || nx >= mw || ny < 0 || ny >= mh) continue;
                const nk = key(nx, ny);
                if (visited[nk]) continue;
                const t = map[ny] && map[ny][nx];
                if (blocked.has(t) || closedGates.has(`${nx},${ny}`)) continue;
                if (nk !== targetK && stopOnTile.has(t)) continue;
                visited[nk] = 1;
                parent[nk] = cur;
                dist[nk] = d + 1;
                queue.push(nk);
            }
        }
        if (!found) return null;
        const path = [];
        let cur = targetK;
        while (cur !== -1 && cur !== startK) {
            const cx = cur % mw;
            const cy = (cur - cx) / mw;
            path.push({ x: cx, y: cy });
            cur = parent[cur];
        }
        path.reverse();
        return path.length ? path : null;
    }
};
