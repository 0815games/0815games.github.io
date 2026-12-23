import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');

test('v15.33 Bugfix 1: 3D-Live-Screenshot filtert relative CSS-URLs & blendet 2D-#game-canvas hinter #world3d-canvas aus', async () => {
  const bugSrc = read('src/ui/ui_bug_report.js');
  const engineSrc = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');

  assert.ok(bugSrc.includes("?!['\"]?data:"), 'collectSameOriginCss überspringt alle nicht-data: url(...) Regeln für Safari-foreignObject');
  assert.match(bugSrc, /world3d-canvas/, 'collectVisibleCanvases erkennt #world3d-canvas und unterdrückt #game-canvas');
  assert.match(engineSrc, /gameCanvas\.classList\.add\('hidden'\)/, 'World3DEngine.mount() versteckt 2D-#game-canvas');
  assert.match(engineSrc, /gameCanvas\.classList\.remove\('hidden'\)/, 'World3DEngine.unmount() blendet #game-canvas wieder ein');

  const { window } = loadBundle(APP_PATH);
  const { document, UI, Game } = window;
  Game.state = { view: 'map', sector: { x: 4, y: 4 }, player: { x: 25, y: 25, rot: 0 }, hp: 40, maxHp: 40, lvl: 1, caps: 0 };

  document.body.innerHTML = `
    <div id="pipboy-case" style="width:640px;height:400px;">
      <div id="game-screen">
        <div id="main-content">
          <div id="view-container">
            <div id="map-view">
              <div id="world3d-stage" style="z-index:5;">
                <canvas id="world3d-canvas" width="640" height="360"></canvas>
              </div>
              <canvas id="game-canvas" width="640" height="360"></canvas>
            </div>
          </div>
        </div>
      </div>
    </div>`;

  const w3d = document.getElementById('world3d-canvas');
  const g2d = document.getElementById('game-canvas');
  const drawn = [];
  const origCreate = document.createElement.bind(document);
  document.createElement = (tag) => {
    const el = origCreate(tag);
    if (String(tag).toLowerCase() === 'canvas') {
      el.getContext = () => ({
        fillStyle: '', strokeStyle: '', lineWidth: 1, font: '',
        fillRect() {}, strokeRect() {}, fillText() {}, save() {}, restore() {}, beginPath() {}, rect() {}, clip() {},
        drawImage(src) { drawn.push(src && src.id); }
      });
      el.toDataURL = () => 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJ';
    }
    return el;
  };

  let synced = false;
  window.World3DEngine = {
    isMounted: () => true,
    sync: () => { synced = true; return true; }
  };

  const shot = await UI.captureBugScreenshot({ excludeSelector: '#bug-report-overlay' });
  assert.ok(shot && shot.dataUrl, 'Screenshot wird erzeugt');
  assert.equal(synced, true, 'captureBugScreenshot synchronisiert World3DEngine vor Aufnahme');
  assert.ok(drawn.includes('world3d-canvas'), '#world3d-canvas wird gezeichnet');
  assert.ok(!drawn.includes('game-canvas'), '2D-#game-canvas wird bei aktivem #world3d-canvas NICHT darübergezeichnet');
});

test('v15.33 Bugfix 2: Sektorwechsel per Click-Lauf über Sektorrand oder Rand-Klick', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, UI, ExploredCodec } = window;

  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  Game.state = {
    view: 'map',
    sector: { x: 4, y: 4 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 48, y: 25, rot: 0 },
    hp: 40, maxHp: 40, lvl: 1, xp: 0, caps: 0,
    stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
    equip: {},
    inventory: [],
    explored: { 's:4,4': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    dungeonLevel: 0
  };

  const changed = [];
  Game.changeSector = (nx, ny) => {
    changed.push({ nx, ny });
    Game.state.sector = { x: 5, y: 4 };
    Game.state.player.x = 0;
  };
  Game.startCombat = () => {};

  // Klick hinter den östlichen Sektorrand (tx = 51)
  const okOut = UI._startSectorAutoWalk(51, 25);
  assert.equal(okOut, true, 'Click-AutoWalk hinter den Sektorrand startet');
  assert.ok(Array.isArray(window.__pipMapPath) && window.__pipMapPath.length >= 1, 'AutoWalk-Pfad enthält finalen Sektor-Austrittsschritt');
  assert.equal(window.__pipMapPath[window.__pipMapPath.length - 1].isBorderExit, true);

  // Direktes Stehen am Rand (49, 25) + erneuter Klick auf (49, 25) verlässt den Sektor sofort
  UI.cancelSectorAutoWalk();
  Game.state.player.x = 49;
  Game.state.player.y = 25;
  const okEdge = UI._startSectorAutoWalk(49, 25);
  assert.equal(okEdge, true);
  assert.equal(changed.length, 1);
  assert.deepEqual(changed[0], { nx: 50, ny: 25 });
});

