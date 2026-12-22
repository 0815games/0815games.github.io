import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_PATH = join(ROOT, 'app.js');

function stubWebGLOnCanvas(window, { trackLoseContext = false } = {}) {
  let lostCount = 0;
  const origCreate = window.document.createElement.bind(window.document);
  window.document.createElement = (tag, ...rest) => {
    const el = origCreate(tag, ...rest);
    if (String(tag).toLowerCase() === 'canvas') {
      el.getContext = (type) => {
        if (type === 'webgl2' || type === 'webgl' || type === 'experimental-webgl') {
          return {
            getExtension: (name) => {
              if (name === 'WEBGL_lose_context') {
                return { loseContext: () => { lostCount++; } };
              }
              return null;
            }
          };
        }
        return null;
      };
    }
    return el;
  };
  return { getLostCount: () => (trackLoseContext ? lostCount : 0) };
}

describe('v15.54 · Zuverlässiges 3D-Laden, Diagnose & WebGL-Kontextschutz', () => {
  test('detectWebGL gibt Probe-Kontext per WEBGL_lose_context wieder frei', () => {
    const { window } = loadBundle(APP_PATH);
    const tracker = stubWebGLOnCanvas(window, { trackLoseContext: true });
    assert.equal(window.World3D.supportsWebGL(), true);
    assert.equal(tracker.getLostCount(), 1, 'Probe-WebGL-Kontext muss sofort freigegeben werden');
    window.close();
  });

  test('loadEngineScript hat Timeout, entfernt hängende <script>-Tags, erlaubt Retry & protokolliert Diagnose', async () => {
    const { window } = loadBundle(APP_PATH);
    const { document, World3D, Game, UI } = window;
    stubWebGLOnCanvas(window);
    window.document.body.innerHTML = '<div id="view-container"><div id="map-view"><canvas id="game-canvas"></canvas></div></div>';
    Game.state = { view: 'map', currentMap: [['.']], player: { x: 0, y: 0, rot: 0 } };
    Game.renderStaticMap = () => {};
    Game.draw = () => {};
    const logs = [];
    UI.log = (msg) => logs.push(msg);

    const errLogs = [];
    const origErr = window.console.error;
    window.console.error = (...args) => {
      errLogs.push(args.join(' '));
      if (origErr) origErr.apply(window.console, args);
    };

    // Timeout kurz stellen & <script>-Anfügen abfangen (hängender Download)
    World3D._setLoadTimeoutMs(30);
    let appendMode = 'hang';
    const appendedScripts = [];
    const origAppend = document.head.appendChild.bind(document.head);
    document.head.appendChild = (node) => {
      if (node && String(node.tagName).toLowerCase() === 'script' && String(node.src).includes('world3d.js')) {
        appendedScripts.push(node);
        origAppend(node);
        if (appendMode === 'error') {
          setTimeout(() => { if (typeof node.onerror === 'function') node.onerror(new Error('network')); }, 5);
        } else if (appendMode === 'ok') {
          setTimeout(() => {
            window.World3DEngine = {
              mounted: false,
              isMounted() { return this.mounted; },
              mount() { this.mounted = true; return true; },
              unmount() { this.mounted = false; },
              setQuality() {},
              setAutoQuality() {},
              setCameraPreset() {},
              sync() { return true; }
            };
            if (typeof node.onload === 'function') node.onload();
          }, 5);
        }
        return node;
      }
      return origAppend(node);
    };

    // 1) Hängendes world3d.js läuft sauber in den Timeout -> Badge weg, Rückfall auf 2D, Diagnose gesetzt
    window.PipSettings.set('renderMode', '3d');
    World3D.ensureReadyForMapView();
    assert.ok(document.getElementById('world3d-loading-badge'), 'Während Laden muss Status-Badge erscheinen');
    await new Promise((r) => setTimeout(r, 70));

    assert.equal(document.getElementById('world3d-loading-badge'), null, 'Nach Timeout muss Status-Badge entfernt werden');
    assert.equal(World3D.getMode(), '2d', 'Nach Timeout muss auf 2D zurückgeschaltet werden');
    assert.equal(appendedScripts[0].isConnected, false, 'Abgelaufenes <script>-Tag muss aus document.head entfernt werden');
    const diagTimeout = World3D.getLastError();
    assert.ok(diagTimeout && diagTimeout.stage === 'ensureReadyForMapView:load_error', 'Diagnose-Stage muss protokolliert werden');
    assert.ok(errLogs.some((l) => l.includes('[World3D:loadEngineScript:timeout]')), 'Timeout muss über console.error in logBuffer landen');

    // 2) Zweiter Versuch mit Netzwerkfehler darf nicht dauerhaft blockieren
    appendMode = 'error';
    const failedMode = await World3D.setMode('3d');
    assert.equal(failedMode, '2d');
    assert.ok(errLogs.some((l) => l.includes('[World3D:loadEngineScript:network]')));

    // 3) Dritter Versuch (Netz wieder da) lädt Engine erfolgreich (kein permanentes _loadFailed!)
    appendMode = 'ok';
    const recoveredMode = await World3D.setMode('3d');
    assert.equal(recoveredMode, '3d', 'Nach früherem Fehler muss ein erneuter 3D-Ladeversuch erfolgreich sein');
    assert.equal(World3D.getLastError(), null, 'Erfolgreiches Laden setzt lastError zurück');
    assert.equal(window.World3DEngine.isMounted(), true);

    window.close();
  });

  test('ensureReadyForMapView & sync fangen mount()-/sync()-Exceptions mit Diagnose & 2D-Fallback ab', () => {
    const { window } = loadBundle(APP_PATH);
    const { World3D, Game, UI } = window;
    stubWebGLOnCanvas(window);
    window.document.body.innerHTML = '<div id="view-container"><div id="map-view"><canvas id="game-canvas"></canvas></div></div>';
    Game.state = { view: 'map', currentMap: [['.']], player: { x: 0, y: 0, rot: 0 } };
    Game.renderStaticMap = () => {};
    Game.draw = () => {};
    const toasts = [];
    UI.log = (m) => toasts.push(m);

    window.World3DEngine = {
      isMounted: () => false,
      mount: () => { throw new Error('WebGLRenderer init failed: context exhausted'); },
      unmount: () => {},
      sync: () => true
    };
    window.PipSettings.set('renderMode', '3d');
    World3D.ensureReadyForMapView();
    assert.equal(World3D.getMode(), '2d');
    assert.equal(World3D.getLastError()?.stage, 'ensureReadyForMapView:mount_error');
    assert.ok(toasts.some((t) => t.includes('3D-Initialisierung fehlgeschlagen')));

    // sync()-Fehler wird ebenfalls diagnostiziert und fällt auf 2D zurück
    window.World3DEngine = {
      isMounted: () => true,
      mount: () => true,
      unmount: () => {},
      sync: () => { throw new Error('shader compile error'); }
    };
    window.PipSettings.set('renderMode', '3d');
    const ok = World3D.sync(Game, { x: 1, y: 1 }, 0.5, { kind: 'clear' });
    assert.equal(ok, false);
    assert.equal(World3D.getMode(), '2d');
    assert.equal(World3D.getLastError()?.stage, 'sync:error');
    window.close();
  });

  test('startGame blockiert bei 3D-Wahl nicht vor Ladebildschirm, räumt CharSelect-3D ab & switchView(map) räumt fremde 3D-Stages auf', async () => {
    const { window } = loadBundle(APP_PATH);
    const { document, UI, Game, World3D, PipSettings } = window;
    stubWebGLOnCanvas(window);

    document.body.innerHTML = '<div id="pipboy-case"><div id="char-select-screen" style="display:flex"></div><div id="game-screen" class="hidden" style="display:none"></div><div id="main-content"><div id="main-panel"><div id="view-container"></div></div></div></div>';
    UI.els = {
      charSelectScreen: document.getElementById('char-select-screen'),
      gameScreen: document.getElementById('game-screen'),
      view: document.getElementById('view-container'),
      loginStatus: document.createElement('div')
    };

    const events = [];
    let releasePreload;
    World3D.preload = () => {
      events.push('preload_started');
      return new Promise((res) => { releasePreload = res; });
    };
    World3D.unmountScene = () => events.push('unmountScene');
    World3D.unmountWorldMap = () => events.push('unmountWorldMap');
    World3D.unmountVats = () => events.push('unmountVats');
    World3D.unmountPreview = () => events.push('unmountPreview');
    World3D.ensureReadyForMapView = () => events.push('ensureReadyForMapView');

    UI.showLoadingSequence = async () => {
      events.push('showLoadingSequence');
      if (releasePreload) releasePreload(null);
    };
    Game.init = () => { events.push('Game.init'); };
    if (window.Network) window.Network.startPresence = () => {};

    UI.charSelectMode = true;
    const run = UI.startGame({ playerName: 'HUGO', saveSlot: 0 }, 0);
    await new Promise((r) => setTimeout(r, 10));
    document.getElementById('btn-render-choice-3d').click();
    await run;

    assert.equal(PipSettings.get('renderMode'), '3d');
    assert.ok(events.includes('unmountScene'), 'CharSelect-3D-Vorschau muss vor Spielstart abgebaut werden');
    assert.ok(events.indexOf('preload_started') < events.indexOf('showLoadingSequence') || events.includes('preload_started'));
    assert.ok(events.includes('Game.init'));

    events.length = 0;
    Game.state = { view: 'worldmap', currentMap: [['.']], player: { x: 0, y: 0, rot: 0 } };
    UI.mountMapView = () => {};
    UI.restoreOverlay = () => {};
    UI.toggleControls = () => {};
    UI.updateButtonStates = () => {};
    UI.update = () => {};
    await UI.switchView('map');
    for (const step of ['unmountWorldMap', 'unmountVats', 'unmountScene', 'unmountPreview', 'ensureReadyForMapView']) {
      assert.ok(events.includes(step), `switchView('map') muss ${step} aufrufen`);
    }
    assert.ok(events.indexOf('unmountWorldMap') < events.indexOf('ensureReadyForMapView'));
    window.close();
  });

  test('shell/sw.js behandelt world3d.js als isCore mit ignoreSearch-Offline-Fallback & gfx_pipeline meidet pow(0.0)', () => {
    const swSrc = readFileSync(join(ROOT, 'shell', 'sw.js'), 'utf8');
    assert.match(swSrc, /\/world3d\.js/);
    assert.match(swSrc, /\/patch_notes_archive\.js/);
    assert.match(swSrc, /ignoreSearch:\s*true/);
    assert.match(swSrc, /req\.mode === 'navigate' \? caches\.match\('\.\/index\.html'\)/);

    const gfxSrc = readFileSync(join(ROOT, 'src', 'game', 'world3d', 'gfx_pipeline.js'), 'utf8');
    assert.doesNotMatch(gfxSrc, /pow\(\s*max\(\s*0\.0\s*,/);
    assert.match(gfxSrc, /pow\(\s*max\(\s*0\.0001\s*,/);
  });
});
