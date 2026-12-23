import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');

test('v15.36 Prio-2: Prozedurale CanvasTexture-Pipeline, Terminal-CRT & instanziierte Straßenlaternen', () => {
  const paletteSrc = read('src/game/world3d/palette.js');
  const miniSrc = read('src/game/world3d/minigame_scenes.js');
  const prevSrc = read('src/game/world3d/preview_models.js');
  const engineSrc = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');

  assert.match(paletteSrc, /createProceduralTexture/, 'palette.js stellt JSDOM-sicheren CanvasTexture-Helper bereit');
  assert.match(paletteSrc, /createTerminalCrtTexture/, 'palette.js stellt CRT-Scanline-Textur bereit');
  assert.match(paletteSrc, /roadTex|wallTex|waterTex|woodTex|rustTex/, 'createSharedAssets verdrahtet prozedurale Oberflächen-Texturen');
  assert.match(miniSrc, /createTerminalCrtTexture/, '3D-Hacking-Terminal nutzt CRT-Scanline-Textur');
  assert.match(prevSrc, /createTerminalCrtTexture/, '3D-Terminal-Vorschau nutzt CRT-Scanline-Textur');
  assert.match(engineSrc, /roadLampItems/, 'Straßen-Ausleger-Laternen sind via buildInstances (InstancedMesh) gebündelt');
  assert.match(engineSrc, /this\._sharedMat\?\.water\?\.map\?\.offset/, 'Wasser-Kaustik driftet im Render-Loop');
});

test('v15.36 Prio-2: Sektor-Rad-Wolken spawnen auf Terrainhöhe mit Verstrahlungsring & rotierenden Sporen', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, ExploredCodec } = window;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  engine._ensureSharedAssets();
  engine.staticGroup = new THREE.Group();
  engine.dynamicGroup = new THREE.Group();
  engine.fxGroup = new THREE.Group();
  engine.entityCache = {
    animatedWaterBase: [], towerLights: [], radOrbs: [], campFlames: [],
    ambientBugs: [], cityRings: [], cityRadars: [], dungeonPulses: [], dungeonFlames: [],
    monsters: [], companions: [], coopPings: [], stepDust: [], weatherPts: null, weatherKind: ''
  };

  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  for (let i = 10; i <= 25; i++) map[20][i] = '=';
  Game.state = {
    view: 'map',
    sector: { x: 4, y: 4 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 20, y: 20, rot: 0 },
    explored: { 's:4,4': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    dungeonLevel: 0,
    radClouds: [{ sektor: { x: 4, y: 4 }, x: 22, y: 18, radius: 2.5 }]
  };

  engine._buildStaticTerrain(Game);
  const lampInstanced = engine.staticGroup.children.filter((c) => c.isInstancedMesh);
  assert.ok(lampInstanced.length >= 4, 'InstancedMesh-Gruppen inklusive gebündelter Straßenlaternen erzeugt');

  engine._syncDynamicEntities(Game);
  assert.equal(engine.entityCache.radOrbs.length, 1, 'Sektor-Strahlungswolke wird in entityCache.radOrbs registriert');
  const ro = engine.entityCache.radOrbs[0];
  assert.ok(ro.ring, 'Strahlungswolke besitzt leuchtenden Boden-Verstrahlungsring');
  assert.equal(ro.spores.length, 3, 'Strahlungswolke besitzt 3 rotierende Sporen-Kristalle');
});
