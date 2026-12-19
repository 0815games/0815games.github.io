import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.19: 2D bleibt Standard, UI-Schalter sind verankert und fehlendes WebGL fällt sicher auf 2D zurück', async () => {
  const { window } = loadBundle(APP_PATH);
  const { document, PipSettings, World3D, UI, Game } = window;

  assert.equal(PipSettings.get('renderMode'), '2d', 'Standardmodus muss immer 2D bleiben');
  assert.equal(World3D.getMode(), '2d');
  assert.equal(World3D.isEnabled(), false);
  assert.equal(World3D.isActive(), false);

  // Charakter-Auswahl-Schalter in der ausgelieferten index.html vorhanden
  const indexHtml = readFileSync(join(ROOT, 'index.html'), 'utf8');
  assert.match(indexHtml, /data-render-mode-choice="2d"/, 'index.html muss 2D-Auswahl in Charakterwahl anbieten');
  assert.match(indexHtml, /data-render-mode-choice="3d"/, 'index.html muss 3D-Auswahl in Charakterwahl anbieten');

  // Map-HUD enthält #btn-toggle-3d
  const host = document.getElementById('view-container') || document.body;
  UI.mountMapView(host);
  const mapToggle = document.getElementById('btn-toggle-3d');
  assert.ok(mapToggle, 'Map-HUD muss #btn-toggle-3d besitzen');
  assert.equal(mapToggle.textContent.trim(), '3D');

  // Ohne WebGL (JSDOM) fällt setMode('3d') sauber auf '2d' zurück statt abzustürzen
  Game.state = { view: 'map', currentMap: [['.']], player: { x: 0, y: 0, rot: 0 } };
  const result = await World3D.setMode('3d', { silent: true });
  assert.equal(result, '2d');
  assert.equal(World3D.getMode(), '2d');
});

