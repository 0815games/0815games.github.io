import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_JS = join(ROOT, 'app.js');

function bootGame(name = 'VetTester') {
  const { window, dom } = loadBundle(APP_JS);
  window.localStorage.clear();
  window.Game.initCanvas = () => {};
  window.Game.initCache = () => {};
  window.Game.renderStaticMap = () => {};
  window.Game.drawMap = () => {};
  window.Game.saveGame = () => {};
  window.UI.log = () => {};
  window.UI.drawVaultBoy = () => {};
  window.Game.init(null, null, 0, name);
  return { window, dom, Game: window.Game, UI: window.UI };
}

test('v15.75: VeteranPrestige Modifikatoren, Freischaltung, Baupläne & Carry-Over in NG+ I..II', () => {
  const { window, dom, Game } = bootGame('VetTester');
  try {
    const VP = window.VeteranPrestige;
    assert.ok(VP, 'window.VeteranPrestige existiert');
    assert.equal(VP.getTier(Game.state), 0);
    assert.equal(VP.isEligible(Game.state), false, 'Frischer Lv1-Char darf noch kein NG+ starten');
    assert.equal(VP.startNewGamePlus(Game).ok, false);

    // Ueber Stufe 10 oder Kampagnen-Finale freigeschaltet
    Game.state.lvl = 10;
    Game.state.caps = 987;
    Game.state.stats.STR = 9;
    Game.state.perks = { toughness: 2 };
    Game.state.bestiary = { radroach: 12 };
    Game.state.companions = ['rex'];
    Game.state.activeCompanion = 'rex';
    Game.addToInventory('stimpack', 5);
    Game.addToInventory('q_key_card', 1); // Quest-Item darf nicht uebernommen werden
    const oldSeed = Game.state.worldSeed;

    assert.equal(VP.isEligible(Game.state), true);
    const res1 = VP.startNewGamePlus(Game);
    assert.equal(res1.ok, true, 'NG+ I startet erfolgreich');
    assert.equal(res1.tier, 1);
    assert.equal(res1.roman, 'I');
    assert.equal(VP.getTier(Game.state), 1);
    assert.notEqual(Game.state.worldSeed, oldSeed, 'Neue Welt-Seed generiert');

    // Carry-Over pruefen
    assert.equal(Game.state.lvl, 10);
    assert.equal(Game.state.caps, 987);
    assert.equal(Game.state.stats.STR, 9);
    assert.equal(Game.state.perks.toughness, 2);
    assert.equal(Game.state.bestiary.radroach, 12);
    assert.equal(Game.state.activeCompanion, 'rex');
    assert.ok(Game.state.inventory.some(i => i.id === 'stimpack' && i.count >= 5), 'Inventar uebernommen');
    assert.equal(Game.state.inventory.some(i => i.id === 'q_key_card'), false, 'Quest-Items entfernt');
    assert.equal(Game.state.completedQuests.length, 0, 'Quests fuer neuen Lauf zurueckgesetzt');

    // Veteran-Rezepte freigeschaltet
    for (const rid of VP.VETERAN_RECIPES) {
      assert.ok(Game.state.knownRecipes.includes(rid), `Veteranen-Rezept ${rid} in NG+ freigeschaltet`);
    }

    // Modifikatoren + Siegel + II + V+
    const m1 = VP.getModifiers(Game.state);
    assert.equal(m1.enemyHpMult, 1.35);
    assert.equal(m1.enemyDmgMult, 1.25);
    assert.equal(m1.bossMult, 1.2);
    assert.equal(m1.radMult, 1.15);
    assert.equal(m1.xpMult, 1.3);
    assert.equal(m1.lootMult, 1.25);
    assert.equal(VP.getRoman(5), 'V');
    assert.equal(VP.getRoman(6), 'V+1');
    assert.match(VP.getSeal(Game.state).label, /NG\+ I/);

    const res2 = VP.startNewGamePlus(Game);
    assert.equal(res2.tier, 2);
    assert.equal(res2.roman, 'II');
    assert.equal(Game.state.veteranHistory.length, 2);
  } finally {
    dom.window.close();
  }
});

