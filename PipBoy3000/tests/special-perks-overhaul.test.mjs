import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(import.meta.dirname, '..');

function setup(lvl = 1, options = null) {
  const { window: w } = loadBundle(join(ROOT, 'app.js'));
  w.localStorage.clear();
  w.Game.initCanvas = () => {};
  w.Game.init(null, null, 0, 'Prüfer', options);
  w.Game.state.lvl = lvl;
  w.UI.log = () => {};
  w.UI.error = () => {};
  w.UI.update = () => {};
  w.Game.saveGame = () => {};
  return { w, game: w.Game, combat: w.Combat, ui: w.UI, close: () => w.close?.() };
}

test('Start-Build-Verteilung wird in Game.init übernommen und bei ungültiger Summe verworfen', () => {
  const custom = { STR: 8, PER: 4, END: 7, CHA: 3, INT: 4, AGI: 5, LUC: 4 };
  const s1 = setup(1, { stats: custom });
  try {
    assert.deepEqual(JSON.parse(JSON.stringify(s1.game.state.stats)), custom);
    assert.deepEqual(JSON.parse(JSON.stringify(s1.game.state.initialStats)), custom);
  } finally {
    s1.close();
  }

  const s2 = setup(1, { stats: { STR: 10, PER: 10, END: 10, CHA: 10, INT: 10, AGI: 10, LUC: 10 } });
  try {
    assert.equal(s2.game.state.stats.STR, 5);
    assert.equal(s2.game.state.stats.LUC, 5);
  } finally {
    s2.close();
  }
});

test('UI Start-Build-Presets und +/- Stepper halten Gesamtsumme 35 ein', () => {
  const indexHtml = readFileSync(join(ROOT, 'index.html'), 'utf8');
  assert.match(indexHtml, /id="new-char-special-box"/);
  assert.match(indexHtml, /data-special-preset="sniper"/);

  const { ui, close } = setup(1);
  try {
    ui.resetNewCharSpecial('sniper');
    assert.equal(ui._newCharSpecialDraft.PER, 8);
    assert.equal(ui._newCharSpecialDraft.AGI, 7);
    const sum = Object.values(ui._newCharSpecialDraft).reduce((a, b) => a + b, 0);
    assert.equal(sum, 35);

    ui.adjustNewCharSpecial('PER', 1); // gesperrt weil Rest 0
    assert.equal(ui._newCharSpecialDraft.PER, 8);
    ui.adjustNewCharSpecial('CHA', -1); // Rest = 1
    assert.equal(ui._newCharSpecialDraft.CHA, 2);
    ui.adjustNewCharSpecial('PER', 1); // jetzt 9
    assert.equal(ui._newCharSpecialDraft.PER, 9);
  } finally {
    close();
  }
});

test('INT gewährt +2% XP ab Wert 7 und alle 2 Level gibt es 1 Perk-Punkt', () => {
  const sBase = setup(1);
  try {
    sBase.game.state.xp = 0;
    sBase.game.gainExp(50);
    assert.equal(sBase.game.state.xp, 50, 'Starter-INT 5 + Vault-Anzug (6) gibt exakt Basis-XP');
  } finally {
    sBase.close();
  }

  const sHigh = setup(1, { stats: { STR: 3, PER: 5, END: 5, CHA: 3, INT: 10, AGI: 5, LUC: 4 } });
  try {
    sHigh.game.state.equip = {};
    sHigh.game.state.xp = 0;
    sHigh.game.gainExp(50);
    assert.equal(sHigh.game.state.xp, 54, 'INT 10 gibt +8% Bonus-XP');

    // Lvl 1 -> 2 -> 3 -> 4: Perk-Punkte bei Level 2 und 4!
    sHigh.game.state.xp = 0;
    sHigh.game.state.statPoints = 0;
    sHigh.game.state.perkPoints = 0;
    sHigh.game.gainExp(1000);
    assert.ok(sHigh.game.state.lvl >= 4);
    const expectedPerks = Math.floor(sHigh.game.state.lvl / 2);
    assert.equal(sHigh.game.state.perkPoints, expectedPerks);
  } finally {
    sHigh.close();
  }
});

test('AGI erhöht die Fluchtchance im Kampf spürbar', () => {
  const { w, game, combat, close } = setup(3);
  const origRand = w.Math.random;
  try {
    w.Math.random = () => 0.72; // 0.72 scheitert bei AGI 5 (50%), gelingt bei AGI 15 (80%)
    combat.enemy = { name: 'Raider', hp: 30, maxHp: 30, dmg: 5 };
    combat.ended = false;
    combat.turn = 'player';
    game.state.stats.AGI = 5;
    combat.flee();
    assert.equal(combat.ended, false);

    if (combat._enemyTurnTimer) clearTimeout(combat._enemyTurnTimer);
    combat.ended = false;
    combat.turn = 'player';
    game.state.stats.AGI = 15; // 50% + 10*3% = 80% -> 0.72 < 0.80 -> gelingt!
    combat.flee();
    assert.equal(combat.ended, true);
  } finally {
    w.Math.random = origRand;
    if (combat._enemyTurnTimer) clearTimeout(combat._enemyTurnTimer);
    close();
  }
});