test('v15.19: Lazy-Bundle world3d.js baut Low-Poly-3D-Insel, Hügel, Bäume, RAD-Kuppeln, Funkmasten & Spielerfigur', () => {
  const { window } = loadBundle(APP_PATH);
  const { document } = window;
  const world3dCode = readFileSync(WORLD3D_PATH, 'utf8');
  window.eval(world3dCode);

  const engine = window.World3DEngine;
  assert.ok(engine, 'World3DEngine muss durch world3d.js registriert sein');

  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  map[10][10] = 'h';
  map[10][11] = 'h';
  map[12][12] = '^';
  map[12][13] = 'Y';
  map[14][14] = 't';
  map[15][15] = '~';
  map[15][16] = '+';
  map[16][16] = '#';
  map[18][18] = 'V';
  map[19][19] = 'M';
  map[20][20] = 'W';

  const { Game, ExploredCodec } = window;
  Game.state = {
    view: 'map',
    worldSeed: 123456,
    sector: { x: 4, y: 4 },
    currentBiome: 'forest',
    currentMap: map,
    player: { x: 10, y: 10, rot: Math.PI / 4 },
    equip: { armor: { id: 'power_armor_t45' } },
    companion: { id: 'dogmeat', name: 'Dogmeat' },
    camp: { sector: { x: 4, y: 4 }, x: 8, y: 8 },
    radClouds: [{ sektor: { x: 4, y: 4 }, x: 22, y: 22, radius: 3, dichte: 1 }],
    sectorTerrainEvents: {
      '4,4': [
        { type: 'radio_tower', x: 10, y: 11, triggered: false },
        { type: 'buried_cache', x: 13, y: 13, triggered: false }
      ]
    },
    explored: { 's:4,4': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    dungeonLevel: 0
  };

  engine._ensureSharedAssets();
  const host = document.getElementById('view-container') || document.body;
  window.UI.mountMapView(host);

  let renderedCount = 0;
  engine.container = document.getElementById('map-view');
  engine.renderer = {
    render() { renderedCount++; },
    setSize() {},
    dispose() {},
    domElement: document.createElement('canvas')
  };
  // Three-Klassen über den internen Controller bereits geladen; Szene über engine._buildStaticTerrain testen
  const THREE_Probe = engine.raycaster.constructor;
  assert.ok(THREE_Probe);

  // Über minimales scene/camera/lights-Gerüst prüfen wir den echten Terrain-, Prop-, Licht- und Kamera-Lauf
  const fakeGroup = () => {
    const ch = [];
    return {
      children: ch,
      add(o) { ch.push(o); },
      remove(o) { const i = ch.indexOf(o); if (i >= 0) ch.splice(i, 1); }
    };
  };
  engine.staticGroup = fakeGroup();
  engine.dynamicGroup = fakeGroup();
  engine.fxGroup = fakeGroup();
  engine.scene = { background: null, fog: { color: { copy() {} } } };
  engine.ambientLight = { intensity: 1 };
  engine.sunLight = { intensity: 1 };
  engine.flashlight = { intensity: 0, position: { set() {} } };
  engine.flashTarget = { position: { set() {} }, updateMatrixWorld() {} };
  engine.camera = {
    position: { set(x, y, z) { this.x = x; this.y = y; this.z = z; } },
    lookAt() {}
  };
  engine.mounted = true;

  const ok = engine.sync(Game, { x: 10, y: 10 }, 0.05, { kind: 'radstorm', label: 'RAD-STURM' });
  assert.equal(ok, true);
  assert.equal(renderedCount, 1);
  assert.ok(engine.staticGroup.children.length >= 8, 'Statische 3D-Insel, Hügel, Berge, Bäume, Wasser & POIs müssen erzeugt sein');
  assert.equal(engine.entityCache.towerLights.length, 1, 'Funkmast-Leuchtfeuer muss im 3D-Diorama stehen');
  assert.equal(engine.entityCache.radOrbs.length, 1, 'RAD-Wolken-Kuppel muss im 3D-Diorama stehen');
  assert.equal(engine.entityCache.campFlames.length, 1, 'Lagerfeuer-Flamme muss im 3D-Diorama stehen');
  assert.ok(engine.flashlight.intensity > 0, 'Taschenlampe muss nachts (phase=0.05) aktiv leuchten');

  const zoomed = engine.zoom(0.2);
  assert.ok(zoomed < 18);
  assert.equal(engine.resetZoom(), 18);

  // Gegliederte Spielerfigur (Beine + Waffe), Begleiter-Schwanz & 3D-Wetterpartikel prüfen
  assert.ok(engine.playerGroup?.userData?.legL && engine.playerGroup?.userData?.legR, 'Spielerfigur braucht animierte Beine');
  assert.ok(engine.playerGroup?.userData?.weaponGroup, 'Spielerfigur braucht sichtbare Waffe');
  assert.ok(engine.entityCache.companions[0]?.userData?.tail, 'Dogmeat braucht wedelnden Schwanz');
  assert.ok(engine.entityCache.weatherPts, '3D-Wetterpartikel müssen bei aktiven Partikeln erzeugt werden');
});

test('v15.19: Weltkarten-3D-Hologramm besitzt 2D-Standard, Umschalter und Höhenrelief-Aufbau', async () => {
  const { window } = loadBundle(APP_PATH);
  const { document, UI, Game, World3D, ExploredCodec } = window;
  const world3dCode = readFileSync(WORLD3D_PATH, 'utf8');
  window.eval(world3dCode);

  assert.equal(World3D.isWorldMapHoloEnabled(), false, 'Weltkarte muss standardmäßig in 2D starten');

  // Template prüfen
  const worldmapTpl = readFileSync(join(ROOT, 'templates/worldmap.html'), 'utf8');
  assert.match(worldmapTpl, /id="worldmap-holo-btn"/, 'worldmap.html braucht #worldmap-holo-btn');

  // Ohne WebGL (JSDOM) fällt setWorldMapHolo(true) sicher auf false (2D) zurück
  const okHolo = await World3D.setWorldMapHolo(true, { silent: true });
  assert.equal(okHolo, false);
  assert.equal(World3D.isWorldMapHoloEnabled(), false);

  // Direktes 3D-Relief-Rendering über gemockten Renderer prüfen
  const engine = window.World3DEngine;
  Game.state = {
    view: 'worldmap',
    worldSeed: 998877,
    worldMinutes: 720,
    sector: { x: 4, y: 4 },
    player: { x: 25, y: 25, rot: 0 },
    explored: { 's:4,4': ExploredCodec.encodeGrid(new Array(2500).fill('.')) }
  };
  const fakeGroup = () => {
    const ch = [];
    return { children: ch, add(o) { ch.push(o); }, remove(o) { const i = ch.indexOf(o); if (i >= 0) ch.splice(i, 1); } };
  };
  let holoRendered = 0;
  engine.holo.mounted = true;
  engine.holo.container = document.body;
  engine.holo.renderer = { render() { holoRendered++; }, setSize() {}, dispose() {} };
  engine.holo.scene = { background: null };
  engine.holo.camera = { position: { set(x, y, z) { this.x = x; this.y = y; this.z = z; } }, lookAt() {} };
  engine.holo.terrainGroup = fakeGroup();
  engine.holo.markerGroup = fakeGroup();

  const synced = engine.syncWorldMap(UI, Game);
  assert.equal(synced, true);
  assert.equal(holoRendered, 1);
  assert.ok(engine.holo.terrainMesh, '3D-Weltkarten-Hologramm muss ein Heightmap-Relief-Mesh erzeugen');
  const posAttr = engine.holo.terrainMesh.geometry.attributes.position;
  let minY = Infinity, maxY = -Infinity;
  for (let i = 0; i < posAttr.count; i++) {
    const y = posAttr.getY(i);
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
  }
  assert.ok(maxY - minY > 0.5, 'Berge und Flusstäler müssen spürbare 3D-Höhenunterschiede im Relief erzeugen');
  assert.ok(engine.holo.markerGroup.children.length >= 2, 'Spieler-Beacon & Routen-Marker müssen auf dem 3D-Relief stehen');
});

test('v15.20: 3D-V.A.T.S.-Kampfbühne, lebende Ödland-Bugs, Map-Hash & WebGL-Fallback', async () => {
  const { window } = loadBundle(APP_PATH);
  const { document, UI, Game, World3D } = window;
  const world3dCode = readFileSync(WORLD3D_PATH, 'utf8');
  window.eval(world3dCode);

  const engine = window.World3DEngine;
  assert.equal(World3D.isVats3dEnabled(), false, 'V.A.T.S. 3D startet im 2D-Standard');
  const vatsFallback = await World3D.setVats3d(true, { silent: true });
  assert.equal(vatsFallback, false, 'Fehlendes WebGL fällt bei V.A.T.S. 3D sicher auf 2D zurück');

  // Statische Signatur reagiert auf jede Map-Änderung (Bug-Fix 2)
  Game.state = {
    view: 'combat',
    sector: { x: 4, y: 4 },
    dungeonLevel: 0,
    currentBiome: 'wasteland',
    currentMap: ['....', '....', '....', '....'],
    explored: { 's:4,4': '16:.' },
    enemy: { id: 'radScorpion', name: 'Rad-Skorpion', hp: 40, maxHp: 40 }
  };
  const sigA = engine._computeStaticSignature(Game);
  Game.state.currentMap[1] = '..X.';
  const sigB = engine._computeStaticSignature(Game);
  assert.notEqual(sigA, sigB, 'Map-Änderungen müssen immer eine neue Terrain-Signatur erzeugen');

  // 3D-V.A.T.S.-Kampfbühne mit Insekten-Bug-Modell + Ziel-Highlight + Treffer-Beam prüfen
  const fakeGroup = () => {
    const ch = [];
    return { children: ch, add(o) { ch.push(o); }, remove(o) { const i = ch.indexOf(o); if (i >= 0) ch.splice(i, 1); } };
  };
  let vatsRendered = 0;
  engine.vats.mounted = true;
  engine.vats.container = document.body;
  engine.vats.renderer = { render() { vatsRendered++; }, setSize() {}, dispose() {} };
  engine.vats.scene = {};
  engine.vats.camera = { position: { set(x, y, z) { this.x = x; this.y = y; this.z = z; } }, lookAt() {} };
  engine.vats.stageGroup = fakeGroup();
  engine.vats.beamGroup = fakeGroup();

  assert.equal(engine.syncVatsEnemy(Game.state.enemy), true);
  assert.ok(engine.vats.enemyGroup, '3D-Gegnermodell muss aufgebaut werden');
  assert.ok(engine.vats.partMap.has('stinger'), 'Rad-Skorpion muss im 3D-Modell einen anvisierbaren Giftstachel besitzen');

  engine.setVatsPartFocus('stinger');
  const stingerMesh = engine.vats.partMap.get('stinger')[0];
  assert.equal(stingerMesh.material.emissive.getHex(), 0xfacc15, 'Anvisiertes 3D-Körperteil muss gelb leuchten');

  assert.equal(engine.triggerVatsHit('laser', 'crit', 'stinger'), true);
  assert.ok(engine.vats.hitShake > 0, 'Kritischer Treffer muss 3D-Rückstoß auslösen');
  assert.equal(engine.renderVatsFrame(), true);
  assert.equal(vatsRendered, 1);
  engine.unmountVats();

  // V.A.T.S. HTML-Button bleibt im Combat-View verankert
  document.body.innerHTML = '<div data-vats-root="1"><h2 id="enemy-name"></h2><div class="vats-scanner-slot"></div><div class="vats-info-slot"></div><div id="enemy-hp-bar"></div></div>';
  UI.applyVatsStyle();
  assert.ok(document.getElementById('btn-vats-3d-toggle'), 'V.A.T.S.-Scanner muss #btn-vats-3d-toggle anbieten');
});
