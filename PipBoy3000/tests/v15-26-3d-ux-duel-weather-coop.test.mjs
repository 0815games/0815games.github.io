import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import { getWeatherParticleColor } from '../src/game/world3d/palette.js';
import { buildTownSceneContent, resolveSceneCameraPreset } from '../src/game/world3d/scenes_diorama.js';
import { buildWorldPoiPreviewContent } from '../src/game/world3d/preview_models.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

function installMockSceneEngine(window) {
  window.THREE = THREE;
  window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
  return window.World3DEngine;
}

test('v15.26 Block 1: quality3d-Stufen (low/medium/high), Click-to-Move-Ring & anklickbare 3D-Stadtgebäude', () => {
  const { window } = loadBundle(APP_PATH);
  const Engine = installMockSceneEngine(window);
  const { World3D, PipSettings, UI, document } = window;

  // 1) Qualitätsstufen in PipSettings & World3D
  assert.equal(PipSettings.get('quality3d'), 'medium');
  assert.equal(World3D.getQuality(), 'medium');
  PipSettings.set('quality3d', 'high');
  assert.equal(World3D.getQuality(), 'high');
  assert.equal(Engine.qualityTier, 'high');
  PipSettings.set('quality3d', 'low');
  assert.equal(World3D.getQuality(), 'low');
  assert.equal(Engine.qualityTier, 'low');

  // 2) Click-to-Move Zielring-Property & Screen-to-Tile-Funktion vorhanden
  assert.ok('targetPulseRing' in Engine);
  assert.ok('targetPulseState' in Engine);
  assert.equal(typeof Engine._screenToMapTile, 'function');

  // 3) Stadt-Diorama taggt anklickbare Gebäude (userData.townAction & townLabel)
  const sceneRoot = new THREE.Group();
  const anim = buildTownSceneContent(
    sceneRoot,
    { cityId: 'rusty_springs', subView: 'city' },
    { player: { hp: 100, maxHp: 100 }, equip: {} }
  );
  assert.ok(anim);
  const taggedActions = new Set();
  sceneRoot.traverse((obj) => {
    if (obj.userData && obj.userData.townAction) {
      taggedActions.add(obj.userData.townAction);
    }
  });
  for (const act of ['shop', 'clinic', 'crafting', 'bounties', 'caravan_travel', 'companions', 'town_square']) {
    assert.ok(taggedActions.has(act), `Stadtgebäude für '${act}' muss anklickbar getaggt sein`);
  }

  // Zitadelle enthält auch Arena
  const citRoot = new THREE.Group();
  buildTownSceneContent(citRoot, { cityId: 'steel_citadel', subView: 'city' }, { player: { hp: 100, maxHp: 100 }, equip: {} });
  const citActions = new Set();
  citRoot.traverse((o) => { if (o.userData?.townAction) citActions.add(o.userData.townAction); });
  assert.ok(citActions.has('citadel_arena'), 'Zitadellen-Diorama taggt Arena-Aktion');

  // 4) UI.openTownBuildingAction existiert und dispatches sauber
  assert.equal(typeof UI.openTownBuildingAction, 'function');
  let openedShop = false;
  UI.renderShop = () => { openedShop = true; };
  document.body.innerHTML = '<div id="main-content"><div id="view-container"></div></div>';
  UI.els = { view: document.getElementById('view-container') };
  window.Game.state = { view: 'city', activeCity: 'rusty_springs', player: { hp: 100, maxHp: 100 } };
  assert.equal(UI.openTownBuildingAction('shop', 'rusty_springs'), true);
  assert.equal(openedShop, true);
});

