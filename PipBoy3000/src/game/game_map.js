// [2026-02-22 12:45:00] game_map.js - Chest Scaling & Minigames Hook

// Kompakte, verlustfreie RLE-Kodierung für Sektor-Erkundungsraster (`explored`).
// Als separates Hilfsobjekt belassen, damit die Game-Methodenoberfläche für
// Koop-Sperrprüfungen unverändert bleibt.
window.ExploredCodec = {
    rev: 0,
    encodeGrid: function(grid) {
        let out = 'rle1:';
        const len = grid.length;
        let i = 0;
        while (i < len) {
            const ch = grid[i];
            let run = 1;
            while (i + run < len && grid[i + run] === ch) run++;
            if (run === 1 && ch !== '~' && !(ch >= '0' && ch <= '9')) {
                out += ch;
            } else {
                const needsSep = (ch === '~' || ch === ':' || (ch >= '0' && ch <= '9'));
                out += '~' + run + (needsSep ? ':' : '') + ch;
            }
            i += run;
        }
        return out;
    },
    decodeGrid: function(val, size) {
        const grid = new Array(size).fill(' ');
        if (typeof val !== 'string' || !val) return grid;
        if (val.startsWith('rle1:')) {
            let pos = 5;
            let idx = 0;
            while (pos < val.length && idx < size) {
                const c = val[pos];
                if (c !== '~') {
                    grid[idx++] = c;
                    pos++;
                } else {
                    pos++;
                    let numStr = '';
                    while (pos < val.length && val[pos] >= '0' && val[pos] <= '9') {
                        numStr += val[pos++];
                    }
                    const run = numStr ? parseInt(numStr, 10) : 1;
                    if (val[pos] === ':') pos++;
                    const tile = pos < val.length ? val[pos++] : ' ';
                    for (let k = 0; k < run && idx < size; k++) grid[idx++] = tile;
                }
            }
            return grid;
        }
        for (let i = 0; i < Math.min(val.length, size); i++) grid[i] = val[i];
        return grid;
    },
    compact: function(gameObj) {
        const state = gameObj && gameObj.state;
        if (!state || !state.explored || typeof state.explored !== 'object') return false;
        const w = gameObj.MAP_W || 50;
        const h = gameObj.MAP_H || 50;
        const size = w * h;
        const legacyBySector = {};
        let changed = false;

        for (const key of Object.keys(state.explored)) {
            if (key.startsWith('s:')) continue;
            const match = key.match(/^(-?\d+,-?\d+)_(\d+),(\d+)$/);
            if (!match) continue;
            const sk = match[1];
            const x = parseInt(match[2], 10);
            const y = parseInt(match[3], 10);
            if (x < 0 || x >= w || y < 0 || y >= h) continue;
            if (!legacyBySector[sk]) legacyBySector[sk] = [];
            legacyBySector[sk].push({ key, idx: y * w + x, tile: state.explored[key] });
        }

        for (const sk of Object.keys(legacyBySector)) {
            const cKey = `s:${sk}`;
            const grid = this.decodeGrid(state.explored[cKey], size);
            for (const entry of legacyBySector[sk]) {
                if (grid[entry.idx] === ' ' && typeof entry.tile === 'string' && entry.tile.length > 0) {
                    grid[entry.idx] = entry.tile[0];
                }
                delete state.explored[entry.key];
                changed = true;
            }
            state.explored[cKey] = this.encodeGrid(grid);
        }

        if (changed) this.rev++;
        return changed;
    }
};

// ============================================================================
// Gebäude- & Dungeon-Zugangssicherung (Türen knacken / Terminals / Fallen)
// ============================================================================
window.DoorSecurity = {
    CONFIGS: {
        market: {
            minigame: 'lockpicking',
            title: 'VERRIEGELTES ROLLTOR',
            actionLabel: '🔓 SCHLOSS KNACKEN',
            bypassLabel: '🔧 LÜFTUNGSSCHACHT',
            desc: 'Das Lieferanten-Rolltor des Super-Duper-Mart ist mit einem massiven Vorhängeschloss gesichert.',
            bonusHint: '+25 XP & Kassenrest (+18 KK)',
            bypassStat: 'STR',
            bypassMin: 6,
            bypassDmg: 6,
            bypassText: 'Du zwängst dich laut durch den engen Lüftungsschacht',
            chronicle: 'Rolltor geknackt: Super-Duper-Mart',
            bonus: (s) => {
                s.caps = (s.caps || 0) + 18;
                if (typeof Game.gainExp === 'function') Game.gainExp(25);
                return '+18 KK & +25 XP';
            }
        },
        military: {
            minigame: 'hacking',
            title: 'VERSCHLÜSSELTE BUNKERSCHLEUSE',
            actionLabel: '💻 TERMINAL HACKEN',
            bypassLabel: '🔧 WARTUNGSKLAPPE',
            desc: 'Ein gepanzertes RobCo-Sicherheits-Terminal verriegelt das Druckschott des Militärbunkers.',
            bonusHint: '+35 XP & +1× Schaltkreis',
            bypassStat: 'INT',
            bypassMin: 6,
            bypassDmg: 10,
            bypassText: 'Du überbrückst die Wartungsklappe provisorisch',
            chronicle: 'Bunkerschleuse gehackt: Militärbunker',
            bonus: (_s) => {
                if (typeof Game.safeGiveItem === 'function') Game.safeGiveItem('circuit', 1);
                if (typeof Game.gainExp === 'function') Game.gainExp(35);
                return '+1× Schaltkreis & +35 XP';
            }
        },
        tower: {
            minigame: 'wiring',
            title: 'HOCHSPANNUNGS-WARTUNGSTÜR',
            actionLabel: '⚡ LEITUNG BRÜCKEN',
            bypassLabel: '🔧 ISOLIERTER DURCHBRUCH',
            desc: 'Die stählerne Wartungstür des Funkturms steht unter Spannung. Überbrücke den Steuer-Schaltkreis!',
            bonusHint: '+35 XP & +6× Energiezellen',
            bypassStat: 'AGI',
            bypassMin: 6,
            bypassDmg: 8,
            bypassText: 'Du springst durch das knisternde Türfeld',
            chronicle: 'Schaltkreis gebrückt: Funkturm',
            bonus: (_s) => {
                if (typeof Game.safeGiveItem === 'function') Game.safeGiveItem('ammo_cell', 6);
                if (typeof Game.gainExp === 'function') Game.gainExp(35);
                return '+6× Energiezellen & +35 XP';
            }
        },
        raider: {
            minigame: 'defusal',
            title: 'VERMINTES SCHROTT-TOR',
            actionLabel: '✂️ FALLE ENTSCHÄRFEN',
            bypassLabel: '🔧 DURCHSPRINTEN',
            desc: 'Ein dünner Stolperdraht verbindet das Eingangstor der Raider mit einer scharfen Granatfalle.',
            bonusHint: '+30 XP & +1× Splittergranate',
            bypassStat: 'AGI',
            bypassMin: 7,
            bypassDmg: 14,
            bypassText: 'Du rennst durch die Stolperfalle',
            chronicle: 'Eingangsfalle entschärft: Raider-Lager',
            bonus: (_s) => {
                if (typeof Game.safeGiveItem === 'function') Game.safeGiveItem('frag_grenade', 1);
                if (typeof Game.gainExp === 'function') Game.gainExp(30);
                return '+1× Splittergranate & +30 XP';
            }
        }
    },

    getConfig: function(dungeonType) {
        return this.CONFIGS[dungeonType] || null;
    },

    getDoorKey: function(state, dungeonType) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const sx = s && s.sector ? s.sector.x : 0;
        const sy = s && s.sector ? s.sector.y : 0;
        return `${sx},${sy}_${dungeonType || 'cave'}`;
    },

    isUnlocked: function(state, dungeonType) {
        if (!this.getConfig(dungeonType)) return true;
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s || !s.unlockedDoors) return false;
        return s.unlockedDoors[this.getDoorKey(s, dungeonType)] === true;
    },

    markUnlocked: function(state, dungeonType, viaMinigame = false) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return null;
        if (!s.unlockedDoors || typeof s.unlockedDoors !== 'object') s.unlockedDoors = {};
        const key = this.getDoorKey(s, dungeonType);
        const already = s.unlockedDoors[key] === true;
        s.unlockedDoors[key] = true;

        const cfg = this.getConfig(dungeonType);
        let bonusText = '';
        if (viaMinigame && !already && cfg) {
            if (!s.statsLog || typeof s.statsLog !== 'object') s.statsLog = {};
            s.statsLog.doorsUnlocked = (Number(s.statsLog.doorsUnlocked) || 0) + 1;
            if (typeof cfg.bonus === 'function') bonusText = cfg.bonus(s) || '';
            if (window.WastelandChronicle) window.WastelandChronicle.record(s, '🔓', cfg.chronicle);
            if (typeof Game !== 'undefined' && typeof Game.updateQuestProgress === 'function') {
                Game.updateQuestProgress('minigame', 'chest', 1);
                Game.updateQuestProgress('minigame_with_companion', 'chest', 1);
            }
            if (typeof UI !== 'undefined' && UI.log) {
                UI.log(`🔓 ${cfg.title} sauber geöffnet! ${bonusText}`, 'text-[#39ff14] font-bold');
            }
        }
        if (typeof Game !== 'undefined' && typeof Game.saveGame === 'function') Game.saveGame();
        return { key, bonusText };
    },

    bypass: function(state, dungeonType) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const cfg = this.getConfig(dungeonType);
        if (!s || !cfg) return { dmg: 0, waived: true };
        const statVal = (typeof Game !== 'undefined' && typeof Game.getStat === 'function')
            ? (Game.getStat(cfg.bypassStat) || 5)
            : Number((s.stats && s.stats[cfg.bypassStat]) || 5);
        const waived = statVal >= cfg.bypassMin;
        const dmg = waived ? 0 : cfg.bypassDmg;
        if (dmg > 0) {
            s.hp = Math.max(1, (Number(s.hp) || 1) - dmg);
        }
        this.markUnlocked(s, dungeonType, false);
        if (typeof UI !== 'undefined' && UI.log) {
            UI.log(
                waived
                    ? `🔧 ${cfg.bypassText} (${cfg.bypassStat} ${statVal} ≥ ${cfg.bypassMin}: ohne Schaden)!`
                    : `💥 ${cfg.bypassText} und kassierst -${dmg} TP!`,
                waived ? 'text-yellow-300' : 'text-red-400'
            );
            if (typeof UI.update === 'function') UI.update();
        }
        return { dmg, waived };
    }
};

