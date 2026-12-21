import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import {
  buildCookingPotPreviewContent,
  buildCaravanPreviewContent,
  buildWorldPoiPreviewContent
} from '../src/game/world3d/preview_models.js';
import { buildPlayerGroup } from '../src/game/world3d/characters.js';
import { buildTownWalkableProps } from '../src/game/world3d/scenes_diorama.js';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

const countMeshes = (obj) => {
  let n = 0;
  if (obj && obj.traverse) obj.traverse((ch) => { if (ch.isMesh) n++; });
  return n;
};

test('v15.39 3D-POI-, Karawanen- & Koch-Vorschauen besitzen mehrteilige Dioramen', () => {
  for (const method of ['grill', 'kettle', 'chemistry']) {
    const root = new THREE.Group();
    const res = buildCookingPotPreviewContent(root, method);
    assert.ok(res.flame && res.flame.children.length >= 1, `Koch-Vorschau '${method}' hat 2-Schicht-Flamme`);
    assert.ok(countMeshes(root) >= 16, `Koch-Vorschau '${method}' hat >= 16 Meshes (ist ${countMeshes(root)})`);
  }

  const carRoot = new THREE.Group();
  const carRes = buildCaravanPreviewContent(carRoot);
  assert.equal(carRes.kind, 'caravan');
  assert.ok(countMeshes(carRoot) >= 24, `Karawanen-Vorschau hat Planwagen, Brahmin & Händler (>= 24 Meshes, ist ${countMeshes(carRoot)})`);

  const poiExpect = [
    ['terminal', 8],
    ['water', 10],
    ['camp', 12],
    ['wanderer', 14],
    ['chest', 8]
  ];
  for (const [kind, minM] of poiExpect) {
    const root = new THREE.Group();
    const res = buildWorldPoiPreviewContent(root, kind);
    assert.equal(res.kind, `poi_${kind}`);
    assert.ok(countMeshes(root) >= minM, `POI-Vorschau '${kind}' hat >= ${minM} Meshes (ist ${countMeshes(root)})`);
    if (kind === 'camp') assert.ok(res.flame, 'Camp-POI-Vorschau exponiert animierbare Flamme');
  }
});

test('v15.39 Overworld-Avatar-Waffen & Spezial-Rucksäcke rendern eigene 3D-Silhouetten', () => {
  const weapons = [
    { id: 'shotgun', ammoType: 'ammo_shell' },
    { id: 'sniper_rifle', ammoType: 'ammo_308' },
    { id: 'shishkebab' },
    { id: 'ripper' },
    { id: 'fatman', ammoType: 'ammo_nuke' },
    { id: 'compound_bow', ammoType: 'ammo_arrow' }
  ];
  const counts = {};
  for (const w of weapons) {
    const pg = buildPlayerGroup({ equip: { weapon: w, body: { id: 'vault_suit' } } });
    assert.ok(pg.userData.weaponGroup && countMeshes(pg.userData.weaponGroup) >= 2, `Waffe '${w.id}' hat eigenes 3D-Modell`);
    counts[w.id] = countMeshes(pg.userData.weaponGroup);
  }
  assert.ok(counts.shotgun >= 6, 'Schrotflinte hat Doppellauf + Schaft');
  assert.ok(counts.sniper_rifle >= 6, 'Scharfschützengewehr hat Zielfernrohr + langen Lauf');

  for (const backId of ['jetpack', 'medic_pack', 'stealth_pack']) {
    const pg = buildPlayerGroup({ equip: { back: { id: backId }, body: { id: 'leather_armor' } } });
    assert.ok(countMeshes(pg) >= 18, `Rucksack '${backId}' rendert sichtbare Zusatz-Meshes`);
  }
});

test('v15.39 Sektor-Props (v / E) & Ghost-City-Wahrzeichen sind mehrteilig im Bundle aktiv', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  engine._ensureSharedAssets();

  const hatch = engine._createPoiProp('v', null);
  const exitPortal = engine._createPoiProp('E', null);
  assert.ok(countMeshes(hatch) >= 8, `Bunkerluke ('v') hat mehrteilige Leiter & Schacht (>= 8 Meshes, ist ${countMeshes(hatch)})`);
  assert.ok(countMeshes(exitPortal) >= 7, `Vault-Ausgang ('E') hat Torbogen, Portal & Boje (>= 7 Meshes, ist ${countMeshes(exitPortal)})`);

  const ghostGroup = new THREE.Group();
  const fakeState = {
    inCityHub: 'ghost_city',
    townStations: {
      spring: { kind: 'spring', x: 5, y: 5, bx: 5, by: 5, color: '#22d3ee' },
      reactor: { kind: 'ghost_reactor', x: 10, y: 6, bx: 10, by: 6, color: '#39ff14' },
      term: { kind: 'ghost_terminal', x: 14, y: 8, bx: 14, by: 8, color: '#a855f7' }
    },
    townProps: [],
    currentMap: Array.from({ length: 20 }, () => '.'.repeat(20))
  };
  buildTownWalkableProps(ghostGroup, null, fakeState, 20, 20, () => true);
  assert.ok(countMeshes(ghostGroup) >= 22, `Ghost-City walkable Props sind detailreich (ist ${countMeshes(ghostGroup)})`);
});
