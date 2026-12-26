import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function createCookDom(overrides = {}) {
  const campHtml = readFileSync(join(ROOT, 'templates/camp.html'), 'utf8');
  const dom = new JSDOM(`<!DOCTYPE html><body><div id="main-content">${campHtml}</div></body>`, {
    runScripts: 'outside-only',
    url: 'https://example.test/'
  });
  const { window } = dom;
  window.console = { log() {}, warn() {}, error() {} };
  window.fetch = () => Promise.resolve({ ok: true, text: async () => '' });
  window.requestAnimationFrame = (cb) => setTimeout(cb, 0);
  window.matchMedia = () => ({ matches: false });
  window.eval(readFileSync(join(ROOT, 'app.js'), 'utf8'));
  window.eval(readFileSync(join(ROOT, 'views_town.js'), 'utf8'));

  const audioPlayed = [];
  window.PipAudio = { play: (name) => audioPlayed.push(name) };

  const { Game, UI } = window;
  Game.state = {
    inventory: [], caps: 200, equip: {}, perks: {},
    stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
    playerName: 'Koch', lvl: 10, saveSlot: 0, maxHp: 120, hp: 90, maxSlots: 40,
    rads: 0, xp: 0, quests: [], activeQuests: [], completedQuests: [], knownRecipes: [],
    explored: {}, discoveredPOIs: {}, sector: { x: 0, y: 0 }, player: { x: 0, y: 0 },
    dungeonLevel: 0, zone: 'Ödland', view: 'camp', isGameOver: false,
    camp: { level: 1, sector: { x: 0, y: 0 }, x: 0, y: 0, storage: [] },
    ...overrides
  };
  Game.saveGame = () => {};
  UI.log = () => {};
  UI.update = () => {};

  return { window, document: window.document, Game, UI, audioPlayed };
}

test('Neue Monster-Fleischsorten, Zubereitungsarten & Food-Kategorisierung sind vollständig verdrahtet', () => {
  const { window } = loadBundle(join(ROOT, 'app.js'));
  const { Game, UI } = window;

  const expectedPairs = [
    ['gecko', 'meat_gecko', 'cooked_gecko', 'grill'],
    ['cazador', 'meat_cazador', 'cooked_cazador', 'boil'],
    ['nightstalker', 'meat_nightstalker', 'cooked_nightstalker', 'stew'],
    ['gulper', 'meat_gulper', 'cooked_gulper', 'stew'],
    ['deathclaw', 'meat_deathclaw', 'cooked_deathclaw', 'stew']
  ];

  for (const [monsterId, rawId, cookedId, method] of expectedPairs) {
    const monster = Game.monsters[monsterId];
    assert.ok(monster, `Monster ${monsterId} fehlt`);
    assert.ok((monster.drops || []).some(d => d.id === rawId), `${monsterId} droppt kein ${rawId}`);

    const rawDef = Game.items[rawId];
    const cookedDef = Game.items[cookedId];
    assert.ok(rawDef && rawDef.raw, `${rawId} hat kein raw-Profil`);
    assert.ok(cookedDef && cookedDef.type === 'consumable', `${cookedId} fehlt`);
    assert.ok(rawDef.raw.heal < cookedDef.val, `${cookedId} muss mehr heilen als ${rawId}`);

    const recipe = Game.recipes.find(r => r.out === cookedId && r.type === 'cooking');
    assert.ok(recipe, `Kochrezept für ${cookedId} fehlt`);
    assert.equal(recipe.method, method, `Rezept ${recipe.id} erwartet method=${method}`);

    assert.equal(UI.getInvCategory(rawDef, rawId), 'food', `${rawId} muss unter food einsortiert werden`);
    assert.equal(UI.getInvCategory(cookedDef, cookedId), 'food', `${cookedId} muss unter food einsortiert werden`);
    assert.ok(existsSync(join(ROOT, 'img/items', `${rawId}.png`)), `Icon img/items/${rawId}.png fehlt`);
    assert.ok(existsSync(join(ROOT, 'img/items', `${cookedId}.png`)), `Icon img/items/${cookedId}.png fehlt`);
  }

  // Alle Kochrezepte haben ein gueltiges method-Feld und burnt_meat existiert
  assert.ok(Game.items.burnt_meat, 'burnt_meat fehlt im Item-Katalog');
  assert.equal(UI.getInvCategory(Game.items.burnt_meat, 'burnt_meat'), 'food');
  for (const r of Game.recipes.filter(x => x.type === 'cooking')) {
    assert.ok(['grill', 'stew', 'boil'].includes(r.method), `Kochrezept ${r.id} hat ungültige method: ${r.method}`);
  }
});

test('getCookingBurnChance skaliert nach Zubereitungsart, Lagerstufe, INT & Meister-Tüftler', () => {
  const { Game } = createCookDom();
  const grill = Game.recipes.find(r => r.id === 'cook_gecko');
  const stew = Game.recipes.find(r => r.id === 'cook_gulper');
  const boil = Game.recipes.find(r => r.id === 'cook_cazador');

  const pGrill1 = Game.getCookingBurnChance(grill);
  const pStew1 = Game.getCookingBurnChance(stew);
  const pBoil1 = Game.getCookingBurnChance(boil);

  assert.ok(pBoil1 < pGrill1 && pGrill1 < pStew1, `Erwarte boil (${pBoil1}) < grill (${pGrill1}) < stew (${pStew1})`);

  Game.state.camp.level = 10;
  Game.state.perks = { master_crafter: 3 };
  Game.state.stats.INT = 10;
  const pStewMax = Game.getCookingBurnChance(stew);
  assert.ok(pStewMax < pStew1 && pStewMax >= 0.02, `Ausbau/Perk muss Risiko senken (>=2%): ${pStewMax}`);
});