const SectorCreatures = {
    _uidSeq: 1,

    _safeZoneCenterDist(sx, sy, x, y) {
        if (typeof WorldGen === 'undefined' || !WorldGen.locations) return 999;
        const locs = WorldGen.locations;
        const isVault = locs.vault && locs.vault.x === sx && locs.vault.y === sy;
        const isCity = (locs.city && locs.city.x === sx && locs.city.y === sy) ||
            (locs.oasis && locs.oasis.x === sx && locs.oasis.y === sy) ||
            (locs.citadel && locs.citadel.x === sx && locs.citadel.y === sy);
        if (!isVault && !isCity) return 999;
        return Math.abs(x - 25) + Math.abs(y - 21);
    },

    _isMajorSafeHubSector(sx, sy) {
        if (typeof WorldGen === 'undefined' || !WorldGen.locations) return false;
        const locs = WorldGen.locations;
        return Boolean(
            (locs.city && locs.city.x === sx && locs.city.y === sy) ||
            (locs.oasis && locs.oasis.x === sx && locs.oasis.y === sy) ||
            (locs.citadel && locs.citadel.x === sx && locs.citadel.y === sy)
        );
    },

    _isVaultSector(sx, sy) {
        if (typeof WorldGen === 'undefined' || !WorldGen.locations || !WorldGen.locations.vault) return false;
        return WorldGen.locations.vault.x === sx && WorldGen.locations.vault.y === sy;
    },

    buildPool(game, opts = {}) {
        const st = (game && game.state) || {};
        const monsters = (game && game.monsters) || (typeof window !== 'undefined' && window.GameData && window.GameData.monsters) || {};
        const lvl = Math.max(1, Number(st.lvl) || 1);
        const dLvl = Number(opts.dungeonLevel ?? st.dungeonLevel) || 0;
        const sx = Number.isFinite(Number(opts.sx)) ? Number(opts.sx) : (st.sector ? Number(st.sector.x) : 5);
        const sy = Number.isFinite(Number(opts.sy)) ? Number(opts.sy) : (st.sector ? Number(st.sector.y) : 5);
        const biome = opts.biome ||
            (game && game.worldData && game.worldData[`${sx},${sy}`] && game.worldData[`${sx},${sy}`].biome) ||
            st.currentBiome ||
            ((typeof WorldGen !== 'undefined' && typeof WorldGen.getSectorBiome === 'function') ? WorldGen.getSectorBiome(sx, sy) : 'wasteland');
        const zone = String(opts.zone ?? st.zone ?? '');

        let pool = [];
        if (zone.includes("Supermarkt")) {
            pool = [monsters.raider, monsters.ghoul, monsters.wildDog, monsters.radRoach];
            if (lvl >= 4) pool.push(monsters.protectron, monsters.superMutant);
        } else if (zone.includes("Höhle")) {
            pool = [monsters.moleRat, monsters.radScorpion, monsters.bloatfly, monsters.mirelurk, monsters.gecko];
            if (lvl >= 5) pool.push(monsters.nightstalker, monsters.yaoGuai);
            if (lvl >= 6) pool.push(monsters.gulper);
        } else if (zone.includes("Militärbunker")) {
            pool = [monsters.superMutant, monsters.ghoul, monsters.raider, monsters.protectron];
            if (lvl >= 6) pool.push(monsters.gunner, monsters.centaur);
            if (lvl >= 8) pool.push(monsters.sentryBot, monsters.deathclaw);
        } else if (zone.includes("Funkturm")) {
            pool = [monsters.moleRat, monsters.raider, monsters.ghoul, monsters.protectron];
            if (lvl >= 5) pool.push(monsters.superMutant, monsters.gunner);
            if (lvl >= 7) pool.push(monsters.sentryBot, monsters.deathclaw);
        } else if (zone.includes("Raider-Lager")) {
            pool = [monsters.raider, monsters.wildDog, monsters.superMutant];
            if (lvl >= 6) pool.push(monsters.gunner);
        } else if (zone.includes("Overlord-Bunker")) {
            pool = [monsters.protectron, monsters.sentryBot, monsters.superMutant, monsters.gunner];
            if (lvl >= 7) pool.push(monsters.deathclaw);
        } else if (zone.includes("Geisterstadt")) {
            pool = [monsters.ghoul, monsters.centaur, monsters.superMutant, monsters.nightstalker, monsters.gulper, monsters.radScorpion];
            if (lvl >= 7) pool.push(monsters.deathclaw);
        } else if (biome === 'city') {
            pool = [monsters.raider, monsters.ghoul, monsters.wildDog];
            if (lvl >= 5) pool.push(monsters.superMutant, monsters.gunner);
            if (lvl >= 6) pool.push(monsters.centaur);
            if (lvl >= 8) pool.push(monsters.deathclaw);
        } else if (biome === 'glassed_crater') {
            pool = [monsters.radScorpion, monsters.gecko, monsters.centaur, monsters.rustMutant];
            if (lvl >= 6) pool.push(monsters.protectron, monsters.cazador);
            if (lvl >= 8) pool.push(monsters.sentryBot, monsters.deathclaw);
        } else if (biome === 'flooded_valley') {
            pool = [monsters.mirelurk, monsters.gulper, monsters.rustMutant, monsters.ghoul, monsters.bloatfly];
            if (lvl >= 5) pool.push(monsters.protectron, monsters.superMutant);
        } else if (biome === 'desert') {
            pool = [monsters.radScorpion, monsters.raider, monsters.moleRat, monsters.gecko];
            if (lvl >= 5) pool.push(monsters.cazador);
        } else if (biome === 'jungle') {
            pool = [monsters.bloatfly, monsters.ghoul, monsters.wildDog];
            if (lvl >= 4) pool.push(monsters.radScorpion, monsters.mirelurk, monsters.cazador);
            if (lvl >= 6) pool.push(monsters.gulper);
        } else if (biome === 'swamp') {
            pool = [monsters.bloatfly, monsters.moleRat, monsters.mirelurk];
            if (lvl >= 5) pool.push(monsters.ghoul, monsters.gulper, monsters.cazador);
            if (lvl >= 7) pool.push(monsters.centaur);
        } else if (biome === 'forest' || biome === 'mountain') {
            pool = [monsters.wildDog, monsters.moleRat, monsters.radScorpion];
            if (lvl >= 6) pool.push(monsters.yaoGuai, monsters.nightstalker);
        } else {
            pool = [monsters.moleRat, monsters.radRoach, monsters.bloatfly, monsters.gecko];
            if (lvl >= 2) pool.push(monsters.raider);
            if (lvl >= 3) pool.push(monsters.wildDog);
            if (lvl >= 5) pool.push(monsters.cazador);
            if (lvl >= 6) pool.push(monsters.yaoGuai, monsters.nightstalker);
        }

        if (dLvl >= 3 && lvl >= 6 && Math.random() < 0.35) pool = [monsters.deathclaw];
        else if (lvl >= 8 && Math.random() < 0.12) pool = [monsters.deathclaw];

        const sectorDanger = (dLvl === 0 && typeof WorldGen !== 'undefined' && typeof WorldGen.getSectorDanger === 'function')
            ? WorldGen.getSectorDanger(sx, sy)
            : { minLvl: Math.max(1, dLvl * 2 - 1), maxLvl: Math.max(3, dLvl * 3 + 1), tier: dLvl >= 3 ? 'HOCH' : 'MITTEL' };
        const isNight = (dLvl === 0 && typeof window !== 'undefined' && window.WorldWeather && typeof window.WorldWeather.isNight === 'function')
            ? window.WorldWeather.isNight(st) : false;

        if (isNight) {
            if (monsters.ghoul && sectorDanger.maxLvl >= 3) pool.push(monsters.ghoul);
            if (lvl >= 4 && sectorDanger.maxLvl >= 5 && monsters.nightstalker) pool.push(monsters.nightstalker);
            if (lvl >= 4 && sectorDanger.maxLvl >= 4 && monsters.radScorpion) pool.push(monsters.radScorpion);
        }
        pool = pool.filter(m => m && m.name);

        if (opts.tile === '~') {
            const waterPool = [monsters.mirelurk, monsters.gulper].filter(m => m && m.name);
            if (waterPool.length > 0) pool = waterPool;
        }

        const maxAllowedMonsterLvl = dLvl > 0
            ? Math.max(3, lvl + dLvl * 2)
            : Math.max(2, sectorDanger.maxLvl || 2);
        const areaPool = pool.filter(m => (m.minLvl || 1) <= maxAllowedMonsterLvl);
        if (areaPool.length > 0) {
            pool = areaPool;
        } else {
            const safeFallback = [monsters.radRoach, monsters.moleRat, monsters.wildDog, monsters.gecko]
                .filter(m => m && (m.minLvl || 1) <= maxAllowedMonsterLvl);
            pool = safeFallback.length > 0 ? safeFallback : [monsters.radRoach].filter(Boolean);
        }

        if (dLvl === 0 && lvl <= 2 && sectorDanger.maxLvl <= 2) {
            const starterPool = pool.filter(m => (m.minLvl || 1) <= 2);
            if (starterPool.length > 0) pool = starterPool;
        }
        if (pool.length === 0 && monsters.radRoach) pool = [monsters.radRoach];

        return { pool, monsters, sectorDanger, isNight, dLvl, biome, zone, lvl };
    },

    rollEnemy(game, opts = {}) {
        const st = (game && game.state) || {};
        const ctx = this.buildPool(game, opts);
        const pool = ctx.pool;
        if (!pool.length) return null;

        const template = pool[Math.floor(Math.random() * pool.length)];
        const enemyId = Object.keys(ctx.monsters || {}).find(k => ctx.monsters[k] === template) || template.id || 'radRoach';
        const dLvl = ctx.dLvl;
        const dTier = dLvl > 0 ? (st.dungeonTier || 1) : 1;
        const tierMult = dTier >= 3 ? 1.7 : (dTier === 2 ? 1.35 : 1);
        let difficultyMult = (1 + (dLvl * 0.2)) * tierMult;

        let enemy = { ...template };
        enemy.id = enemyId;
        enemy.level = Math.max(ctx.sectorDanger.minLvl || 1, Math.min(ctx.sectorDanger.maxLvl || 10, template.minLvl || 1));

        if (dLvl === 0 && ctx.zone.includes("Geisterstadt")) {
            const ghostVariants = {
                ghoul: "Leuchtender Nebel-Ghul",
                centaur: "Verstrahlter Geister-Zentaur",
                superMutant: "Nebel-Supermutant",
                gulper: "Katakomben-Schlinger",
                nightstalker: "Phantom-Nachtpirscher",
                radScorpion: "Leucht-Skorpion",
                deathclaw: "Geister-Alpha-Todeskralle"
            };
            if (ghostVariants[enemy.id]) {
                enemy.name = ghostVariants[enemy.id];
                enemy.isGhostMutant = true;
                enemy.drops = [...(enemy.drops || []), { id: 'nuclear_mat', c: 0.35 }];
            }
        }
        if (dLvl === 0) {
            if (ctx.sectorDanger.tier === 'SICHER' || ctx.sectorDanger.tier === 'NIEDRIG') difficultyMult *= 0.88;
            else if (ctx.sectorDanger.tier === 'EXTREM') difficultyMult *= 1.15;
        }
        if (isNaN(difficultyMult)) difficultyMult = 1;
        enemy.hp = Math.max(8, Math.floor((enemy.hp || 12) * difficultyMult));
        enemy.maxHp = enemy.hp;
        enemy.dmg = Math.max(2, Math.floor((enemy.dmg || 4) * difficultyMult));
        enemy.loot = Math.floor((enemy.loot || 5) * difficultyMult);

        if (ctx.isNight) {
            enemy.isNocturnal = true;
            enemy.loot = Math.floor((enemy.loot || 10) * 1.25);
            if (Array.isArray(enemy.xp)) enemy.xp = [Math.ceil(enemy.xp[0] * 1.25), Math.ceil(enemy.xp[1] * 1.25)];
            else enemy.xp = Math.ceil((enemy.xp || 5) * 1.25);
        }

        const fortuneLvl = (game && typeof game.getPerkLevel === 'function') ? game.getPerkLevel('fortune_finder') : 0;
        if (fortuneLvl > 0) {
            enemy.loot = Math.floor(enemy.loot * (1 + (fortuneLvl * 0.1)));
        }

        const allowLegendary = opts.allowLegendary !== false;
        if (allowLegendary && Math.random() < 0.05) {
            enemy.isLegendary = true;
            enemy.name = "Legendäre " + enemy.name;
            enemy.hp *= 2;
            enemy.maxHp = enemy.hp;
            enemy.dmg = Math.floor(enemy.dmg * 1.5);
            enemy.loot *= 3;
            if (Array.isArray(enemy.xp)) enemy.xp = [enemy.xp[0] * 3, enemy.xp[1] * 3];
        }

        const fastIds = ['wildDog', 'cazador', 'nightstalker', 'deathclaw', 'yaoGuai'];
        const slowIds = ['radRoach', 'moleRat', 'centaur', 'protectron', 'sentryBot'];
        enemy.aggroRange = fastIds.includes(enemyId) ? 5 : (slowIds.includes(enemyId) ? 3 : 4);
        enemy.movePeriod = fastIds.includes(enemyId) ? 1 : 2;
        return enemy;
    },

    getTargetCount(game, sx, sy) {
        const st = game && game.state;
        if (!st || st.inCityHub || (st.dungeonLevel || 0) > 0) return 0;
        if (this._isVaultSector(sx, sy)) return 2;
        if (this._isMajorSafeHubSector(sx, sy)) return 2;
        const lvl = Math.max(1, Number(st.lvl) || 1);
        const danger = (typeof WorldGen !== 'undefined' && typeof WorldGen.getSectorDanger === 'function')
            ? WorldGen.getSectorDanger(sx, sy)
            : { tier: 'NIEDRIG' };
        if (danger.tier === 'EXTREM') return lvl >= 8 ? 7 : 6;
        if (danger.tier === 'HOCH') return lvl >= 7 ? 6 : 5;
        if (danger.tier === 'MITTEL') return lvl >= 5 ? 5 : 4;
        return lvl >= 3 ? 4 : 3;
    },

    _trimSectorCache(st) {
        if (!st || !st.sectorMonsters || typeof st.sectorMonsters !== 'object') return;
        const keys = Object.keys(st.sectorMonsters);
        if (keys.length <= 24) return;
        const cur = st.sector ? `${st.sector.x},${st.sector.y}` : '';
        for (const k of keys) {
            if (Object.keys(st.sectorMonsters).length <= 24) break;
            if (k !== cur) delete st.sectorMonsters[k];
        }
    },

    _makeMapEntry(enemy, x, y, underTile = '.') {
        return {
            ...enemy,
            uid: enemy.uid || `cre_${this._uidSeq++}_${x}_${y}`,
            x,
            y,
            underTile: underTile || '.',
            rot: typeof enemy.rot === 'number' ? enemy.rot : ([0, Math.PI / 2, Math.PI, -Math.PI / 2][Math.floor(Math.random() * 4)]),
            alerted: false
        };
    },

    _isRoadAdjacent(map, x, y, mw, mh) {
        for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
                const nx = x + dx, ny = y + dy;
                if (nx < 0 || nx >= mw || ny < 0 || ny >= mh) continue;
                const ch = map[ny] && map[ny][nx];
                if (ch === '=' || ch === '+') return true;
            }
        }
        return false;
    },

    syncOverworldSector(game, sx, sy) {
        const st = game && game.state;
        if (!st || st.inCityHub || (st.dungeonLevel || 0) > 0 || !Array.isArray(st.currentMap)) return [];
        const map = st.currentMap;
        const mh = map.length;
        const mw = (map[0] && map[0].length) || 50;
        const key = `${sx},${sy}`;
        if (!st.sectorMonsters || typeof st.sectorMonsters !== 'object') st.sectorMonsters = {};
        if (!st.sectorCreatureRespawns || typeof st.sectorCreatureRespawns !== 'object') st.sectorCreatureRespawns = {};

        const px = st.player ? Number(st.player.x) : 25;
        const py = st.player ? Number(st.player.y) : 25;
        const walkable = new Set(['.', '"', '_', ';', ',', 'h']);
        const nowMins = Number(st.worldMinutes) || 0;

        const clearExistingM = () => {
            for (let y = 0; y < mh; y++) {
                const row = map[y];
                if (!row) continue;
                for (let x = 0; x < mw; x++) {
                    if (row[x] === 'M') row[x] = '.';
                }
            }
        };

        if (Array.isArray(st.sectorMonsters[key])) {
            const cached = st.sectorMonsters[key];
            if (cached.length > 0) {
                clearExistingM();
                const restored = [];
                for (const m of cached) {
                    if (!m || !Number.isInteger(m.x) || !Number.isInteger(m.y)) continue;
                    if (m.x < 1 || m.x >= mw - 1 || m.y < 1 || m.y >= mh - 1) continue;
                    const curT = map[m.y] && map[m.y][m.x];
                    if (m.x === px && m.y === py) continue;
                    if (!walkable.has(curT) && curT !== '~' && curT !== '=') continue;
                    const under = (curT && curT !== 'M') ? curT : (m.underTile || '.');
                    map[m.y][m.x] = 'M';
                    restored.push(this._makeMapEntry(m, m.x, m.y, under));
                }
                st.monsters = restored;
                st.sectorMonsters[key] = restored;
                return restored;
            }
            const respawnAt = Number(st.sectorCreatureRespawns[key]) || 0;
            if (nowMins < respawnAt) {
                clearExistingM();
                st.monsters = [];
                return [];
            }
        }

        // Fresh sector spawn
        const targetCount = this.getTargetCount(game, sx, sy);
        if (targetCount <= 0) {
            st.monsters = [];
            st.sectorMonsters[key] = [];
            return [];
        }

        const danger = (typeof WorldGen !== 'undefined' && typeof WorldGen.getSectorDanger === 'function')
            ? WorldGen.getSectorDanger(sx, sy)
            : { tier: 'NIEDRIG', maxLvl: 2 };
        const isVault = this._isVaultSector(sx, sy);
        const isCity = this._isMajorSafeHubSector(sx, sy);
        const minCenterDist = isCity ? 16 : (isVault ? 12 : 0);
        const avoidRoads = isVault || isCity || danger.tier === 'SICHER';
        const campSameSector = st.camp && st.camp.sector &&
            Number(st.camp.sector.x) === Number(sx) && Number(st.camp.sector.y) === Number(sy);

        const candidates = [];
        for (let y = 3; y < mh - 3; y++) {
            const row = map[y];
            if (!row) continue;
            for (let x = 3; x < mw - 3; x++) {
                const t = row[x];
                if (!walkable.has(t) && t !== '~') continue;
                if (t === '~' && (isVault || isCity)) continue;
                if (Math.abs(x - px) + Math.abs(y - py) < 6) continue;
                if (minCenterDist > 0 && this._safeZoneCenterDist(sx, sy, x, y) < minCenterDist) continue;
                if (campSameSector && Math.abs(x - st.camp.x) + Math.abs(y - st.camp.y) < 6) continue;
                if (avoidRoads && this._isRoadAdjacent(map, x, y, mw, mh)) continue;
                candidates.push({ x, y, t });
            }
        }

        // Deterministic-ish shuffle seeded per sector + worldSeed + rotation
        let sRng = Math.abs(((sx + 13) * 73856093) ^ ((sy + 29) * 19349663) ^ ((st.worldSeed || 1) * 83492791) ^ (Math.floor(nowMins / 180) * 2654435761)) || 1337;
        const nextRand = () => {
            sRng = (sRng * 1664525 + 1013904223) >>> 0;
            return sRng / 4294967296;
        };
        for (let i = candidates.length - 1; i > 0; i--) {
            const j = Math.floor(nextRand() * (i + 1));
            const tmp = candidates[i];
            candidates[i] = candidates[j];
            candidates[j] = tmp;
        }

        const spawned = [];
        for (const cand of candidates) {
            if (spawned.length >= targetCount) break;
            if (spawned.some(m => Math.abs(m.x - cand.x) + Math.abs(m.y - cand.y) < 6)) continue;
            const enemy = this.rollEnemy(game, { sx, sy, tile: cand.t });
            if (!enemy) continue;
            if (cand.t === '~' && enemy.id !== 'mirelurk' && enemy.id !== 'gulper') continue;
            map[cand.y][cand.x] = 'M';
            spawned.push(this._makeMapEntry(enemy, cand.x, cand.y, cand.t));
        }

        st.monsters = spawned;
        st.sectorMonsters[key] = spawned;
        delete st.sectorCreatureRespawns[key];
        this._trimSectorCache(st);
        return spawned;
    },

    syncDungeonCreatures(game) {
        const st = game && game.state;
        if (!st || !Array.isArray(st.currentMap)) return [];
        const map = st.currentMap;
        const mh = map.length;
        const mw = (map[0] && map[0].length) || 50;
        const list = [];
        for (let y = 0; y < mh; y++) {
            const row = map[y];
            if (!row) continue;
            for (let x = 0; x < mw; x++) {
                if (row[x] !== 'M') continue;
                const enemy = this.rollEnemy(game, { dungeonLevel: st.dungeonLevel || 1, zone: st.zone || '' });
                if (enemy) list.push(this._makeMapEntry(enemy, x, y, '.'));
            }
        }
        st.monsters = list;
        return list;
    },

    clearEntryZone(st, px, py, radius = 4) {
        if (!st || !Array.isArray(st.currentMap) || !Array.isArray(st.monsters)) return;
        const map = st.currentMap;
        const sx = st.sector ? st.sector.x : 0;
        const sy = st.sector ? st.sector.y : 0;
        const key = `${sx},${sy}`;
        const kept = [];
        for (const m of st.monsters) {
            if (!m) continue;
            if (Math.abs(m.x - px) + Math.abs(m.y - py) < radius) {
                if (map[m.y] && map[m.y][m.x] === 'M') map[m.y][m.x] = m.underTile || '.';
            } else {
                kept.push(m);
            }
        }
        st.monsters = kept;
        if (!(st.dungeonLevel > 0) && st.sectorMonsters) st.sectorMonsters[key] = kept;
    },

    getAt(st, x, y) {
        if (!st || !Array.isArray(st.monsters)) return null;
        return st.monsters.find(m => m && m.x === x && m.y === y) || null;
    },

    removeAt(st, x, y) {
        if (!st || !Array.isArray(st.monsters)) return null;
        const idx = st.monsters.findIndex(m => m && m.x === x && m.y === y);
        if (idx < 0) return null;
        const removed = st.monsters[idx];
        st.monsters.splice(idx, 1);
        if (!(st.dungeonLevel > 0) && st.sector) {
            const key = `${st.sector.x},${st.sector.y}`;
            if (!st.sectorMonsters || typeof st.sectorMonsters !== 'object') st.sectorMonsters = {};
            st.sectorMonsters[key] = st.monsters;
            if (st.monsters.length === 0) {
                if (!st.sectorCreatureRespawns || typeof st.sectorCreatureRespawns !== 'object') st.sectorCreatureRespawns = {};
                st.sectorCreatureRespawns[key] = (Number(st.worldMinutes) || 0) + 180;
            }
        }
        return removed;
    },

    _hasLos(game, map, x0, y0, x1, y1) {
        if (game && typeof game.checkLineOfSight === 'function') {
            return game.checkLineOfSight(x0, y0, x1, y1);
        }
        const blockers = new Set(['#', 'U', '|', 'F', 'T', '^']);
        const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
        if (steps <= 1) return true;
        for (let i = 1; i < steps; i++) {
            const tx = Math.round(x0 + ((x1 - x0) * i) / steps);
            const ty = Math.round(y0 + ((y1 - y0) * i) / steps);
            const ch = map[ty] && map[ty][tx];
            if (blockers.has(ch)) return false;
        }
        return true;
    },

    stepCreatures(game, mode = 'turn') {
        if (typeof window !== 'undefined' && window.CoopWalkActionGuard?.isBlocked()) return false;
        const st = game && game.state;
        if (!st || st.inDialog || st.isGameOver || st.view !== 'map' || st.inCityHub || !Array.isArray(st.currentMap) || !st.player) {
            return false;
        }
        if (typeof window !== 'undefined' && window.CoopSession && typeof window.CoopSession.isGuest === 'function' && window.CoopSession.isGuest()) {
            return false;
        }

        const map = st.currentMap;
        const mh = map.length;
        const mw = (map[0] && map[0].length) || 50;
        const px = Number(st.player.x);
        const py = Number(st.player.y);
        const inDungeon = (st.dungeonLevel || 0) > 0;
        const sx = st.sector ? Number(st.sector.x) : 0;
        const sy = st.sector ? Number(st.sector.y) : 0;
        const isVault = !inDungeon && this._isVaultSector(sx, sy);
        const isCity = !inDungeon && this._isMajorSafeHubSector(sx, sy);
        const isSafeHub = isVault || isCity;
        const walkable = new Set(['.', ',', '_', ';', '"', 'h']);
        if (!isSafeHub && !inDungeon) walkable.add('=');

        if (!Array.isArray(st.monsters)) st.monsters = [];
        // Adopt orphan 'M' tiles (e.g., unit test placing 'M' manually)
        const trackedKeys = new Set(st.monsters.map(m => `${m.x},${m.y}`));
        for (let y = 1; y < mh - 1; y++) {
            const row = map[y];
            if (!row) continue;
            for (let x = 1; x < mw - 1; x++) {
                if (row[x] === 'M' && !trackedKeys.has(`${x},${y}`)) {
                    const rolled = this.rollEnemy(game, { sx, sy, dungeonLevel: st.dungeonLevel || 0 });
                    if (rolled) st.monsters.push(this._makeMapEntry(rolled, x, y, '.'));
                }
            }
        }

        const dirs = [
            { dx: 0, dy: -1, rot: 0 },
            { dx: 1, dy: 0, rot: Math.PI / 2 },
            { dx: 0, dy: 1, rot: Math.PI },
            { dx: -1, dy: 0, rot: -Math.PI / 2 }
        ];
        const isNight = !inDungeon && typeof window !== 'undefined' && window.WorldWeather &&
            typeof window.WorldWeather.isNight === 'function' && window.WorldWeather.isNight(st);

        const campSameSector = !inDungeon && st.camp && st.camp.sector &&
            Number(st.camp.sector.x) === sx && Number(st.camp.sector.y) === sy;
        const occupied = new Set();
        for (const m of st.monsters) {
            if (m) occupied.add(`${m.x},${m.y}`);
        }

        let anyMoved = false;
        let attacker = null;
        const tickNum = (st._livingTick || 0);

        const wxEffects = (!inDungeon && typeof window !== 'undefined' && window.WorldWeather && typeof window.WorldWeather.getTacticalEffects === 'function')
            ? window.WorldWeather.getTacticalEffects(st)
            : null;
        const sightMult = (wxEffects && Number.isFinite(wxEffects.enemySightMult)) ? wxEffects.enemySightMult : 1;

        for (let i = 0; i < st.monsters.length; i++) {
            const m = st.monsters[i];
            if (!m || !map[m.y] || map[m.y][m.x] !== 'M') continue;

            if (m.homeX === undefined) m.homeX = m.x;
            if (m.homeY === undefined) m.homeY = m.y;
            const dist = Math.abs(m.x - px) + Math.abs(m.y - py);
            const homeDist = Math.abs(m.x - m.homeX) + Math.abs(m.y - m.homeY);
            const isNocturnalPredator = Boolean(m.isNocturnal || ['ghoul', 'nightstalker', 'radScorpion', 'yaoGuai', 'deathclaw'].includes(m.id));
            const ecoShift = isNight ? (isNocturnalPredator ? 1 : (dist > 3 ? -1 : 0)) : 0;
            const rawAggro = Math.max(2, (Number(m.aggroRange) || 4) + ecoShift);
            const aggroRange = Math.max(2, Math.round(rawAggro * sightMult));
            const leashLimit = aggroRange + 6;
            const hasLos = dist <= (m.alerted ? aggroRange + 3 : aggroRange) && this._hasLos(game, map, m.x, m.y, px, py);

            let inSightCone = true;
            if (!m.alerted && dist > 2) {
                const mRot = Number(m.rot || 0);
                const fdx = Math.sin(mRot);
                const fdy = -Math.cos(mRot);
                const toPx = px - m.x;
                const toPy = py - m.y;
                const len = Math.max(1, Math.hypot(toPx, toPy));
                const dot = (toPx * fdx + toPy * fdy) / len;
                inSightCone = dot >= -0.25;
            }

            const wasAlerted = Boolean(m.alerted);
            const seesPlayer = hasLos && (m.alerted || inSightCone || dist <= 2);
            if (seesPlayer) {
                if (homeDist > leashLimit) {
                    m.alerted = false;
                    m.lostSightTicks = 0;
                    m.lastSeenX = null;
                    m.lastSeenY = null;
                } else {
                    m.alerted = true;
                    m.lostSightTicks = 0;
                    m.lastSeenX = px;
                    m.lastSeenY = py;
                }
            } else if (m.alerted) {
                m.lostSightTicks = (Number(m.lostSightTicks) || 0) + 1;
                if (m.lostSightTicks >= 3 || homeDist > leashLimit) {
                    m.alerted = false;
                    m.lostSightTicks = 0;
                    m.lastSeenX = null;
                    m.lastSeenY = null;
                }
            }
            if (!wasAlerted && m.alerted && typeof UI !== 'undefined' && typeof UI.log === 'function') {
                UI.log(`⚠️ ${m.name || 'Gegner'} hat dich entdeckt und verfolgt dich! (Sichtlinie oder Distanz brechen)`, 'text-red-400');
            } else if (wasAlerted && !m.alerted && typeof UI !== 'undefined' && typeof UI.log === 'function') {
                UI.log(`💨 ${m.name || 'Gegner'} verliert deine Spur und kehrt zu seinem Revier zurück.`, 'text-green-400');
            }

            const isPursuing = Boolean(m.alerted);
            if (seesPlayer) {
                const adx = px - m.x, ady = py - m.y;
                if (Math.abs(adx) >= Math.abs(ady)) m.rot = adx >= 0 ? Math.PI / 2 : -Math.PI / 2;
                else m.rot = ady >= 0 ? Math.PI : 0;
            }

            if (mode === 'turn') {
                const period = isPursuing ? 1 : Math.max(1, Number(m.movePeriod) || 2);
                if (tickNum % period !== 0) continue;
                if (!isPursuing && dist > 18) continue;
                if (!isPursuing && Math.random() > 0.65) continue;
            } else {
                // Live patrol tick (gedrosselt bei Verfolgung, damit Flucht möglich bleibt)
                if (dist > 16) continue;
                if (seesPlayer && dist <= 1) continue; // Square up visibly right in front of idle player
                if (!isPursuing && Math.random() > 0.42) continue;
                if (isPursuing && Math.random() < 0.30) continue;
                if (isPursuing && Number(m.movePeriod) > 1 && Math.random() > 0.68) continue;
            }

            // Adjacent alerted creature attacks on player's turn!
            if (mode === 'turn' && seesPlayer && dist === 1 && !attacker) {
                attacker = m;
                continue;
            }

            const isAquatic = (m.id === 'mirelurk' || m.id === 'gulper') && !inDungeon;
            const validDirs = dirs.filter(d => {
                const nx = m.x + d.dx, ny = m.y + d.dy;
                if (nx <= 1 || nx >= mw - 2 || ny <= 1 || ny >= mh - 2) return false;
                if (nx === px && ny === py) return false;
                if (occupied.has(`${nx},${ny}`)) return false;
                if (isVault && this._safeZoneCenterDist(sx, sy, nx, ny) < 11) return false;
                if (isCity && this._safeZoneCenterDist(sx, sy, nx, ny) < 15) return false;
                if (campSameSector && Math.abs(nx - st.camp.x) + Math.abs(ny - st.camp.y) <= 3) return false;
                const nt = map[ny] && map[ny][nx];
                if (walkable.has(nt)) return true;
                if (isAquatic && nt === '~') return true;
                return false;
            });
            if (validDirs.length === 0) continue;

            let chosen = null;
            const goalX = seesPlayer ? px : (isPursuing && Number.isInteger(m.lastSeenX) ? m.lastSeenX : (!isPursuing && homeDist > 5 ? m.homeX : null));
            const goalY = seesPlayer ? py : (isPursuing && Number.isInteger(m.lastSeenY) ? m.lastSeenY : (!isPursuing && homeDist > 5 ? m.homeY : null));
            if (goalX !== null && goalY !== null) {
                const curGoalDist = Math.abs(m.x - goalX) + Math.abs(m.y - goalY);
                const better = [];
                for (const d of validDirs) {
                    const nd = Math.abs((m.x + d.dx) - goalX) + Math.abs((m.y + d.dy) - goalY);
                    if (nd < curGoalDist) better.push({ d, nd });
                }
                if (better.length > 0) {
                    better.sort((a, b) => a.nd - b.nd);
                    chosen = better[0].d;
                }
            }
            if (!chosen) {
                // Smooth forward momentum when patrolling
                const sameDir = validDirs.find(d => Math.abs(d.rot - (m.rot || 0)) < 0.1);
                if (sameDir && Math.random() < 0.62) chosen = sameDir;
                else chosen = validDirs[Math.floor(Math.random() * validDirs.length)];
            }

            const nx = m.x + chosen.dx;
            const ny = m.y + chosen.dy;
            const oldX = m.x, oldY = m.y;
            const oldUnder = m.underTile || '.';
            const nextUnder = map[ny][nx];

            occupied.delete(`${oldX},${oldY}`);
            occupied.add(`${nx},${ny}`);

            map[oldY][oldX] = oldUnder;
            map[ny][nx] = 'M';
            m.prevX = oldX;
            m.prevY = oldY;
            m.x = nx;
            m.y = ny;
            m.underTile = nextUnder;
            if (!seesPlayer) m.rot = chosen.rot;
            anyMoved = true;
        }

        if (anyMoved) {
            if (!inDungeon && st.sectorMonsters) {
                st.sectorMonsters[`${sx},${sy}`] = st.monsters;
            }
            game._creatureAnimUntil = Date.now() + 450;
        }

        if (attacker && typeof game.startCombat === 'function') {
            const ax = attacker.x, ay = attacker.y;
            const restoreT = attacker.underTile || '.';
            this.removeAt(st, ax, ay);
            if (map[ay] && map[ay][ax] === 'M') map[ay][ax] = restoreT;
            if (typeof UI !== 'undefined' && typeof UI.log === 'function') {
                UI.log(`⚡ ${attacker.name} (LVL ${attacker.level || 1}) greift dich an!`, 'text-red-400 font-bold');
            }
            game.startCombat(attacker);
            return true;
        }

        return anyMoved;
    },

    tickLive(game) {
        if (!game || !game.state || game.state.inDialog || game.state.isGameOver || game.state.view !== 'map' || game.state.inCityHub) return false;
        const now = Date.now();
        if (game._lastCreatureLiveTick && now - game._lastCreatureLiveTick < 1350) return false;
        game._lastCreatureLiveTick = now;
        return this.stepCreatures(game, 'live');
    }
};
if (typeof window !== 'undefined') window.SectorCreatures = SectorCreatures;

