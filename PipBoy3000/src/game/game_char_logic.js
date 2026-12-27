// [TIMESTAMP] 2026-01-18 13:30:00 - game_char_logic.js - Extended Stat Cap (Soft Cap Logic)

Object.assign(Game, {

    upgradeStat: function(key, e, steps = 1) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(e) e.stopPropagation(); 
        
        const count = Math.max(1, Math.min(10, Math.floor(Number(steps) || 1)));
        const maxLimit = 20; // Neues Hard-Cap
        const softCap = 10;  // Ab hier kostet es mehr
        let upgraded = 0;

        for (let s = 0; s < count; s++) {
            const currentVal = this.state.stats[key] || 1;
            if (currentVal >= maxLimit) {
                if (upgraded === 0) UI.log(`${key} ist bereits auf dem absoluten Maximum!`, "text-yellow-500");
                break;
            }
            const cost = (currentVal >= softCap) ? 2 : 1;
            if (this.state.statPoints >= cost) {
                this.state.stats[key] = currentVal + 1;
                this.state.statPoints -= cost;
                upgraded++;
            } else {
                if (upgraded === 0) UI.log(`Nicht genügend Punkte! (Benötigt: ${cost} ab Level 10)`, "text-red-500");
                break;
            }
        }

        if (upgraded > 0) {
            this.recalcStats();
            if(typeof UI.renderStats === 'function') {
                UI.renderStats(Game.state.charTab || 'special');
            }
            UI.log(`${key} erhöht auf ${this.state.stats[key]}!`, "text-green-400 font-bold");
            UI.update(); 
            this.saveGame(); 
        }
    },

    choosePerk: function(perkId) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if(this.state.perkPoints <= 0) {
            UI.log("Keine Perk-Punkte verfügbar!", "text-red-500");
            return;
        }
        const perkDef = this.perkDefs.find(p => p.id === perkId);
        if(!perkDef) return;

        if (Array.isArray(this.state.perks)) {
            const oldPerks = this.state.perks;
            this.state.perks = {};
            oldPerks.forEach(id => this.state.perks[id] = 1);
        }
        if (!this.state.perks) this.state.perks = {};

        const currentLvl = this.state.perks[perkId] || 0;
        const maxLvl = perkDef.max || 1;

        if (currentLvl >= maxLvl) {
            UI.log(`${perkDef.name} ist bereits auf Max-Level!`, "text-yellow-500");
            return;
        }

        this.state.perkPoints--;
        this.state.perks[perkId] = currentLvl + 1;
        
        UI.log(`Perk gelernt: ${perkDef.name} (Stufe ${this.state.perks[perkId]})`, "text-green-400 font-bold");
        
        this.recalcStats();
        this.saveGame();
        
        // [FIX] Sofortiges Neuladen der Perks-Liste
        if(typeof UI.renderStats === 'function') {
            UI.renderStats('perks');
        }
        if(typeof UI.update === 'function') UI.update();
    },

    getRespecCost: function() {
        const lvl = Math.max(1, Number(this.state?.lvl || 1));
        const base = Math.min(500, 100 + (lvl - 1) * 25);
        return (this.state && this.state.hardcoreMode) ? Math.round(base * 1.25) : base;
    },

    respecCharacter: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (!this.state) return false;
        const cost = this.getRespecCost();
        if ((this.state.caps || 0) < cost) {
            if (typeof UI !== 'undefined' && UI.log) UI.log(`Zu wenig Kronkorken für Neural-Respec (${cost} KK nötig).`, "text-red-500");
            return false;
        }

        const keys = ['STR', 'PER', 'END', 'CHA', 'INT', 'AGI', 'LUC'];
        const initStats = this.state.initialStats || { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 };
        const curStats = this.state.stats || {};

        let refundedStats = 0;
        let allAtOrAboveInit = true;
        for (const k of keys) {
            const cur = Math.max(1, Number(curStats[k] ?? 5));
            const init = Math.max(1, Number(initStats[k] ?? 5));
            if (cur < init) { allAtOrAboveInit = false; break; }
            let spent = 0;
            for (let v = init; v < cur; v++) {
                spent += (v >= 10) ? 2 : 1;
            }
            refundedStats += (init - 1) + spent;
        }
        if (!allAtOrAboveInit) {
            refundedStats = 0;
            for (const k of keys) {
                const cur = Math.max(1, Number(curStats[k] ?? 5));
                for (let v = 1; v < cur; v++) {
                    refundedStats += (v >= 10) ? 2 : 1;
                }
            }
        }

        const myPerks = (this.state.perks && !Array.isArray(this.state.perks)) ? this.state.perks : {};
        let refundedPerks = 0;
        for (const lvlVal of Object.values(myPerks)) {
            refundedPerks += Math.max(0, Number(lvlVal) || 0);
        }

        this.state.caps -= cost;
        const resetBase = { STR: 1, PER: 1, END: 1, CHA: 1, INT: 1, AGI: 1, LUC: 1 };
        this.state.stats = { ...resetBase };
        this.state.initialStats = { ...resetBase };
        this.state.statPoints = Math.max(0, Number(this.state.statPoints || 0)) + refundedStats;
        this.state.perks = {};
        this.state.perkPoints = Math.max(0, Number(this.state.perkPoints || 0)) + refundedPerks;

        this.recalcStats();
        if (typeof this.updateWeight === 'function') this.updateWeight();
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`🧬 Neural-Respec abgeschlossen! ${this.state.statPoints} S.P.E.C.I.A.L.- & ${this.state.perkPoints} Perk-Punkte bereit.`, "text-cyan-300 font-bold");
            if (UI.update) UI.update();
        }
        this.saveGame(true);
        return true;
    },

    startCombat: function(presetEnemy = null) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        let enemy = null;
        if (presetEnemy && typeof presetEnemy === 'object' && presetEnemy.name) {
            enemy = {
                ...presetEnemy,
                hp: Math.max(8, Number(presetEnemy.hp || presetEnemy.maxHp) || 12),
                maxHp: Math.max(8, Number(presetEnemy.maxHp || presetEnemy.hp) || 12),
                dmg: Math.max(2, Number(presetEnemy.dmg) || 4),
                loot: Math.max(0, Number(presetEnemy.loot) || 5)
            };
            if (!enemy.id && this.monsters) {
                enemy.id = Object.keys(this.monsters).find(k => this.monsters[k] && this.monsters[k].name === enemy.name) || 'radRoach';
            }
        } else if (typeof window !== 'undefined' && window.SectorCreatures && typeof window.SectorCreatures.rollEnemy === 'function') {
            enemy = window.SectorCreatures.rollEnemy(this);
        }

        if (!enemy) {
            let pool = []; 
            let lvl = this.state.lvl; 
            const dLvl = this.state.dungeonLevel || 0;
            const dTier = dLvl > 0 ? (this.state.dungeonTier || 1) : 1;
            const tierMult = dTier >= 3 ? 1.7 : (dTier === 2 ? 1.35 : 1);
            let difficultyMult = (1 + (dLvl * 0.2)) * tierMult;
            let biome = this.worldData[`${this.state.sector.x},${this.state.sector.y}`]?.biome || 'wasteland'; 
            let zone = this.state.zone; 
            
            if(zone.includes("Supermarkt")) { pool = [this.monsters.raider, this.monsters.ghoul, this.monsters.wildDog, this.monsters.radRoach]; if(lvl >= 4) pool.push(this.monsters.protectron, this.monsters.superMutant); } 
            else if (zone.includes("Höhle")) { pool = [this.monsters.moleRat, this.monsters.radScorpion, this.monsters.bloatfly, this.monsters.mirelurk, this.monsters.gecko]; if(lvl >= 5) pool.push(this.monsters.nightstalker, this.monsters.yaoGuai); if(lvl >= 6) pool.push(this.monsters.gulper); } 
            else if (zone.includes("Militärbunker")) { pool = [this.monsters.superMutant, this.monsters.ghoul, this.monsters.raider, this.monsters.protectron]; if(lvl >= 6) pool.push(this.monsters.gunner, this.monsters.centaur); if(lvl >= 8) pool.push(this.monsters.sentryBot, this.monsters.deathclaw); }
            else if (zone.includes("Funkturm")) { pool = [this.monsters.moleRat, this.monsters.raider, this.monsters.ghoul, this.monsters.protectron]; if(lvl >= 5) pool.push(this.monsters.superMutant, this.monsters.gunner); if(lvl >= 7) pool.push(this.monsters.sentryBot, this.monsters.deathclaw); }
            else if (zone.includes("Raider-Lager")) { pool = [this.monsters.raider, this.monsters.wildDog, this.monsters.superMutant]; if(lvl >= 6) pool.push(this.monsters.gunner); }
            else if (zone.includes("Geisterstadt")) { pool = [this.monsters.ghoul, this.monsters.centaur, this.monsters.superMutant, this.monsters.nightstalker, this.monsters.gulper, this.monsters.radScorpion]; if(lvl >= 7) pool.push(this.monsters.deathclaw); }
            else if(biome === 'city') { pool = [this.monsters.raider, this.monsters.ghoul, this.monsters.wildDog]; if(lvl >= 5) pool.push(this.monsters.superMutant, this.monsters.gunner); if(lvl >= 6) pool.push(this.monsters.centaur); if(lvl >= 8) pool.push(this.monsters.deathclaw); } 
            else if(biome === 'desert') { pool = [this.monsters.radScorpion, this.monsters.raider, this.monsters.moleRat, this.monsters.gecko]; if(lvl >= 5) pool.push(this.monsters.cazador); } 
            else if(biome === 'jungle') { pool = [this.monsters.bloatfly, this.monsters.ghoul, this.monsters.wildDog]; if(lvl >= 4) pool.push(this.monsters.radScorpion, this.monsters.mirelurk, this.monsters.cazador); if(lvl >= 6) pool.push(this.monsters.gulper); } 
            else if(biome === 'swamp') { pool = [this.monsters.bloatfly, this.monsters.moleRat, this.monsters.mirelurk]; if(lvl >= 5) pool.push(this.monsters.ghoul, this.monsters.gulper, this.monsters.cazador); if(lvl >= 7) pool.push(this.monsters.centaur); } 
            else if(biome === 'forest' || biome === 'mountain') { pool = [this.monsters.wildDog, this.monsters.moleRat, this.monsters.radScorpion]; if(lvl >= 6) pool.push(this.monsters.yaoGuai, this.monsters.nightstalker); }
            else { pool = [this.monsters.moleRat, this.monsters.radRoach, this.monsters.bloatfly, this.monsters.gecko]; if(lvl >= 2) pool.push(this.monsters.raider); if(lvl >= 3) pool.push(this.monsters.wildDog); if(lvl >= 5) pool.push(this.monsters.cazador); if(lvl >= 6) pool.push(this.monsters.yaoGuai, this.monsters.nightstalker); } 
            
            if(dLvl >= 3 && lvl >= 6 && Math.random() < 0.35) pool = [this.monsters.deathclaw];
            else if(lvl >= 8 && Math.random() < 0.12) pool = [this.monsters.deathclaw]; 
            const sx = this.state.sector ? this.state.sector.x : 5;
            const sy = this.state.sector ? this.state.sector.y : 5;
            const sectorDanger = (dLvl === 0 && typeof WorldGen !== 'undefined' && typeof WorldGen.getSectorDanger === 'function')
                ? WorldGen.getSectorDanger(sx, sy)
                : { minLvl: Math.max(1, dLvl * 2 - 1), maxLvl: Math.max(3, dLvl * 3 + 1), tier: dLvl >= 3 ? 'HOCH' : 'MITTEL' };
            const isNight = (dLvl === 0 && window.WorldWeather && typeof window.WorldWeather.isNight === 'function')
                ? window.WorldWeather.isNight(this.state) : false;

            if (isNight) {
                if (this.monsters.ghoul && sectorDanger.maxLvl >= 3) pool.push(this.monsters.ghoul);
                if (lvl >= 4 && sectorDanger.maxLvl >= 5 && this.monsters.nightstalker) pool.push(this.monsters.nightstalker);
                if (lvl >= 4 && sectorDanger.maxLvl >= 4 && this.monsters.radScorpion) pool.push(this.monsters.radScorpion);
            }
            pool = pool.filter(m => m && m.name);

            const maxAllowedMonsterLvl = dLvl > 0
                ? Math.max(3, lvl + dLvl * 2)
                : Math.max(2, sectorDanger.maxLvl || 2);
            const areaPool = pool.filter(m => (m.minLvl || 1) <= maxAllowedMonsterLvl);
            if (areaPool.length > 0) {
                pool = areaPool;
            } else {
                const safeFallback = [this.monsters.radRoach, this.monsters.moleRat, this.monsters.wildDog, this.monsters.gecko]
                    .filter(m => m && (m.minLvl || 1) <= maxAllowedMonsterLvl);
                pool = safeFallback.length > 0 ? safeFallback : [this.monsters.radRoach];
            }

            if (dLvl === 0 && lvl <= 2 && sectorDanger.maxLvl <= 2) {
                const starterPool = pool.filter(m => (m.minLvl || 1) <= 2);
                if (starterPool.length > 0) pool = starterPool;
            }
            if(pool.length === 0) pool = [this.monsters.radRoach]; 

            const template = pool[Math.floor(Math.random()*pool.length)]; 
            const enemyId = Object.keys(this.monsters || {}).find(k => this.monsters[k] === template) || null;
            enemy = { ...template }; 
            if (enemyId && !enemy.id) enemy.id = enemyId;
            enemy.level = Math.max(sectorDanger.minLvl || 1, Math.min(sectorDanger.maxLvl || 10, template.minLvl || 1));
            if (dLvl === 0 && zone.includes("Geisterstadt")) {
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
                if (sectorDanger.tier === 'SICHER' || sectorDanger.tier === 'NIEDRIG') difficultyMult *= 0.88;
                else if (sectorDanger.tier === 'EXTREM') difficultyMult *= 1.15;
            }
            if(isNaN(difficultyMult)) difficultyMult = 1;
            enemy.hp = Math.max(8, Math.floor(enemy.hp * difficultyMult));
            enemy.maxHp = enemy.hp;
            enemy.dmg = Math.max(2, Math.floor(enemy.dmg * difficultyMult));
            enemy.loot = Math.floor(enemy.loot * difficultyMult);
            if (isNight) {
                enemy.isNocturnal = true;
                enemy.loot = Math.floor((enemy.loot || 10) * 1.25);
                if (Array.isArray(enemy.xp)) enemy.xp = [Math.ceil(enemy.xp[0] * 1.25), Math.ceil(enemy.xp[1] * 1.25)];
                else enemy.xp = Math.ceil((enemy.xp || 5) * 1.25);
            }

            const fortuneLvl = this.getPerkLevel('fortune_finder');
            if(fortuneLvl > 0) {
                enemy.loot = Math.floor(enemy.loot * (1 + (fortuneLvl * 0.1)));
            }

            const isLegendary = Math.random() < 0.05; 
            if(isLegendary) { 
                enemy.isLegendary = true; 
                enemy.name = "Legendäre " + enemy.name; 
                enemy.hp *= 2; 
                enemy.maxHp = enemy.hp; 
                enemy.dmg = Math.floor(enemy.dmg*1.5); 
                enemy.loot *= 3; 
                if(Array.isArray(enemy.xp)) enemy.xp = [enemy.xp[0]*3, enemy.xp[1]*3]; 
            }
        }
        
        if(typeof Combat !== 'undefined') { Combat.start(enemy); } 
        else { console.error("Combat module missing!"); }
    },

    gambleLegendaryLoot: function(sum) { if (window.CoopWalkActionGuard?.isBlocked()) return;
        UI.log(`🎲 Wasteland Gamble: ${sum}`, "text-yellow-400 font-bold");
        if(sum <= 9) {
            if(Math.random() < 0.5) { this.state.caps += 50; UI.log("Gewinn: 50 Kronkorken", "text-green-400"); } 
            else { this.addToInventory('ammo', 10); UI.log("Gewinn: 10x Munition", "text-green-400"); }
        }
        else if(sum <= 14) { 
            this.state.caps += 150;
            this.addToInventory('stimpack', 1);
            this.addToInventory('screws', 5);
            UI.log("Gewinn: 150 KK + Stimpack + Schrott", "text-blue-400");
        }
        else {
            // Jackpot: jetzt über die gemeinsame Erzeugung legendärer Waffen,
            // damit Präfixe (Brutale, Vampir, Atomare ...) auch hier greifen.
            const item = (typeof this.createLegendaryItem === 'function')
                ? this.createLegendaryItem('plasma_rifle')
                : null;
            if (item && typeof this.announceLegendary === 'function') {
                this.announceLegendary(item);
            }
            this.state.caps += 300;
            UI.log("JACKPOT! Legendäre Waffe + 300 KK!", "text-yellow-400 font-bold animate-pulse");
        }
        this.saveGame();
    },

    startGhostCityPatrol: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        const lvl = this.state ? (this.state.lvl || 1) : 1;
        const candidates = [
            { id: 'ghoul', name: 'Leuchtender Nebel-Ghul' },
            { id: 'centaur', name: 'Verstrahlter Geister-Zentaur' },
            { id: 'superMutant', name: 'Nebel-Supermutant' },
            { id: 'nightstalker', name: 'Phantom-Nachtpirscher' },
            { id: 'gulper', name: 'Katakomben-Schlinger' }
        ];
        if (lvl >= 7) candidates.push({ id: 'deathclaw', name: 'Geister-Alpha-Todeskralle' });
        const pick = candidates[Math.floor(Math.random() * candidates.length)];
        const base = (this.monsters && this.monsters[pick.id]) ? this.monsters[pick.id] : this.monsters.ghoul;
        const mult = Math.max(1, 1 + (lvl - 5) * 0.08);
        const enemy = {
            ...base,
            id: pick.id,
            name: pick.name,
            level: Math.max(6, Math.min(10, lvl)),
            isGhostMutant: true,
            hp: Math.floor((base.hp || 80) * mult),
            dmg: Math.floor((base.dmg || 18) * mult),
            loot: Math.floor(((base.loot || 15) + 15) * mult),
            drops: [...(base.drops || []), { id: 'nuclear_mat', c: 0.45 }, { id: 'radaway', c: 0.25 }]
        };
        enemy.maxHp = enemy.hp;
        if (typeof Combat !== 'undefined') Combat.start(enemy);
    },

    startGhostCityBoss: function() { if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (this.state && this.state._ghostBossLvl === this.state.lvl) {
            if (typeof UI !== 'undefined' && UI.log) UI.log('Der Leuchtende Aufseher sammelt erst ab der nächsten Stufe neue Energie.', 'text-purple-300');
            return;
        }
        const lvl = this.state ? (this.state.lvl || 1) : 1;
        const base = (this.monsters && this.monsters.superMutant) ? this.monsters.superMutant : this.monsters.ghoul;
        const scale = Math.max(1, 1 + Math.max(0, lvl - 6) * 0.12);
        const enemy = {
            ...base,
            id: 'superMutant',
            name: 'Der Leuchtende Aufseher',
            level: Math.max(7, lvl + 1),
            hp: Math.floor(380 * scale),
            dmg: Math.floor(38 * scale),
            loot: Math.floor(180 * scale),
            xp: [320, 460],
            isBoss: true,
            isGhostBoss: true,
            guaranteedDrop: 'nuclear_mat',
            drops: [...(base.drops || []), { id: 'fusion_core', c: 0.8 }, { id: 'nuclear_mat', c: 1.0 }]
        };
        enemy.maxHp = enemy.hp;
        if (typeof Combat !== 'undefined') Combat.start(enemy);
    }
});

