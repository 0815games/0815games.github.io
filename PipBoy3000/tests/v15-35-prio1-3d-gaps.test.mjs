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

test('v15.35 Prio-1-Lücken: Biom-Flora (Kakteen, Sumpf-Pilze, Hydranten), Dungeon-5-Themes & Rüstungs-/Pistolen-Slots', () => {
  const paletteSrc = read('src/game/world3d/palette.js');
  const charsSrc = read('src/game/world3d/characters.js');
  const dunSrc = read('src/game/world3d/dungeon_props.js');
  const dioramaSrc = read('src/game/world3d/scenes_diorama.js');

  for (const sym of ['cactusTrunk', 'cactusArm', 'shroomStem', 'shroomCap', 'hydrantBody']) {
    assert.match(paletteSrc, new RegExp(sym), `palette.js enthält Biom-Asset '${sym}'`);
  }
  assert.match(charsSrc, /style\.kind === 'pistol'/, 'buildWeaponGroup hat dedizierten Einhand-Pistolen-Zweig');
  assert.match(charsSrc, /armor\.style === 'metal'/, 'buildPlayerGroup unterscheidet genietete Metall-Rüstung');
  assert.match(charsSrc, /armor\.style === 'combat'/, 'buildPlayerGroup unterscheidet taktische Kampfweste');
  assert.match(charsSrc, /bracerR/, 'buildPlayerGroup ergänzt Unterarm-Armschienen');

  for (const dt of ['cave', 'raider', 'military', 'tower', 'market']) {
    assert.match(dunSrc, new RegExp(`dtype === '${dt}'`), `dungeon_props.js hat eigenes Interieur für '${dt}'`);
  }
  assert.match(dioramaSrc, /Reaktor-Wächter-Boss/, 'ghost_boss nutzt ein eigenes 3D-Bossmodell statt Wanderer');
});

test('v15.35 Prio-1 POIs & Biome: Rusty Springs (C), Medkit (P), D/H/A/R & Wüsten-/Sumpf-/Stadt-Terrain', () => {
  const { window } = loadBundle(APP_PATH);
  const { Game, ExploredCodec } = window;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  engine._ensureSharedAssets();
  engine.entityCache = {
    animatedWaterBase: [], towerLights: [], radOrbs: [], campFlames: [],
    ambientBugs: [], cityRings: [], cityRadars: [], dungeonPulses: [], dungeonFlames: []
  };

  const rusty = engine._createPoiProp('C', { dungeonLevel: 0 });
  assert.ok(rusty.children.length >= 10, 'Rusty Springs (C) baut Wellblech-Halle, Marktdach, Wasserturm & Laterne');

  const medkit = engine._createPoiProp('P', { dungeonLevel: 0 });
  assert.ok(medkit.children.length >= 6, 'Medkit-Station (P) baut Podest, Sanitätskasten, rotes Kreuz & Status-LED');

  assert.ok(engine._createPoiProp('D', { dungeonLevel: 0 }).children.length >= 8, 'Dungeon-Eingang (D) mit Träger & Stufen');
  assert.ok(engine._createPoiProp('H', { dungeonLevel: 0 }).children.length >= 10, 'Höhlenmaul (H) mit Stollenrahmen & Schienen');
  assert.ok(engine._createPoiProp('A', { dungeonLevel: 0 }).children.length >= 7, 'Militärbunker (A) mit Sandsäcken & Mast');
  assert.ok(engine._createPoiProp('R', { dungeonLevel: 0 }).children.length >= 9, 'Raider-Lager (R) mit Reifen & Stacheldraht');

  for (const biome of ['desert', 'swamp', 'city']) {
    const map = Array.from({ length: 50 }, () => Array.from({ length: 50 }, () => '.'));
    for (let i = 10; i <= 24; i++) {
      map[15][i] = 't';
      map[20][i] = '=';
    }
    map[18][18] = 'C';
    map[18][20] = 'P';
    Game.state = {
      view: 'map',
      sector: { x: 4, y: 4 },
      currentBiome: biome,
      currentMap: map,
      player: { x: 20, y: 20, rot: 0 },
      explored: { 's:4,4': ExploredCodec.encodeGrid(new Array(2500).fill('.')) },
      dungeonLevel: 0
    };
    engine.staticGroup = new THREE.Group();
    engine._buildStaticTerrain(Game);
    assert.ok(engine.staticGroup.children.length >= 4, `Terrain-Build für Biom '${biome}' erzeugt biomspezifische 3D-Objekte`);
  }
});
