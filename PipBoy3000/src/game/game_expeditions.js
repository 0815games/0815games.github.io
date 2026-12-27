// [2026-11-24] game_expeditions.js - Begleiter-Expeditionen: Gefährten auf autonome Ödland-Beutezüge entsenden
// Läuft im Lazy-Chunk views_town.js

window.CompanionExpeditions = {
    ROUTES: {
        scrap_run: {
            id: 'scrap_run',
            name: 'Schrott-Konvoi-Route',
            icon: '🔩',
            steps: 8,
            durationMs: 20000,
            caps: [35, 60],
            xp: 25,
            lootPool: ['junk_metal', 'screws', 'adhesive', 'cloth'],
            desc: 'Sammelt verlässliche Werkbank-Materialien und Kronkorken entlang alter Handelsstraßen.'
        },
        med_sweep: {
            id: 'med_sweep',
            name: 'Vorkriegs-Apotheke',
            icon: '💊',
            steps: 10,
            durationMs: 25000,
            caps: [25, 45],
            xp: 35,
            lootPool: ['stimpack', 'radaway', 'bio_filter', 'purified_water'],
            desc: 'Durchsucht verschüttete Sanitätsstationen nach Medizin und Bio-Filtern.'
        },
        armory_recon: {
            id: 'armory_recon',
            name: 'Militär-Bunker-Spähgang',
            icon: '🎯',
            steps: 14,
            durationMs: 35000,
            caps: [55, 95],
            xp: 55,
            lootPool: ['circuit', 'ammo_rifle', 'ammo_energy', 'spore_grenade'],
            specialAmmo: { kind: 'ap', count: 4 },
            desc: 'Späht alte Wachposten nach Munition, Elektronik & Spezialgeschossen aus.'
        },
        vault_raid: {
            id: 'vault_raid',
            name: 'Verbotener Vault-Sektor',
            icon: '☣️',
            steps: 18,
            durationMs: 45000,
            caps: [95, 160],
            xp: 85,
            lootPool: ['chrono_cell', 'nuclear_mat', 'super_stimpack', 'legendary_part'],
            specialAmmo: { kind: 'emp', count: 3 },
            desc: 'Riskanter Tiefgang für Veteranen-Beute, Quanten-Zellen & Legendäre Module.'
        }
    },

    ensureState: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s) return { active: {}, completedCount: 0 };
        if (!s.companionExpeditions || typeof s.companionExpeditions !== 'object') {
            s.companionExpeditions = { active: {}, completedCount: 0 };
        }
        if (!s.companionExpeditions.active || typeof s.companionExpeditions.active !== 'object') {
            s.companionExpeditions.active = {};
        }
        if (!Number.isFinite(Number(s.companionExpeditions.completedCount))) {
            s.companionExpeditions.completedCount = 0;
        }
        return s.companionExpeditions;
    },

    getSpecialtyLabel: function(compId) {
        if (compId === 'rex') return '🐾 Jagdsinn (+Extra-Heilung & +25% XP)';
        if (compId === 'ede') return '🤖 Sensorik (+Schaltkreise & +2 AP/EMP-Munition)';
        if (compId === 'boone') return '🎯 Scharfschütze (+35% KK & extra Munition)';
        return '🧭 Ödland-Bonus';
    },

    start: function(game, compId, routeId) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        const st = g?.state;
        const route = this.ROUTES[routeId];
        if (!g || !st || !route) return false;
        const cState = window.CompanionSystem?.ensureState?.(st);
        if (!cState || !cState.unlocked.includes(compId)) return false;

        const ex = this.ensureState(st);
        if (ex.active[compId]) return false;

        ex.active[compId] = {
            compId,
            routeId,
            stepsDone: 0,
            stepsReq: route.steps,
            startedAt: Date.now(),
            durationMs: route.durationMs,
            done: false
        };
        if (typeof g.saveGame === 'function') g.saveGame();
        if (typeof UI !== 'undefined' && UI.log) {
            const cName = window.CompanionSystem?.ROSTER?.[compId]?.name || compId;
            UI.log(`🧭 ${cName} bricht zur Expedition „${route.name}“ auf (${route.steps} Schritte)!`, 'text-cyan-300 font-bold');
        }
        return true;
    },

    refreshProgress: function(state, nowMs = Date.now()) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s || !s.companionExpeditions?.active) return [];
        const finished = [];
        for (const [compId, exp] of Object.entries(s.companionExpeditions.active)) {
            if (!exp) continue;
            const elapsed = Math.max(0, Number(nowMs) - Number(exp.startedAt || nowMs));
            const timeSteps = Math.floor(elapsed / 2500);
            const effective = Math.max(Number(exp.stepsDone || 0), timeSteps);
            exp.effectiveSteps = Math.min(exp.stepsReq || 8, effective);
            if (!exp.done && exp.effectiveSteps >= (exp.stepsReq || 8)) {
                exp.done = true;
                finished.push(compId);
            }
        }
        return finished;
    },

    onStep: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        if (!s || !s.companionExpeditions?.active) return;
        const keys = Object.keys(s.companionExpeditions.active);
        if (keys.length === 0) return;
        for (const k of keys) {
            const exp = s.companionExpeditions.active[k];
            if (exp && !exp.done) {
                exp.stepsDone = (Number(exp.stepsDone) || 0) + 1;
            }
        }
        const newlyDone = this.refreshProgress(s);
        for (const compId of newlyDone) {
            const cName = window.CompanionSystem?.ROSTER?.[compId]?.name || compId;
            if (typeof UI !== 'undefined' && UI.log) {
                UI.log(`🎁 EXPEDITION BEENDET: ${cName} ist mit Beute zurück — im Lager oder Begleiter-Treff abholen!`, 'text-yellow-300 font-bold');
            }
        }
    },

    getSummary: function(state) {
        const s = state || (typeof Game !== 'undefined' ? Game.state : null);
        const ex = this.ensureState(s);
        this.refreshProgress(s);
        const entries = Object.values(ex.active || {});
        const ready = entries.filter(e => e && e.done);
        return {
            active: entries,
            ready,
            totalActive: entries.length,
            totalReady: ready.length,
            completedCount: ex.completedCount || 0
        };
    },

    claim: function(game, compId) {
        const g = game || (typeof Game !== 'undefined' ? Game : null);
        const st = g?.state;
        if (!g || !st) return null;
        const ex = this.ensureState(st);
        this.refreshProgress(st);
        const exp = ex.active[compId];
        if (!exp || !exp.done) return null;

        const route = this.ROUTES[exp.routeId] || this.ROUTES.scrap_run;
        const [minC, maxC] = route.caps || [30, 50];
        let caps = minC + Math.floor(Math.random() * Math.max(1, maxC - minC + 1));
        let xp = route.xp || 25;
        if (compId === 'boone') caps = Math.round(caps * 1.35);
        if (compId === 'rex') xp = Math.round(xp * 1.25);

        const pool = route.lootPool || ['junk_metal'];
        const item1 = pool[Math.floor(Math.random() * pool.length)];
        const item2 = pool[(pool.indexOf(item1) + 1) % pool.length];
        const gainedItems = [];

        const giveItem = (id, cnt = 1) => {
            if (!id || !g.items?.[id]) return;
            if (typeof g.safeGiveItem === 'function') g.safeGiveItem(id, cnt);
            else if (typeof g.addToInventory === 'function') g.addToInventory(id, cnt);
            gainedItems.push({ id, count: cnt, name: g.items[id].name });
        };

        giveItem(item1, 1);
        giveItem(item2, 1);
        if (compId === 'rex') giveItem('stimpack', 1);
        if (compId === 'ede') {
            giveItem('circuit', 1);
            if (window.SpecialAmmo?.add) window.SpecialAmmo.add(st, 'emp', 2);
        }
        if (compId === 'boone') {
            giveItem('ammo_rifle', 4);
        }
        if (route.specialAmmo && window.SpecialAmmo?.add) {
            window.SpecialAmmo.add(st, route.specialAmmo.kind, route.specialAmmo.count);
        }

        st.caps = (st.caps || 0) + caps;
        if (typeof g.gainExp === 'function') g.gainExp(xp);
        const cState = window.CompanionSystem?.ensureState?.(st);
        if (cState) {
            cState.xp[compId] = (cState.xp[compId] || 0) + 1;
        }
        delete ex.active[compId];
        ex.completedCount = (ex.completedCount || 0) + 1;
        if (typeof g.saveGame === 'function') g.saveGame();

        const cName = window.CompanionSystem?.ROSTER?.[compId]?.name || compId;
        if (typeof UI !== 'undefined') {
            if (UI.log) UI.log(`🎁 ${cName} bringt von „${route.name}“: +${caps} KK, +${xp} XP & ${gainedItems.map(i => `${i.count}× ${i.name}`).join(', ')}!`, 'text-[#39ff14] font-bold');
            if (UI.update) UI.update();
        }
        return { compId, routeId: route.id, caps, xp, items: gainedItems };
    }
};