// Modul-lokaler Helfer (haelt Object.keys(Game) fuer Coop-Surface-Guards unveraendert):
// Laedt angrenzende Sektoren sofort synchron vor, sobald der Spieler sich in den
// letzten 6 Feldern einer Sektorgrenze bewegt („letzten 5 Felder vorladen“).
const _SECTOR_PRELOAD_MARGIN = 6;
function _preloadApproachedSectors(game, px, py) {
    const st = game && game.state;
    if (!st || (st.dungeonLevel || 0) > 0 || st.inCityHub || !st.sector) return;
    if (typeof game.ensureNeighborSector !== 'function') return;
    const mw = game.MAP_W || 50;
    const mh = game.MAP_H || 50;
    const sx = Number(st.sector.x);
    const sy = Number(st.sector.y);
    if (!Number.isFinite(sx) || !Number.isFinite(sy)) return;
    const x = Number.isFinite(px) ? px : Number(st.player?.x);
    const y = Number.isFinite(py) ? py : Number(st.player?.y);
    if (!Number.isFinite(x) || !Number.isFinite(y)) return;

    const nearW = x <= _SECTOR_PRELOAD_MARGIN;
    const nearE = x >= (mw - 1 - _SECTOR_PRELOAD_MARGIN);
    const nearN = y <= _SECTOR_PRELOAD_MARGIN;
    const nearS = y >= (mh - 1 - _SECTOR_PRELOAD_MARGIN);
    if (nearW) game.ensureNeighborSector(sx - 1, sy);
    if (nearE) game.ensureNeighborSector(sx + 1, sy);
    if (nearN) game.ensureNeighborSector(sx, sy - 1);
    if (nearS) game.ensureNeighborSector(sx, sy + 1);
    if (nearW && nearN) game.ensureNeighborSector(sx - 1, sy - 1);
    if (nearE && nearN) game.ensureNeighborSector(sx + 1, sy - 1);
    if (nearW && nearS) game.ensureNeighborSector(sx - 1, sy + 1);
    if (nearE && nearS) game.ensureNeighborSector(sx + 1, sy + 1);
}

