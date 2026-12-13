import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import test from 'node:test';
import {loadBundle} from './helpers/load-bundle.mjs';

const ROOT = join(import.meta.dirname, '..');
const read = (...parts) => readFileSync(join(ROOT, ...parts), 'utf8');

function bootGame() {
  const {window, dom} = loadBundle(join(ROOT, 'app.js'));
  return {
    window,
    dom,
    game: window.Game,
    ui: window.UI,
    close: () => dom.window.close()
  };
}

test('Logout blendet #game-screen samt #game-header zuverlässig aus', async () => {
  const css = read('shell', 'style.css');
  assert.match(css, /#game-screen\.hidden[\s\S]*display:\s*none\s*!important/);

  const {window, game, ui, close} = bootGame();
  try {
    window.document.body.innerHTML = `
      <div id="pipboy-case">
        <div id="login-screen" class="hidden" style="display:none">
          <input id="login-email"><input id="login-pass"><div id="login-status"></div>
        </div>
        <div id="game-screen" class="" style="display:flex">
          <header id="game-header"></header>
        </div>
      </div>`;
    ui.els.gameScreen = window.document.getElementById('game-screen');
    ui.els.loginScreen = window.document.getElementById('login-screen');
    ui.els.loginStatus = window.document.getElementById('login-status');
    ui.els.inputEmail = window.document.getElementById('login-email');
    ui.els.inputPass = window.document.getElementById('login-pass');
    ui.schliesseMenueUndUnterfenster = () => {};
    game.state = {hp: 100, maxHp: 100};
    game.saveGame = () => {};

    await ui.logout('AUSGELOGGT', true);

    assert.equal(ui.els.gameScreen.classList.contains('hidden'), true);
    assert.equal(ui.els.gameScreen.classList.contains('opacity-0'), true);
    assert.equal(ui.els.gameScreen.style.display, 'none');
    assert.equal(ui.els.loginScreen.style.display, 'flex');
  } finally {
    close();
  }
});

test('Landscape-Modus & Safe-Area (Dynamic Island / Notch) sind sauber abgesichert', () => {
  const css = read('shell', 'style.css');
  const indexHtml = read('shell', 'index.html');
  const wmHtml = read('templates', 'worldmap.html');
  const campHtml = read('templates', 'camp.html');

  // Desktop-95vh-Regel darf Telefon-Landscape (max-height: 540px) nicht überstimmen
  assert.match(css, /@media\s*\(min-width:\s*768px\)\s*and\s*\(min-height:\s*541px\)/);
  assert.match(css, /@media\s*\(max-height:\s*540px\)[\s\S]*env\(safe-area-inset-left/);
  assert.match(css, /@media\s*\(max-height:\s*540px\)[\s\S]*\.pip-hardware-bar\s*\{\s*display:\s*none;/);
  assert.match(css, /@media\s*\(max-height:\s*540px\)[\s\S]*\.login-box\s*\{[\s\S]*overflow-y:\s*auto/);
  assert.match(css, /@media\s*\(max-height:\s*540px\)\s*and\s*\(min-width:\s*600px\)[\s\S]*\.bug-modal-grid/);
  assert.match(css, /@media\s*\(max-height:\s*540px\)[\s\S]*\.worldmap-hud-tl/);

  assert.match(indexHtml, /login-brand-col/);
  assert.match(indexHtml, /login-form-col/);
  assert.match(wmHtml, /worldmap-stage/);
  assert.match(wmHtml, /worldmap-hud-tl/);
  assert.match(wmHtml, /worldmap-hud-tr/);
  assert.match(wmHtml, /worldmap-gps-bar/);
  assert.doesNotMatch(wmHtml, /worldmap-header/);
  assert.match(campHtml, /camp-actions-grid/);
});

test('Weltkarte nutzt kompakten Standard-Zoom im Landscape-Modus und verhindert Label-Kollisionen', () => {
  const {window, game, ui, close} = bootGame();
  try {
    const drawCalls = [];
    window.document.body.innerHTML = `
      <div class="worldmap-stage" style="width:860px;height:280px">
        <canvas id="world-map-canvas"></canvas>
        <div id="world-location-text"></div>
      </div>`;
    const cvs = window.document.getElementById('world-map-canvas');
    cvs.parentElement.getBoundingClientRect = () => ({width: 860, height: 280, left: 0, top: 0});
    const makeCtx = () => ({
      scale() {}, fillRect() {}, strokeRect() {}, beginPath() {}, moveTo() {}, lineTo() {},
      stroke() {}, fill() {}, arc() {}, drawImage() {}, save() {}, restore() {}, translate() {}, rotate() {},
      closePath() {}, setLineDash() {},
      measureText(t) { return {width: String(t || '').length * 6}; },
      fillText(t) { drawCalls.push(String(t)); }
    });
    cvs.getContext = makeCtx;
    const origCreate = window.document.createElement.bind(window.document);
    window.document.createElement = tag => {
      const el = origCreate(tag);
      if (String(tag).toLowerCase() === 'canvas') el.getContext = makeCtx;
      return el;
    };

    game.MAP_W = 50;
    game.MAP_H = 50;
    game.WORLD_W = 10;
    game.WORLD_H = 10;
    game.state = {
      view: 'worldmap',
      sector: {x: 1, y: 1},
      player: {x: 25, y: 25},
      explored: {},
      visitedSectors: ['1,1'],
      discoveredPOIs: {'1,1': ['C']},
      camp: {sector: {x: 1, y: 1}, x: 25, y: 25, level: 1}
    };
    window.WorldGen = {
      locations: {vault: {x: 1, y: 1}, city: {x: 1, y: 1}},
      getSectorDanger: () => ({shortLabel: 'L1-10', label: 'Leicht', color: '#39ff14'})
    };

    ui.centerMapOnPlayer(cvs, {width: 860, height: 280});
    assert.equal(ui.mapState.scale, 2, 'Kompakte Querformat-Weltkarte soll auf Zoom 2 starten');

    ui.renderWorldMap();
    assert.ok(drawCalls.some(t => t.includes('VAULT 101') || t.includes('RUSTY SPRINGS') || t.includes('LAGER')));
  } finally {
    close();
  }
});

test('Bug-Report-Screenshot komponiert sichtbare Map-Canvases direkt ohne WebKit-IMG-Lücke', async () => {
  const {window, game, ui, close} = bootGame();
  try {
    const bugSrc = read('src', 'ui', 'ui_bug_report.js');
    assert.match(bugSrc, /collectVisibleCanvases/);
    assert.match(bugSrc, /data-canvas-placeholder/);
    assert.match(bugSrc, /querySelector\('#world-map-canvas, #game-canvas, canvas'\)/);

    window.document.body.innerHTML = `
      <div id="pipboy-case">
        <div id="game-screen">
          <div id="main-content">
            <div id="view-container">
              <div id="map-view">
                <canvas id="world-map-canvas" width="400" height="240"></canvas>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    const mapCanvas = window.document.getElementById('world-map-canvas');
    let drewMap = false;
    const origCreate = window.document.createElement.bind(window.document);
    window.document.createElement = tag => {
      const el = origCreate(tag);
      if (String(tag).toLowerCase() === 'canvas') {
        el.getContext = () => ({
          fillStyle: '', strokeStyle: '', lineWidth: 1, font: '',
          fillRect() {}, strokeRect() {}, fillText() {},
          drawImage(src) { if (src === mapCanvas) drewMap = true; }
        });
        el.toDataURL = () => 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJ';
      }
      return el;
    };

    game.state = {view: 'worldmap', sector: {x: 2, y: 3}, hp: 100, maxHp: 100, playerName: 'HUGO'};
    const shot = await ui.captureBugScreenshot({excludeSelector: '#bug-report-overlay'});
    assert.ok(shot && shot.dataUrl, 'Screenshot muss erzeugt werden');
    assert.equal(drewMap, true, 'Fallback/Komposition muss #world-map-canvas einzeichnen');
  } finally {
    close();
  }
});

test('Lager-Button oben links setzt nach Bestätigung Zelt-Navigation; Zelt auf der Map betritt das Lager', async () => {
  const {window, game, ui, close} = bootGame();
  try {
    window.document.body.innerHTML = `
      <div id="main-panel"><div id="view-container"></div></div>`;
    ui.els = {view: window.document.getElementById('view-container')};
    game.initCanvas = () => {};
    game.state = {
      view: 'map',
      sector: {x: 4, y: 4},
      player: {x: 10, y: 10, rot: 0},
      camp: {sector: {x: 2, y: 3}, x: 18, y: 22, level: 2},
      inventory: [],
      hp: 100,
      maxHp: 100
    };
    let switchedTo = null;
    const origSwitchView = ui.switchView.bind(ui);
    ui.switchView = async name => {
      switchedTo = name;
      if (name === 'map') return origSwitchView(name);
      game.state.view = name;
      return true;
    };

    await ui.switchView('map');
    const navCanvas = window.document.querySelector('#nav-pfeil canvas');
    if (navCanvas) {
      navCanvas.getContext = () => ({
        clearRect() {}, save() {}, restore() {}, translate() {}, rotate() {},
        beginPath() {}, moveTo() {}, lineTo() {}, closePath() {}, arc() {}, fill() {}, stroke() {}
      });
    }
    ui.update();

    const campBtn = window.document.getElementById('btn-camp-overlay');
    assert.ok(campBtn);
    assert.equal(campBtn.classList.contains('hidden'), false, 'Lager-Navigationsbutton bleibt auch in anderem Sektor sichtbar');
    assert.match(campBtn.textContent, /LAGER/);

    let confirmOpts = null;
    window.PipDialog = {
      confirm: async opts => {
        confirmOpts = opts;
        return true;
      }
    };

    switchedTo = null;
    await ui.navigateToCamp();
    assert.ok(confirmOpts, 'Muss Bestätigung per PipDialog.confirm anfordern');
    assert.equal(switchedTo, null, 'Klick auf Lager-Button darf nicht direkt das Lager betreten');
    assert.deepEqual(
      {x: game.state.nav.x, y: game.state.nav.y, type: game.state.nav.type, tileX: game.state.nav.tileX, tileY: game.state.nav.tileY},
      {x: 2, y: 3, type: 'CAMP', tileX: 18, tileY: 22}
    );

    // Im Lager-Sektor [2,3] zielt Navigation exakt auf das Zelt-Feld (18,22)
    game.state.sector = {x: 2, y: 3};
    game.state.player = {x: 17, y: 22, rot: 0};
    game.state.currentMap = Array.from({length: 50}, () => Array(50).fill('.'));
    const infoVorher = window.Navigation.richtung();
    assert.equal(infoVorher.himmel, 'O');
    assert.ok(infoVorher.felder >= 1 && infoVorher.felder <= 2);
    assert.equal(window.Navigation.angekommen(), false);

    // Schritt nach Osten auf das Zelt-Feld (18,22) betritt automatisch das Lager
    game.move(1, 0);
    assert.equal(game.state.player.x, 18);
    assert.equal(game.state.player.y, 22);
    assert.equal(switchedTo, 'camp', 'Betreten des Zelt-Felds auf der Map muss Ansicht auf camp umschalten');
    assert.equal(window.Navigation.angekommen(), true);
  } finally {
    close();
  }
});
