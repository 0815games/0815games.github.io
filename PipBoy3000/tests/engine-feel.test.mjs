import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const BUNDLE = readFileSync(join(ROOT, 'app.js'), 'utf8');
const SEITE = readFileSync(join(ROOT, 'index.html'), 'utf8');

function createMockCtx() {
  const calls = [];
  return {
    canvas: {clientWidth: 420, clientHeight: 420, width: 420, height: 420},
    fillStyle: '#000',
    strokeStyle: '#0f0',
    shadowColor: '#000',
    shadowBlur: 0,
    lineWidth: 1,
    font: '14px VT323, monospace',
    textAlign: 'left',
    textBaseline: 'alphabetic',
    globalAlpha: 1,
    save() { calls.push({op: 'save'}); },
    restore() { calls.push({op: 'restore'}); },
    translate(...args) { calls.push({op: 'translate', args}); },
    rotate(...args) { calls.push({op: 'rotate', args}); },
    scale(...args) { calls.push({op: 'scale', args}); },
    beginPath() { calls.push({op: 'beginPath'}); },
    closePath() { calls.push({op: 'closePath'}); },
    arc(...args) { calls.push({op: 'arc', args}); },
    ellipse() {},
    moveTo(...args) { calls.push({op: 'moveTo', args}); },
    lineTo(...args) { calls.push({op: 'lineTo', args}); },
    quadraticCurveTo() {},
    rect(...args) { calls.push({op: 'rect', args}); },
    roundRect(...args) { calls.push({op: 'roundRect', args}); },
    fill() { calls.push({op: 'fill', fillStyle: this.fillStyle}); },
    stroke() { calls.push({op: 'stroke'}); },
    fillRect(...args) { calls.push({op: 'fillRect', args, fillStyle: this.fillStyle}); },
    strokeRect(...args) { calls.push({op: 'strokeRect', args}); },
    clearRect() {},
    fillText(...args) { calls.push({op: 'fillText', args}); },
    drawImage(...args) { calls.push({op: 'drawImage', args}); },
    clip() { calls.push({op: 'clip'}); },
    measureText: () => ({width: 24}),
    createRadialGradient: () => ({addColorStop() {}}),
    createLinearGradient: () => ({addColorStop() {}}),
    _calls: calls,
  };
}

function createDom() {
  const dom = new JSDOM(SEITE.replace(/<script\b[^>]*src="app\.js[^"]*"[^>]*><\/script>/, ''), {
    url: 'https://0815games.github.io/PipBoy3000/',
    runScripts: 'dangerously',
  });
  dom.window.requestAnimationFrame = () => 1;
  dom.window.cancelAnimationFrame = () => {};
  dom.window.eval(BUNDLE);
  return dom;
}

test('Patch 1: Fog-of-War zeichnet bereits erkundete Kacheln abgedunkelt, versteckt aber Monster außerhalb der Sichtlinie', () => {
  const dom = createDom();
  try {
    const {window} = dom;
    const map = Array.from({length: 50}, () => Array(50).fill('.'));
    map[25][26] = '#'; // Wand blockiert Sicht nach Osten
    map[25][28] = 'M'; // Monster hinter der Wand
    map[25][29] = 'V'; // Vault hinter der Wand

    const grid = new Array(50 * 50).fill(' ');
    grid[25 * 50 + 28] = 'M';
    grid[25 * 50 + 29] = 'V';

    const ctx = createMockCtx();
    window.Game.ctx = ctx;
    window.Game.camera = {x: 555, y: 555};
    window.Game.cacheCanvas = {width: 1500, height: 1500};
    window.Game.state = {
      view: 'map',
      sector: {x: 1, y: 1},
      player: {x: 25, y: 25, rot: 0},
      currentMap: map,
      explored: {'s:1,1': window.ExploredCodec.encodeGrid(grid)},
      dungeonLevel: 0,
      lvl: 1,
      hp: 100,
      maxHp: 100,
      rads: 0,
    };

    let monsterDrawn = 0;
    let vaultDrawn = 0;
    window.Game.drawMonster = () => { monsterDrawn++; };
    window.Game.drawVault = () => { vaultDrawn++; };

    window.Game.draw();

    const fogShade = ctx._calls.find(c => c.op === 'fillRect' && c.fillStyle === 'rgba(0, 0, 0, 0.72)');
    assert.ok(fogShade, 'Bereits erkundete Kacheln außerhalb der Sichtlinie müssen gedimmt gezeichnet werden');
    assert.equal(monsterDrawn, 0, 'Monster im Fog-of-War dürfen nicht gezeichnet werden');
    assert.equal(vaultDrawn, 1, 'Statische Bauwerke im Fog-of-War bleiben sichtbar');
  } finally {
    dom.window.close();
  }
});

