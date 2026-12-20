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

function buildTinyValidGlbBuffer() {
  const positions = new Float32Array([0, 0, 0, 1, 0, 0, 0, 1.5, 0]);
  const binLen = positions.byteLength;
  const gltfJson = JSON.stringify({
    asset: { version: '2.0' },
    scenes: [{ nodes: [0] }],
    nodes: [{ mesh: 0 }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0 } }] }],
    buffers: [{ byteLength: binLen }],
    bufferViews: [{ buffer: 0, byteOffset: 0, byteLength: binLen }],
    accessors: [{ bufferView: 0, componentType: 5126, count: 3, type: 'VEC3', min: [0, 0, 0], max: [1, 1.5, 0] }]
  });
  let jsonBytes = new TextEncoder().encode(gltfJson);
  const jsonPad = (4 - (jsonBytes.length % 4)) % 4;
  if (jsonPad > 0) {
    const padded = new Uint8Array(jsonBytes.length + jsonPad);
    padded.set(jsonBytes);
    padded.fill(0x20, jsonBytes.length);
    jsonBytes = padded;
  }
  const totalLen = 12 + 8 + jsonBytes.length + 8 + binLen;
  const buf = new ArrayBuffer(totalLen);
  const dv = new DataView(buf);
  const u8 = new Uint8Array(buf);
  dv.setUint32(0, 0x46546c67, true);
  dv.setUint32(4, 2, true);
  dv.setUint32(8, totalLen, true);
  dv.setUint32(12, jsonBytes.length, true);
  dv.setUint32(16, 0x4e4f534a, true);
  u8.set(jsonBytes, 20);
  const binOff = 20 + jsonBytes.length;
  dv.setUint32(binOff, binLen, true);
  dv.setUint32(binOff + 4, 0x004e4942, true);
  u8.set(new Uint8Array(positions.buffer), binOff + 8);
  return buf;
}

test('v15.25 Phase 2E: Avatar-Helme/Waffen, GLB-Coverage (Avatar & Karawane) & wandernder Sonnen-Schattenwinkel', async () => {
  const { window } = loadBundle(APP_PATH);
  if (!window.TextDecoder) window.TextDecoder = globalThis.TextDecoder;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const { Game, World3DAssets } = window;
  const engine = window.World3DEngine;

  World3DAssets.clear();

  Game.state = {
    view: 'map',
    sector: { x: 4, y: 4 },
    currentMap: Array.from({ length: 50 }, () => Array(50).fill('.')),
    player: { x: 10, y: 10, rot: 0 },
    equip: {
      body: { id: 'combat_armor', name: 'Kampfrüstung' },
      head: { id: 'gasmask', name: 'Gasmaske' },
      weapon: { id: 'minigun', name: 'Minigun', ammoType: '5mm' }
    },
    stats: { STR: 6, PER: 5, END: 6, CHA: 5, INT: 5, AGI: 5, LCK: 5 },
    inventory: [],
    caps: 100,
    explored: {}
  };
  engine.dynamicGroup = new THREE.Group();
  engine._syncDynamicEntities(Game);

  assert.ok(engine.playerGroup.userData.headGear, 'Kopfbedeckung/Gasmaske erscheint direkt am 3D-Avatar');
  assert.equal(engine.playerGroup.userData.headGear.children.length, 2, 'Gasmaske baut 2 Filter-Kapseln');
  assert.equal(engine.playerGroup.userData.weaponGroup.children.length, 4, 'Minigun baut Gehäuse + 3 rotierbare Läufe');

  const sigBeforeHeadChange = engine.lastDynamicSig;
  Game.state.equip.head = { id: 'combat_helmet', name: 'Kampfhelm' };
  Game.state.equip.weapon = { id: 'flamer', name: 'Flammenwerfer', ammoType: 'fuel' };
  engine._syncDynamicEntities(Game);
  assert.notEqual(engine.lastDynamicSig, sigBeforeHeadChange, 'Helmwechsel invalidiert Spieler-3D-Signatur sofort');
  assert.equal(engine.playerGroup.userData.weaponGroup.children.length, 3, 'Flammenwerfer baut Drucktank, Düse & Pilotflamme');

  // Tageszeit-Sonnenwinkel
  engine.sunLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
  engine.ambientLight = new THREE.HemisphereLight(0xdcfce7, 0x052e16, 1.0);
  engine._updateAtmosphere(Game, 0.28, { kind: 'clear' });
  const morningX = engine.sunLight.position.x;
  engine._updateAtmosphere(Game, 0.72, { kind: 'clear' });
  const afternoonX = engine.sunLight.position.x;
  assert.ok(morningX < -10 && afternoonX > 10, 'Sonne wandert über den Himmel für dynamische Tagesschatten');

  // GLB-Anbindung für Avatar & Karawane
  await World3DAssets.parseBuffer('player:combat_armor', buildTinyValidGlbBuffer());
  await World3DAssets.parseBuffer('poi:caravan', buildTinyValidGlbBuffer());
  engine.lastDynamicSig = '';
  engine._syncDynamicEntities(Game);
  assert.ok(engine.playerGroup.children.find(ch => ch?.userData?.isGlbAsset === true), 'Avatar lädt optionales .glb-Modell');

  const caravan = engine._createPoiProp('N');
  assert.ok(caravan.children.find(ch => ch?.userData?.isGlbAsset === true), 'Karawanen-Planwagen lädt optionales .glb-Modell');

  World3DAssets.clear();
});
