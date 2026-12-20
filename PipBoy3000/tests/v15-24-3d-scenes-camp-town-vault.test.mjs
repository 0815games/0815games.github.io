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
  buildVaultSceneContent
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
