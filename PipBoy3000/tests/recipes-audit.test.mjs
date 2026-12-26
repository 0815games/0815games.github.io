import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(import.meta.dirname, '..');

function setup(lvl = 1) {
  const { window: w } = loadBundle(join(ROOT, 'app.js'));
  w.localStorage.clear();
  w.Game.init(null, null, 0, 'Prüfer');
  w.Game.state.lvl = lvl;
  w.UI.log = () => {};
  w.UI.error = () => {};
  w.UI.update = () => {};
  w.Game.saveGame = () => {};
  return { w, game: w.Game, close: () => w.close?.() };
}

test('Alle 80 Rezepte haben gültige Items und keinen Material-Wertverlust', () => {
  const { game, close } = setup(10);
  try {
    assert.equal(game.recipes.length, 80);
    for (const r of game.recipes) {
      const outId = r.out === 'AMMO' ? 'ammo' : r.out;
      const outDef = game.items[outId];
      assert.ok(outDef, `Output fehlt: ${r.id} -> ${outId}`);
      const outVal = (outDef.cost || 0) * (r.count || 1);
      let inVal = 0;
      for (const [reqId, qty] of Object.entries(r.req || {})) {
        const reqDef = game.items[reqId];
        assert.ok(reqDef, `Zutat fehlt: ${r.id} -> ${reqId}`);
        assert.notEqual(reqDef.type, 'quest', `Rezept ${r.id} darf kein Quest-Item (${reqId}) verbrauchen`);
        inVal += (reqDef.cost || 0) * qty;
      }
      assert.ok(outVal >= inVal, `Verlust-Rezept ${r.id}: Output ${outVal} KK < Input ${inVal} KK`);
    }
  } finally {
    close();
  }
});

test('Kein lvl>1 Werkbank-Rezept ist dauerhaft unerreichbar (Starter, Bauplan oder Kopfgeld)', () => {
  const { w, game, close } = setup(1);
  try {
    const known = new Set(game.state.knownRecipes || []);
    const bpUnlocks = new Set(
      Object.values(game.items || {})
        .filter(i => i && i.type === 'blueprint' && i.recipeId)
        .map(i => i.recipeId)
    );
    const bountyUnlocks = new Set(
      (w.BountyBoard?.BOSS_POOL || [])
        .filter(b => b && b.recipeId)
        .map(b => b.recipeId)
    );
    const veteranUnlocks = new Set(w.VeteranPrestige?.VETERAN_RECIPES || []);

    const unreachable = [];
    for (const r of game.recipes) {
      if (r.type === 'cooking' || (r.lvl || 1) <= 1) continue;
      if (!known.has(r.id) && !bpUnlocks.has(r.id) && !bountyUnlocks.has(r.id) && !(r.veteranOnly && veteranUnlocks.has(r.id))) {
        unreachable.push(r.id);
      }
    }
    assert.deepEqual(unreachable, [], `Unerreichbare Rezepte: ${unreachable.join(', ')}`);
  } finally {
    close();
  }
});

test('Alle Koch- und Werkbank-Zutaten sind im Spiel beziehbar (Shop, Drops oder Craft)', () => {
  const { w, game, close } = setup(5);
  try {
    game.checkShopRestock();
    const shopIds = new Set(Object.keys(game.state.shop?.stock || {}));
    const dropIds = new Set();
    for (const m of Object.values(game.monsters || {})) {
      for (const d of (m.drops || [])) dropIds.add(d.id);
    }
    for (const ch of (w.BountyBoard?.DAILY_POOL || [])) {
      if (ch && ch.itemId) dropIds.add(ch.itemId);
    }
    const craftedIds = new Set(game.recipes.map(r => (r.out === 'AMMO' ? 'ammo' : r.out)));
    const starterEquipIds = new Set(['vault_suit']);

    for (const r of game.recipes) {
      for (const reqId of Object.keys(r.req || {})) {
        const obtainable = shopIds.has(reqId) || dropIds.has(reqId) || craftedIds.has(reqId) || starterEquipIds.has(reqId);
        assert.equal(obtainable, true, `Zutat ${reqId} (Rezept ${r.id}) hat keine Quelle im Spiel`);
      }
    }
  } finally {
    close();
  }
});

