import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(import.meta.dirname, '..');

function setup(lvl = 1, options = null) {
  const ctx = loadBundle(join(ROOT, 'app.js'));
  const w = ctx.window;
  w.localStorage.clear();
  w.Game.initCanvas = () => {};
  w.Game.init(null, null, 0, 'AuditTester', options || { hardcoreMode: false });
  w.Game.state.lvl = lvl;
  w.UI.log = () => {};
  w.UI.error = () => {};
  w.UI.update = () => {};
  w.Game.saveGame = () => {};
  return {
    w,
    game: w.Game,
    combat: w.Combat,
    ui: w.UI,
    vats: w.VatsSystem,
    companions: w.CompanionSystem,
    weather: w.WorldWeather,
    armorSets: w.ArmorSets,
    bosses: w.DungeonBosses,
    apex: w.WastelandApex,
    close: () => ctx.window.close()
  };
}

test('Alle 52 Waffen besitzen einen spezifischen V.A.T.S.-Archetyp (kein generischer Fallback)', () => {
  const { game, vats, close } = setup(1);
  try {
    const weapons = Object.entries(game.items).filter(([, def]) => def && def.type === 'weapon');
    assert.equal(weapons.length, 52);
    const fallbacks = [];
    for (const [id, def] of weapons) {
      const cls = vats.getWeaponClass({ id, ...def });
      if (cls.archetype === 'ranged' || cls.archetype === 'melee') {
        fallbacks.push(`${id}:${cls.archetype}`);
      }
    }
    assert.deepEqual(fallbacks, [], `Generische Fallbacks gefunden: ${fallbacks.join(', ')}`);

    // Schlüsselwaffen aus dem Audit gezielt prüfen
    const sniperCls = vats.getWeaponClass({ id: 'sniper_rifle', ...game.items.sniper_rifle });
    assert.equal(sniperCls.archetype, 'sniper');
    assert.ok(sniperCls.baseArmorPierce >= 0.25);

    const overlordGaussCls = vats.getWeaponClass({ id: 'unique_overlord_gauss', ...game.items.unique_overlord_gauss });
    assert.equal(overlordGaussCls.archetype, 'sniper');
    assert.ok(overlordGaussCls.baseArmorPierce >= 0.50);

    const citadelCls = vats.getWeaponClass({ id: 'unique_citadel_fist', ...game.items.unique_citadel_fist });
    assert.equal(citadelCls.archetype, 'heavy_melee');
    assert.ok(citadelCls.baseArmorPierce >= 0.60);

    const clawCls = vats.getWeaponClass({ id: 'deathclaw_gauntlet', ...game.items.deathclaw_gauntlet });
    assert.equal(clawCls.archetype, 'blade');
    assert.ok(clawCls.baseArmorPierce >= 0.40);
  } finally {
    close();
  }
});

test('WorldWeather schützt in allen 3 Städten sowie mit T-51b Power Armor vor RAD-Sturm', () => {
  const { game, weather, close } = setup(1);
  try {
    game.state.dungeonLevel = 0;
    game.state.inCity = false;
    game.state.view = 'map';
    game.state.camp = null;
    game.state.equip = {};

    // Ungeschützt im offenen Ödland
    game.state.zone = 'Ödland (2,2)';
    assert.equal(weather._isSheltered(game.state), false);
    assert.equal(weather.getStormProtection(game.state).protected, false);

    // Alle 3 Städte über Zone-Namen oder inCity geschützt
    for (const z of ['Rusty Springs (1,1)', 'Oase Neu-Arroyo (3,4)', 'Stahl-Zitadelle (8,8)']) {
      game.state.zone = z;
      assert.equal(weather._isSheltered(game.state), true, `${z} muss vor RAD-Sturm schützen`);
    }

    // Power Rüstung T-51b schützt im offenen Ödland vor RAD-Sturm
    game.state.zone = 'Die Glühende See (5,5)';
    game.state.equip = { body: { id: 'power_armor_t51', ...game.items.power_armor_t51 } };
    const protT51 = weather.getStormProtection(game.state);
    assert.equal(protT51.protected, true);
  } finally {
    close();
  }
});

test('CompanionSystem Haltungen, Loyalität, Meisterquests & Folgeangriff-Kill funktionieren durchgängig', () => {
  const { game, combat, companions, close } = setup(1);
  try {
    companions.unlock('boone', true);
    assert.equal(companions.getActive(game.state)?.id, 'boone');

    // Späher erhöht Treffer & Krit
    companions.setStance('scout');
    assert.ok(companions.getHitBonus(game.state) >= 6);
    const critScout = companions.getCritBonus(game.state);
    assert.ok(critScout >= 9); // Boone + Späher (+4)

    // Defensiv reduziert Feindschaden (Stufe 1: 12%, Stufe 3: 18%)
    companions.setStance('defensive');
    assert.equal(companions.getDefenseReduction(game.state), 0.12);
    game.state.companions.xp.boone = 25;
    assert.equal(companions.getLoyaltyInfo('boone', game.state).level, 3);
    assert.equal(companions.getDefenseReduction(game.state), 0.18);

    // Meisterquest schaltet Mastery-Bonus frei
    companions.unlockMastery('boone');
    assert.equal(companions.hasMastery('boone', game.state), true);
    assert.equal(companions.getMasteryBonus('headshot_dmg_mult', game.state), 0.15);
    companions.setStance('scout');
    assert.ok(companions.getCritBonus(game.state) >= critScout + 8);

    // Folgeangriff im Kampf senkt HP und sammelt Assist-XP
    companions.setStance('offensive');
    const enemy = { id: 'raider', name: 'Raider', hp: 100, maxHp: 100, dmg: 10 };
    const res = companions.performFollowUp(enemy, combat);
    assert.ok(res && res.dmg >= 1);
    assert.equal(enemy.hp, 100 - res.dmg);
    assert.equal(game.state.companions.xp.boone, 26);
  } finally {
    close();
  }
});

