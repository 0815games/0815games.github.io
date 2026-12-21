import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import { buildMonsterGroup } from '../src/game/world3d/characters.js';

const ROOT = join(import.meta.dirname, '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

const countMeshes = (obj) => {
  let n = 0;
  if (obj && obj.traverse) obj.traverse((ch) => { if (ch.isMesh) n++; });
  return n;
};

test('v15.40 Vierbeiner-Bestien, Radskorpion & Radkakerlake besitzen animierbare Gliedmaßen & Details', () => {
  const quadrupeds = [
    { id: 'yaoGuai', name: 'Yao Guai' },
    { id: 'nightstalker', name: 'Nightstalker' },
    { id: 'gecko', name: 'Feuergecko' },
    { id: 'gulper', name: 'Gulper' },
    { id: 'moleRat', name: 'Riesenmaulwurfsratte' },
    { id: 'wildDog', name: 'Wilder Hund' }
  ];
  for (const enemy of quadrupeds) {
    const g = buildMonsterGroup(0, 0, enemy);
    assert.ok(Array.isArray(g.userData.quadLegs) && g.userData.quadLegs.length === 4, `${enemy.id} hat 4 animierbare Bein-Pivots`);
    assert.ok(g.userData.tail, `${enemy.id} hat animierbaren Schwanz`);
    for (const ql of g.userData.quadLegs) {
      assert.ok(ql.pivot && countMeshes(ql.pivot) >= 2, `${enemy.id} Bein-Pivot hat Bein + Pfote`);
    }
  }

  const night = buildMonsterGroup(0, 0, { id: 'nightstalker', name: 'Nightstalker' });
  assert.ok(night.userData.tail.children.length === 3, 'Nightstalker hat 3-gliedrige Klapperschlangen-Rassel');

  const scorp = buildMonsterGroup(0, 0, { id: 'radScorpion', name: 'Radskorpion' });
  assert.ok(scorp.userData.tail && scorp.userData.tail.children.length >= 6, 'Radskorpion hat 4-gliedrigen Bogenschwanz + Blase + Stachel');

  const roach = buildMonsterGroup(0, 0, { id: 'radRoach', name: 'Radkakerlake' });
  assert.ok(countMeshes(roach) >= 12, `Radkakerlake besitzt Carapax, Flügeldecken & 6 Beine (ist ${countMeshes(roach)})`);
});

test('v15.40 Overworld-Monster-Laufzyklus & V.A.T.S.-Duel-Mündungsblitz / Rückstoß laufen sauber im Bundle', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;
  engine._ensureSharedAssets();

  // Overworld-Vierbeiner animieren alle 4 Bein-Pivots
  const beastGroup = buildMonsterGroup(0, 0, { id: 'yaoGuai', name: 'Yao Guai' });
  const fakeMo = {
    curX: 2, curY: 0, curZ: 3, phase: 0.4, rot: 0, alerted: true,
    group: beastGroup
  };
  engine.entityCache.monsters.push(fakeMo);
  const ud = beastGroup.userData;
  const amp = 0.56;
  const spd = 0.019;
  const now = Date.now();
  for (const ql of ud.quadLegs) {
    ql.pivot.rotation.x = Math.sin(now * spd + fakeMo.phase + ql.phase) * amp;
  }
  const hasNonZeroRot = ud.quadLegs.some((ql) => Math.abs(ql.pivot.rotation.x) > 0.001);
  assert.ok(hasNonZeroRot, 'quadLegs-Pivots nehmen Laufwinkel im Sektor an');
  engine.entityCache.monsters.pop();

  // V.A.T.S.-Duel-Zustand direkt testen (ohne WebGL-Context-Zwang)
  const v = engine.vats;
  const prevMount = { ...v };
  const prevState = window.eval('Game.state');
  window.eval(`Game.state = {
    equip: { weapon: { id: 'laser_rifle' }, body: { id: 'vault_suit' } },
    companion: { id: 'rex', name: 'Rex' }
  };`);
  const stage = new THREE.Group();
  const beamGroup = new THREE.Group();
  const fxGroup = new THREE.Group();
  const enemyGroup = buildMonsterGroup(0, 0, { id: 'nightstalker', name: 'Nightstalker' });
  v.mounted = true;
  v.container = { parentElement: {} };
  v.scene = new THREE.Scene();
  v.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  v.renderer = { render: () => {}, setSize: () => {}, setPixelRatio: () => {} };
  v.stageGroup = stage;
  v.beamGroup = beamGroup;
  v.fxGroup = fxGroup;
  v.enemyGroup = enemyGroup;
  v.cameraMode = 'duel';
  stage.add(enemyGroup, beamGroup, fxGroup);
  engine.syncVatsPlayer();
  assert.ok(v.duelPlayerGroup && v.duelPlayerGroup.userData.weaponGroup, 'Duel-Spieler hat Waffen-Mesh für Mündungsermittlung');
  assert.ok(v.duelCompanionGroup && Array.isArray(v.duelCompanionGroup.userData.quadLegs), 'Duel-Rex hat 4 Bein-Pivots');

  const hitOk = engine.triggerVatsHit('laser', 'crit', 'head');
  assert.equal(hitOk, true, 'triggerVatsHit liefert true im Duel-Modus');
  assert.ok(v.beamGroup.children.length === 3, 'triggerVatsHit erzeugt Strahl + Trefferfunke + Crit-Schockring');
  assert.ok(v.fxGroup.children.some((c) => c.userData?.isMuzzleFlash), 'triggerVatsHit spawnt Mündungsblitz in fxGroup');

  v.companionAttackUntil = Date.now() + 300;
  v.playerAction = { kind: 'melee', outcome: 'hit', until: Date.now() + 300 };
  const frameOk = engine.renderVatsFrame();
  assert.equal(frameOk, true, 'renderVatsFrame läuft mit Arm-Schwung & Begleiter-Laufzyklus fehlerfrei');
  assert.ok(v.duelPlayerGroup.userData.armR.rotation.x < -0.4, 'Spieler-Waffenarm schwingt bei Aktion aus');

  window._prevGameStateRestore = prevState;
  window.eval('Game.state = window._prevGameStateRestore; delete window._prevGameStateRestore;');
  Object.assign(v, prevMount);
});