Object.assign(Game, {
    reveal: function(px, py, radiusOverride = null) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state) return; 
        if(!this.state.explored) this.state.explored = {}; 
        
        // Tracker für entdeckte Orte auf der Weltkarte
        if(!this.state.discoveredPOIs) this.state.discoveredPOIs = {};
        
        const elev = (typeof window !== 'undefined' && window.TerrainSystem)
            ? window.TerrainSystem.getTacticalElevation(this.state, px, py)
            : { losBonus: 0 };
        let autoRadius = 3 + (elev.losBonus || 0);
        if (radiusOverride === null && typeof window !== 'undefined' && window.FlashlightSystem) {
            const inDun = (this.state.dungeonLevel || 0) > 0;
            const darkness = (!inDun && window.WorldTime && typeof window.WorldTime.getDarkness === 'function')
                ? window.WorldTime.getDarkness(this.state)
                : 0;
            const dayNightOn = !(window.PipSettings && window.PipSettings.get('dayNightLighting') === false);
            if ((inDun || darkness > 0.35) && dayNightOn) {
                const flSpec = window.FlashlightSystem.getSpec(this.state);
                const flBonus = Math.max(0, Math.floor((flSpec.nightRevealRadius || 5) - 4));
                autoRadius = Math.max(autoRadius, 3 + flBonus + (elev.losBonus || 0));
            }
        }
        const r = (typeof radiusOverride === 'number' && Number.isFinite(radiusOverride) && radiusOverride > 0)
            ? Math.min(24, Math.floor(radiusOverride))
            : autoRadius; 
        const sx = this.state.sector ? this.state.sector.x : 0;
        const sy = this.state.sector ? this.state.sector.y : 0;
        const sk = `${sx},${sy}`; 
        const w = this.MAP_W || 50;
        const h = this.MAP_H || 50;
        const size = w * h;
        const inCityHub = Boolean(window.TownHub && window.TownHub.isActive(this.state));
        const compactKey = inCityHub ? `city:${this.state.inCityHub}` : `s:${sk}`;
        const codec = window.ExploredCodec;
        const grid = codec.decodeGrid(this.state.explored[compactKey], size);
        let gridChanged = false;

        // Falls noch Altlast-Einzelkeys für diesen Sektor existieren, sofort mitverdichten.
        const prefix = `${sk}_`;
        if (!inCityHub) for (const key of Object.keys(this.state.explored)) {
            if (!key.startsWith(prefix)) continue;
            const coords = key.slice(prefix.length).split(',');
            if (coords.length === 2) {
                const lx = parseInt(coords[0], 10);
                const ly = parseInt(coords[1], 10);
                if (lx >= 0 && lx < w && ly >= 0 && ly < h) {
                    const idx = ly * w + lx;
                    const oldTile = this.state.explored[key];
                    if (grid[idx] === ' ' && typeof oldTile === 'string' && oldTile.length > 0) {
                        grid[idx] = oldTile[0];
                    }
                    delete this.state.explored[key];
                    gridChanged = true;
                }
            }
        }

        for(let y = py - r; y <= py + r; y++) {
            for(let x = px - r; x <= px + r; x++) {
                if(x >= 0 && x < w && y >= 0 && y < h) {
                    const tile = this.state.currentMap[y][x];
                    const idx = y * w + x;
                    
                    if (grid[idx] === ' ') {
                        grid[idx] = tile;
                        gridChanged = true;
                    }
                    
                    // Wenn es ein wichtiges Gebäude ist, in Liste eintragen
                    if (!inCityHub && ['V', 'C', 'O', 'Z', 'G', 'S', 'H', 'A', 'R', 'K'].includes(tile)) {
                        if (!this.state.discoveredPOIs[sk]) this.state.discoveredPOIs[sk] = [];
                        if (!this.state.discoveredPOIs[sk].includes(tile)) {
                            this.state.discoveredPOIs[sk].push(tile);
                            if (typeof UI !== 'undefined' && UI.log) {
                                const msg = tile === 'O' ? "Oase Neu-Arroyo auf Weltkarte verzeichnet!"
                                    : (tile === 'Z' ? "Stahl-Zitadelle auf Weltkarte verzeichnet!"
                                    : "Neuen Ort auf Weltkarte verzeichnet!");
                                UI.log(msg, "text-yellow-400 font-bold");
                            }
                            this.saveGame();
                        }
                    }
                }
            }
        }

        if (gridChanged) {
            this.state.explored[compactKey] = codec.encodeGrid(grid);
            codec.rev++;
        }
    },

    move: function(dx, dy) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (window.CoopInputGuard && window.CoopInputGuard.isLocked()) return;
        if(!this.state || this.state.isGameOver || this.state.view !== 'map' || this.state.inDialog) return;
        if(typeof UI !== 'undefined' && typeof UI.istBlockierendesOverlayOffen === 'function' && UI.istBlockierendesOverlayOffen()) return;
        const nx = this.state.player.x + dx; const ny = this.state.player.y + dy;

        if (window.TownHub && window.TownHub.isActive(this.state)) {
            const mw = this.MAP_W || 50;
            const mh = this.MAP_H || 50;
            if (nx < 0 || nx >= mw || ny < 0 || ny >= mh) return;
            const ct = this.state.currentMap[ny] && this.state.currentMap[ny][nx];
            if (ct === 'W') {
                window.TownHub.talkToCitizen(this, nx, ny);
                return;
            }
            if (['#', 't', 'T', '|', 'F', 'U', 'o', '~'].includes(ct)) {
                if (typeof UI !== 'undefined' && UI.shakeView) UI.shakeView();
                return;
            }
            this.state.player.x = nx;
            this.state.player.y = ny;
            if (dx === 1) this.state.player.rot = Math.PI / 2;
            if (dx === -1) this.state.player.rot = -Math.PI / 2;
            if (dy === 1) this.state.player.rot = Math.PI;
            if (dy === -1) this.state.player.rot = 0;
            this.reveal(nx, ny, this.state.inCityHub === 'ghost_city' ? 6 : 12);
            const pkCity = `${nx},${ny}`;
            if (this.state._cityPadCooldownKey && this.state._cityPadCooldownKey !== pkCity) {
                delete this.state._cityPadCooldownKey;
            }
            const padStation = window.TownHub.getPadStationAt(this.state, nx, ny);
            if (padStation && this.state._cityPadCooldownKey !== pkCity) {
                window.TownHub.triggerStation(this, padStation);
                return;
            }
            if (typeof UI !== 'undefined' && UI.update) UI.update();
            return;
        }
        
        if(nx < 0 || nx >= this.MAP_W || ny < 0 || ny >= this.MAP_H) { this.changeSector(nx, ny); return; }

        const t = this.state.currentMap[ny][nx]; const pk = `${nx},${ny}`;

        if(this.state.hiddenItems && this.state.hiddenItems[pk]) {
            this.addToInventory(this.state.hiddenItems[pk], 1);
            if(typeof UI !== 'undefined') UI.log(`Gefunden!`, "text-yellow-400 font-bold"); 
            if(typeof UI !== 'undefined' && UI.shakeView) UI.shakeView(); 
            delete this.state.hiddenItems[pk];
        }

        if(!this.state.dungeonLevel && (t === 'b' || t === 'p')) {
            if(typeof UI !== 'undefined' && UI.showWaterSource) UI.showWaterSource(nx, ny, t);
            return;
        }

        // NEU: Kisten-Logik ausgelagert (Boss-Truhe auf Endebene nutzt Memory)
        if (t === 'X') {
            const bossLevel = this.state.dungeonMaxLevel || 3;
            if ((this.state.dungeonLevel || 0) >= bossLevel) {
                 this.openChest(nx, ny); // Boss-Truhe im Dungeon (Memory)
            } else {
                 this.interactWithChest(nx, ny); // Standard Map-Truhe (Scaling + Minigames)
            }
            return;
        } 
        
        if (t === 'v') { this.descendDungeon(); return; }
        if (t === 'E' && (this.state.dungeonLevel || 0) > 0) {
            if (window.VaultNetwork && window.VaultNetwork.isNetworkVault(this.state) && window.VaultNetwork.onExitTile(this)) return;
            if (typeof UI !== 'undefined' && UI.log) UI.log("Dungeon verlassen.", "text-green-400");
            this.leaveCity();
            return;
        }

        if (t === 'M') {
            const creature = SectorCreatures.removeAt(this.state, nx, ny);
            const restoreTile = (creature && creature.underTile && creature.underTile !== 'M') ? creature.underTile : '.';
            this.state.currentMap[ny][nx] = restoreTile;
            if (restoreTile !== '.' && this.renderStaticMap) this.renderStaticMap();
            this.state.player.x = nx; this.state.player.y = ny;
            if(dx===1) this.state.player.rot=Math.PI/2; if(dx===-1) this.state.player.rot=-Math.PI/2;
            if(dy===1) this.state.player.rot=Math.PI; if(dy===-1) this.state.player.rot=0;
            this.reveal(nx, ny);
            this.startCombat(creature || undefined);
            return;
        }

        if (t === 'W') {
            if (typeof this.talkToWanderer === 'function') this.talkToWanderer(nx, ny);
            return;
        }

        const inDungeon = (this.state.dungeonLevel || 0) > 0;
        if (inDungeon && typeof window !== 'undefined' && window.DungeonMechanisms) {
            const lockedGate = window.DungeonMechanisms.getGateAt(this.state, nx, ny);
            if (lockedGate && !lockedGate.opened) {
                if (typeof UI !== 'undefined' && UI.shakeView) UI.shakeView();
                if (typeof UI !== 'undefined' && UI.log) {
                    UI.log('🔒 Abkürzungs-Schott verriegelt! Aktiviere die Sicherheits-Konsole (Kabel-Linie folgen).', 'text-amber-300 font-bold');
                }
                return;
            }
        }
        const blockedTiles = inDungeon
            ? ['#', 'U', 't', 'o', 'Y', '|', 'F', 'T', '^', '~']
            : ['#', 'U', 't', 'o', '|', 'F', 'T', '~'];
        if (blockedTiles.includes(t)) {
            if(this.state.hiddenItems && this.state.hiddenItems[pk]) { this.addToInventory(this.state.hiddenItems[pk], 1); delete this.state.hiddenItems[pk]; return; }
            if(typeof UI !== 'undefined' && UI.shakeView) UI.shakeView();
            if(['#', '^', '|'].includes(t) && this.spawnParticle) this.spawnParticle(nx, ny, 'rubble', 4);
            if(t === '~') {
                if(this.spawnParticle) this.spawnParticle(nx, ny, 'water', 4);
                const nowMs = Date.now();
                if (!this._lastWaterBlockLogAt || (nowMs - this._lastWaterBlockLogAt) > 2500) {
                    this._lastWaterBlockLogAt = nowMs;
                    if (typeof UI !== 'undefined' && UI.log) {
                        UI.log('🌊 Tiefes Wasser — nutze eine Brücke (+) zum Überqueren.', 'text-cyan-300');
                    }
                }
            }
            return;
        }
        
        if(this.spawnParticle) this.spawnParticle(this.state.player.x, this.state.player.y, t === '~' ? 'water' : 'dust', 3);

        this.state.player.x = nx; this.state.player.y = ny;
        
        if(dx===1) this.state.player.rot=Math.PI/2; if(dx===-1) this.state.player.rot=-Math.PI/2;
        if(dy===1) this.state.player.rot=Math.PI; if(dy===-1) this.state.player.rot=0;

        this.reveal(nx, ny);
        _preloadApproachedSectors(this, nx, ny);
        if (typeof window !== 'undefined' && window.TerrainSystem && !(this.state.dungeonLevel > 0)) {
            window.TerrainSystem.triggerEventAt(this, nx, ny);
            if (!this.state || this.state.isGameOver) return;
        }
        if (inDungeon && typeof window !== 'undefined' && window.DungeonMechanisms) {
            window.DungeonMechanisms.activateSwitch(this, nx, ny);
            if (!this.state || this.state.isGameOver) return;
            window.DungeonMechanisms.stepTurrets(this);
            if (!this.state || this.state.isGameOver) return;
        }
        if (inDungeon && typeof window !== 'undefined' && window.VaultNetwork && window.VaultNetwork.isNetworkVault(this.state)) {
            window.VaultNetwork.stepPlayer(this, nx, ny);
            if (!this.state || this.state.isGameOver) return;
        }
        if (window.CompanionExpeditions && typeof window.CompanionExpeditions.onStep === 'function') {
            window.CompanionExpeditions.onStep(this.state);
        }

        // Wandernde RAD-Wolken: ziehen und pruefen, ob der Spieler drinsteht
        // (world_air.js). Bewusst hier und nicht im Renderer - sonst haenge
        // die Strahlung an der Bildrate statt an den Zuegen.
        if(typeof this.tickRadWolken === 'function') this.tickRadWolken();
        if (!this.state || this.state.isGameOver) return;
        if (window.WorldWeather && typeof window.WorldWeather.tickStep === 'function') {
            window.WorldWeather.tickStep(this.state);
            if (!this.state || this.state.isGameOver) return;
        }
        if (typeof this.tickLivingWorld === 'function') this.tickLivingWorld();
        if (!this.state || this.state.isGameOver) return;
        if (window.WastelandRadio) {
            window.WastelandRadio.checkCachePickup(this.state);
            if (!this.state || this.state.isGameOver) return;
            if (window.PipAudio && typeof window.PipAudio.isRadioOn === 'function' && window.PipAudio.isRadioOn()) {
                window.WastelandRadio.broadcast(this.state, false);
            }
            if (!this.state || this.state.isGameOver) return;
            window.WastelandRadio.triggerCompanionChatter(this.state, 'walk');
            if (!this.state || this.state.isGameOver) return;
        }
        if (window.SectorEvents && !(this.state.dungeonLevel > 0)) {
            window.SectorEvents.tick(this.state);
            if (!this.state || this.state.isGameOver) return;
            if (window.SectorEvents.checkEntry(this.state)) return;
            if (!this.state || this.state.isGameOver) return;
        }

        if(typeof Network!=='undefined') Network.sendHeartbeat();
        if (!this.state || this.state.isGameOver) return;

        if (!(this.state.dungeonLevel > 0) && this.state.camp && this.state.camp.sector &&
            Number(this.state.camp.sector.x) === Number(this.state.sector.x) &&
            Number(this.state.camp.sector.y) === Number(this.state.sector.y) &&
            nx === Number(this.state.camp.x) && ny === Number(this.state.camp.y)) {
            if (typeof UI !== 'undefined' && typeof UI.switchView === 'function') {
                UI.switchView('camp');
            }
            return;
        }

        if(t==='V') { 
            if(typeof UI !== 'undefined' && typeof UI.enterVault === 'function') {
                UI.enterVault(); 
            } else {
                if(typeof UI !== 'undefined') UI.log("Vault 101 erreicht", "text-yellow-400");
            }
            return; 
        }
        
        if(t==='C') { this.enterCity('rusty_springs'); return; } 
        if(t==='O') { this.enterCity('new_arroyo'); return; }
        if(t==='Z') { this.enterCity('steel_citadel'); return; }
        if(t==='G') {
            this.enterGhostCity();
            return;
        }
        if(t==='Q') {
            if (window.StoryCampaign && typeof window.StoryCampaign.onEnterOverlordTile === 'function') {
                window.StoryCampaign.onEnterOverlordTile(this);
            } else {
                this.tryEnterDungeon('overlord');
            }
            return;
        }
        if(t==='S'||t==='H'||t==='A'||t==='R'||t==='K') { this.tryEnterDungeon(t==='S'?'market':(t==='H'?'cave':(t==='A'?'military':(t==='R'?'raider':'tower')))); return; }
        if(t==='N') {
            if(typeof this.updateQuestProgress === 'function') this.updateQuestProgress('caravan', 'any', 1);
            if(typeof UI !== 'undefined' && typeof UI.openCaravanTrader === 'function') {
                UI.openCaravanTrader(nx, ny);
            } else if(typeof UI !== 'undefined' && UI.log) {
                UI.log("Fahrender Karawanen-Händler getroffen!", "text-yellow-400");
            }
            return;
        }
        if (t === '!') {
            this.state.currentMap[ny][nx] = '.';
            if (!this.state.triggeredEvents) this.state.triggeredEvents = {};
            const evKey = `${this.state.sector.x},${this.state.sector.y}:${nx},${ny}`;
            this.state.triggeredEvents[evKey] = true;
            this.state.player.x = nx;
            this.state.player.y = ny;
            this.reveal(nx, ny);
            if (typeof this.renderStaticMap === 'function') this.renderStaticMap();
            if (window.WastelandEvents && typeof window.WastelandEvents.triggerRandom === 'function') {
                window.WastelandEvents.triggerRandom();
                return;
            }
        }

        if (!this.state.inCityHub && !this.state.inDialog && !this.state.isGameOver && this.state.view === 'map'
            && Array.isArray(this.state.monsters) && this.state.monsters.length > 0
            && typeof Combat !== 'undefined' && typeof Combat.canEngageAtRange === 'function'
            && typeof UI !== 'undefined' && typeof UI.askStartRangedCombat === 'function'
            && typeof document !== 'undefined' && document.body) {
            const wpnRange = Combat.getWeaponRange ? Combat.getWeaponRange() : 1;
            if (wpnRange > 1) {
                let candidate = null;
                let candidateEng = null;
                for (const m of this.state.monsters) {
                    if (!m) continue;
                    const d = Math.round(Math.hypot(m.x - nx, m.y - ny));
                    if (d > wpnRange + 2 || d <= 1) {
                        m._rangedPromptSuppressed = false;
                        continue;
                    }
                    if (m._rangedPromptSuppressed || candidate) continue;
                    const eng = Combat.canEngageAtRange(this.state, m, m.x, m.y);
                    if (eng && eng.ok && eng.dist >= 2) {
                        candidate = m;
                        candidateEng = eng;
                    }
                }
                if (candidate && candidateEng) {
                    candidate._rangedPromptSuppressed = true;
                    UI.askStartRangedCombat(candidate, candidate.x, candidate.y, candidateEng);
                }
            }
        }
        
        if(typeof UI !== 'undefined' && UI.update) UI.update();
    },

    changeSector: function(px, py) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state || this.state.isGameOver) return;
        let sx=this.state.sector.x, sy=this.state.sector.y; let newPx=px, newPy=py;
        if(py<0){sy--;newPy=this.MAP_H-1;newPx=this.state.player.x;} else if(py>=this.MAP_H){sy++;newPy=0;newPx=this.state.player.x;}
        if(px<0){sx--;newPx=this.MAP_W-1;newPy=this.state.player.y;} else if(px>=this.MAP_W){sx++;newPx=0;newPy=this.state.player.y;}
        
        if(sx<0||sx>=this.WORLD_W||sy<0||sy>=this.WORLD_H){
            if(typeof UI !== 'undefined') UI.log("Ende der Welt.", "text-red-500");
            return;
        }
        
        this.state.sector = {x:sx, y:sy}; 
        this.state.player.x = newPx; 
        this.state.player.y = newPy;
        this.loadSector(sx, sy); 
        this.state.player.x = newPx; 
        this.state.player.y = newPy;
        
        this.ensureWalkableSpawn();
        if (Array.isArray(this.state.currentMap) && this.state.currentMap[newPy]) {
            const entryT = this.state.currentMap[newPy][newPx];
            if (entryT === '~') this.state.currentMap[newPy][newPx] = '+';
            else if (['#', 't', 'U', 'o', '|', 'F', 'T', '^', 'Y'].includes(entryT)) this.state.currentMap[newPy][newPx] = '.';
        }
        SectorCreatures.clearEntryZone(this.state, newPx, newPy, 4);
        this.reveal(newPx, newPy, 7); 
        this.saveGame();
        if (window.SectorEvents && !(this.state.dungeonLevel > 0)) {
            window.SectorEvents.checkEntry(this.state);
            if (!this.state || this.state.isGameOver) return;
        }
        
        if(typeof this.updateQuestProgress === 'function') this.updateQuestProgress('visit', `${sx},${sy}`, 1);
        if (window.CityReputation && typeof window.CityReputation.onFactionOpProgress === 'function') {
            window.CityReputation.onFactionOpProgress('escort', 1, this.state);
        }
        const danger = (typeof WorldGen !== 'undefined' && typeof WorldGen.getSectorDanger === 'function')
            ? WorldGen.getSectorDanger(sx, sy)
            : null;
        if(typeof UI !== 'undefined') {
            if (danger) {
                UI.log(`Sektor [${sx},${sy}] · Gefahr: ${danger.label}`, danger.textClass || 'text-blue-400');
                if ((this.state.lvl || 1) < danger.minLvl) {
                    UI.log(`⚠ ACHTUNG: Starke Gegner (LVL ${danger.minLvl}–${danger.maxLvl}) in diesem Gebiet!`, 'text-red-400 font-bold');
                }
            } else {
                UI.log(`Sektor: ${sx},${sy}`, "text-blue-400");
            }
            if(typeof UI.update === 'function') UI.update();
            else if(typeof Navigation !== 'undefined' && Navigation.aktualisiere) Navigation.aktualisiere();
        } else if (typeof Navigation !== 'undefined' && Navigation.aktualisiere) {
            Navigation.aktualisiere();
        }
    },

    ensureWalkableSpawn: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(!this.state||!this.state.currentMap) return;
        
        const mw = this.MAP_W || 50;
        const mh = this.MAP_H || 50;
        if(this.state.player.x < 0 || this.state.player.x >= mw || 
           this.state.player.y < 0 || this.state.player.y >= mh) {
            this.state.player.x = Math.floor(mw / 2);
            this.state.player.y = Math.floor(mh / 2);
        }

        const inDungeon = (this.state.dungeonLevel || 0) > 0;
        const clearTiles = inDungeon ? ['^', 'Y', 't', '~', '#'] : ['#', 't', 'U', 'o', '|', 'F', 'T'];
        const px = this.state.player.x;
        const py = this.state.player.y;
        if (this.state.currentMap[py] && this.state.currentMap[py][px] === '~') {
            this.state.currentMap[py][px] = '+';
        }
        for(let dy=-1; dy<=1; dy++) for(let dx=-1; dx<=1; dx++) {
            const tx=px+dx, ty=py+dy;
            if(tx>=0&&tx<mw&&ty>=0&&ty<mh) {
                const t=this.state.currentMap[ty] && this.state.currentMap[ty][tx];
                if(clearTiles.includes(t)) this.state.currentMap[ty][tx] = '.';
            }
        }

        // In der Oberwelt garantieren, dass vom Spieler aus mindestens ein Sektor-Rand erreichbar ist
        // (verhindert endgültig jedes Feststecken in alten/neuen Ruinenringen, Flüssen oder Sektor-Taschen).
        if (!inDungeon && Array.isArray(this.state.currentMap)) {
            const map = this.state.currentMap;
            const isHardWall = (t) => ['#', 'U', 't', 'o', '|', 'F', 'T', '~'].includes(t);
            const size = mw * mh;
            const idx = (x, y) => y * mw + x;
            const seen = new Uint8Array(size);
            const q = [idx(px, py)];
            seen[idx(px, py)] = 1;
            let reachesEdge = false;
            const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
            for (let head = 0; head < q.length; head++) {
                const cur = q[head];
                const cx = cur % mw;
                const cy = (cur - cx) / mw;
                if (cx === 0 || cx === mw - 1 || cy === 0 || cy === mh - 1) {
                    reachesEdge = true;
                    break;
                }
                for (let d = 0; d < 4; d++) {
                    const nx = cx + dirs[d][0];
                    const ny = cy + dirs[d][1];
                    if (nx < 0 || nx >= mw || ny < 0 || ny >= mh) continue;
                    const nk = idx(nx, ny);
                    if (seen[nk]) continue;
                    const nt = map[ny] && map[ny][nx];
                    if (isHardWall(nt)) continue;
                    seen[nk] = 1;
                    q.push(nk);
                }
            }
            if (!reachesEdge) {
                const dist = new Int32Array(size).fill(1e9);
                const parent = new Int32Array(size).fill(-1);
                const pq = [idx(px, py)];
                dist[idx(px, py)] = 0;
                let edgeK = -1;
                while (pq.length > 0) {
                    let best = 0;
                    for (let i = 1; i < pq.length; i++) {
                        if (dist[pq[i]] < dist[pq[best]]) best = i;
                    }
                    const cur = pq[best];
                    pq[best] = pq[pq.length - 1];
                    pq.pop();
                    const cx = cur % mw;
                    const cy = (cur - cx) / mw;
                    if (cx === 0 || cx === mw - 1 || cy === 0 || cy === mh - 1) {
                        edgeK = cur;
                        break;
                    }
                    for (let d = 0; d < 4; d++) {
                        const nx = cx + dirs[d][0];
                        const ny = cy + dirs[d][1];
                        if (nx < 0 || nx >= mw || ny < 0 || ny >= mh) continue;
                        const nk = idx(nx, ny);
                        const nt = map[ny] && map[ny][nx];
                        const stepCost = isHardWall(nt) ? 10 : 1;
                        const nd = dist[cur] + stepCost;
                        if (nd < dist[nk]) {
                            dist[nk] = nd;
                            parent[nk] = cur;
                            pq.push(nk);
                        }
                    }
                }
                let cur = edgeK;
                while (cur !== -1) {
                    const cx = cur % mw;
                    const cy = (cur - cx) / mw;
                    const nt = map[cy] && map[cy][cx];
                    if (isHardWall(nt)) map[cy][cx] = (nt === '~') ? '+' : '.';
                    cur = parent[cur];
                }
            }
        }
    },

    loadSector: function(sx_in, sy_in) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        const sx=parseInt(sx_in), sy=parseInt(sy_in); const key=`${sx},${sy}`;
        if(this.state.worldSeed && typeof WorldGen!=='undefined') WorldGen.setSeed(this.state.worldSeed);
        
        if(!this.worldData[key]) {
            let biome='wasteland', map;
            const cached = (typeof window !== 'undefined' && window.WorldWorker && typeof window.WorldWorker.takeCachedSector === 'function')
                ? window.WorldWorker.takeCachedSector(this.state.worldSeed || (typeof WorldGen !== 'undefined' ? WorldGen._seed : 0), sx, sy)
                : null;
            if (cached && Array.isArray(cached.layout)) {
                biome = cached.biome || 'wasteland';
                map = cached.layout;
                if (typeof WorldGen !== 'undefined' && Array.isArray(cached.roads)) {
                    WorldGen.sectorRoads = WorldGen.sectorRoads || {};
                    WorldGen.sectorRoads[key] = cached.roads;
                }
            } else if(typeof WorldGen!=='undefined') {
                biome = WorldGen.getSectorBiome(sx, sy);
                map = WorldGen.createSector(this.MAP_W, this.MAP_H, sx, sy);
            } else map=Array(this.MAP_H).fill().map(()=>Array(this.MAP_W).fill('.'));
            this.worldData[key]={layout:map, biome:biome};
        }
        this.state.currentMap = this.worldData[key].layout;
        if (this.state.triggeredEvents && Array.isArray(this.state.currentMap)) {
            for (let ty = 0; ty < this.state.currentMap.length; ty++) {
                const row = this.state.currentMap[ty];
                if (!Array.isArray(row)) continue;
                for (let tx = 0; tx < row.length; tx++) {
                    if (row[tx] === '!' && this.state.triggeredEvents[`${sx},${sy}:${tx},${ty}`]) {
                        row[tx] = '.';
                    }
                }
            }
        }
        if (this.state.camp && this.state.camp.sector && Number(this.state.camp.sector.x) === sx && Number(this.state.camp.sector.y) === sy && Array.isArray(this.state.currentMap)) {
            for (let ty = 0; ty < this.state.currentMap.length; ty++) {
                const row = this.state.currentMap[ty];
                if (!Array.isArray(row)) continue;
                for (let tx = 0; tx < row.length; tx++) {
                    if (row[tx] === 'b' || row[tx] === 'p') row[tx] = '.';
                }
            }
        }
        // Einzelne reisende Welt-Karawane & Wanderer-Respawn-Cooldowns synchronisieren
        if (Array.isArray(this.state.currentMap)) {
            const nowMins = Number(this.state.worldMinutes) || 0;
            const cooldowns = this.state._npcRespawnCooldowns || {};
            const activeCaravan = (typeof WorldGen !== 'undefined' && typeof WorldGen.getActiveCaravanSector === 'function')
                ? WorldGen.getActiveCaravanSector(nowMins)
                : null;
            const caravanCoolingDown = nowMins < (Number(cooldowns.caravan) || 0);
            const caravanAllowedHere = !!(activeCaravan && activeCaravan.x === sx && activeCaravan.y === sy && !caravanCoolingDown);
            const wandererCoolingDown = nowMins < (Number(cooldowns[`wanderer_${sx}_${sy}`]) || 0);
            let hasCaravanOnMap = false;
            let hasWandererOnMap = false;
            for (let ty = 0; ty < this.state.currentMap.length; ty++) {
                const row = this.state.currentMap[ty];
                if (!Array.isArray(row)) continue;
                for (let tx = 0; tx < row.length; tx++) {
                    if (row[tx] === 'N') {
                        if (!caravanAllowedHere || hasCaravanOnMap) row[tx] = '.';
                        else hasCaravanOnMap = true;
                    } else if (row[tx] === 'W') {
                        if (wandererCoolingDown) row[tx] = '.';
                        else hasWandererOnMap = true;
                    }
                }
            }
            if (caravanAllowedHere && !hasCaravanOnMap && typeof WorldGen !== 'undefined' && typeof WorldGen.placeCaravanTrader === 'function') {
                const gates = (WorldGen.sectorRoads && WorldGen.sectorRoads[key]) ? WorldGen.sectorRoads[key] : ['N'];
                WorldGen.placeCaravanTrader(this.state.currentMap, sx, sy, gates);
            }
            if (!wandererCoolingDown && !hasWandererOnMap && Number(cooldowns[`wanderer_${sx}_${sy}`]) > 0 && typeof WorldGen !== 'undefined' && typeof WorldGen.placeWastelandWanderer === 'function') {
                if (this.state._npcRespawnCooldowns) delete this.state._npcRespawnCooldowns[`wanderer_${sx}_${sy}`];
                const gates = (WorldGen.sectorRoads && WorldGen.sectorRoads[key]) ? WorldGen.sectorRoads[key] : [];
                WorldGen.placeWastelandWanderer(this.state.currentMap, sx, sy, gates);
            }
        }
        if(typeof WorldGen !== 'undefined' && WorldGen.placeWaterSources) WorldGen.placeWaterSources(this.state.currentMap, sx, sy);
        if(!this.state.visitedSectors.includes(key)) this.state.visitedSectors.push(key);
        
        this.state.hiddenItems = {};
        if(Math.random() < 0.3) {
             let hx = Math.floor(Math.random()*this.MAP_W);
             let hy = Math.floor(Math.random()*this.MAP_H);
             if(['t','#'].includes(this.state.currentMap[hy][hx])) this.state.hiddenItems[`${hx},${hy}`] = 'screws';
        }

        let zn = "Ödland";
        const bd = this.worldData[key].biome;
        this.state.currentBiome = bd || 'wasteland';
        if(bd === 'forest') zn = "Verstrahlter Wald";
        if(bd === 'swamp') zn = "Todes-Sümpfe";
        if(bd === 'desert') zn = "Die Glühende See";
        if(bd === 'glassed_crater') zn = "Verglaste Krater-Zone";
        if(bd === 'flooded_valley') zn = "Überflutetes Industrie-Tal";
        if(bd === 'mountain') zn = "Felsengebirge";
        if(bd === 'city') zn = "Zerfallene Stadt";
        if(bd === 'jungle') zn = "Überwucherter Dschungel";
        if(typeof WorldGen !== 'undefined' && WorldGen.locations) {
            if (WorldGen.locations.city && WorldGen.locations.city.x === sx && WorldGen.locations.city.y === sy) zn = "Rusty Springs";
            else if (WorldGen.locations.oasis && WorldGen.locations.oasis.x === sx && WorldGen.locations.oasis.y === sy) zn = "Oase Neu-Arroyo";
            else if (WorldGen.locations.citadel && WorldGen.locations.citadel.x === sx && WorldGen.locations.citadel.y === sy) zn = "Stahl-Zitadelle";
            else if (WorldGen.locations.overlord && WorldGen.locations.overlord.x === sx && WorldGen.locations.overlord.y === sy) zn = "Overlord-Bunker";
        }
        this.state.zone = `${zn} (${sx},${sy})`; 
        this.state.sectorDanger = (typeof WorldGen !== 'undefined' && typeof WorldGen.getSectorDanger === 'function')
            ? WorldGen.getSectorDanger(sx, sy)
            : { minLvl: 1, maxLvl: 2, tier: 'NIEDRIG', shortLabel: 'LVL 1-2', label: 'NIEDRIG (LVL 1–2)', color: '#39ff14', textClass: 'text-[#39ff14]' };
        
        this.ensureWalkableSpawn(); 

        if (typeof window !== 'undefined' && window.TerrainSystem) {
            window.TerrainSystem.ensureSectorEvents(this.state);
        }

        // RAD-Wolken dieses Sektors aufbauen (world_air.js). Vorhandene
        // bleiben stehen, damit ein Wechsel hin und zurueck sie nicht neu
        // auswuerfelt.
        if(typeof this.baueRadWolken === 'function') this.baueRadWolken(bd);

        SectorCreatures.syncOverworldSector(this, sx, sy);

        if(this.renderStaticMap) this.renderStaticMap(); 
        this.reveal(this.state.player.x, this.state.player.y);
        if (typeof window !== 'undefined' && window.WorldWorker && typeof window.WorldWorker.prefetchAdjacentSectors === 'function' && (this.state.dungeonLevel || 0) <= 0) {
            const seed = this.state.worldSeed || (typeof WorldGen !== 'undefined' ? WorldGen._seed : 0);
            const campSec = this.state.camp && this.state.camp.sector ? this.state.camp.sector : null;
            window.WorldWorker.prefetchAdjacentSectors(seed, sx, sy, this.MAP_W, this.MAP_H, this.worldData, campSec);
        }
        _preloadApproachedSectors(this, this.state.player.x, this.state.player.y);
        if (typeof this.preloadAdjacentSectors === 'function') {
            this.preloadAdjacentSectors(sx, sy);
        }
    },

    ensureNeighborSector: function(sx_in, sy_in) {
        const sx = parseInt(sx_in, 10);
        const sy = parseInt(sy_in, 10);
        const ww = this.WORLD_W || 10;
        const wh = this.WORLD_H || 10;
        if (!Number.isInteger(sx) || !Number.isInteger(sy) || sx < 0 || sx >= ww || sy < 0 || sy >= wh) return null;
        if (!this.worldData) this.worldData = {};
        const key = `${sx},${sy}`;
        if (!this.worldData[key]) {
            if (this.state && this.state.worldSeed && typeof WorldGen !== 'undefined') {
                WorldGen.setSeed(this.state.worldSeed);
            }
            const mw = this.MAP_W || 50;
            const mh = this.MAP_H || 50;
            const biome = (typeof WorldGen !== 'undefined' && typeof WorldGen.getSectorBiome === 'function')
                ? WorldGen.getSectorBiome(sx, sy)
                : 'wasteland';
            const layout = (typeof WorldGen !== 'undefined' && typeof WorldGen.createSector === 'function')
                ? WorldGen.createSector(mw, mh, sx, sy)
                : Array(mh).fill().map(() => Array(mw).fill('.'));
            this.worldData[key] = { layout, biome };
        }
        return this.worldData[key];
    },

    preloadAdjacentSectors: function(sx_in, sy_in) {
        if (!this.state || (this.state.dungeonLevel || 0) > 0 || this.state.inCityHub) return;
        const sx = parseInt(sx_in, 10);
        const sy = parseInt(sy_in, 10);
        if (!Number.isInteger(sx) || !Number.isInteger(sy)) return;
        const ww = this.WORLD_W || 10;
        const wh = this.WORLD_H || 10;
        const queue = [];
        for (const [dx, dy] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]]) {
            const nx = sx + dx;
            const ny = sy + dy;
            if (nx < 0 || nx >= ww || ny < 0 || ny >= wh) continue;
            if (!this.worldData || !this.worldData[`${nx},${ny}`]) {
                queue.push([nx, ny]);
            }
        }
        if (!queue.length) return;
        const step = () => {
            if (!this.state || (this.state.dungeonLevel || 0) > 0 || this.state.inCityHub) return;
            const next = queue.shift();
            if (!next) return;
            this.ensureNeighborSector(next[0], next[1]);
            if (queue.length) setTimeout(step, 18);
        };
        if (typeof setTimeout === 'function') setTimeout(step, 32);
    },
    
    tryEnterDungeon: function(t){ if (window.CoopWalkActionGuard?.isBlocked()) return;const k=`${this.state.sector.x},${this.state.sector.y}_${t}`;const c=this.state.cooldowns?this.state.cooldowns[k]:0;if(c&&Date.now()<c){if(typeof UI!=='undefined')UI.showDungeonLocked(Math.ceil((c-Date.now())/60000));return;}if(typeof window!=='undefined'&&window.WorldWorker&&typeof window.WorldWorker.prefetchDungeonFloor==='function'&&this.state&&this.state.sector&&t){const tier1Seed=(this.state.sector.x+1)*131+(this.state.sector.y+1)*977+7919+String(t).charCodeAt(0)*37+997;window.WorldWorker.prefetchDungeonFloor({width:this.MAP_W,height:this.MAP_H,type:t,level:1,seed:tier1Seed,maxLevel:3});}if(typeof UI!=='undefined')UI.showDungeonWarning((tier=1)=>this.enterDungeon(t,1,tier), t);},
    enterDungeon: function(t,l=1,tier=null){ if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (window.VaultNetwork && window.VaultNetwork.isNetworkType(t)) {
            return window.VaultNetwork.enterVault(this, t, l);
        }
        const tiers = window.DungeonTiers || {
            getMaxLevel: (dt, tr = 1) => ((dt === 'military' || dt === 'tower') && Number(tr) >= 3) ? 5 : (((dt === 'military' || dt === 'tower') && Number(tr) === 2) ? 4 : 3),
            isUnlocked: (st) => {
                const done = (st && Array.isArray(st.completedQuests)) ? st.completedQuests : [];
                return done.includes('q_wasteland_legend') || done.includes('q_apex_predator');
            }
        };
        if(l===1){
            this.state.savedPosition={x:this.state.player.x,y:this.state.player.y};
            this.state.sectorExploredCache=JSON.parse(JSON.stringify(this.state.explored));
            const unlocked=tiers.isUnlocked(this.state);
            const chosenTier=((t==='military'||t==='tower')&&unlocked&&[1,2,3].includes(Number(tier)))?Number(tier):1;
            this.state.dungeonTier=chosenTier;
            this.state.dungeonMaxLevel=tiers.getMaxLevel(t,chosenTier);
        }
        const activeTier=this.state.dungeonTier||1;
        const maxL=this.state.dungeonMaxLevel||3;
        if(l===1||l>=maxL)this.state.dungeonBossDefeated=false;
        this.state.dungeonLevel=l;this.state.dungeonType=t;
        if(typeof WorldGen!=='undefined'){
            const dSeed=(this.state.sector.x+1)*131+(this.state.sector.y+1)*977+l*7919+t.charCodeAt(0)*37+activeTier*997;
            const workerHit=(typeof window!=='undefined'&&window.WorldWorker&&typeof window.WorldWorker.takeCachedDungeon==='function')
                ? window.WorldWorker.takeCachedDungeon(dSeed,t,l,maxL)
                : null;
            const d=(workerHit&&Array.isArray(workerHit.map)&&workerHit.map.length)
                ? workerHit
                : WorldGen.generateDungeonLayout(this.MAP_W,this.MAP_H,t,l,dSeed,maxL);
            this.state.currentMap=d.map;this.state.player.x=d.startX;this.state.player.y=d.startY;
            if(l<maxL){
                let hasStairs=false;for(let y=0;y<this.MAP_H;y++)for(let x=0;x<this.MAP_W;x++)if(this.state.currentMap[y][x]==='v')hasStairs=true;if(!hasStairs)for(let y=0;y<this.MAP_H;y++)for(let x=0;x<this.MAP_W;x++)if(this.state.currentMap[y][x]==='X')this.state.currentMap[y][x]='v';
                if(typeof window!=='undefined'&&window.WorldWorker&&typeof window.WorldWorker.prefetchDungeonFloor==='function'){
                    const nextSeed=(this.state.sector.x+1)*131+(this.state.sector.y+1)*977+(l+1)*7919+t.charCodeAt(0)*37+activeTier*997;
                    window.WorldWorker.prefetchDungeonFloor({width:this.MAP_W,height:this.MAP_H,type:t,level:l+1,seed:nextSeed,maxLevel:maxL});
                }
            }
        }
        const dungeonNames={market:'Supermarkt',cave:'Höhle',military:'Militärbunker',raider:'Raider-Lager',tower:'Funkturm',overlord:'Overlord-Bunker'};
        const tierLabel=activeTier===3?' [STUFE III]':(activeTier===2?' [STUFE II]':'');
        const depthLabel=maxL>3?` (Ebene ${l}/${maxL})`:` (Ebene ${l})`;
        this.state.zone=`${dungeonNames[t]||'Dungeon'}${tierLabel}${depthLabel}`;
        if (typeof window !== 'undefined' && window.DungeonMechanisms) {
            window.DungeonMechanisms.ensureLevelMechanisms(this.state);
        }
        SectorCreatures.syncDungeonCreatures(this);
        this.state.explored={};this.reveal(this.state.player.x,this.state.player.y);
        if(this.renderStaticMap)this.renderStaticMap();
        if(typeof UI!=='undefined'){UI.update();if(l===1&&UI.log)UI.log(`${dungeonNames[t]||'Dungeon'}${tierLabel}: Triff Gegner (rot) im Gang oder suche den Abstieg ▼ bis Ebene ${maxL}!`,'text-yellow-400');}
    },
    descendDungeon: function(){ if (window.CoopWalkActionGuard?.isBlocked()) return;if(window.VaultNetwork&&window.VaultNetwork.isNetworkVault(this.state)&&!window.VaultNetwork.canDescend(this.state))return;this.enterDungeon(this.state.dungeonType,this.state.dungeonLevel+1);if(typeof UI!=='undefined'){UI.shakeView();UI.log("Tiefer...","text-purple-400");}},
    openChest: function(x,y){ if (window.CoopWalkActionGuard?.isBlocked()) return;if(this.state)this.state._encounterTarget={x,y};if(typeof window.World3D!=='undefined'&&window.World3D.focusEncounter)window.World3D.focusEncounter(x,y);if(window.VaultNetwork&&window.VaultNetwork.isNetworkVault(this.state)){window.VaultNetwork.onChestInteract(this,x,y);return;}const targetBossLvl=this.state.dungeonMaxLevel||3;if(this.state.dungeonLevel>=targetBossLvl){if(!this.state.dungeonBossDefeated&&window.DungeonBosses&&typeof window.DungeonBosses.start==='function'){window.DungeonBosses.start();return;}if(typeof UI!=='undefined')UI.startMinigame('memory',()=>this.forceOpenChest(x,y));return;}this.forceOpenChest(x,y);},
    forceOpenChest: function(x,y){ if (window.CoopWalkActionGuard?.isBlocked()) return;this.state.currentMap[y][x]='B';if(this.renderStaticMap)this.renderStaticMap();const m=this.state.dungeonLevel||1;const tier=this.state.dungeonTier||1;const maxL=this.state.dungeonMaxLevel||3;const isFinal=m>=maxL;const capsReward=100*m*(isFinal&&tier>=2?tier:1);this.state.caps+=capsReward;this.addToInventory('legendary_part',isFinal&&tier>=3?2:1);if(Math.random()<0.5)this.addToInventory('stimpack',1);if(isFinal){if(!this.state.statsLog)this.state.statsLog={};this.state.statsLog.dungeonsCleared=(Number(this.state.statsLog.dungeonsCleared)||0)+1;if(window.WastelandChronicle){const dN={market:'Supermarkt',cave:'Höhle',military:'Militärbunker',raider:'Raider-Lager',tower:'Funkturm',overlord:'Overlord-Bunker'}[this.state.dungeonType]||'Dungeon';window.WastelandChronicle.record(this.state,'🏰',`Dungeon gecleared: ${dN}${tier>1?` (Stufe ${tier===3?'III':'II'})`:''}`);}}if(isFinal&&tier>=2){const endgameMods=['mod_suppressor','mod_cryo_coil','armor_mod_ceramic','armor_mod_exo_pack'].filter(id=>this.items&&this.items[id]);if(endgameMods.length){const pick=endgameMods[Math.floor(Math.random()*endgameMods.length)];this.addToInventory(pick,1);if(typeof UI!=='undefined'&&UI.log)UI.log(`🎁 STUFE-${tier===3?'III':'II'}-TRESOR: ${this.items[pick].name} erhalten!`,'text-amber-300 font-bold');}}if(typeof this.updateQuestProgress==='function'){this.updateQuestProgress('minigame','chest',1);this.updateQuestProgress('minigame_with_companion','chest',1);if(isFinal){this.updateQuestProgress('dungeon_clear','any',1);if(this.state.dungeonType)this.updateQuestProgress('dungeon_clear',this.state.dungeonType,1);}}if(window.CityReputation&&typeof window.CityReputation.onFactionOpProgress==='function')window.CityReputation.onFactionOpProgress('sabotage',1,this.state);if(isFinal&&this.state.dungeonType==='overlord'&&window.StoryCampaign&&typeof window.StoryCampaign.onOverlordVaultOpened==='function'){window.StoryCampaign.onOverlordVaultOpened(this,capsReward);return;}if(typeof UI!=='undefined')UI.showDungeonVictory(capsReward,m,tier);if(this._leaveTimer)clearTimeout(this._leaveTimer);this._leaveTimer=setTimeout(()=>{if(this.state)this.leaveCity();},4000);},
    leaveCity: function(){ if (window.CoopWalkActionGuard?.isBlocked()) return;if(!this.state)return;if(window.TownHub && window.TownHub.isActive(this.state)){window.TownHub.leaveHub(this);return;}const warImDungeon = (this.state.dungeonLevel || 0) > 0;this.state.view='map';this.state.dungeonLevel=0;this.state.dungeonTier=1;this.state.dungeonMaxLevel=3;if(this.state.vaultNetwork)this.state.vaultNetwork.active=null;if(warImDungeon && this.state.sectorExploredCache){this.state.explored=this.state.sectorExploredCache;delete this.state.sectorExploredCache;if(window.ExploredCodec)window.ExploredCodec.rev++;}if(this.state.savedPosition){this.state.player.x=this.state.savedPosition.x;this.state.player.y=this.state.savedPosition.y;this.state.savedPosition=null;}if(warImDungeon && this.state.sector && this.worldData && this.worldData[`${this.state.sector.x},${this.state.sector.y}`] && this.loadSector){if(!Array.isArray(this.state.visitedSectors))this.state.visitedSectors=[];this.loadSector(this.state.sector.x,this.state.sector.y);}if(typeof UI!=='undefined' && typeof UI.switchView==='function')Promise.resolve(UI.switchView('map')).then(()=>{if(this.renderStaticMap)this.renderStaticMap();}).catch(()=>{});},
    
    enterCity: function(cityId = 'rusty_springs') { if (window.CoopWalkActionGuard?.isBlocked()) return;
        const cid = cityId || 'rusty_springs';
        this.state.currentCityId = cid;
        this.state.savedPosition = { x: this.state.player.x, y: this.state.player.y };
        if (!this.state.visitedCities || typeof this.state.visitedCities !== 'object') this.state.visitedCities = {};
        this.state.visitedCities[cid] = true;
        const locMap = {
            rusty_springs: { key: 'city', poi: 'C' },
            new_arroyo: { key: 'oasis', poi: 'O' },
            steel_citadel: { key: 'citadel', poi: 'Z' }
        };
        const cfg = locMap[cid];
        const loc = cfg && typeof WorldGen !== 'undefined' && WorldGen.locations ? WorldGen.locations[cfg.key] : null;
        if (cfg && loc) {
            if (!this.state.discoveredPOIs || typeof this.state.discoveredPOIs !== 'object') this.state.discoveredPOIs = {};
            const sk = `${loc.x},${loc.y}`;
            if (!Array.isArray(this.state.discoveredPOIs[sk])) this.state.discoveredPOIs[sk] = [];
            if (!this.state.discoveredPOIs[sk].includes(cfg.poi)) this.state.discoveredPOIs[sk].push(cfg.poi);
        }
        const visitTarget = cid === 'rusty_springs' ? 'city' : cid;
        if(typeof this.updateQuestProgress === 'function') {
            this.updateQuestProgress('visit', visitTarget, 1);
            this.updateQuestProgress('city_visited', cid, 1);
        }
        if (!this.state._firstCityRep || typeof this.state._firstCityRep !== 'object') this.state._firstCityRep = {};
        if (!this.state._firstCityRep[cid]) {
            this.state._firstCityRep[cid] = true;
            if (window.CityReputation && typeof window.CityReputation.add === 'function') {
                window.CityReputation.add(this.state, cid, 10, 'Erstbesuch');
            }
        }
        if (window.WastelandRadio) window.WastelandRadio.triggerCompanionChatter(this.state, 'city', cid);
        const use3dTownHub = Boolean(typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled() && window.TownHub);
        const openCity = () => {
            if (use3dTownHub) {
                window.TownHub.enterHub(this, cid, { keepSavedPos: true });
                return;
            }
            this.state.view = 'city';
            this.saveGame();
            if(typeof UI !== 'undefined') UI.switchView('city').then(() => { if(UI.renderCity) UI.renderCity(cid); });
        };
        if (typeof UI !== 'undefined' && typeof UI.enterCityCinematic === 'function') {
            UI.enterCityCinematic(openCity, cid);
        } else {
            openCity();
        }
    },

    enterGhostCity: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state) return;
        this.state.savedPosition = { x: this.state.player.x, y: this.state.player.y };
        if (typeof this.updateQuestProgress === 'function') this.updateQuestProgress('visit', 'ghostTown', 1);
        if (typeof UI !== 'undefined' && UI.log && !this._ghostLogged) {
            this._ghostLogged = true;
            UI.log("Geisterstadt erreicht... Radioaktiver Nebel & Mutanten durchstreifen die Ruinen.", "text-purple-400 font-bold");
        }
        if (typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled() && window.TownHub) {
            window.TownHub.enterHub(this, 'ghost_city', { keepSavedPos: true });
            return;
        }
        this.state.view = 'ghost_city';
        this.saveGame();
        if (typeof UI !== 'undefined' && typeof UI.switchView === 'function') {
            UI.switchView('ghost_city');
        }
    },

    leaveGhostCity: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state) return;
        if (window.TownHub && window.TownHub.isActive(this.state)) {
            window.TownHub.leaveHub(this);
            return;
        }
        this.state.view = 'map';
        if (this.state.savedPosition) {
            this.state.player.x = this.state.savedPosition.x;
            this.state.player.y = this.state.savedPosition.y;
            this.state.savedPosition = null;
        }
        this.saveGame();
        if (typeof UI !== 'undefined' && typeof UI.switchView === 'function') {
            UI.switchView('map');
        }
    },

    runGhostCityTerminal: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state) return;
        if (this.state._ghostTerminalLvl === this.state.lvl) {
            if (typeof UI !== 'undefined' && UI.log) UI.log('Das Relais-Terminal wurde für diese Stufe bereits entschlüsselt.', 'text-purple-300');
            return;
        }
        const onWin = () => {
            this.state._ghostTerminalLvl = this.state.lvl;
            this.state.caps = (this.state.caps || 0) + 95;
            if (typeof this.gainExp === 'function') this.gainExp(120);
            if (typeof this.safeGiveItem === 'function') {
                this.safeGiveItem('circuit', 2);
                if (!this.state._ghostTerminalFirst) {
                    this.state._ghostTerminalFirst = true;
                    this.safeGiveItem('stealth_boy', 1);
                    this.safeGiveItem('unique_tundra_helm', 1);
                    if (typeof UI !== 'undefined' && UI.log) UI.log('🌟 UNIKAT GEFUNDEN: Späher-Helm MK-II ★!', 'text-yellow-300 font-bold');
                }
            }
            if (typeof this.updateQuestProgress === 'function') {
                this.updateQuestProgress('ghost_action', 'terminal', 1);
                this.updateQuestProgress('minigame_with_companion', 'chest', 1);
            }
            this.saveGame();
            if (typeof UI !== 'undefined') {
                if (UI.log) UI.log('💻 Stimmen-Terminal gehackt! +95 KK, +120 XP, +2× Schaltkreis!', 'text-purple-300 font-bold');
                if (this.state.inCityHub === 'ghost_city' && window.TownHub) window.TownHub.returnToHub(this);
                else if (typeof UI.switchView === 'function') UI.switchView('ghost_city');
            }
        };
        const onFail = () => {
            if (typeof UI !== 'undefined') {
                if (UI.log) UI.log('⚡ Terminal-Sperre ausgelöst! Versuche es erneut.', 'text-red-400');
                if (this.state.inCityHub === 'ghost_city' && window.TownHub) window.TownHub.returnToHub(this);
                else if (typeof UI.switchView === 'function') UI.switchView('ghost_city');
            }
        };
        if (typeof UI !== 'undefined' && typeof UI.startMinigame === 'function') {
            UI.startMinigame('hacking', onWin, onFail, 5);
        } else {
            onWin();
        }
    },

    lootGhostCityLocker: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state) return;
        if (this.state._ghostLockerLvl === this.state.lvl) {
            if (typeof UI !== 'undefined' && UI.log) UI.log('Die Schließfächer in diesem Block wurden für diese Stufe bereits geplündert.', 'text-purple-300');
            return;
        }
        const onWin = () => {
            this.state._ghostLockerLvl = this.state.lvl;
            this.state.caps = (this.state.caps || 0) + 60;
            if (typeof this.gainExp === 'function') this.gainExp(80);
            if (typeof this.safeGiveItem === 'function') {
                this.safeGiveItem('radaway', 1);
                this.safeGiveItem('nuclear_mat', 1);
                this.safeGiveItem('ammo_10mm', 12);
            }
            if (typeof this.updateQuestProgress === 'function') {
                this.updateQuestProgress('minigame_with_companion', 'chest', 1);
            }
            this.saveGame();
            if (typeof UI !== 'undefined') {
                if (UI.log) UI.log('🔓 Geisterstadt-Schließfach geknackt! +60 KK, +1× RadAway, +1× Nukleares Material, +12× 10mm!', 'text-[#39ff14] font-bold');
                if (this.state.inCityHub === 'ghost_city' && window.TownHub) window.TownHub.returnToHub(this);
                else if (typeof UI.switchView === 'function') UI.switchView('ghost_city');
            }
        };
        const onFail = () => {
            if (typeof UI !== 'undefined') {
                if (UI.log) UI.log('Dietrich abgebrochen! Versuche es erneut.', 'text-yellow-400');
                if (this.state.inCityHub === 'ghost_city' && window.TownHub) window.TownHub.returnToHub(this);
                else if (typeof UI.switchView === 'function') UI.switchView('ghost_city');
            }
        };
        if (typeof UI !== 'undefined' && typeof UI.startMinigame === 'function') {
            UI.startMinigame('lockpicking', onWin, onFail, 5);
        } else {
            onWin();
        }
    },

    talkToWanderer: function(tx, ty) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state) return;
        const wKey = `${this.state.sector?.x || 0},${this.state.sector?.y || 0}:${tx},${ty}`;
        const talked = this.state._talkedWanderers || {};
        if (talked[wKey] && talked[wKey + '_rumor'] && talked[wKey + '_trade']) {
            if (window.NpcDeparture && typeof window.NpcDeparture.start === 'function') {
                window.NpcDeparture.start(tx, ty, 'W', { reason: 'exhausted' });
            }
            return;
        }
        if (typeof UI !== 'undefined' && typeof UI.showWandererEncounter === 'function') {
            this.state._encounterTarget = { x: tx, y: ty };
            if (typeof window.World3D !== 'undefined' && window.World3D.focusEncounter) window.World3D.focusEncounter(tx, ty);
            UI.showWandererEncounter(tx, ty);
            return;
        }
        this.state.caps = (this.state.caps || 0) + 10;
        if (typeof UI !== 'undefined' && UI.log) UI.log('Ödland-Wanderer grüßt dich (+10 KK).', 'text-cyan-300');
        this.saveGame();
    },

    isCaravanRouteUnlocked: function(targetCityId) {
        if (!this.state || !targetCityId) return false;
        if ((this.state.currentCityId || 'rusty_springs') === targetCityId) return true;
        if (this.state.visitedCities && this.state.visitedCities[targetCityId]) return true;
        if (this.state._firstCityRep && this.state._firstCityRep[targetCityId]) return true;
        const locMap = {
            rusty_springs: { key: 'city', poi: 'C' },
            new_arroyo: { key: 'oasis', poi: 'O' },
            steel_citadel: { key: 'citadel', poi: 'Z' }
        };
        const cfg = locMap[targetCityId];
        const loc = cfg && typeof WorldGen !== 'undefined' && WorldGen.locations ? WorldGen.locations[cfg.key] : null;
        if (cfg && loc && this.state.discoveredPOIs && typeof this.state.discoveredPOIs === 'object') {
            const pois = this.state.discoveredPOIs[`${loc.x},${loc.y}`];
            if (Array.isArray(pois) && pois.includes(cfg.poi)) return true;
        }
        return false;
    },

    getCaravanTravelCost: function(targetCityId, fromCityId = null) {
        if (!this.state || !targetCityId) return 150;
        const free = window.CityReputation && typeof window.CityReputation.isFreeTravel === 'function'
            ? window.CityReputation.isFreeTravel(this.state, targetCityId)
            : false;
        if (free) return 0;
        const locMap = {
            rusty_springs: 'city',
            new_arroyo: 'oasis',
            steel_citadel: 'citadel'
        };
        const locs = typeof WorldGen !== 'undefined' && WorldGen.locations ? WorldGen.locations : {};
        const fromId = fromCityId || this.state.currentCityId || 'rusty_springs';
        const fromLoc = locs[locMap[fromId]] || this.state.sector;
        const toLoc = locs[locMap[targetCityId]];
        const dist = (fromLoc && toLoc && Number.isFinite(fromLoc.x) && Number.isFinite(toLoc.x))
            ? Math.max(1, Math.abs(fromLoc.x - toLoc.x) + Math.abs(fromLoc.y - toLoc.y))
            : 5;
        let cost = Math.max(120, Math.round((80 + dist * 15) / 10) * 10);
        const repFactor = window.CityReputation && typeof window.CityReputation.getServiceDiscount === 'function'
            ? window.CityReputation.getServiceDiscount(this.state, targetCityId)
            : 1.0;
        const caravanLvl = typeof this.getPerkLevel === 'function' ? this.getPerkLevel('caravan_favorite') : 0;
        const perkFactor = Math.max(0.85, 1 - caravanLvl * 0.05);
        const hcFactor = this.state.hardcoreMode ? 1.2 : 1.0;
        cost = Math.round((cost * repFactor * perkFactor * hcFactor) / 5) * 5;
        return Math.max(100, cost);
    },

    travelBetweenCities: function(targetCityId) { if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (!this.state || !targetCityId || targetCityId === (this.state.currentCityId || 'rusty_springs')) return false;
        const locMap = {
            rusty_springs: { key: 'city', poi: 'C', name: 'Rusty Springs' },
            new_arroyo: { key: 'oasis', poi: 'O', name: 'Oase Neu-Arroyo' },
            steel_citadel: { key: 'citadel', poi: 'Z', name: 'Stahl-Zitadelle' }
        };
        const cfg = locMap[targetCityId];
        const loc = cfg && typeof WorldGen !== 'undefined' && WorldGen.locations ? WorldGen.locations[cfg.key] : null;
        if (!cfg || !loc) return false;
        if (!this.isCaravanRouteUnlocked(targetCityId)) {
            if (typeof UI !== 'undefined' && UI.log) {
                UI.log(`Route nach ${cfg.name} ist noch gesperrt – besuche die Stadt zuerst persönlich im Ödland!`, 'text-yellow-300 font-bold');
            }
            return false;
        }
        const cost = this.getCaravanTravelCost(targetCityId);
        if (cost > 0 && (this.state.caps || 0) < cost) {
            if (typeof UI !== 'undefined' && UI.log) UI.log(`Karawanen-Passage nach ${cfg.name} kostet ${cost} KK!`, 'text-red-400');
            return false;
        }
        this.state.caps -= cost;
        this.state.sector = { x: loc.x, y: loc.y };
        if (typeof this.loadSector === 'function') this.loadSector(loc.x, loc.y);
        this.state.player.x = 25;
        this.state.player.y = 22;
        if (typeof this.ensureWalkableSpawn === 'function') this.ensureWalkableSpawn();
        if (typeof this.reveal === 'function') this.reveal(25, 22);
        this.state.currentCityId = targetCityId;
        this.state.savedPosition = { x: 25, y: 22 };
        if (!this.state.visitedCities || typeof this.state.visitedCities !== 'object') this.state.visitedCities = {};
        this.state.visitedCities[targetCityId] = true;
        const visitTarget = targetCityId === 'rusty_springs' ? 'city' : targetCityId;
        if (typeof this.updateQuestProgress === 'function') this.updateQuestProgress('visit', visitTarget, 1);
        const use3dTownHub = Boolean(typeof window !== 'undefined' && window.World3D && typeof window.World3D.isEnabled === 'function' && window.World3D.isEnabled() && window.TownHub);
        if (use3dTownHub) {
            delete this.state.sectorExploredCache;
            delete this.state.inCityHub;
            if (typeof UI !== 'undefined' && UI.log) {
                UI.log(`Karawanen-Reise nach ${cfg.name} abgeschlossen (${cost > 0 ? `-${cost} KK` : 'GRATIS ★'}).`, 'text-yellow-300 font-bold');
            }
            window.TownHub.enterHub(this, targetCityId, { keepSavedPos: true });
            return true;
        }
        this.state.view = 'city';
        if (typeof Game.saveGame === 'function') Game.saveGame();
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`Karawanen-Reise nach ${cfg.name} abgeschlossen (${cost > 0 ? `-${cost} KK` : 'GRATIS ★'}).`, 'text-yellow-300 font-bold');
            if (UI.renderCity) UI.renderCity(targetCityId);
            if (UI.update) UI.update();
        }
        return true;
    },

    tickLivingWorld: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state || this.state.inDialog || !Array.isArray(this.state.currentMap)) return;
        const inDungeon = (this.state.dungeonLevel || 0) > 0;
        if (!inDungeon && window.NpcDeparture && typeof window.NpcDeparture.stepAll === 'function') {
            window.NpcDeparture.stepAll();
        }
        this.state._livingTick = (this.state._livingTick || 0) + 1;

        if (typeof window !== 'undefined' && window.TownHub && window.TownHub.isActive(this.state)) {
            if (this.state._livingTick % 2 === 0 && typeof window.TownHub.stepPatrols === 'function') {
                window.TownHub.stepPatrols(this);
            }
            return;
        }

        // Lebende Sektor- & Dungeon-Kreaturen bewegen sich selbstständig
        SectorCreatures.stepCreatures(this, 'turn');
        if (inDungeon) return;

        if (this.state._livingTick % 3 !== 0) return;

        const map = this.state.currentMap;
        const h = map.length, w = map[0] ? map[0].length : 0;
        if (!h || !w || !this.state.player) return;
        const px = this.state.player.x, py = this.state.player.y;
        const walkable = ['.', ',', '_', ';', '"', '='];
        const dirs = [[1,0],[-1,0],[0,1],[0,-1]];
        const departingSet = new Set(
            Array.isArray(this.state._departingNPCs)
                ? this.state._departingNPCs.map(d => `${d.x},${d.y}`)
                : []
        );
        const moved = [];

        for (let y = 2; y < h - 2; y++) {
            for (let x = 2; x < w - 2; x++) {
                const ch = map[y][x];
                if (ch !== 'W' && ch !== 'N') continue;
                if (departingSet.has(`${x},${y}`)) continue;
                const dist = Math.abs(x - px) + Math.abs(y - py);
                if (dist <= 2) continue;
                if (Math.random() > 0.65) continue;
                const [dx, dy] = dirs[Math.floor(Math.random() * dirs.length)];
                const nx = x + dx, ny = y + dy;
                if (nx <= 1 || nx >= w - 2 || ny <= 1 || ny >= h - 2) continue;
                if (nx === px && ny === py) continue;
                if (!walkable.includes(map[ny][nx])) continue;
                moved.push({ x, y, nx, ny, ch });
            }
        }
        if (moved.length === 0) return;
        const usedDest = new Set();
        let anyChanged = false;
        for (const m of moved) {
            const dk = `${m.nx},${m.ny}`;
            if (usedDest.has(dk) || map[m.y][m.x] !== m.ch || !walkable.includes(map[m.ny][m.nx])) continue;
            usedDest.add(dk);
            map[m.ny][m.nx] = m.ch;
            map[m.y][m.x] = '.';
            anyChanged = true;
        }
        if (anyChanged && this.renderStaticMap) this.renderStaticMap();
    },

    // ==========================================
    // NEU: SCALING CHESTS & MINIGAMES LOGIK
    // ==========================================

    interactWithChest: function(x, y) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(this.state.inDialog) return;
        this.state.inDialog = true; 
        
        // Truhentyp auswürfeln: Dietrich, Bombe, Terminal, Schaltkreis oder Zahlenschloss.
        // Terminals erscheinen ab Dungeon-Ebene 2, in Militärbunkern/Funktürmen
        // ab Ebene 1 sowie in Stadt-Ruinen; Schaltkästen in Bunker/Funkturm,
        // Zahlenschlösser in Supermärkten & Stadtruinen.
        const typWurf = Math.random();
        const istTerminalUmgebung = (this.state.dungeonLevel || 0) >= 2 ||
            ['military', 'tower'].includes(this.state.dungeonType) ||
            this.state.currentBiome === 'city';
        const istWiringUmgebung = ['military', 'tower'].includes(this.state.dungeonType);
        const istSafeUmgebung = this.state.dungeonType === 'market' || this.state.currentBiome === 'city';
        const istTerminal = istTerminalUmgebung && typWurf < 0.25;
        const istWiring = !istTerminal && istWiringUmgebung && typWurf >= 0.25 && typWurf < 0.48;
        const istSafe = !istTerminal && !istWiring && istSafeUmgebung && typWurf >= 0.25 && typWurf < 0.48;
        const isBomb = !istTerminal && !istWiring && !istSafe && typWurf >= 0.7;
        const diff = Math.max(1, Math.min(10, Math.floor(this.state.lvl / 5) + 1));
        
        const onSuccess = () => {
            this.state.inDialog = false;
            this.state.currentMap[y][x] = '.'; 
            if(this.renderStaticMap) this.renderStaticMap();
            
            const loot = this.generateScaledLoot(this.state.lvl);
            let lootMsg = "Du hast die Truhe geplündert!<br><br><div class='text-left inline-block mt-2'>";
            
            loot.forEach(item => {
                this.safeGiveItem(item.id, item.count); 
                const itemName = this.items[item.id] ? this.items[item.id].name : item.id.toUpperCase();
                lootMsg += `<span class="text-yellow-400 font-bold font-mono">> + ${item.count}x ${itemName}</span><br>`;
            });
            if (window.SpecialAmmo && typeof window.SpecialAmmo.getNextLocked === 'function') {
                const lockedKind = window.SpecialAmmo.getNextLocked(this.state);
                const bpChance = ((this.state.dungeonLevel || 0) > 0 || this.state.currentBiome === 'city') ? 0.35 : 0.20;
                if (lockedKind && Math.random() < bpChance) {
                    const bpRes = window.SpecialAmmo.unlockBlueprint(this.state, lockedKind, 'Tresor-Truhe');
                    if (bpRes && bpRes.unlockedNow && bpRes.spec) {
                        lootMsg += `<span class="text-amber-300 font-bold font-mono">> 📜 BAUPLAN ENTDECKT: ${bpRes.spec.icon} ${bpRes.spec.name}</span><br>`;
                    }
                }
            }
            lootMsg += "</div>";
            
            if(typeof UI !== 'undefined' && UI.showInfoDialog) {
                UI.showInfoDialog("TRUHE GEÖFFNET", lootMsg);
            }
            if (window.CityReputation && typeof window.CityReputation.onFactionOpProgress === 'function') {
                window.CityReputation.onFactionOpProgress('sabotage', 1, this.state);
            }
            if(typeof this.updateQuestProgress === 'function') {
                this.updateQuestProgress('minigame', 'chest', 1);
                this.updateQuestProgress('minigame_with_companion', 'chest', 1);
            }
            
            this.saveGame();
            if(this.draw) this.draw();
            if(typeof UI !== 'undefined' && UI.update) UI.update();
        };
        
        const onFail = () => {
            this.state.inDialog = false;
            this.state.currentMap[y][x] = '.'; 
            if(this.renderStaticMap) this.renderStaticMap();
            
            if(isBomb) {
                const dmg = 15 + (this.state.lvl * 3);
                this.state.hp -= dmg;
                if(typeof UI !== 'undefined' && UI.showInfoDialog) {
                    UI.showInfoDialog("💥 BOOOM! 💥", `Du hast den Zünder ausgelöst! Die Kiste ist explodiert und der Loot vernichtet.<br><br>Du verlierst <span class="text-red-500 font-bold">${dmg} TP</span>.`);
                }
                if(this.state.hp <= 0) {
                    this.state.hp = 0;
                    this.state.isGameOver = true;
                    this.state.deathCause = 'Fallen-Explosion an Truhe';
                    if (window.WastelandChronicle) window.WastelandChronicle.record(this.state, '💀', this.state.deathCause);
                    if(typeof UI !== 'undefined' && UI.showGameOver) UI.showGameOver(this.state.deathCause);
                }
            } else if (istTerminal) {
                if(typeof UI !== 'undefined' && UI.showInfoDialog) {
                    UI.showInfoDialog("ZUGRIFF VERWEIGERT", "Das Terminal hat sich gesperrt. Die Truhe bleibt zu.");
                }
            } else if (istWiring) {
                const shock = 8;
                this.state.hp = Math.max(1, (this.state.hp || 1) - shock);
                if(typeof UI !== 'undefined' && UI.showInfoDialog) {
                    UI.showInfoDialog("⚡ KURZSCHLUSS!", `Der Schaltkasten ist durchgebrannt (-${shock} TP). Die Sperre verriegelt dauerhaft.`);
                }
            } else if (istSafe) {
                if(typeof UI !== 'undefined' && UI.showInfoDialog) {
                    UI.showInfoDialog("TRESOR VERRIEGELT", "Nach zu vielen Fehlversuchen blockiert die Stahlwalze dauerhaft.");
                }
            } else {
                if(typeof UI !== 'undefined' && UI.showInfoDialog) {
                    UI.showInfoDialog("VERKLEMMT", "Dein Dietrich ist abgebrochen und das Schloss hat sich für immer verklemmt. Die Truhe lässt sich nicht mehr öffnen.");
                }
            }
            
            this.saveGame();
            if(this.draw) this.draw();
            if(typeof UI !== 'undefined' && UI.update) UI.update();
        };

        // Das Minispiel heißt 'defusal', nicht 'bomb'. Unter dem falschen
        // Schlüssel brach startMinigame still ab: kein Rückruf, keine Meldung,
        // und state.inDialog blieb auf true - danach reagierte keine Truhe
        // mehr (docs/BALANCE_BEFUNDE.md, B2).
        const typ = istTerminal ? 'hacking' : (istWiring ? 'wiring' : (istSafe ? 'safecracker' : (isBomb ? 'defusal' : 'lockpicking')));

        if(typeof UI !== 'undefined' && UI.startMinigame && UI.hasMinigame && UI.hasMinigame(typ)) {
            UI.startMinigame(typ, onSuccess, onFail, diff);
        } else if(typeof UI !== 'undefined' && UI.startMinigame && !UI.hasMinigame) {
            UI.startMinigame(typ, onSuccess, onFail, diff);
        } else {
            // Kein passendes Minispiel verfügbar: die Truhe darf nicht stumm
            // verschwinden, dann lieber direkt öffnen.
            this.state.inDialog = false;
            onSuccess();
        }
    },

    generateScaledLoot: function(playerLevel) {
        const loot = [];
        
        let capsAmount = Math.floor(Math.random() * 20 * playerLevel) + 15;
        if (this.state && this.state.hardcoreMode) capsAmount = Math.max(5, Math.floor(capsAmount * 0.8));
        loot.push({ id: 'caps', count: capsAmount });
        
        if(Math.random() > 0.2) {
            const ammoAmount = Math.floor(Math.random() * 5 * playerLevel) + 5;
            loot.push({ id: 'ammo', count: ammoAmount });
        }
        
        if(Math.random() > 0.5) {
            loot.push({ id: 'stimpack', count: Math.random() > 0.8 ? 2 : 1 });
        }
        
        if(this.items) {
            const possibleEquip = Object.values(this.items).filter(item => 
                (item.type === 'weapon' || item.type === 'body' || item.type === 'head' || item.type === 'legs') && 
                (item.lvlReq || 1) <= playerLevel && 
                (item.lvlReq || 1) >= Math.max(1, playerLevel - 5)
            );
            
            if(possibleEquip.length > 0 && Math.random() > 0.6) {
                const randomEquip = possibleEquip[Math.floor(Math.random() * possibleEquip.length)];
                loot.push({ id: randomEquip.id, count: 1 });
            } else if (Math.random() < 0.2) {
                loot.push({ id: 'clipboard', count: 1 });
            } else if (Math.random() < 0.25) {
                loot.push({ id: Math.random() < 0.5 ? 'tin_can' : 'plastic', count: Math.floor(Math.random() * 2) + 1 });
            } else if (Math.random() > 0.2) {
                loot.push({ id: 'junk_metal', count: Math.floor(Math.random() * 4) + 1 });
            }
        }
        
        return loot;
    },

    safeGiveItem: function(id, count) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(id === 'caps') {
            this.state.caps = (this.state.caps || 0) + count;
            return;
        }
        
        if (typeof this.addToInventory === 'function') {
            this.addToInventory(id, count);
        } else if (typeof this.giveItem === 'function') {
            this.giveItem(id, count);
        } else {
            if(!this.state.inventory) this.state.inventory = [];
            let item = this.state.inventory.find(i => i.id === id);
            if(item) item.count += count;
            else this.state.inventory.push({id: id, count: count});
        }
    }
});

