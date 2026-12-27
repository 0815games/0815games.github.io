// [2026-11-24] game_arena.js - Ödland-Donnerkuppel: Multi-Wellen V.A.T.S.-Turniere, Taktik-Draft & Arena-Börse
// Läuft im Lazy-Chunk views_town.js

window.WastelandArena = {
    LEAGUES: {
        rust_pit: {
            id: 'rust_pit',
            name: 'Liga I: Rost-Grube',
            shortName: 'Rost-Grube',
            icon: '⚙️',
            minLvl: 1,
            waves: 3,
            rewardTokens: 3,
            rewardCaps: 120,
            rewardXp: 90,
            desc: 'Einstiegs-Turnier über 3 Runden gegen Ödland-Kreaturen & den Gruben-Schläger.',
            enemyPool: ['moleRat', 'radroach', 'wildDog', 'raider'],
            boss: { baseId: 'raider', name: 'Gruben-Schläger KNOCHENBRECHER', hpMult: 1.75, dmgMult: 1.25 }
        },
        claw_cauldron: {
            id: 'claw_cauldron',
            name: 'Liga II: Todeskrallen-Kessel',
            shortName: 'Todeskrallen-Kessel',
            icon: '🦖',
            minLvl: 4,
            waves: 4,
            rewardTokens: 5,
            rewardCaps: 220,
            rewardXp: 170,
            desc: '4 eskalierende Wellen aus Ghulen, Mutanten & Alpha-Todeskralle REISSZAHN.',
            enemyPool: ['gecko', 'ghoul', 'superMutant', 'cazador'],
            boss: { baseId: 'deathclaw', name: 'Alpha-Todeskralle REISSZAHN', hpMult: 1.85, dmgMult: 1.3 }
        },
        prime_cup: {
            id: 'prime_cup',
            name: 'Liga III: Zitadellen-Prime-Cup',
            shortName: 'Prime-Cup',
            icon: '👑',
            minLvl: 7,
            waves: 5,
            rewardTokens: 8,
            rewardCaps: 380,
            rewardXp: 300,
            rewardItem: 'legendary_part',
            desc: '5 harte Wellen voller Kampf-Automaten & Gladiator-Sentry TITAN-IX (+Legendäres Modul).',
            enemyPool: ['protectron', 'sentryBot', 'sporeBrute', 'vaultGuard'],
            boss: { baseId: 'primeAutomaton', name: 'Gladiator-Sentry TITAN-IX', hpMult: 2.0, dmgMult: 1.35 }
        },
        endless: {
            id: 'endless',
            name: 'Endlos-Überleben',
            shortName: 'Endlos-Arena',
            icon: '♾️',
            minLvl: 2,
            waves: Infinity,
            rewardTokens: 0,
            rewardCaps: 0,
            rewardXp: 0,
            requiresRustPit: true,
            desc: 'Unendliche Wellen mit steigender Skalierung. Jede 3. Welle ist ein Boss-Kampf — jederzeit sicher aussteigen!',
            enemyPool: ['raider', 'ghoul', 'superMutant', 'protectron', 'deathclaw', 'chronoDrone', 'vaultGuard', 'sentryBot'],
            bossPool: [
                { baseId: 'deathclaw', name: 'Arena-Apex REISSZAHN', hpMult: 1.85, dmgMult: 1.28 },
                { baseId: 'sentryBot', name: 'Vollstrecker MK-VII', hpMult: 1.95, dmgMult: 1.32 },
                { baseId: 'primeAutomaton', name: 'Donnerkuppel-Koloss', hpMult: 2.05, dmgMult: 1.36 }
            ]
        }
    },

    BLESSINGS: [
        {
            id: 'adrenalin',
            icon: '⚔️',
            title: 'Adrenalin-Schub',
            desc: '+22% Waffenschaden für alle verbleibenden Arena-Wellen.',
            apply: (act) => { act.mods.dmgMult = Number(((act.mods.dmgMult || 1) + 0.22).toFixed(2)); }
        },
        {
            id: 'titan_plate',
            icon: '🛡️',
            title: 'Titan-Panzerplatte',
            desc: '+8 Bonus-Rüstung (DEF) für das laufende Turnier.',
            apply: (act) => { act.mods.defBonus = (act.mods.defBonus || 0) + 8; }
        },
        {
            id: 'vats_optic',
            icon: '🎯',
            title: 'V.A.T.S.-Kalibrierung',
            desc: '+12% Trefferchance & +12% Krit-Chance im Turnier.',
            apply: (act) => {
                act.mods.hitBonus = (act.mods.hitBonus || 0) + 12;
                act.mods.critBonus = (act.mods.critBonus || 0) + 12;
            }
        },
        {
            id: 'field_stim',
            icon: '💉',
            title: 'Feld-Injektor',
            desc: 'Sofort +45 TP Heilung & -15 RAD Reinigung.',
            apply: (_act, game) => {
                const st = game?.state;
                if (!st) return;
                st.hp = Math.min(st.maxHp || 100, (st.hp || 1) + 45);
                st.rad = Math.max(0, (st.rad || 0) - 15);
            }
        },
        {
            id: 'ammo_crate',
            icon: '🔥',
            title: 'Taktik-Nachschub',
            desc: '+55 Kronkorken, +1× Stimpack & +4 AP-Spezialmunition.',
            apply: (_act, game) => {
                const st = game?.state;
                if (!st) return;
                st.caps = (st.caps || 0) + 55;
                if (typeof game.safeGiveItem === 'function') game.safeGiveItem('stimpack', 1);
                if (window.SpecialAmmo?.add) window.SpecialAmmo.add(st, 'ap', 4);
            }
        },
        {
            id: 'companion_fury',
            icon: '🐾',
            title: 'Gefährten-Wut',
            desc: '+45% Begleiter-Schaden & +10% Arena-Punktebonus.',
            apply: (act) => {
                act.mods.compMult = Number(((act.mods.compMult || 1) + 0.45).toFixed(2));
                act.mods.scoreMult = Number(((act.mods.scoreMult || 1) + 0.10).toFixed(2));
            }
        }
    ],

    SHOP_OFFERS: [
        { id: 'offer_stim_ap', tokens: 2, label: 'Feld-Paket (1× Stimpack + 6× AP-Munition)', kind: 'bundle', item: 'stimpack', count: 1, ammo: 'ap', ammoCount: 6 },
        { id: 'offer_chrono', tokens: 3, label: '2× Quanten-Zelle (+35 TP / +LUC/+PER)', kind: 'item', item: 'chrono_cell', count: 2 },
        { id: 'offer_spore', tokens: 3, label: '2× Brand-Sporen-Granate (42 DMG)', kind: 'item', item: 'spore_grenade', count: 2 },
        { id: 'offer_mod_chrono', tokens: 5, label: 'Mod: Quanten-Kondensator', kind: 'item', item: 'mod_chrono_capacitor', count: 1 },
        { id: 'offer_mod_stealth', tokens: 6, label: 'Mod: Tarn-Fasergewebe', kind: 'item', item: 'armor_mod_stealth_weave', count: 1 },
        { id: 'offer_leg_part', tokens: 7, label: '2× Legendäres Modul', kind: 'item', item: 'legendary_part', count: 2 }
    ],

    ensureState: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return { tokens: 0, wins: {}, bestWave: 0, bestScore: 0, active: null };
        if (!s.wastelandArena || typeof s.wastelandArena !== 'object') {
            s.wastelandArena = { tokens: 0, wins: {}, bestWave: 0, bestScore: 0, active: null };
        }
        if (!s.wastelandArena.wins || typeof s.wastelandArena.wins !== 'object') s.wastelandArena.wins = {};
        if (!Number.isFinite(Number(s.wastelandArena.tokens))) s.wastelandArena.tokens = 0;
        if (!Number.isFinite(Number(s.wastelandArena.bestWave))) s.wastelandArena.bestWave = 0;
        if (!Number.isFinite(Number(s.wastelandArena.bestScore))) s.wastelandArena.bestScore = 0;
        return s.wastelandArena;
    },

    isEndlessUnlocked: function(state) {
        const st = state || (typeof Game !== 'undefined' ? Game.state : null);
        const ar = this.ensureState(st);
        return Boolean((ar.wins.rust_pit || 0) >= 1 || (st && (st.lvl || 1) >= 8));
    },

    isArenaCombat: function(enemy) {
        return Boolean(enemy && enemy.isArenaEnemy);
    },

    getActiveModifiers: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const act = s?.wastelandArena?.active;
        if (!act || !s?.enemy?.isArenaEnemy) {
            return { active: false, dmgMult: 1, defBonus: 0, hitBonus: 0, critBonus: 0, compMult: 1 };
        }
        const m = act.mods || {};
        return {
            active: true,
            dmgMult: Number(m.dmgMult || 1),
            defBonus: Number(m.defBonus || 0),
            hitBonus: Number(m.hitBonus || 0),
            critBonus: Number(m.critBonus || 0),
            compMult: Number(m.compMult || 1)
        };
    },

    startLeague: function(game, leagueId, returnCityId = null) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        if (!g || !g.state) return false;
        const league = this.LEAGUES[leagueId];
        if (!league) return false;
        if (league.requiresRustPit && !this.isEndlessUnlocked(g.state)) return false;

        const ar = this.ensureState(g.state);
        ar.active = {
            leagueId,
            returnCityId: returnCityId || g.state.currentCityId || null,
            wave: 1,
            score: 0,
            tokensEarned: 0,
            capsEarned: 0,
            xpEarned: 0,
            mods: { dmgMult: 1, defBonus: 0, hitBonus: 0, critBonus: 0, compMult: 1, scoreMult: 1 },
            pickedBlessings: [],
            draftOptions: null
        };
        return this.launchCurrentWave(g);
    },

    buildWaveEnemy: function(game, leagueId, wave) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        const league = this.LEAGUES[leagueId];
        const st = g?.state;
        if (!league || !st) return null;

        const isBossWave = league.waves === Infinity ? (wave % 3 === 0) : (wave >= league.waves);
        let baseId, customName = null, hpMult = 1, dmgMult = 1;
        if (isBossWave) {
            const bSpec = league.boss || league.bossPool[((Math.floor(wave / 3) - 1) % league.bossPool.length)];
            baseId = bSpec.baseId;
            customName = bSpec.name;
            hpMult = bSpec.hpMult || 1.8;
            dmgMult = bSpec.dmgMult || 1.25;
        } else {
            const pool = league.enemyPool || ['raider'];
            baseId = pool[(wave - 1 + Math.floor(Math.random() * pool.length)) % pool.length];
        }

        const tpl = (g.monsters && g.monsters[baseId]) || g.monsters?.raider || { name: 'Arena-Kämpfer', hp: 45, dmg: 9, xp: [25, 40], loot: 20, drops: [] };
        const lvlScale = 1 + Math.max(0, (st.lvl || 1) - 1) * 0.06;
        const waveScale = 1 + (wave - 1) * 0.14;
        const hp = Math.max(24, Math.floor((tpl.hp || 40) * lvlScale * waveScale * hpMult));
        const dmg = Math.max(5, Math.floor((tpl.dmg || 8) * (1 + (wave - 1) * 0.08) * dmgMult));

        return {
            ...tpl,
            id: baseId,
            name: customName ? `${customName} (Welle ${wave})` : `${tpl.name} · Welle ${wave}`,
            hp,
            maxHp: hp,
            dmg,
            loot: Math.max(10, Math.floor((tpl.loot || 15) * (1 + wave * 0.12))),
            xp: Array.isArray(tpl.xp)
                ? [Math.floor(tpl.xp[0] * waveScale), Math.floor(tpl.xp[1] * waveScale)]
                : Math.floor((tpl.xp || 20) * waveScale),
            isBoss: isBossWave,
            isArenaEnemy: true,
            arenaLeagueId: leagueId,
            arenaWave: wave
        };
    },

    launchCurrentWave: function(game) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        const st = g?.state;
        const act = st?.wastelandArena?.active;
        if (!act) return false;
        act.draftOptions = null;
        const enemy = this.buildWaveEnemy(g, act.leagueId, act.wave);
        if (!enemy) return false;
        if (typeof UI !== 'undefined' && UI.log) {
            UI.log(`🏆 DONNERKUPPEL Welle ${act.wave}: ${enemy.name} tritt an!`, enemy.isBoss ? 'text-yellow-300 font-bold' : 'text-cyan-300 font-bold');
        }
        if (typeof Combat !== 'undefined' && typeof Combat.start === 'function') {
            Combat.start(enemy);
        }
        return true;
    },

    onWaveWin: function(game, defeatedEnemy) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        const st = g?.state;
        const ar = this.ensureState(st);
        const act = ar.active;
        if (!act) return null;

        const league = this.LEAGUES[act.leagueId];
        const wavePts = Math.round((defeatedEnemy?.isBoss ? 250 : 100) * (1 + act.wave * 0.2) * (act.mods?.scoreMult || 1));
        act.score += wavePts;

        if (league.waves === Infinity) {
            const waveTokens = act.wave % 3 === 0 ? 3 : 1;
            const waveCaps = 35 + act.wave * 15;
            const waveXp = 30 + act.wave * 12;
            act.tokensEarned += waveTokens;
            act.capsEarned += waveCaps;
            act.xpEarned += waveXp;
            if (act.wave > ar.bestWave) ar.bestWave = act.wave;
            if (act.score > ar.bestScore) ar.bestScore = act.score;
        }

        const isFinalWave = league.waves !== Infinity && act.wave >= league.waves;
        if (isFinalWave) {
            return this.finishLeague(g, true);
        }

        // 3 zufällige Arena-Segen auslosen
        const pool = this.BLESSINGS.slice().sort(() => Math.random() - 0.5);
        act.draftOptions = pool.slice(0, 3).map(b => b.id);
        if (typeof g.saveGame === 'function') g.saveGame();
        if (typeof UI !== 'undefined' && UI.WastelandArena?.renderDraft) {
            UI.WastelandArena.renderDraft();
        }
        return { mode: 'draft', options: act.draftOptions, score: act.score, wave: act.wave };
    },

    pickBlessing: function(game, blessingId, launchNext = true) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        const st = g?.state;
        const act = st?.wastelandArena?.active;
        if (!act) return false;
        const blessing = this.BLESSINGS.find(b => b.id === blessingId) || this.BLESSINGS[0];
        if (!blessing) return false;

        blessing.apply(act, g);
        act.pickedBlessings.push(blessing.id);
        act.draftOptions = null;
        act.wave += 1;

        if (typeof UI !== 'undefined' && UI.log) {
            UI.log(`${blessing.icon} ARENA-SEGEN GEWÄHLT: ${blessing.title} (${blessing.desc})`, 'text-[#39ff14] font-bold');
        }
        if (launchNext) {
            return this.launchCurrentWave(g);
        }
        return true;
    },

    finishLeague: function(game, won = true) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        const st = g?.state;
        const ar = this.ensureState(st);
        const act = ar.active;
        if (!act) return null;

        const league = this.LEAGUES[act.leagueId];
        let tokens = act.tokensEarned || 0;
        let caps = act.capsEarned || 0;
        let xp = act.xpEarned || 0;

        if (won && league && league.waves !== Infinity) {
            tokens += league.rewardTokens || 0;
            caps += league.rewardCaps || 0;
            xp += league.rewardXp || 0;
            ar.wins[league.id] = (ar.wins[league.id] || 0) + 1;
            if (league.rewardItem && typeof g.safeGiveItem === 'function') {
                g.safeGiveItem(league.rewardItem, 1);
            }
        }
        if (act.score > ar.bestScore) ar.bestScore = act.score;
        if (act.wave > ar.bestWave) ar.bestWave = act.wave;

        ar.tokens += tokens;
        if (caps > 0) st.caps = (st.caps || 0) + caps;
        if (xp > 0 && typeof g.gainExp === 'function') g.gainExp(xp);
        if (window.CityReputation?.add && st.currentCityId) {
            window.CityReputation.add(st, st.currentCityId, Math.max(8, tokens * 3), 'Donnerkuppel-Sieg');
        }
        if (window.WastelandChronicle?.record) {
            window.WastelandChronicle.record(st, '🏆', `${league?.shortName || 'Arena'} abgeschlossen (Welle ${act.wave}, +${tokens} Marken)`);
        }

        const summary = {
            mode: 'summary',
            leagueId: act.leagueId,
            leagueName: league?.name || act.leagueId,
            wave: act.wave,
            score: act.score,
            tokens,
            caps,
            xp,
            returnCityId: act.returnCityId
        };
        ar.active = null;
        if (typeof g.saveGame === 'function') g.saveGame();
        if (typeof UI !== 'undefined') {
            if (UI.WastelandArena?.renderSummary) UI.WastelandArena.renderSummary(summary);
            if (UI.update) UI.update();
        }
        return summary;
    },

    cashOutEndless: function(game) {
        return this.finishLeague(game, true);
    },

    abort: function(game) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        if (!g?.state?.wastelandArena) return;
        g.state.wastelandArena.active = null;
    },

    buyOffer: function(game, offerId) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        const st = g?.state;
        if (!g || !st) return false;
        const ar = this.ensureState(st);
        const offer = this.SHOP_OFFERS.find(o => o.id === offerId);
        if (!offer || ar.tokens < offer.tokens) return false;

        ar.tokens -= offer.tokens;
        if (offer.item && typeof g.safeGiveItem === 'function') {
            g.safeGiveItem(offer.item, offer.count || 1);
        }
        if (offer.ammo && window.SpecialAmmo?.add) {
            window.SpecialAmmo.add(st, offer.ammo, offer.ammoCount || 4);
        }
        if (typeof g.saveGame === 'function') g.saveGame();
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`🏅 ARENA-BÖRSE: ${offer.label} eingelöst (-${offer.tokens} Marken)!`, 'text-yellow-300 font-bold');
            if (UI.update) UI.update();
        }
        return true;
    }
};
