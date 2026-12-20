import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import {
  buildCharPreviewContent,
  buildItemPreviewContent
} from '../src/game/world3d/preview_models.js';
import { resolveSceneCameraPreset } from '../src/game/world3d/scenes_diorama.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.24 Phase 1B: 3D-Charakter-Biometrie reagiert auf alle Ausrüstungsslots & Begleiter', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));

  const preset = resolveSceneCameraPreset('char', {});
  assert.ok(Array.isArray(preset.look) && Array.isArray(preset.offset), 'char-Kamera-Preset definiert');

  const rootA = new THREE.Group();
  const animA = buildCharPreviewContent(rootA, {}, {
    equip: {
      body: { id: 'vault_suit', name: 'Vault-Anzug' },
      weapon: { id: 'pipe_pistol', name: 'Rohrpistole', ammoType: 'ammo_10mm' }
    }
  });
  assert.equal(animA.kind, 'char');
  assert.ok(animA.scanBeam && animA.scanRing && animA.player, 'Biometrie-Scan-Beam, Ring & Spielfigur vorhanden');
  assert.equal(animA.companion, null, 'Ohne Begleiter kein Begleitermodell');

  const rootB = new THREE.Group();
  const animB = buildCharPreviewContent(rootB, {}, {
    equip: {
      head: { id: 'gas_mask', name: 'Gasmaske' },
      body: { id: 't51_power_armor', name: 'T-51 Powerrüstung' },
      arms: { id: 'power_arms', name: 'Armpanzer' },
      legs: { id: 'power_legs', name: 'Beinpanzer' },
      feet: { id: 'combat_boots', name: 'Kampfstiefel' },
      back: { id: 'expedition_pack', name: 'Expeditionsrucksack' },
      weapon: { id: 'plasma_rifle', name: 'Plasmagewehr', ammoType: 'ammo_plasma' }
    },
    companion: { id: 'dogmeat', name: 'Dogmeat' }
  });
  assert.ok(animB.companion, 'Aktiver Begleiter steht mit auf dem Biometrie-Podest');
  assert.ok(animB.player.children.length > animA.player.children.length, 'Volle Ausrüstung fügt sichtbare 3D-Rüstungsteile hinzu');
});

test('v15.24 Phase 1B: 3D-Item-Vorschau baut eigene 3D-Modelle für Waffen, Rüstung, Vorräte & Raritäts-Ringe', () => {
  const samples = [
    [{ id: 'super_sledge', type: 'weapon', name: 'Superhammer' }, { id: 'super_sledge', upgradeLevel: 3 }],
    [{ id: 'plasma_rifle', type: 'weapon', name: 'Plasmagewehr', ammoType: 'ammo_plasma' }, { id: 'plasma_rifle', props: { rarity: 'legendary', color: 'text-yellow-400' } }],
    [{ id: 'minigun', type: 'weapon', name: 'Minigun', ammoType: 'ammo_5mm' }, null],
    [{ id: '10mm_pistol', type: 'weapon', name: '10mm-Pistole', ammoType: 'ammo_10mm' }, null],
    [{ id: 'gas_mask', type: 'head', name: 'Gasmaske' }, null],
    [{ id: 'combat_armor', type: 'body', name: 'Kampfrüstung' }, null],
    [{ id: 'vault_backpack', type: 'back', name: 'Vault-Rucksack' }, null],
    [{ id: 'stimpack', type: 'consumable', name: 'Stimpak', val: 30 }, null],
    [{ id: 'nuka_quantum', type: 'consumable', name: 'Nuka-Cola Quantum' }, null],
    [{ id: 'ammo_10mm', type: 'ammo', name: '10mm Munition' }, null],
    [{ id: 'scope_mod', type: 'weapon_mod', name: 'Zielfernrohr' }, null],
    [{ id: 'frag_grenade', type: 'grenade', name: 'Splittergranate' }, null]
  ];

  const ringColors = [];
  for (const [def, inv] of samples) {
    const root = new THREE.Group();
    const anim = buildItemPreviewContent(root, def, inv);
    assert.equal(anim.kind, 'item', `${def.id}: Vorschau-Art ist item`);
    assert.ok(anim.itemMesh && anim.itemMesh.children.length >= 2, `${def.id}: 3D-Modell besteht aus mehreren Teilkörpern`);
    ringColors.push(anim.scanRing.material.color.getHex());
  }

  assert.equal(ringColors[0], 0x22d3ee, 'Stufen-Upgrade +3 erhält Cyan-Hologrammring');
  assert.equal(ringColors[1], 0xfacc15, 'Legendäres Item erhält Gold-Hologrammring');
  assert.equal(ringColors[3], 0x39ff14, 'Standard-Item erhält Pip-Boy-Grün');
});

