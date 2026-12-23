import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');

test('v15.56 · world3d_engine.js ist sauber in vier Bühnen-Module entflochten', () => {
  const coreSize = statSync(join(ROOT, 'src/game/world3d_engine.js')).size;
  assert.ok(coreSize < 30 * 1024, `world3d_engine.js muss schlanke Fassade sein (ist ${(coreSize / 1024).toFixed(1)} KB)`);

  for (const [file, fn] of [
    ['src/game/world3d/overworld_stage.js', 'attachOverworldStage'],
    ['src/game/world3d/worldmap_holo.js', 'attachWorldMapHolo'],
    ['src/game/world3d/vats_stage.js', 'attachVatsStage'],
    ['src/game/world3d/diorama_stage.js', 'attachDioramaStage']
  ]) {
    const src = read(file);
    assert.match(src, new RegExp(`export function ${fn}\\(`), `${file} exportiert ${fn}`);
  }

  const entry3d = read('entry-world3d.js');
  for (const mod of ['overworld_stage.js', 'worldmap_holo.js', 'vats_stage.js', 'diorama_stage.js']) {
    assert.ok(entry3d.includes(mod), `entry-world3d.js importiert ${mod}`);
  }

  const { window } = loadBundle(join(ROOT, 'app.js'));
  window.eval(read('world3d.js'));
  const eng = window.World3DEngine;
  assert.ok(eng, 'World3DEngine initialisiert');
  for (const m of [
    'mount', 'unmount', 'sync', 'resetSectorNorth', 'setCameraPreset',
    'mountWorldMap', 'unmountWorldMap', 'syncWorldMap', 'renderWorldMapFrame',
    'mountVats', 'unmountVats', 'syncVatsEnemy', 'triggerVatsHit', 'renderVatsFrame',
    'mountScene', 'unmountScene', 'syncScene', 'renderSceneFrame',
    'mountVault', 'unmountVault', 'mountPreview', 'unmountPreview'
  ]) {
    assert.equal(typeof eng[m], 'function', `World3DEngine.${m} bleibt nach Stage-Split als Methode erhalten`);
  }
  window.close();
});

test('v15.56 · Test-Suite, Patch-Checker & Package-Scripts verzichten auf --test-force-exit', () => {
  const suiteSrc = read('tools/test-suite.mjs');
  const patchSrc = read('tools/patch.mjs');
  const pkgSrc = read('package.json');

  assert.doesNotMatch(suiteSrc, /--test-force-exit/, 'tools/test-suite.mjs darf kein --test-force-exit mehr verwenden');
  assert.doesNotMatch(patchSrc, /--test-force-exit/, 'tools/patch.mjs darf kein --test-force-exit mehr verwenden');
  assert.doesNotMatch(pkgSrc, /--test-force-exit/, 'package.json darf kein --test-force-exit mehr verwenden');

  const uiCoreSrc = read('src/ui/ui_core.js');
  assert.match(uiCoreSrc, /this\._uiUpdateTimer\s*=\s*setInterval/, 'ui_core.js speichert den 1s-Update-Ticker in _uiUpdateTimer');
  assert.match(uiCoreSrc, /stoppeHintergrundTimer:\s*function/, 'ui_core.js bietet stoppeHintergrundTimer() für sauberes Cleanup');
});