test('Patch 1: Sichtlinien-Cache vermeidet redundante checkLineOfSight-Aufrufe im Stillstand', () => {
  const dom = createDom();
  try {
    const {window} = dom;
    const map = Array.from({length: 50}, () => Array(50).fill('.'));
    const ctx = createMockCtx();
    window.Game.ctx = ctx;
    window.Game.cacheCanvas = {width: 1500, height: 1500};
    window.Game.state = {
      view: 'map',
      sector: {x: 0, y: 0},
      player: {x: 25, y: 25, rot: 0},
      currentMap: map,
      explored: {},
      dungeonLevel: 0,
    };

    let losCalls = 0;
    const origLos = window.Game.checkLineOfSight;
    window.Game.checkLineOfSight = function(...args) {
      losCalls++;
      return origLos.apply(this, args);
    };

    window.Game.draw();
    const firstCalls = losCalls;
    assert.ok(firstCalls > 0, 'Erster Frame muss Sichtlinie berechnen');

    window.Game.draw();
    assert.equal(losCalls, firstCalls, 'Zweiter Frame am selben Feld darf den LOS-Cache wiederverwenden');

    window.Game.state.player.x = 26;
    window.Game.draw();
    assert.ok(losCalls > firstCalls, 'Nach Spielerbewegung muss Sichtlinie neu berechnet werden');
  } finally {
    dom.window.close();
  }
});

test('Patch 1: Sektor-Radar zeichnet currentMap & Taschenlampen-Lichtkegel wird an Wänden geclippt', () => {
  const dom = createDom();
  try {
    const {window} = dom;
    const map = Array.from({length: 50}, () => Array(50).fill('.'));
    map[23][25] = '#';
    const grid = new Array(50 * 50).fill(' ');
    grid[23 * 50 + 25] = '#';

    const ctx = createMockCtx();
    window.Game.ctx = ctx;
    window.Game.cacheCanvas = {width: 1500, height: 1500};
    window.Game.state = {
      view: 'map',
      sector: {x: 2, y: 2},
      player: {x: 25, y: 25, rot: 0},
      currentMap: map,
      explored: {'s:2,2': window.ExploredCodec.encodeGrid(grid)},
      dungeonLevel: 0,
    };
    window.PipSettings.set('dayNightLighting', true);
    // Nachtzeit erzwingen (00:00 -> phase 0 -> darkness 0.85)
    window.WorldWeather = {getStatus: () => ({phase: 0, kind: 'clear', label: 'KLAR'})};

    window.Game.draw();

    const clipCalls = ctx._calls.filter(c => c.op === 'clip');
    assert.ok(clipCalls.length >= 2, 'Taschenlampe & Radar müssen per clip() begrenzt werden');

    const radarText = ctx._calls.find(c => c.op === 'fillText' && (c.args[0] === 'N' || String(c.args[0]).includes('LVL')));
    assert.ok(radarText, 'drawSectorRadar muss trotz fehlendem Game.map über Game.state.currentMap zeichnen');
  } finally {
    dom.window.close();
  }
});

test('Patch 1: Zoom-HUD, dtScale-Partikel & BFS-Pfadfindung um Hindernisse funktionieren sauber', async () => {
  const dom = createDom();
  try {
    const {window} = dom;
    const {document} = window;
    window.Game.state = {
      view: 'map',
      sector: {x: 0, y: 0},
      player: {x: 10, y: 10, rot: 0},
      currentMap: Array.from({length: 50}, () => Array(50).fill('.')),
      explored: {},
      inventory: [],
      dungeonLevel: 0,
      isGameOver: false,
    };
    // Wand zwischen (10,10) und (13,10)
    window.Game.state.currentMap[10][11] = '#';
    window.Game.state.currentMap[9][11] = '#';

    window.UI.els.view = document.getElementById('view-container');
    await window.UI.switchView('map');
    const resetBtn = document.getElementById('btn-map-zoom-reset');
    assert.ok(resetBtn, 'Zoom-HUD muss in der Kartenansicht vorhanden sein');

    assert.equal(window.UI.zoomSectorMap(0.3), 1.3);
    assert.equal(resetBtn.textContent, '1.3×');
    assert.equal(window.UI.zoomSectorMap(1.0), 1.65);
    assert.equal(window.UI.resetSectorMapZoom(), 1.0);
    assert.equal(resetBtn.textContent, '1.0×');

    const path = window.UI._findSectorPath(10, 10, 13, 10);
    assert.ok(Array.isArray(path) && path.length > 3, 'BFS muss einen Umweg um die Wand finden');
    assert.equal(path[path.length - 1].x, 13);
    assert.equal(path[path.length - 1].y, 10);
    assert.ok(!path.some(s => (s.x === 11 && (s.y === 10 || s.y === 9))), 'Pfad darf keine Wand durchqueren');

    window.Game.particles = [{x: 0, y: 0, vx: 2, vy: -1, life: 1.0, decay: 0.1}];
    window.Game.updateParticles(2);
    assert.equal(window.Game.particles[0].x, 4);
    assert.equal(window.Game.particles[0].y, -2);
    assert.ok(Math.abs(window.Game.particles[0].life - 0.8) < 1e-6);
  } finally {
    dom.window.close();
  }
});
