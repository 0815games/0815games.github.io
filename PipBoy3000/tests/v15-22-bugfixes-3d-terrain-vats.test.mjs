import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

function makeMockCtx(ops = []) {
  return {
    canvas: { width: 800, height: 600, clientWidth: 800, clientHeight: 600 },
    fillStyle: '#000',
    strokeStyle: '#000',
    lineWidth: 1,
    globalAlpha: 1,
    font: '12px monospace',
    textAlign: 'left',
    textBaseline: 'alphabetic',
    shadowBlur: 0,
    shadowColor: '#000',
    save() { ops.push({ op: 'save' }); },
    restore() { ops.push({ op: 'restore' }); },
    scale(x, y) { ops.push({ op: 'scale', x, y }); },
    rotate(a) { ops.push({ op: 'rotate', a }); },
    translate(x, y) { ops.push({ op: 'translate', x, y }); },
    setTransform() {},
    beginPath() {},
    closePath() {},
    moveTo() {},
    lineTo() {},
    quadraticCurveTo() {},
    arc() {},
    ellipse() {},
    rect() {},
    roundRect() {},
    clip() {},
    fill() {},
    stroke() {},
    clearRect() {},
    fillRect(x, y, w, h) { ops.push({ op: 'fillRect', x, y, w, h }); },
    strokeRect() {},
    fillText(txt, x, y) { ops.push({ op: 'fillText', txt, x, y }); },
    drawImage() { ops.push({ op: 'drawImage' }); },
    createRadialGradient() { return { addColorStop() {} }; },
    createLinearGradient() { return { addColorStop() {} }; }
  };
}

test('v15.22: Höhen (h/^/Y) und Tiefen (~) sind in 2D und 3D begehbar und alte eingeschlossene Sektoren brechen frei', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, UI, TerrainSystem, ExploredCodec } = window;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;

  // Eingeschlossener Sektor 2,2 (mit # Ring um Spieler + Ring aus ^, Y, ~ dahinter)
  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  for (let y = 18; y <= 32; y++) {
    for (let x = 18; x <= 32; x++) {
      if (y === 18 || y === 32 || x === 18 || x === 32) map[y][x] = '#';
    }
  }
  map[25][26] = 'h';
  map[25][27] = '^';
  map[25][28] = 'Y';
  map[25][29] = '+';
  map[25][30] = '~';

  Game.worldData = { '2,2': { layout: map, biome: 'mountain' } };
  Game.state = {
    view: 'map',
    worldSeed: 4242,
    sector: { x: 2, y: 2 },
    currentBiome: 'mountain',
    currentMap: map,
    player: { x: 25, y: 25, rot: 0 },
    hp: 40, maxHp: 40, lvl: 2, xp: 0, caps: 10,
    stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
    equip: {},
    inventory: [],
    explored: { 's:2,2': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    visitedSectors: ['2,2'],
    discoveredPOIs: {},
    dungeonLevel: 0
  };

  // ensureWalkableSpawn muss automatisch eine Bresche durch die einschließende #-Mauer schlagen
  Game.ensureWalkableSpawn();
  const edgeTargets = [[25, 0], [25, 49], [0, 25], [49, 25]];
  const pathToAnyEdge = edgeTargets.map(([ex, ey]) => UI._findSectorPath(25, 25, ex, ey, 56)).find(p => p && p.length > 0);
  assert.ok(pathToAnyEdge && pathToAnyEdge.length > 0, 'Spieler muss nach ensureWalkableSpawn aus einem eingeschlossenen #-Ring bis zum Sektorrand laufen können');

  // Höhen (h, ^, Y) und Tiefe (~) direkt per Game.move() betretbar (ohne zufälligen Zufallskampf im Schritt-Test)
  const origStartCombat = Game.startCombat;
  Game.startCombat = () => {};
  try {
    Game.move(1, 0);
    assert.equal(Game.state.player.x, 26, 'h muss begehbar sein');
    Game.move(1, 0);
    assert.equal(Game.state.player.x, 27, '^ (Bergpass) muss in der Oberwelt begehbar sein');
    assert.equal(TerrainSystem.getTacticalElevation(Game.state).label, 'BERGPASS');
    Game.move(1, 0);
    assert.equal(Game.state.player.x, 28, 'Y (Gipfel) muss in der Oberwelt begehbar sein');
    assert.equal(TerrainSystem.getTacticalElevation(Game.state).label, 'GIPFEL');
    Game.move(1, 0);
    assert.equal(Game.state.player.x, 29, '+ (Brücke) muss über Wasser begehbar sein');
    Game.move(1, 0);
    assert.equal(Game.state.player.x, 29, '~ (tiefes Wasser) darf in der Oberwelt nicht ohne Brücke betretbar sein');
    assert.equal(TerrainSystem.getTacticalElevation(Game.state, 30, 25).isDepth, true);
  } finally {
    Game.startCombat = origStartCombat;
  }

  // Auto-Walk-Pathfinding über ^, Y, ~ funktioniert in Oberwelt, blockiert aber im Dungeon
  const overworldPath = UI._findSectorPath(25, 25, 27, 25, 20);
  assert.ok(overworldPath && overworldPath.length === 2, 'Click-to-Move muss in der Oberwelt direkt über h und ^ führen');
  Game.state.dungeonLevel = 1;
  assert.equal(UI._findSectorPath(25, 25, 27, 25, 20), null, 'Im Dungeon bleiben ^-Ziele unpassierbar');
  Game.state.dungeonLevel = 0;

  // 3D-Höhenstufen stimmen überein
  assert.ok(engine._getTileElevationY('Y', false) > engine._getTileElevationY('^', false));
  assert.ok(engine._getTileElevationY('^', false) > engine._getTileElevationY('h', false));
  assert.ok(engine._getTileElevationY('~', false) < 0);
});