test('v15.24 Phase 1B: UI verdrahtet 3D-Charakter- & Item-Vorschau im 3D-Modus und bewahrt 2D-Fallback', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const { document, UI, Game, World3D } = window;

  document.body.innerHTML = `<div id="main-content"><div id="view-container"></div></div><div id="ui-dialog-overlay"></div>`;
  UI.els = {
    view: document.getElementById('view-container'),
    dialog: document.getElementById('ui-dialog-overlay')
  };
  UI.drawVaultBoy = () => {};

  Game.items = {
    plasma_rifle: { id: 'plasma_rifle', name: 'Plasmagewehr', type: 'weapon', baseDmg: 28, cost: 420, ammoType: 'ammo_plasma' },
    stimpack: { id: 'stimpack', name: 'Stimpak', type: 'consumable', effect: 'heal', val: 35, cost: 40 }
  };
  Game.state = {
    view: 'char',
    playerName: 'TESTER',
    lvl: 8,
    xp: 200,
    hp: 75,
    maxHp: 100,
    rads: 0,
    caps: 500,
    statPoints: 0,
    perkPoints: 0,
    stats: { STR: 6, PER: 6, END: 6, CHA: 5, INT: 7, AGI: 6, LUC: 5 },
    perks: {},
    equip: {
      body: { id: 't51_power_armor', name: 'T-51 Powerrüstung', type: 'body' },
      weapon: { id: 'plasma_rifle', name: 'Plasmagewehr', type: 'weapon', ammoType: 'ammo_plasma' }
    },
    inventory: [
      { id: 'plasma_rifle', count: 1, upgradeLevel: 2 },
      { id: 'stimpack', count: 3 }
    ]
  };

  let sceneCalls = [];
  let unmountSceneCalls = 0;
  let previewCalls = [];
  let unmountPreviewCalls = 0;

  World3D.isEnabled = () => true;
  World3D.ensureReadyForScene = (hostEl, kind, opts) => {
    sceneCalls.push({ hostId: hostEl?.id, kind, opts });
    if (hostEl) hostEl.classList.remove('hidden');
  };
  World3D.unmountScene = () => { unmountSceneCalls++; };
  World3D.ensureReadyForPreview = (hostEl, itemDef, invItem, opts) => {
    previewCalls.push({ hostId: hostEl?.id, id: itemDef?.id, upg: invItem?.upgradeLevel || 0 });
    if (hostEl) hostEl.classList.remove('hidden');
    if (opts?.fallbackEl) opts.fallbackEl.classList.add('hidden');
  };
  World3D.unmountPreview = () => { unmountPreviewCalls++; };

  // 1. Charakter-Ansicht im 3D-Modus
  UI.renderStats('stats');
  assert.equal(sceneCalls.length, 1);
  assert.equal(sceneCalls[0].kind, 'char');
  assert.equal(sceneCalls[0].hostId, 'char-3d-stage');
  assert.ok(!document.getElementById('char-3d-stage').classList.contains('hidden'), '3D-Charakterbühne ist im 3D-Modus sichtbar');
  assert.ok(document.getElementById('char-silhouette-canvas').classList.contains('hidden'), '2D-Silhouette wird nur ausgeblendet wenn 3D-Bühne aktiv ist');

  // Tab-Wechsel räumt Charakter-3D-Bühne wieder ab
  UI.renderStats('special');
  assert.equal(unmountSceneCalls, 1);

  // 2. Item-Dialog (Waffe + Stimpack) & Equipped-Dialog im 3D-Modus
  UI.showItemConfirm(0);
  UI.showItemConfirm(1);
  UI.showEquippedDialog('weapon');
  assert.deepEqual(
    previewCalls.map(c => `${c.hostId}:${c.id}:${c.upg}`),
    [
      'item-3d-stage:plasma_rifle:2',
      'item-3d-stage:stimpack:0',
      'item-3d-stage:plasma_rifle:0'
    ]
  );
  UI.leaveDialog();
  assert.ok(unmountPreviewCalls >= 1, 'leaveDialog räumt die 3D-Item-Vorschau sauber ab');

  // 3. 2D-Modus belässt alles im klassischen 2D
  World3D.isEnabled = () => false;
  World3D.ensureReadyForScene = (hostEl) => { if (hostEl) hostEl.classList.add('hidden'); };
  World3D.ensureReadyForPreview = (hostEl, _def, _inv, opts) => {
    if (hostEl) hostEl.classList.add('hidden');
    if (opts?.fallbackEl) opts.fallbackEl.classList.remove('hidden');
  };
  UI.renderStats('stats');
  assert.ok(document.getElementById('char-3d-stage').classList.contains('hidden'), 'Im 2D-Modus bleibt char-3d-stage versteckt');
  assert.ok(!document.getElementById('char-silhouette-canvas').classList.contains('hidden'), 'Im 2D-Modus bleibt 2D-Charakter-Canvas sichtbar');
});
