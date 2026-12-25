import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function setupDom(html = '<div id="view-container"></div><div id="hud-quickbar"></div><div id="inventory-list"></div>') {
  const dom = loadBundle(join(ROOT, 'app.js'));
  const w = dom.window;
  w.localStorage.clear();
  w.document.body.innerHTML = html;
  w.Game.initCanvas = () => {};
  w.Game.initCache = () => {};
  w.Game.renderStaticMap = () => {};
  w.Game.draw = () => {};
  w.Game.saveGame = () => {};
  w.UI.log = () => {};
  w.UI.showToast = () => {};
  w.UI.showCombatEffect = () => {};
  w.UI.update = () => {};
  return { w, dom };
}

test('v15.68: SpecialAmmo Bauplan-Jagd, Werkbank-UI & Craften', () => {
  const { w, dom } = setupDom();
  try {
    const { Game, UI, SpecialAmmo, TerrainSystem } = w;
    assert.ok(SpecialAmmo, 'window.SpecialAmmo existiert');
    Game.init(null, null, 0, 'Tüftler', { hardcoreMode: false });
    Game.state.lvl = 5;
    Game.state.inventory = [
      { id: 'junk_metal', count: 4 },
      { id: 'gunpowder', count: 4 },
      { id: 'screws', count: 2 },
      { id: 'circuit', count: 2 },
      { id: 'copper', count: 2 },
      { id: 'ammo_cell', count: 10 },
      { id: 'oil', count: 2 },
      { id: 'adhesive', count: 2 }
    ];

    assert.equal(SpecialAmmo.isUnlocked(Game.state, 'ap'), true, 'AP standardmäßig freigeschaltet');
    assert.equal(SpecialAmmo.isUnlocked(Game.state, 'emp'), false, 'EMP initial gesperrt');
    assert.equal(SpecialAmmo.isUnlocked(Game.state, 'incendiary'), false, 'Brand initial gesperrt');

    UI.renderCrafting('create');
    const card1 = w.document.getElementById('workbench-special-ammo-card');
    assert.ok(card1, '#workbench-special-ammo-card wird gerendert');
    assert.match(card1.textContent, /BAUPLAN-JAGD/);

    assert.equal(Game.craftSpecialAmmo('ap'), true, 'AP-Munition wird gefertigt');
    assert.equal(SpecialAmmo.getCount(Game.state, 'ap'), 10);

    // Plasma-Relais schaltet EMP-Bauplan frei
    const sk = `${Game.state.sector.x},${Game.state.sector.y}`;
    Game.state.sectorTerrainEvents = { [sk]: [{ id: 'ev_pr', type: 'plasma_relay', x: 10, y: 10, triggered: false }] };
    Game.state.player = { x: 10, y: 10, rot: 0 };
    TerrainSystem.triggerEventAt(Game, 10, 10);
    assert.equal(SpecialAmmo.isUnlocked(Game.state, 'emp'), true, 'Plasma-Relais schaltet EMP-Bauplan frei');
    assert.equal(Game.craftSpecialAmmo('emp'), true, 'EMP-Munition kann nach Bauplan-Fund gefertigt werden');
    assert.equal(SpecialAmmo.getCount(Game.state, 'emp'), 8);

    // Brand-Bauplan über Tresor/Unlock
    const res = SpecialAmmo.unlockBlueprint(Game.state, 'incendiary', 'Tresor-Truhe');
    assert.equal(res.unlockedNow, true);
    assert.equal(Game.craftSpecialAmmo('incendiary'), true);
    assert.equal(SpecialAmmo.getCount(Game.state, 'incendiary'), 8);
  } finally {
    dom.window.close();
  }
});

