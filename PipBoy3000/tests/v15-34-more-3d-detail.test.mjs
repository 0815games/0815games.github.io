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

test('v15.34 3D-Detailausbau: Leitpfosten, Seerosen, Ruinen-Fenster, Funk-Schaltkasten & Versteck-Spaten', () => {
  const paletteSrc = read('src/game/world3d/palette.js');
  const engineSrc = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');

  for (const sym of ['milestone', 'lilyPad', 'ruinWindow']) {
    assert.match(paletteSrc, new RegExp(sym), `palette.js enthält Shared-Asset '${sym}'`);
  }
  assert.match(engineSrc, /milestoneItems/, 'Straßen (=) setzen geerdete Leitpfosten/Meilensteine');
  assert.match(engineSrc, /lilyItems/, 'Tiefes Wasser (~) trägt vereinzelte Seerosenblätter');
  assert.match(engineSrc, /windowWalls/, 'Ödland-Ruinen (#) zeigen abgedunkelte Fensterdurchbrüche');
  assert.match(engineSrc, /ctrlBox/, 'Funkmast-Ereignis ergänzt Schaltkasten & Verstrebungsringe');
  assert.match(engineSrc, /shovelBlade/, 'Bergfuß-Versteck ergänzt Erdhügel & schrägen Spaten');
});

test('v15.34 3D-Landmarken: Oase (O), Stahl-Zitadelle (Z) mit Dreh-Radar & Karawane (N) mit zweiköpfigem Brahmin', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, ExploredCodec } = window;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  engine._ensureSharedAssets();
  engine.entityCache = {
    animatedWaterBase: [], towerLights: [], radOrbs: [], campFlames: [],
    ambientBugs: [], cityRings: [], cityRadars: [], dungeonPulses: [], dungeonFlames: []
  };

  const oasis = engine._createPoiProp('O', { dungeonLevel: 0 });
  assert.ok(oasis.children.length >= 12, 'Oase Neu-Arroyo baut Kuppel, Vorbau, Beckenrand, Palme mit 5 Wedeln & Laterne');

  const citadel = engine._createPoiProp('Z', { dungeonLevel: 0 });
  assert.ok(citadel.children.length >= 14, 'Stahl-Zitadelle baut Zinnen, Kuppeltürme, Warntor, Banner & Dreh-Radar');
  assert.equal(engine.entityCache.cityRadars.length, 1, 'Zitadellen-Radar wird für Animation in entityCache.cityRadars registriert');

  const caravan = engine._createPoiProp('N', { dungeonLevel: 0 });
  assert.ok(caravan.children.length >= 10, 'Karawane baut Planwagen, Deichsel, zweiköpfiges Brahmin, Laterne & Händler');

  // Terrain-Build mit Straße, Ruinen, Wasser, Funkmast & Versteck läuft fehlerfrei durch
  const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
  for (let i = 15; i <= 25; i++) {
    map[20][i] = '=';
    map[22][i] = '~';
  }
  map[18][18] = '#';
  map[18][19] = '#';
  Game.state = {
    view: 'map',
    sector: { x: 4, y: 4 },
    currentBiome: 'wasteland',
    currentMap: map,
    player: { x: 20, y: 20, rot: 0 },
    explored: { 's:4,4': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
    dungeonLevel: 0,
    sectorTerrainEvents: {
      '4,4': [
        { id: 'rt', type: 'radio_tower', x: 21, y: 18, triggered: false },
        { id: 'bc', type: 'buried_cache', x: 23, y: 18, triggered: false }
      ]
    }
  };
  engine.staticGroup = new THREE.Group();
  engine._buildStaticTerrain(Game);
  assert.ok(engine.staticGroup.children.length >= 8, 'StaticTerrain erzeugt Straßen-Leitpfosten, Seerosen, Ruinen-Fenster & Ereignis-Props');
});
