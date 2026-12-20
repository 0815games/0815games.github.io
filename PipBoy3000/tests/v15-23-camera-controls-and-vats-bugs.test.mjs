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
const COMBAT_HTML = readFileSync(join(ROOT, 'templates', 'combat.html'), 'utf8');
const STYLE_CSS = readFileSync(join(ROOT, 'shell', 'style.css'), 'utf8');

test('v15.23: Kamera-relative Laufsteuerung (WASD, Pfeiltasten & Joystick) orientiert sich an 3D-Kamera-Yaw', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, UI, World3D } = window;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;

  const moves = [];
  Game.state = { view: 'map', inDialog: false, isGameOver: false, player: { x: 25, y: 25 } };
  Game.move = (dx, dy) => { moves.push({ dx, dy }); };

  // 1) Im 2D-Modus (World3D nicht aktiv) bleibt alles beim Weltkoordinaten-Standard
  assert.equal(World3D.isActive(), false);
  assert.deepEqual({ ...UI.resolveMapMoveDirection(0, -1) }, { dx: 0, dy: -1 });
  assert.deepEqual({ ...UI.resolveMapMoveDirection(1, 0) }, { dx: 1, dy: 0 });

  // 2) Im aktiven 3D-Modus richtet sich Bewegung nach orbit.yaw
  World3D.isEnabled = () => true;
  engine.mounted = true;
  engine.container = window.document.body;

  // yaw = 0 (Blickrichtung Norden): W -> (0, -1), D -> (1, 0)
  engine.orbit.yaw = 0;
  assert.deepEqual({ ...UI.resolveMapMoveDirection(0, -1) }, { dx: 0, dy: -1 });
  assert.deepEqual({ ...UI.resolveMapMoveDirection(1, 0) }, { dx: 1, dy: 0 });

  // yaw = +PI/2 (Kamera im Osten, Blick nach Westen): W -> (-1, 0), S -> (1, 0), A -> (0, 1), D -> (0, -1)
  engine.orbit.yaw = Math.PI / 2;
  assert.deepEqual({ ...UI.resolveMapMoveDirection(0, -1) }, { dx: -1, dy: 0 });
  assert.deepEqual({ ...UI.resolveMapMoveDirection(0, 1) }, { dx: 1, dy: 0 });
  assert.deepEqual({ ...UI.resolveMapMoveDirection(-1, 0) }, { dx: 0, dy: 1 });
  assert.deepEqual({ ...UI.resolveMapMoveDirection(1, 0) }, { dx: 0, dy: -1 });

  // yaw = PI (Kamera im Norden, Blick nach Süden): W -> (0, 1), A -> (1, 0)
  engine.orbit.yaw = Math.PI;
  assert.deepEqual({ ...UI.resolveMapMoveDirection(0, -1) }, { dx: 0, dy: 1 });
  assert.deepEqual({ ...UI.resolveMapMoveDirection(-1, 0) }, { dx: 1, dy: 0 });

  // Tastatureingabe (W, ArrowUp, D) & Touch-Joystick nutzen resolveMapMoveDirection
  engine.orbit.yaw = -Math.PI / 2; // Kamera im Westen, Blick nach Osten: W -> (+1, 0)
  UI.els = {};
  UI.handleKeyDown({ key: 'w', preventDefault() {} });
  UI.handleKeyDown({ key: 'ArrowUp', preventDefault() {} });
  UI.handleKeyDown({ key: 'd', preventDefault() {} }); // Rechts von Ostblick = Süden (0, +1)
  assert.deepEqual(moves.map(m => ({ ...m })), [{ dx: 1, dy: 0 }, { dx: 1, dy: 0 }, { dx: 0, dy: 1 }]);

  moves.length = 0;
  UI.touchState.moveDir = { x: 0, y: -1 };
  UI.processJoystickMovement();
  assert.deepEqual(moves.map(m => ({ ...m })), [{ dx: 1, dy: 0 }], 'Joystick-Hoch läuft im Ostblick nach Osten (+1, 0)');
});

