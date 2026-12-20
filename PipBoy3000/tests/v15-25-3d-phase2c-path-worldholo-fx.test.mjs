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

test('v15.25 Phase 2C: 3D-Laufpfad-Vorschau & 3D-Weltkarten-Hologramm (RAD-Wolken + Wetterfronten)', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const { document, UI, Game } = window;
  const engine = window.World3DEngine;

  // 1. 3D-Sektor-Laufpfad (Hover + aktiver Auto-Walk)
  Game.state = {
    view: 'map',
    sector: { x: 4, y: 4 },
    currentMap: Array.from({ length: 50 }, () => Array(50).fill('.')),
    player: { x: 10, y: 10, rot: 0 },
    equip: { weapon: { id: 'fists', name: 'Fäuste' } },
    stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LCK: 5 },
    inventory: [],
    caps: 100,
    explored: { 's:4,4': '' },
    radClouds: [
      { sektor: { x: 4, y: 4 }, x: 20, y: 20, radius: 3 },
      { sektor: { x: 2, y: 3 }, x: 15, y: 25, radius: 2.5 }
    ],
    worldMinutes: 120
  };
  Game.state.currentMap[10][12] = 'h';

  engine.pathGroup = new THREE.Group();
  engine._hoverPathTile = { x: 13, y: 10 };
  engine._syncPathPreview(Game, 1000);
  assert.equal(engine.pathGroup.children.length, 3, 'Hover-Pfadvorschau erzeugt 3D-Wegpunkte bis Ziel');
  assert.ok(engine.pathGroup.children[1].position.y > 0.5, 'Wegpunkt über Hügel h hebt sich auf Plateauhöhe');

  window.__pipMapPath = [{ x: 11, y: 10 }, { x: 12, y: 10 }];
  engine._syncPathPreview(Game, 1200);
  assert.equal(engine.pathGroup.children.length, 2, 'Aktiver Auto-Walk zeigt exakten 3D-Laufpfad in Grün');
  assert.equal(engine.pathGroup.children[0].material.color.getHex(), 0x39ff14);
  delete window.__pipMapPath;

  // 2. 3D-Hologramm-Weltkarte: RAD-Wolken & Wetterfront-Bänder + syncWorldMap-Reaktivität
  engine.holo.mounted = true;
  engine.holo.container = document.createElement('div');
  document.body.appendChild(engine.holo.container);
  engine.holo.scene = new THREE.Scene();
  engine.holo.camera = new THREE.PerspectiveCamera(45, 1, 0.5, 120);
  engine.holo.renderer = { render() {}, setSize() {}, dispose() {} };
  engine.holo.terrainGroup = new THREE.Group();
  engine.holo.markerGroup = new THREE.Group();

  window.WorldWeather = { getStatus: () => ({ kind: 'radstorm', name: 'Rad-Sturm' }) };
  engine.syncWorldMap(UI, Game);
  assert.equal(engine.holo.radCloudMeshes.length, 2, '3D-Welthologramm zeigt beide RAD-Wolken');
  assert.equal(engine.holo.weatherBands.length, 4, '3D-Welthologramm rendert 4 driftende Wetterfront-Bänder bei Sturm');

  const sigStorm = engine.holo.lastSig;
  window.WorldWeather = { getStatus: () => ({ kind: 'clear', name: 'Klar' }) };
  engine.syncWorldMap(UI, Game);
  assert.notEqual(engine.holo.lastSig, sigStorm, 'Wetterwechsel aktualisiert 3D-Welthologramm automatisch');
  assert.equal(engine.holo.weatherBands.length, 0, 'Klares Wetter blendet Sturmbänder aus');
});
