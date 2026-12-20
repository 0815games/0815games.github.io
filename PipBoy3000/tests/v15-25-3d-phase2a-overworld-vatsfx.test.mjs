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

test('v15.25 Phase 2A: 3D-Karawanen-Planwagen, Koop-Gefährten-Modell, waffenspezifische V.A.T.S.-3D-VFX & Begegnungskamera', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const { document, UI, Game, World3D } = window;
  const engine = window.World3DEngine;

  // 1. 3D-Karawanen-Planwagen auf Oberwelt
  const caravanProp = engine._createPoiProp('N');
  assert.ok(caravanProp.children.length >= 8, 'Karawanen-POI baut Wagen, Zeltplane, 4 Räder, Laterne & Händler');

  // 2. Waffenspezifische 3D-V.A.T.S.-Treffer-VFX
  engine.vats.mounted = true;
  engine.vats.container = document.createElement('div');
  document.body.appendChild(engine.vats.container);
  engine.vats.beamGroup = new THREE.Group();
  engine.vats.partMap = new Map([['torso', []]]);
  engine.vats.focusedPart = 'torso';
  engine._resolveVatsPartFocusPoint = () => new THREE.Vector3(0, 0.2, 0);

  engine.triggerVatsHit('flame', 'hit', 'torso');
  assert.equal(engine.vats.beamGroup.children.length, 3, 'Flammenwerfer spawnt 3 gestaffelte 3D-Feuerkegel');

  engine.triggerVatsHit('emp', 'hit', 'torso');
  assert.equal(engine.vats.beamGroup.children.length, 3, 'EMP spawnt Blitzstrahl + 2 Schockringe');

  engine.triggerVatsHit('melee', 'crit', 'torso');
  assert.equal(engine.vats.beamGroup.children.length, 1, 'Nahkampf spawnt 3D-Hieb-Bogen');

  engine.triggerVatsHit('laser', 'miss', 'torso');
  assert.equal(engine.vats.beamGroup.children.length, 1, 'Fehlschuss spawnt seitlichen Querschläger');
  engine._clearGroup(engine.vats.beamGroup);

  // 3. Koop-Gefährten-Modell in _syncDynamicEntities
  window.CoopSession = { getPartnerPosition: () => ({ x: 12, y: 14 }) };
  Game.state = {
    view: 'map',
    sector: { x: 1, y: 1 },
    currentMap: Array.from({ length: 50 }, () => Array(50).fill('.')),
    player: { x: 10, y: 10, rot: 0 },
    equip: { weapon: { id: 'fists', name: 'Fäuste' } },
    stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LCK: 5 },
    inventory: [],
    caps: 200,
    explored: {}
  };
  engine.dynamicGroup = new THREE.Group();
  engine._syncDynamicEntities(Game);
  const partnerGroup = engine.dynamicGroup.children.find(ch => Math.abs(ch.position.x - (12 - 25 + 0.5)) < 0.01);
  assert.ok(partnerGroup && partnerGroup.children.length >= 4, 'Koop-Partner wird als vollständiger 3D-Gefährte mit Halo gerendert');

  // 4. Karawanen-Dialog aktiviert Begegnungskamera & räumt beim Schließen auf
  document.body.innerHTML = `<div id="view-container"></div><div id="ui-dialog-overlay"></div>`;
  UI.els = {
    view: document.getElementById('view-container'),
    dialog: document.getElementById('ui-dialog-overlay')
  };
  World3D.isEnabled = () => true;
  let focusCoords = null;
  let cleared = 0;
  World3D.focusEncounter = (tx, ty) => { focusCoords = { tx, ty }; return true; };
  World3D.clearEncounterFocus = () => { cleared++; };
  World3D.ensureReadyForPreview = () => true;

  Game.state._caravanTraders = {
    '1,1:11,10': { name: 'Karawane Mira', specialty: 'Waffen', initialCount: 1, offers: [{ id: 'stimpack', qty: 1, price: 30 }] }
  };
  UI.openCaravanTrader(11, 10);
  assert.deepEqual(focusCoords, { tx: 11, ty: 10 });
  assert.equal(Game.state._encounterTarget.x, 11);
  UI.leaveDialog();
  assert.ok(cleared >= 1);
  assert.equal(Game.state._encounterTarget, undefined);
});
