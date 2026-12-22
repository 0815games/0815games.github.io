import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import {
  WATER_SHADER_TIME,
  getPbrSurfaceMaps,
  applyWaterWaveShader,
  getWastelandEnvMap,
  createBloomComposer,
  createContactShadowMesh
} from '../src/game/world3d/gfx_pipeline.js';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.44 Shader-Wellen-Hook, Kontakt-Schatten & HDR-Bloom-Composer', () => {
  const maps = getPbrSurfaceMaps();
  assert.ok(maps && 'soilBump' in maps && 'asphaltBump' in maps && 'waterWaveBump' in maps);

  const wMat = new THREE.MeshStandardMaterial({ color: 0x0e7490 });
  applyWaterWaveShader(wMat);
  assert.equal(wMat.userData._waterWaveHooked, true);
  assert.ok(wMat.customProgramCacheKey().startsWith('pipboy-water-wave-v'));
  const fakeShader = {
    uniforms: {},
    vertexShader: '#include <begin_vertex>',
    fragmentShader: '#include <emissivemap_fragment>'
  };
  wMat.onBeforeCompile(fakeShader);
  assert.equal(fakeShader.uniforms.uWaterTime, WATER_SHADER_TIME);
  assert.ok(fakeShader.vertexShader.includes('waveH'));
  assert.ok(fakeShader.fragmentShader.includes('totalEmissiveRadiance'));

  const shadow = createContactShadowMesh(0.32, 0.36);
  assert.equal(shadow.isMesh, true);
  assert.equal(shadow.material.depthWrite, false);

  const renderTargetsUsed = [];
  const mockRenderer = {
    getRenderTarget: () => null,
    setRenderTarget: (rt) => { renderTargetsUsed.push(rt); },
    clear: () => {},
    render: () => {}
  };
  const composer = createBloomComposer(mockRenderer, new THREE.Scene(), new THREE.PerspectiveCamera(), {
    width: 400,
    height: 300,
    threshold: 0.78,
    strength: 0.5,
    vignette: 0.22,
    enabled: true
  });
  assert.ok(composer, 'Bloom-Composer wird erstellt');
  assert.ok(composer.compMat.fragmentShader.includes('#include <tonemapping_fragment>'), 'Composite-Shader enthält ACES-Tone-Mapping');
  assert.ok(composer.compMat.fragmentShader.includes('#include <colorspace_fragment>'), 'Composite-Shader enthält sRGB-Ausgabe');
  const ran = composer.render();
  assert.equal(ran, true);
  assert.ok(renderTargetsUsed.length >= 7, 'Render-Passes: Scene -> Bright -> Blur(H+V) -> Screen');
  composer.setSize(640, 480);
  assert.equal(composer.rtScene.width, 640);
  composer.setEnabled(false);
  assert.equal(composer.render(), false, 'Deaktivierter Bloom fällt direkt auf renderer.render zurück');
  composer.dispose();

  // Fallback ohne WebGL-Kontext darf niemals werfen
  assert.equal(getWastelandEnvMap({}, { isDungeon: false, darkness: 0 }), null);
});

test('v15.44 Terrain-UVs, Boden-Kontakt-Schatten & dynamisches Straßenlaternen-Lichtpool', () => {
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
  engine.rimLight = new THREE.DirectionalLight(0x86efac, 0.34);
  engine.localLightPool = [
    new THREE.PointLight(0xfbbf24, 0, 7.2, 1.8),
    new THREE.PointLight(0xfbbf24, 0, 7.2, 1.8),
    new THREE.PointLight(0xfbbf24, 0, 7.2, 1.8)
  ];

  // Straße mit Straßenlampen-Kandidat (tx=0, ty=5 -> 35 & 31 === 3) und Monster 'M' bei (3, 5)
  const map = Array.from({ length: 10 }, (_, y) => (y === 5 ? '===M======' : '..........'));
  const fakeGame = {
    MAP_W: 10,
    MAP_H: 10,
    state: {
      currentBiome: 'city',
      dungeonLevel: 0,
      worldMinutes: 1380, // 23:00 Uhr (Nacht)
      player: { x: 1, y: 5, rot: 0 },
      companion: { id: 'dogmeat', name: 'Dogmeat' },
      monsters: [{ x: 3, y: 5, id: 'raider', name: 'Raider', uid: 'm_r1', hp: 20, maxHp: 20 }],
      currentMap: map,
      explored: { 's:0,0': '1'.repeat(100) },
      sector: { x: 0, y: 0 }
    }
  };
  for (let y = 0; y < 10; y++) {
    for (let x = 0; x < 10; x++) {
      fakeGame.state.explored[`0,0:${x},${y}`] = true;
    }
  }

  engine.mounted = true;
  engine.container = { parentElement: {}, clientWidth: 800, clientHeight: 600 };
  engine.lastStaticSig = '';
  engine.lastDynamicSig = '';
  engine.sync(fakeGame, null, 0.96);

  assert.ok(engine.floorMesh.geometry.attributes.uv, 'Terrain-BufferGeometry besitzt Welt-UVs für PBR-Bump-Mapping');
  assert.ok(engine.entityCache.streetLamps.length >= 1, 'Straßenlaternen werden für lokales Punktlicht-Pooling registriert');
  assert.ok(engine.localLightPool[0].intensity > 1.0, 'Nahe Straßenlaterne erhält nachts dynamisches Punktlicht aus dem Pool');
  assert.ok(engine.playerGroup.userData.contactShadow, 'Spieler besitzt einen weichen Kontakt-Schatten');
  assert.ok(engine.entityCache.companions[0].userData.contactShadow, 'Begleiter besitzt einen weichen Kontakt-Schatten');
  assert.ok(engine.entityCache.monsters[0].group.userData.contactShadow, 'Gegner besitzt einen weichen Kontakt-Schatten');
  assert.ok(engine._waterShaderTime.value > 0, 'Wellen-Shader-Zeit wird in sync() fortgeschrieben');
  assert.equal(engine._sharedMat.water.userData._waterWaveHooked, true, 'Wasser-Material hat Wellen-Shader-Hook');

  // Tagsüber gehen die Straßenlampen-Pool-Lichter wieder aus
  engine.sync(fakeGame, null, 0.5);
  assert.equal(engine.localLightPool[0].intensity, 0, 'Straßenlampen-Pool-Lichter schalten sich tagsüber ab');

  // Qualität 'low' deaktiviert Bloom
  engine.bloomComposer = createBloomComposer({ getRenderTarget: () => null, setRenderTarget: () => {}, clear: () => {}, render: () => {} }, engine.scene, engine.camera, { enabled: true });
  engine.setQuality('low');
  assert.equal(engine.bloomComposer.enabled, false, 'Qualität Niedrig deaktiviert Bloom');
  engine.setQuality('high');
  assert.equal(engine.bloomComposer.enabled, true, 'Qualität Hoch reaktiviert Bloom');
  engine.bloomComposer.dispose();
  engine.bloomComposer = null;
  engine.mounted = false;
});
