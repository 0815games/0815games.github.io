import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_PATH = join(ROOT, 'app.js');

function makeMockCtx(log = []) {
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
    save() { log.push({ op: 'save' }); },
    restore() { log.push({ op: 'restore' }); },
    scale() {},
    rotate() {},
    translate(x, y) { log.push({ op: 'translate', x, y }); },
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
    fillRect(x, y, w, h) { log.push({ op: 'fillRect', x, y, w, h, fillStyle: this.fillStyle }); },
    strokeRect() {},
    fillText() {},
    drawImage() { log.push({ op: 'drawImage' }); },
    createRadialGradient() { return { addColorStop() {} }; },
    createLinearGradient() { return { addColorStop() {} }; },
    createImageData(w, h) { return { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }; },
    putImageData() { log.push({ op: 'putImageData' }); },
  };
}

function makeTestMap(w = 50, h = 50) {
  const map = Array.from({ length: h }, () => Array.from({ length: w }, () => '.'));
  // Zusammenhängendes Hügel-Plateau 2x3 auf (10..11, 10..12)
  for (let y = 10; y <= 12; y++) {
    for (let x = 10; x <= 11; x++) map[y][x] = 'h';
  }
  // Bergkette ^ und Y auf (20..22, 18) und angrenzende Ebene
  map[18][20] = '^';
  map[18][21] = 'Y';
  map[18][22] = '^';
  map[25][25] = '~';
  return map;
}

test('v15.18 Paket 1: TerrainSystem liefert Hügel-Weitsicht, High-Ground-V.A.T.S.-Bonus und HUD/Horizont-Infos', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, Combat, TerrainSystem } = window;
  const map = makeTestMap();

  Game.state = {
    view: 'map',
    sector: { x: 4, y: 4 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 10, y: 11, rot: 0 },
    hp: 40, maxHp: 40, lvl: 3, xp: 0, caps: 50,
    stats: { STR: 5, PER: 6, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
    equip: { weapon: { id: 'pistol_10mm', name: '10mm Pistole', baseDmg: 6, ammoType: 'ammo_10mm' } },
    inventory: [{ id: 'ammo_10mm', count: 20 }],
    explored: {},
    discoveredPOIs: {},
    dungeonLevel: 0
  };

  const hillElev = TerrainSystem.getTacticalElevation(Game.state, 10, 11);
  assert.equal(hillElev.isHighGround, true);
  assert.equal(hillElev.losBonus, 2);
  assert.equal(hillElev.vatsRangedHitBonus, 10);
  assert.equal(hillElev.radCloudDampen, 0.7);

  // Weitsicht beim Aufdecken auf Hügel vs. Ebene
  Game.reveal(10, 11);
  const decodedHill = window.ExploredCodec.decodeGrid(Game.state.explored['s:4,4'], 2500);
  assert.notEqual(decodedHill[11 * 50 + 15], ' ', 'Hügel (10,11) muss Feld 5 Schritte östlich (15,11) mitaufdecken');

  Game.state.explored = {};
  Game.state.player = { x: 30, y: 30, rot: 0 };
  Game.reveal(30, 30);
  const decodedFlat = window.ExploredCodec.decodeGrid(Game.state.explored['s:4,4'], 2500);
  assert.equal(decodedFlat[30 * 50 + 35], ' ', 'Ebene (30,30) deckt ohne Hügel nur Radius 3 statt 5 auf');

  // V.A.T.S.-Trefferchance mit und ohne Anhöhe vergleichen
  Combat.enemy = { id: 'raider', name: 'Raider', hp: 30, maxHp: 30, dmg: 3 };
  Combat.bodyParts = window.VatsSystem.getBodyParts(Combat.enemy);
  Combat.playerElevation = TerrainSystem.getTacticalElevation(Game.state, 30, 30);
  const flatChance = Combat.calculateHitChance(1);

  Combat.playerElevation = TerrainSystem.getTacticalElevation(Game.state, 10, 11);
  const hillChance = Combat.calculateHitChance(1);
  assert.ok(hillChance > flatChance, `Erwartete höhere V.A.T.S.-Trefferchance auf Anhöhe (${hillChance}% > ${flatChance}%)`);

  const hSpec = TerrainSystem.getVatsHorizonSpec({ ...Game.state, player: { x: 10, y: 11 } });
  assert.match(hSpec.badge, /ANHÖHE/i);
  assert.match(hSpec.badge, /\+10%/);
});

