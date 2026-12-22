import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import { buildMonsterGroup } from '../src/game/world3d/characters.js';
import { buildDungeonInteriorDetails } from '../src/game/world3d/dungeon_props.js';
import { buildTownSceneContent } from '../src/game/world3d/scenes_diorama.js';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

const countMeshes = (obj) => {
  let n = 0;
  if (obj && obj.traverse) obj.traverse((ch) => { if (ch.isMesh) n++; });
  return n;
};

test('v15.41 Overworld-Gegnerwaffen, Material-Sharing & Roboter-Details sind aktiv', () => {
  for (const enemy of [
    { id: 'raider', name: 'Raider' },
    { id: 'gunner', name: 'Gunner' },
    { id: 'superMutant', name: 'Supermutant' }
  ]) {
    const g = buildMonsterGroup(0, 0, enemy);
    assert.ok(g.userData.weaponGroup && countMeshes(g.userData.weaponGroup) >= 2, `${enemy.id} trägt eigene profilierte 3D-Waffe`);
  }

  const sentry = buildMonsterGroup(0, 0, { id: 'sentryBot', name: 'Wachbot' });
  assert.ok(sentry.userData.armL && sentry.userData.armR && countMeshes(sentry.userData.armR) >= 3, 'Sentry-Bot hat Kanonenarme mit Mündung');

  const protA = buildMonsterGroup(0, 0, { id: 'protectron', name: 'Protectron' });
  const protB = buildMonsterGroup(0, 0, { id: 'protectron', name: 'Protectron' });
  assert.equal(protA.children[0].material, protB.children[0].material, 'Identische Standard-Materialien werden über Cache geteilt');
});

test('v15.41 Dungeons erhalten Korridor-Torbögen & lokale Stimmungslichter, Städte erhalten Windräder & Rauch', () => {
  const staticGroup = new THREE.Group();
  const entityCache = { dungeonPulses: [], dungeonFlames: [] };
  const map = Array.from({ length: 12 }, () => '############'.split(''));
  // Korridor mit gegenüberliegenden Wänden bei y=4..6, x=3..8
  for (let y = 3; y <= 7; y += 2) {
    for (let x = 3; x <= 8; x++) map[y][x] = '.';
  }
  map[2][4] = '#';
  const rows = map.map((r) => r.join(''));
  const st = {
    dungeonType: 'raider',
    dungeonLevel: 2,
    currentMap: rows
  };
  buildDungeonInteriorDetails(staticGroup, entityCache, st, 12, 12, () => true);
  let pointLights = 0;
  staticGroup.traverse((n) => { if (n.isPointLight) pointLights++; });
  assert.ok(pointLights >= 1, 'Raider-Dungeon erhält echte lokale PointLights');
  assert.ok(staticGroup.children.length >= 4, 'Korridor-Torbögen & Wand-Props werden im Dungeon platziert');

  const townRoot = new THREE.Group();
  const animRusty = buildTownSceneContent(townRoot, { cityId: 'rusty_springs', subView: 'city' }, null);
  assert.ok(Array.isArray(animRusty.windRotors) && animRusty.windRotors.length >= 1, 'Rusty Springs besitzt rotierendes Wasserturm-Windrad');
  assert.ok(Array.isArray(animRusty.smokePuffs) && animRusty.smokePuffs.length >= 4, 'Rusty Springs besitzt aufsteigende Rauchwölkchen');

  const arroyoRoot = new THREE.Group();
  const animArroyo = buildTownSceneContent(arroyoRoot, { cityId: 'new_arroyo', subView: 'city' }, null);
  assert.ok(Array.isArray(animArroyo.windRotors) && animArroyo.windRotors.length >= 1, 'New Arroyo besitzt Windpumpen-Rad');
});

test('v15.41 Mitwandernde Schattenkamera, Rim-Light, Horizont-Silhouetten & Vertex-Terrain-Blending im Bundle', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  engine._ensureSharedAssets();

  const sunTarget = new THREE.Object3D();
  const sunLight = new THREE.DirectionalLight(0xfff4d6, 1.35);
  sunLight.target = sunTarget;
  sunLight.shadow = { camera: { left: -28, right: 28, top: 28, bottom: -28, updateProjectionMatrix() {} } };
  const rimLight = new THREE.DirectionalLight(0x86efac, 0.34);
  const horizonGroup = new THREE.Group();
  horizonGroup.add(new THREE.Mesh(new THREE.ConeGeometry(4, 2, 5), new THREE.MeshStandardMaterial({ color: 0x262a24 })));

  engine.scene = new THREE.Scene();
  engine.sunLight = sunLight;
  engine.rimLight = rimLight;
  engine.horizonGroup = horizonGroup;
  engine.staticGroup = new THREE.Group();

  const map = Array.from({ length: 12 }, () => '............'.split('').join(''));
  const fakeGame = {
    MAP_W: 12,
    MAP_H: 12,
    state: {
      currentBiome: 'wasteland',
      dungeonLevel: 0,
      player: { x: 10, y: 10 },
      currentMap: map,
      explored: {}
    }
  };
  engine._updateAtmosphere(fakeGame, 0.9, null);
  assert.ok(sunLight.target.position.x > 2 && sunLight.target.position.z > 2, 'Schattenkamera-Ziel wandert zum Spieler mit');
  assert.equal(horizonGroup.visible, true, 'Horizont-Silhouetten sind in der Overworld sichtbar');
  assert.equal(sunLight.shadow.camera.right, 28, 'Overworld nutzt weiten Schatten-Frustum');

  fakeGame.state.dungeonLevel = 2;
  fakeGame.state.dungeonType = 'cave';
  engine._updateAtmosphere(fakeGame, 0.5, null);
  assert.equal(horizonGroup.visible, false, 'Horizont-Silhouetten sind im Dungeon ausgeblendet');
  assert.equal(sunLight.shadow.camera.right, 15, 'Dungeon nutzt engeren Schatten-Frustum für schärfere Schatten');
});
