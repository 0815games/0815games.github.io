import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');

test('v15.29 3D-Sektor-Kreaturen: alle 19 Archetypen, Gelenk-Animationen & Boss-/Legendär-Halos', async () => {
  const { buildMonsterGroup } = await import('../src/game/world3d/characters.js');

  const countMeshes = (obj) => {
    let n = 0;
    obj.traverse((ch) => { if (ch.isMesh) n++; });
    return n;
  };

  // Alle zuvor zusammengefallenen oder flachen Typen besitzen jetzt echte Silhouetten & Gelenk-Referenzen
  const roach = buildMonsterGroup(0, 0, { id: 'radRoach', name: 'Riesenkakerlake' });
  const dog = buildMonsterGroup(0, 0, { id: 'wildDog', name: 'Wildhund' });
  const mole = buildMonsterGroup(0, 0, { id: 'moleRat', name: 'Maulwurfsratte' });
  const stalker = buildMonsterGroup(0, 0, { id: 'nightstalker', name: 'Nachtpirscher' });
  const yao = buildMonsterGroup(0, 0, { id: 'yaoGuai', name: 'Yao Guai' });
  const gulper = buildMonsterGroup(0, 0, { id: 'gulper', name: 'Schlinger' });
  const centaur = buildMonsterGroup(0, 0, { id: 'centaur', name: 'Zentaur' });
  const gecko = buildMonsterGroup(0, 0, { id: 'gecko', name: 'Feuergecko' });
  const cazador = buildMonsterGroup(0, 0, { id: 'cazador', name: 'Cazador' });
  const deathclaw = buildMonsterGroup(0, 0, { id: 'deathclaw', name: 'Todeskralle' });

  for (const [label, g] of [
    ['radRoach', roach], ['wildDog', dog], ['moleRat', mole],
    ['nightstalker', stalker], ['yaoGuai', yao], ['gulper', gulper],
    ['centaur', centaur], ['gecko', gecko], ['cazador', cazador], ['deathclaw', deathclaw]
  ]) {
    assert.ok(countMeshes(g) >= 5, `${label} besitzt detaillierte 3D-Anatomie`);
  }

  assert.ok(cazador.userData.wingL && cazador.userData.wingR, 'Cazador/Bloatfly liefern wingL/wingR für die Flügel-Animation');
  assert.ok(deathclaw.userData.legL && deathclaw.userData.legR && deathclaw.userData.armL && deathclaw.userData.armR && deathclaw.userData.tail, 'Todeskralle liefert Bein-, Arm- und Schwanz-Referenzen');
  assert.ok(dog.userData.legL && dog.userData.legR && dog.userData.tail, 'Bestien liefern Bein- und Schwanz-Referenzen');
  assert.ok(centaur.userData.armL && centaur.userData.armR, 'Zentaur liefert Tentakel-Referenzen');

  const normalYao = countMeshes(yao);
  const bossYao = buildMonsterGroup(0, 0, { id: 'yaoGuai', name: 'Alpha-Yao Guai', isBoss: true });
  const legGecko = buildMonsterGroup(0, 0, { id: 'gecko', name: 'Legendärer Gecko', isLegendary: true });
  assert.equal(countMeshes(bossYao), normalYao + 1, 'Boss-Kreatur erhält zusätzlichen Halo-Ring');
  assert.ok(bossYao.scale.x > 1.18, 'Boss-Kreatur ist sichtbar größer skaliert');
  assert.ok(legGecko.scale.x > 1.05, 'Legendäre Kreatur ist größer skaliert');
});

test('v15.29 3D-Sektor-Karten-Politur, Kreaturenausrichtung & Bein-/Arm-Animation in world3d_engine.js', () => {
  const engine = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');

  // Vollständige POI-Hover-Farben inkl. Z, G, H, X, !, v, E, D (orange) und M (rot)
  for (const ch of ['Z', 'G', 'H', 'X', '!', 'v', 'E']) {
    assert.ok(engine.includes(`'${ch}'`), `POI-Hover-Highlighting deckt ${ch} ab`);
  }
  assert.match(engine, /ch === 'D' \? 0xf97316/, 'Dungeon-Portal D leuchtet orange beim Hovern');
  assert.match(engine, /roadPos\.push\(\{\s*x:\s*wx,\s*z:\s*wz,\s*tx:\s*x,\s*ty:\s*y(?:,\s*hInfo)?\s*\}\)/, 'Straßenkacheln übergeben tx/ty für Straßenlaternen');
  assert.match(engine, /clasp\.position\.y\s*=\s*0\.28/, 'Beutekisten X/B tragen goldene Truhenbeschläge');

  // Kreaturen-Ausrichtung & Laufanimation in sync()
  assert.match(engine, /mo\.group\.rotation\.y\s*=\s*targetYaw/, 'Kreaturen drehen in Laufrichtung (-mo.rot) bzw. zum Spieler');
  assert.match(engine, /ud\.legL\s*&&\s*ud\.legR/, 'Laufende oder alarmierte Kreaturen schwingen die Beine');
  assert.match(engine, /ud\.tail\.rotation\.y/, 'Bestien wedeln/schwingen mit dem Schwanz');
});

test('v15.29 3D-Boss-Telegraph-Aura & Begleiter-Nachsetzen im 3D-Duell', () => {
  const engine = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');
  const bridge = read('src/game/world3d_bridge.js');
  const combat = read('src/game/game_combat.js');

  assert.match(engine, /telegraphRing/, 'V.A.T.S.-/Duell-Bühne erzeugt Boss-Telegraph-Ring');
  assert.match(engine, /liveEnemy\?\._bossTelegraph/, 'renderVatsFrame liest _bossTelegraph (overcharge/frenzy/smash) aus');
  assert.match(engine, /triggerCompanionAttack\(isCrit = false\)/, 'World3DEngine implementiert triggerCompanionAttack');
  assert.match(engine, /v\.companionAttackUntil/, 'renderVatsFrame animiert Begleiter-Ausfallschritt im 3D-Duell');
  assert.match(bridge, /triggerCompanionAttack:\s*function\(isCrit\)/, 'World3D-Bridge exponiert triggerCompanionAttack');
  assert.match(combat, /World3D\.triggerCompanionAttack/, 'game_combat.js löst 3D-Begleiter-Nachsetzen nach performFollowUp aus');
});

test('v15.29 Taktile 3D-Minispiele: Bombenentschärfung (defusal) & Schlösserknacken (lockpicking) per Klick', () => {
  const mgScenes = read('src/game/world3d/minigame_scenes.js');
  const engine = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');

  assert.match(mgScenes, /mgAction\s*=\s*\{\s*type:\s*'defusal'/, '3D-Bombe und Kabel tragen mgAction für defusal');
  assert.match(mgScenes, /mgAction\s*=\s*\{\s*type:\s*'lockpicking',\s*action:\s*'test'/, '3D-Schlosszylinder/Treiber tragen mgAction für testLock');
  assert.match(mgScenes, /mgAction\s*=\s*\{\s*type:\s*'lockpicking',\s*action:\s*'rotate'/, '3D-Dietrich-Pads tragen mgAction für rotatePin');
  assert.match(engine, /MiniGames\.defusal\.cutWire/, 'Klick auf 3D-Bombe löst cutWire() aus');
  assert.match(engine, /MiniGames\.lockpicking\.rotatePin/, 'Klick auf 3D-Dietrich-Pads dreht den Dietrich');
  assert.match(engine, /MiniGames\.lockpicking\.testLock/, 'Klick auf 3D-Schlosszylinder prüft das Schloss');
});
