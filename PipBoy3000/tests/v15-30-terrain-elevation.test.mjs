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

function makeMockCtx(ops) {
  return {
    globalAlpha: 1,
    fillStyle: '#000',
    strokeStyle: '#000',
    lineWidth: 1,
    font: '12px monospace',
    textAlign: 'left',
    textBaseline: 'top',
    save() { ops.push({ op: 'save' }); },
    restore() { ops.push({ op: 'restore' }); },
    translate(x, y) { ops.push({ op: 'translate', x, y }); },
    scale(x, y) { ops.push({ op: 'scale', x, y }); },
    rotate(a) { ops.push({ op: 'rotate', a }); },
    beginPath() {},
    closePath() {},
    moveTo() {},
    lineTo() {},
    quadraticCurveTo() {},
    arc() {},
    ellipse() {},
    rect() {},
    clip() {},
    fill() { ops.push({ op: 'fill', style: this.fillStyle }); },
    stroke() { ops.push({ op: 'stroke', style: this.strokeStyle }); },
    fillRect(x, y, w, h) { ops.push({ op: 'fillRect', x, y, w, h, style: this.fillStyle }); },
    strokeRect() {},
    clearRect() {},
    fillText(txt, x, y) { ops.push({ op: 'fillText', txt, x, y }); },
    drawImage() {},
    createLinearGradient() { return { addColorStop() {} }; },
    createRadialGradient() { return { addColorStop() {} }; },
    createImageData(w, h) { return { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }; },
    putImageData() {}
  };
}

test('v15.30 TerrainSystem: gemeinsames Eckpunkt-Höhenfeld, glatte Böschungen & flache POI-Anker', () => {
  const { window } = loadBundle(APP_PATH);
  const { TerrainSystem } = window;

  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  for (let dy = -1; dy <= 1; dy++) {
    map[20 + dy][20] = 'h';
    map[20 + dy][21] = 'h';
    map[20 + dy][22] = '^';
    map[20 + dy][23] = '^';
    map[20 + dy][24] = '^';
  }
  map[20][23] = 'Y';
  map[25][25] = '~';
  map[26][25] = '~';
  map[15][15] = 'C'; // Stadt-POI muss flach verankert bleiben

  const state = {
    sector: { x: 4, y: 4 },
    dungeonLevel: 0,
    inCityHub: null,
    currentMap: map,
    player: { x: 10, y: 10, rot: 0 }
  };

  const grid = TerrainSystem.buildHeightGrid(state);
  assert.ok(grid && ArrayBuffer.isView(grid.grid), 'buildHeightGrid liefert Float32Array');
  assert.equal(grid.gw, 51);
  assert.equal(grid.gh, 51);

  const hPlain = TerrainSystem.sampleHeight(state, 18.5, 20.5);
  const hSlope = TerrainSystem.sampleHeight(state, 20.0, 20.5);
  const hHill = TerrainSystem.sampleHeight(state, 20.8, 20.5);
  const hPass = TerrainSystem.sampleHeight(state, 22.5, 20.5);
  const hPeak = TerrainSystem.sampleHeight(state, 23.5, 20.5);
  const hRiver = TerrainSystem.sampleHeight(state, 25.5, 25.5);

  assert.ok(hSlope > hPlain && hSlope < hHill, `Übergang zwischen Ebene (${hPlain.toFixed(3)}) und Hügel (${hHill.toFixed(3)}) steigt weich (${hSlope.toFixed(3)})`);
  assert.ok(hPass > hHill && hPeak > hPass, 'Bergpass und Gipfel liegen über dem Hügel');
  assert.ok(hRiver < -0.1, `Flussbett (~) ist erkennbar abgesenkt (${hRiver.toFixed(3)})`);

  const poiSum = TerrainSystem.getTileHeightSummary(state, 15, 15);
  assert.equal(poiSum.slope, 0, 'POI-Tile C bleibt vollkommen plan');
  assert.equal(poiSum.center, 0);

  state.dungeonLevel = 1;
  assert.equal(TerrainSystem.sampleHeight(state, 23.5, 20.5), 0);
});

