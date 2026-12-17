import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

test('v15.11: Sektor-HUD sitzt rechts beim Radar & Klick/Tap auf Radar öffnet Weltkarte', async () => {
  const dom = loadBundle(join(ROOT, 'app.js'));
  const w = dom.window;
  const doc = w.document;
  try {
    w.Game.initCanvas = () => {};
    w.Game.initCache = () => {};
    w.Game.renderStaticMap = () => {};
    w.Game.init(null, null, 0, 'RadarTester', { hardcoreMode: false });
    doc.body.innerHTML = '<div id="main-panel"><div id="view-container"></div></div>';
    w.UI.els = { view: doc.getElementById('view-container') };

    await w.UI.switchView('map');

    const sectorHud = doc.querySelector('.sector-hud-top');
    assert.ok(sectorHud, '.sector-hud-top existiert');
    assert.ok(sectorHud.classList.contains('right-3'), 'Sektor-HUD ist rechts beim Radar verankert');
    assert.ok(sectorHud.classList.contains('no-joystick'), 'Sektor-HUD blockiert Touch-Joystick');
    assert.equal(sectorHud.classList.contains('left-1/2'), false, 'Obere Mitte bleibt frei');

    const cvs = doc.getElementById('game-canvas');
    cvs.getBoundingClientRect = () => ({ left: 0, top: 0, width: 440, height: 780, right: 440, bottom: 780 });
    w.Game._lastRadarRect = { x: 364, y: 28, size: 64, viewW: 440, viewH: 780 };

    assert.equal(w.UI._isClientInRadar(390, 56), true, 'Treffer im Radar erkannt');
    assert.equal(w.UI._isClientInRadar(180, 300), false, 'Kartenmitte zählt nicht als Radar');

    const opened = [];
    const origSwitch = w.UI.switchView.bind(w.UI);
    w.UI.switchView = (viewName) => { opened.push(viewName); return viewName; };

    let walked = false;
    w.UI._startSectorAutoWalk = () => { walked = true; };

    cvs.dispatchEvent(new w.MouseEvent('click', { bubbles: true, clientX: 392, clientY: 58 }));
    assert.deepEqual(opened, ['worldmap'], 'Klick auf Radar öffnet Weltkarte');
    assert.equal(walked, false, 'Radar-Klick startet keinen Auto-Walk');

    // Auch außerhalb des Radars startet kein Radar-Open
    cvs.dispatchEvent(new w.MouseEvent('click', { bubbles: true, clientX: 120, clientY: 200 }));
    assert.deepEqual(opened, ['worldmap']);
    assert.equal(walked, true);

    w.UI.switchView = origSwitch;
  } finally {
    dom.window.close();
  }
});

test('v15.11: Quickbar-Labels sind auf Mobile einklappbar & Worldmap-Confirm-Buttons nutzen sauberes Flex-Wrap + .action-button.hidden', () => {
  const styleCss = readFileSync(join(ROOT, 'shell/style.css'), 'utf8');
  const wmHtml = readFileSync(join(ROOT, 'templates/worldmap.html'), 'utf8');

  assert.match(styleCss, /\.action-button\.hidden\b[\s\S]*?display:\s*none\s*!important/,
    '.action-button.hidden muss .action-button { display: flex } sicher überschreiben');
  assert.match(styleCss, /\.worldmap-confirm-actions\s*\{[^}]*flex-wrap:\s*wrap/,
    'Worldmap-Bestätigungsbuttons umbrechen sauber statt überzulaufen');
  assert.match(wmHtml, /class="worldmap-confirm-actions flex flex-wrap/,
    'worldmap.html nutzt .worldmap-confirm-actions');
  assert.match(styleCss, /@media\s*\(max-width:\s*639px\)[\s\S]*#map-view #hud-quickbar \.hud-qb-label\s*\{\s*display:\s*none/,
    'Mobile Map blendet lange Quickbar-Wörter zugunsten kompakter Icons aus');
  assert.match(styleCss, /@media\s*\(max-width:\s*639px\)[\s\S]*\[data-vats-root="1"\]\s+\.vats-monster-frame[\s\S]*\[data-vats-root="1"\]\s+\.vats-chip-strip\s*\{\s*display:\s*flex/,
    'Mobile Combat dimensioniert Monster-Frame ausgewogen und hält kompakte Chip-Leiste sichtbar');
});

test('v15.11: Perks-Vergabe bewahrt Scroll-Position im Charakterfenster', () => {
  const dom = loadBundle(join(ROOT, 'app.js'));
  const w = dom.window;
  const doc = w.document;
  try {
    w.Game.initCanvas = () => {};
    w.Game.initCache = () => {};
    w.Game.renderStaticMap = () => {};
    w.Game.init(null, null, 0, 'PerkRunner', { hardcoreMode: false });
    w.Game.saveGame = () => {};
    w.UI.log = () => {};
    w.UI.update = () => {};
    w.Game.state.perkPoints = 3;
    w.Game.state.lvl = 6;

    doc.body.innerHTML = '<div id="main-panel"><div id="view-container"></div></div>';
    w.UI.els = { view: doc.getElementById('view-container') };

    w.UI.renderStats('perks');
    const view = doc.getElementById('view-container');
    const wrapper = view.querySelector('.pip-window');
    view.scrollTop = 420;
    wrapper.scrollTop = 380;

    const firstPerk = (w.Game.perkDefs && w.Game.perkDefs[0]) ? w.Game.perkDefs[0].id : 'toughness';
    w.Game.choosePerk(firstPerk);

    const viewAfter = doc.getElementById('view-container');
    const wrapperAfter = viewAfter.querySelector('.pip-window');
    assert.equal(viewAfter.scrollTop, 420, 'view-container Scroll-Position bleibt erhalten');
    assert.equal(wrapperAfter.scrollTop, 380, '.pip-window Scroll-Position bleibt erhalten');
  } finally {
    dom.window.close();
  }
});

test('v15.11: drawLoop drosselt High-DPR-Mobilgeräte nicht künstlich auf 30/15 FPS', () => {
  const dom = loadBundle(join(ROOT, 'app.js'));
  const w = dom.window;
  try {
    w.devicePixelRatio = 3;
    w.Game.initCanvas = () => {};
    w.Game.initCache = () => {};
    w.Game.renderStaticMap = () => {};
    w.Game.init(null, null, 0, 'FpsTester', { hardcoreMode: false });
    w.Game.state.view = 'map';
    w.Game.state.isGameOver = false;

    let draws = 0;
    w.Game.draw = () => { draws++; };
    w.requestAnimationFrame = () => 1;

    let nowVal = 1000;
    w.performance.now = () => nowVal;

    w.Game._lastDrawAt = 0;
    w.Game.drawLoop();
    assert.equal(draws, 1);

    // Nach 17 ms (~60 FPS) muss trotz DPR 3 wieder gezeichnet werden
    nowVal = 1017;
    w.Game.drawLoop();
    assert.equal(draws, 2, 'Bei 17 ms (~60 FPS) darf DPR 3 nicht mehr auf 32 ms blockiert werden');
  } finally {
    dom.window.close();
  }
});
