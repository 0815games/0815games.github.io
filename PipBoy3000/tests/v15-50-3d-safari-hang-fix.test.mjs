import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import { PerfQualityMonitor } from '../src/game/world3d/perf_manager.js';
import { isSafariWebKit, resolveQualitySetting } from '../src/game/world3d/scenes_diorama.js';
import { createBloomComposer } from '../src/game/world3d/gfx_pipeline.js';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.50 drawLoop Backpressure verhindert Main-Thread-Freeze & drosselt ruhiges 3D', () => {
  const dom = loadBundle(APP_PATH);
  const w = dom.window;
  try {
    w.Game.initCanvas = () => {};
    w.Game.initCache = () => {};
    w.Game.renderStaticMap = () => {};
    w.Game.init(null, null, 0, 'SafariTester', { hardcoreMode: false });
    w.Game.state.view = 'map';
    w.Game.state.isGameOver = false;
    w.requestAnimationFrame = () => 1;

    let nowVal = 1000;
    w.performance.now = () => nowVal;

    let draws = 0;
    let fakeDrawCost = 120;
    w.Game.draw = () => {
      draws++;
      nowVal += fakeDrawCost;
    };

    w.Game._lastDrawAt = 0;
    w.Game._lastDrawDurationMs = 0;
    w.Game.drawLoop();
    assert.equal(draws, 1);
    assert.equal(w.Game._lastDrawAt, 1120, '_lastDrawAt wird erst nach draw() gesetzt');
    assert.equal(w.Game._lastDrawDurationMs, 120, '_lastDrawDurationMs speichert echte Frame-Dauer');

    // 40 ms nach einem 120-ms-Frame muss drawLoop wegen Backpressure (>= 162 ms) nachgeben
    nowVal = 1160;
    w.Game.drawLoop();
    assert.equal(draws, 1, 'Backpressure lässt Safari-UI & Input zwischen schweren Frames Luft');

    // Nach 170 ms (> 120 * 1.35 = 162 ms) darf wieder gezeichnet werden
    fakeDrawCost = 5;
    nowVal = 1290;
    w.Game.drawLoop();
    assert.equal(draws, 2);

    // 3D-Idle-Drosselung vs. sofortiges Aufwachen bei Interaktion
    let interacting = false;
    w.World3D.isActive = () => true;
    w.World3D.isInteracting = () => interacting;
    w.SectorCreatures = { tickLive() {} };
    w.Game._creatureAnimUntil = 0;
    w.Game.particles = [];
    w.Game.state._departingNPCs = [];
    w.__pipMapAnimUntil = 0;
    w.__pipMapPath = [];
    nowVal = 7000; // > 1.5s nach letzter Aktivität bei 1000..1290
    w.Game.drawLoop();
    assert.equal(draws, 3);

    // Im Leerlauf (> 1.5s ohne Bewegung) reicht 90ms-Takt -> bei +50ms kein Draw
    nowVal = 7050;
    w.Game.drawLoop();
    assert.equal(draws, 3, 'Ruhiges 3D ohne Interaktion drosselt auf 90ms');

    // Sobald Orbit/Zoom aktiv ist, wird sofort wieder mit 16ms gerendert
    interacting = true;
    w.Game.drawLoop();
    assert.equal(draws, 4, 'Aktive 3D-Kamerabewegung weckt drawLoop sofort wieder auf');
  } finally {
    dom.window.close();
  }
});