test('v15.26 Block 2: 3D-Duell-Kamera im normalen Kampf mit Avatar, Begleiter, Gegner, Treffer- & Heil-FX', () => {
  const { window } = loadBundle(APP_PATH);
  const Engine = installMockSceneEngine(window);
  const { World3D, Combat, Game, UI, document } = window;

  World3D.isVats3dEnabled = () => true;
  assert.equal(Engine.vats.cameraMode, 'duel');
  assert.equal(World3D.getVatsCameraMode(), 'duel');

  // Toggle zwischen 'duel' und 'vats'
  assert.equal(World3D.toggleVatsCameraMode(), 'vats');
  assert.equal(Engine.vats.cameraMode, 'vats');
  assert.equal(World3D.toggleVatsCameraMode(), 'duel');

  // V.A.T.S.-/Duell-Player-Sync mit Spieler + Begleiter
  Game.state = {
    view: 'combat',
    player: { hp: 80, maxHp: 100, stimpacks: 2, str: 6, per: 6, agi: 6, weaponPerk: 0 },
    equip: { weapon: { id: 'laser_rifle', ammoType: 'ammo_ec' }, body: { id: 'combat_armor' } },
    companion: { id: 'dogmeat', name: 'Streuner' },
    enemy: { id: 'raider', name: 'Raider', hp: 50, maxHp: 50, dmg: 6, xp: 20 }
  };
  const hostEl = document.createElement('div');
  const stageEl = document.createElement('div');
  hostEl.appendChild(stageEl);
  Engine.vats.mounted = true;
  Engine.vats.container = stageEl;
  Engine.vats.renderer = {};
  Engine.vats.scene = new THREE.Scene();
  Engine.vats.camera = new THREE.PerspectiveCamera(45, 16 / 9, 0.1, 60);
  Engine.vats.stageGroup = new THREE.Group();
  Engine.vats.scene.add(Engine.vats.stageGroup);
  Engine.vats.fxGroup = new THREE.Group();
  Engine.vats.scene.add(Engine.vats.fxGroup);
  Engine.vats.beamGroup = new THREE.Group();
  Engine.vats.scene.add(Engine.vats.beamGroup);
  Engine.vats.enemyGroup = new THREE.Group();
  Engine.vats.stageGroup.add(Engine.vats.enemyGroup);

  assert.equal(Engine.syncVatsPlayer(), true);
  assert.ok(Engine.vats.duelPlayerGroup, '3D-Duell-Szene baut Spieler-Avatar');
  assert.ok(Engine.vats.duelCompanionGroup, '3D-Duell-Szene baut Begleiter-Modell');

  // Gegenangriff- & Heil-FX + camKick-Erhalt
  assert.equal(Engine.triggerEnemyCounterHit(), true);
  assert.ok(Engine.vats.enemyAttackUntil > Date.now() - 10, 'Gegnerangriff setzt enemyAttackUntil-Timer');
  assert.ok(Engine.vats.camKick > 0, 'Gegnerangriff löst Kamera-Kick aus');
  assert.ok(Engine.vats.beamGroup.children.length >= 1, 'Gegnerangriff spawnt 3D-Duell-Strahl im Duel-Modus');

  assert.equal(Engine.triggerPlayerHeal(), true);
  assert.ok(Engine.vats.playerHealUntil > Date.now() - 10, 'Stimpack setzt playerHealUntil-Timer für Heil-Impuls');

  // UI rendert #btn-vats-duel-cam im 3D-Kampf
  document.body.innerHTML = '<div id="main-content"><div id="view-container"><div class="vats-scanner-slot"></div><div class="vats-info-slot"></div><h2 id="enemy-name"></h2></div></div>';
  UI.els = { view: document.getElementById('view-container') };
  Combat.enemy = Game.state.enemy;
  Combat.targetPart = 1;
  UI.renderCombat();
  const camBtn = document.getElementById('btn-vats-duel-cam');
  assert.ok(camBtn, 'Kampf-UI enthält #btn-vats-duel-cam im 3D-Modus');
});

