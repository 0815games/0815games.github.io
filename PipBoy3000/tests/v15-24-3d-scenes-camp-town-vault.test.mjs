import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import {
  resolveSceneCameraPreset,
  buildCampSceneContent,
  buildTownSceneContent,
  buildVaultSceneContent,
  buildTownWalkableProps
} from '../src/game/world3d/scenes_diorama.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

test('v15.24: Modularisierte world3d-Bausteine bauen Lager-3D-Szenen inkl. Stufe, Kochmethode & Truhen-Animation', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;

  const state = {
    currentBiome: 'forest',
    camp: { level: 8, x: 10, y: 12 },
    equip: { armor: { id: 'power_armor' }, weapon: { id: 'laser_rifle', ammoType: 'ammo_cell' } },
    companion: { id: 'rex', name: 'Rex' }
  };

  // Delegatoren auf World3DEngine bleiben kompatibel
  const pGroup = engine._buildPlayerGroup(state);
  assert.ok(pGroup.children.length >= 8, 'Spieler-3D-Gruppe wird über characters.js gebaut');
  const cGroup = engine._buildCompanionGroup(state.companion);
  assert.ok(cGroup.children.length >= 6, 'Begleiter-3D-Gruppe wird über characters.js gebaut');

  // Camp-Stufe 1 vs. Stufe 8 + Kochen + geöffnete Truhe
  const root1 = new THREE.Group();
  const anim1 = buildCampSceneContent(root1, { biome: 'wasteland', campLevel: 1, subView: 'main', cookMethod: 'grill' }, state);
  const root8 = new THREE.Group();
  const anim8 = buildCampSceneContent(root8, { biome: 'forest', campLevel: 8, subView: 'storage', cookMethod: 'boil', cookingActive: true }, state);

  const countNodes = (obj) => {
    let n = 0;
    obj.traverse(() => { n++; });
    return n;
  };
  assert.ok(countNodes(root8) > countNodes(root1), 'Ausgebautes Lager (Lvl 8) enthält mehr 3D-Details (Solar/Fahne)');
  assert.ok(anim1.flames.length >= 2 && anim1.embers.length >= 6, 'Lagerfeuer besitzt Flammen- und Glutpartikel');
  assert.equal(anim1.chestLid.rotation.x, 0, 'Truhendeckel ist im Hauptmenü geschlossen');
  assert.ok(anim8.chestLid.rotation.x < -0.5, 'Truhendeckel öffnet sich in der Truhen-Ansicht');

  const pMain = resolveSceneCameraPreset('camp', { subView: 'main' });
  const pCook = resolveSceneCameraPreset('camp', { subView: 'cooking' });
  const pStor = resolveSceneCameraPreset('camp', { subView: 'storage' });
  assert.notEqual(pMain.look[0], pCook.look[0], 'Kamera schwenkt beim Kochen auf das Feuer');
  assert.notEqual(pCook.look[0], pStor.look[0], 'Kamera schwenkt bei Truhe auf die Kiste');
});

