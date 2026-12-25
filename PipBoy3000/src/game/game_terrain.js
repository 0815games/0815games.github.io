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

    isNightActive: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        return Boolean(s && !(s.dungeonLevel > 0) && typeof window !== 'undefined' && window.WorldWeather && typeof window.WorldWeather.isNight === 'function' && window.WorldWeather.isNight(s));
    },

    getFlashlightScanRadius: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const lvl = s ? Math.max(1, Math.min(3, Number(s.flashlightLevel || 1))) : 1;
        const wxMult = (s && typeof window !== 'undefined' && window.WorldWeather && typeof window.WorldWeather.getTacticalEffects === 'function')
            ? Number((window.WorldWeather.getTacticalEffects(s) || {}).flashlightRangeMult || 1)
            : 1;
        return Math.max(2.5, Number(((3.6 + (lvl - 1) * 1.1) * wxMult).toFixed(2)));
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

    getCombatCover: function(state, tx, ty) {
        if (!state || !Array.isArray(state.currentMap) || !state.currentMap.length) {
            return { coverPct: 0, icon: '', label: '', tile: '.' };
        }
        const px = Math.floor(Number(tx !== undefined ? tx : state.player?.x));
        const py = Math.floor(Number(ty !== undefined ? ty : state.player?.y));
        if (!Number.isFinite(px) || !Number.isFinite(py)) {
            return { coverPct: 0, icon: '', label: '', tile: '.' };
        }
        const rules = {
            '^': { coverPct: 20, icon: '🪨', label: 'FELS-DECKUNG (-20% Feindtreffer)' },
            'Y': { coverPct: 20, icon: '🪨', label: 'KLIPPEN-DECKUNG (-20% Feindtreffer)' },
            '#': { coverPct: 18, icon: '🏚️', label: 'MAUER-DECKUNG (-18% Feindtreffer)' },
            'H': { coverPct: 18, icon: '🏚️', label: 'HAUS-DECKUNG (-18% Feindtreffer)' },
            'm': { coverPct: 18, icon: '🧱', label: 'WRACK-DECKUNG (-18% Feindtreffer)' },
            'C': { coverPct: 16, icon: '⛺', label: 'LAGER-DECKUNG (-16% Feindtreffer)' },
            'w': { coverPct: 16, icon: '🛡️', label: 'BARRIKADEN-DECKUNG (-16% Feindtreffer)' },
            't': { coverPct: 12, icon: '🌲', label: 'BAUM-DECKUNG (-12% Feindtreffer)' },
            'T': { coverPct: 12, icon: '🌲', label: 'DICKICHT-DECKUNG (-12% Feindtreffer)' }
        };
        let best = { coverPct: 0, icon: '', label: '', tile: '.' };
        const offsets = [[0, 0], [0, -1], [0, 1], [-1, 0], [1, 0]];
        for (const [dx, dy] of offsets) {
            const row = state.currentMap[py + dy];
            if (!row) continue;
            const ch = row[px + dx];
            const hit = rules[ch];
            if (hit && hit.coverPct > best.coverPct) {
                best = { coverPct: hit.coverPct, icon: hit.icon, label: hit.label, tile: ch };
            }
        }
        return best;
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

        // 3. Plünderbares Schrottauto (bevorzugt nahe Straßen '=' oder Ödland)
        const carCandidates = [];
        for (let y = 4; y < mh - 4; y++) {
            const row = map[y];
            if (!row) continue;
            for (let x = 4; x < mw - 4; x++) {
                if (!['.', ',', ';', '_'].includes(row[x])) continue;
                if (x === px && y === py) continue;
                if (events.some(ev => Math.abs(ev.x - x) + Math.abs(ev.y - y) <= 2)) continue;
                const nearRoad =
                    map[y - 1]?.[x] === '=' || map[y + 1]?.[x] === '=' ||
                    map[y]?.[x - 1] === '=' || map[y]?.[x + 1] === '=';
                if (nearRoad) carCandidates.push({ x, y });
            }
        }
        const carPool = carCandidates.length > 0 ? carCandidates : cacheCandidates;
        if (carPool.length > 0 && (this._hash2D(seed, sx, sy, 53) % 100) < 85) {
            const pick = carPool[this._hash2D(seed, sx, sy, 59) % carPool.length];
            if (pick && !events.some(ev => ev.x === pick.x && ev.y === pick.y)) {
                events.push({
                    id: `car_${sk}`,
                    type: 'scrap_car',
                    x: pick.x,
                    y: pick.y,
                    triggered: false
                });
            }
        }

        // 4. Zerstörbares Gift-/Treibstoff-Fass (bevorzugt nahe Gegnern oder Ruinen)
        const barrelCandidates = [];
        for (let y = 4; y < mh - 4; y++) {
            const row = map[y];
            if (!row) continue;
            for (let x = 4; x < mw - 4; x++) {
                if (!['.', ',', ';', '_'].includes(row[x])) continue;
                if (x === px && y === py) continue;
                if (events.some(ev => Math.abs(ev.x - x) + Math.abs(ev.y - y) <= 2)) continue;
                barrelCandidates.push({ x, y });
            }
        }
        if (barrelCandidates.length > 0 && (this._hash2D(seed, sx, sy, 71) % 100) < 90) {
            const pick = barrelCandidates[this._hash2D(seed, sx, sy, 79) % barrelCandidates.length];
            events.push({
                id: `barrel_${sk}`,
                type: 'toxic_barrel',
                x: pick.x,
                y: pick.y,
                triggered: false
            });
        }

        // 5. Vorkriegs-Plasma-Relais in gefährlicheren Sektoren (sx+sy >= 6 oder Gebirge/Stadt)
        const dangerSector = (sx + sy >= 6) || state.currentBiome === 'mountain' || state.currentBiome === 'city';
        if (dangerSector && barrelCandidates.length > 1 && (this._hash2D(seed, sx, sy, 97) % 100) < 80) {
            const relayPool = barrelCandidates.filter(c => !events.some(ev => Math.abs(ev.x - c.x) + Math.abs(ev.y - c.y) <= 3));
            if (relayPool.length > 0) {
                const pick = relayPool[this._hash2D(seed, sx, sy, 103) % relayPool.length];
                events.push({
                    id: `relay_${sk}`,
                    type: 'plasma_relay',
                    x: pick.x,
                    y: pick.y,
                    triggered: false
                });
            }
        }

        // 6. Tag-/Nacht-Ökologie: Biolumineszente Sporen-Cluster (leuchten bei Nacht & im Taschenlampen-Kegel)
        const sporePool = barrelCandidates.filter(c => {
            if (events.some(ev => Math.abs(ev.x - c.x) + Math.abs(ev.y - c.y) <= 3)) return false;
            const nearBio =
                ['t', 'T', '~', ','].includes(map[c.y - 1]?.[c.x]) ||
                ['t', 'T', '~', ','].includes(map[c.y + 1]?.[c.x]) ||
                ['t', 'T', '~', ','].includes(map[c.y]?.[c.x - 1]) ||
                ['t', 'T', '~', ','].includes(map[c.y]?.[c.x + 1]);
            return nearBio;
        });
        const finalSporePool = sporePool.length > 0 ? sporePool : barrelCandidates.filter(c => !events.some(ev => Math.abs(ev.x - c.x) + Math.abs(ev.y - c.y) <= 3));
        if (finalSporePool.length > 0 && (this._hash2D(seed, sx, sy, 127) % 100) < 82) {
            const pick = finalSporePool[this._hash2D(seed, sx, sy, 131) % finalSporePool.length];
            events.push({
                id: `spores_${sk}`,
                type: 'biolum_spores',
                x: pick.x,
                y: pick.y,
                triggered: false
            });
        }

        // 7. Wildnis-Lagerfeuer-Begegnung (Späher-Lager zum Aufwärmen & Aufklären)
        const campPool = (carCandidates.length > 0 ? carCandidates : barrelCandidates).filter(c => !events.some(ev => Math.abs(ev.x - c.x) + Math.abs(ev.y - c.y) <= 3));
        if (campPool.length > 0 && (this._hash2D(seed, sx, sy, 149) % 100) < 75) {
            const pick = campPool[this._hash2D(seed, sx, sy, 151) % campPool.length];
            events.push({
                id: `wildcamp_${sk}`,
                type: 'wild_campfire',
                x: pick.x,
                y: pick.y,
                triggered: false
            });
        }

        // 8. Mehrstufige Umgebungsrätsel
        const freeSpots = () => barrelCandidates.filter(c => !events.some(ev => Math.abs(ev.x - c.x) + Math.abs(ev.y - c.y) <= 3));
        const addPair = (t1, p1, t2, p2, salt) => {
            const aPool = freeSpots();
            if (!aPool.length) return;
            const a = aPool[this._hash2D(seed, sx, sy, salt) % aPool.length];
            const bPool = aPool.filter(c => Math.abs(c.x - a.x) + Math.abs(c.y - a.y) >= 5);
            const b = (bPool.length ? bPool : aPool.filter(c => c.x !== a.x || c.y !== a.y))[this._hash2D(seed, sx, sy, salt + 7) % Math.max(1, bPool.length || aPool.length - 1)];
            if (!b || (b.x === a.x && b.y === a.y)) return;
            events.push({ id: `${p1}_${sk}`, type: t1, x: a.x, y: a.y, linkId: `${p2}_${sk}`, triggered: false });
            events.push({ id: `${p2}_${sk}`, type: t2, x: b.x, y: b.y, linkId: `${p1}_${sk}`, hidden: t2 === 'signal_cache', triggered: false });
        };

        const bBiome = state.currentBiome || 'wasteland';
        const hasWater = map.some(r => r && r.includes('~'));
        if (bBiome === 'glassed_crater' || bBiome === 'city' || (sx + sy >= 5 && (this._hash2D(seed, sx, sy, 163) % 100) < 65)) {
            addPair('power_generator', 'pgen', 'energy_cache', 'ecache', 167);
        }
        if (bBiome === 'flooded_valley' || bBiome === 'swamp' || (hasWater && (this._hash2D(seed, sx, sy, 179) % 100) < 70)) {
            addPair('sluice_valve', 'svalve', 'sluice_depot', 'sdepot', 181);
        }
        if (bBiome === 'glassed_crater' || bBiome === 'flooded_valley' || (this._hash2D(seed, sx, sy, 191) % 100) < 75) {
            addPair('signal_relay', 'srelay', 'signal_cache', 'scache', 193);
        }

        state.sectorTerrainEvents[sk] = events;
        return events;
    },

    hasConductiveWaterNear: function(state, x, y, radius = 1) {
        if (!state || !Array.isArray(state.currentMap)) return false;
        const map = state.currentMap;
        const px = Number.isFinite(Number(x)) ? Number(x) : Number(state.player?.x || 0);
        const py = Number.isFinite(Number(y)) ? Number(y) : Number(state.player?.y || 0);
        for (let dy = -radius; dy <= radius; dy++) {
            const row = map[py + dy];
            if (!row) continue;
            for (let dx = -radius; dx <= radius; dx++) {
                const ch = row[px + dx];
                if (ch === '~' || ch === 'p') return true;
            }
        }
        return false;
    },

    canRemoteInteract: function(ev, px, py, state) {
        if (!ev || ev.triggered) return false;
        const dist = Math.abs(Number(ev.x) - Number(px)) + Math.abs(Number(ev.y) - Number(py));
        if (ev.type === 'toxic_barrel') return dist <= 4;
        if (ev.type === 'biolum_spores') return dist <= (this.isNightActive(state) ? 2 : 1);
        return dist <= 1;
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
            if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.triggerTerrainEventFx === 'function') {
                window.World3D.triggerTerrainEventFx(x, y, 'radio_tower');
            }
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
            if (typeof window !== 'undefined' && window.SpecialAmmo && h % 3 === 0) {
                const nextLocked = window.SpecialAmmo.isUnlocked(game.state, 'incendiary')
                    ? window.SpecialAmmo.getNextLocked(game.state)
                    : 'incendiary';
                if (nextLocked) window.SpecialAmmo.unlockBlueprint(game.state, nextLocked, 'Bergfuß-Versteck');
            }
            if (typeof game.gainExp === 'function') game.gainExp(10);
            if (typeof game.spawnParticle === 'function') game.spawnParticle(x, y, 'rubble', 8);
            if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.triggerTerrainEventFx === 'function') {
                window.World3D.triggerTerrainEventFx(x, y, 'buried_cache');
            }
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

        if (ev.type === 'scrap_car') {
            const lvl = Math.max(1, Number(game.state.lvl) || 1);
            const capsGain = 10 + lvl * 3;
            game.state.caps = (Number(game.state.caps) || 0) + capsGain;
            const lootPool = ['scrap_metal', 'duct_tape', 'circuit', 'fuse'];
            const h = this._hash2D(game.state.worldSeed || 1337, ev.x, ev.y, 131);
            const itemId = lootPool[h % lootPool.length];
            const qty = itemId === 'scrap_metal' ? 2 : 1;
            let itemLabel = `${qty}× ${itemId}`;
            if (typeof game.safeGiveItem === 'function') {
                game.safeGiveItem(itemId, qty);
            } else if (typeof game.addToInventory === 'function') {
                game.addToInventory(itemId, qty);
            }
            if (game.items && game.items[itemId] && game.items[itemId].name) {
                itemLabel = `${qty}× ${game.items[itemId].name}`;
            }
            if (typeof game.gainExp === 'function') game.gainExp(8);
            if (typeof game.spawnParticle === 'function') game.spawnParticle(x, y, 'dust', 6);
            if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.triggerTerrainEventFx === 'function') {
                window.World3D.triggerTerrainEventFx(x, y, 'scrap_car');
            }
            if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
                window.PipAudio.play('loot');
            }
            if (typeof UI !== 'undefined') {
                if (typeof UI.log === 'function') {
                    UI.log(`🚗 SCHROTTAUTO GEPLÜNDERT! +${capsGain} KK, ${itemLabel} (+8 XP).`, 'text-amber-300 font-bold');
                }
                if (typeof UI.showToast === 'function') {
                    UI.showToast(`🚗 Schrottauto: +${capsGain} KK & ${itemLabel}`);
                }
            }
            if (typeof game.saveGame === 'function') game.saveGame();
            return true;
        }

        if (ev.type === 'toxic_barrel') {
            const lvl = Math.max(1, Number(game.state.lvl) || 1);
            const blastDmg = 14 + lvl * 4;
            let hitMonsters = 0;
            let defeatedMonsters = 0;
            const map = game.state.currentMap;
            if (Array.isArray(game.state.monsters)) {
                for (let i = game.state.monsters.length - 1; i >= 0; i--) {
                    const m = game.state.monsters[i];
                    if (!m) continue;
                    const d = Math.abs(m.x - x) + Math.abs(m.y - y);
                    if (d <= 2) {
                        hitMonsters++;
                        m.hp = Math.max(0, (Number(m.hp) || 20) - blastDmg);
                        if (m.hp <= 0) {
                            defeatedMonsters++;
                            if (map && map[m.y] && map[m.y][m.x] === 'M') map[m.y][m.x] = '.';
                            game.state.monsters.splice(i, 1);
                        } else {
                            m.alerted = true;
                        }
                    }
                }
            }
            if (typeof game.gainExp === 'function') game.gainExp(10 + defeatedMonsters * 12);
            if (typeof game.spawnParticle === 'function') game.spawnParticle(x, y, 'explosion', 10);
            if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.triggerTerrainEventFx === 'function') {
                window.World3D.triggerTerrainEventFx(x, y, 'toxic_barrel');
            }
            if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
                window.PipAudio.play('explosion');
            }
            if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
            if (typeof UI !== 'undefined') {
                const hitTxt = hitMonsters > 0
                    ? ` (${hitMonsters} Gegner getroffen, ${defeatedMonsters} ausgeschaltet!)`
                    : ' (Schockwelle erschüttert den Sektor)';
                if (typeof UI.log === 'function') {
                    UI.log(`🛢️ GIFT-FASS DETONIERT! -${blastDmg} Explosionsschaden${hitTxt}.`, 'text-lime-300 font-bold');
                }
                if (typeof UI.showToast === 'function') {
                    UI.showToast(`🛢️ Fass detoniert!${hitMonsters > 0 ? ` (${hitMonsters}× -${blastDmg} DMG)` : ''}`);
                }
            }
            if (typeof game.saveGame === 'function') game.saveGame();
            return true;
        }

        if (ev.type === 'plasma_relay') {
            const lvl = Math.max(1, Number(game.state.lvl) || 1);
            const wxFx = (window.WorldWeather && typeof window.WorldWeather.getTacticalEffects === 'function')
                ? window.WorldWeather.getTacticalEffects(game.state)
                : null;
            const stormBoost = Boolean(wxFx && Number(wxFx.lightningEmpMult) > 1);
            const cellQty = stormBoost ? 4 : 2;
            if (typeof game.safeGiveItem === 'function') {
                game.safeGiveItem('ammo_cell', cellQty);
                game.safeGiveItem('circuit', 1);
            } else if (typeof game.addToInventory === 'function') {
                game.addToInventory('ammo_cell', cellQty);
                game.addToInventory('circuit', 1);
            }
            game.state._plasmaOverchargeTurns = Math.max(Number(game.state._plasmaOverchargeTurns) || 0, stormBoost ? 14 : 10);
            let shocked = 0;
            const map = game.state.currentMap;
            if (Array.isArray(game.state.monsters)) {
                const arcDmg = (stormBoost ? 24 : 16) + lvl * 3;
                for (let i = game.state.monsters.length - 1; i >= 0; i--) {
                    const m = game.state.monsters[i];
                    if (!m) continue;
                    if (Math.abs(m.x - x) + Math.abs(m.y - y) <= 4) {
                        shocked++;
                        m.hp = Math.max(0, (Number(m.hp) || 20) - arcDmg);
                        if (m.hp <= 0) {
                            if (map && map[m.y] && map[m.y][m.x] === 'M') map[m.y][m.x] = '.';
                            game.state.monsters.splice(i, 1);
                        } else {
                            m.alerted = true;
                        }
                    }
                }
            }
            if (typeof game.gainExp === 'function') game.gainExp(25 + shocked * 8);
            if (typeof window !== 'undefined' && window.SpecialAmmo && !window.SpecialAmmo.isUnlocked(game.state, 'emp')) {
                window.SpecialAmmo.unlockBlueprint(game.state, 'emp', 'Plasma-Relais');
            }
            if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.triggerTerrainEventFx === 'function') {
                window.World3D.triggerTerrainEventFx(x, y, 'plasma_relay');
            }
            if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
                window.PipAudio.play('emp');
            }
            if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
            if (typeof UI !== 'undefined') {
                const shockTxt = shocked > 0 ? ` · ${shocked} Gegner im Lichtbogen getroffen!` : '';
                const wxTxt = stormBoost ? ' (Sturm-Leitung: +4 Energiezellen!)' : '';
                if (typeof UI.log === 'function') {
                    UI.log(`⚡ PLASMA-RELAIS ANGEZAPFT! +${cellQty}× Energiezelle, +1× Schaltkreis & +20% Energie-Überladung (${game.state._plasmaOverchargeTurns} Züge)${wxTxt}${shockTxt}`, 'text-cyan-300 font-bold');
                }
                if (typeof UI.showToast === 'function') {
                    UI.showToast(`⚡ Plasma-Relais: +${cellQty} Zellen & Überladung`);
                }
            }
            if (typeof game.saveGame === 'function') game.saveGame();
            return true;
        }

        if (ev.type === 'biolum_spores') {
            const isNight = this.isNightActive(game.state);
            const flashLvl = Math.max(1, Number(game.state.flashlightLevel || 1));
            const give = (typeof game.safeGiveItem === 'function')
                ? game.safeGiveItem.bind(game)
                : ((id, n) => (typeof game.addToInventory === 'function' ? game.addToInventory(id, n) : false));
            const itemId = (isNight || flashLvl >= 2) ? 'radaway' : 'stimpack';
            give(itemId, 1);
            if (isNight) {
                give('nuclear_mat', 1);
                game.state.caps = (Number(game.state.caps) || 0) + 14;
            }
            if (typeof game.gainExp === 'function') game.gainExp(isNight ? 18 : 10);
            if (typeof game.spawnParticle === 'function') game.spawnParticle(x, y, 'spark', 8);
            if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.triggerTerrainEventFx === 'function') {
                window.World3D.triggerTerrainEventFx(x, y, 'biolum_spores');
            }
            if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
                window.PipAudio.play('loot');
            }
            if (typeof UI !== 'undefined') {
                const label = (game.items && game.items[itemId] && game.items[itemId].name) || itemId;
                const nightTxt = isNight ? ' + 1× Nukleares Material & +14 KK (Nacht-Leuchtbonus!)' : '';
                if (typeof UI.log === 'function') {
                    UI.log(`🍄 BIOLUMINESZENTE SPOREN GEERNTET! +1× ${label}${nightTxt} (+${isNight ? 18 : 10} XP).`, 'text-cyan-300 font-bold');
                }
                if (typeof UI.showToast === 'function') {
                    UI.showToast(`🍄 Sporen geerntet: +1× ${label}${isNight ? ' (Nachtbonus!)' : ''}`);
                }
            }
            if (typeof game.saveGame === 'function') game.saveGame();
            return true;
        }

        if (ev.type === 'wild_campfire') {
            const maxHp = typeof game.getMaxHp === 'function' ? game.getMaxHp() : (Number(game.state.maxHp) || 100);
            const curHp = Number(game.state.hp) || 0;
            const healAmt = Math.max(0, Math.min(18, maxHp - curHp));
            game.state.hp = Math.min(maxHp, curHp + 18);
            if (typeof game.addRadiation === 'function' && (game.state.rads || 0) > 0) {
                game.addRadiation(-15);
            } else {
                game.state.rads = Math.max(0, (Number(game.state.rads) || 0) - 15);
            }
            const give = (typeof game.safeGiveItem === 'function')
                ? game.safeGiveItem.bind(game)
                : ((id, n) => (typeof game.addToInventory === 'function' ? game.addToInventory(id, n) : false));
            const giftId = (game.items && game.items.rad_antidote_broth) ? 'rad_antidote_broth' : 'cooked_gecko';
            give(giftId, 1);
            if (typeof game.reveal === 'function') game.reveal(x, y, 9);
            if (typeof game.gainExp === 'function') game.gainExp(12);
            if (typeof game.spawnParticle === 'function') game.spawnParticle(x, y, 'spark', 6);
            if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.triggerTerrainEventFx === 'function') {
                window.World3D.triggerTerrainEventFx(x, y, 'wild_campfire');
            }
            if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
                window.PipAudio.play('ui');
            }
            if (typeof UI !== 'undefined') {
                const giftName = (game.items && game.items[giftId] && game.items[giftId].name) || giftId;
                if (typeof UI.log === 'function') {
                    UI.log(`🔥 WILDNIS-LAGERFEUER: Ein Ödland-Späher teilt Vorräte & Karteninfos (+${healAmt} TP, -15 RAD, +1× ${giftName}, +12 XP).`, 'text-amber-300 font-bold');
                }
                if (typeof UI.showToast === 'function') {
                    UI.showToast(`🔥 Späher-Lagerfeuer: +${healAmt} TP & 1× ${giftName}`);
                }
            }
            if (typeof game.saveGame === 'function') game.saveGame();
            return true;
        }

        if (ev.type === 'power_generator' || ev.type === 'sluice_valve' || ev.type === 'signal_relay') {
            const sk = `${Number(game.state.sector?.x || 0)},${Number(game.state.sector?.y || 0)}`;
            if (!game.state.sectorPuzzleFlags || typeof game.state.sectorPuzzleFlags !== 'object') game.state.sectorPuzzleFlags = {};
            const pf = game.state.sectorPuzzleFlags[sk] || (game.state.sectorPuzzleFlags[sk] = {});
            const target = this.getSectorEvents(game.state).find(e => e && e.id === ev.linkId);
            const coords = target ? `[${target.x},${target.y}]` : 'in der Nähe';
            if (ev.type === 'power_generator') {
                pf.powerOn = true;
                if (typeof game.gainExp === 'function') game.gainExp(12);
                if (typeof game.spawnParticle === 'function') game.spawnParticle(x, y, 'spark', 8);
                if (typeof UI !== 'undefined' && UI.log) UI.log(`⚡ NOTSTROM-GENERATOR AKTIVIERT! Energie-Tresor ${coords} entriegelt (+12 XP).`, 'text-yellow-300 font-bold');
                if (typeof UI !== 'undefined' && UI.showToast) UI.showToast(`⚡ Energie-Tresor ${coords} entriegelt!`);
            } else if (ev.type === 'sluice_valve') {
                pf.sluiceDrained = true;
                if (typeof game.addRadiation === 'function' && (game.state.rads || 0) > 0) game.addRadiation(-12);
                const map = game.state.currentMap;
                if (target && Array.isArray(map)) {
                    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
                        if (map[target.y + dy]?.[target.x + dx] === '~') map[target.y + dy][target.x + dx] = '+';
                    }
                    if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
                }
                if (typeof game.gainExp === 'function') game.gainExp(12);
                if (typeof UI !== 'undefined' && UI.log) UI.log(`🔧 SCHLEUSEN-VENTIL UMGELENKT! Wasser abgeleitet, Depot ${coords} frei (-12 RAD, +12 XP).`, 'text-cyan-300 font-bold');
                if (typeof UI !== 'undefined' && UI.showToast) UI.showToast(`🔧 Schleusen-Depot ${coords} trockengelegt!`);
            } else {
                pf.signalLocked = true;
                if (target) {
                    target.hidden = false;
                    if (typeof game.reveal === 'function') game.reveal(target.x, target.y, 4);
                }
                if (typeof game.gainExp === 'function') game.gainExp(12);
                if (typeof UI !== 'undefined' && UI.log) UI.log(`📡 FUNK-PEILUNG ERFOLGREICH! Signal-Versteck bei ${coords} angepeilt (+12 XP).`, 'text-cyan-300 font-bold');
                if (typeof UI !== 'undefined' && UI.showToast) UI.showToast(`📡 Funk-Versteck bei ${coords} geortet!`);
            }
            if (window.World3D?.triggerTerrainEventFx) window.World3D.triggerTerrainEventFx(x, y, ev.type);
            if (window.PipAudio?.play) window.PipAudio.play('ui');
            if (typeof game.saveGame === 'function') game.saveGame();
            return true;
        }

        if (ev.type === 'energy_cache' || ev.type === 'sluice_depot' || ev.type === 'signal_cache') {
            const sk = `${Number(game.state.sector?.x || 0)},${Number(game.state.sector?.y || 0)}`;
            const pf = (game.state.sectorPuzzleFlags && game.state.sectorPuzzleFlags[sk]) || {};
            const list = this.getSectorEvents(game.state);
            const src = list.find(e => e && e.id === ev.linkId);
            const uvOk = ev.type === 'signal_cache' && (ev.revealedByUv || (window.FlashlightSystem?.isUvActive?.(game.state) && Math.hypot((game.state.player?.x || x) - x, (game.state.player?.y || y) - y) <= window.FlashlightSystem.getUvRadius(game.state)));
            const unlocked = ev.type === 'energy_cache' ? Boolean(pf.powerOn || src?.triggered)
                : (ev.type === 'sluice_depot' ? Boolean(pf.sluiceDrained || src?.triggered)
                : Boolean(pf.signalLocked || src?.triggered || uvOk));
            if (!unlocked) {
                ev.triggered = false;
                const sc = src ? `[${src.x},${src.y}]` : 'im Sektor';
                const msg = ev.type === 'energy_cache'
                    ? `⚡ ENERGIE-TRESOR GESPERRT! Aktiviere erst den Notstrom-Generator ${sc}.`
                    : (ev.type === 'sluice_depot'
                        ? `🌊 SCHLEUSEN-DEPOT ÜBERFLUTET! Drehe erst das Ventil ${sc}.`
                        : `📡 VERGRABENES SIGNAL-VERSTECK! Peile über Relais ${sc} oder UV-Scanner (Lampe St. 3).`);
                if (ev.type === 'sluice_depot' && typeof game.addRadiation === 'function') game.addRadiation(4);
                if (typeof UI !== 'undefined' && UI.log) UI.log(msg, 'text-amber-300 font-bold');
                if (typeof UI !== 'undefined' && UI.showToast) UI.showToast(msg);
                return false;
            }
            const lvl = Math.max(1, Number(game.state.lvl) || 1);
            const give = typeof game.safeGiveItem === 'function' ? game.safeGiveItem.bind(game) : ((id, n) => game.addToInventory?.(id, n));
            const capsGain = 20 + lvl * 4;
            game.state.caps = (Number(game.state.caps) || 0) + capsGain;
            let lootMsg = '';
            if (ev.type === 'energy_cache') {
                give('ammo_cell', 6); give('circuit', 1);
                const rare = game.state.currentBiome === 'glassed_crater' && lvl >= 5 ? 'fusion_core' : 'nuclear_mat';
                give(rare, 1);
                if (window.SpecialAmmo) {
                    const lk = window.SpecialAmmo.getNextLocked(game.state);
                    if (lk) window.SpecialAmmo.unlockBlueprint(game.state, lk, 'Energie-Tresor');
                }
                lootMsg = `⚡ ENERGIE-TRESOR GEKNACKT! +${capsGain} KK, 6× Energiezellen, Schaltkreis & ${game.items?.[rare]?.name || rare}`;
            } else if (ev.type === 'sluice_depot') {
                give('radaway', 1); give('junk_metal', 2); give('copper', 1);
                lootMsg = `🔧 SCHLEUSEN-DEPOT GEBORGEN! +${capsGain} KK, RadAway, 2× Schrottmetall & Kupfer`;
            } else {
                give('stimpack', 1); give('screws', 2); give('aluminum', 1);
                lootMsg = `📡 FUNK-VERSTECK GEÖFFNET! +${capsGain} KK, Stimpack, 2× Schrauben & Aluminium`;
            }
            if (typeof game.gainExp === 'function') game.gainExp(26);
            if (window.World3D?.triggerTerrainEventFx) window.World3D.triggerTerrainEventFx(x, y, ev.type);
            if (window.PipAudio?.play) window.PipAudio.play('loot');
            if (typeof UI !== 'undefined' && UI.log) UI.log(`${lootMsg} (+26 XP).`, 'text-[#39ff14] font-bold');
            if (typeof UI !== 'undefined' && UI.showToast) UI.showToast(lootMsg);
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
            glassed_crater: 'VERGLASTER KRATER',
            flooded_valley: 'FLUT-TAL',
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
        } else if (biome === 'desert' || biome === 'glassed_crater') {
            pathD = 'M0,500 L0,355 Q150,305 310,348 T640,325 T1000,345 L1000,500 Z';
            accent = '#f59e0b';
        } else if (biome === 'flooded_valley') {
            pathD = 'M0,500 L0,320 L80,320 L80,210 L150,210 L150,340 L310,340 L310,240 L370,240 L370,350 L620,350 L620,200 L690,200 L690,330 L1000,330 L1000,500 Z';
            accent = '#38bdf8';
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
    },

    // --- Gemeinsames kontinuierliches Eckpunkt-Höhenfeld (2D & 3D) ---
    _HEIGHT_BASE_MAP: {
        Y: 1.56,
        '^': 1.04,
        h: 0.56,
        '~': -0.34,
        b: -0.22,
        p: -0.22,
        '+': -0.02
    },
    _FLAT_HEIGHT_TILES: new Set(['C', 'V', 'R', 'A', 'L', '#', 'H', 'G', 'S', 'D', 'F', 'T', 'E', 'v', 'B', 'X', '!', 'Z', '+', '=', 'O', 'U', 'u', 'K', 'J', 'I']),
    _heightGridCache: { sig: '', mw: 0, mh: 0, gw: 0, gh: 0, grid: null },

    _hashTerrainLayout: function(map, mw, mh, isDungeon) {
        let h = isDungeon ? 2166136269 : 2166136261;
        for (let y = 0; y < mh; y++) {
            const row = map[y];
            if (!row) continue;
            for (let x = 0; x < mw; x++) {
                let c = typeof row === 'string' ? row.charCodeAt(x) : String(row[x] || '.').charCodeAt(0);
                // Dynamische Akteurs-Marker wie M/W/N sollen das statische Höhenfeld nicht verzerren
                if (c === 77 || c === 87 || c === 78) c = 46;
                h ^= c;
                h = Math.imul(h, 16777619);
            }
        }
        return `${mw}x${mh}:${isDungeon ? 1 : 0}:${(h >>> 0).toString(36)}`;
    },

    _rawTileElevation: function(ch, isDungeon) {
        if (isDungeon) return 0;
        if (ch && Object.prototype.hasOwnProperty.call(this._HEIGHT_BASE_MAP, ch)) {
            return this._HEIGHT_BASE_MAP[ch];
        }
        return 0;
    },

    buildHeightGrid: function(state) {
        if (!state || !Array.isArray(state.currentMap) || !state.currentMap.length) return null;
        const map = state.currentMap;
        const mh = map.length;
        const mw = (map[0] && map[0].length) || 50;
        const isDungeon = Boolean((state.dungeonLevel || 0) > 0 || state.inCityHub);
        const sig = this._hashTerrainLayout(map, mw, mh, isDungeon);
        const cache = this._heightGridCache;
        if (cache.sig === sig && cache.grid) return cache;

        const gw = mw + 1;
        const gh = mh + 1;
        const grid = new Float32Array(gw * gh);

        if (!isDungeon) {
            const tileBase = new Float32Array(mw * mh);
            const tileFlat = new Uint8Array(mw * mh);
            const flatSet = this._FLAT_HEIGHT_TILES;
            for (let y = 0; y < mh; y++) {
                const row = map[y];
                for (let x = 0; x < mw; x++) {
                    const ch = (row && row[x]) || '.';
                    const idx = y * mw + x;
                    let base = this._rawTileElevation(ch, false);
                    // Straßen auf Hügeln übernehmen die benachbarte Hügelhöhe sanft
                    if (ch === '=') {
                        let hillNeighbors = 0;
                        let nCnt = 0;
                        for (let dy = -1; dy <= 1; dy++) {
                            const nr = map[y + dy];
                            if (!nr) continue;
                            for (let dx = -1; dx <= 1; dx++) {
                                if (dx === 0 && dy === 0) continue;
                                const nc = nr[x + dx];
                                if (nc === 'h') hillNeighbors++;
                                nCnt++;
                            }
                        }
                        if (hillNeighbors >= 3 && nCnt > 0) base = 0.52;
                    }
                    tileBase[idx] = base;
                    if (flatSet.has(ch) && ch !== '=') tileFlat[idx] = 1;
                }
            }

            // Eckpunkt-Höhe = geglättetes Mittel der bis zu 4 angrenzenden Kacheln;
            // Gebäude-/POI-/Brücken-Anker pinnen ihre Ecken auf sauberes Niveau (kein Schweben),
            // während Wasser-Senken stärker gewichtet werden, damit schmale Flussläufe sichtbar vertieft bleiben.
            for (let vy = 0; vy < gh; vy++) {
                for (let vx = 0; vx < gw; vx++) {
                    let sum = 0;
                    let wSum = 0;
                    let hasFlat = false;
                    let flatSum = 0;
                    let flatCnt = 0;
                    for (let dy = -1; dy <= 0; dy++) {
                        const ty = vy + dy;
                        if (ty < 0 || ty >= mh) continue;
                        for (let dx = -1; dx <= 0; dx++) {
                            const tx = vx + dx;
                            if (tx < 0 || tx >= mw) continue;
                            const idx = ty * mw + tx;
                            const h = tileBase[idx];
                            const wt = h < -0.15 ? 2.2 : 1;
                            sum += h * wt;
                            wSum += wt;
                            if (tileFlat[idx]) {
                                hasFlat = true;
                                flatSum += h;
                                flatCnt++;
                            }
                        }
                    }
                    grid[vy * gw + vx] = hasFlat
                        ? (flatSum / Math.max(1, flatCnt))
                        : (wSum > 0 ? sum / wSum : 0);
                }
            }
        }

        cache.sig = sig;
        cache.mw = mw;
        cache.mh = mh;
        cache.gw = gw;
        cache.gh = gh;
        cache.grid = grid;
        return cache;
    },

    sampleHeight: function(state, fx, fy) {
        const cache = this.buildHeightGrid(state);
        if (!cache || !cache.grid) return 0;
        const { mw, mh, gw, grid } = cache;
        const cx = Math.max(0, Math.min(mw - 0.0001, Number(fx) || 0));
        const cy = Math.max(0, Math.min(mh - 0.0001, Number(fy) || 0));
        const x0 = Math.floor(cx);
        const y0 = Math.floor(cy);
        const u = cx - x0;
        const v = cy - y0;
        const h00 = grid[y0 * gw + x0] || 0;
        const h10 = grid[y0 * gw + (x0 + 1)] || 0;
        const h01 = grid[(y0 + 1) * gw + x0] || 0;
        const h11 = grid[(y0 + 1) * gw + (x0 + 1)] || 0;
        return (h00 * (1 - u) + h10 * u) * (1 - v) + (h01 * (1 - u) + h11 * u) * v;
    },

    getTileHeightSummary: function(state, tx, ty) {
        const cache = this.buildHeightGrid(state);
        if (!cache || !cache.grid) return { h00: 0, h10: 0, h01: 0, h11: 0, center: 0, min: 0, max: 0, slope: 0 };
        const { mw, mh, gw, grid } = cache;
        const x = Math.max(0, Math.min(mw - 1, Math.floor(tx)));
        const y = Math.max(0, Math.min(mh - 1, Math.floor(ty)));
        const h00 = grid[y * gw + x] || 0;
        const h10 = grid[y * gw + (x + 1)] || 0;
        const h01 = grid[(y + 1) * gw + x] || 0;
        const h11 = grid[(y + 1) * gw + (x + 1)] || 0;
        const min = Math.min(h00, h10, h01, h11);
        const max = Math.max(h00, h10, h01, h11);
        return {
            h00, h10, h01, h11,
            center: (h00 + h10 + h01 + h11) * 0.25,
            min,
            max,
            slope: max - min
        };
    }
};

