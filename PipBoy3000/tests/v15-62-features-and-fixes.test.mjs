import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { loadBundle } from './helpers/load-bundle.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, '..');
const BUNDLE = join(ROOT, 'app.js');

function setupGameDom(bodyHtml = '<div id="view-container"></div><div id="inventory-list"></div><button id="btn-inv"></button><button id="btn-menu-toggle"></button>') {
    const { window: w } = loadBundle(BUNDLE);
    w.document.body.innerHTML = bodyHtml;
    if (w.UI && w.UI.els) {
        w.UI.els.btnInv = w.document.getElementById('btn-inv');
        w.UI.els.btnMenu = w.document.getElementById('btn-menu-toggle');
    }
    return w;
}

test('Paket 1: Taschenlampen-Upgrades an Werkbank wirken nur nachts & in Dungeons', () => {
    const w = setupGameDom();
    try {
        const { Game, UI, FlashlightSystem } = w;
        assert.ok(FlashlightSystem, 'FlashlightSystem existiert');
        assert.equal(Game.recipes.length, 77, 'recipes.json bleibt bei exakt 77 Rezepten');

        Game.state = {
            lvl: 6,
            view: 'map',
            dungeonLevel: 0,
            sector: { x: 4, y: 4 },
            currentBiome: 'wasteland',
            currentMap: Array.from({ length: 50 }, () => Array(50).fill('.')),
            player: { x: 25, y: 25, rot: 0 },
            equip: {},
            inventory: [
                { id: 'junk_metal', count: 5 },
                { id: 'plastic', count: 5 },
                { id: 'screws', count: 5 },
                { id: 'copper', count: 5 },
                { id: 'circuit', count: 5 },
                { id: 'adhesive', count: 5 }
            ],
            explored: {},
            knownRecipes: [],
            flashlightLevel: 1
        };
        Game.saveGame = () => {};
        w.UI.log = () => {};

        assert.equal(FlashlightSystem.getLevel(Game.state), 1);
        assert.equal(FlashlightSystem.getSpec(Game.state).nightRevealRadius, 5);

        // Werkbank zeigt Taschenlampen-Upgrade-Karte
        UI.renderCrafting('create');
        const flCard = w.document.getElementById('workbench-flashlight-card');
        const flBtn = w.document.getElementById('btn-upgrade-flashlight');
        assert.ok(flCard, 'Werkbank zeigt #workbench-flashlight-card');
        assert.ok(flBtn && !flBtn.disabled, 'Upgrade-Button aktiv bei vorhandenem Material');

        // Aufrüsten auf Stufe 2 & 3
        assert.equal(Game.upgradeFlashlight(), true);
        assert.equal(FlashlightSystem.getLevel(Game.state), 2);
        assert.equal(Game.upgradeFlashlight(), true);
        assert.equal(FlashlightSystem.getLevel(Game.state), 3);
        assert.equal(FlashlightSystem.getSpec(Game.state).nightRevealRadius, 10);

        // Tageslicht wird durch Taschenlampe NICHT erweitert, Nacht & Dungeon schon
        w.WorldTime = { getDarkness: () => 0.0 };
        Game.state.explored = {};
        Game.reveal(25, 25);
        const dayGrid = w.ExploredCodec.decodeGrid(Game.state.explored['s:4,4'], 2500);
        assert.equal(dayGrid[25 * 50 + (25 + 6)], ' ', 'Tagsüber bleibt Standard-Aufklärungsradius (3)');

        w.WorldTime = { getDarkness: () => 0.85 };
        Game.state.explored = {};
        Game.reveal(25, 25);
        const nightGrid = w.ExploredCodec.decodeGrid(Game.state.explored['s:4,4'], 2500);
        assert.notEqual(nightGrid[25 * 50 + (25 + 8)], ' ', 'Nachts erweitert Stufe-3-Lampe den Sichtradius');

        // 3D & 2D Renderer nutzen FlashlightSystem
        const stageSrc = readFileSync(join(ROOT, 'src/game/world3d/overworld_stage.js'), 'utf8');
        const renderSrc = readFileSync(join(ROOT, 'src/game/game_render.js'), 'utf8');
        assert.match(stageSrc, /FlashlightSystem\.getSpec/);
        assert.match(renderSrc, /FlashlightSystem\.getSpec/);
    } finally {
        w.close();
    }
});

