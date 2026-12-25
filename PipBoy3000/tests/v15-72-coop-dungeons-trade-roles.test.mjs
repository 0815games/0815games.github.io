import assert from 'node:assert/strict';
import test from 'node:test';
import { webcrypto } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadBundle } from './helpers/load-bundle.mjs';
import { startSharedCombat, advanceSharedCombat } from '../src/multiplayer/shared-combat-engine.mjs';
import { createFirebaseCoopClient } from '../src/multiplayer/firebase-coop-client.mjs';

const ROOT = process.cwd();
const APP_PATH = join(ROOT, 'app.js');

function clone(x) {
    return JSON.parse(JSON.stringify(x));
}

function createFakeRtdb(seed = {}) {
    const root = clone(seed);
    const getAt = (path) => {
        const parts = path.split('/').filter(Boolean);
        let cur = root;
        for (const p of parts) {
            if (!cur || typeof cur !== 'object') return null;
            cur = cur[p];
        }
        return cur === undefined ? null : clone(cur);
    };
    const setAt = (path, val) => {
        const parts = path.split('/').filter(Boolean);
        let cur = root;
        for (let i = 0; i < parts.length - 1; i++) {
            if (!cur[parts[i]] || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
            cur = cur[parts[i]];
        }
        if (val == null) delete cur[parts[parts.length - 1]];
        else cur[parts[parts.length - 1]] = clone(val);
    };
    return {
        root,
        ref(path) {
            return {
                once: async () => ({ exists: () => getAt(path) !== null, val: () => getAt(path) }),
                set: async (v) => setAt(path, v),
                transaction: async (fn) => {
                    const next = fn(getAt(path));
                    if (next === undefined) {
                        return { committed: false, snapshot: { val: () => getAt(path) } };
                    }
                    setAt(path, next);
                    return { committed: true, snapshot: { val: () => getAt(path) } };
                },
            };
        },
    };
}

test('v15.72: Koop-Boss-Rollen (taunt, mark, teamHeal) in shared-combat-engine.mjs & UI', async () => {
    const players = [
        { uid: 'u1', hp: 90, maxHp: 120, str: 8, per: 8, agi: 4, armor: 6, damage: 24, crit: 0, stimpacks: 2, heal: 40, weaponPerk: 0, ranged: false, ammo: 0, ammoCost: 0 },
        { uid: 'u2', hp: 80, maxHp: 120, str: 4, per: 8, agi: 6, armor: 2, damage: 24, crit: 0, stimpacks: 2, heal: 40, weaponPerk: 0, ranged: false, ammo: 0, ammoCost: 0 },
    ];
    const boss = { id: 'boss_raider', name: 'Koop-Boss: Test', hp: 400, dmg: 20, xp: [100, 100], loot: 50, drops: [], isBoss: true };
    let state = startSharedCombat({ id: 'a1'.repeat(16), teamId: 'b2'.repeat(16), sectorX: 4, sectorY: 4, enemy: boss, players });

    // 1. Spieler 1 nutzt 'mark' (Schwachstelle markieren) -> Spieler 2 greift in Runde 1 direkt Schwachstelle [part 3] an (ohne Boss-Telegraph!)
    const rngHit = () => 0.1;
    state = advanceSharedCombat(state, { uid: 'u1', revision: state.revision, action: 'mark' }, rngHit);
    assert.equal(state.weakpointMark?.by, 'u1');
    assert.equal(state.lastEvent?.type, 'mark');
    assert.equal(state.bossTelegraph, null);

    // Spieler 2 nutzt sofort markierte Schwachstelle (part === 3) trotz fehlendem Telegraph!
    state = advanceSharedCombat(state, { uid: 'u2', revision: state.revision, action: 'attack', part: 3 }, rngHit);
    assert.equal(state.lastEvent?.after?.type, 'hit');
    assert.equal(state.lastEvent?.after?.part, 3);
    assert.equal(state.lastEvent?.after?.marked, true, 'Treffer muss Schwachstellen-Markierung verbrauchen');
    assert.equal(state.weakpointMark, null);

    // 2. Spieler 1 wartet / markiert, Spieler 2 nutzt 'taunt' -> Feind muss zwingend u2 (index 1) treffen trotz rng=0.1!
    state.bossTelegraph = null;
    state = advanceSharedCombat(state, { uid: 'u1', revision: state.revision, action: 'mark' }, rngHit);
    state = advanceSharedCombat(state, { uid: 'u2', revision: state.revision, action: 'taunt' }, rngHit);
    assert.equal(state.lastEvent?.type, 'enemy');
    assert.equal(state.lastEvent?.target, 'u2', 'taunt muss Einzelangriff deterministisch auf den Tank lenken');
    assert.equal(state.lastEvent?.taunted, true);
    assert.equal(state.aggroGuard, undefined, 'aggroGuard wird nach der Runde zurückgesetzt');

    // 3. Spieler 1 nutzt 'teamHeal' -> beide Spieler erhalten +75% von heal (30 TP) für 1 Stimpack
    const hp1Before = state.players[0].hp;
    const hp2Before = state.players[1].hp;
    const stimBefore = state.players[0].stimpacks;
    state = advanceSharedCombat(state, { uid: 'u1', revision: state.revision, action: 'teamHeal' }, rngHit);
    assert.equal(state.players[0].stimpacks, stimBefore - 1);
    assert.equal(state.players[0].hp, Math.min(120, hp1Before + 30));
    assert.equal(state.players[1].hp, Math.min(120, hp2Before + 30));
    assert.equal(state.lastEvent?.type, 'teamHeal');
    assert.equal(state.lastEvent?.healedSelf, Math.min(30, 120 - hp1Before));
    assert.equal(state.lastEvent?.healedPartner, Math.min(30, 120 - hp2Before));

    // UI-Test im Bundle: openCoopCombatView zeigt alle 3 Rollen-Buttons & V.A.T.S.-Schwachstelle [4] bei weakpointMark
    const dom = loadBundle(APP_PATH);
    const w = dom.window;
    w.CoopWalkActionGuard = { isBlocked: () => true, generation: () => 1 };
    const viewState = {
        ...startSharedCombat({ id: 'c3'.repeat(16), teamId: 'd4'.repeat(16), sectorX: 4, sectorY: 4, enemy: boss, players }),
        weakpointMark: { by: 'u2', bonusDmgPct: 40, bonusHitPct: 25 },
        aggroGuard: { uid: 'u2', armorBonus: 7 },
    };
    const sent = [];
    const handle = w.UI.openCoopCombatView({
        teamId: 'd4'.repeat(16),
        uid: 'u1',
        state: viewState,
        isCurrent: () => true,
        canClose: () => true,
        onAction: async input => { sent.push(input); return { ...viewState, revision: viewState.revision + 1, turn: 1 }; },
        onRetry: async () => viewState,
    });
    const text = w.document.body.textContent;
    assert.match(text, /SCHWACHSTELLE MARKIERT/);
    assert.match(text, /AGGRO GEBUNDEN/);
    assert.match(text, /SCHWACHSTELLE/);
    const buttons = Array.from(w.document.querySelectorAll('button')).map(b => b.textContent.trim());
    assert.ok(buttons.some(b => b.includes('AGGRO')));
    assert.ok(buttons.some(b => b.includes('MARKIEREN')));
    assert.ok(buttons.some(b => b.includes('TEAM-HEILUNG')));
    Array.from(w.document.querySelectorAll('button')).find(b => b.textContent.includes('AGGRO')).click();
    await new Promise(r => setImmediate(r));
    handle.close();
    assert.equal(sent[0]?.action, 'taunt');
});

test('v15.72: Koop-Dungeon 2-Spieler-Terminal schaltet Schleuse frei & deaktiviert Boss-Schild', async () => {
    const teamId = 'e5'.repeat(16);
    const nowMs = Date.now();
    const db = createFakeRtdb({
        coopDirect: {
            teams: {
                [teamId]: {
                    meta: { id: teamId, host: 'host1', guest: 'guest1', state: 'active', until: nowMs + 600000 },
                    profiles: {
                        host1: { uid: 'host1', hp: 100, maxHp: 100, lvl: 8, str: 6, per: 6, agi: 6, armor: 5, damage: 20, ranged: false, ammo: 0, ammoCost: 0, stimpacks: 2, heal: 30, crit: 5, weaponPerk: 0 },
                        guest1: { uid: 'guest1', hp: 100, maxHp: 100, lvl: 8, str: 6, per: 6, agi: 6, armor: 5, damage: 20, ranged: false, ammo: 0, ammoCost: 0, stimpacks: 2, heal: 30, crit: 5, weaponPerk: 0 },
                    },
                },
            },
        },
    });
    const makeClient = uid => createFirebaseCoopClient({
        network: { db, myId: uid, sessionId: `sess_${uid}`, active: true, auth: { currentUser: { uid } } },
        identity: { check() {} },
        getGame: () => ({ state: { sector: { x: 4, y: 4 }, player: { x: 10, y: 10 }, hp: 100, maxHp: 100, lvl: 8, view: 'map', equip: {}, inventory: [] } }),
        getGameData: () => ({
            items: { frag_grenade: { name: 'Splittergranate', type: 'grenade' } },
            monsters: { raider: { id: 'raider', name: 'Raider', hp: 60, dmg: 12, xp: [20, 30], loot: 20, drops: [] } },
        }),
        crypto: webcrypto,
        now: () => nowMs,
        rng: () => 0.2,
    });
    const host = makeClient('host1');
    const guest = makeClient('guest1');

    const dun = await host.startDungeon(teamId, 'market');
    assert.equal(dun.terminal?.status, 'locked');

    // Ohne Terminal-Halten schlägt Durchbruch fehl
    await assert.rejects(() => guest.breachDungeonTerminal(teamId, dun.id), /gehalten werden/);

    // Host hält Terminal -> Host selbst darf nicht alleine durchbrechen
    const held = await host.holdDungeonTerminal(teamId, dun.id);
    assert.equal(held.terminal?.heldBy, 'host1');
    await assert.rejects(() => host.breachDungeonTerminal(teamId, dun.id), /Partner muss das Terminal halten/);

    // Gast bricht durch -> Terminal offen!
    const opened = await guest.breachDungeonTerminal(teamId, dun.id);
    assert.equal(opened.terminal?.status, 'open');
    assert.equal(opened.terminal?.unlockedBy, 'guest1');

    // Ebene 3 Boss spawnt ohne Notfall-Schild
    await host.advanceDungeon(teamId, dun.id);
    await host.advanceDungeon(teamId, dun.id);
    const bOpen = await host.startLabCombat('f6'.repeat(16), { teamId, encounterId: 'a7'.repeat(16) });
    assert.equal(bOpen.status, 'active');
    const combatOpen = await host.readLabCombat(teamId);
    assert.doesNotMatch(combatOpen.enemy.name, /SCHILD/);
    assert.equal(combatOpen.enemy.hp, Math.round(60 * 3.0));
});

test('v15.72: Direkthandel am Lagerfeuer, in der Stadt & Stapelmengen', async () => {
    const dom = loadBundle(APP_PATH);
    const w = dom.window;
    w.localStorage.clear();
    w.Game.initCanvas = () => {};
    w.Game.initCache = () => {};
    w.Game.renderStaticMap = () => {};
    w.Game.init(null, null, 0, 'TradeRunner', { hardcoreMode: false });
    w.UI.log = () => {};
    w.UI.showToast = () => {};
    w.Game.saveGame = () => {};
    w.document.body.innerHTML = '<div id="view-container"></div><div id="hud-quickbar"></div><div id="camp-status-box"></div><div id="camp-main-actions"></div>';

    let tradeOpens = 0;
    w.CoopSession = {
        getState: () => ({ phase: 'active', role: 'host', partnerUid: 'p2', partnerName: 'PartnerMax' }),
        openTrade: async () => { tradeOpens += 1; return {}; },
    };

    // 1. Lagerfeuer-Button sichtbar & öffnet Handel
    w.Game.state.camp = { level: 1, storage: [], sector: { x: 4, y: 4 } };
    w.Game.state.view = 'camp';
    w.UI.renderCamp(true);
    const campBtn = w.document.getElementById('btn-camp-coop-trade');
    assert.ok(campBtn, 'Lagerfeuer-Ansicht braucht #btn-camp-coop-trade im aktiven Koop');
    campBtn.click();
    assert.equal(tradeOpens, 1);

    // 2. Stadt-Button sichtbar & öffnet Handel
    w.Game.state.currentCityId = 'rusty_springs';
    w.Game.state.view = 'city';
    w.UI.renderCity('rusty_springs');
    const cityBtn = w.document.getElementById('btn-city-coop-trade');
    assert.ok(cityBtn, 'Stadt-Ansicht braucht #btn-city-coop-trade im aktiven Koop');
    cityBtn.click();
    assert.equal(tradeOpens, 2);

    // 3. Stapel-Menge im Trade-Overlay & Kontexttitel (über coop_hud.js)
    const hudSrc = readFileSync(join(ROOT, 'src/coop/coop_hud.js'), 'utf8');
    assert.match(hudSrc, /LAGERFEUER-HANDEL/);
    assert.match(hudSrc, /STADT-HANDEL/);
    assert.match(hudSrc, /coop-trade-item-count/);
});
