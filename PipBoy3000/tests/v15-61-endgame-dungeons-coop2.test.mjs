import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadBundle } from './helpers/load-bundle.mjs';
import { startSharedCombat, advanceSharedCombat } from '../src/multiplayer/shared-combat-engine.mjs';
import { getCoopSquadChallenge, advanceSquadChallenge, COOP_SQUAD_ORDERS } from '../src/coop/coop_tactical.js';

const ROOT = process.cwd();
const APP_PATH = join(ROOT, 'app.js');

function setup() {
    const dom = loadBundle(APP_PATH);
    const w = dom.window;
    w.localStorage.clear();
    w.Game.initCanvas = () => {};
    w.Game.initCache = () => {};
    w.Game.renderStaticMap = () => {};
    w.Game.init(null, null, 0, 'TestRunner', { hardcoreMode: false });
    w.UI.log = () => {};
    w.UI.showToast = () => {};
    w.Game.saveGame = () => {};
    if (!w.document.getElementById('view-container')) {
        const vc = w.document.createElement('div');
        vc.id = 'view-container';
        w.document.body.appendChild(vc);
    }
    return w;
}

test('v15.61: Pillar 1 — 6 Fraktions-Endgame-Quests, Ausbau-Fortschritt & Ehrentitel', async () => {
    const w = setup();
    const Game = w.Game;
    const CityRep = w.CityReputation;

    const factionQuestIds = [
        'q_faction_guild_1', 'q_faction_guild_2',
        'q_faction_oasis_1', 'q_faction_oasis_2',
        'q_faction_steel_1', 'q_faction_steel_2',
    ];
    for (const qid of factionQuestIds) {
        const def = w.GameData.questDefs.find(q => q && q.id === qid);
        assert.ok(def, `Fraktions-Quest ${qid} muss im Quest-Katalog vorhanden sein`);
        assert.ok(def.factionCityId, `${qid} braucht factionCityId`);
        assert.ok(def.factionRep > 0, `${qid} braucht positive factionRep-Belohnung`);
    }

    Game.state.lvl = 14;
    Game.state.caps = 5000;
    Game.state.completedQuests = ['q_explore', 'q_visit_arroyo', 'q_visit_citadel'];
    Game.state.activeQuests = [];
    Game.addToInventory('junk_metal', 40);
    Game.addToInventory('screws', 20);
    Game.addToInventory('circuit', 15);
    Game.checkNewQuests();

    assert.ok(Game.state.activeQuests.some(q => q.id === 'q_faction_guild_1'), 'q_faction_guild_1 muss bei Voraussetzungen starten');
    assert.ok(Game.state.activeQuests.some(q => q.id === 'q_faction_oasis_1'), 'q_faction_oasis_1 muss bei Voraussetzungen starten');
    assert.ok(Game.state.activeQuests.some(q => q.id === 'q_faction_steel_1'), 'q_faction_steel_1 muss bei Voraussetzungen starten');

    // Schritt 1: q_faction_guild_1 abschließen -> gewährt Fraktionsruf (+20) und schaltet q_faction_guild_2 frei
    const beforeRep = CityRep.get(Game.state, 'rusty_springs');
    Game.updateQuestProgress('kill', 'gunner', 4);
    assert.ok(Game.state.completedQuests.includes('q_faction_guild_1'));
    assert.ok(CityRep.get(Game.state, 'rusty_springs') > beforeRep, 'Abschluss einer Fraktions-Quest muss Fraktionsruf erhöhen');
    Game.checkNewQuests();
    assert.ok(Game.state.activeQuests.some(q => q.id === 'q_faction_guild_2'), 'q_faction_guild_2 muss nach q_faction_guild_1 starten');

    // Rathaus-Ausbau von Rusty Springs auf Stufe 1 (+15 Ruf) und Stufe 2 (braucht minRep 60)
    Game.addToInventory('adhesive', 10);
    Game.addToInventory('gears', 10);
    CityRep.add(Game.state, 'rusty_springs', 45, 'Test');
    const upRes1 = CityRep.upgradeCity(Game.state, 'rusty_springs');
    assert.equal(upRes1, true);
    const upRes2 = CityRep.upgradeCity(Game.state, 'rusty_springs');
    assert.equal(upRes2, true);
    const g2 = Game.state.activeQuests.find(q => q.id === 'q_faction_guild_2');
    assert.ok(g2 && Array.isArray(g2.steps) && g2.steps[0].progress >= 1, 'city_upgrade auf Stufe 2 muss Schritt 0 von q_faction_guild_2 abschließen');

    // Ehrentitel erscheint nach Abschluss der 2. Fraktions-Quest im Rathaus
    Game.state.activeQuests = Game.state.activeQuests.filter(q => q.id !== 'q_faction_guild_2');
    Game.state.completedQuests.push('q_faction_guild_2');
    assert.equal(CityRep.getFactionTitle(Game.state, 'rusty_springs'), 'Gilden-Meister');
    assert.equal(CityRep.getFactionTitle(Game.state, 'new_arroyo'), null);

    Game.state.currentCityId = 'rusty_springs';
    Game.state.view = 'city';
    w.UI.renderCity('rusty_springs');
    const statusText = w.document.getElementById('city-faction-quest-status')?.textContent || '';
    assert.match(statusText, /Gilden-Meister/, 'Stadt-UI muss den Fraktions-Ehrentitel anzeigen');
    assert.match(statusText, /2\s+Fraktions-Aufträge|2\/2/, 'Stadt-UI muss Fraktions-Quest-Zähler anzeigen');
});