test('v15.26 Block 3: 3D-Wetterpartikel (Asche/Schnee/Qualität), restliche Stadt-Innenräume & 3D-Charaktererstellung', () => {
  const { window } = loadBundle(APP_PATH);
  const Engine = installMockSceneEngine(window);
  const { World3D, UI, document } = window;

  // 1) Wetterpartikel-Farben für Asche & Schnee + Biom-Fallback
  assert.equal(getWeatherParticleColor('ash'), 0xfb923c);
  assert.equal(getWeatherParticleColor('snow'), 0xf8fafc);

  Engine.fxGroup = new THREE.Group();
  Engine.scene = new THREE.Scene();
  Engine.scene.add(Engine.fxGroup);
  Engine.qualityTier = 'high';
  Engine._syncWeatherParticles({ kind: 'clear' }, 100, 'volcanic', false);
  assert.ok(Engine.entityCache.weatherKind.startsWith('ash:'), 'Vulkanisches Biom erzeugt Asche-Partikel');
  const highCount = Engine.entityCache.weatherPts.geometry.attributes.position.array.length / 3;

  Engine.qualityTier = 'low';
  Engine._syncWeatherParticles({ kind: 'clear' }, 200, 'arctic_frost', false);
  assert.ok(Engine.entityCache.weatherKind.startsWith('snow:'), 'Frost-Biom erzeugt Schnee-Partikel');
  const lowCount = Engine.entityCache.weatherPts.geometry.attributes.position.array.length / 3;
  assert.ok(lowCount < highCount, 'Niedrige Qualitätsstufe reduziert Wetterpartikel-Dichte');

  // 2) Fehlende Stadt-Innenräume (citadel_arena, bounties, companions, town_square) auf preset.look zentriert
  for (const subView of ['citadel_arena', 'bounties', 'companions', 'town_square']) {
    const preset = resolveSceneCameraPreset('town', { cityId: 'steel_citadel', subView });
    const root = new THREE.Group();
    buildTownSceneContent(
      root,
      { cityId: 'steel_citadel', subView },
      { player: { hp: 100, maxHp: 100 }, equip: {}, companion: { id: 'dogmeat', name: 'Streuner' } }
    );
    const room = root.children.find(c => Math.abs(c.position.x - preset.look[0]) < 0.01 && Math.abs(c.position.z - preset.look[2]) < 0.01);
    assert.ok(room && room.children.length >= 3, `Innenraum '${subView}' ist auf preset.look zentriert und mit 3D-Props bestückt`);
  }

  // 3) Charaktererstellung mit #new-char-3d-stage in beiden HTML-Einstiegen & Preset-Wechsel
  const mainHtml = readFileSync(join(ROOT, 'index.html'), 'utf8');
  const shellHtml = readFileSync(join(ROOT, 'shell', 'index.html'), 'utf8');
  assert.ok(mainHtml.includes('id="new-char-3d-stage"'), 'PipBoy3000/index.html enthält #new-char-3d-stage');
  assert.ok(shellHtml.includes('id="new-char-3d-stage"'), 'PipBoy3000/shell/index.html enthält #new-char-3d-stage');

  document.body.innerHTML = `
    <div id="new-char-overlay">
      <div id="new-char-3d-stage" class="hidden"></div>
      <div id="new-char-special-points"></div>
      <div id="new-char-special-list"></div>
    </div>
  `;
  const charSceneCalls = [];
  World3D.isEnabled = () => true;
  World3D.ensureReadyForScene = (el, kind, opts) => { charSceneCalls.push({ el, kind, opts }); };
  UI.resetNewCharSpecial('sniper');
  assert.equal(charSceneCalls.length, 1);
  assert.equal(charSceneCalls[0].kind, 'char');
  assert.equal(charSceneCalls[0].opts.subView, 'create');
  assert.equal(charSceneCalls[0].opts.preset, 'sniper');
  assert.equal(charSceneCalls[0].opts.previewState.equip.weapon.id, 'hunting_rifle');
});