test('v15.18 Paket 1 & 2: 2.5D-Hügel-Plateaus, Bergkämme, Lift, Flusswellen & Weltkarten-Relief rendern fehlerfrei', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, UI, WorldGen } = window;
  const map = makeTestMap();

  Game.state = {
    view: 'map',
    worldSeed: 778899,
    sector: { x: 4, y: 4 },
    currentBiome: 'desert',
    currentMap: map,
    player: { x: 10, y: 11, rot: 0 },
    hp: 30, maxHp: 30, lvl: 2, xp: 0, caps: 20,
    stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
    equip: {},
    inventory: [],
    explored: { 's:4,4': window.ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    discoveredPOIs: {},
    dungeonLevel: 0,
    worldMinutes: 720
  };

  const cacheLog = [];
  const mainLog = [];
  Game.cacheCanvas = { width: 1500, height: 1500, getContext: () => makeMockCtx(cacheLog) };
  Game.cacheCtx = makeMockCtx(cacheLog);
  Game.ctx = makeMockCtx(mainLog);
  Game.canvas = Game.ctx.canvas;
  Game.camera = { x: 0, y: 0 };

  Game.renderStaticMap();
  // Auf Südrand von h-Plateau (y=12) muss die 6px-Böschung gezeichnet worden sein
  assert.ok(cacheLog.some(e => e.op === 'fillRect' && e.h === 4 && e.y === 12 * 30 + 24), 'Süd-Böschung des Hügel-Plateaus fehlt');

  Game.draw();
  assert.ok(mainLog.some(e => e.op === 'translate' && e.y === -4), '2.5D-Höhenlift (-4px) auf Hügel-Plateau fehlt');

  // Weltkarten-Hillshading auf mock canvas
  const origCreate = window.document.createElement.bind(window.document);
  const bufLog = [];
  window.document.createElement = (tag) => {
    if (tag === 'canvas') return { width: 300, height: 300, getContext: () => makeMockCtx(bufLog) };
    return origCreate(tag);
  };
  WorldGen.setSeed(778899);
  UI.updateWorldBuffer(true);
  assert.ok(bufLog.some(e => e.op === 'putImageData'), 'topoBuffer-Relief muss gerendert werden');
});

test('v15.18 Paket 3: Funkmast auf Hügel, Bergfuß-Versteck und gedämpfte Strahlungswolken auf Anhöhen', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, TerrainSystem } = window;
  const map = makeTestMap();

  Game.state = {
    view: 'map',
    worldSeed: 515151,
    sector: { x: 3, y: 6 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 5, y: 5, rot: 0 },
    hp: 30, maxHp: 30, rads: 0, lvl: 2, xp: 0, caps: 10,
    stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
    equip: {},
    inventory: [],
    explored: {},
    discoveredPOIs: {},
    radClouds: [{ sektor: { x: 3, y: 6 }, x: 10, y: 11, radius: 3, dichte: 1, zug: Date.now() }],
    dungeonLevel: 0
  };

  // Strahlungsdämpfung auf Hügel (10,11) vs Ebene (9,11) innerhalb derselben Wolke
  const radHill = Game.radWolkenWertAufFeld(10, 11);
  const radFlat = Game.radWolkenWertAufFeld(9, 11);
  assert.ok(radHill < radFlat, `Anhöhe soll Strahlungswolke dämpfen (${radHill} < ${radFlat})`);

  // Sektor-Terrain-Ereignisse erzeugen und auslösen
  const events = TerrainSystem.ensureSectorEvents(Game.state);
  const tower = events.find(e => e.type === 'radio_tower');
  assert.ok(tower, 'Sektor mit Hügeln muss einen Funkmast auf einem h-Feld platzieren');
  assert.equal(map[tower.y][tower.x], 'h');

  const xpBefore = Game.state.xp;
  const okTower = TerrainSystem.triggerEventAt(Game, tower.x, tower.y);
  assert.equal(okTower, true);
  assert.equal(tower.triggered, true);
  assert.ok(Game.state.xp >= xpBefore + 15, 'Funkmast-Aktivierung vergibt +15 XP');
  assert.equal(TerrainSystem.triggerEventAt(Game, tower.x, tower.y), false, 'Funkmast darf nicht doppelt auslösen');
});
