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

function setupEngineWithGroups(window) {
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  engine._ensureSharedAssets();
  engine.staticGroup = new THREE.Group();
  engine.fogGroup = new THREE.Group();
  engine.neighborGroup = new THREE.Group();
  engine.dynamicGroup = new THREE.Group();
  engine.fxGroup = new THREE.Group();
  engine.scene = new THREE.Scene();
  engine.scene.add(engine.staticGroup, engine.fogGroup, engine.neighborGroup, engine.dynamicGroup, engine.fxGroup);
  engine.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  engine.renderer = { render() {}, compile() {}, shadowMap: {} };
  engine.lightShaftGroup = new THREE.Group();
  engine.lightShaftGroup.userData.shaftMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0 });
  engine.localLightPool = [new THREE.PointLight(0xfef08a, 0, 7.2, 1.8)];
  engine.entityCache = {
    animatedWaterBase: [], towerLights: [], radOrbs: [], campFlames: [],
    ambientBugs: [], cityRings: [], cityRadars: [], dungeonPulses: [], dungeonFlames: [],
    monsters: [], companions: [], coopPings: [], stepDust: [], weatherPts: null, weatherKind: '',
    streetLamps: [], streetLampCones: null
  };
  return engine;
}

test('Bug 1 (v15.61): Straßenlaternen zeigen nachts sichtbaren Lichtkegel & Boden-Lichtkreis (tagsüber aus)', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, ExploredCodec } = window;
  const engine = setupEngineWithGroups(window);

  // Straßen-Tile bei (3, 0) erfüllt ((3*13 + 0*7) & 31) === 7; (11, 2) => (143+14)&31 = 29; (15, 0) => 195&31 = 3!
  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  for (let x = 0; x < 50; x++) map[10][x] = '='; // x=17, y=10 => (17*13 + 70) = 291, 291 & 31 = 3!
  Game.state = {
    view: 'map',
    sector: { x: 3, y: 2 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 17, y: 11, rot: 0 },
    explored: { 's:3,2': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    dungeonLevel: 0
  };

  engine._buildStaticTerrain(Game);
  assert.ok(engine.entityCache.streetLamps.length >= 1, 'Straßenlaternen wurden platziert');
  const slc = engine.entityCache.streetLampCones;
  assert.ok(slc && slc.coneMesh && slc.poolMesh, 'Straßenlaternen erhalten Abwärts-Lichtkegel- & Bodenlicht-Mesh');

  // Mittag (phase 0.5 -> darkness ~ 0): Kegel & Pool aus
  engine._updateAtmosphere(Game, 0.5, { kind: 'clear' });
  assert.equal(slc.coneMesh.visible, false, 'Tagsüber kein Laternen-Lichtkegel sichtbar');
  assert.equal(slc.poolMesh.visible, false, 'Tagsüber kein Laternen-Bodenkreis sichtbar');

  // Nacht (phase 0.0 -> darkness > 0.5): Kegel & Pool sichtbar mit deutlicher Opazität
  engine._updateAtmosphere(Game, 0.0, { kind: 'clear' });
  assert.equal(slc.coneMesh.visible, true, 'Nachts ist der Laternen-Lichtkegel sichtbar');
  assert.equal(slc.poolMesh.visible, true, 'Nachts ist der Laternen-Bodenlichtkreis sichtbar');
  assert.ok(slc.coneMat.opacity >= 0.14, 'Laternen-Lichtkegel hat nachts erkennbare Deckkraft');
  assert.ok(slc.poolMat.opacity >= 0.24, 'Laternen-Bodenlichtkreis hat nachts erkennbare Deckkraft');
});