test('cookRecipe: Erfolg vs. Verschmoren (burnt_meat) und Platzschutz ohne Zutatenverlust', () => {
  const { Game } = createCookDom({
    inventory: [
      { id: 'meat_gecko', count: 2 },
      { id: 'meat_gulper', count: 1 },
      { id: 'tin_can', count: 1 }
    ],
    perks: { master_crafter: 1 }
  });

  // 1. Sauber gegrillt (roll=0.99 >= burnChance) -> Gecko-Steak + Meister-Tüftler-Bonus
  const okRes = Game.cookRecipe('cook_gecko', { roll: 0.99 });
  assert.equal(okRes.ok, true);
  assert.equal(okRes.burnt, false);
  assert.equal(okRes.outId, 'cooked_gecko');
  assert.equal(okRes.count, 2);
  assert.equal(Game.state.inventory.find(i => i.id === 'cooked_gecko')?.count, 2);

  // 2. Verschmort (roll=0.0 < burnChance) -> 1x burnt_meat statt cooked_gulper
  const burntRes = Game.cookRecipe('cook_gulper', { roll: 0.0 });
  assert.equal(burntRes.ok, true);
  assert.equal(burntRes.burnt, true);
  assert.equal(burntRes.outId, 'burnt_meat');
  assert.equal(burntRes.count, 1);
  assert.equal(Game.state.inventory.find(i => i.id === 'burnt_meat')?.count, 1);
  assert.equal(Game.state.inventory.find(i => i.id === 'cooked_gulper'), undefined);
  assert.equal(Game.state.inventory.find(i => i.id === 'meat_gulper'), undefined);

  // 3. Kein Platz (Rest-Stapel belegt Slot und kein leerer Slot frei) -> bricht sauber ab und behält Zutat
  Game.state.inventory.push({ id: 'meat_fly', count: 2 });
  Game.getMaxSlots = () => Game.state.inventory.length;
  const fullRes = Game.cookRecipe('cook_fly', { roll: 0.99 });
  assert.equal(fullRes.ok, false);
  assert.equal(fullRes.reason, 'space');
  assert.equal(Game.state.inventory.find(i => i.id === 'meat_fly')?.count, 2);
});

test('Lagerfeuer-UI rendert Zubereitungs-Tabs, Risiko-Badge und komplettes Koch-Ritual (Erfolg & Verschmort)', () => {
  const { document, UI, audioPlayed } = createCookDom({
    inventory: [
      { id: 'meat_gecko', count: 1 },
      { id: 'meat_nightstalker', count: 1 },
      { id: 'bone', count: 1 }
    ]
  });

  UI.renderCampCooking(true);
  assert.ok(document.querySelector('[data-cook-filter="stew"]'), 'Schmoren-Tab fehlt');
  assert.ok(document.querySelector('[data-cook-recipe="cook_gecko"]'), 'Gecko-Rezept fehlt');

  // Filter auf SCHMOREN
  UI.setCookingFilter('stew');
  assert.equal(document.querySelector('[data-cook-recipe="cook_gecko"]'), null, 'Grillrezept darf unter Schmoren nicht sichtbar sein');
  assert.ok(document.querySelector('[data-cook-recipe="cook_nightstalker"]'), 'Nachtpirscher-Schmoren fehlt');

  // Phase 1: Ritual starten (Schmoren) -> prueft Artwork, Partikel & Audio
  UI.startCookingRitual('cook_nightstalker', { durationMs: 5000, roll: 0.0 });
  const stage = document.getElementById('camp-cook-stage');
  assert.ok(!stage.classList.contains('hidden'), 'Koch-Bühne muss sichtbar sein');
  assert.match(document.getElementById('camp-cook-art').src, /cook-stew\.jpg/);
  assert.ok(document.getElementById('camp-cook-particles').children.length >= 5, 'Glut-/Dampfpartikel fehlen');
  assert.ok(audioPlayed.includes('cook_sizzle'), 'cook_sizzle Audio nicht abgespielt');

  // Phase 2: Sofort abschliessen mit roll=0.0 -> Verschmort-Reveal
  const burntRes = UI.finishCookingRitual('cook_nightstalker', { roll: 0.0 });
  assert.equal(burntRes.burnt, true);
  assert.ok(document.getElementById('camp-cook-stage-card').classList.contains('is-burnt'));
  assert.match(document.getElementById('camp-cook-art').src, /cook-burnt\.jpg/);
  assert.match(document.getElementById('camp-cook-item-icon').src, /burnt_meat\.png/);
  assert.ok(audioPlayed.includes('cook_burnt'), 'cook_burnt Audio nicht abgespielt');

  // Zweiter Durchlauf: Erfolg mit Gecko-Steak (Filter auf ALL)
  UI.setCookingFilter('all');
  UI.startCookingRitual('cook_gecko', { durationMs: 5000, roll: 0.99 });
  const okRes = UI.finishCookingRitual('cook_gecko', { roll: 0.99 });
  assert.equal(okRes.burnt, false);
  assert.ok(!document.getElementById('camp-cook-stage-card').classList.contains('is-burnt'));
  assert.match(document.getElementById('camp-cook-art').src, /cook-success\.jpg/);
  assert.match(document.getElementById('camp-cook-item-icon').src, /cooked_gecko\.png/);
  assert.ok(audioPlayed.includes('craft'), 'Erfolgs-Audio craft fehlt');
});
