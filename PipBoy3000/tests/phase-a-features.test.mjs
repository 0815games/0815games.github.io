import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const bundle = fileURLToPath(new URL('../app.js', import.meta.url));
const wikiHtml = readFileSync(new URL('../templates/wiki.html', import.meta.url), 'utf8');

function setup() {
    const { window: w, dom } = loadBundle(bundle);
    w.document.body.innerHTML = '<div id="view-container"></div>';
    const game = w.Game;
    game.saveGame = () => {};
    game.state = {
        saveSlot: 0,
        playerName: 'VaultKid',
        view: 'map',
        worldSeed: 4242,
        sector: { x: 4, y: 4 },
        player: { x: 25, y: 25, rot: 0 },
        stats: { STR: 5, PER: 5, END: 5, INT: 5, AGI: 5, LUC: 5 },
        equip: { weapon: { id: 'pistol_10mm', name: '10mm Pistole', baseDmg: 12, type: 'weapon', ammoType: 'ammo_10mm', ammoCost: 1 }, body: null },
        inventory: [
            { id: 'ammo_10mm', count: 50 },
            { id: 'screws', count: 10 },
            { id: 'stimpack', count: 2 }
        ],
        hp: 100,
        maxHp: 100,
        xp: 0,
        lvl: 3,
        caps: 200,
        rads: 0,
        kills: 0,
        bestiary: {},
        perks: {},
        activeQuests: [],
        completedQuests: [],
        knownRecipes: ['craft_ammo'],
        explored: {},
        shop: { nextRestock: 0, stock: {}, merchantCaps: 1000 },
        isGameOver: false,
        inDialog: false
    };
    return { w, game, close: () => dom.window.close() };
}

test('Bestiarium-Jagd-Meisterschaft zählt Kills je Spezies, vergibt Stufenboni und Nebel des Krieges im Wiki', async () => {
    const { w, game, close } = setup();
    try {
        const bm = w.BestiaryMastery;
        assert.equal(bm.getKills('radRoach', game.state), 0);
        assert.equal(bm.getBonus('radRoach', game.state).tier, null);

        // Nebel des Krieges vor 1. Kill: Drop-% verborgen als ??%
        w.document.getElementById('view-container').innerHTML = wikiHtml;
        w.UI.renderWiki('monsters');
        const firstCard = w.document.querySelector('[data-monster-card="true"]');
        assert.ok(firstCard, 'Bestiarium-Karte erwartet');
        assert.match(firstCard.textContent, /\?\?%/, 'Vor dem 1. Kill sollten Drop-Chancen als ??% verborgen sein');

        // 5 Kills erreichen -> JÄGER I (+5% DMG)
        for (let i = 0; i < 4; i++) {
            const r = bm.recordKill({ id: 'radRoach', name: 'Rad-Kakerlake' }, game.state);
            assert.equal(r.unlockedTier, null);
        }
        const tier1 = bm.recordKill({ id: 'radRoach', name: 'Rad-Kakerlake' }, game.state);
        assert.equal(tier1.kills, 5);
        assert.equal(tier1.unlockedTier?.label, 'JÄGER I');

        const bonus = bm.getBonus('radRoach', game.state);
        assert.equal(bonus.dmgPct, 5);
        assert.equal(bonus.dmgMult, 1.05);
        assert.equal(bonus.nextThreshold, 15);

        // Nach Kills: Wiki zeigt ERLEGT: 5, JÄGER I und echte Prozentwerte statt ??%
        w.UI.renderWiki('monsters');
        const roachCard = [...w.document.querySelectorAll('[data-monster-card="true"]')].find(c => c.textContent.includes('Rad-Kakerlake'));
        assert.match(roachCard.textContent, /ERLEGT: 5/);
        assert.match(roachCard.textContent, /JÄGER I/);
        assert.doesNotMatch(roachCard.textContent, /\?\?%/);

        // Combat.win zählt ebenfalls sauber hoch
        game.state.enemy = { id: 'moleRat', name: 'Maulwurfsratte', hp: 0, maxHp: 15, dmg: 3, xp: 10, loot: 5, drops: [] };
        w.Combat.enemy = game.state.enemy;
        w.Combat.ended = false;
        w.Combat.win();
        assert.equal(bm.getKills('moleRat', game.state), 1);
    } finally {
        close();
    }
});

