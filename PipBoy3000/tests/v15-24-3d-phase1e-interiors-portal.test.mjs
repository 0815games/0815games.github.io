import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import { buildTownSceneContent, resolveSceneCameraPreset } from '../src/game/world3d/scenes_diorama.js';
import { buildDungeonPortalPreviewContent } from '../src/game/world3d/dungeon_props.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.24 Phase 1E: Stadt-Innenräume (clinic, crafting, shop) & Dungeon-Portal-Vorschau bauen echte 3D-Dioramen', () => {
  const clinicRoot = new THREE.Group();
  const clinicAnim = buildTownSceneContent(clinicRoot, { cityId: 'rusty_springs', subView: 'clinic' }, {});
  assert.ok(clinicAnim.scanBar, 'Klinik-Innenraum besitzt animierten Auto-Doc-Scan-Bogen');
  const clinicPreset = resolveSceneCameraPreset('town', { cityId: 'rusty_springs', subView: 'clinic' });
  assert.equal(clinicRoot.children[0].position.x, clinicPreset.look[0], 'Klinik-Innenraum sitzt exakt im Kamera-Fokus');

  const craftRoot = new THREE.Group();
  const craftAnim = buildTownSceneContent(craftRoot, { cityId: 'steel_citadel', subView: 'crafting' }, {});
  assert.ok(craftAnim.sparkCore, 'Werkbank-Innenraum besitzt pulsierenden Schweißfunken-Kern');

  const shopRoot = new THREE.Group();
  const shopAnim = buildTownSceneContent(shopRoot, { cityId: 'new_arroyo', subView: 'shop' }, {});
  assert.ok(shopRoot.children[0].children.length >= 9, 'Handelsposten-Innenraum enthält Tresen, Kasse, Regal, Flaschen & Händler');
  assert.ok(shopAnim.lights.length >= 1, 'Handelsposten-Innenraum besitzt eigene warme Beleuchtung');

  for (const dt of ['market', 'tower', 'military', 'raider', 'cave']) {
    const pRoot = new THREE.Group();
    const res = buildDungeonPortalPreviewContent(pRoot, dt);
    assert.ok(res.itemMesh && res.itemMesh.children.length >= 6, `${dt}: 3D-Dungeon-Eingangs-Diorama besitzt Sockel, Portalbogen & Abstiegsschacht`);
  }
});

test('v15.24 Phase 1E: UI mountet 3D-Dungeon-Eingang im Warn-Dialog und blendet redundante 2D-Bilder im 3D-Modus aus', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const { document, UI, Game, World3D } = window;

  document.body.innerHTML = `<div id="view-container"></div><div id="ui-dialog-overlay"></div>`;
  UI.els = {
    view: document.getElementById('view-container'),
    dialog: document.getElementById('ui-dialog-overlay')
  };
  Game.state = {
    view: 'map',
    hp: 40,
    maxHp: 50,
    rads: 10,
    caps: 200,
    currentCityId: 'rusty_springs',
    stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LCK: 5 },
    inventory: [],
    equip: { weapon: { id: 'fists' } },
    activeQuests: [],
    completedQuests: []
  };

  const previewCalls = [];
  World3D.ensureReadyForPreview = (el, itemDef) => {
    previewCalls.push({ id: el.id, itemDef });
    return true;
  };
  World3D.ensureReadyForScene = () => true;

  // 2D-Modus: klassisches Banner & Klinik-Bild sichtbar
  World3D.isEnabled = () => false;
  UI.renderClinic();
  assert.equal(document.getElementById('clinic-2d-art').classList.contains('hidden'), false);
  UI.showDungeonWarning(() => {}, 'military');
  assert.equal(previewCalls.length, 0);
  assert.equal(document.getElementById('dungeon-2d-banner').classList.contains('hidden'), false);
  UI.leaveDialog();

  // 3D-Modus: 3D-Innenraum & 3D-Dungeon-Eingang ersetzen statische Banner
  World3D.isEnabled = () => true;
  UI.renderClinic();
  assert.equal(document.getElementById('clinic-2d-art').classList.contains('hidden'), true);
  UI.showDungeonWarning(() => {}, 'cave');
  assert.equal(previewCalls.length, 1);
  assert.equal(previewCalls[0].itemDef.__dungeonPortal, true);
  assert.equal(previewCalls[0].itemDef.dungeonType, 'cave');
  assert.equal(document.getElementById('dungeon-3d-stage').classList.contains('hidden'), false);
  assert.equal(document.getElementById('dungeon-2d-banner').classList.contains('hidden'), true);
});
