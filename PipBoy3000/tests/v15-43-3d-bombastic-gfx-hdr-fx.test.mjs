import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import { buildTownSceneContent } from '../src/game/world3d/scenes_diorama.js';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.43 ACES-Filmic-Tone-Mapping & Stadt-Diorama-Punktlichter aktiv', () => {
  const world3dSrc = readFileSync(WORLD3D_PATH, 'utf8');
  assert.ok(world3dSrc.includes('ACESFilmicToneMapping'), 'world3d.js aktiviert ACESFilmicToneMapping');

  for (const [cityId, minLights] of [['rusty_springs', 1], ['new_arroyo', 1], ['steel_citadel', 2]]) {
    const root = new THREE.Group();
    const anim = buildTownSceneContent(root, { cityId, subView: 'city' }, null);
    assert.ok(Array.isArray(anim.lights) && anim.lights.length >= minLights, `${cityId} erhält >= ${minLights} lokale PointLights`);
  }

  const arroyoRoot = new THREE.Group();
  const arroyoAnim = buildTownSceneContent(arroyoRoot, { cityId: 'new_arroyo', subView: 'city' }, null);
  assert.ok(Array.isArray(arroyoAnim.spores) && arroyoAnim.spores.length >= 8, 'New Arroyo besitzt Oasen-Glühwürmchen');
});

test('v15.43 Overworld-Wolken, Bodennebel, Wasser-Glitzern, Sonnen-Korona & Spieler-Nahlicht', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  engine._ensureSharedAssets();

  engine.scene = new THREE.Scene();
  engine.staticGroup = new THREE.Group();
  engine.dynamicGroup = new THREE.Group();
  engine.fxGroup = new THREE.Group();
  engine.renderer = { toneMappingExposure: 1.0, render: () => {} };
  engine.sunLight = new THREE.DirectionalLight(0xfff4d6, 1.35);
  engine.sunLight.target = new THREE.Object3D();
  engine.sunLight.shadow = { camera: { left: -28, right: 28, top: 28, bottom: -28, updateProjectionMatrix() {} } };
  engine.rimLight = new THREE.DirectionalLight(0x86efac, 0.34);
  engine.horizonGroup = new THREE.Group();
  engine.cloudGroup = new THREE.Group();
  const cloudMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, transparent: true, opacity: 0.78 });
  engine.cloudGroup.userData.cloudMat = cloudMat;
  engine.cloudGroup.add(new THREE.Mesh(new THREE.DodecahedronGeometry(1.2, 0), cloudMat));
  engine.playerFillLight = new THREE.PointLight(0x86efac, 0, 5.8, 1.8);
  engine.mistPts = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: 0xa7f3d0, transparent: true, opacity: 0.14 }));
  engine.celestialGroup = new THREE.Group();
  engine.celestialCore = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
  engine.celestialHalo = new THREE.Mesh(new THREE.RingGeometry(1.2, 1.8, 12), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
  engine.celestialOuterGlow = new THREE.Mesh(new THREE.RingGeometry(2.0, 3.0, 12), new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.18 }));
  engine.celestialGroup.add(engine.celestialCore, engine.celestialHalo, engine.celestialOuterGlow);

  const map = Array.from({ length: 12 }, (_, y) => (y === 5 ? '....~~~~....' : '............'));
  const fakeGame = {
    MAP_W: 12,
    MAP_H: 12,
    state: {
      currentBiome: 'swamp',
      dungeonLevel: 0,
      player: { x: 4, y: 4, rot: 0 },
      currentMap: map,
      explored: { 's:0,0': '1'.repeat(144) },
      sector: { x: 0, y: 0 }
    }
  };
  for (let y = 0; y < 12; y++) {
    for (let x = 0; x < 12; x++) {
      fakeGame.state.explored[`0,0:${x},${y}`] = true;
    }
  }

  engine._buildStaticTerrain(fakeGame);
  assert.ok(engine.entityCache.waterGlints && engine.entityCache.waterGlints.isPoints, 'Wasser-Tiles erzeugen glitzernde waterGlints-Punktschicht');

  engine._updateAtmosphere(fakeGame, 0.92, { kind: 'radstorm' });
  assert.equal(engine.cloudGroup.visible, true, '3D-Wolken sind in der Overworld sichtbar');
  assert.equal(cloudMat.color.getHex(), 0x84cc16, 'Wolken färben sich bei Radsturm giftgrün');
  assert.ok(engine.playerFillLight.intensity > 0.5, 'Spieler-Nahlicht aktiviert sich bei Dunkelheit');
  assert.equal(engine.mistPts.visible, true, 'Bodennebel aktiviert sich im Sumpf/Sturm');
  assert.ok(engine.renderer.toneMappingExposure > 1.15, 'Tone-Mapping-Exposure passt sich an Nachtstimmung an');

  fakeGame.state.dungeonLevel = 1;
  engine._updateAtmosphere(fakeGame, 0.5, null);
  assert.equal(engine.cloudGroup.visible, false, '3D-Wolken sind im Dungeon ausgeblendet');
  assert.ok(engine.playerFillLight.intensity >= 1.0, 'Spieler-Nahlicht leuchtet im Dungeon');
});

test('v15.43 V.A.T.S.-Trefferlicht (fxLight), Schockwellen & Hologramm-Scan-Sweep aktiv', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  engine._ensureSharedAssets();

  const v = engine.vats;
  const prevVats = { ...v };
  v.mounted = true;
  v.container = { parentElement: {} };
  v.scene = new THREE.Scene();
  v.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  v.renderer = { render: () => {}, setSize: () => {}, setPixelRatio: () => {} };
  v.stageGroup = new THREE.Group();
  v.beamGroup = new THREE.Group();
  v.fxGroup = new THREE.Group();
  v.fxLight = new THREE.PointLight(0xfacc15, 0, 6.5, 1.6);
  v.particles = [];
  v.shockwaves = [];
  v.cameraMode = 'vats';
  v.focusedPart = 'torso';
  v.partMap = new Map([['torso', [new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.3, 0.2), new THREE.MeshStandardMaterial())]]]);

  engine.triggerVatsHit('plasma', 'crit', 'torso');
  assert.equal(v.beamGroup.children.length, 3, 'beamGroup-Zählung für Crit bleibt stabil');
  assert.ok(v.fxLight.intensity >= 4.0, 'Crit-Treffer löst starkes dynamisches Treffer-Punktlicht aus');
  assert.equal(v.shockwaves.length, 1, 'Crit-Treffer erzeugt expandierende Schockwelle in fxGroup');

  engine.renderVatsFrame();
  assert.ok(v.fxLight.intensity < 4.8, 'Treffer-Punktlicht klingt in renderVatsFrame weich ab');
  assert.ok(v.shockwaves[0].life < 1.0, 'Schockwelle expandiert und klingt ab');

  Object.assign(v, prevVats);

  const h = engine.holo;
  const prevHolo = { ...h };
  h.mounted = true;
  h.container = { parentElement: {} };
  h.scene = new THREE.Scene();
  h.camera = new THREE.PerspectiveCamera(42, 1, 0.5, 220);
  h.renderer = { render: () => {} };
  h.scanPlane = new THREE.Mesh(new THREE.BoxGeometry(30, 0.1, 0.4), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.3 }));
  h.holoDust = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial());
  h.scanPlane.position.z = 999;
  engine.renderWorldMapFrame();
  assert.ok(Math.abs(h.scanPlane.position.z) <= 15, 'Hologramm-Scan-Plane gleitet animiert über das Relief');
  Object.assign(h, prevHolo);
});