test('v15.23: Blähfliege & Cazador Flügel-3D-Pivots, Fokus-Bracket & 2D/3D-V.A.T.S.-Anker sitzen korrekt', () => {
  const { window } = loadBundle(APP_PATH);
  const { UI, VatsSystem, document } = window;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;

  const fakeGroup = () => {
    const ch = [];
    return {
      children: ch,
      add(o) { ch.push(o); },
      remove(o) { const i = ch.indexOf(o); if (i >= 0) ch.splice(i, 1); }
    };
  };

  for (const id of ['bloatfly', 'cazador']) {
    const enemy = { id, name: id === 'bloatfly' ? 'Blähfliege' : 'Cazador', hp: 30, maxHp: 30, dmg: 6, level: 2 };
    const parts = VatsSystem.getBodyParts(enemy);
    const wingsIdx = parts.findIndex(p => p.key === 'wings');
    assert.ok(wingsIdx >= 0, `${id} hat Flügel-Körperteil`);

    // 2D-Anker: Flügel, Kopf/Augen & Stachel auf realistischer Position und ohne Überlappung
    const layout = UI.resolveVatsNodeLayout(enemy, parts);
    const wingNode = layout[wingsIdx];
    assert.ok(wingNode.ax >= 25 && wingNode.ax <= 75 && wingNode.ay >= 28 && wingNode.ay <= 45, `${id} 2D-Flügelanker auf Flügel (${wingNode.ax},${wingNode.ay})`);
    for (let i = 0; i < layout.length; i++) {
      for (let j = i + 1; j < layout.length; j++) {
        const a = layout[i], b = layout[j];
        const zA = a.bx <= 32 ? 'L' : (a.bx >= 68 ? 'R' : 'C');
        const zB = b.bx <= 32 ? 'L' : (b.bx >= 68 ? 'R' : 'C');
        if (zA === zB) {
          assert.ok(Math.abs(a.by - b.by) >= 14, `${id} Callouts ${i}&${j} überlappen nicht`);
        }
      }
    }

    // 3D-Modell: Flügel bleiben seitlich geneigt und TargetBracket landet auf einem Flügel (nicht x=0)
    engine.vats.mounted = true;
    engine.vats.container = document.body;
    engine.vats.renderer = { render() {}, setSize() {}, dispose() {} };
    engine.vats.scene = new THREE.Scene();
    engine.vats.camera = new THREE.PerspectiveCamera(40, 1, 0.2, 40);
    engine.vats.stageGroup = fakeGroup();
    engine.vats.beamGroup = fakeGroup();
    engine.vats.targetBracket = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.016, 6, 20),
      new THREE.MeshBasicMaterial({ color: 0xfacc15 })
    );

    engine.vats.enemySig = '';
    assert.equal(engine.syncVatsEnemy(enemy), true);
    const wingL = engine.vats.enemyGroup.userData.wingL;
    const wingR = engine.vats.enemyGroup.userData.wingR;
    assert.ok(wingL && wingR, `${id} besitzt Schulter-Flügel-Pivots`);
    assert.ok(Math.abs(wingL.userData.baseRotZ) > 1.0, `${id} Flügel-Pivot hat seitliche Basisrotation`);

    engine.renderVatsFrame();
    assert.ok(Math.abs(wingL.rotation.z) > 0.85, `${id} Flügel bleiben nach renderVatsFrame seitlich am Körper statt senkrecht zu stehen`);
    assert.ok(Math.abs(wingR.rotation.z) > 0.85, `${id} rechter Flügel bleibt seitlich am Körper`);

    engine.setVatsPartFocus('wings');
    assert.equal(engine.vats.targetBracket.visible, true);
    assert.ok(Math.abs(engine.vats.targetBracket.position.x) > 0.28, `${id} targetBracket sitzt auf einem Flügel (x=${engine.vats.targetBracket.position.x.toFixed(2)}), nicht im Leeren bei x=0`);

    const proj = engine.getVatsProjectedAnchors(parts);
    assert.ok(Array.isArray(proj) && proj.length === parts.length, '3D-V.A.T.S.-Anker werden projiziert');
    assert.ok(Number.isFinite(proj[wingsIdx].ax) && Number.isFinite(proj[wingsIdx].ay));
    engine.unmountVats();
  }
});

