import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(import.meta.dirname, '..');

test('Block 2: RAD_RESIST vereinheitlicht, CHA & LUC in S.P.E.C.I.A.L. und Ausrüstung verankert', () => {
    const { window: win } = loadBundle(join(ROOT, 'app.js'));
    const { Game, GameData } = win;

    // 1. Strahlenschutz-Teile nutzen durchgaengig RAD_RESIST statt Platzhalter RAD: 1000
    assert.equal(Game.items.hazmat_suit.bonus.RAD, undefined);
    assert.equal(Game.items.hazmat_suit.bonus.RAD_RESIST, 85);
    assert.equal(Game.items.power_armor.bonus.RAD, undefined);
    assert.equal(Game.items.power_armor.bonus.RAD_RESIST, 100);
    assert.equal(Game.items.gas_mask.bonus.RAD, undefined);
    assert.equal(Game.items.gas_mask.bonus.RAD_RESIST, 20);

    // 2. S.P.E.C.I.A.L. enthaelt alle 7 Attribute inkl. CHA
    assert.deepEqual(
        Object.keys(GameData.statLabels),
        ['STR', 'PER', 'END', 'CHA', 'INT', 'AGI', 'LUC']
    );

    // 3. CHA & LUC Boni existieren auch auf Rüstungsteilen
    assert.ok((Game.items.ranger_coat.bonus.CHA || 0) >= 1);
    assert.ok((Game.items.unique_arroyo_coat.bonus.CHA || 0) >= 2);
    assert.ok((Game.items.cap_baseball.bonus.LUC || 0) >= 1);
    assert.ok((Game.items.unique_tundra_helm.bonus.LUC || 0) >= 1);

    // 4. Neues Spiel initialisiert CHA=5 und schaltet craft_bp_expedition frei
    win.localStorage.clear();
    Game.init(null, null, 0, 'Tester');
    assert.equal(Game.state.stats.CHA, 5);
    assert.equal(Game.state.knownRecipes.includes('craft_bp_expedition'), true);

    // 5. craft_ammo nutzt saubere ID 'ammo'
    const ammoRecipe = GameData.recipes.find(r => r.id === 'craft_ammo');
    assert.equal(ammoRecipe.out, 'ammo');
});

test('Block 2: Shop-Template und switchView("shop") öffnen den KAUFEN-Tab ohne Alt-Skripte', () => {
    const shopTpl = readFileSync(join(ROOT, 'templates', 'shop.html'), 'utf8');
    assert.equal(shopTpl.includes('<script>'), false);
    assert.equal(shopTpl.includes('Game.buyAmmo'), false);

    const coreSrc = readFileSync(join(ROOT, 'src', 'ui', 'ui_render_core.js'), 'utf8');
    assert.match(coreSrc, /if\s*\(name === 'shop'\)\s*this\.renderShop\('buy'\);/);
});