window.DungeonBosses = {
    configs: {
        market: { baseId: 'raider', name: 'Plünderer-Boss „Klingenzahn“', hpMult: 2.6, dmgMult: 1.5, xpMult: 3.0, lootMult: 3.0, dropMod: 'mod_serrated_blade' },
        cave: { baseId: 'radScorpion', name: 'Königin der Tiefe', hpMult: 2.5, dmgMult: 1.45, xpMult: 3.0, lootMult: 3.0, dropMod: 'mod_weighted_grip' },
        military: { baseId: 'sentryBot', name: 'Bunker-Wachbot MK-IX', hpMult: 2.2, dmgMult: 1.35, xpMult: 3.0, lootMult: 3.0, dropMod: 'mod_overcharge_coil' },
        raider: { baseId: 'superMutant', name: 'Kriegsherr „Eisenfaust“', hpMult: 2.4, dmgMult: 1.45, xpMult: 3.0, lootMult: 3.0, dropMod: 'mod_heavy_barrel' },
        tower: { baseId: 'deathclaw', name: 'Alpha-Todeskralle des Turms', hpMult: 2.1, dmgMult: 1.3, xpMult: 3.0, lootMult: 3.0, dropMod: 'mod_receiver_hardened' }
    },
    overlordConfig: { baseId: 'sentryBot', name: 'OVERLORD-WÄCHTER KRONOS', hpMult: 3.1, dmgMult: 1.55, xpMult: 4.0, lootMult: 4.0, dropMod: 'mod_overcharge_coil' },
    start: function() {
        if (window.CoopWalkActionGuard?.isBlocked()) return;
        if (typeof Game === 'undefined' || !Game.state) return;
        const dType = Game.state.dungeonType || 'market';
        if (dType === 'overlord' && !Game.state._kronosConfronted && typeof document !== 'undefined' && document.getElementById('view-container')) {
            if (!window.StoryDialogues && typeof UI !== 'undefined' && typeof UI.loadSocialChunk === 'function') {
                UI.loadSocialChunk().then(() => this.start()).catch(() => { Game.state._kronosConfronted = true; this.start(); });
                return;
            }
            if (window.StoryDialogues) {
                Game.state._kronosConfronted = true;
                window.StoryDialogues.open('kronos', { hideClose: true, onBossStart: () => this.start() });
                return;
            }
        }
        const cfg = (dType === 'overlord' && this.overlordConfig) ? this.overlordConfig : (this.configs[dType] || this.configs.market);
        const template = (Game.monsters && Game.monsters[cfg.baseId]) || (Game.monsters && Game.monsters.raider) || {
            name: 'Wächter', hp: 60, dmg: 10, xp: [30, 50], loot: 40, drops: []
        };
        const lvl = Game.state.lvl || 1;
        const dTier = Game.state.dungeonTier || 1;
        const tierMult = dTier >= 3 ? 1.7 : (dTier === 2 ? 1.35 : 1);
        const hpScale = (1 + Math.max(0, lvl - 1) * 0.08) * tierMult;
        const dmgScale = (1 + Math.max(0, lvl - 1) * 0.05) * (dTier >= 3 ? 1.45 : (dTier === 2 ? 1.25 : 1));
        const extraTierDrops = [];
        if (dTier >= 2) {
            const tierMod = dType === 'military'
                ? (dTier >= 3 ? 'mod_cryo_coil' : 'armor_mod_ceramic')
                : (dType === 'tower' ? (dTier >= 3 ? 'mod_suppressor' : 'armor_mod_exo_pack') : cfg.dropMod);
            if (tierMod && Game.items && Game.items[tierMod]) extraTierDrops.push({ id: tierMod, c: 1.0 });
            if (dTier >= 3) extraTierDrops.push({ id: 'legendary_part', c: 1.0 });
        }
        const tierBadge = dTier >= 3 ? ' [STUFE III]' : (dTier === 2 ? ' [STUFE II]' : '');
        const hpWeak = (dType === 'overlord' && Game.state.storyFlags?.kronos_weakened) ? 0.80 : ((dType === 'overlord' && Game.state.storyFlags?.kronos_crit_edge) ? 0.85 : 1);
        const dmgWeak = (dType === 'overlord' && Game.state.storyFlags?.kronos_weakened) ? 0.85 : 1;
        const enemy = {
            ...template,
            id: cfg.baseId,
            name: `${cfg.name}${tierBadge}`,
            isBoss: true,
            bossDungeonType: dType,
            hp: Math.max(40, Math.floor(template.hp * cfg.hpMult * hpScale * hpWeak)),
            dmg: Math.max(6, Math.floor(template.dmg * cfg.dmgMult * dmgScale * dmgWeak)),
            loot: Math.floor((template.loot || 25) * cfg.lootMult * tierMult),
            xp: Array.isArray(template.xp)
                ? [Math.floor(template.xp[0] * cfg.xpMult * tierMult), Math.floor(template.xp[1] * cfg.xpMult * tierMult)]
                : Math.floor((template.xp || 50) * cfg.xpMult * tierMult),
            drops: [
                ...(Array.isArray(template.drops) ? template.drops : []),
                { id: cfg.dropMod, c: 1.0 },
                { id: 'legendary_part', c: 1.0 },
                ...extraTierDrops
            ]
        };
        enemy.maxHp = enemy.hp;
        if (typeof UI !== 'undefined' && UI.log) {
            UI.log(`☠️ DUNGEON-BOSS: ${enemy.name} versperrt den Weg zur Tresor-Truhe!`, 'text-red-400 font-bold animate-pulse');
        }
        if (typeof Combat !== 'undefined') Combat.start(enemy);
    }
};
