import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import {
  PerfQualityMonitor,
  collectSharedAssetSet,
  disposeObjectTree,
  tagPoiLodDetails,
  applySectorLodAndCulling
} from '../src/game/world3d/perf_manager.js';
import { buildVatsEnemyModel } from '../src/game/world3d/vats_models.js';
import { populatePreviewContent } from '../src/game/world3d/stage_runners.js';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.48 PerfQualityMonitor skaliert FPS-Last sauber herunter und erholt sich bis preferredTier', () => {
  const mon = new PerfQualityMonitor('high', true);
  let t = 1000;
  let scaledDown = false;
  for (let i = 0; i < 60; i++) {
    t += 120; // ~8.3 FPS
    const res = mon.recordFrame(t);
    if (res.changed && res.nextTier === 'medium') scaledDown = true;
  }
  assert.equal(scaledDown, true, 'Anhaltende Niedrig-FPS stufen high -> medium herunter');
  assert.equal(mon.activeTier, 'medium');

  // Pause-Ausreißer (> 450ms) darf FPS nicht verzerren und keinen weiteren Drop auslösen
  const pauseRes = mon.recordFrame(t + 12000);
  assert.equal(pauseRes.reason, 'pause_skip');
  assert.equal(mon.activeTier, 'medium');

  // Erholung auf >= 52 FPS über > 10s Cooldown & 120 stabile Frames
  let recovered = false;
  for (let i = 0; i < 700; i++) {
    t += 16; // ~62.5 FPS
    const res = mon.recordFrame(t);
    if (res.changed && res.nextTier === 'high') recovered = true;
  }
  assert.equal(recovered, true, 'Stabile 60 FPS stellen preferredTier high wieder her');

  // Deaktiviertes Auto-Scaling stellt preferredTier wieder her und ignoriert Drops
  mon.setAutoEnabled(false);
  for (let i = 0; i < 60; i++) {
    t += 120;
    const res = mon.recordFrame(t);
    assert.equal(res.changed, false);
  }
  assert.equal(mon.activeTier, 'high');
});

test('v15.48 GPU-Ressourcen-Disposer räumt lokale Meshes auf und schützt geteilte Assets', () => {
  const sharedGeo = new THREE.BoxGeometry(1, 1, 1);
  const sharedTex = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1);
  const sharedMat = new THREE.MeshStandardMaterial({ map: sharedTex });

  let sharedDisposed = 0;
  sharedGeo.dispose = () => { sharedDisposed++; };
  sharedMat.dispose = () => { sharedDisposed++; };
  sharedTex.dispose = () => { sharedDisposed++; };

  const localGeo = new THREE.SphereGeometry(0.5, 6, 4);
  const localTex = new THREE.DataTexture(new Uint8Array([0, 255, 0, 255]), 1, 1);
  const localMat = new THREE.MeshStandardMaterial({ map: localTex });

  let localDisposed = 0;
  localGeo.dispose = () => { localDisposed++; };
  localMat.dispose = () => { localDisposed++; };
  localTex.dispose = () => { localDisposed++; };

  const sharedSet = collectSharedAssetSet({ box1: sharedGeo }, { wall: sharedMat }, { bump: sharedTex });
  const group = new THREE.Group();
  group.add(new THREE.Mesh(sharedGeo, sharedMat));
  group.add(new THREE.Mesh(localGeo, localMat));

  const count = disposeObjectTree(group, sharedSet, true);
  assert.equal(sharedDisposed, 0, 'Geteilte Geometrien, Materialien und Texturen werden geschützt');
  assert.equal(localDisposed, 3, 'Lokale Geometrie, Material und Textur werden vollständig entsorgt');
  assert.equal(count, 3);
  assert.equal(group.children.length, 0);
});

test('v15.48 Sektor-LOD & Distanz-Culling blendet ferne POIs & Detail-Meshes gestaffelt aus', () => {
  const staticGroup = new THREE.Group();
  const makePoi = (x, z) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    for (let i = 0; i < 4; i++) {
      g.add(new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.4, 0.4), new THREE.MeshBasicMaterial()));
    }
    return tagPoiLodDetails(g);
  };

  const nearPoi = makePoi(2, 2);      // dist ~ 2.8 <= 15 (voll sichtbar)
  const midPoi = makePoi(18, 0);      // dist = 18 in (15..26] (Hülle sichtbar, Detail aus)
  const farPoi = makePoi(32, 0);      // dist = 32 > 26 (gecullt)
  staticGroup.add(nearPoi, midPoi, farPoi);

  const stats = applySectorLodAndCulling(staticGroup, 0, 0, 'medium');
  assert.equal(stats.totalPois, 3);
  assert.equal(stats.culled, 1);
  assert.equal(nearPoi.visible, true);
  assert.equal(nearPoi.children[3].visible, true);
  assert.equal(midPoi.visible, true);
  assert.equal(midPoi.children[0].visible, true, 'Haupt-Silhouette bleibt im Mittelband sichtbar');
  assert.equal(midPoi.children[3].visible, false, 'Sekundär-Detail wird im Mittelband ausgeblendet');
  assert.equal(farPoi.visible, false, 'Ferner POI jenseits cullRadius wird komplett gecullt');
});

test('v15.48 Ausgelagerte V.A.T.S.- & Preview-Module + Bridge/Settings-Integration', () => {
  const built = buildVatsEnemyModel({ id: 'sentryBot', name: 'Wachbot', isBoss: true });
  assert.ok(built.partMap.has('core') && built.partMap.has('arms'), 'Ausgelagertes vats_models.js baut vollständige Trefferzonen');

  const previewRoot = new THREE.Group();
  const prev = populatePreviewContent(previewRoot, { __monsterPreview: true, enemyId: 'raider', name: 'Raider' }, null, buildVatsEnemyModel);
  assert.equal(prev.kind, 'monster');

  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;

  assert.equal(window.PipSettings.get('autoQuality3d'), true, 'autoQuality3d ist standardmäßig aktiv');
  assert.equal(typeof window.World3D.getPerfStats, 'function');
  assert.equal(typeof window.World3D.setAutoQuality, 'function');

  const stats0 = window.World3D.getPerfStats();
  assert.equal(stats0.autoEnabled, true);
  window.World3D.setAutoQuality(false);
  assert.equal(window.World3D.getPerfStats().autoEnabled, false);
  window.World3D.setAutoQuality(true);

  // V.A.T.S.-Enemy-Wechsel entsorgt altes Gegnermodell sauber
  engine.vats.mounted = true;
  engine.vats.container = { parentElement: {} };
  engine.vats.renderer = {};
  engine.vats.stageGroup = new THREE.Group();
  engine.vats.fxGroup = new THREE.Group();
  engine.vats.beamGroup = new THREE.Group();

  engine.syncVatsEnemy({ id: 'raider', name: 'Raider' });
  const beforeDisp = engine.getPerfStats().disposedObjects;
  engine.syncVatsEnemy({ id: 'superMutant', name: 'Supermutant' });
  const afterDisp = engine.getPerfStats().disposedObjects;
  assert.ok(afterDisp > beforeDisp, 'syncVatsEnemy entsorgt ersetzte 3D-Gegner-Meshes sauber');
  engine.vats.mounted = false;
});