test('ArmorSets (9 Sets), DungeonBosses Stufe III und WastelandApex sind konsistent', () => {
  const { game, armorSets, bosses, apex, close } = setup(1);
  try {
    assert.equal(armorSets.SETS.length, 9);
    game.state.equip = {
      body: { id: 'power_armor_t51', ...game.items.power_armor_t51 },
      head: { id: 'power_helm_t51', ...game.items.power_helm_t51 },
      arms: { id: 'power_arms_t51', ...game.items.power_arms_t51 },
      legs: { id: 'power_legs_t51', ...game.items.power_legs_t51 },
      feet: { id: 'power_boots_t51', ...game.items.power_boots_t51 }
    };
    const active = armorSets.getActiveSets(game.state);
    assert.equal(active.length, 1);
    assert.equal(active[0].id, 't51_power');
    assert.equal(active[0].bonus.DEF, 22);
    assert.equal(active[0].bonus.RAD_RESIST, 65);

    // DungeonBoss Stufe III für Militärbunker startet skalierten Boss
    game.state.lvl = 9;
    game.state.dungeonType = 'military';
    game.state.dungeonTier = 3;
    bosses.start();
    assert.ok(game.state.enemy);
    assert.match(game.state.enemy.name, /\[STUFE III\]/);
    assert.ok(game.state.enemy.drops.some(d => d.id === 'mod_cryo_coil'));
    assert.ok(game.state.enemy.drops.some(d => d.id === 'legendary_part'));

    // Apex-Bosse vergeben garantiert Modul + Bonusitem
    assert.equal(apex.BOSSES.length, 3);
    const invBefore = game.state.inventory.filter(i => i.id === 'legendary_part').reduce((s, i) => s + i.count, 0);
    apex.onBossDefeated({ apexId: 'apex_koloss', name: 'Wachbot-Koloss OMEGA' });
    const invAfter = game.state.inventory.filter(i => i.id === 'legendary_part').reduce((s, i) => s + i.count, 0);
    assert.equal(invAfter, invBefore + 1);
    assert.equal(game.state._apexKills.apex_koloss, 1);
  } finally {
    close();
  }
});

test('Start-Build-Grid nutzt 2-Spalten-Landscape und Hologramm unterstützt T-51b/Synth', () => {
  const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
  assert.match(html, /id="new-char-special-rows"[^>]*sm:grid-cols-2/);

  const viewsJs = readFileSync(join(ROOT, 'src', 'ui', 'ui_render_views.js'), 'utf8')
    + '\n' + readFileSync(join(ROOT, 'src', 'wiki', 'wiki_render.js'), 'utf8');
  assert.match(viewsJs, /power_armor_t51.*synth_armor|synth_armor.*power_armor_t51/);
});

test('Alle Sektorkarten-POIs und Tile-Symbole rendern fehlerfrei inkl. CRT-Plaketten & Türstatus', () => {
  const { game, w, close } = setup(1);
  try {
    const texts = [];
    const mockCtx = {
      fillStyle: '', strokeStyle: '', lineWidth: 1, font: '', textAlign: '', textBaseline: '',
      shadowBlur: 0, shadowColor: '', globalAlpha: 1,
      save() {}, restore() {}, translate() {}, rotate() {}, scale() {},
      beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, quadraticCurveTo() {},
      arc() {}, ellipse() {}, roundRect() {}, rect() {}, fill() {}, stroke() {},
      fillRect() {}, strokeRect() {}, setLineDash() {},
      measureText(t) { return { width: String(t || '').length * 6 }; },
      fillText(t) { texts.push(String(t)); },
      createRadialGradient() { return { addColorStop() {} }; }
    };

    const methods = [
      'drawVault', 'drawCity', 'drawOasis', 'drawCitadel', 'drawGhostTown',
      'drawMarket', 'drawCave', 'drawMilitary', 'drawRaider', 'drawTower', 'drawCaravan'
    ];
    for (const m of methods) {
      game[m](mockCtx, 10, 10, 1234);
    }

    // Tür-Status-Wechsel für gesicherte POIs prüfen (verschlossen vs. geöffnet)
    w.DoorSecurity.markUnlocked(game.state, 'market', false);
    w.DoorSecurity.markUnlocked(game.state, 'military', false);
    w.DoorSecurity.markUnlocked(game.state, 'raider', false);
    w.DoorSecurity.markUnlocked(game.state, 'tower', false);
    game.drawMarket(mockCtx, 12, 12, 5678);
    game.drawMilitary(mockCtx, 14, 14, 5678);
    game.drawRaider(mockCtx, 16, 16, 5678);
    game.drawTower(mockCtx, 18, 18, 5678);

    // Wasserquellen & interaktive Kacheln
    game.drawWaterSource(mockCtx, 5, 5, 'b');
    game.drawWaterSource(mockCtx, 6, 6, 'p');
    for (const tile of ['X', 'B', 'v', 'E', '!', 'P', 'R', 'S', 'H']) {
      game.drawTile(mockCtx, 8, 8, tile);
    }

    for (const label of ['VAULT 101', 'RUSTY SPRINGS', 'OASE NEU-ARROYO', 'STAHL-ZITADELLE', 'GEISTERSTADT', 'SUPER DUPER', 'HÖHLE', 'BUNKER', 'RAIDER', 'FUNKTURM', 'KARAWANE']) {
      assert.ok(texts.includes(label), `POI-Plakette "${label}" muss gezeichnet werden`);
    }
  } finally {
    close();
  }
});