test('v15.24: Stadt- & Sperrzonen-3D-Bühnen unterscheiden Siedlungen, zielen auf Unteransichten und animieren das 3D-Vault-Tor', () => {
  const { window } = loadBundle(APP_PATH);
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const engine = window.World3DEngine;

  const state = {
    currentCityId: 'steel_citadel',
    equip: { armor: { id: 'combat_armor' }, weapon: { id: 'plasma_pistol', ammoType: 'ammo_cell' } },
    companion: { id: 'ed_e', name: 'ED-E' }
  };

  for (const cityId of ['rusty_springs', 'new_arroyo', 'steel_citadel', 'ghost_city']) {
    const root = new THREE.Group();
    const anim = buildTownSceneContent(root, { cityId, subView: cityId === 'ghost_city' ? 'ghost_city' : 'city' }, state);
    assert.ok(root.children.length >= 12, `${cityId} baut eine reichhaltige 3D-Stadtkulisse`);
    if (cityId === 'steel_citadel') assert.ok(anim.radarDish, 'Stahl-Zitadelle besitzt drehende 3D-Radarschüssel');
    if (cityId === 'ghost_city') assert.ok(anim.spores.length >= 12 && anim.beacons.length >= 1, 'Geisterstadt besitzt Rad-Sporen und Funkbake');
  }

  const pShop = resolveSceneCameraPreset('town', { cityId: 'rusty_springs', subView: 'shop' });
  const pClinic = resolveSceneCameraPreset('town', { cityId: 'rusty_springs', subView: 'clinic' });
  const pArena = resolveSceneCameraPreset('town', { cityId: 'steel_citadel', subView: 'citadel_arena' });
  assert.ok(pShop.look[0] < 0, 'Shop-Kamera fokussiert den Handelsposten links');
  assert.ok(pClinic.look[0] > 0, 'Klinik-Kamera fokussiert die Krankenstation rechts');
  assert.equal(pArena.look[0], 0, 'Arena-Kamera fokussiert den Stählernen Ring in der Mitte');

  // Vault-101 3D-Tor Animation
  const vScene = new THREE.Scene();
  const parts = buildVaultSceneContent(vScene);
  assert.ok(parts.doorPivot.children.length >= 10, 'Vault-Tor besitzt Scheibe, Gelbring, Nabe und 8 Zahnrad-Zähne');

  const now = window.performance && window.performance.now ? window.performance.now() : Date.now();
  engine.vaultStage.mounted = true;
  engine.vaultStage.scene = vScene;
  engine.vaultStage.renderer = { render() {} };
  engine.vaultStage.camera = { position: { set(x, y, z) { this.x = x; this.y = y; this.z = z; } }, lookAt() {} };
  engine.vaultStage.parts = parts;
  engine.vaultStage.startedAt = now - 4500;
  engine.renderVaultFrame();
  assert.ok(parts.doorPivot.position.x < -2.0, 'Vault-3D-Tor rollt nach ~4.5s weit zur Seite auf');
  assert.ok(parts.doorPivot.rotation.z > 1.0, 'Vault-3D-Tor dreht sich beim Wegrollen');
  assert.ok(engine.vaultStage.camera.position.z < 1.0, 'Vault-3D-Kamera fährt in den Korridor ein');
});

