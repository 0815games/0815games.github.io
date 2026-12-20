import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import {
  getDungeonTheme,
  buildDungeonPoiProp,
  buildDungeonInteriorDetails
} from '../src/game/world3d/dungeon_props.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.24 Phase 1C: 3D-Dungeons unterscheiden alle 5 Archetypen & bauen Abstiegs-, Ausgangs-, Tresor- & Interieur-Props', () => {
  const types = ['market', 'tower', 'military', 'raider', 'cave'];
  const floorCols = new Set();
  const wallCols = new Set();

  for (const dt of types) {
    const theme = getDungeonTheme(dt, 2);
    floorCols.add(theme.floorA);
    wallCols.add(theme.wallCol);
    assert.ok(theme.wallHeight > 0.9 && theme.wallHeight < 1.2, `${dt}: Wandhöhe erlaubt freie Sicht auf Spielerfigur`);

    for (const poi of ['v', 'E', 'X', 'B']) {
      const grp = buildDungeonPoiProp(poi, dt);
      assert.ok(grp.children.length >= 2, `${dt}/${poi}: mehrteiliges 3D-Dungeon-Prop`);
    }
  }
  assert.equal(floorCols.size, 5, 'Jeder der 5 Dungeon-Typen hat eine eigene Bodenfarbe');
  assert.ok(wallCols.size >= 4, 'Dungeon-Typen unterscheiden sich klar in den Wandmaterialien');

  // Interieur-Details je Typ prüfen
  const mkMap = (wallCh) => {
    const m = Array.from({ length: 16 }, () => Array(16).fill('.'));
    for (let x = 2; x < 14; x++) {
      m[4][x] = wallCh;
      m[9][x] = wallCh;
    }
    return m;
  };

  const caveGroup = new THREE.Group();
  const caveCache = { dungeonPulses: [], dungeonFlames: [] };
  buildDungeonInteriorDetails(caveGroup, caveCache, {
    dungeonType: 'cave',
    dungeonLevel: 1,
    currentMap: mkMap('^')
  }, 16, 16, () => true);
  assert.ok(caveCache.dungeonPulses.length >= 1, 'Höhlen erhalten leuchtende 3D-Rad-Kristalle');

  const raiderGroup = new THREE.Group();
  const raiderCache = { dungeonPulses: [], dungeonFlames: [] };
  buildDungeonInteriorDetails(raiderGroup, raiderCache, {
    dungeonType: 'raider',
    dungeonLevel: 1,
    currentMap: mkMap('#')
  }, 16, 16, () => true);
  assert.ok(raiderCache.dungeonFlames.length >= 1, 'Raider-Lager erhält flackernde 3D-Feuertonnen');
});

test('v15.24 Phase 1C: Begegnungs- & Dialog-Kamera schwenkt im 3D-Modus zum Ziel und kehrt beim Schließen zurück', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const { document, UI, Game, World3D } = window;
  const engine = window.World3DEngine;

  document.body.innerHTML = `<div id="main-content"><div id="view-container"></div></div><div id="ui-dialog-overlay"></div>`;
  UI.els = {
    view: document.getElementById('view-container'),
    dialog: document.getElementById('ui-dialog-overlay')
  };

  // Signatur unterscheidet Dungeon-Typen
  const dungeonMap = Array.from({ length: 50 }, () => Array(50).fill('.'));
  Game.state = {
    view: 'map',
    dungeonLevel: 2,
    dungeonType: 'market',
    currentBiome: 'city',
    currentMap: dungeonMap,
    player: { x: 25, y: 25, rot: 0 },
    sector: { x: 2, y: 2 },
    explored: {}
  };
  const sigMarket = engine._computeStaticSignature(Game);
  Game.state.dungeonType = 'raider';
  const sigRaider = engine._computeStaticSignature(Game);
  assert.notEqual(sigMarket, sigRaider, 'Statische Terrain-Signatur trennt Dungeon-Archetypen sauber');

  // Kamera-Stub zum Testen von focusEncounter / sync ohne WebGL
  World3D.isEnabled = () => true;
  engine.mounted = true;
  engine.container = document.getElementById('view-container');
  engine.renderer = { render: () => {} };
  engine.scene = { background: null, fog: { color: new THREE.Color(0x000000) } };
  engine.camera = new THREE.PerspectiveCamera(45, 1.5, 0.1, 100);
  engine.staticGroup = new THREE.Group();
  engine.dynamicGroup = new THREE.Group();
  engine.fxGroup = new THREE.Group();
  engine.lastStaticSig = sigRaider; // statischen Rebuild im Headless-Stub überspringen
  engine.orbit = { yaw: 0.55, pitch: 0.78, distance: 18, targetX: 0, targetZ: 0 };

  // Normal-Sync -> reguläre Spielerdistanz (~18)
  engine.sync(Game, { x: 25, y: 25 }, 0.5, { kind: 'clear' });
  const normalDist = engine.camera.position.distanceTo(new THREE.Vector3(0.5, 0.35, 0.5));
  assert.ok(normalDist > 14, `Standard-Diorama-Kamera bleibt im Überblick (${normalDist.toFixed(2)})`);

  // Begegnung starten (Wanderer neben Spieler bei 26,25)
  Game.state.dungeonLevel = 0;
  Game.talkToWanderer(26, 25);
  assert.equal(Game.state._encounterTarget.x, 26);
  assert.equal(Game.state._encounterTarget.y, 25);
  assert.equal(engine.dialogCam.active, true, 'talkToWanderer aktiviert die 3D-Begegnungskamera');
  assert.ok(UI.els.dialog.style.background.includes('0.38'), 'Im 3D-Modus bleibt der Dialog-Hintergrund transparent für die 3D-Kamera');

  for (let i = 0; i < 20; i++) {
    engine.sync(Game, { x: 25, y: 25 }, 0.5, { kind: 'clear' });
  }
  assert.equal(engine.dialogCam.blend, 1, 'Begegnungskamera blendet vollständig auf Gesprächsnähe ein');
  const closeDist = engine.camera.position.distanceTo(new THREE.Vector3(1.0, 0.52, 0.5));
  assert.ok(closeDist < 7.0, `Begegnungskamera zoomt spürbar heran (${closeDist.toFixed(2)})`);

  // Dialog schließen -> Kamera kehrt sauber zurück
  const closeBtn = document.getElementById('w-btn-close');
  assert.ok(closeBtn);
  closeBtn.click();
  assert.equal(engine.dialogCam.active, false);
  assert.equal(Game.state._encounterTarget, undefined);
  for (let i = 0; i < 20; i++) {
    engine.sync(Game, { x: 25, y: 25 }, 0.5, { kind: 'clear' });
  }
  assert.equal(engine.dialogCam.blend, 0, 'Begegnungskamera blendet nach Dialogende wieder komplett aus');
});
