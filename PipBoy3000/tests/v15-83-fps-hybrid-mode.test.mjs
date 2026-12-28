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
  assert.equal(CAMERA_PRESETS.fps.targetLift, 1.54);
  assert.equal(normalizeCameraPreset('fps'), 'fps');
  assert.equal(nextCameraPreset('top'), 'iso');
});

test('v15.83 Startauswahl, PipSettings & World3D-Bridge synchronisieren FPS-Hybrid auch nach Lazy-Load', async () => {
  const { window } = loadBundle(join(ROOT, 'app.js'));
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

  // 1. Startauswahl mit 3 Optionen inkl. FPS-Hybrid (Querformat-Hinweis)
  UI.charSelectMode = true;
  const startRun = UI.startGame({ playerName: 'HUGO', saveSlot: 0 }, 0);
  await new Promise((r) => setTimeout(r, 15));

  const btn2d = document.getElementById('btn-render-choice-2d');
  const btn3d = document.getElementById('btn-render-choice-3d');
  const btnFps = document.getElementById('btn-render-choice-fps');
  assert.ok(btn2d && btn3d && btnFps, 'Alle 3 Grafik-Startoptionen vorhanden');
  assert.equal(btnFps.getAttribute('data-start-render-mode'), 'fps');
  assert.ok(btnFps.textContent.includes('Querformat'), 'Hinweis auf Querformat-Pflicht sichtbar');

  // 2. Auswahl von FPS-Hybrid setzt renderMode='3d' & camera3dPreset='fps' BEVOR world3d.js geladen wurde
  btnFps.click();
  await startRun;
  assert.equal(initCalls, 1);
  assert.equal(PipSettings.get('renderMode'), '3d');
  assert.equal(PipSettings.get('camera3dPreset'), 'fps');

  // 3. Nach Lazy-Load von world3d.js übernimmt sync/ensureReadyForMapView das gespeicherte 'fps'-Preset!
  window.eval(readFileSync(join(ROOT, 'world3d.js'), 'utf8'));
  const engine = window.World3DEngine;
  engine.cameraPreset = 'iso';
  const origMount = engine.mount.bind(engine);
  engine.mount = () => { engine.mounted = true; return true; };
  Game.state = { view: 'map' };
  World3D.ensureReadyForMapView();
  assert.equal(engine.cameraPreset, 'fps', 'ensureReadyForMapView synchronisiert gespeichertes FPS-Preset beim Mount');
  engine.mount = origMount;
  engine.mounted = false;

  // 4. PipSettings UI-Invariants bleiben unangetastet + eigener FPS-Toggle funktioniert
  UI.showSettings();
  assert.equal(document.querySelectorAll('[data-setting-rendermode]').length, 2);
  assert.equal(document.querySelectorAll('[data-setting-cam3d]').length, 3);
  const fpsToggle = document.getElementById('btn-setting-fps-mode');
  assert.ok(fpsToggle, 'Separater FPS-Toggle im Settings-Menü vorhanden');
  assert.ok(fpsToggle.textContent.includes('AKTIV'));
  fpsToggle.click();
  assert.equal(PipSettings.get('camera3dPreset'), 'iso');

  // 5. World3D Bridge akzeptiert fps & wechselt sauber zurück auf iso
  assert.equal(World3D.setCameraPreset('fps'), 'fps');
  assert.equal(World3D.getCameraPreset(), 'fps');
  assert.equal(World3D.cycleCameraPreset(), 'iso');
});