test('v15.61: Pillar 2 — Plasma-Relais, Dungeon-Anomalien, Kampfeffekte & HUD-Anzeige', async () => {
    const w = setup();
    const Game = w.Game;
    Game.state.worldSeed = 1337;
    Game.state.lvl = 10;
    let relay = null;
    for (let sx = 4; sx <= 9 && !relay; sx++) {
        for (let sy = 4; sy <= 9 && !relay; sy++) {
            Game.state.sector = { x: sx, y: sy };
            Game.loadSector(sx, sy);
            const evs = w.TerrainSystem.ensureSectorEvents(Game.state);
            relay = evs.find(e => e.type === 'plasma_relay');
        }
    }
    assert.ok(relay, 'Hoher Gefahrensektor muss ein Plasma-Relais enthalten');

    // Wetter = RAD-Sturm (lightningEmpMult > 1) verdoppelt Plasma-Relais-Zellen auf 4
    const countCells = () => (Game.state.inventory || []).filter(i => i && i.id === 'ammo_cell').reduce((s, i) => s + (i.count || 0), 0);
    Game.state.player = { x: relay.x, y: relay.y };
    Game.state.currentMap[relay.y][relay.x] = '.';
    Game.state.weather = { kind: 'radstorm', turnsLeft: 10 };
    const cellsBefore = countCells();
    const xpBefore = Game.state.xp;
    const trig = w.TerrainSystem.triggerEventAt(Game, relay.x, relay.y);
    assert.equal(trig, true);
    assert.equal(countCells() - cellsBefore, 4, 'Bei RAD-Sturm muss Plasma-Relais 4× ammo_cell geben');
    assert.equal(Game.state._plasmaOverchargeTurns, 14, 'Bei RAD-Sturm muss Plasma-Relais 14 Züge Überladung gewähren');
    assert.ok(Game.state.xp >= xpBefore + 25, 'Plasma-Relais muss +25 XP geben');

    // HUD zeigt aktive Überladung im Overworld-Modus
    Game.state.view = 'map';
    Game.state.dungeonLevel = 0;
    w.UI.mountMapView(w.document.getElementById('view-container'));
    w.UI.update(true);
    const anomBadge = w.document.getElementById('hud-anomaly-badge');
    assert.ok(anomBadge && !anomBadge.classList.contains('hidden'), 'HUD muss aktive Plasma-Überladung anzeigen');
    assert.match(anomBadge.textContent, /ÜBERLADUNG \(14\)/);

    // Dungeon-Anomalie auf Ebene 2 (deterministisch) + Kampfbonus
    Game.state.dungeonLevel = 2;
    Game.state.dungeonType = 'military';
    Game.state.player = { x: 2, y: 2 };
    Game.state.currentMap = Array.from({ length: 20 }, (_, y) =>
        Array.from({ length: 20 }, (_, x) => (x === 0 || y === 0 || x === 19 || y === 19 ? '#' : '.'))
    );
    const mech = w.DungeonMechanisms.ensureLevelMechanisms(Game.state);
    assert.ok(mech.anomaly, 'Dungeon-Ebene 2 muss eine Anomalie erzeugen');
    assert.ok(['cryo_leak', 'rad_surge', 'overcharge_grid'].includes(mech.anomaly.id));

    w.UI.update(true);
    assert.ok(!anomBadge.classList.contains('hidden'), 'HUD muss Dungeon-Anomalie anzeigen');
    assert.ok(anomBadge.textContent.includes(mech.anomaly.title));

    // Stabilisierung einer rad_surge-Anomalie über Schalter
    mech.anomaly.id = 'rad_surge';
    mech.anomaly.title = 'RAD-LEITUNG';
    mech.anomaly.stabilized = false;
    const sw = mech.switches[0];
    assert.ok(sw, 'Dungeon braucht mindestens einen Schalter');
    Game.state.player.x = sw.x;
    Game.state.player.y = sw.y;
    const stabRes = w.DungeonMechanisms.activateSwitch(Game, sw.x, sw.y);
    assert.equal(stabRes, true, 'Schalter muss auslösen und rad_surge stabilisieren');
    assert.equal(mech.anomaly.stabilized, true);

    // Kampfeffekt durch overcharge_grid + _plasmaOverchargeTurns
    mech.anomaly.id = 'overcharge_grid';
    mech.anomaly.stabilized = false;
    Game.state.equip.weapon = { id: 'laser_pistol', count: 1 };
    Game.addToInventory('ammo_cell', 10);
    w.Combat.ended = false;
    w.Combat.turn = 'player';
    w.Combat.enemy = { id: 'ghoul', name: 'Test-Ghul', hp: 500, maxHp: 500, dmg: 1, xp: [10, 10], loot: 0 };
    w.Combat.render = () => {};
    w.Combat.log = () => {};
    const origRandom = w.Math.random;
    w.Math.random = () => 0.01; // sicherer Treffer im JSDOM-Fenster
    try {
        w.Combat.playerAttack(1);
    } finally {
        w.Math.random = origRandom;
    }
    assert.equal(Game.state._plasmaOverchargeTurns, 13, 'Energiewaffen-Angriff verbraucht 1 Überladungs-Zug');
});