test('v15.26 Block 4: Koop erlaubt gleichzeitigen 2D- und 3D-Mix (Koop-Kampf 2D+3D, 3D-Taktik-Pings & Partner-Sync)', async () => {
  const { window } = loadBundle(APP_PATH);
  const Engine = installMockSceneEngine(window);
  const { World3D, UI, Game, document } = window;

  document.body.innerHTML = '<main id="main-content"><div id="view-container"></div></main>';
  UI.els = { view: document.getElementById('view-container') };
  Game.state = {
    view: 'map',
    inDialog: false,
    player: { x: 5, y: 5, hp: 100, maxHp: 100 },
    sector: { x: 1, y: 1 },
    currentMap: Array.from({ length: 12 }, () => Array.from({ length: 12 }, () => '.')),
    monsters: [],
    wanderers: []
  };

  window.CoopWalkActionGuard = { isBlocked: () => true, generation: () => 1 };

  // 1) Koop-Kampf unterstützt gleichzeitig 3D-Bühne für 3D-Spieler & reine 2D-Ansicht für 2D-Spieler
  const vatsCalls = [];
  let unmountedVats = 0;
  World3D.ensureReadyForVats = (enemy) => { vatsCalls.push({ op: 'mount', enemy: enemy?.name }); };
  World3D.triggerVatsHit = (...args) => { vatsCalls.push({ op: 'hit', args }); };
  World3D.triggerEnemyCounterHit = () => { vatsCalls.push({ op: 'enemy' }); };
  World3D.triggerPlayerHeal = () => { vatsCalls.push({ op: 'heal' }); };
  World3D.unmountVats = () => { unmountedVats += 1; };

  const teamId = 'a'.repeat(32);
  const battleId = 'b'.repeat(32);
  const baseCombatState = {
    id: battleId,
    teamId,
    status: 'active',
    revision: 1,
    turn: 0,
    enemy: { id: 'ghoul', name: 'Wilder Ghul', hp: 40, maxHp: 40, dmg: 5 },
    players: [
      { uid: 'u1', name: 'ALPHA', hp: 90, maxHp: 100, str: 5, per: 6, damage: 10, stimpacks: 1 },
      { uid: 'u2', name: 'BRAVO', hp: 85, maxHp: 100, str: 5, per: 5, damage: 8, stimpacks: 1 }
    ],
    lastEvent: null
  };

  // Fall A: 2D-Teilnehmer
  World3D.isVats3dEnabled = () => false;
  const h2d = UI.openCoopCombatView({
    uid: 'u1',
    teamId,
    state: baseCombatState,
    onAction: async () => baseCombatState,
    onRetry: async () => baseCombatState,
    isCurrent: () => true,
    canClose: () => true
  });
  assert.equal(vatsCalls.length, 0, '2D-Koop-Teilnehmer startet keine 3D-Kampfbühne');
  assert.equal(document.getElementById('btn-vats-duel-cam'), null, '2D-Koop-Teilnehmer sieht keinen 3D-Kamera-Knopf');
  h2d.close();

  // Fall B: 3D-Teilnehmer im selben Gefecht
  World3D.isVats3dEnabled = () => true;
  const h3d = UI.openCoopCombatView({
    uid: 'u1',
    teamId,
    state: baseCombatState,
    onAction: async () => baseCombatState,
    onRetry: async () => baseCombatState,
    isCurrent: () => true,
    canClose: () => true
  });
  assert.ok(document.getElementById('btn-vats-duel-cam'), '3D-Koop-Teilnehmer erhält #btn-vats-duel-cam');
  assert.ok(vatsCalls.some(c => c.op === 'mount'), '3D-Koop-Teilnehmer mountet 3D-V.A.T.S./Duell-Bühne');
  h3d.update({ ...baseCombatState, revision: 2, turn: 1, lastEvent: { type: 'hit', crit: true, text: 'Volltreffer' } });
  assert.ok(vatsCalls.some(c => c.op === 'hit'), 'Koop-Treffer löst 3D-Waffen-VFX aus');
  h3d.update({ ...baseCombatState, revision: 3, turn: 0, lastEvent: { type: 'enemy', damage: 7, text: 'Gegenschlag' } });
  assert.ok(vatsCalls.some(c => c.op === 'enemy'), 'Koop-Gegnerzug löst 3D-Gegenschlag-FX aus');
  h3d.update({ ...baseCombatState, revision: 4, turn: 1, lastEvent: { type: 'heal', text: 'Stimpack' } });
  assert.ok(vatsCalls.some(c => c.op === 'heal'), 'Koop-Heilung löst 3D-Heil-FX aus');
  h3d.close();
  assert.ok(unmountedVats >= 1, 'Schließen des Koop-Kampfes räumt 3D-V.A.T.S. sauber ab');

  // 2) 3D-Engine rendert Partner-Avatar + Koop-Taktik-Pings (Cyan & Gold)
  window.CoopSession = {
    getPartnerPosition: () => ({ x: 7, y: 5, name: 'PARTNER' }),
    getPartnerPing: () => ({ x: 8, y: 6 }),
    getMyPing: () => ({ x: 4, y: 4 })
  };
  Engine.dynamicGroup = new THREE.Group();
  Engine.lastDynamicSig = '';
  Engine._syncDynamicEntities(Game);
  assert.equal(Engine.entityCache.coopPings.length, 2, '3D-Sektorwelt zeigt sowohl Partner- als auch Eigen-Taktik-Ping als 3D-Baken');
});