test('Schwarzes Brett in Rusty Springs erzeugt 3 Aufträge, verfolgt Kills/Material/Bosse und zahlt Belohnungen aus', () => {
    const { w, game, close } = setup();
    try {
        const bb = w.BountyBoard;
        const board = bb.getBoard(game.state);
        assert.equal(board.length, 3);
        assert.deepEqual(Array.from(board, c => c.kind), ['kill', 'collect', 'dungeon_boss']);

        // Rusty Springs zeigt Schwarzes Brett und öffnet Ansicht
        w.UI.renderCity();
        assert.match(w.document.body.textContent, /SCHWARZES BRETT/);
        w.UI.renderBountyBoard();
        assert.ok(w.document.getElementById('bounty-board-list'));

        // 1) Jagd-Auftrag annehmen & über onKill abschließen
        const killBounty = board[0];
        assert.equal(bb.accept(killBounty.id), true);
        for (let i = 0; i < killBounty.max; i++) bb.onKill(killBounty.target, { id: killBounty.target });
        assert.equal(bb.isReady(killBounty, game.state), true);
        const capsBefore = game.state.caps;
        assert.equal(bb.claim(killBounty.id), true);
        assert.equal(killBounty.status, 'claimed');
        assert.equal(game.state.caps, capsBefore + killBounty.reward.caps);

        // 2) Sammel-Auftrag annehmen & Material abgeben
        const colBounty = board[1];
        game.addToInventory(colBounty.target, colBounty.max);
        assert.equal(bb.accept(colBounty.id), true);
        assert.equal(bb.isReady(colBounty, game.state), true);
        assert.equal(bb.claim(colBounty.id), true);
        assert.equal(colBounty.status, 'claimed');

        // 3) Boss-Auftrag annehmen & über Boss-Kill abschließen -> schaltet Mod-Bauplan frei
        const bossBounty = board[2];
        assert.equal(bb.accept(bossBounty.id), true);
        bb.onKill('raider', { isBoss: true, bossDungeonType: bossBounty.target === 'any' ? 'market' : bossBounty.target });
        assert.equal(bb.isReady(bossBounty, game.state), true);
        assert.equal(bb.claim(bossBounty.id), true);
        assert.ok(game.state.knownRecipes.includes(bossBounty.reward.recipeId));

        // Wenn alle 3 erledigt sind, ist refresh kostenlos
        const capsNow = game.state.caps;
        assert.equal(bb.refresh(), true);
        assert.equal(game.state.caps, capsNow);
        assert.equal(bb.getBoard(game.state).length, 3);
    } finally {
        close();
    }
});

test('S.P.E.C.I.A.L.-Zufallsbegegnungen prüfen Attribute und öffnen ein sicheres Pip-Boy-Overlay', () => {
    const { w, game, close } = setup();
    try {
        const we = w.WastelandEvents;
        assert.equal(we.EVENTS.length >= 6, true);

        // Mit STR 5 scheitert der [STR 6]-Check am Vault-Tresor
        const ev = we.trigger('vault_safe');
        assert.ok(ev);
        assert.equal(game.state.inDialog, true);
        assert.match(w.document.body.textContent, /\[STR 6\] ✖ \(5\)/);
        const failRes = we.resolve('vault_safe', 0);
        assert.equal(failRes.tone, 'warn');
        assert.ok(game.state.hp < 100);

        // Mit STR 7 gelingt derselbe Check und bringt Belohnung
        game.state.stats.STR = 7;
        const capsBefore = game.state.caps;
        const okRes = we.resolve('vault_safe', 0);
        assert.equal(okRes.tone, 'success');
        assert.ok(game.state.caps > capsBefore);

        w.UI.leaveDialog();
        assert.equal(game.state.inDialog, false);
    } finally {
        close();
    }
});

test('CoopWalkActionGuard blockiert neue Phase-A-Aktionen während Koop-Laufsperre', () => {
    const { w, game, close } = setup();
    try {
        const token = w.CoopWalkActionGuard.acquire({ canRelease: () => true });
        const bId = w.BountyBoard.getBoard(game.state)[0].id;
        assert.equal(w.BountyBoard.accept(bId), false);
        assert.equal(w.BountyBoard.refresh(), false);
        assert.equal(w.WastelandEvents.trigger('vault_safe'), null);
        assert.equal(w.WastelandEvents.resolve('vault_safe', 0), null);
        w.CoopWalkActionGuard.release(token);
    } finally {
        close();
    }
});