test('v15.50 PerfQualityMonitor erkennt aktive Render-Stalls schnell & bewahrt pause_skip bei Tab-Pausen', () => {
  const mon = new PerfQualityMonitor('high', true);
  let t = 1000;
  mon.recordFrame(t, null, { renderMs: 10, hidden: false }); // init
  let reachedMed = false;
  let reachedLow = false;
  for (let i = 0; i < 4; i++) {
    t += 700; // 700ms Render-Stall bei aktivem Tab
    const res = mon.recordFrame(t, null, { renderMs: 140, hidden: false });
    if (res.changed && res.nextTier === 'medium' && res.reason === 'render_stall') {
      reachedMed = true;
    }
  }
  assert.equal(reachedMed, true, 'Aktive Render-Stalls stufen high -> medium nach 4 Frames herunter');
  assert.equal(mon.activeTier, 'medium');

  for (let i = 0; i < 6; i++) {
    t += 700;
    const res = mon.recordFrame(t, null, { renderMs: 140, hidden: false });
    if (res.changed && res.nextTier === 'low' && res.reason === 'render_stall') {
      reachedLow = true;
    }
  }
  assert.equal(reachedLow, true, 'Anhaltende Render-Stalls stufen weiter bis low herunter');
  assert.equal(mon.activeTier, 'low');

  const tabPause = mon.recordFrame(t + 12000, null, { renderMs: 0, hidden: false });
  assert.equal(tabPause.reason, 'pause_skip', 'Echte Tab-Pausen (> 2.5s) bleiben pause_skip');
});

test('v15.50 Safari-WebKit-Profil, schlankerer Bloom-Composer, Preload & Terrain-Shadow-Fix', () => {
  const prevNav = globalThis.navigator;
  try {
    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      value: { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Safari/605.1.15' }
    });
    assert.equal(isSafariWebKit(), true);
    const med = resolveQualitySetting('medium');
    assert.equal(med.pixelRatioCap, 1.25);
    assert.equal(med.shadowSize, 512);
    assert.equal(med.bloomBlurPasses, 2);

    Object.defineProperty(globalThis, 'navigator', {
      configurable: true,
      value: { userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' }
    });
    assert.equal(isSafariWebKit(), false);
    const hiChrome = resolveQualitySetting('high');
    assert.equal(hiChrome.pixelRatioCap, 2);
    assert.equal(hiChrome.shadowSize, 2048);
  } finally {
    Object.defineProperty(globalThis, 'navigator', { configurable: true, value: prevNav });
  }

  const rts = [];
  const mockRenderer = {
    getRenderTarget: () => null,
    setRenderTarget: (rt) => rts.push(rt),
    clear: () => {},
    render: () => {}
  };
  const comp = createBloomComposer(mockRenderer, new THREE.Scene(), new THREE.PerspectiveCamera(), {
    width: 320,
    height: 240,
    blurPasses: 2,
    enabled: true
  });
  assert.equal(comp.render(), true);
  assert.equal(rts.length, 7, '2 Blur-Passes nutzen exakt 7 RenderTarget-Wechsel statt 9');
  comp.dispose();

  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  try {
    assert.equal(typeof window.World3D.preload, 'function');
    assert.equal(typeof window.World3D.isInteracting, 'function');
    const engine = window.World3DEngine;
    engine._ensureSharedAssets();
    engine.scene = new THREE.Scene();
    engine.staticGroup = new THREE.Group();
    engine.dynamicGroup = new THREE.Group();
    engine.fxGroup = new THREE.Group();
    engine._buildStaticTerrain({
      MAP_W: 6,
      MAP_H: 6,
      state: {
        currentBiome: 'wasteland',
        dungeonLevel: 0,
        player: { x: 2, y: 2, rot: 0 },
        currentMap: Array.from({ length: 6 }, () => '......'),
        explored: { 's:0,0': '1'.repeat(36) },
        sector: { x: 0, y: 0 }
      }
    });
    assert.ok(engine.floorMesh);
    assert.equal(engine.floorMesh.castShadow, false, 'Terrain-Boden wirft keinen Selbst-Schatten in die ShadowMap');
  } finally {
    window.close();
  }
});

test('v15.50 Playwright-Viewport-Check enthält echten SwiftShader-WebGL-3D-E2E-Check', async () => {
  const mod = await import('../tools/viewport-check.mjs');
  assert.equal(typeof mod.runWebGL3dSmokeCheck, 'function');
  const src = readFileSync(join(ROOT, 'tools/viewport-check.mjs'), 'utf8');
  assert.match(src, /--use-angle=swiftshader/);
  assert.match(src, /#world3d-canvas/);
  assert.match(src, /#worldmap-holo-canvas/);
  assert.match(src, /#vats-3d-canvas/);
});