test('Block 5 (Mehr 3D): Geisterstadt-Innenräume, Welt-POI-Vorschauen, Oberwelt-/Weltkarten-Details & Shop/Inventar/Char-Select-3D', () => {
  const { window } = loadBundle(APP_PATH);
  const Engine = installMockSceneEngine(window);
  const { World3D, UI, Game, document } = window;

  // 1) Geisterstadt-Innen-Dioramen (ghost_boss & ghost_scavenge)
  const bossRoot = new THREE.Group();
  buildTownSceneContent(bossRoot, { cityId: 'ghost_city', subView: 'ghost_boss' }, {});
  assert.ok(bossRoot.children.some(c => c?.userData?.cityProp === 'ghost_boss_stage'), 'ghost_city subView=ghost_boss baut eigenes 3D-Altar-Diorama');

  const scavRoot = new THREE.Group();
  buildTownSceneContent(scavRoot, { cityId: 'ghost_city', subView: 'ghost_scavenge' }, {});
  assert.ok(scavRoot.children.some(c => c?.userData?.cityProp === 'ghost_scavenge_stage'), 'ghost_city subView=ghost_scavenge baut eigenes 3D-Bunker-Plünder-Diorama');

  // 2) __worldPoi-Vorschaumodelle (chest, terminal, water, camp, wanderer)
  for (const poiKind of ['chest', 'terminal', 'water', 'camp', 'wanderer']) {
    const poiRoot = new THREE.Group();
    const res = buildWorldPoiPreviewContent(poiRoot, poiKind);
    assert.ok(res && res.itemMesh && poiRoot.children.length > 0, `buildWorldPoiPreviewContent("${poiKind}") liefert 3D-Modell`);
  }

  // 3) Dungeon-Portal 'D' + Monster-threatRing + Nachthimmel-starField + biom-spezifische VATS-Arena-Props
  const dProp = Engine._createPoiProp('D', 1, 2);
  assert.ok(dProp && dProp.children.length >= 3, 'Dungeon-Eingang "D" erzeugt 3D-Portal-Prop');

  Game.state = {
    view: 'map',
    inDialog: false,
    playerName: 'TESTER',
    caps: 500,
    xp: 100,
    lvl: 3,
    hp: 100,
    maxHp: 100,
    rad: 0,
    hunger: 0,
    thirst: 0,
    time: { hour: 23, day: 2 },
    player: { x: 5, y: 5 },
    sector: { x: 2, y: 2 },
    biome: 'forest',
    equip: { weapon: { id: '10mm_pistol' } },
    inventory: [{ id: 'stimpack', count: 2 }, { id: 'leather_armor', count: 1 }],
    shop: {
      merchantCaps: 500,
      stock: { '10mm_pistol': 1, stimpack: 3, leather_armor: 1 }
    },
    currentMap: (() => {
      const m = Array.from({ length: 12 }, () => Array.from({ length: 12 }, () => '.'));
      m[5][6] = 'M';
      return m;
    })(),
    explored: { '2,2:6,5': true, '2,2:5,5': true },
    monsters: [{ id: 'deathclaw', name: 'Todeskralle', x: 6, y: 5, hp: 100, maxHp: 100, isBoss: true }],
    wanderers: [],
    worldCaravans: [{ id: 'car1', name: 'Karawane', x: 2, y: 2, targetX: 4, targetY: 3, progress: 0.4, status: 'traveling' }],
    quests: [{ id: 'q1', title: 'Signal', status: 'active', targetSector: { x: 3, y: 2 } }]
  };

  Engine.dynamicGroup = new THREE.Group();
  Engine.lastDynamicSig = '';
  Engine._syncDynamicEntities(Game);
  const monEntry = Engine.entityCache.monsters.find(m => m?.threatRing);
  assert.ok(monEntry?.threatRing && monEntry?.group?.children?.includes(monEntry.threatRing), 'Monster erhalten 3D-Gefahrenring (threatRing)');

  // 4) Weltkarten-Hologramm rendert Karawanen, Quest-Säulen & Koop-Bake
  Game.state.activeQuests = [{ id: 'q1', title: 'Signal', status: 'active', targetSector: { x: 3, y: 2 } }];
  UI.mapState = { caravans: [{ id: 'car1', name: 'Karawane', x: 2.3, y: 2.4 }] };
  window.CoopSession = { getState: () => ({ phase: 'active' }), getPartnerPosition: () => ({ x: 4, y: 4 }) };
  Engine.holo.terrainGroup = new THREE.Group();
  Engine.holo.markerGroup = new THREE.Group();
  Engine.holo.poiMeshes = [];
  Engine.holo.radCloudMeshes = [];
  Engine.holo.weatherBands = [];
  Engine._buildWorldMapRelief(UI, Game);
  const hasCaravan = Engine.holo.markerGroup.children.some(c => c?.userData?.wmKind === 'caravan');
  const hasQuest = Engine.holo.markerGroup.children.some(c => c?.userData?.wmKind === 'quest');
  const hasCoop = Engine.holo.markerGroup.children.some(c => c?.userData?.wmKind === 'coop');
  assert.ok(hasCaravan, '3D-Weltkarte zeigt fahrende 3D-Karawane');
  assert.ok(hasQuest, '3D-Weltkarte zeigt 3D-Quest-Ziel-Säule');
  assert.ok(hasCoop, '3D-Weltkarte zeigt Koop-Partner-Bake');

  // 5) VATS-Arena erzeugt biom-spezifische Props (Wald -> Bäume/Stämme, Stadt/Dungeon -> Ruinensäulen)
  const forestStage = new THREE.Group();
  Engine._populateVatsBiomeProps(forestStage, 'forest', { rock: 0x64748b, tree: 0x166534 }, false);
  assert.ok(forestStage.children.some(ch => ch?.userData?.arenaProp === 'forest'), '3D-V.A.T.S.-Arena enthält Wald-Props');

  const cityStage = new THREE.Group();
  Engine._populateVatsBiomeProps(cityStage, 'city', { rock: 0x64748b, tree: 0x166534 }, true);
  assert.ok(cityStage.children.some(ch => ch?.userData?.arenaProp === 'city'), '3D-V.A.T.S.-Arena enthält Stadt-/Dungeon-Ruinensäulen');

  // 6) UI-3D-Bühnen (Shop-Drehteller, Inventar-Scanner, POI-Modals, Char-Select, View-Cleanup)
  const previewCalls = [];
  let previewUnmounts = 0;
  World3D.isEnabled = () => true;
  World3D.ensureReadyForPreview = (el, itemDef) => {
    previewCalls.push({ elId: el?.id, itemId: itemDef?.id, poiKind: itemDef?.poiKind || null });
    return true;
  };
  World3D.unmountPreview = () => { previewUnmounts += 1; };

  UI.els = UI.els || {};
  UI.els.view = document.getElementById('view-container');
  if (!UI.els.view) {
    UI.els.view = document.createElement('div');
    UI.els.view.id = 'view-container';
    document.body.appendChild(UI.els.view);
  }

  UI.renderShop('buy');
  assert.ok(document.getElementById('shop-3d-item-stage'), 'renderShop erzeugt #shop-3d-item-stage im 3D-Modus');
  assert.ok(previewCalls.some(c => c.elId === 'shop-3d-item-stage'), 'renderShop synchronisiert erste Ware auf den 3D-Drehteller');

  const invWrap = document.createElement('div');
  const invList = document.createElement('div');
  invList.id = 'inventory-list';
  invWrap.appendChild(invList);
  UI.els.view.innerHTML = '';
  UI.els.view.appendChild(invWrap);
  UI.renderInventory();
  assert.ok(document.getElementById('inv-3d-preview-stage'), 'renderInventory erzeugt #inv-3d-preview-stage im 3D-Modus');
  assert.ok(previewCalls.some(c => c.elId === 'inv-3d-preview-stage'), 'renderInventory synchronisiert erstes Inventar-Item in 3D');

  UI.switchView('status');
  assert.ok(previewUnmounts >= 1, 'switchView("status") ruft unmountPreview() auf');

  Game.state.view = 'map';
  Game.state.inDialog = false;
  UI.showWaterSource(5, 5, 'b');
  assert.ok(document.getElementById('poi-water-3d-stage'), 'showWaterSource zeigt #poi-water-3d-stage');
  assert.ok(previewCalls.some(c => c.poiKind === 'water'), 'showWaterSource lädt 3D-Wasserquellen-Modell');
  UI.leaveDialog();

  Game.state.inDialog = false;
  UI.showWastelandEvent({ id: 'old_terminal', title: 'Altes Terminal', text: 'Signal gefunden.', choices: [] });
  assert.ok(document.getElementById('poi-event-3d-stage'), 'showWastelandEvent zeigt #poi-event-3d-stage');
  assert.ok(previewCalls.some(c => c.elId === 'poi-event-3d-stage' && c.poiKind === 'terminal'), 'showWastelandEvent erkennt Terminal-POI für 3D-Vorschau');
  UI.leaveDialog();

  Game.state.inDialog = false;
  UI.showWandererEncounter(5, 5);
  assert.ok(document.getElementById('poi-wanderer-3d-stage'), 'showWandererEncounter zeigt #poi-wanderer-3d-stage');
  assert.ok(previewCalls.some(c => c.elId === 'poi-wanderer-3d-stage' && c.poiKind === 'wanderer'), 'showWandererEncounter lädt 3D-Wanderer-Modell');

  assert.ok(readFileSync(join(ROOT, 'index.html'), 'utf8').includes('id="char-select-3d-stage"'), 'index.html enthält #char-select-3d-stage');
  assert.ok(readFileSync(join(ROOT, 'shell', 'index.html'), 'utf8').includes('id="char-select-3d-stage"'), 'shell/index.html enthält #char-select-3d-stage');

  let csScreen = document.getElementById('char-select-screen');
  if (!csScreen) {
    csScreen = document.createElement('div');
    csScreen.id = 'char-select-screen';
    const csStage = document.createElement('div');
    csStage.id = 'char-select-3d-stage';
    csStage.className = 'hidden';
    csScreen.appendChild(csStage);
    document.body.appendChild(csScreen);
  }
  csScreen.style.display = 'flex';
  UI.currentSaves = [{ playerName: 'VAULTIE', equip: { body: { id: 'vault_suit' } }, perkLevels: {} }];
  const sceneCalls = [];
  World3D.ensureReadyForScene = (el, kind, opts) => { sceneCalls.push({ elId: el?.id, kind, subView: opts?.subView }); return true; };
  UI.syncCharSelect3dPreview(0);
  assert.ok(sceneCalls.some(c => c.elId === 'char-select-3d-stage' && c.kind === 'char' && c.subView === 'select'), 'syncCharSelect3dPreview lädt gespeicherten Bewohner in #char-select-3d-stage');
});