test('v15.24: UI bindet 3D-Szenen in Lager, Städte & Vault-Einzug ein und lässt 2D-Standard unangetastet', async () => {
  const { window } = loadBundle(APP_PATH);
  const { document, UI, Game, World3D } = window;

  document.body.innerHTML = `<div id="view-container"></div><div id="ui-dialog-overlay"></div>`;
  UI.els = { view: document.getElementById('view-container') };

  Game.state = {
    view: 'map',
    lvl: 6,
    hp: 40,
    maxHp: 50,
    rads: 5,
    caps: 500,
    currentCityId: 'rusty_springs',
    currentBiome: 'wasteland',
    camp: { level: 3, x: 12, y: 12, sector: { x: 4, y: 4 }, storage: [] },
    stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LCK: 5 },
    inventory: [],
    equip: { weapon: { id: 'fists', name: 'Fäuste' }, armor: null },
    shop: { merchantCaps: 300, items: [] },
    activeQuests: [],
    completedQuests: [],
    bounties: { completed: 0, board: [] }
  };

  // 1) Im 2D-Standard bleiben Bühnen unsichtbar & kein 3D-Mount passiert
  let sceneCalls = [];
  let vaultCalls = 0;
  let unmountSceneCalls = 0;
  World3D.ensureReadyForScene = (hostEl, kind, opts) => {
    sceneCalls.push({ id: hostEl.id, kind, opts });
    if (!World3D.isEnabled()) hostEl.classList.add('hidden');
  };
  World3D.ensureReadyForVault = () => { vaultCalls++; };
  World3D.unmountVault = () => {};
  World3D.unmountScene = () => { unmountSceneCalls++; };

  World3D.isEnabled = () => false;
  UI.renderCity('rusty_springs');
  assert.equal(document.getElementById('town-3d-stage'), null, 'Im 2D-Modus wird kein #town-3d-stage erzeugt');

  // 2) Im 3D-Modus binden alle Stadt- & Lager-Views sowie Vault die 3D-Bühne ein
  World3D.isEnabled = () => true;
  UI.renderCity('new_arroyo');
  UI.renderShop('buy');
  UI.renderClinic();
  UI.renderCrafting();
  UI.renderGhostCity();
  UI.renderCitadelArena();

  assert.deepEqual(
    sceneCalls.map(c => `${c.kind}:${c.opts.cityId}:${c.opts.subView}`),
    [
      'town:new_arroyo:city',
      'town:new_arroyo:shop',
      'town:new_arroyo:clinic',
      'town:new_arroyo:crafting',
      'ghost_city:ghost_city:ghost_city',
      'town:steel_citadel:citadel_arena'
    ]
  );

  // Lager-Template + Unteransichten
  const campTpl = readFileSync(join(ROOT, 'templates', 'camp.html'), 'utf8');
  document.getElementById('view-container').innerHTML = campTpl;
  Game.state.view = 'camp';
  sceneCalls = [];
  UI.renderCamp(true);
  UI.renderCampStorage();
  UI.renderCampCooking(true);
  assert.deepEqual(
    sceneCalls.map(c => `${c.kind}:${c.opts.subView}`),
    ['camp:main', 'camp:storage', 'camp:cooking']
  );

  // Vault-Einzug ruft 3D-Vault-Cinematic auf
  Game.state.inDialog = false;
  window.PipSettings = { get: (k) => (k === 'animations' ? true : '3d') };
  UI.enterVault();
  assert.equal(vaultCalls, 1, 'enterVault startet im 3D-Modus die 3D-Vault-Cinematic');
  assert.ok(document.querySelector('.vault-cinematic-door') && document.querySelector('.vault-cinematic-corridor'), 'DOM-Vertrag für Barrierefreiheit & Fallback bleibt erhalten');
  UI._cancelVaultCinematic();

  // switchView auf Nicht-Szenen-View räumt Szene auf
  await UI.switchView('char').catch(() => {});
  assert.ok(unmountSceneCalls >= 1, 'Verlassen auf andere Views räumt #scene-3d-canvas sauber ab');
});

