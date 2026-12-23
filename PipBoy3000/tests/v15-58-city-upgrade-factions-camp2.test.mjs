import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';
import { buildCampSceneContent, buildTownSceneContent, buildTownWalkableProps } from '../src/game/world3d/scenes_diorama.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function setup() {
  const dom = loadBundle(join(ROOT, 'app.js'));
  const w = dom.window;
  w.localStorage.clear();
  w.Game.initCanvas = () => {};
  w.Game.initCache = () => {};
  w.Game.renderStaticMap = () => {};
  w.Game.init(null, null, 0, 'TestRunner', { hardcoreMode: false });
  w.UI.log = () => {};
  w.UI.showToast = () => {};
  w.UI.update = () => {};
  w.UI.switchView = () => Promise.resolve();
  w.Game.saveGame = () => {};
  if (!w.document.getElementById('view-container')) {
    const vc = w.document.createElement('div');
    vc.id = 'view-container';
    w.document.body.appendChild(vc);
  }
  return { w, g: w.Game, dom };
}

test('v15.58: Camp 2.0 — Bastion-Ausbau bis Level 15, Module, RAD-Wäscher, Wachturm & Werkbank', () => {
  const { w, g, dom } = setup();
  try {
    assert.equal(w.CampModules.MAX_LEVEL, 15);
    const tier15 = w.CampModules.getTierInfo(15);
    assert.equal(tier15.title, 'Ödland-Zitadelle');
    assert.equal(tier15.storageSlots, 80);
    assert.equal(tier15.radCleanse, 10);
    assert.equal(tier15.unlockedModules.length, 4);

    // Camp bei Level 10 starten & bis Level 15 hochstufen
    g.state.sector = { x: 4, y: 4 };
    g.state.player = { x: 20, y: 20, rot: 0 };
    g.state.camp = { sector: { x: 4, y: 4 }, x: 20, y: 20, level: 10, storage: [] };
    g.state.inventory = [
      { id: 'titanium', count: 10 },
      { id: 'copper', count: 10 },
      { id: 'gold_circuit', count: 10 },
      { id: 'ballistic_fiber', count: 10 },
      { id: 'fusion_core', count: 5 },
      { id: 'meat_gecko', count: 2 }
    ];

    for (let target = 11; target <= 15; target++) {
      g.upgradeCamp();
      assert.equal(g.state.camp.level, target, `Camp steigt auf Stufe ${target}`);
    }
    // Cap bei 15
    g.upgradeCamp();
    assert.equal(g.state.camp.level, 15, 'Camp bleibt bei Maximalstufe 15');
    assert.equal(g.getCampStorageSlots(), 80);

    // RAD-Wäscher im Camp Lv 15 reinigt RAD beim Schlafen
    g.state.rads = 25;
    g.state.hp = 40;
    const preview = g.campSchlafVorschau();
    assert.equal(preview.cleanse, 10);
    assert.ok(preview.radDanach < 25, 'Schlafvorschau berücksichtigt RAD-Wäscher-Reinigung');
    g.restInCamp();
    assert.ok(g.state.rads < 25, 'restInCamp senkt RAD durch den RAD-Wäscher');

    // Werkbank-Bonus beim Kochen ab Lv 11 (+1 Portion)
    const cookRes = g.cookRecipe('cook_gecko', { roll: 0.99 });
    assert.equal(cookRes.ok, true);
    assert.equal(cookRes.count, 2, 'Bastion-Werkbank liefert +1 Bonus-Portion beim Kochen');

    // Automatik-Wachturm ab Lv 13 im Kampf nahe des Lagers
    assert.equal(w.CampModules.isTurretActiveNearPlayer(g.state), true);
    w.Combat.start('molerat');
    assert.equal(w.Combat.campTurretBonus, true, 'Lager-Wachturm aktiviert Kampf-Unterstützung');
    const baseHit = w.Combat.calculateHitChance(0);
    assert.ok(baseHit >= 65, 'Wachturm erhöht V.A.T.S.-Trefferchance');
  } finally {
    dom.window.close();
  }
});

