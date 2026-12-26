import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {JSDOM} from 'jsdom';

const ROOT = path.resolve(import.meta.dirname, '..');

function makeCanvasStub(canvasEl) {
  const noop = () => {};
  return {
    canvas: canvasEl,
    fillStyle: '#000',
    strokeStyle: '#39ff14',
    lineWidth: 1,
    font: '10px monospace',
    textAlign: 'left',
    textBaseline: 'top',
    globalAlpha: 1,
    fillRect: noop,
    strokeRect: noop,
    clearRect: noop,
    beginPath: noop,
    closePath: noop,
    moveTo: noop,
    lineTo: noop,
    arc: noop,
    ellipse: noop,
    fill: noop,
    stroke: noop,
    fillText: noop,
    strokeText: noop,
    measureText: () => ({width: 10}),
    save: noop,
    restore: noop,
    translate: noop,
    scale: noop,
    rotate: noop,
    setTransform: noop,
    drawImage: noop,
    createImageData: (w, h) => ({data: new Uint8ClampedArray(w * h * 4), width: w, height: h}),
    getImageData: (x, y, w, h) => ({data: new Uint8ClampedArray(w * h * 4), width: w, height: h}),
    putImageData: noop,
  };
}

function loadAppWindow() {
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const dom = new JSDOM(html, {
    url: 'https://0815games.github.io/PipBoy3000/',
    runScripts: 'outside-only',
    pretendToBeVisual: true,
  });
  const w = dom.window;
  w.HTMLCanvasElement.prototype.getContext = function() {
    return makeCanvasStub(this);
  };
  w.requestAnimationFrame = () => 0;
  w.cancelAnimationFrame = () => {};
  w.ResizeObserver = class {
    observe() {}
    disconnect() {}
  };
  w.PipDialog = {
    info: async () => true,
    confirm: async () => true,
    alert: async () => true,
  };
  w.Network = {active: false, otherPlayers: {}, myDisplayName: 'HUGO'};
  w.eval(fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8'));
  for (const chunk of ['views_town.js', 'views_combat.js', 'views_social.js']) {
    w.eval(fs.readFileSync(path.join(ROOT, chunk), 'utf8'));
  }
  w.UI.init();
  w.Game.init(null, 0, 'HUGO');
  return {dom, w};
}

function closeAppWindow(dom) {
  const w = dom.window;
  if (w.UI && w.UI.updateUI && typeof w.UI.updateUI.stop === 'function') w.UI.updateUI.stop();
  if (w.UI && typeof w.UI.stoppeAfkSchutz === 'function') w.UI.stoppeAfkSchutz();
  if (w.UI && w.UI._questTrackerTimer) {
    w.clearTimeout(w.UI._questTrackerTimer);
    w.UI._questTrackerTimer = null;
  }
  if (w.Game) {
    if (w.Game._resizeTimer) {
      w.clearTimeout(w.Game._resizeTimer);
      w.Game._resizeTimer = null;
    }
    w.Game.ctx = null;
    w.Game.cacheCanvas = null;
    if (w.Game.state) w.Game.state.view = 'closed';
  }
  dom.window.close();
}

test('v15.00 Content & Icons: alle neuen Waffen, Rüstungen, Materialien, Mods, Rezepte und PNG-Icons existieren', () => {
  const {dom, w} = loadAppWindow();
  try {
    const items = w.Game.items;
    const iconSet = new Set(w.GameData.itemBilder);
    const expectedNewIds = [
      'backpack_expedition',
      'aluminum', 'copper', 'ceramic', 'ballistic_fiber', 'gold_circuit', 'ultracite',
      'tire_iron', 'combat_axe', 'shishkebab', 'plasma_blade', 'chainsaw',
      'pipe_revolver', 'carbine_10mm', 'lever_rifle', 'riot_shotgun', 'lmg_308',
      'laser_scatter', 'cryo_pistol', 'plasma_caster', 'gatling_laser', 'gauss_rifle',
      'ranger_coat', 'ranger_helmet', 'ranger_gloves', 'ranger_boots',
      'synth_arms', 'synth_legs',
      'power_armor_t51', 'power_helm_t51', 'power_arms_t51', 'power_legs_t51', 'power_boots_t51',
      'vault_armored_suit',
      'mod_bayonet', 'mod_hair_trigger', 'mod_ultracite_receiver', 'mod_beam_splitter', 'mod_kinetic_core',
      'armor_mod_ballistic', 'armor_mod_rad_scrubber', 'armor_mod_jet_thruster', 'armor_mod_ultracite_plate',
    ];
    for (const id of expectedNewIds) {
      assert.ok(items[id], `Neues Item fehlt: ${id}`);
      assert.ok(iconSet.has(id), `itemBilder-Eintrag fehlt für ${id}`);
      const iconPath = path.join('img', 'items', `${id}.png`);
      assert.ok(fs.existsSync(path.join(ROOT, iconPath)), `PNG fehlt auf Platte: ${iconPath}`);
    }

    const recipeIds = new Set(w.Game.recipes.map(r => r.id));
    for (const rId of [
      'craft_bp_expedition', 'craft_mod_beam_splitter', 'craft_mod_kinetic_core', 'craft_mod_ultracite_receiver',
      'craft_armor_mod_ballistic', 'craft_armor_mod_rad_scrubber', 'craft_armor_mod_jet_thruster', 'craft_armor_mod_ultracite_plate',
    ]) {
      assert.ok(recipeIds.has(rId), `Rezept fehlt: ${rId}`);
    }

    assert.ok(w.Game.monsters.superMutant.drops.some(d => d.id === 'aluminum'));
    assert.ok(w.Game.monsters.deathclaw.drops.some(d => d.id === 'ultracite'));
    assert.ok(w.Game.monsters.sentryBot.drops.some(d => d.id === 'gold_circuit'));
  } finally {
    closeAppWindow(dom);
  }
});

test('v15.00 Inventar-Gruppierung, Filter-Tabs & Sortierung in Hauptansicht', () => {
  const {dom, w} = loadAppWindow();
  try {
    w.Game.state.inventory = [
      {id: 'laser_pistol', count: 1, upgradeLevel: 2},
      {id: 'ranger_coat', count: 1, upgradeLevel: 1},
      {id: 'ammo_10mm', count: 24},
      {id: 'mod_hair_trigger', count: 1},
      {id: 'armor_mod_ballistic', count: 1},
      {id: 'aluminum', count: 5},
      {id: 'stimpack', count: 3},
      {id: 'mutfruit', count: 2},
      {id: 'junk_metal', count: 4},
    ];
    w.Game.state.maxSlots = 30;
    const invHtml = fs.readFileSync(path.join(ROOT, 'templates/inventory.html'), 'utf8');
    w.document.getElementById('view-container').innerHTML = invHtml;

    assert.equal(w.UI.INV_SECTIONS.length, 10);
    assert.equal(w.UI.INV_FILTERS.length, 9);
    assert.equal(w.document.querySelectorAll('#inv-sort-select option').length, 4);

    w.UI.setInvFilter('all');
    w.UI.renderInventory();
    const listText = w.document.getElementById('inventory-list').textContent;
    assert.match(listText, /WAFFEN/);
    assert.match(listText, /RÜSTUNG/);
    assert.match(listText, /MUNITION/);
    assert.match(listText, /MODIFIKATIONEN/);
    assert.match(listText, /MATERIALIEN/);
    assert.match(listText, /MEDIZIN/);
    assert.match(listText, /\+2/);

    w.UI.setInvFilter('mods');
    const modsText = w.document.getElementById('inventory-list').textContent;
    assert.match(modsText, /FEINABZUG/i);
    assert.match(modsText, /BALLISTIK-GEWEBE/i);
    assert.doesNotMatch(modsText, /STIMPACK/i);

    w.UI.setInvFilter('all');
    w.UI.setInvSort('name');
    assert.equal(w.UI.invSort, 'name');
  } finally {
    closeAppWindow(dom);
  }
});

test('v15.00 EquipmentUpgrade (+1..+5), erweitertes Modding (4 Waffen- / 3 Rüstungs-Mods) & Sets', () => {
  const {dom, w} = loadAppWindow();
  try {
    assert.equal(w.WeaponMods.MAX_MODS, 4);
    assert.equal(w.ArmorMods.MAX_MODS, 3);
    assert.equal(w.EquipmentUpgrade.MAX_LEVEL, 5);
    assert.ok(w.ArmorSets.SETS.find(s => s.id === 'ranger'), 'Ranger-Set fehlt');
    assert.ok(w.ArmorSets.SETS.find(s => s.id === 'synth'), 'Synth-Set fehlt');
    assert.ok(w.ArmorSets.SETS.find(s => s.id === 't51_power'), 'T-51-Power-Set fehlt');

    w.Game.state.caps = 5000;
    w.Game.state.inventory = [
      {id: 'junk_metal', count: 30},
      {id: 'screws', count: 30},
      {id: 'aluminum', count: 30},
      {id: 'adhesive', count: 30},
      {id: 'titanium', count: 30},
      {id: 'copper', count: 30},
      {id: 'circuit', count: 30},
      {id: 'ballistic_fiber', count: 30},
      {id: 'ceramic', count: 30},
      {id: 'gold_circuit', count: 30},
      {id: 'ultracite', count: 30},
      {id: 'mod_scope', count: 1},
      {id: 'mod_overcharge_coil', count: 1},
      {id: 'mod_heavy_barrel', count: 1},
      {id: 'mod_hair_trigger', count: 1},
      {id: 'armor_mod_lead', count: 1},
      {id: 'armor_mod_titanium', count: 1},
      {id: 'armor_mod_rad_scrubber', count: 1},
    ];
    w.Game.state.equip.weapon = {id: 'gauss_rifle', name: 'Gauss-Gewehr', type: 'weapon', baseDmg: 68, usesAmmo: true, ammoType: 'ammo_cell', ammoCost: 2};
    w.Game.state.equip.body = {id: 'ranger_coat', name: 'Ranger-Staubmantel', type: 'body', def: 14};
    w.Game.state.equip.back = {id: 'backpack_expedition', name: 'Expeditions-Rucksack', type: 'back', bonus: {slots: 6}};

    for (let i = 0; i < 5; i++) {
      const ok = w.EquipmentUpgrade.upgrade('equip', 'weapon');
      assert.equal(ok, true, `Waffen-Upgrade ${i + 1} fehlgeschlagen`);
    }
    const maxWpn = w.EquipmentUpgrade.upgrade('equip', 'weapon');
    assert.equal(maxWpn, false);
    assert.equal(w.Game.state.equip.weapon.upgradeLevel, 5);
    assert.ok(w.Game.state.equip.weapon.props.upgradeDmgMult > 1.5);

    for (const modId of ['mod_scope', 'mod_overcharge_coil', 'mod_heavy_barrel', 'mod_hair_trigger']) {
      const modIdx = w.Game.state.inventory.findIndex(e => e.id === modId);
      assert.ok(modIdx >= 0, `Mod ${modId} fehlt im Inventar`);
      const mOk = w.WeaponMods.installMod('equip', 'weapon', modIdx);
      assert.equal(mOk, true, `Waffen-Mod ${modId} fehlgeschlagen`);
    }
    assert.equal(Object.keys(w.Game.state.equip.weapon.mods).length, 4);
    assert.ok(w.Game.state.equip.weapon.props.modSynergy, '4er-Synergiebonus nicht aktiv');

    assert.equal(w.EquipmentUpgrade.upgrade('equip', 'body'), true);
    assert.equal(w.EquipmentUpgrade.upgrade('equip', 'body'), true);
    assert.equal(w.Game.equipDef(), 14 + 4);
    for (const aMod of ['armor_mod_lead', 'armor_mod_titanium', 'armor_mod_rad_scrubber']) {
      const modIdx = w.Game.state.inventory.findIndex(e => e.id === aMod);
      assert.ok(modIdx >= 0, `Rüstungs-Mod ${aMod} fehlt im Inventar`);
      const aOk = w.ArmorMods.installMod('equip', 'body', modIdx);
      assert.equal(aOk, true, `Rüstungs-Mod ${aMod} fehlgeschlagen`);
    }
    assert.equal(Object.keys(w.Game.state.equip.body.mods).length, 3);

    const slotsBefore = w.Game.getMaxSlots();
    assert.equal(w.EquipmentUpgrade.upgrade('equip', 'back'), true);
    assert.equal(w.Game.getMaxSlots(), slotsBefore + 2);

    const wpnStats = w.Combat.getWeaponStats(w.Game.state.equip.weapon);
    assert.ok(wpnStats.dmg > 68, 'Waffen-Upgrade erhöht Kampfschaden');
    assert.equal(w.VatsSystem.getWeaponClass({id: 'gauss_rifle'}).archetype, 'sniper');
    assert.equal(w.VatsSystem.getWeaponClass({id: 'shishkebab'}).isRanged, false);
  } finally {
    closeAppWindow(dom);
  }
});

test('v15.00 Werkbank-UI, Shop-Kategorien und 4-stelliges Versionsschema', () => {
  const {dom, w} = loadAppWindow();
  try {
    w.Game.state.caps = 999;
    w.Game.state.shop = {
      stock: {
        armor_mod_lead: 1,
        aluminum: 2,
        stimpack: 2,
      },
      lastRestockDay: 1,
    };
    const shopContainer = w.document.createElement('div');
    w.UI.renderShopBuy(shopContainer);
    assert.match(shopContainer.textContent, /RÜSTUNGS-MODS/);
    assert.match(shopContainer.textContent, /MATERIAL/);

    w.Game.state.equip.weapon = {id: 'laser_pistol', name: 'Laserpistole', type: 'weapon', baseDmg: 22};
    w.Game.state.view = 'crafting';
    w.UI.renderCrafting('mod');
    const wbText = w.document.getElementById('view-container').textContent;
    assert.match(wbText, /WAFFEN-MODDING & UPGRADES/);
    assert.match(wbText, /UPGRADE \+0 → \+1/);
    assert.match(wbText, /bis 4 Mods/);
    assert.match(wbText, /bis 3 Mods/);

    assert.ok(w.GameData.RELEASED_PATCHES.some(p => p.version === '15.00'));
    assert.match(w.GameData.RELEASED_PATCHES[0].version, /^\d+\.\d{2}$/);
  } finally {
    closeAppWindow(dom);
  }
});