test('v15.33 Bugfix 3 & 4: Keine schwebenden Himmel-Inseln; Wasser (~) unpassierbar & mit Brücke (+) querbar', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, UI, ExploredCodec } = window;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  const engineSrc = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');

  assert.doesNotMatch(engineSrc, /const islets\s*=/, 'Schwebende Deko-Inseln (islets) wurden entfernt');

  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  for (let y = 0; y < 50; y++) map[y][27] = '~';
  map[24][27] = '+';

  Game.state = {
    view: 'map',
    sector: { x: 4, y: 4 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 26, y: 25, rot: 0 },
    hp: 40, maxHp: 40, lvl: 1, xp: 0, caps: 0,
    stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
    equip: {},
    inventory: [],
    explored: { 's:4,4': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    dungeonLevel: 0
  };
  Game.startCombat = () => {};

  Game.move(1, 0);
  assert.equal(Game.state.player.x, 26, 'Direktes Betreten von tiefem Wasser (~) ist gesperrt');
  assert.equal(UI._findSectorPath(26, 25, 27, 25, 20), null, 'AutoWalk-Ziel im Wasser (~) ist gesperrt');

  const bridgePath = UI._findSectorPath(26, 25, 28, 25, 20);
  assert.ok(bridgePath && bridgePath.some(p => p.x === 27 && p.y === 24), 'AutoWalk routet über die Brücke (+)');

  // Eingeschlossen von komplettem Fluss ohne Brücke -> ensureWalkableSpawn legt Brücke (+)
  const lockedMap = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  for (let y = 20; y <= 30; y++) {
    for (let x = 20; x <= 30; x++) {
      if (y === 20 || y === 30 || x === 20 || x === 30) lockedMap[y][x] = '~';
    }
  }
  Game.state.currentMap = lockedMap;
  Game.state.player = { x: 25, y: 25, rot: 0 };
  Game.ensureWalkableSpawn();
  const hasBridge = lockedMap.some(row => row.includes('+'));
  assert.equal(hasBridge, true, 'ensureWalkableSpawn schlägt eine Brücke (+), falls Wasser den Spieler völlig einschließt');

  // 3D-Terrain baut geerdete Ecksäulen ohne schwebende Objekte
  engine.staticGroup = new THREE.Group();
  engine.entityCache = { animatedWaterBase: [], towerLights: [], radOrbs: [], campFlames: [], ambientBugs: [], cityRings: [], cityRadars: [], dungeonPulses: [], dungeonFlames: [] };
  engine._ensureSharedAssets();
  engine._buildStaticTerrain(Game);
  const skyFloating = engine.staticGroup.children.filter(c => c && c.position && c.position.y > 1.4 && (Math.abs(c.position.x) > 28 || Math.abs(c.position.z) > 28));
  assert.equal(skyFloating.length, 0, 'Keine schwebenden Objekte außerhalb des Sektors im 3D-Hintergrund');
});

test('v15.33 3D-POI-Details: Vault-Rampe, Brunnen-Eimer, Mart-Vordach, Funkturm-Verstrebung & Geisterstadt-Bretter', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  engine._ensureSharedAssets();
  engine.entityCache = { towerLights: [], cityRings: [], cityRadars: [], dungeonPulses: [], dungeonFlames: [] };

  assert.ok(engine._createPoiProp('V', false, {}).children.length >= 7, 'Vault 101 zeigt Dachrahmen, Lüfter & Eingangsrampe');
  assert.ok(engine._createPoiProp('X', false, {}).children.length >= 5, 'Truhe zeigt Stufendeckel & Eckbeschläge');
  assert.ok(engine._createPoiProp('b', false, {}).children.length >= 8, 'Brunnen zeigt Kurbel, Seil, Eimer & Wasserspiegel');
  assert.ok(engine._createPoiProp('S', false, {}).children.length >= 7, 'Super-Duper-Mart zeigt Klimagerät & Vordach');
  assert.ok(engine._createPoiProp('K', false, {}).children.length >= 9, 'Funkturm zeigt Verstrebungsringe & Richtfunk-Trommel');
  assert.ok(engine._createPoiProp('G', false, {}).children.length >= 6, 'Geisterstadt zeigt Schornstein & vernagelte Bretter');
});
