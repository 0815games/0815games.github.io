import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import {
  CAMERA_PRESETS,
  nextCameraPreset,
  normalizeCameraPreset
} from '../src/game/world3d/atmosphere_cam.js';

const ROOT = join(import.meta.dirname, '..');

test('v15.83 AtmosphereCam: fps-Preset ohne Veränderung von nextCameraPreset(top)->iso', () => {
  assert.ok(CAMERA_PRESETS.fps, 'fps camera preset registered');
  assert.equal(CAMERA_PRESETS.fps.id, 'fps');
  assert.equal(normalizeCameraPreset('fps'), 'fps');
  assert.equal(nextCameraPreset('top'), 'iso');
});

test('v15.83 Startauswahl, PipSettings & World3D-Bridge unterstützen Stufe-B FPS-Hybrid', async () => {
  const { window } = loadBundle(join(ROOT, 'app.js'));
  window.eval(readFileSync(join(ROOT, 'world3d.js'), 'utf8'));
  const { document, UI, Game, PipSettings, World3D } = window;

  document.body.innerHTML = '<div id="pipboy-case"><div id="char-select-screen" style="display:flex"></div><div id="game-screen" class="hidden" style="display:none"></div><div id="main-content"><div id="main-panel"></div></div><div id="ui-dialog-overlay"></div></div>';
  UI.els = {
    charSelectScreen: document.getElementById('char-select-screen'),
    gameScreen: document.getElementById('game-screen'),
    loginStatus: document.createElement('div'),
    dialogOverlay: document.getElementById('ui-dialog-overlay')
  };
  UI.showLoadingSequence = async () => {};
  let initCalls = 0;
  Game.init = () => { initCalls++; };
  if (window.Network) window.Network.startPresence = () => {};
  World3D.supportsWebGL = () => true;

  // 1. Startauswahl mit 3 Optionen inkl. FPS-Hybrid
  UI.charSelectMode = true;
  const startRun = UI.startGame({ playerName: 'HUGO', saveSlot: 0 }, 0);
  await new Promise((r) => setTimeout(r, 15));

  const btn2d = document.getElementById('btn-render-choice-2d');
  const btn3d = document.getElementById('btn-render-choice-3d');
  const btnFps = document.getElementById('btn-render-choice-fps');
  assert.ok(btn2d && btn3d && btnFps, 'Alle 3 Grafik-Startoptionen vorhanden');
  assert.equal(btnFps.getAttribute('data-start-render-mode'), 'fps');

  // 2. Auswahl von FPS-Hybrid setzt renderMode='3d' & camera3dPreset='fps'
  btnFps.click();
  await startRun;
  assert.equal(initCalls, 1);
  assert.equal(PipSettings.get('renderMode'), '3d');
  assert.equal(PipSettings.get('camera3dPreset'), 'fps');

  // 3. PipSettings UI-Invariants bleiben unangetastet + eigener FPS-Toggle funktioniert
  UI.showSettings();
  assert.equal(document.querySelectorAll('[data-setting-rendermode]').length, 2);
  assert.equal(document.querySelectorAll('[data-setting-cam3d]').length, 3);
  const fpsToggle = document.getElementById('btn-setting-fps-mode');
  assert.ok(fpsToggle, 'Separater FPS-Toggle im Settings-Menü vorhanden');
  assert.ok(fpsToggle.textContent.includes('AKTIV'));
  fpsToggle.click();
  assert.equal(PipSettings.get('camera3dPreset'), 'iso');

  // 4. World3D Bridge akzeptiert fps & wechselt sauber zurück auf iso
  assert.equal(World3D.setCameraPreset('fps'), 'fps');
  assert.equal(World3D.getCameraPreset(), 'fps');
  assert.equal(World3D.cycleCameraPreset(), 'iso');
});