test('v15.58: Stadt-Ausbau & Fraktionen (Stufe 1..3, Handelsbonus & UI)', () => {
  const { w, g, dom } = setup();
  try {
    const rep = w.CityReputation;
    assert.equal(rep.getFactionProfile('rusty_springs').name, 'Karawanen-Gilde');
    assert.equal(rep.getFactionProfile('new_arroyo').name, 'Oasen-Zirkel');
    assert.equal(rep.getFactionProfile('steel_citadel').name, 'Stählerne Bastion');

    g.state.currentCityId = 'new_arroyo';
    g.state.caps = 1000;
    g.state.inventory = [
      { id: 'junk_metal', count: 10 },
      { id: 'adhesive', count: 10 },
      { id: 'circuit', count: 10 },
      { id: 'pistol_10mm', count: 2 }
    ];

    // Ohne genug Ruf gesperrt
    assert.equal(rep.canUpgradeCity(g.state, 'new_arroyo').ok, false);
    rep.add(g.state, 'new_arroyo', 110, 'Test');

    assert.equal(rep.upgradeCity(g.state, 'new_arroyo'), true);
    assert.equal(rep.getUpgradeLevel(g.state, 'new_arroyo'), 1);
    assert.equal(rep.upgradeCity(g.state, 'new_arroyo'), true);
    assert.equal(rep.getUpgradeLevel(g.state, 'new_arroyo'), 2);
    assert.equal(rep.upgradeCity(g.state, 'new_arroyo'), true);
    assert.equal(rep.getUpgradeLevel(g.state, 'new_arroyo'), 3);
    assert.equal(rep.getSellBonusFactor(g.state, 'new_arroyo'), 1.20);

    // UI rendert Fraktion & Ausbaustatus
    w.UI.renderCity('new_arroyo');
    const bar = dom.window.document.getElementById('city-faction-upgrade-bar');
    assert.ok(bar, 'Stadt-UI zeigt Fraktions-Ausbauleiste');
    assert.match(bar.textContent, /Oasen-Zirkel.*Stufe 3\/3/);
  } finally {
    dom.window.close();
  }
});

test('v15.58: 3D-Bühnen zeigen Camp 2.0 (Lv 15) & Stadt-Ausbau (Stufe 3)', () => {
  const { w, g, dom } = setup();
  try {
    // 1. Camp 3D Diorama Lv 1 vs Lv 15
    const root1 = new THREE.Group();
    const anim1 = buildCampSceneContent(root1, { campLevel: 1, biome: 'wasteland' }, null);
    const root15 = new THREE.Group();
    const anim15 = buildCampSceneContent(root15, { campLevel: 15, biome: 'wasteland' }, null);
    assert.ok(root15.children.length > root1.children.length + 5, 'Lv 15 Camp-Diorama fügt Bastion-Wände, Wäscher, Turm & Funkbake hinzu');
    assert.ok(anim15.beacons.length >= 2 && anim1.beacons.length === 0, 'Lv 15 Camp-Diorama animiert RAD-Wäscher- & Funkbaken-Kristalle');

    // 2. Town 3D Diorama & begehbare 3D-Stadt Stufe 0 vs Stufe 3
    const town0 = new THREE.Group();
    buildTownSceneContent(town0, { cityId: 'steel_citadel', subView: 'city', cityUpgradeLvl: 0 }, null);
    const town3 = new THREE.Group();
    const animTown3 = buildTownSceneContent(town3, { cityId: 'steel_citadel', subView: 'city', cityUpgradeLvl: 3 }, null);
    assert.ok(town3.children.length > town0.children.length, 'Ausgebaute 3D-Stadt (Stufe 3) baut Banner, Pavillon & Monument');
    assert.ok(animTown3.banners.length >= 2 && animTown3.beacons.length >= 1, 'Ausgebaute 3D-Stadt animiert Banner & Monument');

    // Walkable TownHub props
    w.TownHub.enterHub(g, 'rusty_springs', { keepSavedPos: true });
    g.state.cityUpgrades = { rusty_springs: 3 };
    const staticG = new THREE.Group();
    const cache = { cityRings: [], cityRadars: [] };
    buildTownWalkableProps(staticG, cache, g.state, 50, 50);
    const hasMonument = cache.cityRings.some(r => r && r.baseY === 3.25);
    assert.equal(hasMonument, true, 'Begehbare 3D-Stadt enthält rotierendes Fraktions-Monument bei Ausbau Stufe 3');
  } finally {
    dom.window.close();
  }
});