test('v15.61: Pillar 3 — Coop 2.0 Boss-Phasen, Telegraph-Konter, Ausweichen, Trupp-Kombo & Trupp-Missionen', () => {
    const players = [
        { uid: 'u1', hp: 120, maxHp: 120, str: 6, per: 8, agi: 6, armor: 4, damage: 30, crit: 5, stimpacks: 2, heal: 30, weaponPerk: 1, ranged: false, ammo: 0, ammoCost: 0 },
        { uid: 'u2', hp: 120, maxHp: 120, str: 6, per: 8, agi: 6, armor: 4, damage: 30, crit: 5, stimpacks: 2, heal: 30, weaponPerk: 1, ranged: false, ammo: 0, ammoCost: 0 },
    ];
    const boss = { id: 'boss_mech', name: 'Wächter-Mech', hp: 250, dmg: 20, xp: [100, 100], loot: 50, drops: [], isBoss: true };
    let state = startSharedCombat({ id: 'b0'.repeat(16), teamId: 't0'.repeat(16), sectorX: 5, sectorY: 5, enemy: boss, players });
    assert.equal(state.bossPhase, 1);
    assert.equal(state.bossTelegraph, null);

    // Spieler 1 gibt Deckungsfeuer -> Trupp-Kombo (+25% DMG) wird scharfgemacht
    const rng = () => 0.2;
    state = advanceSharedCombat(state, { uid: 'u1', revision: state.revision, action: 'cover' }, rng);
    assert.equal(state.comboArmed?.by, 'u1');
    assert.equal(state.comboArmed?.bonusPct, 25);

    // Spieler 2 nutzt Kombo-Treffer -> Boss fällt unter 66% HP -> Phase 2 + Telegraph aktiv!
    state = advanceSharedCombat(state, { uid: 'u2', revision: state.revision, action: 'attack', part: 0 }, rng);
    assert.equal(state.lastEvent?.after?.combo, true, 'Partner-Treffer muss Trupp-Kombo auslösen');
    assert.equal(state.bossPhase, 2, 'Boss muss bei <=66% HP in Phase 2 wechseln');
    assert.ok(state.bossTelegraph, 'Phasenwechsel muss Boss-Telegraph auslösen');

    // Spieler 1 kontert den Telegraph über die dynamische Schwachstelle (part === 3) -> Telegraph unterbrochen!
    state = advanceSharedCombat(state, { uid: 'u1', revision: state.revision, action: 'attack', part: 3 }, rng);
    assert.equal(state.lastEvent?.interrupted, true, 'Treffer auf Schwachstelle (part 3) muss Boss-Telegraph unterbrechen');
    assert.equal(state.bossTelegraph, null);

    // Spieler 2 weicht bei aktivem Telegraph aus -> 75% Schadensreduktion gegen boss-aoe
    state.bossTelegraph = { kind: 'reactor_shock', title: 'REAKTOR-SCHOCKWELLE', dmgMult: 1.5, phase: 3 };
    const hp1Before = state.players[0].hp;
    const hp2Before = state.players[1].hp;
    state = advanceSharedCombat(state, { uid: 'u2', revision: state.revision, action: 'evade' }, rng);
    assert.equal(state.lastEvent?.type, 'boss-aoe');
    const dmgP1 = hp1Before - state.players[0].hp;
    const dmgP2 = hp2Before - state.players[1].hp;
    assert.ok(dmgP2 < dmgP1, `Ausweichender Spieler (${dmgP2}) muss deutlich weniger AoE-Schaden als stehender (${dmgP1}) nehmen`);

    // Firebase-Coop-Client markiert E3-Boss mit isBoss: true & erlaubt evade
    const fbSrc = readFileSync(join(ROOT, 'src/multiplayer/firebase-coop-client.mjs'), 'utf8');
    assert.match(fbSrc, /isBoss:\s*true/);
    assert.match(fbSrc, /'evade'/);

    // Trupp-Mission & Trupp-Befehle in CoopTactical
    assert.equal(Object.keys(COOP_SQUAD_ORDERS).length, 3);
    const ch = getCoopSquadChallenge('team-alpha', '2026-11-24');
    assert.equal(ch.progress, 0);
    const step1 = advanceSquadChallenge(ch, ch.kind === 'tactical' ? 'ping' : ch.kind, 1);
    assert.equal(step1.challenge.progress, 1);
});

