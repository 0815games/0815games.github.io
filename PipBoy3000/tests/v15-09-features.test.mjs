import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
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
  w.UI.error = () => {};
  w.UI.update = () => {};
  w.UI.switchView = () => Promise.resolve();
  w.Game.saveGame = () => {};
  return { w, g: w.Game, dom };
}

test('BossTelegraph: erkennt Boss-Profile und erlaubt V.A.T.S.-Körperteil- & Item-Konter', () => {
  const { w, g, dom } = setup();
  const c = w.Combat;
  const tg = w.BossTelegraph;
  assert.ok(tg, 'window.BossTelegraph existiert');

  const robotBoss = { id: 'apex_koloss', name: 'Wachbot-Koloss OMEGA', bossBaseId: 'sentryBot', bossDungeonType: 'military', hp: 500, maxHp: 500, dmg: 25, isBoss: true };
  const beastBoss = { id: 'apex_deathclaw', name: 'Matriarchin der Todeskrallen', bossBaseId: 'deathclaw', bossDungeonType: 'cave', hp: 500, maxHp: 500, dmg: 25, isBoss: true };
  const mutantBoss = { id: 'apex_behemoth', name: 'Supermutanten-Behemoth', hp: 500, maxHp: 500, dmg: 25, isBoss: true };

  assert.equal(tg.pickForEnemy(robotBoss).id, 'overcharge');
  assert.equal(tg.pickForEnemy(beastBoss).id, 'frenzy');
  assert.equal(tg.pickForEnemy(mutantBoss).id, 'smash');

  // Kampf starten, Boss lädt Telegraph nach erstem Zug
  c.start({ ...robotBoss });
  assert.equal(c.enemy._bossTelegraph, null);
  c.enemyTurn();
  assert.ok(c.enemy._bossTelegraph, 'Boss bereitet nach Runde 1 einen Telegraphen vor');
  assert.equal(c.enemy._bossTelegraph.id, 'overcharge');

  // UI-Banner & Konter-Badge im V.A.T.S. prüfen
  const root = w.document.createElement('div');
  root.id = 'view-container';
  const headerWrap = w.document.createElement('div');
  const nameEl = w.document.createElement('div'); nameEl.id = 'enemy-name';
  headerWrap.appendChild(nameEl);
  const hpWrap = w.document.createElement('div');
  const hpBar = w.document.createElement('div'); hpBar.id = 'enemy-hp-bar';
  hpWrap.appendChild(hpBar);
  const targets = w.document.createElement('div'); targets.id = 'vats-targets-container';
  root.appendChild(headerWrap); root.appendChild(hpWrap); root.appendChild(targets);
  w.document.body.appendChild(root);

  w.UI.renderCombat();
  const banner = w.document.getElementById('vats-boss-telegraph');
  assert.ok(banner && banner.textContent.includes('ÜBERLADENER PLASMA-STRAHL'), 'V.A.T.S. zeigt Boss-Telegraphen-Warnung');
  assert.ok(targets.innerHTML.includes('KONTER!'), 'Passende V.A.T.S.-Trefferzone zeigt KONTER!-Badge');

  // Konter per EMP-Granate unterbricht den Telegraphen
  g.state.inventory = [{ id: 'emp_grenade', count: 1 }];
  c.turn = 'player';
  const used = c.useCombatItem('emp_grenade');
  assert.equal(used, true);
  assert.equal(c.enemy._bossTelegraph, null, 'EMP-Granate unterbricht Boss-Telegraphen');

  // Konter per Körperteil ('legs' gegen frenzy)
  c.start({ ...beastBoss });
  c.enemy._bossTelegraph = tg.pickForEnemy(c.enemy);
  const legIdx = c.bodyParts.findIndex(p => p.key === 'legs');
  assert.ok(legIdx >= 0, 'Beast-Boss besitzt Beine als Zielzone');
  const origRand = w.Math.random;
  w.Math.random = () => 0.01;
  try {
    c.turn = 'player';
    c.playerAttack(legIdx);
  } finally {
    w.Math.random = origRand;
  }
  assert.equal(c.enemy._bossTelegraph, null, 'Beintreffer kontert Sprung-Raserei');

  dom.window.close();
});

