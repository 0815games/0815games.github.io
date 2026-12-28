import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import {
  TERRAIN_DETAIL_UNIFORMS,
  FOLIAGE_WIND_UNIFORMS,
  getPbrSurfaceMaps,
  applyTerrainDetailShader,
  applyFoliageWindShader,
  applyWaterWaveShader,
  createBloomComposer
} from '../src/game/world3d/gfx_pipeline.js';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.45 Terrain-Detail-, Wind-Sway-, Fresnel-Wasser-Shader & Dual-Bloom-Impact-Flash', () => {
  const maps = getPbrSurfaceMaps();
  assert.ok(maps && 'metalBump' in maps);

  const tMat = new THREE.MeshStandardMaterial({ color: 0xffffff, vertexColors: true });
  applyTerrainDetailShader(tMat);
  assert.match(tMat.customProgramCacheKey(), /^pipboy-terrain-detail-v[12]$/);
  const fakeT = {
    uniforms: {},
    vertexShader: '#include <begin_vertex>',
    fragmentShader: '#include <color_fragment>\n#include <roughnessmap_fragment>'
  };
  tMat.onBeforeCompile(fakeT);
  assert.equal(fakeT.uniforms.uRainWetness, TERRAIN_DETAIL_UNIFORMS.uRainWetness);
  assert.ok(fakeT.fragmentShader.includes('puddleMask'));
  assert.ok(fakeT.fragmentShader.includes('strata'));

  const fMat = new THREE.MeshStandardMaterial({ color: 0x365b33 });
  applyFoliageWindShader(fMat);
  assert.equal(fMat.customProgramCacheKey(), 'pipboy-foliage-wind-v1');
  const fakeF = { uniforms: {}, vertexShader: '#include <begin_vertex>' };
  fMat.onBeforeCompile(fakeF);
  assert.equal(fakeF.uniforms.uWindStrength, FOLIAGE_WIND_UNIFORMS.uWindStrength);
  assert.ok(fakeF.vertexShader.includes('sway'));

  const wMat = new THREE.MeshStandardMaterial({ color: 0x0e7490 });
  applyWaterWaveShader(wMat);
  assert.match(wMat.customProgramCacheKey(), /^pipboy-water-wave-v[23]$/);
  const fakeW = { uniforms: {}, vertexShader: '#include <begin_vertex>', fragmentShader: '#include <emissivemap_fragment>' };
  wMat.onBeforeCompile(fakeW);
  assert.ok(fakeW.fragmentShader.includes('fresnel'));

  const mockR = { getRenderTarget: () => null, setRenderTarget: () => {}, clear: () => {}, render: () => {} };
  const comp = createBloomComposer(mockR, new THREE.Scene(), new THREE.PerspectiveCamera(), { enabled: true });
  comp.triggerFlash(0x39ff14, 0.38);
  assert.ok(comp.compMat.uniforms.uFlashStrength.value > 0.3);
  comp.render();
  assert.ok(comp.compMat.uniforms.uFlashStrength.value < 0.35, 'Impact-Flash klingt pro Frame weich ab');
  comp.dispose();
});

test('v15.45 Overworld Volumetrischer Taschenlampen-Strahl, God-Rays & Regen-Nässe-Uniforms', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  engine._ensureSharedAssets();

  engine.scene = new THREE.Scene();
  engine.staticGroup = new THREE.Group();
  engine.dynamicGroup = new THREE.Group();
  engine.fxGroup = new THREE.Group();
  engine.renderer = { toneMappingExposure: 1.0, render: () => {} };
  engine.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  engine.ambientLight = new THREE.AmbientLight(0xffffff, 1);
  engine.sunLight = new THREE.DirectionalLight(0xfff4d6, 1.35);
  engine.sunLight.target = new THREE.Object3D();
  engine.sunLight.shadow = { camera: { left: -28, right: 28, top: 28, bottom: -28, updateProjectionMatrix() {} } };
  engine.flashlight = new THREE.SpotLight(0xfff9c4, 0, 18, Math.PI / 3.4, 0.42, 1.0);
  engine.flashTarget = new THREE.Object3D();
  engine.flashConeMesh = new THREE.Mesh(new THREE.CircleGeometry(1, 6), new THREE.MeshBasicMaterial());
  engine.flashVolCone = new THREE.Mesh(new THREE.ConeGeometry(1, 2, 6), new THREE.MeshBasicMaterial());
  engine.lightShaftGroup = new THREE.Group();
  engine.lightShaftGroup.userData.shaftMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.05 });

  const map = Array.from({ length: 8 }, () => '........');
  const fakeGame = {
    MAP_W: 8,
    MAP_H: 8,
    state: {
      currentBiome: 'forest',
      dungeonLevel: 0,
      player: { x: 4, y: 4, rot: 0.4 },
      currentMap: map,
      explored: { 's:0,0': '1'.repeat(64), 'd:1': '1'.repeat(64) },
      sector: { x: 0, y: 0 }
    }
  };
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      fakeGame.state.explored[`0,0:${x},${y}`] = true;
      fakeGame.state.explored[`${x},${y}`] = true;
    }
  }

  engine.mounted = true;
  engine.container = { parentElement: {}, clientWidth: 800, clientHeight: 600 };
  engine.lastStaticSig = '';
  engine.lastDynamicSig = '';

  // Tagsüber im Wald: God-Ray-Lichtschächte sichtbar, Taschenlampe aus
  engine.sync(fakeGame, null, 0.5, { kind: 'clear' });
  assert.equal(engine.lightShaftGroup.visible, true, 'Sonnenstrahlen sind tagsüber im Wald sichtbar');
  assert.equal(engine.flashVolCone.visible, false, 'Volumetrischer Taschenlampenstrahl ist tagsüber aus');

  // Nachts bei Regen: Volumetrischer Strahl aktiv, Regen-Nässe im Shader aktiv
  engine.sync(fakeGame, null, 0.95, { kind: 'rain' });
  assert.equal(engine.flashVolCone.visible, true, 'Volumetrischer Taschenlampenstrahl leuchtet nachts');
  assert.equal(engine.lightShaftGroup.visible, false, 'Sonnenstrahlen sind nachts aus');

  // Im Dungeon: grüne Reaktor-Lichtschächte + Taschenlampe aktiv
  fakeGame.state.dungeonLevel = 1;
  engine.sync(fakeGame, null, 0.5, { kind: 'clear' });
  assert.equal(engine.lightShaftGroup.visible, true, 'Dungeon-Lichtschächte sind aktiv');
  assert.equal(engine.flashVolCone.visible, true, 'Volumetrischer Taschenlampenstrahl leuchtet im Dungeon');

  assert.equal(engine.floorMesh.material.userData._terrainDetailHooked, true, 'Terrain-Material hat Detail-Shader-Hook');
  engine.mounted = false;
});