test('v15.83 OverworldStage Fallout-3 FPS: Kopfhöhe, Hände+Waffe, Beine beim Runterschauen & Portrait-Sperre', () => {
  const { window } = loadBundle(join(ROOT, 'app.js'));
  window.eval(readFileSync(join(ROOT, 'world3d.js'), 'utf8'));

  const engine = window.World3DEngine;
  const { Game } = window;
  engine._ensureSharedAssets();

  // Landscape-Fenster für reguläres FPS testen
  window.innerWidth = 900;
  window.innerHeight = 500;

  Game.state = {
    view: 'map',
    inDialog: false,
    isGameOver: false,
    sector: { x: 2, y: 2 },
    player: { x: 10, y: 10, rot: 0, hp: 50, maxHp: 50 },
    stats: { str: 5, per: 6, end: 5, cha: 5, int: 5, agi: 6, luck: 6 },
    equip: { weapon: { id: 'fists', name: 'Fäuste' }, armor: 'vault_suit' },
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

  engine.mounted = true;
  engine.scene = new THREE.Scene();
  engine.camera = new THREE.PerspectiveCamera(44, 1, 0.3, 180);
  engine.playerGroup = new THREE.Group();
  engine.fpsWeaponGroup = new THREE.Group();
  engine.fpsLegsGroup = new THREE.Group();
  engine.camera.add(engine.fpsWeaponGroup);
  engine.scene.add(engine.fpsLegsGroup);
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

  // Wechsel auf FPS-Modus passt FOV=72, Near=0.05, blendet 3rd-Person-Körper aus & zeigt Beine/Füße
  engine.setCameraPreset('fps');
  assert.equal(engine.camera.fov, 72);
  assert.equal(engine.camera.near, 0.05);
  assert.equal(engine.playerGroup.visible, false);
  assert.equal(engine.fpsWeaponGroup.visible, true);
  assert.equal(engine.fpsLegsGroup.visible, true);

  // Unbewaffnet: beide Hände/Fäuste + Pip-Boy-Unterarm + Beine/Stiefel werden gebaut
  engine._syncFpsWeaponModel(Game.state);
  engine._syncFpsLegsModel(Game.state);
  assert.equal(engine.fpsWeaponGroup.children.length, 2, 'Unbewaffnet zeigt beide Hände/Arme (inkl. Pip-Boy)');
  assert.ok(engine.fpsLegsGroup.userData.legL && engine.fpsLegsGroup.userData.legR, 'Beine/Füße für Blick nach unten aufgebaut');

  // Mit 10mm Pistole: linke Pip-Boy-Hand + rechte Waffenhand + Pistole werden gebaut
  Game.state.equip.weapon = { id: 'pistol_10mm', name: '10mm Pistole' };
  engine._syncFpsWeaponModel(Game.state);
  assert.ok(engine.fpsWeaponGroup.children.length >= 2, 'Hände & ausgerüstete Waffe im Viewmodel sichtbar');

  // Hochformat (Portrait) sperrt FPS-Schuss & aktiviert Gate
  window.innerWidth = 390;
  window.innerHeight = 844;
  assert.equal(engine._isPortraitBlockedForFps(), true, 'Hochformat sperrt Ego-Shooter-Ansicht');
  assert.equal(engine.triggerFpsFire(), false, 'Schuss im Hochformat gesperrt');

  // Zurück ins Querformat (Landscape) entsperrt FPS & trifft Monster bei (10,6)
  window.innerWidth = 844;
  window.innerHeight = 390;
  assert.equal(engine._isPortraitBlockedForFps(), false, 'Querformat gibt Ego-Shooter-Ansicht frei');
  engine._fpsLastShotAt = 0;
  const fired = engine.triggerFpsFire();
  assert.equal(fired, true);
  assert.equal(engine.entityCache.lightningBolts.length, 1, '3D-Projektil-Tracer erzeugt');
  const ammoLeft = Game.state.inventory.reduce((s, it) => s + (it.id === 'ammo_10mm' ? it.count : 0), 0);
  assert.equal(ammoLeft, 4, '10mm Munition wurde beim FPS-Schuss verbraucht');
  assert.equal(Game.state.kills, 1, 'FPS-Eliminierung wurde verbucht');
  assert.ok(Game.state.xp >= 40, 'Kill-XP durch FPS-Treffer erhalten');

  // Zurückwechseln auf ISO stellt FOV, 3rd-Person-Figur & Ausblenden der FPS-Beine wieder her
  engine.setCameraPreset('iso');
  assert.equal(engine.camera.fov, 44);
  assert.equal(engine.playerGroup.visible, true);
  assert.equal(engine.fpsWeaponGroup.visible, false);
  assert.equal(engine.fpsLegsGroup.visible, false);
  engine.mounted = false;
});