test('Block 6 (Noch mehr 3D): Himmelskörper (Sonne/Atom-Mond), Dungeon-Sporen, Werkbank-/Lager-Truhen-/Wiki-Item-3D & Geisterstadt-Innenfokus', () => {
  const { window } = loadBundle(APP_PATH);
  const Engine = installMockSceneEngine(window);
  const { World3D, UI, Game, document } = window;

  // 1) 3D-Himmelskörper (Sonne tagsüber, Atom-Vollmond nachts, in Dungeons ausgeblendet)
  Engine.scene = new THREE.Scene();
  Engine.celestialGroup = new THREE.Group();
  Engine.celestialCore = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfef08a }));
  Engine.celestialHalo = new THREE.Mesh(new THREE.RingGeometry(1.2, 1.8, 12), new THREE.MeshBasicMaterial({ color: 0xfde047 }));
  Engine.starField = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ opacity: 0 }));

  Game.state = {
    view: 'crafting',
    inDialog: false,
    lvl: 3,
    caps: 500,
    currentCityId: 'ghost_city',
    inCityHub: 'ghost_city',
    dungeonLevel: 0,
    player: { x: 5, y: 5 },
    sector: { x: 2, y: 2 },
    equip: { weapon: { id: '10mm_pistol' }, body: { id: 'leather_armor' } },
    inventory: [
      { id: '10mm_pistol', count: 1 },
      { id: 'stimpack', count: 2 },
      { id: 'scrap_metal', count: 10 },
      { id: 'cloth', count: 10 }
    ],
    knownRecipes: ['craft_stimpack', 'craft_10mm'],
    camp: {
      level: 2,
      sector: { x: 2, y: 2 },
      x: 5,
      y: 5,
      storage: [{ id: 'stimpack', count: 1 }]
    }
  };
  Game.items = {
    '10mm_pistol': { id: '10mm_pistol', name: '10mm Pistole', type: 'weapon', baseDmg: 12, cost: 50, desc: 'Pistole' },
    leather_armor: { id: 'leather_armor', name: 'Lederrüstung', type: 'body', def: 5, cost: 80, desc: 'Schutz' },
    stimpack: { id: 'stimpack', name: 'Stimpack', type: 'consumable', cost: 40, desc: 'Heilt TP' },
    scrap_metal: { id: 'scrap_metal', name: 'Altmetall', type: 'component', cost: 5, desc: 'Metall' },
    cloth: { id: 'cloth', name: 'Stoff', type: 'component', cost: 4, desc: 'Stoff' }
  };
  Game.recipes = [
    { id: 'craft_stimpack', out: 'stimpack', lvl: 1, type: 'med', req: { cloth: 1 } }
  ];
  Game.getCampStorage = () => Game.state.camp.storage;
  Game.getCampStorageUsed = () => 1;
  Game.getCampStorageSlots = () => 10;

  Engine._updateAtmosphere(Game, 0.5, { kind: 'clear' });
  assert.equal(Engine.celestialGroup.visible, true, 'Sonne ist tagsüber im 3D-Himmel sichtbar');
  assert.equal(Engine.celestialCore.material.color.getHex(), 0xfef08a, 'Tag-Himmelskörper ist goldene Ödland-Sonne');

  Engine._updateAtmosphere(Game, 0.02, { kind: 'clear' });
  assert.equal(Engine.celestialCore.material.color.getHex(), 0x86efac, 'Nacht-Himmelskörper wird grüner Atom-Vollmond');
  assert.equal(Engine.starField.visible, true, 'Nachthimmel aktiviert starField');

  Game.state.dungeonLevel = 1;
  Engine._updateAtmosphere(Game, 0.5, { kind: 'clear' });
  assert.equal(Engine.celestialGroup.visible, false, 'Im Dungeon wird der Himmelskörper ausgeblendet');

  // 2) Dungeon-Sporenpartikel
  Engine.fxGroup = new THREE.Group();
  Engine.qualityTier = 'medium';
  Engine._syncWeatherParticles({ kind: 'clear' }, 100, 'cave', true);
  assert.ok(Engine.entityCache.weatherKind.startsWith('spores:'), 'Dungeons spawnen schwebende 3D-Sporenpartikel');
  assert.equal(getWeatherParticleColor('spores'), 0x6ee7b7);

  // 3) UI-3D: Werkbank, Geisterstadt-Innenfokus, Lager-Schrank & Wiki-Item-Scanner
  const previewCalls = [];
  const sceneSyncCalls = [];
  World3D.isEnabled = () => true;
  World3D.ensureReadyForPreview = (el, itemDef) => {
    previewCalls.push({ elId: el?.id, itemId: itemDef?.id });
    return true;
  };
  World3D.ensureReadyForScene = () => true;
  World3D.syncScene = (kind, opts) => { sceneSyncCalls.push({ kind, ...opts }); };

  UI.els = UI.els || {};
  UI.els.view = document.getElementById('view-container');
  if (!UI.els.view) {
    UI.els.view = document.createElement('div');
    UI.els.view.id = 'view-container';
    document.body.appendChild(UI.els.view);
  }

  // Werkbank (create & mod)
  UI.renderCrafting('create');
  assert.ok(document.getElementById('crafting-3d-item-stage'), 'renderCrafting("create") erzeugt #crafting-3d-item-stage');
  assert.ok(previewCalls.some(c => c.elId === 'crafting-3d-item-stage' && c.itemId === 'stimpack'), 'renderCrafting("create") lädt erstes Bauplan-Item in 3D');

  UI.renderCrafting('mod');
  assert.ok(previewCalls.some(c => c.elId === 'crafting-3d-item-stage' && c.itemId === '10mm_pistol'), 'renderCrafting("mod") lädt erste moddbare Waffe in 3D');

  // Geisterstadt-Innenraum-Kamerafokus bei ghost_boss / ghost_scavenge
  Game.startGhostCityBoss = () => {};
  Game.lootGhostCityLocker = () => {};
  UI.openTownBuildingAction('ghost_boss', 'ghost_city');
  UI.openTownBuildingAction('ghost_scavenge', 'ghost_city');
  assert.ok(sceneSyncCalls.some(c => c.cityId === 'ghost_city' && c.subView === 'ghost_boss'), 'openTownBuildingAction("ghost_boss") synchronisiert Geisterstadt-Boss-Kamera');
  assert.ok(sceneSyncCalls.some(c => c.cityId === 'ghost_city' && c.subView === 'ghost_scavenge'), 'openTownBuildingAction("ghost_scavenge") synchronisiert Geisterstadt-Plünder-Kamera');

  // Lager-Truhe 3D-Scanner
  const campWrap = document.createElement('div');
  const campStorageView = document.createElement('div');
  campStorageView.id = 'camp-storage-view';
  const campStorageList = document.createElement('div');
  campStorageList.id = 'camp-storage-list';
  campStorageView.appendChild(campStorageList);
  campWrap.appendChild(campStorageView);
  UI.els.view.innerHTML = '';
  UI.els.view.appendChild(campWrap);
  UI.syncCamp3dStage = () => {};
  UI.renderCampStorage();
  assert.ok(document.getElementById('camp-3d-item-stage'), 'renderCampStorage erzeugt #camp-3d-item-stage');
  assert.ok(previewCalls.some(c => c.elId === 'camp-3d-item-stage' && c.itemId === 'stimpack'), 'renderCampStorage lädt erstes Truhen-Item in 3D');

  // Wiki-Item-3D-Scanner
  if (typeof UI.renderWiki === 'function') {
    UI.els.view.innerHTML = '<div id="wiki-content"></div>';
    UI.renderWiki('items');
    const itemBtn = UI.els.view.querySelector('.wiki-item-3d-btn');
    assert.ok(itemBtn && !itemBtn.classList.contains('hidden'), 'Wiki Items-Ansicht aktiviert .wiki-item-3d-btn im 3D-Modus');
    itemBtn.click();
    assert.ok(previewCalls.some(c => c.elId === 'wiki-item-3d-stage'), 'Klick auf Wiki-3D-Button startet 3D-Item-Scanner');
  }
});
