import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function setup() {
  const dom = loadBundle(join(ROOT, 'app.js'));
  const w = dom.window;
  w.localStorage.clear();
  w.Game.initCanvas = () => {};
  w.Game.initCache = () => {};
  w.Game.renderStaticMap = () => {};
  w.Game.init(null, null, 0, 'TestRunner', { hardcoreMode: false });
  w.UI.log = () => {};
  w.UI.showToast = () => {};
  w.UI.update = () => {};
  w.UI.switchView = () => Promise.resolve();
  w.Game.saveGame = () => {};
  return { w, g: w.Game, dom };
}

test('v15.57: Interaktive 3D-Umgebungsobjekte (Schrottauto, Gift-Fass, Funkmast, Versteck)', () => {
  const { w, g, dom } = setup();
  try {
    const map = Array.from({ length: 50 }, () => Array(50).fill('.'));
    map[10][10] = 'h';
    map[15][15] = '^';
    map[20][20] = '=';
    g.state.worldSeed = 101;
    g.state.dungeonLevel = 0;
    g.state.sector = { x: 2, y: 3 };
    g.state.currentMap = map;
    g.state.sectorTerrainEvents = {};
    g.state.player = { x: 25, y: 25, rot: 0 };

    const events = w.TerrainSystem.ensureSectorEvents(g.state);
    assert.ok(events.some(e => e.type === 'radio_tower'), 'Funkmast wird platziert');
    assert.ok(events.some(e => e.type === 'buried_cache'), 'Bergfuß-Versteck wird platziert');
    assert.ok(events.some(e => e.type === 'scrap_car'), 'Schrottauto wird platziert');
    assert.ok(events.some(e => e.type === 'toxic_barrel'), 'Gift-Fass wird platziert');

    const barrel = events.find(e => e.type === 'toxic_barrel');
    assert.equal(w.TerrainSystem.canRemoteInteract(barrel, barrel.x + 3, barrel.y), true, 'Gift-Fass kann aus 3 Feldern Entfernung gesprengt werden');
    assert.equal(w.TerrainSystem.canRemoteInteract(barrel, barrel.x + 6, barrel.y), false);

    // Monster in Explosionsreichweite platzieren & Fass sprengen
    map[barrel.y][barrel.x + 1] = 'M';
    g.state.monsters = [{ id: 'radRoach', name: 'Rad-Kakerlake', x: barrel.x + 1, y: barrel.y, hp: 10, maxHp: 10, alerted: false }];
    let fxCalled = null;
    w.World3D.triggerTerrainEventFx = (tx, ty, kind) => { fxCalled = { tx, ty, kind }; return true; };

    const okBarrel = w.TerrainSystem.triggerEventAt(g, barrel.x, barrel.y);
    assert.equal(okBarrel, true);
    assert.equal(barrel.triggered, true);
    assert.equal(g.state.monsters.length, 0, 'Fass-Explosion schaltet nahes Monster aus');
    assert.equal(map[barrel.y][barrel.x + 1], '.', 'Besiegtes Monster räumt Karte');
    assert.deepEqual(fxCalled, { tx: barrel.x, ty: barrel.y, kind: 'toxic_barrel' });

    // Schrottauto plündern
    const car = events.find(e => e.type === 'scrap_car');
    const capsBefore = g.state.caps;
    const okCar = w.TerrainSystem.triggerEventAt(g, car.x, car.y);
    assert.equal(okCar, true);
    assert.equal(car.triggered, true);
    assert.ok(g.state.caps > capsBefore, 'Schrottauto gewährt Kronkorken');
    assert.equal(fxCalled.kind, 'scrap_car');

    // 3D-Stage hat Raycasting auf interactiveProps + Modelle + triggerTerrainEventFx
    const stageSrc = readFileSync(join(ROOT, 'src/game/world3d/overworld_stage.js'), 'utf8');
    assert.ok(stageSrc.includes('interactiveProps'), '3D-Stage sammelt anklickbare 3D-Objekte');
    assert.ok(stageSrc.includes("ev.type === 'scrap_car'") && stageSrc.includes("ev.type === 'toxic_barrel'"));
    assert.ok(stageSrc.includes('triggerTerrainEventFx('));
  } finally {
    dom.window.close();
  }
});