test('WorldWeather.getTacticalEffects: Sicht-, Treffer- & Regen-Dämpfung wirken im Freien und ruhen im Schutz', () => {
  const { w, g, dom } = setup();
  g.state.dungeonLevel = 0;
  g.state.inCity = false;
  g.state.view = 'world';
  g.state.zone = 'Ödland';

  g.state.weather = { kind: 'dust', turnsLeft: 5 };
  const dustFx = w.WorldWeather.getTacticalEffects(g.state);
  assert.equal(dustFx.losRadiusMod, -2);
  assert.equal(dustFx.hitMod, -5);

  const clearState = { ...g.state, weather: { kind: 'clear', turnsLeft: 5 } };
  w.Combat.start('raider');
  const clearHit = w.Combat.calculateHitChance(0);
  g.state.weather = { kind: 'dust', turnsLeft: 5 };
  const dustHit = w.Combat.calculateHitChance(0);
  assert.ok(dustHit <= clearHit, 'Staubwind senkt Trefferchance im Freien oder hält Minimum');
  assert.equal(w.WorldWeather.getTacticalEffects(clearState).hitMod, 0);

  g.state.weather = { kind: 'rain', turnsLeft: 5 };
  const rainFx = w.WorldWeather.getTacticalEffects(g.state);
  assert.equal(rainFx.radCloudDampen, 0.65);

  g.state.weather = { kind: 'radstorm', turnsLeft: 5 };
  assert.equal(w.WorldWeather.getTacticalEffects(g.state).losRadiusMod, -3);

  // Im Dungeon keine Wettermali
  g.state.dungeonLevel = 1;
  const indoorFx = w.WorldWeather.getTacticalEffects(g.state);
  assert.equal(indoorFx.kind, 'radstorm');
  assert.equal(indoorFx.losRadiusMod, 0);
  assert.equal(indoorFx.hitMod, 0);
  assert.equal(indoorFx.radCloudDampen, 1);
  assert.equal(indoorFx.label, null);

  dom.window.close();
});

test('Dungeon-Requisiten & Straßen-Rendering für alle 5 Dungeon-Typen laufen fehlerfrei', () => {
  const { w, g, dom } = setup();
  const calls = [];
  const ctx = {
    fillStyle: '', strokeStyle: '', lineWidth: 1,
    fillRect: (...a) => calls.push(['fillRect', ...a]),
    strokeRect: (...a) => calls.push(['strokeRect', ...a]),
    beginPath: () => {}, closePath: () => {},
    moveTo: () => {}, lineTo: () => {}, arc: () => {}, ellipse: () => {},
    fill: () => {}, stroke: () => {}
  };
  g.TILE = 20;
  g.MAP_W = 10;
  g.MAP_H = 10;
  const map = Array.from({ length: 10 }, () => Array.from({ length: 10 }, () => '.'));
  map[2][2] = '#';

  for (const dt of ['market', 'military', 'tower', 'raider', 'cave']) {
    g.state.dungeonLevel = 1;
    g.state.dungeonType = dt;
    calls.length = 0;
    g.drawFloorDetail(ctx, 3, 3, '.', null);
    g.drawConnectedWall(ctx, 2, 2, map);
    assert.ok(calls.length > 0, `Dungeon-Typ ${dt} zeichnet Boden und Wände`);
  }
  g.state.dungeonLevel = 0;
  calls.length = 0;
  g.drawRoad(ctx, 4, 4);
  assert.ok(calls.length > 0, 'drawRoad zeichnet Straßen-Details');

  dom.window.close();
});

test('Lazy-Chunk patch_notes_archive.js existiert, wird im SW gecacht und entlastet app.js', () => {
  assert.ok(existsSync(join(ROOT, 'patch_notes_archive.js')), 'patch_notes_archive.js wurde gebaut');
  const sw = readFileSync(join(ROOT, 'sw.js'), 'utf8');
  assert.match(sw, /\.\/patch_notes_archive\.js/);
  const appJs = readFileSync(join(ROOT, 'app.js'), 'utf8');
  assert.ok(!appJs.includes('14.0.98'), 'Historische Patch-Notes (<=14.x) sind aus app.js ausgelagert');

  const { w, dom } = setup();
  assert.ok(Array.isArray(w.GameData.RELEASED_PATCHES) && w.GameData.RELEASED_PATCHES.length >= 9);
  assert.equal(typeof w.GameData.loadPatchArchive, 'function');
  dom.window.close();
});

test('Playwright-Viewport-Check-Skript und CI-Workflow-Job sind konfiguriert', async () => {
  const mod = await import('../tools/viewport-check.mjs');
  assert.deepEqual(mod.VIEWPORTS.map(v => v.name), ['desktop', 'mobile-portrait', 'mobile-landscape']);
  const wf = readFileSync(join(ROOT, '..', '.github', 'workflows', 'pipboy-verify.yml'), 'utf8');
  assert.match(wf, /viewport-check:/);
  assert.match(wf, /node tools\/viewport-check\.mjs/);
});