test('v15.83 OverworldStage FPS-Viewmodel, Raycast-Treffer, Munitionsverbrauch & V.A.T.S.-Brücke', () => {
  const { window } = loadBundle(join(ROOT, 'app.js'));
  window.eval(readFileSync(join(ROOT, 'world3d.js'), 'utf8'));

  const engine = window.World3DEngine;
  const { Game } = window;
  engine._ensureSharedAssets();

  // Sektor-State mit Monster direkt vor dem Spieler aufsetzen
  Game.state = {
    view: 'map',
    inDialog: false,
    isGameOver: false,
    sector: { x: 2, y: 2 },
    player: { x: 10, y: 10, rot: 0, hp: 50, maxHp: 50 },
    stats: { str: 5, per: 6, end: 5, cha: 5, int: 5, agi: 6, luck: 6 },
    equip: { weapon: { id: 'pistol_10mm', name: '10mm Pistole' }, armor: null },
    inventory: [{ id: 'ammo_10mm', name: '10mm Munition', count: 5 }],
    caps: 10,
    xp: 0,
    level: 1,
    kills: 0,
    map: Array.from({ length: 50 }, (_, y) =>
      Array.from({ length: 50 }, (_, x) => (x === 10 && y === 6 ? 'M' : '.')).join('')
    ),
    monsters: [{ id: 'radscorpion', mobId: 'radscorpion', name: 'Rad-Skorpion', x: 10, y: 6, hp: 6, maxHp: 20, xp: 40 }]
  };

  // Leichtgewichtigen Kamera/Stage-Kontext für FPS testen
  engine.mounted = true;
  engine.scene = new THREE.Scene();
  engine.camera = new THREE.PerspectiveCamera(44, 1, 0.3, 180);
  engine.playerGroup = new THREE.Group();
  engine.fpsWeaponGroup = new THREE.Group();
  engine.camera.add(engine.fpsWeaponGroup);
  engine.fxGroup = new THREE.Group();
  engine.orbit = { yaw: 0, pitch: 0.65, distance: 10, targetX: 0, targetZ: 0 };
  engine.entityCache.lightningBolts = [];
  const mw = Game.MAP_W || 50;
  const mh = Game.MAP_H || 50;
  const mx = 10 - mw / 2 + 0.5;
  const mz = 6 - mh / 2 + 0.5;
  engine.entityCache.monsters = [{
    uid: '10,6',
    x: mx,
    z: mz,
    curX: mx,
    curZ: mz,
    curY: 0,
    baseY: 0,
    tileX: 10,
    tileY: 6
  }];

  // Wechsel auf FPS-Modus passt FOV, Near, PlayerGroup & WeaponViewmodel an
  engine.setCameraPreset('fps');
  assert.equal(engine.camera.fov, 68);
  assert.equal(engine.camera.near, 0.08);
  assert.equal(engine.playerGroup.visible, false);
  assert.equal(engine.fpsWeaponGroup.visible, true);

  // Waffen-Viewmodel wird für 10mm Pistole gebaut
  engine._syncFpsWeaponModel(Game.state);
  assert.ok(engine.fpsWeaponGroup.children.length >= 4, '3D-FPS-Waffen-Viewmodel aufgebaut');

  // Direkter FPS-Schuss trifft Monster bei (10,6), verbraucht 10mm-Munition & gewährt Kill-XP
  engine._fpsLastShotAt = 0;
  const fired = engine.triggerFpsFire();
  assert.equal(fired, true);
  assert.equal(engine.entityCache.lightningBolts.length, 1, '3D-Projektil-Tracer erzeugt');
  const ammoLeft = Game.state.inventory.reduce((s, it) => s + (it.id === 'ammo_10mm' ? it.count : 0), 0);
  assert.equal(ammoLeft, 4, '10mm Munition wurde beim FPS-Schuss verbraucht');
  assert.equal(Game.state.kills, 1, 'FPS-Eliminierung wurde verbucht');
  assert.ok(Game.state.xp >= 40, 'Kill-XP durch FPS-Treffer erhalten');

  // Zurückwechseln auf ISO stellt FOV & Third-Person-Figur sauber wieder her
  engine.setCameraPreset('iso');
  assert.equal(engine.camera.fov, 44);
  assert.equal(engine.playerGroup.visible, true);
  assert.equal(engine.fpsWeaponGroup.visible, false);
  engine.mounted = false;
});