test('v15.24+: Begehbare 3D-Städte & Geisterstadt mit Pfadfindung, Stationen, NPCs & Rückkehr ins Ödland', async () => {
  const { window, dom } = loadBundle(APP_PATH);
  try {
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  const { document, UI, Game, World3D, TownHub } = window;
  const engine = window.World3DEngine;

  document.body.innerHTML = `<div id="view-container"></div><div id="ui-dialog-overlay"></div>`;
  UI.els = { view: document.getElementById('view-container') };

  // 1. Alle 4 Layouts + 3D-Gebäude-Erzeugung prüfen
  for (const cid of ['rusty_springs', 'new_arroyo', 'steel_citadel', 'ghost_city']) {
    const built = TownHub.buildLayout(cid, 50, 50);
    assert.equal(built.map.length, 50, `${cid}: 50 Zeilen`);
    assert.equal(built.map[0].length, 50, `${cid}: 50 Spalten`);
    assert.equal(built.map[40][25], 'E', `${cid}: Ausgangstor liegt bei (25,40)`);
    assert.equal(built.map[built.spawn.y][built.spawn.x], '=', `${cid}: Spawnpunkt ist begehbare Straße`);
    assert.ok(built.stations.length >= 6, `${cid}: mindestens 6 begehbare Stationen`);

    const staticGroup = new THREE.Group();
    const cache = { cityRings: [], cityRadars: [] };
    const stObj = {
      inCityHub: cid,
      currentCityId: cid === 'ghost_city' ? 'rusty_springs' : cid,
      currentBiome: built.meta.biome,
      currentMap: built.map,
      townStations: built.stationMap,
      townNpcs: built.npcs,
      townProps: built.props
    };
    window.World3DEngine.staticGroup = staticGroup;
    window.World3DEngine._sharedGeo = window.World3DEngine._sharedGeo && Object.keys(window.World3DEngine._sharedGeo).length
      ? window.World3DEngine._sharedGeo
      : { box1: new THREE.BoxGeometry(1,1,1) };
    buildTownWalkableProps(staticGroup, cache, stObj, 50, 50);
    assert.ok(cache.cityRings.length >= 6, `${cid}: Eingangsringe im 3D-Terrain gebaut`);
    assert.ok(staticGroup.children.length >= 12, `${cid}: 3D-Gebäude & Wahrzeichen im Stadt-Terrain platziert`);
    if (cid === 'steel_citadel') {
      assert.ok(cache.cityRadars.length >= 1, 'Stahl-Zitadelle baut animierten 3D-Kommandoradar');
    }
  }

  // 2. Begehbarer Spielfluss im 3D-Modus (Portal -> Laufen -> Station öffnen -> Zurück -> Tor verlassen)
  World3D.isEnabled = () => true;
  World3D.ensureReadyForMapView = () => true;
  World3D.ensureReadyForScene = () => true;
  World3D.unmount = () => {};
  World3D.unmountScene = () => {};
  UI.enterCityCinematic = (cb) => cb();
  Game.initCanvas = () => {};
  Game.renderStaticMap = () => {};
  UI.drawVaultBoy = () => {};
  UI.refreshSocialNoticeNow = () => {};
  UI.starteAfkSchutz = () => {};

  const outerMap = Array.from({ length: 50 }, () => Array(50).fill('.'));
  outerMap[12][15] = 'C';
  Game.worldData = { '2,3': { layout: outerMap, biome: 'wasteland' } };
  Game.state = {
    view: 'map',
    lvl: 5,
    hp: 60,
    maxHp: 80,
    rads: 0,
    caps: 350,
    sector: { x: 2, y: 3 },
    player: { x: 15, y: 12, rot: 0 },
    currentMap: outerMap,
    currentBiome: 'wasteland',
    explored: { 's:2,3': 'marker_outer' },
    visitedSectors: ['2,3'],
    inventory: [],
    storage: [],
    equip: {},
    stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
    activeQuests: [],
    completedQuests: []
  };

  Game.enterCity('rusty_springs');
  await new Promise(r => setTimeout(r, 15));

  assert.equal(Game.state.inCityHub, 'rusty_springs', 'Im 3D-Modus betritt der Spieler direkt die begehbare Stadt');
  assert.equal(Game.state.view, 'map', 'Begehbare 3D-Stadt läuft direkt in der Karten-/3D-Ansicht');
  assert.equal(Game.state.savedPosition.x, 15, 'Außenwelt-Position X wird sicher gemerkt');
  assert.equal(Game.state.savedPosition.y, 12, 'Außenwelt-Position Y wird sicher gemerkt');
  assert.equal(Game.state.sectorExploredCache['s:2,3'], 'marker_outer', 'Außenwelt-Erkundung wird gecacht');
  assert.ok(document.getElementById('city-hub-banner') && !document.getElementById('city-hub-banner').classList.contains('hidden'), 'Stadt-HUD-Banner ist sichtbar');

  // Pfadfindung vom Tor zu Moiras Handelsposten (Eingang 14,24) inkl. Klick auf das Gebäude selbst (12,23)
  const pathToShop = UI._findSectorPath(Game.state.player.x, Game.state.player.y, 14, 24);
  assert.ok(Array.isArray(pathToShop) && pathToShop.length > 5, 'A* findet einen gültigen Weg zu Moiras Handelsposten');
  const tipShop = UI._describeMapTile(12, 23);
  assert.ok(tipShop && tipShop.label.includes('MOIRAS HANDELSPOSTEN'), 'Gebäude-Footprint zeigt den Laden-Tooltip');

  // Zufallskämpfe in der Stadt sind sicher aus (auch bei Math.random = 0)
  const origRandom = Math.random;
  Math.random = () => 0;
  let combatTriggered = false;
  const origStartCombat = Game.startCombat;
  Game.startCombat = () => { combatTriggered = true; };

  // Auf Straße laufen & Bürger ansprechen
  Game.move(0, -1); // 25,37
  assert.equal(Game.state.player.y, 37, 'Spieler bewegt sich frei auf der Stadtstraße');
  assert.equal(combatTriggered, false, 'In sicheren Städten gibt es keine Zufallskämpfe');

  // Direkt neben ein Station-Pad stellen -> Interaktions-Button erscheint & Klick öffnet Shop
  Game.state.player.x = 15;
  Game.state.player.y = 24;
  UI.update(true);
  const interactBtn = document.getElementById('city-hub-interact');
  assert.ok(interactBtn && !interactBtn.classList.contains('hidden') && interactBtn.textContent.includes('MOIRAS'), 'Interaktions-Button erscheint direkt vor der Station');

  // Ein Schritt westwärts auf (14,24) betritt automatisch den Handelsposten
  Game.move(-1, 0);
  await new Promise(r => setTimeout(r, 15));
  assert.equal(Game.state.view, 'shop', 'Einlaufen in Moiras Handelsposten öffnet den Shop');

  // ZURÜCK bringt den Spieler wieder direkt vor den Handelsposten in die 3D-Stadt
  UI.backFromCityService();
  await new Promise(r => setTimeout(r, 15));
  assert.equal(Game.state.view, 'map', 'backFromCityService kehrt in die begehbare 3D-Stadt zurück');
  assert.equal(Game.state.inCityHub, 'rusty_springs');
  assert.equal(Game.state.player.x, 15);
  assert.equal(Game.state.player.y, 24);
  assert.equal(Game.state._cityPadCooldownKey, '14,24', 'Pad-Cooldown verhindert Endlos-Wiedereintritt');

  // Durch das Südtor (25,40) hinauslaufen -> Rückkehr an Außenwelt-Position & Erkundung wiederhergestellt
  Game.state.player.x = 25;
  Game.state.player.y = 39;
  Game.move(0, 1);
  await new Promise(r => setTimeout(r, 15));
  assert.equal(Game.state.inCityHub, undefined, 'Verlassen am Stadttor beendet den Stadt-Hub');
  assert.equal(Game.state.player.x, 15);
  assert.equal(Game.state.player.y, 12);
  assert.ok(String(Game.state.explored['s:2,3']).includes('marker_outer'), 'Außenwelt-Erkundung bleibt exakt erhalten');

  // 3. Geisterstadt im 3D-Modus ebenfalls begehbar
  Game.enterGhostCity();
  await new Promise(r => setTimeout(r, 15));
  assert.equal(Game.state.inCityHub, 'ghost_city', 'Auch die Geisterstadt ist im 3D-Modus direkt begehbar');
  assert.equal(Game.state.view, 'map');
  Game.leaveGhostCity();
  await new Promise(r => setTimeout(r, 15));
  assert.equal(Game.state.inCityHub, undefined);

  // 4. 2D-Modus bleibt klassisches Menü
  World3D.isEnabled = () => false;
  Game.enterCity('new_arroyo');
  assert.equal(Game.state.view, 'city', 'Im 2D-Modus bleibt das klassische Stadt-Menü erhalten');

  Math.random = origRandom;
  Game.startCombat = origStartCombat;
  } finally {
    if (window.Game?.loopId) { window.cancelAnimationFrame(window.Game.loopId); window.Game.loopId = null; }
    if (window.Game?.saveTimer) { clearTimeout(window.Game.saveTimer); window.Game.saveTimer = null; }
    if (window.UI?.beendeAfkSchutz) window.UI.beendeAfkSchutz();
  }
});