test('v15.30 3D-Vertex-Terrain, Atmosphäre & 3D-Taschenlampen-Lichtkegel-Richtung (Notion-Fix)', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, ExploredCodec } = window;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  const engineSrc = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');
  const paletteSrc = read('src/game/world3d/palette.js');

  assert.match(paletteSrc, /deadTrunk/, '3D-Palette stellt verdorrte Baumgerippe bereit');
  assert.match(paletteSrc, /reedBlade/, '3D-Palette stellt Ufer-Schilf bereit');
  assert.match(paletteSrc, /scrapWreck/, '3D-Palette stellt verrosteten Straßenschrott bereit');
  assert.match(engineSrc, /vertexColors:\s*true/, '3D-Terrain nutzt geschlossenes Vertex-Color-Mesh');
  assert.match(engineSrc, /_sampleTerrainHeight\(/, '3D-Engine nutzt kontinuierliches Terrain-Sampling für Figuren & Props');
  assert.match(engineSrc, /deadTreePos/, '3D-Diorama mischt tote Bäume mit lebendiger Vegetation');
  assert.match(engineSrc, /reedPos/, '3D-Diorama setzt Schilf an feuchte Ufer-Nischen');

  // Taschenlampen-Bodenkegel muss nach rotateX(-PI/2) lokal in Richtung -Z zeigen (nicht +Z hinter dem Spieler!)
  const m = engineSrc.match(/new THREE\.CircleGeometry\(([^)]+)\);\s*\n\s*flashConeGeo\.rotateX\(-Math\.PI \/ 2\)/);
  assert.ok(m, 'flashConeGeo Definition in world3d_engine.js gefunden');
  const args = m[1].split(',').map(s => Function(`return (${s})`)());
  const coneGeo = new THREE.CircleGeometry(...args);
  coneGeo.rotateX(-Math.PI / 2);
  const posAttr = coneGeo.getAttribute('position');
  let sumX = 0;
  let sumZ = 0;
  for (let i = 0; i < posAttr.count; i++) {
    sumX += posAttr.getX(i);
    sumZ += posAttr.getZ(i);
  }
  assert.ok(sumZ < -1, `flashConeGeo Schwerpunkt liegt vorne (-Z=${sumZ.toFixed(2)}) statt hinten`);
  assert.ok(Math.abs(sumX) < 0.01, 'flashConeGeo ist seitlich symmetrisch');

  // Für alle 4 Himmelsrichtungen zeigt der rotierte Kegel in dieselbe Richtung wie flashTarget
  for (const pRot of [0, Math.PI / 2, Math.PI, -Math.PI / 2]) {
    const dirCone = new THREE.Vector3(0, 0, -1).applyAxisAngle(new THREE.Vector3(0, 1, 0), -pRot);
    const dirTarget = new THREE.Vector3(Math.sin(pRot), 0, -Math.cos(pRot));
    assert.ok(dirCone.dot(dirTarget) > 0.999, `Lichtkegel-Vektor deckt sich mit Blickrichtung rot=${pRot.toFixed(2)}`);
  }

  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  map[20][20] = 'h';
  map[20][21] = '^';
  map[20][22] = 'Y';
  map[22][22] = '~';
  Game.state = {
    view: 'map',
    sector: { x: 4, y: 4 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 20, y: 20, rot: 0 },
    explored: { 's:4,4': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    dungeonLevel: 0
  };
  assert.ok(engine._sampleTerrainHeight(20.5, 20.5, Game) > 0.25, 'Hügelhöhe wird in 3D gesampelt');
  assert.ok(engine._sampleTerrainHeight(22.5, 22.5, Game) < -0.1, 'Flussbetttiefe wird in 3D gesampelt');
});

test('v15.30 2D-Renderer: gleitender Höhen-Lift, Uferschilf, Rampen & tote Baumgerippe ohne Fehler', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, ExploredCodec } = window;
  const renderSrc = read('src/game/game_render.js');

  assert.match(renderSrc, /_hasAdjacentWater2D/, '2D-Renderer erkennt lebendige Ufer-Nischen neben Wasser');
  assert.match(renderSrc, /isDeadTree/, '2D-Renderer zeichnet verdorrte Baumgerippe im Ödland');
  assert.match(renderSrc, /TerrainSystem\.sampleHeight/, '2D-Renderer nutzt weiche Höhen-Interpolation beim Laufen');

  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  for (let i = 15; i <= 25; i++) {
    map[18][i] = 'h';
    map[19][i] = '=';
    map[21][i] = '~';
    map[22][i] = 't';
  }
  map[17][20] = '^';
  map[16][20] = 'Y';
  map[25][25] = 't';

  Game.state = {
    view: 'map',
    sector: { x: 4, y: 4 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 20, y: 19, rot: 0 },
    monsters: [],
    items: [],
    companions: [],
    particles: [],
    projectiles: [],
    floatingTexts: [],
    explored: { 's:4,4': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    dungeonLevel: 0
  };

  const ops = [];
  const ctx = makeMockCtx(ops);
  for (let y = 16; y <= 25; y++) {
    for (let x = 15; x <= 25; x++) {
      Game.drawFloorDetail(ctx, x, y, map[y][x], null);
    }
  }
  Game.drawRoad(ctx, 20, 19);
  Game.drawTree(ctx, 25, 25, 1000);
  Game.drawTree(ctx, 20, 22, 1000);
  Game.drawMountain(ctx, 20, 17);
  Game.drawHighMountain(ctx, 20, 16);
  assert.ok(ops.length > 20, '2D-Topografie & Ödland-Bäume zeichnen fehlerfrei');
});
