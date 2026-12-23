import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { JSDOM } from 'jsdom';

const ROOT = join(import.meta.dirname, '..');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');

function bootGameDom() {
  const html = read('index.html');
  const dom = new JSDOM(html, {
    runScripts: 'outside-only',
    url: 'https://example.test/PipBoy3000/',
    pretendToBeVisual: true
  });
  dom.window.console = { log() {}, warn() {}, error() {} };
  dom.window.fetch = () => Promise.resolve({ ok: true, text: async () => '15.27', json: async () => ({}) });
  dom.window.eval(read('app.js'));
  if (dom.window.UI && typeof dom.window.UI.init === 'function') {
    dom.window.UI.init();
  }
  return dom;
}

test('v15.27 Bugfix #1 & #6 (3D): ResizeObserver, rAF-Resize, Vorschau-FOV & Podest-Groesse', () => {
  const bridge = read('src/game/world3d_bridge.js');
  const engine = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');
  const diorama = read('src/game/world3d/scenes_diorama.js');
  const preview = read('src/game/world3d/preview_models.js');

  assert.match(bridge, /ensureReadyForScene/, 'ensureReadyForScene muss existieren');
  assert.match(bridge, /ensureReadyForPreview/, 'ensureReadyForPreview muss existieren');
  assert.match(engine, /ResizeObserver/, 'world3d_engine.js muss ResizeObserver für versteckt gemountete Stages nutzen');
  assert.match(engine, /requestAnimationFrame/, 'world3d_engine.js muss Groessen nach erstem Frame via rAF nachziehen');
  assert.match(engine, /PerspectiveCamera\(\s*42\b/, 'Preview-Kamera nutzt 42-Grad-FOV gegen Abschneiden');
  assert.match(diorama, /0\.14,\s*1\.25,\s*3\.35/, 'Charakter-Preset nutzt ausgewogenen Kameraabstand');
  assert.match(preview, /CylinderGeometry\(\s*0\.68,\s*0\.8/, 'Hologramm-Podest hat kompakten Radius gegen Kanten-Abschnitt');
});

test('v15.27 Bugfix #2: Bug-Report erfasst alle 3D-Buehnen und macht Host-Karten im Klon transparent', () => {
  const bug = read('src/ui/ui_bug_report.js');
  assert.match(bug, /#scene-3d-canvas/, 'isSceneCanvas muss #scene-3d-canvas erfassen');
  assert.match(bug, /#vault-3d-canvas/, 'isSceneCanvas muss #vault-3d-canvas erfassen');
  assert.match(bug, /#preview-3d-canvas/, 'isSceneCanvas muss #preview-3d-canvas erfassen');
  assert.match(bug, /data-scene-canvas-placeholder/, 'prepareDomClone markiert Scene-Canvas-Platzhalter');
  assert.match(bug, /renderPreviewFrame/, 'captureBugScreenshot rendert vor Aufnahme ein frisches Preview-Frame');
});

test('v15.27 Bugfix #3 & #6 (CSS): Horizontale Wisch-Sperre in Overlays/Minigames & weichere Artwork-Maske', () => {
  const css = read('style.css');
  const mg = read('src/ui/ui_render_minigames.js');

  assert.match(css, /#dialog-overlay[\s\S]*?overflow-x:\s*hidden/, '#dialog-overlay sperrt horizontales Wischen');
  assert.match(css, /\.unter-header-fenster[\s\S]*?touch-action:\s*pan-y/, '.unter-header-fenster erzwingt touch-action: pan-y');
  assert.match(css, /\.artwork-soft[\s\S]*?96%\s+96%/, '.artwork-soft nutzt sanfte 96%-Maske statt engem Kreis');
  assert.match(mg, /overflow-x-hidden/, '#minigame-trainer-modal verhindert horizontales Verschieben');
  assert.match(mg, /touchAction\s*=\s*'pan-y'/, '#minigame-trainer-modal setzt touchAction = pan-y');
});

test('v15.27 Bugfix #4 & #5: Alle 6 Munitionstypen haben eigene 3D-Meshes', () => {
  const preview = read('src/game/world3d/preview_models.js');
  for (const ammoId of ['ammo_cell', 'ammo_micro', 'ammo_shell', 'ammo_308', 'ammo_10mm']) {
    assert.ok(preview.includes(ammoId), `preview_models.js braucht dediziertes 3D-Modell für ${ammoId}`);
  }
  assert.match(preview, /if\s*\(\s*type\s*===\s*'ammo'\s*\)/, 'Standard-Munition ammo hat ebenfalls ein eigenes 3D-Mesh');
});

test('v15.27 Bugfix #7, #9 & #10: Tutorial-Bewegung & Steuerungshinweis trennen 3D von 2D und schalten bei Eigenklick weiter', () => {
  const tut = read('src/ui/ui_tutorial.js');
  const coreRender = read('src/ui/ui_render_core.js');
  assert.match(tut, /ziel:\s*'#world3d-canvas,\s*#game-canvas'/, 'Tutorial-Kartenschritt zielt auf 3D- oder 2D-Canvas');
  assert.match(tut, /querySelectorAll/, 'zeigerSetzen sucht sichtbares Ziel per querySelectorAll');
  assert.match(tut, /schritt\.oeffnet/, 'Tutorial prueft eigene Ansichtswechsel über schritt.oeffnet');
  assert.match(coreRender, /showMobileControlsHint[\s\S]*?World3D\.isEnabled/, 'Mobiler Steuerungshinweis trennt 3D-Touch und 2D-Joystick');
});

test('v15.27 Bugfix #8: Laufende Welt-Interaktionen sperren unnoetige Menuepunkte, System-Unterfenster bleiben wechselbar', () => {
  const dom = bootGameDom();
  const { window } = dom;
  const { document } = window;
  try {
    window.Game.state = window.Game.state || {};
    window.Game.state.view = 'map';
    window.Game.state.inDialog = true;
    const dlg = window.UI.restoreOverlay();
    delete dlg.dataset.menuSubwindow;
    dlg.style.display = 'flex';
    window.UI.toggleMenu();
    const invBtn = document.getElementById('btn-inv');
    const bugBtn = document.getElementById('btn-bug-report');
    assert.equal(invBtn.disabled, true, 'Inventar-Button muss während aktiver Interaktion gesperrt sein');
    assert.equal(bugBtn.disabled, false, 'Bug-Report-Button muss immer offen bleiben');

    const lockReason = window.UI.getMenuLockReason();
    assert.equal(lockReason, 'dialog', 'getMenuLockReason meldet dialog bei aktiver Welt-Interaktion');

    if (dlg) dlg.dataset.menuSubwindow = '1';
    assert.equal(window.UI.getMenuLockReason(), null, 'System-Unterfenster blockiert keine System-Menüwechsel');
  } finally {
    dom.window.close();
  }
});

test('v15.27 Mehr 3D: Level-Up, Game-Over und Wiki-Ortsscanner bieten 3D-Stages', () => {
  const overlays = read('src/ui/ui_render_overlays.js');
  const wiki = read('src/wiki/wiki_render.js');
  assert.match(overlays, /levelup-3d-stage/, 'showLevelUp bindet #levelup-3d-stage ein');
  assert.match(overlays, /gameover-3d-stage/, 'showGameOver bindet #gameover-3d-stage ein');
  assert.match(wiki, /#wiki-loc-3d-dock/, 'Wiki-Orte haben einen #wiki-loc-3d-dock');
  assert.match(wiki, /wiki-loc-3d-btn/, 'Jede Ortskarte im Wiki hat einen 3D-Scanner-Button');
});
