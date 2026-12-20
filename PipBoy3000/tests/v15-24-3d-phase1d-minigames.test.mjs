import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import { buildMinigameSceneContent } from '../src/game/world3d/minigame_scenes.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.24 Phase 1D: Alle 7 taktilen 3D-Minispiel-Bühnen bauen Live-Modelle & reagieren auf Zustandsänderungen', () => {
  const root = new THREE.Group();

  // 1. Lockpicking
  const lpAnim = buildMinigameSceneContent(root, {
    minigameType: 'lockpicking',
    mgState: { currentAngle: 45, lockAngle: 30 }
  });
  assert.ok(Math.abs(lpAnim.pinPivot.rotation.z + (45 * Math.PI) / 180) < 0.01);
  assert.ok(Math.abs(lpAnim.lockCylinder.rotation.z + (30 * Math.PI) / 180) < 0.01);

  // 2. Hacking
  const hackAnim = buildMinigameSceneContent(root, {
    minigameType: 'hacking',
    mgState: { attempts: 2 }
  });
  assert.equal(hackAnim.attemptLeds.length, 4);
  assert.equal(hackAnim.attemptLeds[1].material.emissiveIntensity, 1.4);
  assert.equal(hackAnim.attemptLeds[2].material.emissiveIntensity, 0.3);

  // 3. Dice
  const diceAnim = buildMinigameSceneContent(root, {
    minigameType: 'dice',
    mgState: { rolling: true, d1: 2, d2: 5, d3: 6 }
  });
  assert.equal(diceAnim.diceMeshes.length, 3);
  assert.equal(diceAnim.rolling, true);

  // 4. Defusal
  const defAnim = buildMinigameSceneContent(root, {
    minigameType: 'defusal',
    mgState: { round: 3, cursor: 90 }
  });
  assert.equal(defAnim.wires[0].visible, false);
  assert.equal(defAnim.wires[1].visible, false);
  assert.equal(defAnim.wires[2].visible, true);
  assert.ok(defAnim.cutter.position.x > 0.4);

  // 5. Memory
  const memAnim = buildMinigameSceneContent(root, {
    minigameType: 'memory',
    mgState: { activeCell: 4 }
  });
  assert.equal(memAnim.memButtons.length, 9);
  assert.ok(memAnim.memButtons[4].material.emissiveIntensity > 1.0);
  assert.ok(memAnim.memButtons[0].material.emissiveIntensity < 0.5);

  // 6. Wiring
  const wireAnim = buildMinigameSceneContent(root, {
    minigameType: 'wiring',
    mgState: {
      grid: [
        [{ powered: true }, { powered: false }],
        [{ powered: false }, { powered: true }]
      ]
    }
  });
  assert.equal(wireAnim.cellsGroup.children.length, 4);
  assert.ok(wireAnim.cellsGroup.children[0].material.emissiveIntensity > 1.0);
  assert.ok(wireAnim.cellsGroup.children[1].material.emissiveIntensity < 0.5);

  // 7. Safecracker
  const safeAnim = buildMinigameSceneContent(root, {
    minigameType: 'safecracker',
    mgState: { digits: 4, guess: [0, 5, 2, 8], cursor: 1 }
  });
  assert.equal(safeAnim.dials.length, 4);
  assert.ok(Math.abs(safeAnim.dials[1].rotation.x - Math.PI) < 0.01);
  assert.equal(safeAnim.dials[1].material.emissiveIntensity, 0.9);
});

test('v15.24 Phase 1D: UI bindet #minigame-3d-stage für alle 7 Minispiele im 3D-Modus ein und schützt 2D-Fallback', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const { document, UI, MiniGames, World3D } = window;

  document.body.innerHTML = `<div id="main-content"><div id="view-container"></div></div>`;
  UI.els = { view: document.getElementById('view-container') };

  const sceneCalls = [];
  let unmounted = 0;
  World3D.isEnabled = () => false;
  World3D.ensureReadyForScene = (el, kind, opts) => {
    sceneCalls.push({ el, kind, opts });
    return true;
  };
  World3D.unmountScene = () => { unmounted += 1; };

  // 2D-Modus: kein 3D-Minigame-Stage-Mount
  MiniGames.hacking = { attempts: 4, words: ['VAULT', 'LASER'], logs: ['INIT'] };
  UI.renderHacking();
  assert.equal(sceneCalls.length, 0, 'Im 2D-Modus wird keine 3D-Minispiel-Bühne gestartet');

  // 3D-Modus aktiv: alle 7 Minispiele mounten ihre taktile 3D-Bühne
  World3D.isEnabled = () => true;

  UI.renderHacking();
  MiniGames.lockpicking = { difficulty: 'medium', health: 90, currentAngle: 12, lockAngle: 5, getSpareCount: () => 2 };
  UI.renderLockpicking(true);
  MiniGames.dice = { rolling: false, d1: 4, d2: 6, d3: 2 };
  UI.renderDice(MiniGames.dice, null);
  MiniGames.defusal = { round: 2, cursor: 40, zoneStart: 30, zoneWidth: 20, hasCut: false };
  UI.renderDefusal();
  MiniGames.memory = { showing: true, activeCell: 3, playerInput: [], sequence: [3, 5] };
  UI.renderMemory();
  MiniGames.wiring = {
    size: 3, movesLeft: 10, solved: false, cursorR: 0, cursorC: 0,
    getPorts: () => [true, true, false, false],
    grid: Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => ({ powered: false })))
  };
  UI.renderWiring();
  MiniGames.safecracker = { digits: 3, attempts: 5, guess: [1, 2, 3], cursor: 0, history: [] };
  UI.renderSafecracker();

  const seenTypes = sceneCalls.map(c => c.opts?.minigameType);
  assert.deepEqual(
    seenTypes,
    ['hacking', 'lockpicking', 'dice', 'defusal', 'memory', 'wiring', 'safecracker']
  );

  UI.stopMinigame();
  assert.ok(unmounted >= 1, 'stopMinigame räumt die 3D-Minispiel-Bühne sauber ab');
});
