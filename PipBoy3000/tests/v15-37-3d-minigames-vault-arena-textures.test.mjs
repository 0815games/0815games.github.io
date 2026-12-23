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

test('v15.37 3D-Politur: Würfelaugen, Vault-101-Emblem, Warnschraffur, Walzen-Skala & Telegrafenmasten', () => {
  const paletteSrc = read('src/game/world3d/palette.js');
  const miniSrc = read('src/game/world3d/minigame_scenes.js');
  const diorSrc = read('src/game/world3d/scenes_diorama.js');
  const engineSrc = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');

  for (const fn of ['createDicePipTexture', 'createVaultNumberTexture', 'createHazardStripeTexture', 'createDialScaleTexture']) {
    assert.match(paletteSrc, new RegExp(fn), `palette.js exportiert '${fn}'`);
  }
  assert.match(miniSrc, /createDicePipTexture/, '3D-Würfel erhalten 6-seitige Würfelaugen-Texturen');
  assert.match(miniSrc, /createHazardStripeTexture/, '3D-Bombenentschärfung erhält Warnschraffur & Timer-Display');
  assert.match(miniSrc, /createDialScaleTexture/, '3D-Safecracker erhält Skalen-Walzen & Verriegelungsbolzen');
  assert.match(diorSrc, /createVaultNumberTexture\('101'\)/, 'Vault-101-Zahnradtor zeigt 101-Emblem & Warnschwelle');
  assert.match(engineSrc, /utilityPoles/, 'Überlandstraßen tragen instanziierte Telegrafen-/Strommasten');
});

test('v15.37 V.A.T.S.-Biom-Kulissen: Sumpf-Pilze, Wüsten-Schädel & City-Bewehrung spawnen sauber', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;

  for (const biome of ['swamp', 'desert', 'city']) {
    const grp = new THREE.Group();
    engine._populateVatsBiomeProps(grp, biome, { rock: 0x57534e, tree: 0x15803d }, false);
    assert.ok(grp.children.some((c) => c.userData.arenaProp === biome), `V.A.T.S.-Arena baut biom-eigene Kulisse für '${biome}'`);
  }
});