test('v15.57: Wetter-Gameplay 2.0 — Nässe verstärkt EMP/Blitz & Sturm senkt Gegner-/Taschenlampen-Sicht', () => {
  const { w, g, dom } = setup();
  try {
    const map = Array.from({ length: 50 }, () => Array(50).fill('.'));
    g.state.dungeonLevel = 0;
    g.state.inCity = false;
    g.state.view = 'world';
    g.state.zone = 'Ödland';
    g.state.currentMap = map;
    g.state.player = { x: 20, y: 20, rot: 0 };

    // Trocken & klar
    g.state.weather = { kind: 'clear', turnsLeft: 5 };
    const clearFx = w.WorldWeather.getTacticalEffects(g.state);
    assert.equal(clearFx.lightningEmpMult, 1);
    assert.equal(clearFx.enemySightMult, 1);
    assert.equal(clearFx.flashlightRangeMult, 1);

    // Regen + Fluss neben Spieler ('~') -> verstärkt EMP deutlich
    map[20][21] = '~';
    g.state.weather = { kind: 'rain', turnsLeft: 5 };
    const rainWaterFx = w.WorldWeather.getTacticalEffects(g.state);
    assert.equal(rainWaterFx.nearWater, true);
    assert.equal(rainWaterFx.lightningEmpMult, 1.6);

    // EMP-Granate im Regen/Wasser vs. Klar/Trocken
    w.Combat.start('protectron');
    g.state.inventory = [{ id: 'emp_grenade', count: 2 }];
    const hpStart = w.Combat.enemy.hp;
    w.Combat.turn = 'player';
    w.Combat.useCombatItem('emp_grenade');
    const rainEmpDmg = hpStart - w.Combat.enemy.hp;

    map[20][21] = '.';
    g.state.weather = { kind: 'clear', turnsLeft: 5 };
    w.Combat.start('protectron');
    g.state.inventory = [{ id: 'emp_grenade', count: 2 }];
    const hpStartDry = w.Combat.enemy.hp;
    w.Combat.turn = 'player';
    w.Combat.useCombatItem('emp_grenade');
    const dryEmpDmg = hpStartDry - w.Combat.enemy.hp;
    assert.ok(rainEmpDmg > dryEmpDmg, `EMP-Schaden im Regen/Wasser (${rainEmpDmg}) > trocken (${dryEmpDmg})`);

    // RAD-Sturm senkt Gegner-Sicht (aggroRange) & 3D-Taschenlampen-Reichweite
    g.state.weather = { kind: 'radstorm', turnsLeft: 5 };
    const stormFx = w.WorldWeather.getTacticalEffects(g.state);
    assert.ok(stormFx.enemySightMult < 0.7);
    assert.ok(stormFx.flashlightRangeMult < 0.7);

    // Monster steht 3 Felder entfernt -> bei RAD-Sturm (aggroRange=4 -> round(4*0.55)=2) nicht alarmiert!
    map[20][23] = 'M';
    g.state.monsters = [{ id: 'raider', name: 'Raider', x: 23, y: 20, hp: 30, maxHp: 30, aggroRange: 4, alerted: false }];
    w.SectorCreatures.stepCreatures(g, 'live');
    assert.equal(g.state.monsters[0].alerted, false, 'Sturm schränkt Gegner-Sichtweite ein');

    const stageSrc = readFileSync(join(ROOT, 'src/game/world3d/overworld_stage.js'), 'utf8');
    assert.ok(stageSrc.includes('flashlightRangeMult'), '3D-Taschenlampe nutzt flashlightRangeMult');
  } finally {
    dom.window.close();
  }
});