test('v15.23: V.A.T.S.-Anzeige springt beim Wechseln des Körperteils nicht (CSS, Layout, Tastatur-Fokus & Inspektor)', () => {
  // 1) CSS verhindert Position-Umsprung durch .key-focus und stabilisiert .vats-inspector-card
  assert.match(STYLE_CSS, /\[data-vats-root="1"\]\s*\.vats-node-callout\.key-focus\s*\{[^}]*position:\s*absolute\s*!important/i);
  assert.match(STYLE_CSS, /\[data-vats-root="1"\]\s*\.vats-inspector-card\s*\{[^}]*min-height:\s*[0-9.]+rem/i);
  assert.match(COMBAT_HTML, /vats-main-grid[^"]*md:items-start/);

  // 2) Live-DOM-Test: Wechsel zwischen Körperteilen über Tastatur/MoveSelection & Klick/focusVatsPart
  const { window } = loadBundle(APP_PATH);
  const { Game, UI, Combat, document } = window;

  document.body.innerHTML = `<div id="view-container">${COMBAT_HTML}</div>`;
  Game.state = {
    view: 'combat',
    isGameOver: false,
    hp: 40, maxHp: 40,
    stats: { STR: 5, PER: 6, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
    inventory: [],
    equip: { weapon: { id: 'pistol_10mm', name: '10mm Pistole' } },
    enemy: { id: 'raider', name: 'Raider', hp: 35, maxHp: 35, dmg: 5, level: 2 }
  };
  Combat.enemy = Game.state.enemy;
  Combat.bodyParts = window.VatsSystem.getBodyParts(Combat.enemy);
  Combat.turn = 'player';
  Combat.ended = false;
  Combat.selectedPart = 0;

  let syncedFocusKey = null;
  window.World3D.setVatsPartFocus = (k) => { syncedFocusKey = k; };

  UI.inputMethod = 'key';
  UI.renderCombat();

  const reticle = document.getElementById('vats-reticle-overlay');
  const inspector = document.querySelector('#vats-targets-container [data-vats-inspector="1"]');
  assert.ok(reticle && inspector);

  const initialPos = [];
  for (let i = 0; i < Combat.bodyParts.length; i++) {
    const b = document.getElementById(`btn-vats-${i}`);
    assert.ok(!b.classList.contains('hover:scale-105'), 'Callout hat kein skalierendes hover:scale-105 mehr');
    initialPos.push({ top: b.style.top, left: b.style.left, right: b.style.right, transform: b.style.transform });
  }

  // Körperteile per Tastatur durchschalten -> Position bleibt stabil, Yellow-Klassen und World3D-Fokus wechseln sauber
  for (let step = 0; step < Combat.bodyParts.length; step++) {
    Combat.moveSelection(1);
    const cur = Combat.selectedPart;
    assert.equal(syncedFocusKey, Combat.bodyParts[cur].key, 'Combat.moveSelection synchronisiert auch World3D.setVatsPartFocus');
    for (let i = 0; i < Combat.bodyParts.length; i++) {
      const b = document.getElementById(`btn-vats-${i}`);
      assert.equal(b.style.top, initialPos[i].top, 'Callout top darf beim Wechsel nicht springen');
      assert.equal(b.style.transform, initialPos[i].transform, 'Callout transform darf beim Wechsel nicht springen');
      assert.equal(b.classList.contains('vats-node-selected'), i === cur);
      assert.equal(b.classList.contains('border-yellow-400'), i === cur);
      assert.equal(b.classList.contains('key-focus'), i === cur);
    }
    // Inspektor behält reservierte tag-Zeile & einzeiligen Fire-Button
    const tagRow = inspector.querySelector('.min-h-\\[1\\.25rem\\]');
    const fireBtn = inspector.querySelector('.vats-fire-btn');
    assert.ok(tagRow, 'Inspektor reserviert stabile Tag-Zeile');
    assert.ok(fireBtn && fireBtn.classList.contains('whitespace-nowrap'), 'Fire-Button bricht nicht um');
  }

  // Wechsel via Maus/Chip (focusVatsPart) räumt .key-focus sauber auf
  UI.focusVatsPart(1);
  assert.equal(document.querySelectorAll('.key-focus').length, 0);
  assert.equal(syncedFocusKey, Combat.bodyParts[1].key);
});
