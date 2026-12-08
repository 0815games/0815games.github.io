import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';
import {loadBundle} from './helpers/load-bundle.mjs';
import {KNOWN_OVERRIDES} from '../entries.mjs';
import {startSharedCombat, advanceSharedCombat} from '../src/multiplayer/shared-combat-engine.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function bootTestGame() {
    const {window, dom} = loadBundle(join(ROOT, 'app.js'));
    window.Game.state = {
        inventory: [],
        caps: 100,
        equip: {weapon: {id: 'knife'}, body: null, head: null, hands: null, legs: null},
        perks: {},
        special: {},
        stats: {STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5},
        playerName: 'Tester',
        lvl: 3,
        xp: 0,
        kills: 0,
        hp: 100,
        maxHp: 100,
        rads: 0,
        buffs: [],
        saveSlot: 0,
        maxSlots: 15,
        quests: [],
        activeQuests: [],
        completedQuests: [],
        knownRecipes: [],
        explored: {},
        discoveredPOIs: {},
        sector: {x: 1, y: 1},
        player: {x: 10, y: 10, rot: 0},
        currentMap: Array.from({length: 50}, () => Array(50).fill('.')),
        view: 'map',
        inDialog: false,
    };
    window.Game.saveGame = () => {};
    return {window, dom, game: window.Game, combat: window.Combat, ui: window.UI, close: () => dom.window.close()};
}

test('Schwerpunkt 1: Minifizierung, SW-Precache aller Templates und minimale KNOWN_OVERRIDES', () => {
    const buildSrc = readFileSync(join(ROOT, 'build.mjs'), 'utf8');
    assert.match(buildSrc, /minify:\s*true/);
    assert.deepEqual(KNOWN_OVERRIDES, ['UI.renderCombat']);

    const swSrc = readFileSync(join(ROOT, 'shell/sw.js'), 'utf8');
    const templates = readdirSync(join(ROOT, 'templates')).filter(f => f.endsWith('.html'));
    assert.ok(templates.length >= 12);
    for (const tpl of templates) {
        assert.ok(swSrc.includes(`'./templates/${tpl}'`), `Template ${tpl} muss im SW-Precache stehen`);
    }
    assert.ok(swSrc.includes("'./docs/README.md'"));
    assert.ok(swSrc.includes("'./docs/change.log'"));
});

test('Schwerpunkt 2: Koop-Taktikaktionen DECKUNG (cover) und PARTNER HEILEN (aid) in Engine und UI', async () => {
    const teamId = 'a'.repeat(32);
    const battleId = 'b'.repeat(32);
    const encounterId = 'c'.repeat(32);
    const baseBattle = startSharedCombat({
        id: battleId,
        teamId,
        sectorX: 1,
        sectorY: 1,
        enemy: {id: 'raider', name: 'Raider', hp: 50, dmg: 20, xp: 25, loot: 15, drops: []},
        players: [
            {uid: 'alice', hp: 30, maxHp: 30, str: 5, per: 5, agi: 5, armor: 0, damage: 10, ranged: false, ammo: 0, ammoCost: 0, stimpacks: 2, heal: 12, crit: 5, weaponPerk: 0},
            {uid: 'bob', hp: 10, maxHp: 30, str: 5, per: 5, agi: 5, armor: 0, damage: 10, ranged: false, ammo: 0, ammoCost: 0, stimpacks: 0, heal: 12, crit: 5, weaponPerk: 0},
        ],
    });

    // Zug 0: Alice heilt Partner Bob per 'aid'
    const afterAid = advanceSharedCombat(baseBattle, {uid: 'alice', revision: 0, action: 'aid'}, () => 0.99);
    assert.equal(afterAid.players[0].stimpacks, 1);
    assert.equal(afterAid.players[1].hp, 22);
    assert.equal(afterAid.lastEvent.type, 'aid');
    assert.equal(afterAid.lastEvent.healed, 12);

    // Zug 1: Bob gibt Deckungsfeuer ('cover') -> halbiert/senkt kommenden Gegnerschaden (-35%) und -25% Trefferchance
    const afterCover = advanceSharedCombat(afterAid, {uid: 'bob', revision: 1, action: 'cover'}, () => 0.1);
    assert.equal(afterCover.coverGuard, undefined);
    assert.equal(afterCover.lastEvent.type, 'enemy');
    assert.equal(afterCover.lastEvent.after.type, 'cover');
    // Basis-Schaden 20 -> mit Deckungsfeuer Math.floor(20 * 0.65) = 13
    assert.equal(afterCover.lastEvent.damage, 13);

    // UI-Ansicht rendert DECKUNG & PARTNER HEILEN Buttons
    const script = readFileSync(join(ROOT, 'src/ui/ui_coop_combat.js'), 'utf8');
    const dom = new JSDOM('<body><main>SPIEL</main></body>', {url: 'https://example.test', runScripts: 'outside-only'});
    const w = dom.window;
    w.UI = {};
    w.CoopWalkActionGuard = {isBlocked: () => true, generation: () => 1};
    w.Game = {state: {playerName: 'Ada', hp: 30}};
    w.eval(script);
    const actionsSent = [];
    w.UI.openCoopCombatView({
        teamId,
        uid: 'alice',
        state: baseBattle,
        onAction: async cmd => { actionsSent.push(cmd); return afterAid; },
        onRetry: async () => afterAid,
        isCurrent: () => true,
        canClose: () => false,
    });
    const aidBtn = [...w.document.querySelectorAll('button')].find(b => b.textContent === 'PARTNER HEILEN');
    const coverBtn = [...w.document.querySelectorAll('button')].find(b => b.textContent === 'DECKUNG');
    assert.ok(aidBtn && !aidBtn.disabled, 'PARTNER HEILEN sollte aktiv sein, solange Partner verletzt & Stimpack vorhanden');
    assert.ok(coverBtn && !coverBtn.disabled, 'DECKUNG sollte aktiv sein');
    aidBtn.click();
    await new Promise(r => setImmediate(r));
    assert.equal(actionsSent[0]?.action, 'aid');
    dom.window.close();
});

