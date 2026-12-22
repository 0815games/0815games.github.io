import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import {
  SKY_DOME_UNIFORMS,
  HOLO_TERRAIN_UNIFORMS,
  createSkyDomeMesh,
  applyHoloTerrainShader
} from '../src/game/world3d/gfx_pipeline.js';
import { buildCampSceneContent } from '../src/game/world3d/scenes_diorama.js';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.46 Sky-Dome-Shader, WorldMap-Holo-Grid-Shader & Camp-Diorama-PBR', () => {
  const skyDome = createSkyDomeMesh(88);
  assert.equal(skyDome.userData.isSkyDome, true);
  assert.equal(skyDome.material.side, THREE.BackSide);
  assert.equal(skyDome.material.depthWrite, false);
  assert.equal(skyDome.material.uniforms.uTopColor, SKY_DOME_UNIFORMS.uTopColor);
  assert.ok(skyDome.material.fragmentShader.includes('auroraBand'));

  const holoMat = new THREE.MeshStandardMaterial({ vertexColors: true });
  applyHoloTerrainShader(holoMat);
  assert.equal(holoMat.customProgramCacheKey(), 'pipboy-holo-terrain-v1');
  const fakeH = {
    uniforms: {},
    vertexShader: '#include <begin_vertex>',
    fragmentShader: '#include <emissivemap_fragment>'
  };
  holoMat.onBeforeCompile(fakeH);
  assert.equal(fakeH.uniforms.uHoloTime, HOLO_TERRAIN_UNIFORMS.uHoloTime);
  assert.ok(fakeH.fragmentShader.includes('sweepWave'));

  const campRoot = new THREE.Group();
  buildCampSceneContent(campRoot, { biome: 'forest', campLevel: 5 }, null);
  const islandMesh = campRoot.children.find((c) => c.geometry?.type === 'CylinderGeometry');
  assert.ok(islandMesh && islandMesh.material.userData._terrainDetailHooked, 'Lager-Insel nutzt Terrain-Detail-Shader');
});

test('v15.46 Overworld Sky-Dome-Modi, Nasse Straßen-Spekularität & Regen-Platschringe', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  engine._ensureSharedAssets();

  engine.scene = new THREE.Scene();
  engine.staticGroup = new THREE.Group();
  engine.dynamicGroup = new THREE.Group();
  engine.fxGroup = new THREE.Group();
  engine.skyDome = createSkyDomeMesh(88);
  engine.scene.add(engine.skyDome);
  engine.renderer = { toneMappingExposure: 1.0, render: () => {} };
  engine.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  engine.ambientLight = new THREE.AmbientLight(0xffffff, 1);
  engine.sunLight = new THREE.DirectionalLight(0xfff4d6, 1.35);
  engine.sunLight.target = new THREE.Object3D();
  engine.sunLight.shadow = { camera: { left: -28, right: 28, top: 28, bottom: -28, updateProjectionMatrix() {} } };

  const map = Array.from({ length: 8 }, () => '===.....');
  const fakeGame = {
    MAP_W: 8,
    MAP_H: 8,
    state: {
      currentBiome: 'wasteland',
      dungeonLevel: 0,
      player: { x: 2, y: 2, rot: 0 },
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

  engine.sync(fakeGame, null, 0.5, { kind: 'clear' });
  assert.equal(engine.skyDome.visible, true, 'Sky-Dome ist in der Overworld sichtbar');
  assert.equal(engine._sharedMat.road.roughness, 0.9, 'Trockene Straße hat matte Rauheit');

  engine.sync(fakeGame, null, 0.92, { kind: 'rain' });
  assert.equal(engine._sharedMat.road.roughness, 0.28, 'Nasse Straße spiegelt bei Regen');
  engine._updateRainSplashes(0, 0, 0, { kind: 'rain' }, false, 100);
  assert.ok(engine.entityCache.rainSplashes.length >= 1, 'Regen-Platschringe entstehen im Regen');

  fakeGame.state.dungeonLevel = 1;
  engine.sync(fakeGame, null, 0.5, { kind: 'clear' });
  assert.equal(engine.skyDome.visible, false, 'Sky-Dome ist im Dungeon ausgeblendet');
  engine.mounted = false;
});
