import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import {
  CAMERA_PRESETS,
  normalizeCameraPreset,
  nextCameraPreset,
  computeSectorCameraPose,
  createLightningState,
  stepWeatherLightning,
  computeCampDomeOpacity
} from '../src/game/world3d/atmosphere_cam.js';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.51 atmosphere_cam: Kamera-Presets, Chase-Yaw, Gewitter-Blitze & Camp-Kuppel-Opazität', () => {
  assert.equal(normalizeCameraPreset('chase'), 'chase');
  assert.equal(normalizeCameraPreset('top'), 'top');
  assert.equal(normalizeCameraPreset('invalid'), 'iso');
  assert.equal(nextCameraPreset('iso'), 'chase');
  assert.equal(nextCameraPreset('chase'), 'top');
  assert.equal(nextCameraPreset('top'), 'iso');
  assert.ok(CAMERA_PRESETS.top.distance > CAMERA_PRESETS.iso.distance);
  assert.ok(CAMERA_PRESETS.chase.distance < CAMERA_PRESETS.iso.distance);

  // Chase-Kamera richtet sich weich hinter Blickrichtung aus, sofern nicht kürzlich manuell gedreht
  const chaseAuto = computeSectorCameraPose({
    preset: 'chase',
    baseYaw: 0,
    basePitch: CAMERA_PRESETS.chase.pitch,
    baseDistance: CAMERA_PRESETS.chase.distance,
    playerRot: Math.PI / 2,
    manualDragging: false,
    lastManualOrbitMs: 0,
    nowMs: 10000
  });
  assert.notEqual(chaseAuto.yaw, 0, 'Chase-Preset folgt Spieler-Rotation');

  const chaseManual = computeSectorCameraPose({
    preset: 'chase',
    baseYaw: 0.4,
    basePitch: CAMERA_PRESETS.chase.pitch,
    baseDistance: CAMERA_PRESETS.chase.distance,
    playerRot: Math.PI / 2,
    manualDragging: false,
    lastManualOrbitMs: 9000,
    nowMs: 10000
  });
  assert.equal(chaseManual.yaw, 0.4, 'Manueller Orbit bleibt 2.6s lang erhalten');

  // Gewitter-Blitze: aus im Dungeon und bei klarem Wetter, aktiv bei Radsturm/Regen
  const lst = createLightningState();
  const clearStep = stepWeatherLightning(lst, 1000, 'clear', false);
  assert.equal(clearStep.intensity, 0);

  const radInit = stepWeatherLightning(lst, 1000, 'radstorm', false);
  assert.equal(radInit.intensity, 0);
  const strikeTime = lst.nextStrikeAt;
  const peak = stepWeatherLightning(lst, strikeTime, 'radstorm', false);
  assert.equal(peak.peakTrigger, true, 'Erster Blitz löst Peak-Trigger aus');
  assert.equal(peak.shouldPlayThunder, true, 'Donner wird beim ersten Blitz ausgelöst');
  assert.equal(peak.colorHex, 0x84cc16, 'Radsturm blitzt giftgrün');
  assert.ok(peak.intensity > 0.8);

  const afterMain = stepWeatherLightning(lst, strikeTime + 130, 'radstorm', false);
  assert.ok(afterMain.intensity < 0.3, 'Zwischenpause zwischen Doppel-Blitz');
  const secondary = stepWeatherLightning(lst, strikeTime + 190, 'radstorm', false);
  assert.ok(secondary.intensity > 0.5, 'Zweiter Nachblitz leuchtet wieder auf');

  const dunCancel = stepWeatherLightning(lst, strikeTime + 200, 'radstorm', true);
  assert.equal(dunCancel.intensity, 0, 'Im Dungeon keine Gewitterblitze');

  // Camp-Kuppel bei Nacht/Sturm heller als am sonnigen Tag
  const dayOp = computeCampDomeOpacity(0, 'clear', 0);
  const stormNightOp = computeCampDomeOpacity(0.85, 'radstorm', 500);
  assert.ok(stormNightOp > dayOp, 'Schutzkuppel schimmert bei Nacht & Sturm stärker');
});