test('Neue Perks (sniper, master_chef, iron_belly) und Starker-Rücken-Text wirken real', () => {
  const { w, game, combat, close } = setup(6);
  try {
    const sbDef = game.perkDefs.find(p => p.id === 'strong_back');
    assert.match(sbDef.desc, /\+5 Inventar-Slots/);

    // Präzisionsschütze: Kopfschuss-Treffer & Kopfschuss-Schaden
    combat.enemy = { id: 'raider', name: 'Raider', hp: 200, maxHp: 200, dmg: 5 };
    combat.bodyParts = [
      { key: 'head', name: 'KOPF', hitMod: 0.7, dmgMod: 2.0, armor: 0 },
      { key: 'torso', name: 'TORSO', hitMod: 1.0, dmgMod: 1.0, armor: 0 }
    ];
    game.state.equip.weapon = { id: 'pipe_pistol', name: 'Improvisierte Pistole', type: 'weapon', baseDmg: 10, ammoType: 'ammo' };
    game.state.stats.PER = 5;
    const hitBase = combat.calculateHitChance(0);
    game.state.perks.sniper = 2; // +8% Kopfschuss-Treffer
    assert.equal(combat.calculateHitChance(0), hitBase + 8);

    // Ödland-Sternekoch: weniger Verschmoren & +Heilung bei gekochten Gerichten
    const stew = game.recipes.find(r => r.id === 'cook_wasteland_stew');
    assert.ok(stew);
    const burnBase = game.getCookingBurnChance(stew);
    game.state.perks.master_chef = 2; // -8% Verschmoren
    assert.ok(game.getCookingBurnChance(stew) < burnBase);

    game.state.maxHp = 200;
    game.state.hp = 50;
    game.state.inventory = [{ id: 'cooked_roach', count: 1 }];
    game.useItem(0);
    // cooked_roach Basis 15 * (1 + 2 * 0.20) = 21
    assert.equal(game.state.hp, 71);

    // Eiserner Magen: weniger RAD durch Rohfleisch & Wasserstellen
    game.state.rads = 0;
    game.state.perks.iron_belly = 3; // -60% -> Faktor 0.40
    game.trinkWasser('p'); // Basis 10 RAD * 0.40 = 4 RAD (bei END 5)
    assert.equal(game.state.rads, 4);
  } finally {
    close();
  }
});

test('Klinik Neural-Respec erstattet exakt alle S.P.E.C.I.A.L.- & Perk-Punkte ohne Duplikation', () => {
  const { w, game, ui, close } = setup(5, { stats: { STR: 7, PER: 5, END: 5, CHA: 3, INT: 5, AGI: 5, LUC: 5 } });
  try {
    game.state.caps = 1000;
    game.state.statPoints = 5;
    game.state.perkPoints = 2;
    game.state.stats.STR = 12; // Init 7 -> 10 kostet 3, 10 -> 12 kostet 4 => 7 Punkte ausgegeben
    game.state.perks = { toughness: 2, sniper: 1 }; // 3 Perk-Ränge

    const cost = game.getRespecCost();
    assert.equal(cost, 200);
    assert.equal(game.respecCharacter(), true);
    assert.equal(game.state.caps, 800);

    // Basis auf 1: (35 - 7 = 28) + 5 ungenutzte + 7 ausgegebene = 40 Punkte!
    assert.equal(game.state.statPoints, 40);
    assert.equal(game.state.perkPoints, 5); // 2 ungenutzte + 3 ausgegebene
    assert.deepEqual(JSON.parse(JSON.stringify(game.state.perks)), {});
    assert.equal(game.state.stats.STR, 1);

    // Nach Verteilen von 40 Punkten auf 10er-Werte gibt ein zweiter Respec wieder exakt 40 Punkte
    game.upgradeStat('STR', null, 5);
    game.upgradeStat('STR', null, 5); // STR 1 -> 11 (cost 9 + 2 = 11)
    assert.equal(game.state.stats.STR, 11);
    assert.equal(game.state.statPoints, 29);

    assert.equal(game.respecCharacter(), true);
    assert.equal(game.state.statPoints, 40);

    // Klinik-UI zeigt Respec-Button und S.P.E.C.I.A.L.-/PERKS-Tabs zeigen neue Details & Filter
    let vc = w.document.getElementById('view-container');
    if (!vc) {
      vc = w.document.createElement('div');
      vc.id = 'view-container';
      w.document.body.appendChild(vc);
    }
    ui.renderClinic();
    const clinicHtml = vc.innerHTML || '';
    assert.match(clinicHtml, /NEURAL-RESPEC/);

    ui.renderStats('special');
    const specialHtml = vc.innerHTML || '';
    assert.match(specialHtml, /Soft-Cap ab 10/);
    assert.match(specialHtml, /Koch-Verschmoren/);

    ui.renderStats('perks');
    const perksHtml = vc.innerHTML || '';
    assert.match(perksHtml, /data-perk-filter="combat"/);
    assert.match(perksHtml, /Präzisionsschütze/);
    assert.match(perksHtml, /Ödland-Sternekoch/);
    assert.match(perksHtml, /Eiserner Magen/);

    const wikiBox = w.document.createElement('div');
    wikiBox.id = 'wiki-content';
    w.document.body.appendChild(wikiBox);
    ui.renderWiki('perks');
    assert.match(wikiBox.innerHTML, /Präzisionsschütze/);
    assert.match(wikiBox.innerHTML, /Neural-Respec/);
    assert.match(wikiBox.innerHTML, /data-wiki-perk-filter="combat"/);

    ui.renderWiki('quests');
    assert.match(wikiBox.innerHTML, /id="wiki-quests-search"/);
    assert.match(wikiBox.innerHTML, /data-wiki-quest-filter="unique"/);
    assert.match(wikiBox.innerHTML, /Belohnung:/);

    ui.renderWiki('monsters');
    assert.match(wikiBox.innerHTML, /Kronkorken/);
    assert.doesNotMatch(wikiBox.innerHTML, />caps<\/span>/);
  } finally {
    close();
  }
});