test('Paket 2: Inventar-NEU erscheint nur bei wirklich neuen Items und verschwindet erst beim Antippen', () => {
    const w = setupGameDom();
    try {
        const { Game, UI } = w;
        Game.state = {
            lvl: 1,
            view: 'inventory',
            stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
            equip: {},
            inventory: [{ id: 'stimpack', count: 1 }],
            knownItems: { stimpack: true },
            unreadNewItems: {}
        };
        Game.updateWeight = () => {};
        Game.syncAmmo = () => {};
        w.UI.log = () => {};

        // 1. Bekanntes Item aufnehmen -> kein alert, kein unreadNewItems
        assert.equal(Game.addToInventory('stimpack', 2), true);
        assert.equal(w.document.getElementById('btn-inv').classList.contains('alert-glow-yellow'), false);
        assert.equal(Object.keys(Game.state.unreadNewItems).length, 0);

        // 2. Wirklich neues Item aufnehmen -> alert + unreadNewItems gesetzt
        assert.equal(Game.addToInventory('radaway', 1), true);
        assert.equal(w.document.getElementById('btn-inv').classList.contains('alert-glow-yellow'), true);
        assert.equal(Game.state.unreadNewItems.radaway, true);

        // 3. Inventar öffnen & hovern -> NEU bleibt bestehen!
        UI.renderInventory();
        const cards = Array.from(w.document.querySelectorAll('#inventory-list > div'));
        const radCard = cards.find(el => (el.textContent || '').includes('RadAway'));
        const stimCard = cards.find(el => (el.textContent || '').includes('Stimpack'));
        assert.ok(radCard && radCard.classList.contains('new-item-glow'), 'Neues Item leuchtet');
        assert.ok(radCard.querySelector('.new-item-badge'), 'Neues Item zeigt NEU-Badge');
        assert.ok(stimCard && !stimCard.classList.contains('new-item-glow'), 'Bekanntes Item leuchtet nicht');

        radCard.dispatchEvent(new w.MouseEvent('mouseenter', { bubbles: true }));
        assert.equal(radCard.classList.contains('new-item-glow'), true, 'Hover darf NEU-Markierung nicht löschen');

        // 4. Antippen (Click) löscht NEU-Markierung & btn-inv Alert
        UI.showItemConfirm = () => {};
        radCard.click();
        assert.equal(radCard.classList.contains('new-item-glow'), false, 'Klick entfernt .new-item-glow');
        assert.equal(radCard.querySelector('.new-item-badge'), null, 'Klick entfernt NEU-Badge');
        assert.equal(w.document.getElementById('btn-inv').classList.contains('alert-glow-yellow'), false, 'btn-inv leuchtet nicht mehr');

        const styleCss = readFileSync(join(ROOT, 'shell/style.css'), 'utf8');
        assert.match(styleCss, /\.new-item-glow\s*\{/);
        assert.match(styleCss, /\.new-item-badge\s*\{/);
    } finally {
        w.close();
    }
});

test('Paket 3: Schlankes V.A.T.S. mit ⓘ-Toggle & Fernkampf auf Kachel-Distanz inkl. Kampf-Abfrage', () => {
    const combatHtml = readFileSync(join(ROOT, 'templates/combat.html'), 'utf8');
    const w = setupGameDom(`<div id="view-container">${combatHtml}</div><div id="game-screen"></div>`);
    try {
        const { Game, Combat, UI } = w;
        Game.state = {
            lvl: 3,
            hp: 100,
            maxHp: 100,
            view: 'map',
            dungeonLevel: 0,
            sector: { x: 4, y: 4 },
            currentMap: Array.from({ length: 50 }, () => Array(50).fill('.')),
            player: { x: 10, y: 10, rot: 0 },
            stats: { STR: 5, PER: 6, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
            perks: {},
            equip: { weapon: { id: 'hunting_rifle', name: 'Jagdgewehr', baseDmg: 16, ammoType: 'ammo_308', ammoCost: 1, type: 'weapon' } },
            inventory: [{ id: 'ammo_308', count: 12 }],
            monsters: [{ id: 'wildDog', name: 'Wilder Hund', x: 15, y: 10, hp: 40, maxHp: 40, dmg: 10, xp: 15, underTile: '.' }]
        };
        Game.state.currentMap[10][15] = 'M';
        w.UI.log = () => {};

        // Reichweiten-Check & Kampfabfrage bei Klick auf Monster-Kachel
        const eng = Combat.canEngageAtRange(Game.state, Game.state.monsters[0], 15, 10);
        assert.equal(eng.ok, true, 'Fernkampfwaffe mit Munition & LOS in Reichweite (5 <= 7)');
        assert.equal(eng.dist, 5);

        const startedWalk = UI._startSectorAutoWalk(15, 10);
        assert.equal(startedWalk, true);
        const promptEl = w.document.getElementById('ranged-combat-prompt');
        assert.ok(promptEl, 'Kampf-Start-Abfrage #ranged-combat-prompt wird angezeigt');

        // Bestätigen startet Fernkampf auf Distanz 5
        promptEl.querySelector('#btn-ranged-prompt-start').click();
        assert.equal(Combat.distance, 5, 'V.A.T.S. startet auf Kachel-Distanz 5');
        assert.equal(Game.state.currentMap[10][15], '.', 'Monster-Marker wurde von der Karte entfernt');

        // UI rendert schlank mit ⓘ-Toggle (default eingeklappt)
        UI.switchView = async () => true;
        UI.renderCombat();
        const root = w.document.querySelector('[data-vats-root="1"]');
        assert.ok(root.classList.contains('vats-info-collapsed'), 'Detail-Leisten standardmäßig hinter ⓘ eingeklappt');
        UI.toggleVatsInfo();
        assert.equal(root.classList.contains('vats-info-collapsed'), false, 'ⓘ-Toggle öffnet Detail-Leisten');

        // Nahkampf-Gegner auf Distanz 5 rückt vor statt Spieler sofort zu treffen
        Combat.enemy = Game.state.enemy;
        Combat.ended = false;
        Combat.turn = 'enemy';
        Combat.enemyTurn();
        assert.equal(Game.state.hp, 100, 'Nahkampf-Gegner darf auf Distanz > 1 keinen Sofort-Treffer landen');
        assert.equal(Combat.distance, 3, 'Schneller Wilder Hund rückt um 2 Felder vor (5 -> 3)');
    } finally {
        w.close();
    }
});

test('Paket 4: 3 wählbare 3D-Handysteuerungen + stufenlose Bewegung + Tutorial-Update', () => {
    const w = setupGameDom('<div id="world3d-stage"></div><div id="view-container"></div>');
    try {
        const { Game, UI, PipSettings } = w;
        assert.equal(PipSettings.get('controls3dMode'), 'stick_cam', 'Touch-Standard ist stick_cam');

        Game.state = {
            view: 'map',
            inDialog: false,
            isGameOver: false,
            dungeonLevel: 0,
            sector: { x: 4, y: 4 },
            currentMap: Array.from({ length: 50 }, () => Array(50).fill('.')),
            player: { x: 10, y: 10, rot: 0 },
            explored: {},
            monsters: []
        };
        Game.reveal = () => {};
        Game.saveGame = () => {};
        w.UI.log = () => {};
        w.UI._seenTouchInput = true;

        const stage = w.document.getElementById('world3d-stage');
        UI.init3dTouchControls(stage);
        assert.equal(w.document.getElementById('touch-3d-stick-pad').classList.contains('hidden'), false, 'Stick im Modus stick_cam sichtbar');
        assert.equal(w.document.getElementById('touch-3d-run-panel').classList.contains('hidden'), true);

        // Stufenloses Laufen über > 5 Schritte ohne 5-Schritt-Abbruch
        for (let i = 0; i < 8; i++) UI._step3dContinuous(1, 0);
        assert.equal(Game.state.player.x, 18, '3D-Touch-Steuerung bewegt ohne 5-Schritt-Limit');

        // Umschalten auf autorun_cam & tap_cam
        PipSettings.set('controls3dMode', 'autorun_cam');
        assert.equal(w.document.getElementById('touch-3d-run-panel').classList.contains('hidden'), false, 'Lauf-Knopf-Panel bei autorun_cam sichtbar');
        assert.equal(w.document.getElementById('touch-3d-stick-pad').classList.contains('hidden'), true);

        PipSettings.set('controls3dMode', 'tap_cam');
        assert.equal(w.document.getElementById('touch-3d-controls').classList.contains('hidden'), true, 'Overlay bei tap_cam ausgeblendet');

        const tutSrc = readFileSync(join(ROOT, 'src/ui/ui_tutorial.js'), 'utf8');
        assert.match(tutSrc, /Linker Stick \+ Rechte Kamera/);
        assert.match(tutSrc, /Lauf-Knopf \/ Auto-Lauf/);
        assert.match(tutSrc, /Taschenlampe/);
    } finally {
        w.close();
    }
});

test('Paket 5: Monster-Sichtkegel & Leash-Abbruch sowie kein Haus-Rendering für Nachbarsektor-M', () => {
    const stageSrc = readFileSync(join(ROOT, 'src/game/world3d/overworld_stage.js'), 'utf8');
    const rimMatch = stageSrc.match(/edgeDist\s*<=\s*9\s*&&\s*\[([^\]]+)\]\.includes\(ch\)/);
    assert.ok(rimMatch, 'poiRim-Filter gefunden');
    assert.equal(rimMatch[1].includes("'M'"), false, 'Nachbarsektor-poiRim darf kein M als Standard-Haus rendern');

    const w = setupGameDom();
    try {
        const { Game, SectorCreatures } = w;
        const map = Array.from({ length: 50 }, () => Array(50).fill('.'));
        map[20][25] = 'M';
        const dog = {
            id: 'wildDog',
            name: 'Wilder Hund',
            x: 25,
            y: 20,
            rot: 0, // Blickt nach Norden (y-), Spieler steht südlich (hinter dem Rücken!)
            aggroRange: 5,
            movePeriod: 1,
            underTile: '.',
            alerted: false
        };
        Game.state = {
            view: 'map',
            dungeonLevel: 0,
            sector: { x: 4, y: 4 },
            currentMap: map,
            player: { x: 25, y: 24, rot: 0 },
            monsters: [dog],
            sectorMonsters: { '4,4': [dog] }
        };

        // 1. Hinter dem Rücken (Distanz 4, außerhalb Sichtkegel) -> nicht alarmiert
        SectorCreatures.stepCreatures(Game, 'turn');
        assert.equal(dog.alerted, false, 'Gegner hinter dem Sichtkegel auf Distanz 4 erkennt Spieler nicht sofort');

        // 2. Nach Sichtverlust (Wand blockiert) fällt Aggro nach 3 Zügen ab
        dog.alerted = true;
        dog.homeX = 25;
        dog.homeY = 20;
        dog.lostSightTicks = 0;
        map[22][25] = '#'; // Wand zwischen Spieler und Hund
        for (let i = 0; i < 3; i++) SectorCreatures.stepCreatures(Game, 'turn');
        assert.equal(dog.alerted, false, 'Nach 3 Zügen ohne Sichtlinie bricht Verfolgung sauber ab');

        // 3. Zu weit vom Heimat-Revier (Leash-Distanz überschritten) -> bricht Verfolgung ab
        map[22][25] = '.';
        dog.alerted = true;
        dog.homeX = 10;
        dog.homeY = 10;
        dog.x = 25;
        dog.y = 20;
        map[20][25] = 'M';
        Game.state.player = { x: 25, y: 22, rot: 0 };
        SectorCreatures.stepCreatures(Game, 'turn');
        assert.equal(dog.alerted, false, 'Außerhalb der Leash-Distanz bricht Verfolgung sauber ab');
    } finally {
        w.close();
    }
});
