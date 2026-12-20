// 2.5D-Höhen-, Hügel-Taktik- und Terrain-Ereignis-System (`TerrainSystem`)
//
// Bewusst als eigenständiges globales Hilfsobjekt angelegt (wie VatsSystem,
// CompanionSystem und ExploredCodec), damit Object.keys(Game) und
// Object.keys(Combat) für die Coop-Methodenoberflächen-Guards unverändert bleiben.

window.TerrainSystem = {
    ELEV_TILE_MAP: {
        h: 1,
        '^': 2,
        Y: 3,
        '~': -1
    },

    isHighTile: function(t) {
        return t === 'h' || t === '^' || t === 'Y';
    },

    isDepthTile: function(t) {
        return t === '~';
    },

    getElevationAtTile: function(state, tx, ty) {
        if (!state || (state.dungeonLevel || 0) > 0 || !Array.isArray(state.currentMap)) return 0;
        const x = Math.floor(Number(tx));
        const y = Math.floor(Number(ty));
        if (!Number.isFinite(x) || !Number.isFinite(y) || y < 0 || y >= state.currentMap.length) return 0;
        const row = state.currentMap[y];
        if (!row || x < 0 || x >= row.length) return 0;
        return this.ELEV_TILE_MAP[row[x]] || 0;
    },

    getTacticalElevation: function(state, tx, ty) {
        const px = tx !== undefined ? tx : state?.player?.x;
        const py = ty !== undefined ? ty : state?.player?.y;
        const level = this.getElevationAtTile(state, px, py);
        const isHighGround = level >= 1;
        const isDepth = level < 0;
        const row = (state && Array.isArray(state.currentMap) && Number.isFinite(Math.floor(Number(py))))
            ? state.currentMap[Math.floor(Number(py))]
            : null;
        const tile = (row && Number.isFinite(Math.floor(Number(px)))) ? (row[Math.floor(Number(px))] || '.') : '.';
        if (isDepth) {
            return {
                tile,
                level,
                isHighGround: false,
                isDepth: true,
                label: 'FURT / SENKE',
                losBonus: 0,
                vatsRangedHitBonus: 0,
                vatsMeleeHitBonus: 0,
                radCloudDampen: 1
            };
        }
        if (!isHighGround) {
            return {
                tile,
                level: 0,
                isHighGround: false,
                isDepth: false,
                label: (state && (state.dungeonLevel || 0) > 0) ? 'UNTERTAGE' : 'EBENE',
                losBonus: 0,
                vatsRangedHitBonus: 0,
                vatsMeleeHitBonus: 0,
                radCloudDampen: 1
            };
        }
        if (level >= 3) {
            return {
                tile,
                level,
                isHighGround: true,
                isDepth: false,
                label: 'GIPFEL',
                losBonus: 4,
                vatsRangedHitBonus: 18,
                vatsMeleeHitBonus: 8,
                radCloudDampen: 0.4
            };
        }
        if (level === 2) {
            return {
                tile,
                level,
                isHighGround: true,
                isDepth: false,
                label: 'BERGPASS',
                losBonus: 3,
                vatsRangedHitBonus: 14,
                vatsMeleeHitBonus: 6,
                radCloudDampen: 0.55
            };
        }
        return {
            tile,
            level,
            isHighGround: true,
            isDepth: false,
            label: 'ANHÖHE',
            losBonus: 2,
            vatsRangedHitBonus: 10,
            vatsMeleeHitBonus: 5,
            radCloudDampen: 0.7
        };
    },

    _hash2D: function(seed, sx, sy, salt) {
        let h = ((Number(seed) || 1337) ^ ((sx + 100) * 374761393) ^ ((sy + 100) * 668265263) ^ (salt * 2246822519)) >>> 0;
        h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0;
        return (h ^ (h >>> 16)) >>> 0;
    },

    ensureSectorEvents: function(state) {
        if (!state || (state.dungeonLevel || 0) > 0 || !Array.isArray(state.currentMap) || !state.sector) return [];
        const sx = Number(state.sector.x);
        const sy = Number(state.sector.y);
        if (!Number.isFinite(sx) || !Number.isFinite(sy)) return [];
        if (!state.sectorTerrainEvents || typeof state.sectorTerrainEvents !== 'object') {
            state.sectorTerrainEvents = {};
        }
        const sk = `${sx},${sy}`;
        if (Array.isArray(state.sectorTerrainEvents[sk])) {
            return state.sectorTerrainEvents[sk];
        }

        const map = state.currentMap;
        const mh = map.length;
        const mw = map[0] ? map[0].length : 0;
        const seed = Number(state.worldSeed) || 4242;
        const px = Number(state.player?.x);
        const py = Number(state.player?.y);
        const events = [];

        // 1. Alter Funkmast auf einem Hügel ('h')
        const hillCandidates = [];
        for (let y = 4; y < mh - 4; y++) {
            const row = map[y];
            if (!row) continue;
            for (let x = 4; x < mw - 4; x++) {
                if (row[x] === 'h' && !(x === px && y === py)) {
                    hillCandidates.push({ x, y });
                }
            }
        }
        if (hillCandidates.length > 0) {
            const pick = hillCandidates[this._hash2D(seed, sx, sy, 11) % hillCandidates.length];
            events.push({
                id: `tower_${sk}`,
                type: 'radio_tower',
                x: pick.x,
                y: pick.y,
                triggered: false
            });
        }

        // 2. Verschüttetes Bergfuß-Versteck neben einem Fels/Berg ('^' oder 'Y')
        const walkableFoot = new Set(['.', ',', ';', '_', 'h']);
        const cacheCandidates = [];
        for (let y = 4; y < mh - 4; y++) {
            const row = map[y];
            if (!row) continue;
            for (let x = 4; x < mw - 4; x++) {
                if (!walkableFoot.has(row[x])) continue;
                if (x === px && y === py) continue;
                if (events.some(ev => ev.x === x && ev.y === y)) continue;
                const nearMountain =
                    map[y - 1]?.[x] === '^' || map[y - 1]?.[x] === 'Y' ||
                    map[y + 1]?.[x] === '^' || map[y + 1]?.[x] === 'Y' ||
                    map[y]?.[x - 1] === '^' || map[y]?.[x - 1] === 'Y' ||
                    map[y]?.[x + 1] === '^' || map[y]?.[x + 1] === 'Y';
                if (nearMountain) cacheCandidates.push({ x, y });
            }
        }
        if (cacheCandidates.length > 0 && (this._hash2D(seed, sx, sy, 29) % 100) < 75) {
            const pick = cacheCandidates[this._hash2D(seed, sx, sy, 37) % cacheCandidates.length];
            events.push({
                id: `cache_${sk}`,
                type: 'buried_cache',
                x: pick.x,
                y: pick.y,
                triggered: false
            });
        }

        state.sectorTerrainEvents[sk] = events;
        return events;
    },

    getSectorEvents: function(state) {
        if (!state || (state.dungeonLevel || 0) > 0 || !state.sector) return [];
        const sk = `${Number(state.sector.x)},${Number(state.sector.y)}`;
        if (state.sectorTerrainEvents && Array.isArray(state.sectorTerrainEvents[sk])) {
            return state.sectorTerrainEvents[sk];
        }
        return this.ensureSectorEvents(state);
    },

    getEventAt: function(state, x, y) {
        const list = this.getSectorEvents(state);
        for (let i = 0; i < list.length; i++) {
            const ev = list[i];
            if (ev && !ev.triggered && ev.x === x && ev.y === y) return ev;
        }
        return null;
    },

    triggerEventAt: function(game, x, y) {
        if (!game || !game.state || (game.state.dungeonLevel || 0) > 0) return false;
        const ev = this.getEventAt(game.state, x, y);
        if (!ev) return false;
        ev.triggered = true;

        if (ev.type === 'radio_tower') {
            if (typeof game.reveal === 'function') game.reveal(x, y, 14);
            if (typeof game.gainExp === 'function') game.gainExp(15);
            if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
                window.PipAudio.play('ui');
            }
            if (typeof UI !== 'undefined') {
                if (typeof UI.log === 'function') {
                    UI.log('📡 FUNKMAST AUF ANHÖHE AKTIVIERT! Sektor-Umkreis (14 Felder) gescannt (+15 XP).', 'text-cyan-300 font-bold');
                }
                if (typeof UI.showToast === 'function') {
                    UI.showToast('📡 Funkmast aktiviert: 14-Felder-Scan (+15 XP)');
                }
            }
            if (typeof game.saveGame === 'function') game.saveGame();
            return true;
        }

        if (ev.type === 'buried_cache') {
            const lvl = Math.max(1, Number(game.state.lvl) || 1);
            const capsGain = 14 + lvl * 4;
            game.state.caps = (Number(game.state.caps) || 0) + capsGain;
            const lootPool = ['stimpack', 'ammo_10mm', 'scrap_metal', 'radaway'];
            const h = this._hash2D(game.state.worldSeed || 1337, ev.x, ev.y, 91);
            const itemId = lootPool[h % lootPool.length];
            const itemQty = itemId === 'ammo_10mm' ? 8 : 1;
            let itemLabel = itemId;
            if (typeof game.safeGiveItem === 'function') {
                game.safeGiveItem(itemId, itemQty);
            } else if (typeof game.addToInventory === 'function') {
                game.addToInventory(itemId, itemQty);
            }
            if (game.items && game.items[itemId] && game.items[itemId].name) {
                itemLabel = `${itemQty}× ${game.items[itemId].name}`;
            }
            if (typeof game.gainExp === 'function') game.gainExp(10);
            if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
                window.PipAudio.play('loot');
            }
            if (typeof UI !== 'undefined') {
                if (typeof UI.log === 'function') {
                    UI.log(`⛏️ BERGFUSS-VERSTECK GEBORGEN! +${capsGain} KK, ${itemLabel} (+10 XP).`, 'text-yellow-300 font-bold');
                }
                if (typeof UI.showToast === 'function') {
                    UI.showToast(`⛏️ Bergfuß-Versteck: +${capsGain} KK & ${itemLabel}`);
                }
            }
            if (typeof game.saveGame === 'function') game.saveGame();
            return true;
        }

        return false;
    },

    getVatsHorizonSpec: function(state) {
        const elev = this.getTacticalElevation(state);
        const dType = (state && (state.dungeonLevel || 0) > 0) ? (state.dungeonType || 'dungeon') : null;
        const biome = dType || (state && state.currentBiome) || 'wasteland';

        const biomeLabels = {
            wasteland: 'ÖDLAND',
            desert: 'GLÜHENDE WÜSTE',
            forest: 'VERSTRAHLTER WALD',
            jungle: 'DSCHUNGEL-DICKICHT',
            swamp: 'TODESSUMPF',
            mountain: 'FELSGEBIRGE',
            city: 'RUINENSTADT',
            market: 'SUPERMARKT-RUINE',
            cave: 'FELSHÖHLE',
            military: 'MILITÄRBUNKER',
            raider: 'RAIDER-FESTUNG',
            tower: 'FUNKTURM-ANLAGE'
        };

        let pathD = 'M0,500 L0,335 L95,310 L185,342 L290,285 L395,328 L510,275 L620,330 L740,295 L865,335 L1000,305 L1000,500 Z';
        let accent = '#39ff14';
        if (dType === 'cave') {
            pathD = 'M0,500 L0,210 L85,260 L165,180 L270,280 L380,215 L490,275 L600,190 L720,275 L845,220 L940,265 L1000,205 L1000,500 Z';
            accent = '#22d3ee';
        } else if (elev.isHighGround || biome === 'mountain') {
            pathD = 'M0,500 L0,350 L110,220 L215,285 L350,155 L475,270 L610,145 L745,255 L865,195 L1000,290 L1000,500 Z';
            accent = elev.isHighGround ? '#fde047' : '#94a3b8';
        } else if (biome === 'desert') {
            pathD = 'M0,500 L0,355 Q150,305 310,348 T640,325 T1000,345 L1000,500 Z';
            accent = '#f59e0b';
        } else if (biome === 'city' || biome === 'market' || biome === 'military' || biome === 'tower') {
            pathD = 'M0,500 L0,300 L50,300 L50,150 L80,150 L80,220 L150,220 L150,100 L200,100 L200,180 L250,180 L250,50 L300,50 L300,190 L380,190 L380,260 L450,260 L450,80 L520,80 L520,230 L600,230 L600,120 L680,120 L680,270 L750,270 L750,160 L850,160 L850,310 L950,310 L950,200 L1000,200 L1000,500 Z';
            accent = '#39ff14';
        }

        const badge = elev.isHighGround
            ? `▲ ${elev.label} · ${biomeLabels[biome] || 'ÖDLAND'} (+${elev.vatsRangedHitBonus}% FERNKAMPF-V.A.T.S.)`
            : `${elev.label} · ${biomeLabels[biome] || 'ÖDLAND'}`;

        return {
            biome,
            elev,
            badge,
            accent,
            pathD
        };
    }
};