test('v15.57: Dungeon-Schalter, 3D-Kabel, Abkürzungstor, Geschütztürme & mehrphasige Boss-AoE', () => {
  const { w, g, dom } = setup();
  try {
    g.enterDungeon('military', 1);
    const mech = w.DungeonMechanisms.getLevelData(g.state);
    assert.ok(mech, 'DungeonMechanisms erstellt Level-Daten');
    assert.ok(mech.switches.length >= 1, 'Sicherheits-Konsole vorhanden');
    assert.ok(mech.cables.length >= 1, 'Kabel-Verbindung vorhanden');

    const sw = mech.switches[0];
    if (mech.gates.length > 0) {
      const gate = mech.gates[0];
      assert.equal(gate.opened, false);
      // Geschlossenes Tor blockiert Bewegung
      g.state.player.x = gate.x - 1;
      g.state.player.y = gate.y;
      g.move(1, 0);
      assert.equal(g.state.player.x, gate.x - 1, 'Verriegeltes Abkürzungs-Schott blockiert');
    }

    // Schalter aktivieren -> Tor öffnet & Türme werden verbündet
    const okSw = w.DungeonMechanisms.activateSwitch(g, sw.x, sw.y);
    assert.equal(okSw, true);
    assert.equal(sw.activated, true);
    if (mech.gates.length > 0) {
      assert.equal(mech.gates[0].opened, true, 'Abkürzungs-Schott entriegelt');
      assert.equal(g.state.currentMap[mech.gates[0].y][mech.gates[0].x], '.', 'Schott-Feld begehbar');
    }
    for (const t of mech.turrets) {
      assert.equal(t.friendly, true, 'Geschützturm nach Hack verbündet');
    }

    const dPropsSrc = readFileSync(join(ROOT, 'src/game/world3d/dungeon_props.js'), 'utf8');
    assert.ok(dPropsSrc.includes('buildDungeonMechanisms'), '3D-Dungeon-Requisiten zeichnen Kabel, Konsolen, Tore & Türme');

    // Mehrphasiger Boss + AoE-Warnzone + Ausweichen + leuchtende Schwachstelle
    const boss = { id: 'apex_koloss', name: 'Wachbot-Koloss', bossBaseId: 'sentryBot', bossDungeonType: 'military', hp: 300, maxHp: 300, dmg: 24, isBoss: true };
    w.Combat.start({ ...boss });
    assert.equal(w.Combat.enemy._bossPhase, 1);

    // Phase-2-Telegraph erzwingen & UI prüfen
    w.Combat.enemy.hp = 180;
    const ph = w.BossTelegraph.syncPhase(w.Combat.enemy);
    assert.equal(ph.changed, true);
    assert.equal(ph.phase, 2);

    const tg = w.BossTelegraph.pickForEnemy(w.Combat.enemy);
    assert.equal(tg.isAoe, true, 'Ab Phase 2 erzeugt Boss AoE-Telegraph');
    w.Combat.enemy._bossTelegraph = tg;
    w.BossTelegraph.syncChargeWeakPart(w.Combat.enemy, w.Combat.bodyParts);
    const weakIdx = w.Combat.bodyParts.findIndex(p => p.key === 'weak');
    assert.ok(weakIdx >= 0, 'Leuchtende Schwachstelle weak wird bei Boss-Aufladung eingeblendet');

    // UI rendert Phase, AoE-Warnzone & Ausweich-Button
    const root = w.document.createElement('div');
    root.id = 'view-container';
    const nameEl = w.document.createElement('div'); nameEl.id = 'enemy-name';
    const hpBar = w.document.createElement('div'); hpBar.id = 'enemy-hp-bar';
    const targets = w.document.createElement('div'); targets.id = 'vats-targets-container';
    root.append(nameEl, hpBar, targets);
    w.document.body.appendChild(root);
    w.UI.renderCombat();
    const evadeBtn = w.document.getElementById('btn-combat-evade');
    assert.ok(evadeBtn, 'Ausweichen-Button im Boss-Telegraph vorhanden');

    // Ausweichen reduziert AoE-Treffer deutlich
    const hpBeforeEvade = g.state.hp;
    w.Combat.turn = 'player';
    assert.equal(w.Combat.evadeTelegraph(), true);
    assert.equal(w.Combat.enemy._aoeEvaded, true);
    w.Math.random = () => 0.01;
    w.Combat.enemyTurn();
    const dmgTakenEvaded = hpBeforeEvade - g.state.hp;
    assert.ok(dmgTakenEvaded > 0 && dmgTakenEvaded <= 15, `Ausweichen dämpft Boss-AoE-Schaden (${dmgTakenEvaded})`);

    // Schwachstelle treffen bricht Boss-Aufladung ab
    w.Combat.enemy._bossTelegraph = w.BossTelegraph.pickForEnemy(w.Combat.enemy);
    w.BossTelegraph.syncChargeWeakPart(w.Combat.enemy, w.Combat.bodyParts);
    const wIdx = w.Combat.bodyParts.findIndex(p => p.key === 'weak');
    w.Combat.turn = 'player';
    w.Combat.playerAttack(wIdx);
    assert.equal(w.Combat.enemy._bossTelegraph, null, 'Treffer auf leuchtende Schwachstelle bricht Aufladung ab');

    const vatsSrc = readFileSync(join(ROOT, 'src/game/world3d/vats_stage.js'), 'utf8');
    assert.ok(vatsSrc.includes('aoeWarningMesh') && vatsSrc.includes('weakSpotOrb'), '3D-V.A.T.S. zeigt AoE-Warnzone & leuchtende Schwachstelle');
  } finally {
    dom.window.close();
  }
});
