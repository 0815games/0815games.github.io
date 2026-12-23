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

test('v15.32 3D-Detailausbau: Straßenstreifen, Ausleger-Laternen, Brückengeländer, Ruinen-Bewehrung & Berggrate', () => {
  const paletteSrc = read('src/game/world3d/palette.js');
  const engineSrc = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');

  for (const sym of ['roadStripe', 'bridgePost', 'bridgeRail', 'bridgePlank', 'ruinSlab', 'rebarRod', 'rockSpur', 'cattailHead']) {
    assert.match(paletteSrc, new RegExp(sym), `palette.js stellt Detail-Geometrie '${sym}' bereit`);
  }
  assert.match(engineSrc, /stripeItems/, 'Überlandstraßen (=) rendern gestrichelte Mittelmarkierung');
  assert.match(engineSrc, /hoodMat/, 'Straßenlaternen besitzen Auslegerarm & Lampenschirm');
  assert.match(engineSrc, /bridgeRail/, 'Brücken (+) besitzen Eckpfosten, Bohlen & Seitengeländer');
  assert.match(engineSrc, /ruinedWalls/, 'Ödland-Ruinen (#) zeigen Trümmer-Zinnen & Bewehrungseisen');
  assert.match(engineSrc, /rockSpur/, 'Bergpässe (^) & Gipfel (Y) zeigen zerklüftete Schulterfelsen');
  assert.match(engineSrc, /cattails/, 'Uferschilf zeigt braune Rohrkolben');
});

test('v15.32 3D-Feldlager (campHere) & V.A.T.S.-Biom-Arena liefern mehrteilige 3D-Kulissen', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, ExploredCodec } = window;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;

  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  Game.state = {
    view: 'map',
    sector: { x: 4, y: 4 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 25, y: 25, rot: 0 },
    camp: { sector: { x: 4, y: 4 }, x: 26, y: 25 },
    equip: {},
    explored: { 's:4,4': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    dungeonLevel: 0
  };
  engine.dynamicGroup = new THREE.Group();
  engine.entityCache = { radOrbs: [], campFlames: [], monsters: [], companions: [], coopPings: [] };
  engine.lastDynamicSig = '';
  engine._syncDynamicEntities(Game);

  const campGroup = engine.dynamicGroup.children.find(ch => ch && ch.children && ch.children.length >= 12);
  assert.ok(campGroup, '3D-Feldlager (campHere) baut ein detailreiches Ensemble (Zelt, Schlafmatte, Kiste, Steinkreis, Dreibein-Topf, 2-Schicht-Flamme)');
  assert.equal(engine.entityCache.campFlames.length, 1, 'Lagerfeuer hält den campFlames-Vertrag (1 Wurzelflamme)');
  assert.equal(engine.entityCache.campFlames[0].children.length, 1, 'Lagerfeuer besitzt inneren gelben Flammenkern');

  // V.A.T.S.-Arena-Props für Ödland & Wüste
  const wasteGroup = new THREE.Group();
  engine._populateVatsBiomeProps(wasteGroup, 'wasteland', { rock: 0x5a574f, tree: 0x365b33 }, false);
  assert.ok(wasteGroup.children.some(c => c.userData.arenaProp === 'wasteland'), 'V.A.T.S.-Arena baut Ödland-Ölfaß & Straßenschild');
  assert.ok(wasteGroup.children.some(c => c.userData.arenaProp === 'cover'), 'V.A.T.S.-Arena baut taktische Sandsack-Deckung');

  const desertGroup = new THREE.Group();
  engine._populateVatsBiomeProps(desertGroup, 'desert', { rock: 0x7c6244, tree: 0x4c7c3d }, false);
  assert.ok(desertGroup.children.some(c => c.userData.arenaProp === 'desert'), 'V.A.T.S.-Arena baut Wüsten-Kaktus');
});
