import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import { buildCampSceneContent, buildTownSceneContent } from '../src/game/world3d/scenes_diorama.js';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.42 Lager-Rauchwölkchen & Zitadellen-Banner werden erstellt', () => {
  const campRoot = new THREE.Group();
  const campAnim = buildCampSceneContent(campRoot, { campLevel: 3, biome: 'wasteland' }, null);
  assert.ok(Array.isArray(campAnim.smokePuffs) && campAnim.smokePuffs.length >= 4, 'Lagerfeuer erzeugt aufsteigende Rauchwölkchen');

  const citRoot = new THREE.Group();
  const citAnim = buildTownSceneContent(citRoot, { cityId: 'steel_citadel', subView: 'city' }, null);
  assert.ok(Array.isArray(citAnim.banners) && citAnim.banners.length === 4, 'Stählerne Zitadelle hat 4 animierbare Banner');
});

test('v15.42 3D-Regenstriche (LineSegments) & V.A.T.S.-Verkrüppelungs-Geometrie im Bundle aktiv', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  engine._ensureSharedAssets();

  // 1) Regen als schräge 3D-Linien (LineSegments)
  engine.fxGroup = new THREE.Group();
  engine.entityCache.weatherPts = null;
  engine.entityCache.weatherKind = '';
  engine._syncWeatherParticles({ kind: 'rain' }, Date.now(), 'wasteland', false);
  assert.ok(engine.entityCache.weatherPts && engine.entityCache.weatherPts.userData.isRainLines, 'Regen erzeugt schräge 3D-Regenstriche statt Punkten');
  assert.ok(engine.entityCache.weatherPts.isLineSegments, 'Regen-Objekt ist THREE.LineSegments');

  // 2) Verkrüppeltes V.A.T.S.-Körperteil sackt ab & erzeugt Funken
  const v = engine.vats;
  const prevMount = { ...v };
  const prevCombat = window.eval('Combat.enemy');
  window.eval(`Combat.enemy = {
    id: 'protectron',
    name: 'Protectron',
    hp: 40,
    maxHp: 80,
    crippledParts: { arms: true }
  };`);
  const stage = new THREE.Group();
  const fxGroup = new THREE.Group();
  const beamGroup = new THREE.Group();
  const armMesh = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.2, 0.1), new THREE.MeshBasicMaterial());
  armMesh.position.set(0.3, 0.2, 0);
  const enemyGroup = new THREE.Group();
  enemyGroup.add(armMesh);
  v.mounted = true;
  v.container = { parentElement: {} };
  v.scene = new THREE.Scene();
  v.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  v.renderer = { render: () => {}, setSize: () => {}, setPixelRatio: () => {} };
  v.stageGroup = stage;
  v.fxGroup = fxGroup;
  v.beamGroup = beamGroup;
  v.enemyGroup = enemyGroup;
  v.partMap = new Map([['arms', [armMesh]]]);
  v._lastCrippleSparkAt = 0;
  v.cameraMode = 'vats';
  stage.add(enemyGroup, fxGroup, beamGroup);

  const ok = engine.renderVatsFrame();
  assert.equal(ok, true, 'renderVatsFrame läuft mit partMap-Verkrüppelung fehlerfrei');
  assert.ok(armMesh.position.y < 0.2, 'Verkrüppelter Arm sackt sichtbar nach unten ab');
  assert.ok(Math.abs(armMesh.rotation.z) > 0.1, 'Verkrüppelter Arm knickt sichtbar seitlich ab');
  assert.ok(fxGroup.children.length >= 1, 'Verkrüppeltes Teil erzeugt Schadensfunken in fxGroup');

  window._prevCombatRestore = prevCombat;
  window.eval('Combat.enemy = window._prevCombatRestore; delete window._prevCombatRestore;');
  Object.assign(v, prevMount);
});
