import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import { buildTownSceneContent } from '../src/game/world3d/scenes_diorama.js';
import { buildDungeonPortalPreviewContent } from '../src/game/world3d/dungeon_props.js';
import { buildCharPreviewContent } from '../src/game/world3d/preview_models.js';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.47 Dungeon-Portal-, Biometrie- & Oasen-Wellen-Materialien', () => {
  const dunRoot = new THREE.Group();
  const res = buildDungeonPortalPreviewContent(dunRoot, 'military');
  assert.ok(res.itemMesh, 'Dungeon-Portal-Vorschau erzeugt Mesh');
  const baseMesh = res.itemMesh.children.find((c) => c.geometry?.type === 'CylinderGeometry');
  assert.ok(baseMesh && baseMesh.material.userData._terrainDetailHooked, 'Dungeon-Portal nutzt Terrain-Detail-Shader');

  const charRoot = new THREE.Group();
  const charRes = buildCharPreviewContent(charRoot, {}, { equip: {} });
  const ped = charRes.turntable.children.find((c) => c.geometry?.type === 'CylinderGeometry');
  assert.ok(ped && ped.material.userData._terrainDetailHooked, 'Biometrie-Podest nutzt Terrain-Detail-Shader');

  const townRoot = new THREE.Group();
  buildTownSceneContent(townRoot, { cityId: 'new_arroyo' }, null);
  const oasisPool = townRoot.children.find((c) => c.userData?.townAction === 'town_square' && c.geometry?.type === 'CylinderGeometry');
  assert.ok(oasisPool && oasisPool.material.userData._waterWaveHooked, 'New-Arroyo-Oasenquelle nutzt Wellen-Shader');
});

test('v15.47 V.A.T.S. Kontakt-Schatten, Treffer-Rauch & Heilungs-/Begleiter-Bloom-Flash', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;

  engine.vats.mounted = true;
  engine.vats.container = { parentElement: {} };
  engine.vats.renderer = {};
  engine.vats.stageGroup = new THREE.Group();
  engine.vats.fxGroup = new THREE.Group();
  engine.vats.beamGroup = new THREE.Group();
  engine.vats.fxLight = new THREE.PointLight(0xffffff, 0, 5);
  engine.vats.cameraMode = 'duel';

  const flashes = [];
  engine.vats.bloomComposer = {
    triggerFlash(col, str) { flashes.push({ col, str }); }
  };

  engine.syncVatsEnemy({ id: 'raider', name: 'Raider', isBoss: false });
  assert.ok(engine.vats.enemyGroup.userData.contactShadow, 'V.A.T.S.-Gegner erhält Kontakt-Schatten');
  assert.ok(engine.vats.duelPlayerGroup.userData.contactShadow, 'V.A.T.S.-Duell-Spieler erhält Kontakt-Schatten');

  engine.triggerVatsHit('plasma', 'crit', 'torso');
  engine.triggerPlayerHeal();
  engine.triggerCompanionAttack(true);

  assert.equal(flashes.length, 3, 'Hit, Heal & Companion lösen Bloom-Flash aus');
  assert.ok(engine.vats.particles.length > 0, 'Treffer-Funken & Rauchpartikel gespawnt');
  engine.vats.mounted = false;
});