test('v15.51 PipSettings & World3D Bridge: camera3dPreset Persistenz, V-Hotkey & Settings-UI', () => {
  const dom = loadBundle(APP_PATH);
  const w = dom.window;
  try {
    assert.equal(w.PipSettings.get('camera3dPreset'), 'iso');
    w.PipSettings.set('camera3dPreset', 'chase');
    assert.equal(w.PipSettings.get('camera3dPreset'), 'chase');
    w.PipSettings.set('camera3dPreset', 'bogus');
    assert.equal(w.PipSettings.get('camera3dPreset'), 'iso');

    // Settings-UI rendert Kamera-Preset-Buttons
    w.Game.initCanvas = () => {};
    w.Game.initCache = () => {};
    w.Game.renderStaticMap = () => {};
    w.Game.init(null, null, 0, 'CamTester', { hardcoreMode: false });
    w.Game.state.view = 'map';
    w.UI.showSettings();
    const camBtns = w.document.querySelectorAll('[data-setting-cam3d]');
    assert.equal(camBtns.length, 3, 'Einstellungen zeigen ISO / VERFOLGER / TAKTIK');
    const closeBtn = w.document.getElementById('btn-settings-close');
    if (closeBtn) closeBtn.click();
    w.Game.state.inDialog = false;

    // Bridge-API & Zyklus
    assert.equal(w.World3D.setCameraPreset('top'), 'top');
    assert.equal(w.World3D.getCameraPreset(), 'top');
    assert.equal(w.World3D.cycleCameraPreset(), 'iso');
    assert.equal(w.World3D.cycleCameraPreset(), 'chase');

    // Taste V auf der Sektorkarte wechselt Kameramodus, wenn 3D aktiv ist
    w.World3D.isActive = () => true;
    w.UI.handleKeyDown({ key: 'v', target: w.document.body, preventDefault() {} });
    assert.equal(w.World3D.getCameraPreset(), 'top');
  } finally {
    dom.window.close();
  }
});

test('v15.51 World3DEngine: #world3d-cam-btn, Camp-Schutzkuppel & Weltkarten-Hologramm-Events', () => {
  const dom = loadBundle(APP_PATH);
  const w = dom.window;
  try {
    w.THREE = THREE;
    w.eval(readFileSync(WORLD3D_PATH, 'utf8'));
    const eng = w.World3DEngine;
    assert.ok(eng, 'World3DEngine geladen');

    assert.equal(eng.getCameraPreset(), 'iso');
    assert.equal(eng.setCameraPreset('chase'), 'chase');
    assert.equal(eng.orbit.distance, CAMERA_PRESETS.chase.distance);
    assert.equal(eng.cycleCameraPreset(), 'top');
    assert.equal(eng.orbit.distance, CAMERA_PRESETS.top.distance);
    eng.resetCamera();
    assert.equal(eng.orbit.yaw, 0.55);

    // Camp-Schutzkuppel & Sektor-Event-Logik im Engine-Bundle verankert
    const engineSrc = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(p => readFileSync(join(ROOT, p), 'utf8')).join('\n');
    assert.match(engineSrc, /id\s*=\s*'world3d-cam-btn'/, '#world3d-cam-btn wird auf #world3d-stage gerendert');
    assert.match(engineSrc, /_campDomeMesh/, 'Lager-Perimeter-Schutzkuppel wird gebaut');
    assert.match(engineSrc, /stepWeatherLightning/, 'Gewitter-/Radsturm-Blitze in _updateAtmosphere angebunden');
    assert.match(engineSrc, /poi\.isSectorEvent/, 'Weltkarten-Hologramm hebt Sektor-Events farblich hervor');
    assert.match(engineSrc, /campSig.*eventSig/, 'syncWorldMap invalidiert bei Camp-/Event-Änderungen');
  } finally {
    dom.window.close();
  }
});
