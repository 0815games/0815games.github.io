import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import { createCircuitBoardTexture } from '../src/game/world3d/palette.js';
import { buildItemPreviewContent } from '../src/game/world3d/preview_models.js';
import { buildCompanionGroup, buildWandererGroup } from '../src/game/world3d/characters.js';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');

test('v15.38 3D-Item- & Waffen-Vorschau: Spezial-Nahkampf, Energiewaffen, Rüstungen & Bauteile haben eigene Silhouetten', () => {
  assert.equal(typeof createCircuitBoardTexture, 'function', 'palette.js exportiert createCircuitBoardTexture');

  const cases = [
    { id: 'chainsaw', type: 'weapon', minMeshes: 7 },
    { id: 'power_fist', type: 'weapon', minMeshes: 4 },
    { id: 'deathclaw_gauntlet', type: 'weapon', minMeshes: 5 },
    { id: 'knuckles', type: 'weapon', minMeshes: 5 },
    { id: 'combat_axe', type: 'weapon', minMeshes: 3 },
    { id: 'shishkebab', type: 'weapon', minMeshes: 4 },
    { id: 'plasma_blade', type: 'weapon', minMeshes: 4 },
    { id: 'shotgun', type: 'weapon', ammoType: 'ammo_shell', minMeshes: 6 },
    { id: 'gatling_laser', type: 'weapon', ammoType: 'ammo_cell', minMeshes: 8 },
    { id: 'cryo_pistol', type: 'weapon', ammoType: 'ammo_cell', minMeshes: 7 },
    { id: 'cap_baseball', type: 'head', minMeshes: 2 },
    { id: 'helmet_mining', type: 'head', minMeshes: 2 },
    { id: 'ranger_helmet', type: 'head', minMeshes: 4 },
    { id: 'ranger_coat', type: 'body', minMeshes: 5 },
    { id: 'hazmat_suit', type: 'body', minMeshes: 5 },
    { id: 'stealth_boy', type: 'consumable', minMeshes: 3 },
    { id: 'emp_grenade', type: 'grenade', minMeshes: 2 },
    { id: 'flash_grenade', type: 'grenade', minMeshes: 2 },
    { id: 'ultracite', type: 'rare', minMeshes: 4 },
    { id: 'gold_circuit', type: 'rare', minMeshes: 3 },
    { id: 'deathclaw_hand', type: 'rare', minMeshes: 4 },
    { id: 'legendary_part', type: 'rare', minMeshes: 2 },
    { id: 'bone', type: 'component', minMeshes: 5 },
    { id: 'gunpowder', type: 'component', minMeshes: 2 },
    { id: 'titanium', type: 'rare', minMeshes: 3 }
  ];

  for (const spec of cases) {
    const root = new THREE.Group();
    const res = buildItemPreviewContent(root, spec, { id: spec.id });
    assert.ok(res.itemMesh && res.itemMesh.children.length >= spec.minMeshes,
      `3D-Vorschau für '${spec.id}' besitzt >= ${spec.minMeshes} Teile (ist ${res.itemMesh?.children.length})`);
  }
});

test('v15.38 Lebendige Begleiter & Wanderer: Animations-Handles & Sektor-Tracking aktiv', () => {
  const rex = buildCompanionGroup({ id: 'rex', name: 'Rex' });
  assert.ok(Array.isArray(rex.userData.quadLegs) && rex.userData.quadLegs.length === 4, 'Rex besitzt 4 animierbare Lauf-Pivots');
  assert.ok(rex.userData.tail, 'Rex besitzt wedelbaren Schwanz');

  const ede = buildCompanionGroup({ id: 'ede', name: 'ED-E' });
  assert.equal(ede.userData.isBot, true);
  assert.ok(ede.userData.thruster, 'ED-E besitzt Schwebedüsen-Mesh');

  const boone = buildCompanionGroup({ id: 'boone', name: 'Boone' });
  assert.ok(boone.userData.legL && boone.userData.legR && boone.userData.armL && boone.userData.armR, 'Boone besitzt Gliedmaßen-Pivots');

  const wanderer = buildWandererGroup();
  assert.ok(wanderer.userData.armL && wanderer.userData.armR && wanderer.userData.head && wanderer.userData.lantern,
    'Wanderer exponiert Arme, Kopf & Laterne für Idle-Animation');

  const engineSrc = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');
  assert.match(engineSrc, /this\.entityCache\.wanderers\.push/, 'Wanderer werden im entityCache registriert');
  assert.match(engineSrc, /h\.northBeacon/, '3D-Weltkarte exponiert pulsierenden Nord-Kompass-Marker');
});

test('v15.38 World3DController sync animiert Wanderer & Begleiter fehlerfrei im JSDOM-Bundle', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, ExploredCodec } = window;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;

  engine._ensureSharedAssets();
  engine.mounted = true;
  const host = window.document.createElement('div');
  window.document.body.appendChild(host);
  engine.container = host;
  engine.scene = new THREE.Scene();
  engine.staticGroup = new THREE.Group();
  engine.dynamicGroup = new THREE.Group();
  engine.fxGroup = new THREE.Group();
  engine.pathGroup = new THREE.Group();
  engine.camera = new THREE.PerspectiveCamera(44, 1, 0.3, 180);
  engine.renderer = { render() {} };
  engine.scene.add(engine.staticGroup, engine.dynamicGroup, engine.fxGroup, engine.pathGroup);

  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  map[20][22] = 'W';
  Game.state = {
    view: 'map',
    sector: { x: 4, y: 4 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 20, y: 20, rot: 0 },
    companion: { id: 'rex', name: 'Rex' },
    explored: { 's:4,4': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    dungeonLevel: 0,
    radClouds: []
  };

  engine._syncDynamicEntities(Game);
  assert.ok(engine.entityCache.wanderers.length >= 1, 'Mindestens 1 Wanderer im entityCache synchronisiert');
  assert.equal(engine.entityCache.companions.length, 1, 'Begleiter im entityCache synchronisiert');

  // Laufbewegung simulieren (vorherige Spielerposition anders als aktuelle) und Wanderer-Ausrichtung prüfen
  engine.lastPlayerPos = { x: 19, y: 20 };
  engine.sync(Game, { x: 20, y: 20 }, 0.5, { kind: 'clear' });
  const wa = engine.entityCache.wanderers[0];
  assert.ok(Number.isFinite(wa.group.rotation.y) && wa.group.rotation.y !== 0, 'Naher Wanderer dreht sich zum Spieler');
  const comp = engine.entityCache.companions[0];
  assert.ok(Array.isArray(comp.userData.quadLegs) && comp.userData.quadLegs.some((ql) => ql.pivot.rotation.x !== 0),
    'Begleiter Rex bewegt seine Läufe beim Mitlaufen');
});