// Dungeon-Schalter, Abkürzungs-Bunkertore, Geschütztürme & Boden-Kabel (Monat 2)
window.DungeonMechanisms = {
    _levelKey: function(state) {
        if (!state || !(state.dungeonLevel > 0)) return null;
        return `${state.dungeonType || 'cave'}_${state.dungeonTier || 1}_${state.dungeonLevel || 1}`;
    },

    _buildCablePath: function(ax, ay, bx, by) {
        const pts = [];
        let cx = Number(ax), cy = Number(ay);
        const tx = Number(bx), ty = Number(by);
        pts.push({ x: cx, y: cy });
        let guard = 0;
        while ((cx !== tx || cy !== ty) && guard++ < 80) {
            if (cx !== tx) cx += (tx > cx ? 1 : -1);
            else if (cy !== ty) cy += (ty > cy ? 1 : -1);
            pts.push({ x: cx, y: cy });
        }
        return pts;
    },

    ensureLevelMechanisms: function(state) {
        if (!state || !(state.dungeonLevel > 0) || !Array.isArray(state.currentMap)) return null;
        const map = state.currentMap;
        const mh = map.length;
        const mw = map[0] ? map[0].length : 0;
        if (mw < 10 || mh < 10) return null;

        if (!state.dungeonMechanisms || typeof state.dungeonMechanisms !== 'object') {
            state.dungeonMechanisms = {};
        }
        const key = this._levelKey(state);
        if (state.dungeonMechanisms[key]) return state.dungeonMechanisms[key];

        const seed = Number(state.worldSeed) || 4242;
        const px = Number(state.player?.x) || Math.floor(mw / 2);
        const py = Number(state.player?.y) || (mh - 2);
        const isWall = (ch) => ch === '#' || ch === '^';

        // 1. Abkürzungs-Tor zwischen zwei begehbaren Bereichen suchen (ersetzt Wand '#'/'^' durch gesichertes Tor '%' bzw. offen '.')
        let gate = null;
        const gateCandidates = [];
        for (let y = 4; y < mh - 5; y++) {
            for (let x = 4; x < mw - 4; x++) {
                if (!isWall(map[y][x])) continue;
                const openNS = map[y - 1]?.[x] === '.' && map[y + 1]?.[x] === '.' && isWall(map[y][x - 1]) && isWall(map[y][x + 1]);
                const openEW = map[y][x - 1] === '.' && map[y][x + 1] === '.' && isWall(map[y - 1]?.[x]) && isWall(map[y + 1]?.[x]);
                if (!openNS && !openEW) continue;
                const dStart = Math.abs(x - px) + Math.abs(y - py);
                if (dStart < 6 || dStart > 36) continue;
                gateCandidates.push({ x, y, axis: openNS ? 'ns' : 'ew' });
            }
        }
        if (gateCandidates.length > 0) {
            const pick = gateCandidates[(window.TerrainSystem._hash2D(seed, state.dungeonLevel, 17, 1) % gateCandidates.length)];
            gate = { id: `gate_${key}`, x: pick.x, y: pick.y, axis: pick.axis, opened: false };
        }

        // 2. Schalter-Konsole auf freiem Boden '.' nahe Start/Mitte platzieren
        const switchCandidates = [];
        for (let y = 5; y < mh - 4; y++) {
            for (let x = 4; x < mw - 4; x++) {
                if (map[y][x] !== '.') continue;
                const dStart = Math.abs(x - px) + Math.abs(y - py);
                if (dStart < 3 || dStart > 18) continue;
                if (gate && Math.abs(x - gate.x) + Math.abs(y - gate.y) > 18) continue;
                if (gate && x === gate.x && y === gate.y) continue;
                switchCandidates.push({ x, y });
            }
        }
        const swPick = switchCandidates.length > 0
            ? switchCandidates[window.TerrainSystem._hash2D(seed, state.dungeonLevel, 29, 2) % switchCandidates.length]
            : null;

        // 3. Automatischer Geschützturm auf begehbarem Feld weiter vorne im Gang
        const turretCandidates = [];
        for (let y = 5; y < mh - 8; y++) {
            for (let x = 4; x < mw - 4; x++) {
                if (map[y][x] !== '.') continue;
                const dStart = Math.abs(x - px) + Math.abs(y - py);
                if (dStart < 7) continue;
                if (swPick && Math.abs(x - swPick.x) + Math.abs(y - swPick.y) < 3) continue;
                if (gate && Math.abs(x - gate.x) + Math.abs(y - gate.y) < 2) continue;
                turretCandidates.push({ x, y });
            }
        }
        const turPick = turretCandidates.length > 0
            ? turretCandidates[window.TerrainSystem._hash2D(seed, state.dungeonLevel, 43, 3) % turretCandidates.length]
            : null;

        const switches = [];
        const turrets = [];
        const cables = [];

        if (swPick) {
            const swId = `sw_${key}`;
            switches.push({
                id: swId,
                x: swPick.x,
                y: swPick.y,
                activated: false,
                label: 'Sicherheits-Konsole'
            });
            if (gate) {
                cables.push({ fromId: swId, toId: gate.id, kind: 'gate', points: this._buildCablePath(swPick.x, swPick.y, gate.x, gate.y) });
            }
            if (turPick) {
                const tId = `tur_${key}`;
                turrets.push({
                    id: tId,
                    x: turPick.x,
                    y: turPick.y,
                    friendly: false,
                    disabled: false,
                    lastFiredTurn: -99
                });
                cables.push({ fromId: swId, toId: tId, kind: 'turret', points: this._buildCablePath(swPick.x, swPick.y, turPick.x, turPick.y) });
            }
        } else if (turPick) {
            turrets.push({ id: `tur_${key}`, x: turPick.x, y: turPick.y, friendly: false, disabled: false, lastFiredTurn: -99 });
        }

        const anomalyDefs = [
            {
                id: 'cryo_leak',
                icon: '❄️',
                title: 'KÜHLMITTEL-LECK',
                desc: '+15% V.A.T.S.-Krit durch spröde Kryo-Luft',
                colorHex: '#38bdf8',
                color3d: 0x38bdf8
            },
            {
                id: 'rad_surge',
                icon: '☢️',
                title: 'REAKTOR-LECK',
                desc: 'Strahlungs-Puls (+1 RAD / 8 Züge, Feinde +10% DMG) — über Konsole stabilisierbar',
                colorHex: '#84cc16',
                color3d: 0x84cc16
            },
            {
                id: 'overcharge_grid',
                icon: '⚡',
                title: 'ÜBERLADUNGS-GITTER',
                desc: '+25% Energie-/EMP-Schaden in dieser Ebene',
                colorHex: '#facc15',
                color3d: 0xfacc15
            }
        ];

        let anomaly = null;
        if ((state.dungeonLevel || 1) >= 2) {
            const pickAnom = anomalyDefs[window.TerrainSystem._hash2D(seed, state.dungeonLevel, 67, 5) % anomalyDefs.length];
            const nodeSpots = [];
            for (let y = 5; y < mh - 5; y++) {
                for (let x = 4; x < mw - 4; x++) {
                    if (map[y][x] !== '.') continue;
                    if (swPick && x === swPick.x && y === swPick.y) continue;
                    if (turPick && x === turPick.x && y === turPick.y) continue;
                    nodeSpots.push({ x, y });
                }
            }
            const nodes = [];
            if (nodeSpots.length > 0) {
                for (let n = 0; n < Math.min(3, nodeSpots.length); n++) {
                    const idx = window.TerrainSystem._hash2D(seed, state.dungeonLevel, 83 + n * 17, 6) % nodeSpots.length;
                    const spot = nodeSpots[idx];
                    if (spot && !nodes.some(existing => existing.x === spot.x && existing.y === spot.y)) {
                        nodes.push(spot);
                    }
                }
            }
            anomaly = {
                ...pickAnom,
                stabilized: false,
                nodes
            };
        }

        const data = {
            switches,
            gates: gate ? [gate] : [],
            turrets,
            cables,
            anomaly
        };
        state.dungeonMechanisms[key] = data;
        return data;
    },

    getAnomaly: function(state) {
        const d = this.getLevelData(state);
        return (d && d.anomaly) ? d.anomaly : null;
    },

    getLevelData: function(state) {
        if (!state || !(state.dungeonLevel > 0)) return null;
        const key = this._levelKey(state);
        if (state.dungeonMechanisms && state.dungeonMechanisms[key]) return state.dungeonMechanisms[key];
        return this.ensureLevelMechanisms(state);
    },

    getSwitchAt: function(state, x, y) {
        const d = this.getLevelData(state);
        if (!d || !Array.isArray(d.switches)) return null;
        return d.switches.find(s => s && s.x === x && s.y === y) || null;
    },

    getGateAt: function(state, x, y) {
        const d = this.getLevelData(state);
        if (!d || !Array.isArray(d.gates)) return null;
        return d.gates.find(g => g && g.x === x && g.y === y) || null;
    },

    getTurretAt: function(state, x, y) {
        const d = this.getLevelData(state);
        if (!d || !Array.isArray(d.turrets)) return null;
        return d.turrets.find(t => t && t.x === x && t.y === y) || null;
    },

    activateSwitch: function(game, x, y) {
        if (!game || !game.state || !(game.state.dungeonLevel > 0)) return false;
        const d = this.getLevelData(game.state);
        if (!d) return false;
        const sw = d.switches.find(s => s && !s.activated && ((s.x === x && s.y === y) || s.id === x));
        if (!sw) return false;
        sw.activated = true;

        let openedGates = 0;
        const map = game.state.currentMap;
        for (const g of d.gates) {
            if (!g || g.opened) continue;
            g.opened = true;
            openedGates++;
            if (map && map[g.y]) map[g.y][g.x] = '.';
        }

        let hackedTurrets = 0;
        let turretKills = 0;
        for (const t of d.turrets) {
            if (!t) continue;
            if (!t.friendly) {
                t.friendly = true;
                hackedTurrets++;
            }
            if (Array.isArray(game.state.monsters)) {
                const dmg = 12 + (game.state.dungeonLevel || 1) * 5;
                for (let i = game.state.monsters.length - 1; i >= 0; i--) {
                    const m = game.state.monsters[i];
                    if (!m) continue;
                    if (Math.abs(m.x - t.x) + Math.abs(m.y - t.y) <= 5) {
                        m.hp = Math.max(0, (Number(m.hp) || 20) - dmg);
                        if (m.hp <= 0) {
                            turretKills++;
                            if (map && map[m.y] && map[m.y][m.x] === 'M') map[m.y][m.x] = '.';
                            game.state.monsters.splice(i, 1);
                        }
                    }
                }
            }
        }

        let stabilizedAnomaly = false;
        if (d.anomaly && !d.anomaly.stabilized && d.anomaly.id === 'rad_surge') {
            d.anomaly.stabilized = true;
            stabilizedAnomaly = true;
        }

        if (typeof game.gainExp === 'function') game.gainExp(15 + turretKills * 10 + (stabilizedAnomaly ? 25 : 0));
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.triggerTerrainEventFx === 'function') {
            window.World3D.triggerTerrainEventFx(sw.x, sw.y, 'dungeon_switch');
        }
        if (typeof window !== 'undefined' && window.PipAudio && typeof window.PipAudio.play === 'function') {
            window.PipAudio.play('ui');
        }
        if (typeof game.renderStaticMap === 'function') game.renderStaticMap();
        if (typeof UI !== 'undefined') {
            const notes = [];
            if (openedGates > 0) notes.push('Abkürzungs-Schott entriegelt');
            if (hackedTurrets > 0) notes.push('Geschützturm gehackt (verbündet)');
            if (turretKills > 0) notes.push(`${turretKills} Gegner ausgeschaltet`);
            if (stabilizedAnomaly) notes.push('Reaktor-Leck stabilisiert (+25 XP)');
            const summary = notes.length ? notes.join(' · ') : 'Systeme umgeschaltet';
            if (typeof UI.log === 'function') UI.log(`💻 KONSOLE GEHACKT! ${summary} (+15 XP).`, 'text-cyan-300 font-bold');
            if (typeof UI.showToast === 'function') UI.showToast(`💻 ${summary}`);
        }
        if (typeof game.saveGame === 'function') game.saveGame();
        return true;
    },

    stepAnomaly: function(game) {
        if (!game || !game.state || !(game.state.dungeonLevel > 0)) return;
        const anomaly = this.getAnomaly(game.state);
        if (!anomaly || anomaly.stabilized) return;
        if (anomaly.id === 'rad_surge') {
            const tick = Number(game.state._livingTick || 0);
            if (tick > 0 && tick % 8 === 0) {
                const radRes = (window.Game && typeof window.Game.getArmorRadResist === 'function')
                    ? window.Game.getArmorRadResist(game.state)
                    : 0;
                if (radRes < 40 && typeof game.addRadiation === 'function') {
                    game.addRadiation(1);
                    if (typeof UI !== 'undefined' && UI.log) {
                        UI.log('☢️ Reaktor-Leck: +1 RAD (Sicherheits-Konsole aktivieren zum Stabilisieren)', 'text-lime-400 text-xs');
                    }
                }
            }
        }
    },

    stepTurrets: function(game) {
        if (!game || !game.state || !(game.state.dungeonLevel > 0)) return;
        this.stepAnomaly(game);
        const d = this.getLevelData(game.state);
        if (!d || !Array.isArray(d.turrets) || !d.turrets.length) return;
        const px = Number(game.state.player?.x);
        const py = Number(game.state.player?.y);
        const turnTick = Number(game.state._livingTick || 0);
        const map = game.state.currentMap;

        for (const t of d.turrets) {
            if (!t || t.disabled) continue;
            if (t.friendly) {
                if (Array.isArray(game.state.monsters)) {
                    for (let i = game.state.monsters.length - 1; i >= 0; i--) {
                        const m = game.state.monsters[i];
                        if (!m) continue;
                        if (Math.abs(m.x - t.x) + Math.abs(m.y - t.y) <= 4) {
                            const dmg = 8 + (game.state.dungeonLevel || 1) * 3;
                            m.hp = Math.max(0, (Number(m.hp) || 20) - dmg);
                            if (m.hp <= 0) {
                                if (map && map[m.y] && map[m.y][m.x] === 'M') map[m.y][m.x] = '.';
                                game.state.monsters.splice(i, 1);
                                if (typeof UI !== 'undefined' && UI.log) {
                                    UI.log('🤖 Verbündeter Geschützturm eliminiert einen Gegner!', 'text-cyan-300 text-xs');
                                }
                            }
                            break;
                        }
                    }
                }
            } else {
                const dist = Math.abs(px - t.x) + Math.abs(py - t.y);
                if (dist <= 2 && Math.abs(turnTick - (t.lastFiredTurn || -99)) >= 2) {
                    const hasLos = typeof game.checkLineOfSight !== 'function' || game.checkLineOfSight(t.x, t.y, px, py);
                    if (hasLos) {
                        t.lastFiredTurn = turnTick;
                        const dmg = Math.max(2, 2 + (game.state.dungeonLevel || 1));
                        game.state.hp = Math.max(1, (Number(game.state.hp) || 10) - dmg);
                        if (typeof UI !== 'undefined' && UI.log) {
                            UI.log(`🚨 FEINDLICHER GESCHÜTZTURM FEUERT (-${dmg} HP)! Deaktiviere ihn über die Sicherheits-Konsole!`, 'text-red-400 font-bold');
                        }
                        if (typeof UI !== 'undefined' && UI.shakeView) UI.shakeView();
                    }
                }
            }
        }
    }
};