test('Schwerpunkt 3: CHA stärkt Begleiter-Folgeschaden und END gibt natürliche Strahlungsresistenz', () => {
    const {window, game, close} = bootTestGame();
    try {
        // END <= 5 bleibt unverändert (100% Strahlung ohne Ausrüstung)
        game.state.stats.END = 5;
        assert.equal(game.strahlungsDosis(100), 100);

        // END = 10 senkt Strahlung um +15% ((10-5)*3%)
        game.state.stats.END = 10;
        assert.equal(game.strahlungsDosis(100), 85);

        // CHA stärkt CompanionSystem.performFollowUp
        const firstCompId = Object.keys(window.CompanionSystem.ROSTER)[0];
        assert.ok(firstCompId, 'Mindestens ein Begleiter muss im ROSTER definiert sein');
        game.state.companions = {active: firstCompId, unlocked: [firstCompId], xp: {[firstCompId]: 0}, stance: 'offensive'};
        const runFollowUp = () => {
            const enemy = {name: 'Test', hp: 500, maxHp: 500};
            const origRand = window.Math.random;
            window.Math.random = () => 0.5;
            try {
                window.CompanionSystem.performFollowUp(enemy);
                return 500 - enemy.hp;
            } finally {
                window.Math.random = origRand;
            }
        };
        game.state.stats.CHA = 5;
        const dmgLowCha = runFollowUp();
        game.state.stats.CHA = 10;
        const dmgHighCha = runFollowUp();
        assert.ok(dmgHighCha > dmgLowCha, `CHA 10 (${dmgHighCha}) sollte mehr Begleiterschaden machen als CHA 5 (${dmgLowCha})`);
    } finally {
        close();
    }
});

test('Schwerpunkt 4: Haptik-Einstellung und PipAudio.vibrate / Waffensound-Profile', () => {
    const {window, ui, close} = bootTestGame();
    try {
        const vibrated = [];
        window.navigator.vibrate = pattern => { vibrated.push(pattern); return true; };
        assert.equal(window.PipSettings.get('haptics'), true);

        window.PipAudio.vibrate(25);
        assert.deepEqual(vibrated, [25]);

        window.PipSettings.set('haptics', false);
        window.PipAudio.vibrate(40);
        assert.deepEqual(vibrated, [25], 'Deaktivierte Haptik darf navigator.vibrate nicht aufrufen');

        // UI.showSettings zeigt [data-setting-toggle="haptics"]
        ui.showSettings();
        const toggle = window.document.querySelector('[data-setting-toggle="haptics"]');
        assert.ok(toggle, 'Haptik-Schalter muss in Einstellungen vorhanden sein');
        assert.match(toggle.textContent, /AUS/);

        // Neue Sound-Event-Profile lösen ohne Fehler aus
        window.PipSettings.set('sound', true);
        for (const ev of ['shot_laser', 'shot_plasma', 'shot_gun', 'shot_melee', 'ping', 'trade']) {
            assert.doesNotThrow(() => window.PipAudio.play(ev));
        }
    } finally {
        close();
    }
});