test('v15.22: 3D-Minimap dreht sich mit Kamera-Yaw und 3D-Navigationspfeil + HUD-#nav-pfeil zeigen Zielrichtung', () => {
  const { window } = loadBundle(APP_PATH);
  const { document, Game, Navigation, ExploredCodec } = window;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;

  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  Game.state = {
    view: 'map',
    sector: { x: 4, y: 4 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 25, y: 25, rot: 0 },
    nav: { x: 4, y: 2, name: 'Test-Ziel' },
    explored: { 's:4,4': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    dungeonLevel: 0
  };

  // Minimap-Rotation + N-Kompassposition testen
  const radarOps = [];
  const radarCtx = makeMockCtx(radarOps);
  Game.drawSectorRadar(radarCtx, 700, 400, 1000, { cameraYaw: Math.PI / 2 });
  assert.ok(radarOps.some(o => o.op === 'rotate' && Math.abs(o.a - Math.PI / 2) < 0.001), 'Minimap muss mit cameraYaw rotieren');
  const nCall = radarOps.find(o => o.op === 'fillText' && o.txt === 'N');
  assert.ok(nCall && nCall.x > 648, `Kompass-N muss bei yaw=+PI/2 nach rechts wandern (x=${nCall?.x})`);

  // HUD-#nav-pfeil rotiert bei aktivem World3D relativ zu orbit.yaw
  let navWrap = document.getElementById('nav-pfeil');
  if (!navWrap) {
    navWrap = document.createElement('div');
    navWrap.id = 'nav-pfeil';
    const c = document.createElement('canvas');
    c.width = 44;
    c.height = 44;
    const t = document.createElement('span');
    t.setAttribute('data-nav-text', '1');
    navWrap.appendChild(c);
    navWrap.appendChild(t);
    document.body.appendChild(navWrap);
  }
  const navOps = [];
  navWrap.querySelector('canvas').getContext = () => makeMockCtx(navOps);

  window.World3D.isActive = () => true;
  engine.orbit.yaw = Math.PI / 2;
  Navigation.aktualisiere();
  // Ziel liegt genau im Norden (grad = 0), Kamera schaut nach Westen (yaw = +PI/2) -> Pfeil muss um +PI/2 (nach rechts) drehen!
  assert.ok(navOps.some(o => o.op === 'rotate' && Math.abs(o.a - Math.PI / 2) < 0.05), '#nav-pfeil muss im 3D-Modus mit orbit.yaw gedreht werden');

  // 3D-Navigationspfeil in der Sektor-Szene
  const fakeGroup = () => {
    const ch = [];
    return { children: ch, add(o) { ch.push(o); }, remove(o) { const i = ch.indexOf(o); if (i >= 0) ch.splice(i, 1); } };
  };
  engine.container = document.body;
  engine.renderer = { render() {}, setSize() {}, dispose() {} };
  engine.scene = { background: null, fog: { color: { copy() {} } } };
  engine.camera = { position: { set() {} }, lookAt() {} };
  engine.staticGroup = fakeGroup();
  engine.dynamicGroup = fakeGroup();
  engine.fxGroup = fakeGroup();
  engine.navArrowGroup = { visible: false, position: { set(x, y, z) { this.x = x; this.y = y; this.z = z; } }, rotation: { y: 0 } };
  engine.mounted = true;
  engine.sync(Game, { x: 25, y: 25 }, 0.5, { kind: 'clear' });
  assert.equal(engine.navArrowGroup.visible, true, '3D-Navigationspfeil muss bei aktivem Ziel sichtbar sein');
  assert.ok(engine.navArrowGroup.position.z < 0, 'Bei Ziel im Norden (-Z) muss der 3D-Pfeil nördlich vor dem Spieler schweben');
});

test('v15.22: 3D-V.A.T.S.-Gegnermodelle sind für alle Archetypen hochdetailliert und Bug-Report erfasst 3D-Live-Canvases', () => {
  const { window } = loadBundle(APP_PATH);
  const { document, UI, Game } = window;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;

  // Quellcode-Check: alle 3 WebGLRenderer haben preserveDrawingBuffer: true & keine PCFSoftShadowMap mehr
  const src3d = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(p => readFileSync(join(ROOT, p), 'utf8')).join('\n');
  assert.doesNotMatch(src3d, /PCFSoftShadowMap/, 'PCFSoftShadowMap darf nirgends mehr verwendet werden (Three.js-Warnung)');
  const preserveMatches = src3d.match(/preserveDrawingBuffer:\s*true/g) || [];
  assert.equal(preserveMatches.length, 3, 'Alle 3 WebGLRenderer (Sektor, Weltkarte, V.A.T.S.) müssen preserveDrawingBuffer: true setzen');

  // Alle zentralen Gegner-Archetypen bauen detaillierte Multi-Mesh-Modelle mit vatsPartKey & Schatten
  const archetypes = [
    { id: 'radScorpion', name: 'Rad-Skorpion' },
    { id: 'mirelurk', name: 'Mirelurk' },
    { id: 'cazador', name: 'Cazador' },
    { id: 'protectron', name: 'Protectron' },
    { id: 'sentryBot', name: 'Wachbot' },
    { id: 'deathclaw', name: 'Todeskralle', isBoss: true },
    { id: 'superMutant', name: 'Supermutant' },
    { id: 'gecko', name: 'Gecko' },
    { id: 'nightstalker', name: 'Nachtpirscher' },
    { id: 'gulper', name: 'Schlinger' },
    { id: 'centaur', name: 'Zentaur' },
    { id: 'raider', name: 'Raider' },
    { id: 'gunner', name: 'Söldner' }
  ];
  for (const enemy of archetypes) {
    const built = engine._buildVatsEnemyModel(enemy);
    assert.ok(built.group.children.length >= 10, `${enemy.id} muss ein detailreiches 3D-Modell (>= 10 Teile, hat ${built.group.children.length}) besitzen`);
    assert.ok(built.partMap.size >= 3, `${enemy.id} muss mehrere anvisierbare V.A.T.S.-Teile registrieren`);
    assert.ok(built.group.children.some(m => m.userData && m.userData.vatsPartKey), `${enemy.id} muss Raycasting-PartKeys tragen`);
  }

  // Bug-Report Fallback priorisiert #world3d-canvas vor #world3d-radar-canvas
  document.body.innerHTML = `
    <div id="pipboy-case">
      <div id="world3d-stage">
        <canvas id="world3d-canvas" width="440" height="680"></canvas>
        <button id="world3d-radar-btn"><canvas id="world3d-radar-canvas" width="152" height="152"></canvas></button>
      </div>
      <div id="view-container">OK</div>
    </div>
  `;
  const bugJs = readFileSync(join(ROOT, 'src/ui/ui_bug_report.js'), 'utf8');
  assert.match(bugJs, /#worldmap-holo-canvas, #world3d-canvas, #vats-3d-canvas/, 'Hybrid-Fallback muss zuerst echte 3D-Hauptcanvases wählen');
  assert.match(bugJs, /srcCanvas\.id === 'world3d-radar-canvas'/, 'Minimap-Radar darf nicht als Haupt-SceneCanvas klassifiziert werden');
});