test('v15.68: Spezial-Munition im V.A.T.S. (AP Rüstungsdurchschlag, Brand-DoT & EMP vs Robot)', () => {
  const { w, dom } = setupDom(`
    <div id="view-container">
      <div data-vats-root="1">
        <div><div id="enemy-name"></div></div>
        <div><div id="enemy-hp-bar"></div></div>
        <div id="vats-targets-container"></div>
        <div id="vats-tactical-bar"></div>
        <div id="vats-debuffs-bar"></div>
      </div>
    </div>
  `);
  try {
    const { Game, Combat, SpecialAmmo, UI } = w;
    Game.init(null, null, 0, 'Schütze', { hardcoreMode: false });
    Game.state.lvl = 6;
    Game.state.equip.weapon = { id: 'pistol_10mm', name: '10mm Pistole', type: 'weapon', baseDmg: 20, ammoType: 'ammo_10mm' };
    Game.state.inventory = [{ id: 'ammo_10mm', count: 30 }];
    Game.state.specialAmmo = { ap: 5, emp: 5, incendiary: 5 };
    Game.state.unlockedSpecialAmmo = ['emp', 'incendiary'];
    Combat.setSpecialAmmo('incendiary');

    Combat.start({ id: 'sentryBot', name: 'Wachbot', hp: 300, maxHp: 300, dmg: 10, armor: 0.4 });
    UI.updateVatsStatusBars(Combat.enemy);
    const tacBar = w.document.getElementById('vats-tactical-bar');
    assert.ok(tacBar.querySelector('[data-special-ammo="ap"]'), 'AP-Chip im V.A.T.S. sichtbar');
    assert.ok(tacBar.querySelector('[data-special-ammo="emp"]'), 'EMP-Chip im V.A.T.S. sichtbar');
    assert.ok(tacBar.querySelector('[data-special-ammo="incendiary"]'), 'BRAND-Chip im V.A.T.S. sichtbar');

    // Garantierten Treffer erzwingen und Brand-Schuss testen
    const origRand = w.Math.random;
    w.Math.random = () => 0.0;
    try {
      Combat.playerAttack(0);
      assert.equal(SpecialAmmo.getCount(Game.state, 'incendiary'), 4, '1 Brand-Geschoss verbraucht');
      assert.equal(Combat.enemy._vatsDebuffs.burnTurns, 2, 'Brand-Debuff aktiv');
      const hpAfterShot = Combat.enemy.hp;
      Combat.enemyTurn();
      assert.ok(Combat.enemy.hp <= hpAfterShot - 10, 'Brandschaden (10 TP) wirkt im enemyTurn');
    } finally {
      w.Math.random = origRand;
    }
  } finally {
    dom.window.close();
  }
});

test('v15.68: FlashlightSystem UV-Scanner (Stufe 3-4) & Quickbar-Waffenwechsel', () => {
  const { w, dom } = setupDom();
  try {
    const { Game, UI, FlashlightSystem } = w;
    Game.init(null, null, 0, 'Späher', { hardcoreMode: false });
    Game.state.flashlightLevel = 2;
    assert.equal(FlashlightSystem.isUvUnlocked(Game.state), false);
    assert.equal(FlashlightSystem.toggleUvScanner(Game.state, Game), false);

    Game.state.flashlightLevel = 3;
    assert.equal(FlashlightSystem.isUvUnlocked(Game.state), true);
    Game.state.player = { x: 10, y: 10, rot: 0 };
    Game.state.hiddenItems = { '12,11': 'screws', '30,30': 'copper' };
    const sk2 = `${Game.state.sector.x},${Game.state.sector.y}`;
    Game.state.sectorTerrainEvents = {
      [sk2]: [
        { id: 'c1', type: 'buried_cache', x: 11, y: 12, triggered: false },
        { id: 't1', type: 'toxic_barrel', x: 10, y: 13, triggered: false }
      ]
    };

    assert.equal(FlashlightSystem.toggleUvScanner(Game.state, Game), true);
    assert.equal(FlashlightSystem.isUvActive(Game.state), true);
    const scan = FlashlightSystem.scanHiddenNear(Game.state);
    assert.equal(scan.radius, 5);
    assert.equal(scan.hiddenItems.length, 1, 'Nahes verstecktes Item im UV-Radius');
    assert.equal(scan.caches.length, 1, 'Versteck im UV-Radius');
    assert.equal(scan.traps.length, 1, 'Fass/Falle im UV-Radius');

    // Quickbar mit UV + schnellem Waffenwechsel testen
    Game.state.equip.weapon = { id: 'fists', name: 'Fäuste', type: 'weapon', baseDmg: 2 };
    Game.state.inventory = [{ id: 'knife', count: 1 }];
    UI.updateQuickbar();
    const qb = w.document.getElementById('hud-quickbar');
    assert.ok(qb.querySelector('[data-quickbar-uv="1"]'), 'UV-Toggle in Schnellleiste sichtbar');
    const wpnBtn = qb.querySelector('[data-quickbar-weapon="1"]');
    assert.ok(wpnBtn && !wpnBtn.disabled, 'Schnellwechsel-Waffenbutton aktiv');
    assert.equal(UI.cycleQuickWeapon(), true);
    assert.equal(Game.state.equip.weapon.id, 'knife', 'Waffe per Quickbar gewechselt');

    const renderSrc = readFileSync(join(ROOT, 'src/game/game_render.js'), 'utf8');
    const stageSrc = readFileSync(join(ROOT, 'src/game/world3d/overworld_stage.js'), 'utf8');
    assert.match(renderSrc, /isUvActive/);
    assert.match(stageSrc, /0xc084fc/);
  } finally {
    dom.window.close();
  }
});