window.DungeonTiers = {
    getMaxLevel: function(type, tier = 1) {
        if ((type === 'military' || type === 'tower') && Number(tier) >= 3) return 5;
        if ((type === 'military' || type === 'tower') && Number(tier) === 2) return 4;
        return 3;
    },
    isUnlocked: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const done = (s && Array.isArray(s.completedQuests)) ? s.completedQuests : [];
        return done.includes('q_wasteland_legend') || done.includes('q_apex_predator');
    }
};

window.NpcDeparture = {
    _timer: null,

    getCooldownMinutes: function(tileChar) {
        if (tileChar === 'N') {
            return 360 + Math.floor(Math.random() * 480); // 6–14 Spielstunden
        }
        return 240 + Math.floor(Math.random() * 480); // 4–12 Spielstunden (variierend)
    },

    start: function(tx, ty, tileChar = 'W', opts = {}) {
        if (window.CoopWalkActionGuard?.isBlocked()) return false;
        if (typeof Game === 'undefined' || !Game.state || !Array.isArray(Game.state.currentMap)) return false;
        if ((Game.state.dungeonLevel || 0) > 0) return false;
        const map = Game.state.currentMap;
        const h = map.length, w = map[0] ? map[0].length : 0;
        const sx = Number(Game.state.sector?.x || 0);
        const sy = Number(Game.state.sector?.y || 0);
        const sectorKey = `${sx},${sy}`;
        const x = Math.max(0, Math.min(w - 1, Number(tx) || 0));
        const y = Math.max(0, Math.min(h - 1, Number(ty) || 0));

        if (!Game.state._npcRespawnCooldowns || typeof Game.state._npcRespawnCooldowns !== 'object') {
            Game.state._npcRespawnCooldowns = {};
        }
        const nowMins = Number(Game.state.worldMinutes) || 0;
        const cdMins = Number(opts.cooldownMinutes) > 0 ? Number(opts.cooldownMinutes) : this.getCooldownMinutes(tileChar);
        const cdKey = tileChar === 'N' ? 'caravan' : `wanderer_${sx}_${sy}`;
        Game.state._npcRespawnCooldowns[cdKey] = nowMins + cdMins;

        if (!Array.isArray(Game.state._departingNPCs)) Game.state._departingNPCs = [];
        const existing = Game.state._departingNPCs.find(d => d.sectorKey === sectorKey && d.x === x && d.y === y && d.ch === tileChar);
        if (!existing) {
            const px = Game.state.player ? Game.state.player.x : Math.floor(w / 2);
            const py = Game.state.player ? Game.state.player.y : Math.floor(h / 2);
            // Wähle Ausweg weg vom Spieler zum nächstgelegenen Kartenrand
            const dists = [
                { dir: [-1, 0], d: x + (px > x ? 0 : 8) },
                { dir: [1, 0], d: (w - 1 - x) + (px < x ? 0 : 8) },
                { dir: [0, -1], d: y + (py > y ? 0 : 8) },
                { dir: [0, 1], d: (h - 1 - y) + (py < y ? 0 : 8) }
            ].sort((a, b) => a.d - b.d);

            Game.state._departingNPCs.push({
                sectorKey,
                x,
                y,
                ch: tileChar,
                under: '.',
                exitDir: dists[0].dir,
                steps: 0
            });
            if (map[y] && map[y][x] !== tileChar) {
                map[y][x] = tileChar;
            }
        }

        if (typeof UI !== 'undefined' && UI.log) {
            const label = tileChar === 'N' ? 'Die Karawane packt zusammen und' : (opts.name || 'Der Reisende');
            UI.log(`${label} verabschiedet sich und zieht weiter.`, 'text-cyan-300');
        }
        this._ensureTimer();
        if (typeof Game.saveGame === 'function') Game.saveGame();
        return true;
    },

    _ensureTimer: function() {
        if (this._timer) return;
        this._timer = setInterval(() => {
            if (typeof Game === 'undefined' || !Game.state || !Array.isArray(Game.state._departingNPCs) || Game.state._departingNPCs.length === 0) {
                clearInterval(this._timer);
                this._timer = null;
                return;
            }
            if (Game.state.view !== 'map' || Game.state.inDialog || (Game.state.dungeonLevel || 0) > 0) return;
            this.stepAll();
        }, 160);
        if (this._timer && typeof this._timer.unref === 'function') {
            this._timer.unref();
        }
    },

    stop: function() {
        if (this._timer) {
            clearInterval(this._timer);
            this._timer = null;
        }
    },

    stepAll: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return 0;
        if (typeof Game === 'undefined' || !Game.state || !Array.isArray(Game.state._departingNPCs)) return 0;
        if ((Game.state.dungeonLevel || 0) > 0 || !Array.isArray(Game.state.currentMap)) return 0;
        const map = Game.state.currentMap;
        const h = map.length, w = map[0] ? map[0].length : 0;
        if (!h || !w) return 0;
        const curKey = `${Game.state.sector?.x || 0},${Game.state.sector?.y || 0}`;
        const px = Game.state.player ? Game.state.player.x : -1;
        const py = Game.state.player ? Game.state.player.y : -1;
        const walkable = ['.', ',', '_', ';', '"', '='];
        const remaining = [];
        let changed = false;
        let finishedAny = false;

        for (const npc of Game.state._departingNPCs) {
            if (!npc || npc.sectorKey !== curKey) {
                // Spieler hat Sektor verlassen -> NPC gilt als verschwunden
                continue;
            }
            const cx = npc.x, cy = npc.y;
            const atEdge = cx <= 1 || cx >= w - 2 || cy <= 1 || cy >= h - 2 || npc.steps >= 36 ||
                Math.hypot(cx - px, cy - py) >= 12;
            if (atEdge) {
                if (map[cy] && map[cy][cx] === npc.ch) {
                    map[cy][cx] = npc.under || '.';
                    changed = true;
                }
                finishedAny = true;
                continue;
            }
            const [ex, ey] = npc.exitDir || [1, 0];
            const candidates = [
                [cx + ex, cy + ey],
                [cx + (ex || 1), cy],
                [cx - (ex || 1), cy],
                [cx, cy + (ey || 1)],
                [cx, cy - (ey || 1)]
            ];
            let moved = false;
            for (const [nx, ny] of candidates) {
                if (nx < 0 || nx >= w || ny < 0 || ny >= h) continue;
                if (nx === px && ny === py) continue;
                const targetTile = map[ny] && map[ny][nx];
                if (!walkable.includes(targetTile)) continue;
                if (map[cy] && map[cy][cx] === npc.ch) map[cy][cx] = npc.under || '.';
                npc.under = targetTile;
                npc.x = nx;
                npc.y = ny;
                npc.steps = (npc.steps || 0) + 1;
                map[ny][nx] = npc.ch;
                moved = true;
                changed = true;
                break;
            }
            if (!moved) {
                // Sackgasse -> verschwindet nach kurzer Wartezeit
                npc.steps = (npc.steps || 0) + 8;
            }
            remaining.push(npc);
        }

        Game.state._departingNPCs = remaining;
        if (changed && typeof Game.renderStaticMap === 'function') Game.renderStaticMap();
        if (finishedAny && typeof Game.saveGame === 'function') Game.saveGame();
        if (remaining.length === 0 && this._timer) {
            clearInterval(this._timer);
            this._timer = null;
        }
        return remaining.length;
    }
};

