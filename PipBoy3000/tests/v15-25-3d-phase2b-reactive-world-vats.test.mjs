import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.25 Phase 2B: Rüstungs-Sync über equip.body, Glutfunken/Rad-Sporen & V.A.T.S.-Verkrüppelungs-/Blutungs-/Crit-Effekte', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const { document, Game, Combat } = window;
  const engine = window.World3DEngine;

  // 1. equip.body Rüstungswechsel invalidiert lastDynamicSig sofort
  Game.state = {
    view: 'map',
    sector: { x: 2, y: 2 },
    currentMap: Array.from({ length: 50 }, () => Array(50).fill('.')),
    player: { x: 10, y: 10, rot: 0 },
    equip: { body: { id: 'leather_armor', name: 'Lederrüstung' }, weapon: { id: 'fists', name: 'Fäuste' } },
    stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LCK: 5 },
    inventory: [],
    caps: 100,
    explored: {}
  };
  engine.dynamicGroup = new THREE.Group();
  engine.fxGroup = new THREE.Group();
  engine._syncDynamicEntities(Game);
  const firstSig = engine.lastDynamicSig;
  Game.state.equip.body = { id: 't60_power_armor', name: 'T-60 Powerrüstung' };
  engine._syncDynamicEntities(Game);
  assert.notEqual(engine.lastDynamicSig, firstSig, 'Wechsel von equip.body muss 3D-Spielermodell neu aufbauen');

  // 2. Lagerfeuer-Glutfunken & Rad-Sporen
  engine.campLight = new THREE.PointLight(0xf97316, 2.4, 8);
  engine.campLight.position.set(1, 0.8, 1);
  engine.entityCache.campFlames = [new THREE.Mesh()];
  engine._updateAmbientSparks(300);
  assert.ok(engine.entityCache.ambientSparks.length >= 1, 'Aktives Lagerfeuer erzeugt 3D-Glutfunken');

  // 3. V.A.T.S. verkrüppelte Körperteile, Blutungs-Ring & Crit-Schockwelle
  engine.vats.mounted = true;
  engine.vats.container = document.createElement('div');
  document.body.appendChild(engine.vats.container);
  engine.vats.scene = new THREE.Scene();
  engine.vats.camera = new THREE.PerspectiveCamera(40, 1, 0.2, 40);
  engine.vats.renderer = { render() {}, setSize() {}, dispose() {} };
  engine.vats.beamGroup = new THREE.Group();
  engine.vats.ringMesh = new THREE.Mesh(
    new THREE.RingGeometry(0.88, 1.04, 16),
    new THREE.MeshBasicMaterial({ color: 0x39ff14, transparent: true, opacity: 0.52 })
  );
  const armMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.2, 0.2, 0.2),
    new THREE.MeshStandardMaterial({ color: 0x888888, emissive: 0x052e16, emissiveIntensity: 0.22 })
  );
  const torsoMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.3, 0.3),
    new THREE.MeshStandardMaterial({ color: 0x888888, emissive: 0x052e16, emissiveIntensity: 0.22 })
  );
  engine.vats.partMap = new Map([['arms', [armMesh]], ['torso', [torsoMesh]]]);
  Combat.enemy = {
    name: 'Raider',
    _vatsDebuffs: { crippledParts: ['arms'], bleedTurns: 2 }
  };

  engine.setVatsPartFocus('torso');
  assert.equal(torsoMesh.material.emissive.getHex(), 0xfacc15, 'Fokussiertes Körperteil leuchtet gelb');
  assert.equal(armMesh.material.emissive.getHex(), 0xdc2626, 'Verkrüppeltes Körperteil leuchtet signalrot');

  engine.renderVatsFrame();
  assert.equal(engine.vats.ringMesh.material.color.getHex(), 0xef4444, 'Blutender Gegner färbt Podest-Ring rot');

  engine.triggerVatsHit('laser', 'crit', 'torso');
  assert.equal(engine.vats.beamGroup.children.length, 3, 'Kritischer Treffer spawnt Strahl, Einschlagstern & Boden-Schockring');
});
