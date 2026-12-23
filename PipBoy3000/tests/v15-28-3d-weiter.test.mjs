import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const read = (rel) => readFileSync(join(ROOT, rel), 'utf8');

test('v15.28 3D-Minispiele: Direktklick-Raycasting & echte 3D-Schaltkreis-Leitungen', () => {
  const mgScenes = read('src/game/world3d/minigame_scenes.js');
  const engine = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');

  assert.match(mgScenes, /mgAction\s*=\s*\{\s*type:\s*'memory'/, '3D-Memory-Tasten tragen mgAction');
  assert.match(mgScenes, /mgAction\s*=\s*\{\s*type:\s*'wiring'/, '3D-Schaltkreis-Felder tragen mgAction');
  assert.match(mgScenes, /mgAction\s*=\s*\{\s*type:\s*'safecracker'/, '3D-Tresor-Walzen tragen mgAction');
  assert.match(mgScenes, /mgAction\s*=\s*\{\s*type:\s*'dice'/, '3D-Würfel tragen mgAction');
  assert.match(mgScenes, /armSpecs/, '3D-Schaltkreis zeichnet drehbare Rohrsegmente pro Kachel');
  assert.match(engine, /_findMinigameInteractiveAt/, 'world3d_engine.js raycastet interaktive 3D-Minispiel-Meshes');
  assert.match(engine, /MiniGames\.wiring\.rotate/, 'Direktklick auf 3D-Schaltkreis dreht die Leitung');
});

test('v15.28 3D-V.A.T.S. & Duell: Partikelpool, Heil-/Gegenangriff-Effekte & K.O.-Animation', () => {
  const engine = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');

  assert.match(engine, /_spawnVatsBurst/, '3D-Kampfbühne besitzt eigenen Partikel-Burst-Spawner');
  assert.match(engine, /v\.particles/, 'renderVatsFrame animiert den 3D-Partikelpool');
  assert.match(engine, /enemyKo/, 'Besiegter Gegner kippt in der 3D-Kampfbühne sauber um');
});

test('v15.28 3D-Kochritual & 3D-Rucksack-Tier-Modelle', () => {
  const preview = read('src/game/world3d/preview_models.js');
  const campHtml = read('templates/camp.html');
  const campUi = read('src/ui/ui_view_camp.js');
  const overlays = read('src/ui/ui_render_overlays.js');

  for (const bpToken of ['frame', 'expedition', 'cargo', 'military', 'metal']) {
    assert.ok(preview.includes(`id.includes('${bpToken}')`), `preview_models.js differenziert Rucksack-Tier ${bpToken}`);
  }
  assert.match(preview, /buildCookingPotPreviewContent/, 'preview_models.js exportiert 3D-Kochfeuer-Vorschau');
  assert.match(preview, /isFood/, 'preview_models.js routet gekochte Gerichte ins 3D-Food-Mesh statt Spritze');
  assert.match(preview, /id\.includes\('burnt'\)/, 'Verschmortes Gericht hat eigenes Glut-/Kohle-3D-Mesh');
  assert.match(campHtml, /id="camp-cook-3d-stage"/, 'camp.html enthält #camp-cook-3d-stage im Kochritual');
  assert.match(campUi, /__cookingPreview:\s*true/, 'startCookingRitual startet die 3D-Kochstelle im Ritual');
  assert.match(overlays, /id="backpack-3d-stage"/, 'openBackpackManager bindet #backpack-3d-stage ein');
  assert.match(overlays, /data-bp-preview/, 'Rucksack-Tier-Reihen aktualisieren die 3D-Vorschau live');
});

test('v15.28 3D-Stadt-Cinematic, Hologramm-Kompass & Nacht-Atmosphäre', () => {
  const scenesUi = read('src/ui/ui_overlay_scenes.js');
  const css = read('shell/style.css');
  const engine = ['src/game/world3d_engine.js', 'src/game/world3d/overworld_stage.js', 'src/game/world3d/worldmap_holo.js', 'src/game/world3d/vats_stage.js', 'src/game/world3d/diorama_stage.js'].map(read).join('\n');

  assert.match(scenesUi, /id="city-3d-backdrop"/, 'enterCityCinematic bettet #city-3d-backdrop hinter dem Stadttor ein');
  assert.match(scenesUi, /unmountScene/, '_cancelCityCinematic räumt die 3D-Stadtszene sauber auf');
  assert.match(css, /\.city-cinematic-3d/, 'style.css definiert .city-cinematic-3d');
  assert.match(engine, /compassSpecs/, 'Weltkarten-Hologramm zeichnet 4 Himmelsrichtungs-Kompassmarker');
  assert.match(engine, /_lastDarkness/, 'Überwelt unterstützt nächtliche Glühwürmchen-Partikel in Wald/Sumpf/Dschungel');
});

test('v15.28 3D-Figuren-Detail-Ausbau: Spieler, 3 Begleiter, Wanderer & alle 18 Kreaturen-Anatomien', async () => {
  const { buildPlayerGroup, buildCompanionGroup, buildWandererGroup, buildMonsterGroup } = await import('../src/game/world3d/characters.js');
  const { buildCharPreviewContent } = await import('../src/game/world3d/preview_models.js');
  const { loadBundle } = await import('./helpers/load-bundle.mjs');

  const countMeshes = (obj) => {
    let n = 0;
    obj.traverse((ch) => { if (ch.isMesh) n++; });
    return n;
  };

  // Spieler mit Armen, Beinen, Gesicht/Haaren & verschiedenen Helmen
  const pDefault = buildPlayerGroup({ equip: { body: { id: 'vault_suit' }, weapon: { id: '10mm_pistol', ammoType: 'ammo_10mm' } } });
  assert.ok(pDefault.userData.armL && pDefault.userData.armR, 'Spieler besitzt artikulierte Arme');
  assert.ok(pDefault.userData.legL && pDefault.userData.legR, 'Spieler besitzt artikulierte Beine');
  assert.ok(pDefault.userData.headGroup && pDefault.userData.pipGlow && pDefault.userData.weaponGroup, 'Spieler besitzt Kopf, Pip-Boy und Waffe');
  assert.ok(countMeshes(pDefault) >= 24, `Spielerfigur muss detailreich sein (>= 24 Meshes, hat ${countMeshes(pDefault)})`);

  // Alle 3 Begleiter klar unterscheidbar (inkl. Boone als menschlicher Scharfschütze!)
  const boone = buildCompanionGroup({ id: 'boone', name: 'Boone (Scharfschütze)' });
  assert.ok(boone.userData.legL && boone.userData.legR, 'Boone ist ein humanoider Scharfschütze mit Beinen (kein Hund)');
  assert.ok(!boone.userData.tail && !boone.userData.isBot, 'Boone trägt keinen Hundeschwanz und ist kein Bot');
  assert.ok(countMeshes(boone) >= 20, `Boone braucht hohe Detailtiefe (>= 20 Meshes, hat ${countMeshes(boone)})`);

  const ede = buildCompanionGroup({ id: 'ede', name: 'ED-E (Augenbot)' });
  assert.equal(ede.userData.isBot, true, 'ED-E ist als schwebender Augenbot markiert');
  assert.ok(countMeshes(ede) >= 12, 'ED-E besitzt Visier, Lautsprecher, Antennen & Düse');

  const rex = buildCompanionGroup({ id: 'rex', name: 'Rex (Ödland-Hund)' });
  assert.ok(rex.userData.tail && !rex.userData.isBot, 'Rex ist ein Cyberdog mit Schwanz');
  assert.ok(countMeshes(rex) >= 22, 'Rex besitzt Pfoten, Schnauze, Ohren, Halstuch & Cyber-Hirnkuppel');

  // Wanderer & art-spezifische Oberwelt-Monster
  const npc = buildWandererGroup();
  assert.ok(countMeshes(npc) >= 16, 'Wanderer/Händler besitzen detaillierte Anatomie & Laternenstab');

  const owDeath = buildMonsterGroup(1, 2, { id: 'deathclaw', name: 'Todeskralle' });
  const owScorp = buildMonsterGroup(1, 2, { id: 'radScorpion', name: 'Rad-Skorpion' });
  assert.ok(countMeshes(owDeath) >= 10 && countMeshes(owScorp) >= 10, 'Oberwelt-Monster haben detaillierte Teile');
  assert.notEqual(
    owDeath.children[0].material.color.getHex(),
    owScorp.children[0].material.color.getHex(),
    'Oberwelt-Monster unterscheiden sich je Spezies in Material/Silhouetten'
  );

  // Charakter-Turntable richtet Spieler & Begleiter zur +Z-Kamera aus
  const threeMod = await import('three');
  const root = new threeMod.Group();
  const charPreview = buildCharPreviewContent(root, {}, {
    equip: { body: { id: 'ranger_coat' }, head: { id: 'ranger_helmet' }, weapon: { id: 'sniper_rifle', ammoType: 'ammo_308' } },
    companion: { id: 'boone', name: 'Boone' }
  });
  assert.ok(Math.abs(charPreview.player.rotation.y - Math.PI) < 0.1, 'Charakter-Vorschau blickt mit Gesicht/Vorderseite zur Kamera');
  assert.ok(charPreview.companion.rotation.y > 2.0, 'Begleiter in der Vorschau blickt ebenfalls nach vorn');

  // Alle 18 V.A.T.S.-Gegnerarchetypen mit hoher Detailtiefe
  const { window } = loadBundle(join(ROOT, 'app.js'));
  window.eval(read('world3d.js'));
  const engine = window.World3DEngine;
  const allEnemies = [
    'radRoach', 'moleRat', 'wildDog', 'raider', 'bloatfly', 'ghoul', 'mirelurk',
    'radScorpion', 'yaoGuai', 'superMutant', 'deathclaw', 'gecko', 'protectron',
    'cazador', 'nightstalker', 'gulper', 'centaur', 'gunner', 'sentryBot'
  ];
  for (const id of allEnemies) {
    const built = engine._buildVatsEnemyModel({ id, name: id });
    assert.ok(built.group.children.length >= 12, `V.A.T.S.-Modell ${id} hat >= 12 direkte Kinder (aktuell ${built.group.children.length})`);
    assert.ok(countMeshes(built.group) >= 15, `V.A.T.S.-Modell ${id} hat >= 15 Meshes (aktuell ${countMeshes(built.group)})`);
    assert.ok(built.partMap.size >= 3, `V.A.T.S.-Modell ${id} hat >= 3 Trefferzonen`);
  }
});

