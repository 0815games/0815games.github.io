import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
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
    arc() { ops.push({ op: 'arc', stroke: this.strokeStyle }); },
    ellipse() {},
    rect() {},
    roundRect() {},
    clip() {},
    fill() {},
    stroke() { ops.push({ op: 'stroke', style: this.strokeStyle }); },
    fillRect() {},
    strokeRect() {},
    clearRect() {},
    fillText() {},
    drawImage() {}
  };
}

test('v15.31 3D-POI-Wahrzeichen, DoorSecurity-Statuslampen & Sektor-Rand-Wegweiser', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, DoorSecurity, ExploredCodec } = window;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  const engineSrc = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');

  assert.match(engineSrc, /doorLocked\('market'\)/, 'Supermarkt S spiegelt DoorSecurity-Status in 3D');
  assert.match(engineSrc, /doorLocked\('military'\)/, 'Militärbunker A spiegelt DoorSecurity-Status in 3D');
  assert.match(engineSrc, /doorLocked\('raider'\)/, 'Raider-Lager R spiegelt DoorSecurity-Status in 3D');
  assert.match(engineSrc, /doorLocked\('tower'\)/, 'Funkturm K spiegelt DoorSecurity-Status in 3D');
  assert.match(engineSrc, /edgeSeen\s*=\s*\{\s*N:\s*false/, '3D-Engine baut Sektor-Rand-Wegweiser N/O/S/W an Straßenausgängen');

  const stLocked = {
    sector: { x: 4, y: 4 },
    unlockedDoors: {}
  };
  const stUnlocked = {
    sector: { x: 4, y: 4 },
    unlockedDoors: { '4,4_market': true, '4,4_military': true }
  };

  for (const ch of ['S', 'H', 'A', 'R', 'K', 'G', 'O', 'Z', 'b', '!']) {
    const grp = engine._createPoiProp(ch, stLocked);
    assert.ok(grp && grp.children.length >= 3, `3D-POI '${ch}' baut eigenes Mehrteil-Wahrzeichen (${grp.children.length} Meshes)`);
  }

  // Vergleich: gesperrter vs. entsperrter Supermarkt ändert die Statuslampen-Farbe (rot -> grün)
  const sLocked = engine._createPoiProp('S', stLocked);
  const sUnlocked = engine._createPoiProp('S', stUnlocked);
  const lampLocked = sLocked.children[sLocked.children.length - 1];
  const lampUnlocked = sUnlocked.children[sUnlocked.children.length - 1];
  assert.equal(lampLocked.material.color.getHex(), 0xef4444);
  assert.equal(lampUnlocked.material.color.getHex(), 0x39ff14);

  // _computeStaticSignature reagiert auf Tür-Entsperrung
  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  map[0][25] = '=';
  map[49][25] = '=';
  Game.state = {
    view: 'map',
    sector: { x: 4, y: 4 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 25, y: 25, rot: 0 },
    unlockedDoors: {},
    explored: { 's:4,4': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    dungeonLevel: 0
  };
  const sigBefore = engine._computeStaticSignature(Game);
  DoorSecurity.markUnlocked(Game.state, 'market', false);
  const sigAfter = engine._computeStaticSignature(Game);
  assert.notEqual(sigBefore, sigAfter, 'Tür-Freischaltung triggert sofortiges 3D-Terrain-Update');
});

test('v15.31 3D-Laufspuren nach Biom/Untergrund, Alarm-Ausrufezeichen & 2D-Wasserwellen', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, ExploredCodec } = window;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  const engineSrc = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');

  assert.match(engineSrc, /alertBadge/, '3D-Kreaturen erhalten ein Alarm-Ausrufezeichen-Badge');
  assert.match(engineSrc, /darkMask\s*=\s*!isDungeon\s*&&\s*this\._lastDarkness\s*>\s*0\.35/, 'Nachtdunkelheit maskiert unentdeckte Monster-Pips außerhalb des Lichtkegels');

  // Biom-/Kachel-spezifischer _updateStepDust Test
  engine.fxGroup = {
    children: [],
    add(m) { this.children.push(m); },
    remove(m) { this.children = this.children.filter(c => c !== m); }
  };
  engine.entityCache.stepDust = [];
  engine._updateStepDust(0, 0, 0, true, '~', 'wasteland');
  assert.equal(engine.entityCache.stepDust.length, 1);
  assert.equal(engine.entityCache.stepDust[0].mesh.material.color.getHex(), 0x7dd3fc, 'Wasser-Waten erzeugt cyanfarbene Spritzer');

  engine.entityCache.stepDust = [];
  engine._updateStepDust(0, 0, 0, true, '.', 'snow');
  assert.equal(engine.entityCache.stepDust[0].mesh.material.color.getHex(), 0xe2e8f0, 'Schneebiom erzeugt weiße Schneewolken');

  engine.entityCache.stepDust = [];
  engine._updateStepDust(0, 0, 0, true, '=', 'wasteland');
  assert.equal(engine.entityCache.stepDust[0].mesh.material.color.getHex(), 0x94a3b8, 'Straße erzeugt grauen Asphaltstaub');

  // 2D-Wasserwellenringe um wattenden Spieler
  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  map[20][20] = '~';
  Game.state = {
    view: 'map',
    sector: { x: 4, y: 4 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 20, y: 20, rot: 0 },
    equip: {},
    explored: { 's:4,4': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    dungeonLevel: 0
  };
  const ops = [];
  const ctx = makeMockCtx(ops);
  Game.drawPlayer(ctx, { x: 20, y: 20 });
  assert.ok(ops.some(o => o.op === 'stroke' && String(o.style).includes('56, 189, 248')), '2D drawPlayer zeichnet Wasserwellenringe beim Waten');
});

test('v15.31 Taktischer Hover-Tooltip: Monster-Name/Level/Alarm & Tür-Schlossstatus', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, UI, DoorSecurity, ExploredCodec } = window;

  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  map[20][22] = 'M';
  map[20][23] = 'S';
  map[20][24] = 'A';

  Game.state = {
    view: 'map',
    sector: { x: 4, y: 4 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 20, y: 20, rot: 0 },
    monsters: [
      { uid: 'm1', x: 22, y: 20, name: 'Rad-Skorpion', level: 5, alerted: true, isBoss: false }
    ],
    unlockedDoors: { '4,4_military': true },
    explored: { 's:4,4': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    dungeonLevel: 0
  };

  const mInfo = UI._describeMapTile(22, 20);
  assert.match(mInfo.label, /Rad-Skorpion/, 'Hover zeigt echten Monster-Namen');
  assert.match(mInfo.label, /Lv\.5/, 'Hover zeigt Monster-Level');
  assert.match(mInfo.label, /ALARMIERT/, 'Hover warnt bei alarmierter Kreatur');

  const sInfo = UI._describeMapTile(23, 20);
  assert.match(sInfo.label, /Verriegelt/, 'Hover zeigt Schloss-Status vor Öffnung');

  const aInfo = UI._describeMapTile(24, 20);
  assert.match(aInfo.label, /Offen/, 'Hover zeigt Offen-Status nach Tür-Freischaltung');

  DoorSecurity.markUnlocked(Game.state, 'market', false);
  const sInfoAfter = UI._describeMapTile(23, 20);
  assert.match(sInfoAfter.label, /Offen/, 'Hover aktualisiert sich nach DoorSecurity-Freischaltung');
});