test('v15.61: 3D Browser-Cache, Vorladen & Engine-Warmup', async () => {
    const swSrc = readFileSync(join(ROOT, 'sw.js'), 'utf8');
    assert.match(swSrc, /CACHE_3D_NAME\s*=\s*'pipboy3000-3d-/);
    assert.match(swSrc, /PRECACHE_3D/);
    assert.match(swSrc, /CLEAR_3D_CACHE/);
    assert.match(swSrc, /url\.pathname\.endsWith\('\/world3d\.js'\)/);

    const w = setup();
    const cacheMap = new Map();
    w.caches = {
        async open(name) {
            if (!cacheMap.has(name)) cacheMap.set(name, new Map());
            const store = cacheMap.get(name);
            return {
                async match(req) {
                    const key = typeof req === 'string' ? req : req?.url || '';
                    return store.get(key) || store.get('world3d.js') || undefined;
                },
                async put(req, res) {
                    const key = typeof req === 'string' ? req : req?.url || '';
                    store.set(key, res);
                }
            };
        },
        async keys() { return Array.from(cacheMap.keys()); },
        async delete(name) { return cacheMap.delete(name); }
    };
    w.fetch = async (url) => ({
        ok: true,
        url,
        clone() { return { ok: true, url }; }
    });

    // World3DEngine laden & Warmup prüfen
    w.eval(readFileSync(join(ROOT, 'world3d.js'), 'utf8'));
    assert.equal(w.World3D.getPreloadMode(), 'wifi');
    assert.equal(w.World3D.setPreloadMode('always'), 'always');
    assert.equal(w.PipSettings.get('preload3d'), 'always');

    const status = await w.World3D.warmup({ force: true, compileShaders: false });
    assert.equal(status.cached, true, '3D-Bundle muss im Browser-Cache abgelegt werden');
    assert.equal(status.warmed, true, 'World3DEngine.warmup() muss Texturen & shared assets vorladen');
    assert.ok(w.World3DEngine.getWarmupInfo().sharedGeometries > 0, 'Gemeinsame Geometrien müssen vorgebaut sein');

    // Cache wieder leeren
    const cleared = await w.World3D.clearCache();
    assert.equal(cleared.cleared, true);
    const afterClear = await w.World3D.getCacheStatus();
    assert.equal(afterClear.cached, false);

    // Einstellungs-Modal zeigt Vorlade-Optionen & Cache-Steuerung
    w.UI.showSettings();
    const modal = w.document.getElementById('ui-dialog-overlay');
    assert.ok(modal, 'Einstellungs-Modal muss öffnen');
    assert.ok(modal.querySelector('[data-setting-preload3d="always"]'));
    assert.ok(modal.querySelector('#settings-3d-cache-status'));
    assert.ok(modal.querySelector('#btn-3d-warmup-now'));
    assert.ok(modal.querySelector('#btn-3d-cache-clear'));
    if (typeof w.UI.leaveDialog === 'function') w.UI.leaveDialog();
});
