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
  // Minimaler valider GLB v2 Container (1 Dreieck im BIN-Chunk)
  const positions = new Float32Array([
    0, 0, 0,
    1, 0, 0,
    0, 2, 0
  ]);
  const binLen = positions.byteLength; // 36 Bytes (schon durch 4 teilbar)
  const gltfJson = JSON.stringify({
    asset: { version: '2.0' },
    scenes: [{ nodes: [0] }],
    nodes: [{ mesh: 0 }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0 } }] }],
    buffers: [{ byteLength: binLen }],
    bufferViews: [{ buffer: 0, byteOffset: 0, byteLength: binLen }],
    accessors: [{
      bufferView: 0,
      componentType: 5126,
      count: 3,
      type: 'VEC3',
      min: [0, 0, 0],
      max: [1, 2, 0]
    }]
  });
  const enc = new TextEncoder();
  let jsonBytes = enc.encode(gltfJson);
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
  // Header: 'glTF', version 2, totalLength
  dv.setUint32(0, 0x46546c67, true);
  dv.setUint32(4, 2, true);
  dv.setUint32(8, totalLen, true);
  // JSON chunk
  dv.setUint32(12, jsonBytes.length, true);
  dv.setUint32(16, 0x4e4f534a, true);
  u8.set(jsonBytes, 20);
  // BIN chunk
  const binOff = 20 + jsonBytes.length;
  dv.setUint32(binOff, binLen, true);
  dv.setUint32(binOff + 4, 0x004e4942, true);
  u8.set(new Uint8Array(positions.buffer), binOff + 8);
  return buf;
}

test('v15.25 Phase 2D: GLB-Hybrid-Asset-Pipeline, V.A.T.S.-Treffer-Kamera-Kick & Biometrie-Scan-Ring', async () => {
  const { window } = loadBundle(APP_PATH);
  if (!window.TextDecoder) window.TextDecoder = globalThis.TextDecoder;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const { document, World3DAssets } = window;
  const engine = window.World3DEngine;

  assert.ok(World3DAssets && typeof World3DAssets.parseBuffer === 'function', 'World3DAssets ist im Lazy-Bundle registriert');
  World3DAssets.clear();

  // 1. Prozeduraler Fallback ohne GLB-Eintrag
  const fallbackGroup = new THREE.Group();
  const procMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1));
  fallbackGroup.add(procMesh);
  assert.equal(World3DAssets.attach('enemy:raider', fallbackGroup), null, 'Ohne GLB läuft prozeduraler Pfad verzögerungsfrei');
  assert.equal(procMesh.visible, true);

  // 2. Echtes binäres GLB parsen & im V.A.T.S.-Sync automatisch einhängen
  await World3DAssets.parseBuffer('enemy:raider', buildTinyValidGlbBuffer());
  assert.equal(World3DAssets.has('enemy:raider'), true);

  engine.vats.mounted = true;
  engine.vats.container = document.createElement('div');
  document.body.appendChild(engine.vats.container);
  engine.vats.scene = new THREE.Scene();
  engine.vats.camera = new THREE.PerspectiveCamera(40, 1, 0.2, 40);
  engine.vats.renderer = { render() {}, setSize() {}, dispose() {} };
  engine.vats.stageGroup = new THREE.Group();
  engine.vats.beamGroup = new THREE.Group();
  engine.vats.scanRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.012, 6, 16),
    new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.48 })
  );

  engine.syncVatsEnemy({ id: 'raider', name: 'Ödland-Raider' });
  const glbChild = engine.vats.enemyGroup.children.find(ch => ch?.userData?.isGlbAsset === true);
  assert.ok(glbChild, 'Registriertes .glb-Modell wird beim V.A.T.S.-Sync automatisch geladen & eingehängt');
  const hiddenProc = engine.vats.enemyGroup.children.filter(ch => !ch?.userData?.isGlbAsset && ch.visible === false);
  assert.ok(hiddenProc.length > 0, 'Prozedurale Fallback-Meshes werden beim aktiven GLB ausgeblendet');

  // 3. Treffer-Kamera-Kick & Biometrie-Scan-Ring in renderVatsFrame
  const baseDist = engine.vats.orbit.distance;
  engine.triggerVatsHit('laser', 'crit', 'torso');
  assert.equal(engine.vats.camKick, 0.42, 'Kritischer Treffer löst 0.42m Kamera-Kick aus');

  engine.renderVatsFrame();
  const kickedDist = engine.vats.camera.position.length();
  assert.ok(kickedDist < baseDist, 'Kamera zoomt beim Treffer-Kick spürbar näher heran');
  assert.ok(engine.vats.camKick < 0.42, 'Kamera-Kick federt nach Frame-Render wieder ab');
  assert.ok(engine.vats.scanRing.position.y >= -0.65 && engine.vats.scanRing.position.y <= 0.70, 'Biometrie-Scan-Ring gleitet im Körperbereich');

  World3DAssets.clear();
});
