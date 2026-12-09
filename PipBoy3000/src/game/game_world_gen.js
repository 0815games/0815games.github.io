// [2026-02-21 13:05:00] game_world_gen.js - POI Offset Spawns

const WorldGen = window.WorldGen = {
    _seed: 12345,
    locations: { vault: {x:4, y:4}, city: {x:7, y:7}, ghostTown: {x:2, y:8}, oasis: {x:2, y:3}, citadel: {x:8, y:2} }, 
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

    calculateLocations: function() {
        let tempSeed = this._seed;
        const pseudoRand = () => {
            tempSeed = (tempSeed * 16807) % 2147483647;
            return (tempSeed - 1) / 2147483646;
        };
        this.locations.vault = { x: Math.floor(pseudoRand() * 8) + 1, y: Math.floor(pseudoRand() * 8) + 1 };
        do {
            this.locations.city = { x: Math.floor(pseudoRand() * 8) + 1, y: Math.floor(pseudoRand() * 8) + 1 };
        } while (this.locations.city.x === this.locations.vault.x && this.locations.city.y === this.locations.vault.y);

        do {
            this.locations.ghostTown = { x: Math.floor(pseudoRand() * 8) + 1, y: Math.floor(pseudoRand() * 8) + 1 };
        } while (
            (this.locations.ghostTown.x === this.locations.vault.x && this.locations.ghostTown.y === this.locations.vault.y) ||
            (this.locations.ghostTown.x === this.locations.city.x && this.locations.ghostTown.y === this.locations.city.y)
        );

        this.sectorRoads = {}; 
        this.generateGlobalPath(this.locations.vault, this.locations.city, pseudoRand);
        this.generateGlobalPath(this.locations.city, this.locations.ghostTown, pseudoRand); 
        
        for(let i=0; i<1; i++) {
            const start = { x: Math.floor(pseudoRand() * 10), y: Math.floor(pseudoRand() * 10) };
            const end = { x: Math.floor(pseudoRand() * 10), y: Math.floor(pseudoRand() * 10) };
            this.generateGlobalPath(start, end, pseudoRand);
        }

        const isTaken = (x, y, list) => list.some(l => l && l.x === x && l.y === y);
        const taken = [this.locations.vault, this.locations.city, this.locations.ghostTown];
        let guard = 0;
        do {
            this.locations.oasis = { x: Math.floor(pseudoRand() * 8) + 1, y: Math.floor(pseudoRand() * 8) + 1 };
            guard++;
        } while (isTaken(this.locations.oasis.x, this.locations.oasis.y, taken) && guard < 100);
        taken.push(this.locations.oasis);

        guard = 0;
        do {
            this.locations.citadel = { x: Math.floor(pseudoRand() * 8) + 1, y: Math.floor(pseudoRand() * 8) + 1 };
            guard++;
        } while (isTaken(this.locations.citadel.x, this.locations.citadel.y, taken) && guard < 100);

        this.generateGlobalPath(this.locations.city, this.locations.oasis, pseudoRand);
        this.generateGlobalPath(this.locations.city, this.locations.citadel, pseudoRand);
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
    smoothNoise: function(x, y, seed) {
        const corners = (this.noise(x-1 + seed, y-1 + seed) + this.noise(x+1 + seed, y-1 + seed) + this.noise(x-1 + seed, y+1 + seed) + this.noise(x+1 + seed, y+1 + seed)) / 16;
        const sides = (this.noise(x-1 + seed, y + seed) + this.noise(x+1 + seed, y + seed) + this.noise(x + seed, y-1 + seed) + this.noise(x + seed, y+1 + seed)) / 8;
        const center = this.noise(x + seed, y + seed) / 4;
        return Math.abs(corners + sides + center);
    },
    isGlobalRiver: function(gx, gy) {
        const riverWidth = 2.5; 
        let r1 = 100 + Math.sin(gy * 0.02) * 40; if (Math.abs(gx - r1) < riverWidth) return true;
        let r2 = 380 + Math.sin(gy * 0.03 + 2) * 30; if (Math.abs(gx - r2) < riverWidth) return true;
        let r3 = 400 + Math.cos(gx * 0.015) * 50; if (Math.abs(gy - r3) < riverWidth + 1) return true;
        let r4 = gx + Math.sin(gx * 0.02) * 40; if (Math.abs(gy - r4) < riverWidth) return true;
        return false;
    },
    getBiomeAtGlobal: function(gx, gy) {
        const seed = this._seed || 12345;
        const moisture = this.smoothNoise(gx * 0.003, gy * 0.003, seed + 200);
        const heat = this.smoothNoise(gx * 0.003 + 100, gy * 0.003 + 100, 888);
        // 'city' und 'jungle' werden hier bewusst erzeugt: game_char_logic.js
        // baut eigene Gegner-Pools dafür, die sonst nie erreichbar wären
        // (docs/ANALYSE.md, B6).
        const urban = this.smoothNoise(gx * 0.004 + 300, gy * 0.004 + 300, seed + 300);
        if (urban > 0.78 && heat < 0.7) return 'city';
        if (moisture > 0.6 && heat < 0.5) return 'forest';
        if (moisture > 0.65 && heat > 0.62) return 'jungle';
        if (moisture > 0.65 && heat > 0.5) return 'swamp';
        if (heat > 0.7 && moisture < 0.4) return 'desert';
        if (this.smoothNoise(gx * 0.005, gy * 0.005, seed + 100) > 0.75) return 'mountain';
        return 'wasteland';
    },

    getSectorBiome: function(sx, sy) {
        if (this.locations) {
            if ((this.locations.city && sx === this.locations.city.x && sy === this.locations.city.y)
                || (this.locations.oasis && sx === this.locations.oasis.x && sy === this.locations.oasis.y)
                || (this.locations.citadel && sx === this.locations.citadel.x && sy === this.locations.citadel.y)) {
                return 'city';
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

    getSectorDanger: function(sx, sy) {
        const vx = this.locations && this.locations.vault ? Number(this.locations.vault.x) : 4;
        const vy = this.locations && this.locations.vault ? Number(this.locations.vault.y) : 4;
        const dist = Math.abs((Number(sx) || 0) - vx) + Math.abs((Number(sy) || 0) - vy);

        if (this.locations) {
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
        if (biome === 'desert') score += 2;
        else if (biome === 'swamp' || biome === 'mountain' || biome === 'city' || biome === 'jungle') score += 1;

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
        try {
        const centerBiome = this.getSectorBiome(sx, sy);
        const nbW = sx > 0 ? this.getSectorBiome(sx - 1, sy) : centerBiome;
        const nbE = sx < 9 ? this.getSectorBiome(sx + 1, sy) : centerBiome;
        const nbN = sy > 0 ? this.getSectorBiome(sx, sy - 1) : centerBiome;
        const nbS = sy < 9 ? this.getSectorBiome(sx, sy + 1) : centerBiome;

        const biomeGround = (b, r1, r2) => {
            if (b === 'desert') return { ground: r1 > 0.9 ? ',' : '_', treeThresh: 0.02 };
            if (b === 'forest') return { ground: '"', treeThresh: 0.42 };
            if (b === 'jungle') return { ground: r1 > 0.72 ? ';' : '"', treeThresh: 0.50 };
            if (b === 'swamp') return { ground: r1 > 0.85 ? '"' : ';', treeThresh: 0.28 };
            if (b === 'mountain') return { ground: r2 > 0.45 ? ',' : '.', treeThresh: 0.08 };
            if (b === 'city') return { ground: r2 > 0.55 ? ',' : '.', treeThresh: 0.05 };
            return { ground: r1 > 0.91 ? ',' : '.', treeThresh: 0.12 };
        };

        for(let y = 0; y < height; y++) {
            for(let x = 0; x < width; x++) {
                let gx = (sx * width) + x;
                let gy = (sy * height) + y;
                let elevation = this.smoothNoise(gx * 0.006, gy * 0.006, worldSeed + 100);
                let isRiver = this.isGlobalRiver(gx, gy);

                // Organischer Übergang zu Nachbar-Biomen am Sektorrand (14 Tiles Übergangszone)
                let tileBiome = centerBiome;
                const edgeNoise = (this.smoothNoise(gx * 0.16, gy * 0.16, worldSeed + 711) - 0.5) * 6;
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
                const r2 = this.rand();
                const cfg = biomeGround(tileBiome, r1, r2);
                let ground = cfg.ground;
                let treeThresh = cfg.treeThresh;

                let detail = this.smoothNoise(gx * 0.15, gy * 0.15, worldSeed + 300);
                map[y][x] = ground;

                if (isRiver) map[y][x] = '~';
                else if (elevation > 0.94 || (tileBiome === 'mountain' && elevation > 0.88)) map[y][x] = 'Y';
                else if (elevation > 0.85 || (tileBiome === 'mountain' && elevation > 0.76)) map[y][x] = '^';
                else if (detail < treeThresh) map[y][x] = 't';

                if(x < 2 || x > width - 3 || y < 2 || y > height - 3) {
                    if(['^', 'Y', 't', '#'].includes(map[y][x])) map[y][x] = ground;
                }
            }
        }

        for(let y = 3; y < height - 3; y+=5) {
            for(let x = 3; x < width - 3; x+=5) {
                let gx = (sx * width) + x;
                let gy = (sy * height) + y;
                let ruinVal = this.smoothNoise(gx * 0.04, gy * 0.04, worldSeed + 800);
                if(ruinVal > 0.82) this.placeHouseRuin(map, x, y);
            }
        }

        // --- CINETMATIC SPAWNS ---
        
        if(sx === this.locations.vault.x && sy === this.locations.vault.y) {
            this.placePOI(map, 25, 21, 'V', 4);
            for(let py=22; py<=25; py++) map[py][25] = '=';
        }
        
        if(sx === this.locations.city.x && sy === this.locations.city.y) {
            this.placePOI(map, 25, 21, 'C', 6);
            for(let py=22; py<=25; py++) map[py][25] = '='; // Zufahrtstraße
            
            for(let i=0; i<15; i++) { 
                let rx = 15 + Math.floor(this.rand()*20); let ry = 15 + Math.floor(this.rand()*20);
                if(map[ry][rx] === '.') this.placeHouseRuin(map, rx, ry);
            }
        }

        if(this.locations.oasis && sx === this.locations.oasis.x && sy === this.locations.oasis.y) {
            this.placePOI(map, 25, 21, 'O', 7);
            for(let dy=-6; dy<=6; dy++) {
                for(let dx=-6; dx<=6; dx++) {
                    const ny = 21 + dy, nx = 25 + dx;
                    if (ny < 0 || ny >= height || nx < 0 || nx >= width) continue;
                    if (dx === 0 && dy === 0) continue;
                    if (Math.abs(dx) <= 3 && Math.abs(dy) <= 3) map[ny][nx] = '"';
                    if (Math.abs(dx) === 5 && Math.abs(dy) <= 2) map[ny][nx] = '~';
                    if ((Math.abs(dx) === 4 && Math.abs(dy) === 4)) map[ny][nx] = 't';
                }
            }
            for(let py=22; py<=25; py++) map[py][25] = '=';
        }

        if(this.locations.citadel && sx === this.locations.citadel.x && sy === this.locations.citadel.y) {
            this.placePOI(map, 25, 21, 'Z', 8);
            for(let dy=-6; dy<=6; dy++) {
                for(let dx=-6; dx<=6; dx++) {
                    const ny = 21 + dy, nx = 25 + dx;
                    if (ny < 0 || ny >= height || nx < 0 || nx >= width) continue;
                    if (dx === 0 && dy === 0) continue;
                    const border = Math.abs(dx) === 6 || Math.abs(dy) === 6;
                    if (border) {
                        if (!(dy === 6 && Math.abs(dx) <= 1)) map[ny][nx] = '#';
                    } else if (Math.abs(dx) <= 2 || Math.abs(dy) <= 2) {
                        map[ny][nx] = '=';
                    }
                }
            }
            for(let py=22; py<=27; py++) map[py][25] = '=';
        }
        
        if(sx === this.locations.ghostTown.x && sy === this.locations.ghostTown.y) {
            // Geisterstadt-Platzierung (wird auf 25,21 gesetzt)
            this.placeGhostTown(map, width, height);
        }

        let sectorRNG = Math.abs((sx * 17 + sy * 23 + worldSeed) % 100);
        if(!['V', 'C', 'G', 'O', 'Z'].includes(map[21][25]) && sectorRNG < 18) { 
            let type = 'S';
            if(sectorRNG < 4) type = 'H';
            else if(sectorRNG < 8) type = 'S';
            else if(sectorRNG < 11) type = 'A';
            else if(sectorRNG < 15) type = 'R';
            else type = 'K';
            let dx = 10 + (sectorRNG * 3) % 30; let dy = 10 + (sectorRNG * 7) % 30;
            this.placePOI(map, dx, dy, type, 3);
            this.buildRoad(map, this.getRandomEdgePoint(width, height), {x:dx, y:dy});
        }

        const connections = this.sectorRoads[`${sx},${sy}`] || [];
        let gates = [];
        connections.forEach(dir => {
            let seed = 0; let gate = {x:25,y:25};
            if(dir === 'N') { seed = sx * 1000 + sy; gate = { x: Math.floor(this.seededRand(seed)*(width-4))+2, y: 0 }; }
            if(dir === 'S') { seed = sx * 1000 + (sy+1); gate = { x: Math.floor(this.seededRand(seed)*(width-4))+2, y: height-1 }; }
            if(dir === 'W') { seed = sx * 1000 + sy + 5000; gate = { x: 0, y: Math.floor(this.seededRand(seed)*(height-4))+2 }; }
            if(dir === 'E') { seed = (sx+1) * 1000 + sy + 5000; gate = { x: width-1, y: Math.floor(this.seededRand(seed)*(height-4))+2 }; }
            gates.push(gate);
        });

        if(gates.length > 0) {
            let center = {x: 25, y: 25};
            gates.forEach(g => this.buildRoad(map, g, center));
        }

        // Fahrender Karawanen-Händler ('N') entlang von Handelsstraßen oder vereinzelt im Ödland
        this.placeCaravanTrader(map, sx, sy, gates);
        // Lebendige Ödland-Wanderer & Siedler ('W')
        this.placeWastelandWanderer(map, sx, sy, gates);
        // Sichtbare Ödland-Ereignisse ('!') statt blinder Zufalls-Popups beim Laufen
        this.placeWastelandEvents(map, sx, sy);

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

        const walkable = ['.', '"', '_', ';', ','];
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

        const walkable = ['.', '"', '_', ';', ',', '='];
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
        const walkable = ['.', '"', '_', ';', ',', '='];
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
            const locs = [this.locations.vault, this.locations.city, this.locations.ghostTown, this.locations.oasis, this.locations.citadel];
            if (locs.some(l => l && Number(l.x) === Number(sx) && Number(l.y) === Number(sy))) return;
        }
        if (typeof Game !== 'undefined' && Game.state && Game.state.camp && Game.state.camp.sector &&
            Number(Game.state.camp.sector.x) === Number(sx) && Number(Game.state.camp.sector.y) === Number(sy)) {
            return;
        }
        if (map.some(row => row && row.some(tile => ['C', 'O', 'Z', 'G', 'S', 'H', 'A', 'R', 'K'].includes(tile)))) return;
        const h = map.length, w = map[0].length;
        const seed = (this._seed || 1) + sx * 7919 + sy * 104729;
        const zufall = n => this.noise(seed * .001 + n * 31.73, sx * 19.37 + sy * 47.19 + n);
        if(zufall(1) >= 0.22) return;
        const type = zufall(2) < 0.5 ? 'b' : 'p';
        // Erreichbar vom Startbereich: nicht in eine abgeschlossene Ruine.
        const frei = t => ['.', ',', '_', ';', '"', '=', '+'].includes(t);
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
            if(!['.', ',', '_', ';', '"'].includes(map[y][x])) continue;
            if(![[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy]) => erreichbar.has(`${x+dx},${y+dy}`))) continue;
            map[y][x] = type;
            return;
        }
    },

    placeHouseRuin: function(map, x, y) {
        const w = 3 + Math.floor(this.rand() * 2); 
        const h = 3 + Math.floor(this.rand() * 2);
        if(x+w >= map[0].length || y+h >= map.length) return;
        for(let dy=0; dy<h; dy++) for(let dx=0; dx<w; dx++) {
            if(['~', '^', 'Y', 'V', 'C', 'G', 'O', 'Z'].includes(map[y+dy][x+dx])) return; 
        }
        for(let dy=0; dy<h; dy++) {
            for(let dx=0; dx<w; dx++) {
                if(dy===0 || dy===h-1 || dx===0 || dx===w-1) {
                    if(this.rand() > 0.2) map[y+dy][x+dx] = '#'; 
                } else {
                    map[y+dy][x+dx] = '.'; 
                }
            }
        }
        if(this.rand() < 0.3) map[y+Math.floor(h/2)][x+Math.floor(w/2)] = 'X';
    },

    placeGhostTown: function(map, w, h) {
        this.clearArea(map, 25, 25, 19);
        for(let i=9; i<41; i++) { map[25][i] = '='; map[i][25] = '='; }
        const blocks = [{x: 12, y: 12}, {x: 30, y: 12}, {x: 12, y: 30}, {x: 30, y: 30}];
        blocks.forEach((b, idx) => {
            this.placeHouseRuin(map, b.x, b.y);
            if(this.rand() < 0.7) this.placeHouseRuin(map, b.x+5, b.y);
            if(this.rand() < 0.7) this.placeHouseRuin(map, b.x, b.y+5);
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
        for (let y = 21; y <= 25; y++) map[y][25] = '=';
        map[21][24] = '.'; map[21][26] = '.'; map[20][25] = '.';
        map[21][25] = 'G'; 
    },

    seededRand: function(seed) {
        let t = seed % 2147483647; if (t <= 0) t += 2147483646;
        t = (t * 16807) % 2147483647; return (t - 1) / 2147483646;
    },

    placePOI: function(map, cx, cy, type, radius) {
        const h = map.length; const w = map[0].length;
        for(let dy=-radius; dy<=radius; dy++) for(let dx=-radius; dx<=radius; dx++) {
            const ny = cy+dy, nx = cx+dx;
            if(ny>=0 && ny<h && nx>=0 && nx<w) {
                const t = map[ny][nx]; if(['^', 'Y', 't', '~', '#'].includes(t)) map[ny][nx] = '.';
            }
        }
        map[cy][cx] = type;
    },

    getRandomEdgePoint: function(w, h) {
        const side = Math.floor(this.rand() * 4);
        if(side === 0) return {x: Math.floor(this.rand()*(w-4))+2, y: 0}; 
        if(side === 1) return {x: Math.floor(this.rand()*(w-4))+2, y: h-1}; 
        if(side === 2) return {x: 0, y: Math.floor(this.rand()*(h-4))+2}; 
        return {x: w-1, y: Math.floor(this.rand()*(h-4))+2}; 
    },

    buildRoad: function(map, start, end) {
        let x = start.x, y = start.y;
        let steps = 0;
        
        const isWater = (tx, ty) => {
            if(tx<0||tx>=map[0].length||ty<0||ty>=map.length) return false;
            return map[ty][tx] === '~' || map[ty][tx] === '+';
        };

        while((x !== end.x || y !== end.y) && steps < 200) {
            steps++;
            let dx = end.x - x; 
            let dy = end.y - y;
            
            let moveX = Math.abs(dx) > Math.abs(dy);
            
            let nextX = x + (moveX ? (dx > 0 ? 1 : -1) : 0);
            let nextY = y + (!moveX ? (dy > 0 ? 1 : -1) : 0);
            
            if (isWater(nextX, nextY)) {
                let altX = x + (!moveX ? (dx > 0 ? 1 : -1) : 0);
                let altY = y + (moveX ? (dy > 0 ? 1 : -1) : 0);
                
                if (!isWater(altX, altY) && (moveX ? dy !== 0 : dx !== 0)) {
                    moveX = !moveX; 
                }
            }

            if (moveX) x += dx > 0 ? 1 : -1; else y += dy > 0 ? 1 : -1;
            
            if(x < 0 || x >= map[0].length || y < 0 || y >= map.length) continue;
            
            const setRoad = (tx, ty) => {
                if(tx<0||tx>=map[0].length||ty<0||ty>=map.length) return;
                const t = map[ty][tx];
                if(t === '~' || t === '+') map[ty][tx] = '+'; 
                else {
                    if(['^', 'Y', 't', '#'].includes(t)) map[ty][tx] = '='; else map[ty][tx] = '='; 
                    this.clearArea(map, tx, ty, 1);
                }
            };
            setRoad(x, y);
            if(x+1 < map[0].length && map[y][x+1] !== '~') setRoad(x+1, y); 
        }
    },

    clearArea: function(map, cx, cy, radius) {
        const h = map.length; const w = map[0].length;
        for(let dy=-radius; dy<=radius; dy++) for(let dx=-radius; dx<=radius; dx++) {
            const ny = cy+dy, nx = cx+dx;
            if(ny>=0 && ny<h && nx>=0 && nx<w) { if(['^', 'Y', 't', '#'].includes(map[ny][nx])) map[ny][nx] = '.'; }
        }
    },
    generateCityLayout: function(w, h) { return this._genBox(w,h,'='); },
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
    }
};