test('craftItem rüstet angelegte Basis-Ausrüstung (vault_suit -> vault_armored_suit) direkt auf', () => {
  const { game, close } = setup(4);
  try {
    assert.equal(game.state.equip.body.id, 'vault_suit');
    game.addToInventory('leather', 4);
    game.addToInventory('ceramic', 2);
    game.addToInventory('adhesive', 2);

    game.craftItem('craft_vault_armored_suit');
    assert.equal(game.state.equip.body.id, 'vault_armored_suit');
  } finally {
    close();
  }
});

test('Werkbank zeigt Kategorien, Mengen und auch zukünftige Level-Rezepte sauber an', () => {
  const { w, close } = setup(1);
  try {
    const view = w.document.createElement('div');
    view.id = 'view-container';
    w.document.body.appendChild(view);
    w.UI.renderCrafting('create');
    const html = w.document.getElementById('crafting-list')?.innerHTML || '';
    assert.match(html, /data-craft-filter="mods"/);
    assert.match(html, /20× 10mm-Munition/);
    assert.match(html, /Power Rüstung T-51b/);
    assert.match(html, /Ab Level 10/);
    assert.match(html, /7 weitere Spezial-Baupläne/);

    w.Game.addToInventory('pipe_pistol', 1);
    w.UI.renderCrafting('scrap');
    const scrapHtml = w.document.getElementById('crafting-list')?.innerHTML || '';
    assert.match(scrapHtml, /Ertrag: ~\d+× Schrottmetall/);
  } finally {
    close();
  }
});

test('Karawanen-Händler verkauft weder doppelte Baupläne noch bp_ammo', () => {
  const { w, game, close } = setup(4);
  try {
    game.state.knownRecipes.push('craft_stimpack');
    for (let rot = 0; rot < 20; rot++) {
      const stock = w.CaravanTrader._buildInventory({ x: 2, y: 3 }, rot);
      assert.equal(stock.some(s => s.id === 'bp_ammo' || s.id === 'bp_stimpack'), false);
    }
  } finally {
    close();
  }
});

test('Wiki, Handbuch und Tutorials bilden Kochen, 4/3-Modding, +0..+5 Upgrades und Werkbank-Filter aktuell ab', () => {
  const readme = readFileSync(join(ROOT, 'docs', 'README.md'), 'utf8');
  assert.match(readme, /4 Mods/);
  assert.match(readme, /3 Mods/);
  assert.match(readme, /MEISTERWERK \(4\/4\)/);
  assert.match(readme, /15 Rezepte/);
  assert.match(readme, /Verkohltem Fleisch/);
  assert.match(readme, /Ertrags-Vorschau/);

  const tutorial = readFileSync(join(ROOT, 'src', 'ui', 'ui_tutorial.js'), 'utf8');
  assert.match(tutorial, /4 Waffen-\/3 Rüstungs-Slots/);
  assert.match(tutorial, /MEISTERWERK 4\/4/);
  assert.match(tutorial, /3 Methoden/);
  assert.match(tutorial, /verkohltem Fleisch/);

  const townUi = readFileSync(join(ROOT, 'src', 'ui', 'ui_view_town.js'), 'utf8');
  assert.doesNotMatch(townUi, /3 Waffen-Mods, 2 Rüstungs-Mods/);
  assert.match(townUi, /4 Waffen-Mods, 3 Rüstungs-Mods/);

  const { w, close } = setup(1);
  try {
    let wikiEl = w.document.getElementById('wiki-content');
    if (!wikiEl) {
      wikiEl = w.document.createElement('div');
      wikiEl.id = 'wiki-content';
      w.document.body.appendChild(wikiEl);
    }
    w.UI.renderWiki('crafting');
    const wikiHtml = wikiEl.innerHTML || '';
    assert.match(wikiHtml, /data-crafting-filter="workbench"/);
    assert.match(wikiHtml, /data-crafting-filter="cooking"/);
    assert.match(wikiHtml, /🔥 BRATEN/);
    assert.match(wikiHtml, /🍲 EINTOPF/);
    assert.match(wikiHtml, /🧪 KOCHEN/);

    const cookBtn = wikiEl.querySelector('[data-crafting-filter="cooking"]');
    cookBtn.click();
    const visibleCooking = Array.from(wikiEl.querySelectorAll('[data-wiki-recipe]')).filter(c => !c.classList.contains('hidden'));
    assert.equal(visibleCooking.length, 15);
  } finally {
    close();
  }
});