test('Bug 2 (v15.61): Keine 5 störenden Lichtkegel beim Laufen um den Spieler im Ödland/Overworld', () => {
  const stageSrc = read('src/game/world3d/overworld_stage.js');
  assert.doesNotMatch(stageSrc, /const shaftOffsets\s*=\s*\[\[-5\.2/, 'Die 5 schwebenden Zylinder-Kegel um den Spieler wurden entfernt');

  const { window } = loadBundle(APP_PATH);
  const { Game, ExploredCodec } = window;
  const engine = setupEngineWithGroups(window);

  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  Game.state = {
    view: 'map',
    sector: { x: 3, y: 2 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 25, y: 25, rot: 0 },
    explored: { 's:3,2': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    dungeonLevel: 0
  };
  engine._updateAtmosphere(Game, 0.5, { kind: 'clear' });
  assert.equal(engine.lightShaftGroup.visible, false, 'Im Ödland (wasteland) erscheinen keine Lichtschächte um den Spieler');
  assert.equal(engine.lightShaftGroup.children.length, 0, 'lightShaftGroup enthält keine 5 Kegel-Meshes mehr');
});

test('Bug 3a (v15.61): 3D-Terrain wird beim Aufdecken neuer Felder NICHT neu gebaut & Desktop-Tastenlauf hält flüssig ohne 5-Schritt-Stopp', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, UI, ExploredCodec } = window;
  const engine = setupEngineWithGroups(window);

  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  map[25][30] = 'V';
  const grid = new Array(2500).fill(' ');
  for (let y = 22; y <= 28; y++) {
    for (let x = 22; x <= 28; x++) grid[y * 50 + x] = '.';
  }
  Game.state = {
    view: 'map',
    sector: { x: 3, y: 2 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 25, y: 25, rot: 0 },
    explored: { 's:3,2': ExploredCodec.encodeGrid(grid) },
    dungeonLevel: 0
  };

  const sigBefore = engine._computeStaticSignature(Game);
  engine._buildStaticTerrain(Game);
  engine.lastStaticSig = sigBefore;
  const poiBefore = engine.staticGroup.children.find(c => c.userData && c.userData.fogTile === 25 * 50 + 30);
  assert.ok(poiBefore, 'POI-Gruppe bei (30,25) existiert vorab');
  assert.equal(poiBefore.visible, false, 'Unbekannter POI ist zunächst durch Nebel ausgeblendet');

  // Spieler läuft nach Osten und deckt (30,25) auf -> Signatur bleibt IDENTISCH (kein Terrain-Rebuild!)
  for (let y = 22; y <= 28; y++) {
    for (let x = 28; x <= 32; x++) grid[y * 50 + x] = '.';
  }
  Game.state.explored['s:3,2'] = ExploredCodec.encodeGrid(grid);
  Game.state.player.x = 29;
  const sigAfter = engine._computeStaticSignature(Game);
  assert.equal(sigAfter, sigBefore, 'Erkundung neuer Felder löst KEINEN kompletten 3D-Terrain-Rebuild aus');

  engine._syncFogAndReveal(Game);
  assert.equal(poiBefore.visible, true, 'Inkrementeller Nebel-Reveal blendet neu entdeckten POI sofort ohne Rebuild ein');

  // Desktop-Tastatur-Hold: kein harter 5-Schritt-Abbruch mehr
  const uiSrc = read('src/ui/ui_input.js');
  assert.doesNotMatch(uiSrc, /_keyWalkStreak.*>=\s*5/, 'Kein harter 5-Schritt-Abbruch mehr beim gedrückthalten der Bewegungstaste');
  assert.equal(typeof UI.startKeyHoldWalk, 'function', 'Kontinuierlicher Tastenlauf-Timer vorhanden');
  assert.equal(typeof UI.stopKeyHoldWalk, 'function', 'Sauberer Stopp bei KeyUp/Blur/Sektorwechsel vorhanden');
});

test('Bug 3b (v15.61): Kampfstart im 3D-Modus zeigt keinen 2D-Karten-Flash vor dem V.A.T.S.-3D-Menü', async () => {
  const { window } = loadBundle(APP_PATH);
  const { document } = window;
  const { Game, UI } = window;
  const events = [];

  Game.state = {
    view: 'map',
    sector: { x: 3, y: 2 },
    player: { x: 25, y: 25, rot: 0 },
    hp: 100,
    maxHp: 100,
    ap: 10,
    maxAp: 10,
    special: { S: 5, P: 5, E: 5, C: 5, I: 5, A: 5, L: 5 },
    stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LCK: 5 },
    skills: {},
    perks: [],
    equip: {},
    inventory: [],
    currentMap: Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.')),
    explored: {},
    dungeonLevel: 0,
    enemy: { id: 'radRoach', name: 'Rad-Kakerlake', hp: 20, maxHp: 20 }
  };

  window.World3D = {
    isEnabled: () => true,
    isActive: () => true,
    isVats3dEnabled: () => true,
    ensureReadyForMapView: () => {},
    ensureReadyForVats: () => { events.push('ensureReadyForVats'); },
    unmount: () => {
      events.push('unmount');
      const cvs = document.getElementById('game-canvas');
      if (cvs) cvs.classList.remove('hidden');
    },
    unmountWorldMap: () => {},
    unmountVats: () => {},
    unmountScene: () => {},
    unmountPreview: () => {}
  };

  UI.els = { view: document.createElement('div') };
  UI.toggleControls = () => {};
  UI.updateButtonStates = () => {};
  UI.update = () => {};
  UI.restoreOverlay = () => {};
  let switchErr = '';
  UI.error = (msg) => { switchErr = msg; };
  window.Combat.enemy = Game.state.enemy;
  window.Combat.bodyParts = window.VatsSystem.getBodyParts(window.Combat.enemy);
  document.body.appendChild(UI.els.view);
  UI.els.view.innerHTML = '<div id="map-view"><canvas id="game-canvas" class="hidden"></canvas></div>';

  const combatHtml = read('templates/combat.html');
  let fetchResolve;
  window.fetch = (url) => {
    events.push(`fetch:${String(url).split('?')[0]}`);
    return new Promise((resolve) => {
      fetchResolve = () => resolve({ ok: true, text: async () => combatHtml });
    });
  };

  const swPromise = UI.switchView('combat');
  await new Promise((r) => setTimeout(r, 15));
  // Während combat.html noch lädt, darf World3D.unmount() NOCH NICHT gefeuert haben und #game-canvas muss hidden bleiben!
  assert.equal(events.includes('unmount'), false, 'World3D.unmount() wird NICHT vor dem Laden von combat.html ausgelöst');
  assert.equal(document.getElementById('game-canvas')?.classList.contains('hidden'), true, '#game-canvas bleibt während des Ladevorgangs versteckt (kein 2D-Flash)');

  fetchResolve();
  await swPromise;

  const unmountIdx = events.indexOf('unmount');
  const vatsIdx = events.indexOf('ensureReadyForVats');
  assert.equal(switchErr, '', `switchView Fehler: ${switchErr}`);
  assert.ok(unmountIdx >= 0 && vatsIdx > unmountIdx, `Overworld wird erst nach HTML-Swap und direkt vor 3D-V.A.T.S. entladen (events=${JSON.stringify(events)})`);

  const enemyImg = document.getElementById('enemy-img');
  assert.ok(enemyImg && enemyImg.classList.contains('opacity-0'), '2D-Gegnerbild startet bei aktivem 3D-V.A.T.S. unsichtbar (opacity-0), damit kein 2D-Flash erscheint');
  assert.match(read('src/ui/ui_render_core.js'), /preloadTemplate\('combat'/, 'combat.html wird bereits beim Betreten der Kartenansicht vorgeladen');
});