test('v15.75: Strahlungs-, Kampf-, XP/KK-Skalierung, mod_veteran_core & Chronik-Invariante', () => {
  const { window, dom, Game } = bootGame('ScaleTester');
  try {
    // Strahlungsdosis in NG+ I ohne Float-Rundungsfehler (100 * 1.15 === 115)
    Game.state.lvl = 10;
    Game.state.maxHp = 200;
    Game.state.hp = 200;
    Game.state.perks = {};
    Game.state.equip = {};
    Game.state.rads = 0;
    Game.state.radRest = 0;
    window.VeteranPrestige.startNewGamePlus(Game);

    const radApplied = Game.strahlungsDosis(100);
    assert.equal(radApplied, 115, '100 * 1.15 muss exakt 115 RAD ergeben');
    Game.state.radRest = 0;
    Game.addRadiation(100);
    assert.equal(Game.state.rads, 115);

    // Gegner-Skalierung in Combat.start
    const baseHp = Game.monsters.radRoach.hp;
    const baseDmg = Game.monsters.radRoach.dmg;
    window.UI.switchView = () => Promise.resolve(true);
    window.Combat.render = () => {};
    window.Combat.moveSelection = () => {};
    window.Combat.start('radRoach', { skipRangePrompt: true });
    assert.ok(Game.state.enemy.hp > baseHp, 'Gegner-HP in NG+ I erhoeht');
    assert.ok(Game.state.enemy.dmg >= Math.round(baseDmg * 1.25), 'Gegner-DMG in NG+ I erhoeht');
    assert.equal(Game.state.enemy._veteranScaled, 1);

    // mod_veteran_core armorPierce Check
    Game.state.equip.weapon = { id: 'pipe_pistol', mods: ['mod_veteran_core'] };
    const modRes = window.VatsSystem.getPartModifiers(Game.state.equip.weapon, { key: 'torso', armor: 0.5 }, Game.state.enemy);
    assert.ok(modRes.armorPierce >= 0.45, 'mod_veteran_core gewaehrt >= 0.45 armorPierce');

    // XP/KK-Skalierung in Combat.win
    const capsBefore = Game.state.caps;
    const xpBefore = Game.state.xp;
    Game.state.enemy.hp = 0;
    window.Combat.win();
    assert.ok(Game.state.caps >= capsBefore, 'Kronkorken verbucht');
    assert.ok(Game.state.xp > xpBefore, 'XP vergeben');

    // mod_veteran_core + Items + Icons
    assert.ok(Game.items.veteran_stim, 'veteran_stim existiert');
    assert.ok(Game.items.mod_veteran_core, 'mod_veteran_core existiert');
    assert.ok(Game.items.armor_mod_veteran_weave, 'armor_mod_veteran_weave existiert');
    assert.equal((window.GameData?.itemBilder || []).length >= 209, true, 'Mindestens 209 CRT-Icons registriert');
    assert.equal(window.WastelandChronicle.getBadges().length, 12, 'Chronik-Badges bleiben bei 12');
  } finally {
    dom.window.close();
  }
});

test('v15.75: UI-Elemente (Charakter-Veteran-Badge, Werkbank-Veteran-Lock, Wiki-Badge, Epilog-NG+)', () => {
  const { window, dom, Game, UI } = bootGame('UiVetTester');
  try {
    const doc = window.document;
    doc.body.innerHTML += `
      <div id="view-container">
        <span id="char-veteran-badge" class="hidden"></span>
        <button id="btn-char-ngplus" class="hidden"></button>
        <div id="crafting-list"></div>
      </div>
    `;

    // Werkbank ohne NG+ zählt 3 gesperrte Veteranen-Baupläne separat von den 7 regulären
    UI.renderCrafting('create');
    const craftHtml = doc.getElementById('crafting-list').innerHTML;
    assert.match(craftHtml, /7 weitere Spezial-Baupläne/);
    assert.match(craftHtml, /3 Veteranen-Baupläne werden ab Ödland-Veteran/);

    // Nach NG+ Start sind Badge & Rezepte sichtbar
    Game.state.lvl = 10;
    window.VeteranPrestige.startNewGamePlus(Game);
    UI.renderCrafting('create');
    assert.doesNotMatch(doc.getElementById('crafting-list').innerHTML, /3 Veteranen-Baupläne werden ab Ödland-Veteran/);

    // Epilog-Modal enthält NG+-Button
    UI.showOverlordEpilogue({
      id: 'dawn',
      icon: '🌅',
      title: 'NEUER MORGEN',
      text: 'Epilogtext'
    });
    assert.ok(doc.getElementById('btn-epilogue-ngplus'), 'Epilog-Modal bietet NG+ Button');
    UI.leaveDialog();

    // Wiki-Render zeigt Veteranen-Tag
    let wikiEl = doc.getElementById('wiki-content');
    if (!wikiEl) {
      wikiEl = doc.createElement('div');
      wikiEl.id = 'wiki-content';
      doc.body.appendChild(wikiEl);
    }
    Game.state.veteranTier = 0;
    Game.state.knownRecipes = [];
    UI.renderWiki('crafting');
    assert.match(wikiEl.innerHTML, /🎖️ NG\+ I\+ VETERAN/);
  } finally {
    dom.window.close();
  }
});
