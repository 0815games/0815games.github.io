import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { JSDOM } from 'jsdom';

const ROOT = path.resolve(import.meta.dirname, '..');

function loadScripts(files, extraGlobals = {}) {
    const dom = new JSDOM('<!doctype html><html><body><div id="char-select-screen"><span id="char-slot-counter"></span><div id="char-coop-recovery-banner" class="hidden"><div id="char-coop-recovery-text"></div><button id="btn-char-coop-recover"></button></div><div id="char-slots-list"></div></div><div id="new-char-overlay" class="hidden"><input id="new-char-name" /><input id="new-char-hardcore" type="checkbox" /></div><div id="combat-log"></div><div id="vats-weapon-mods-bar"></div><div id="vats-debuffs-bar"></div><div id="vats-boss-telegraph"></div></body></html>', {
        url: 'http://localhost/'
    });
    const { window } = dom;
    window.console = console;
    window.UI = window.UI || {};
    window.Game = window.Game || { state: null };
    window.Network = window.Network || { active: false };
    window.Combat = window.Combat || {};
    Object.assign(window, extraGlobals);

    const ctx = vm.createContext({
        window,
        document: window.document,
        console,
        Math,
        Date,
        JSON,
        Number,
        String,
        Boolean,
        Array,
        Object,
        Set,
        Map,
        Uint8Array,
        Int32Array,
        Float32Array,
        Promise,
        setTimeout: extraGlobals.setTimeout || setTimeout,
        clearTimeout: extraGlobals.clearTimeout || clearTimeout,
        setInterval: extraGlobals.setInterval || setInterval,
        clearInterval: extraGlobals.clearInterval || clearInterval,
        MutationObserver: window.MutationObserver,
        localStorage: window.localStorage,
        location: window.location,
        UI: window.UI,
        Game: window.Game,
        Network: window.Network,
        Combat: window.Combat
    });
    for (const rel of files) {
        const code = fs.readFileSync(path.join(ROOT, rel), 'utf8');
        vm.runInContext(code, ctx, { filename: rel });
    }
    return { dom, window, ctx };
}

test('Permadeath: Combat.enemyTurn, getSafeWeapon und V.A.T.S.-UI crashen nicht bei Tod/null-State', () => {
    const timers = [];
    const deletedSlots = [];
    const showCalls = [];
    const { window, ctx } = loadScripts(
        ['src/game/game_combat.js', 'src/ui/ui_view_combat.js', 'src/ui/ui_render_overlays.js'],
        {
            setTimeout: (fn) => { timers.push(fn); return timers.length; },
            clearTimeout: () => {}
        }
    );
    ctx.Math = Object.create(Math);
    ctx.Math.random = () => 0.1;

    window.Game.state = {
        saveSlot: 2,
        playerName: 'HUGO',
        hp: 5,
        maxHp: 100,
        lvl: 10,
        equip: { weapon: { id: 'fists', name: 'Fäuste', baseDmg: 2 }, body: null },
        inventory: [],
        stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
        view: 'combat'
    };
    window.Game.getStat = () => 5;
    window.Game.equipDef = () => 0;
    window.Game.deleteSave = (slot) => {
        deletedSlots.push(slot);
        window.Game.state = null;
    };
    Object.assign(window.Network, {
        active: true,
        registerDeath: () => {},
        deleteSlot: (slot) => {
            deletedSlots.push(`cloud:${slot}`);
            return Promise.resolve();
        }
    });

    const origShow = window.UI.showGameOver;
    window.UI.showGameOver = function () {
        showCalls.push('showGameOver');
        return origShow.call(this);
    };
    window.UI.els = {};
    window.UI.log = () => {};
    window.UI.update = () => {};
    window.Combat.enemy = { id: 'raider', name: 'Raider', hp: 50, maxHp: 50, dmg: 999 };
    window.Combat.render = () => window.UI.renderCombat();
    window.Combat.log = () => {};
    window.Combat.triggerFeedback = () => {};

    assert.doesNotThrow(() => window.Combat.enemyTurn());
    assert.deepEqual(showCalls, ['showGameOver']);
    // Cloud-Löschung genau für Slot 2 und kein doppeltes Game.deleteSave(0)
    assert.deepEqual(deletedSlots, ['cloud:2']);
    assert.equal(window.Game.state.saveSlot, -1);

    // Auch nach Nullsetzen von Game.state crashen getSafeWeapon & V.A.T.S.-UI nicht
    window.Game.state = null;
    assert.equal(window.Combat.getSafeWeapon().id, 'fists');
    assert.doesNotThrow(() => window.UI.renderCombat());
    assert.doesNotThrow(() => window.UI.applyVatsStyle());
    assert.doesNotThrow(() => window.UI.updateVatsStatusBars({ name: 'Raider' }));
});

test('WorldGen: Jede Kiste (X) in Ruinen und Überland-Sektoren ist begehbar erreichbar', () => {
    const { window } = loadScripts(['src/game/game_world_gen.js']);
    const WG = window.WorldGen;

    // 1. Isolierte Ruinen mit Kiste
    for (let s = 1; s <= 120; s++) {
        let seed = s * 997;
        const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
        const map = Array.from({ length: 12 }, () => Array(12).fill('.'));
        WG.placeHouseRuin(map, 3, 3, rnd);
        for (let y = 0; y < 12; y++) {
            for (let x = 0; x < 12; x++) {
                if (map[y][x] === 'X') {
                    const hasOpenDoor = [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => map[y + dy]?.[x + dx] === '.');
                    assert.ok(hasOpenDoor, `Ruine (Seed ${s}) hat eingemauerte Kiste bei (${x},${y})`);
                }
            }
        }
    }

    // 2. Vollständige Sektoren inkl. gemeldeter Sektor 7,2 und 7,3
    const passable = new Set(['.', ',', '_', ';', '"', 'h', '=', '+', 'r', 'v', 'E', 'B', '!', 'b', 'p', 'N', 'W', 'V', 'C', 'O', 'Z', 'G', 'S', 'H', 'A', 'R', 'K']);
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    const checkSector = (sx, sy, worldSeed) => {
        WG.setSeed(worldSeed);
        const map = WG.createSector(50, 50, sx, sy);
        const vis = Array.from({ length: 50 }, () => new Uint8Array(50));
        let start = null;
        if (passable.has(map[25][25])) start = [25, 25];
        else {
            for (let r = 1; r < 25 && !start; r++) {
                for (let dy = -r; dy <= r && !start; dy++) {
                    for (let dx = -r; dx <= r && !start; dx++) {
                        const nx = 25 + dx, ny = 25 + dy;
                        if (nx >= 0 && nx < 50 && ny >= 0 && ny < 50 && passable.has(map[ny][nx])) start = [nx, ny];
                    }
                }
            }
        }
        assert.ok(start, `Kein Startpunkt in Sektor ${sx},${sy}`);
        const q = [start];
        vis[start[1]][start[0]] = 1;
        for (let i = 0; i < q.length; i++) {
            const [cx, cy] = q[i];
            for (const [dx, dy] of dirs) {
                const nx = cx + dx, ny = cy + dy;
                if (nx < 0 || nx >= 50 || ny < 0 || ny >= 50 || vis[ny][nx]) continue;
                if (!passable.has(map[ny][nx])) continue;
                vis[ny][nx] = 1;
                q.push([nx, ny]);
            }
        }
        for (let y = 0; y < 50; y++) {
            for (let x = 0; x < 50; x++) {
                if (map[y][x] === 'X') {
                    const ok = dirs.some(([dx, dy]) => {
                        const nx = x + dx, ny = y + dy;
                        return nx >= 0 && nx < 50 && ny >= 0 && ny < 50 && vis[ny][nx] === 1;
                    });
                    assert.ok(ok, `Unerreichbare Kiste in Sektor (${sx},${sy}) bei (${x},${y}) mit Seed ${worldSeed}`);
                }
            }
        }
    };

    for (const seed of [12345, 77777, 99123]) {
        for (const [sx, sy] of [[7, 2], [7, 3], [2, 3], [4, 4], [2, 8], [8, 2], [0, 0], [9, 9]]) {
            checkSector(sx, sy, seed);
        }
    }
});

test('Hügel und Berge: WorldGen erzeugt begehbare Hügel (h) zusätzlich zu Bergen (^/Y) und Worldmap/Renderer unterstützen sie', () => {
    const { window } = loadScripts(['src/game/game_world_gen.js', 'src/game/game_render.js']);
    const WG = window.WorldGen;
    WG.setSeed(12345);

    let hillCount = 0;
    let mountainCount = 0;
    for (let sy = 0; sy < 10; sy++) {
        for (let sx = 0; sx < 10; sx++) {
            const m = WG.createSector(50, 50, sx, sy);
            for (let y = 0; y < 50; y++) {
                for (let x = 0; x < 50; x++) {
                    if (m[y][x] === 'h') hillCount++;
                    if (m[y][x] === '^' || m[y][x] === 'Y') mountainCount++;
                }
            }
        }
    }
    assert.ok(hillCount > 100, `Erwarte spürbare Hügel-Tiles ('h'), gefunden: ${hillCount}`);
    assert.ok(mountainCount > 50, `Erwarte Berg-Tiles ('^'/'Y'), gefunden: ${mountainCount}`);

    // drawFloorDetail rendert 'h' ohne Fehler und checkLineOfSight sieht über 'h' hinweg
    window.Game.MAP_W = 10;
    window.Game.MAP_H = 10;
    window.Game.state = {
        currentMap: Array.from({ length: 10 }, () => Array(10).fill('h')),
        currentBiome: 'mountain',
        dungeonLevel: 0
    };
    const calls = [];
    const mockCtx = {
        fillStyle: '',
        strokeStyle: '',
        lineWidth: 1,
        fillRect: (...a) => calls.push(['fillRect', ...a]),
        beginPath: () => {},
        moveTo: () => {},
        lineTo: () => {},
        quadraticCurveTo: () => {},
        ellipse: () => {},
        fill: () => {},
        stroke: () => {}
    };
    assert.doesNotThrow(() => window.Game.drawFloorDetail(mockCtx, 2, 2, 'h', { center: 'mountain', west: 'mountain', east: 'mountain', north: 'mountain', south: 'mountain' }));
    assert.ok(calls.length >= 3);
    assert.equal(window.Game.checkLineOfSight(0, 0, 5, 5), true);
});

test('Charakterwahl: Nach Tod/Lücke rücken Charaktere nach oben und Dossier zeigt Standort, Level, EXP, TP, KK & Waffe', () => {
    const compactedLog = [];
    const { window, ctx, document } = (() => {
        const res = loadScripts(['src/ui/ui_core.js', 'src/ui/ui_render_views.js'], {
            setTimeout: () => 0,
            clearTimeout: () => {}
        });
        return { ...res, document: res.window.document };
    })();

    window.UI.els = {
        charSelectScreen: document.getElementById('char-select-screen'),
        charSlotsList: document.getElementById('char-slots-list'),
        charCoopRecoveryBanner: document.getElementById('char-coop-recovery-banner'),
        charCoopRecoveryText: document.getElementById('char-coop-recovery-text'),
        newCharOverlay: document.getElementById('new-char-overlay'),
        inputNewCharName: document.getElementById('new-char-name'),
        chkHardcoreMode: document.getElementById('new-char-hardcore')
    };
    const startedGames = [];
    window.UI.startGame = (save, slot) => { startedGames.push({ save, slot }); };
    window.Game.expToNextLevel = (lvl) => lvl * 100;
    Object.assign(window.Network, {
        active: true,
        myId: 'u1',
        sessionId: 's1',
        db: {},
        compactSlots: (compacted, movedFrom) => {
            compactedLog.push({ keys: Object.keys(compacted), movedFrom });
            return Promise.resolve(true);
        }
    });

    const sparseSaves = {
        // Slot 0 fehlt (z. B. verstorben)
        1: {
            playerName: 'HUGO',
            lvl: 47,
            xp: 1410,
            hp: 185,
            maxHp: 210,
            rads: 12,
            caps: 1450,
            kills: 88,
            zone: 'Rusty Springs',
            sector: { x: 7, y: 7 },
            equip: { weapon: { id: 'gauss', props: { name: 'Gauss-Gewehr' } }, body: { id: 'combat', props: { name: 'Kampfrüstung' } } },
            saveSlot: 1
        },
        3: {
            playerName: 'NOVA',
            lvl: 12,
            xp: 300,
            hp: 90,
            maxHp: 110,
            caps: 220,
            currentBiome: 'mountain',
            sector: { x: 7, y: 3 },
            hardcoreMode: true,
            saveSlot: 3
        }
    };

    window.UI.renderCharacterSelection(sparseSaves);

    assert.equal(window.UI.currentSaves[0].playerName, 'HUGO');
    assert.equal(window.UI.currentSaves[0].saveSlot, 0);
    assert.equal(window.UI.currentSaves[1].playerName, 'NOVA');
    assert.equal(window.UI.currentSaves[1].saveSlot, 1);
    assert.equal(window.UI.currentSaves[2], undefined);
    assert.equal(compactedLog.length, 1);
    assert.deepEqual([...compactedLog[0].movedFrom], [1, 3]);

    const slotsHtml = document.getElementById('char-slots-list').innerHTML;
    assert.match(slotsHtml, /HUGO/);
    assert.match(slotsHtml, /47/);
    assert.match(slotsHtml, /Rusty Springs · Sektor \[7,7\]/);
    assert.match(slotsHtml, /EXP 1\.410\/4\.700/);
    assert.match(slotsHtml, /TP 185\/210/);
    assert.match(slotsHtml, /Gauss-Gewehr/);
    assert.match(slotsHtml, /1\.450 KK/);
    assert.match(slotsHtml, /NOVA/);
    assert.match(slotsHtml, /Gebirge · Sektor \[7,3\]/);
    assert.equal(document.getElementById('char-slot-counter').textContent, '2 / 5 AKTEN');

    // Erster Kindknoten ist HUGO (kein '+ FREIER PLATZ' ganz oben!)
    const listChildren = document.getElementById('char-slots-list').children;
    const firstSlotText = listChildren[0].textContent;
    assert.match(firstSlotText, /HUGO/);
    assert.doesNotMatch(firstSlotText, /FREIER PLATZ/);

    // Initial sind ALLE Charakterkarten eingeklappt (kein auto-select auf Slot 0)
    assert.equal(window.UI.selectedSlot, -1);
    for (let i = 0; i < 5; i++) {
        assert.equal(listChildren[i].classList.contains('is-expanded'), false);
        assert.equal(listChildren[i].classList.contains('active-slot'), false);
        assert.equal(listChildren[i].getAttribute('aria-expanded'), 'false');
    }

    // 1. Klick auf Slot 0 klappt exakt Slot 0 auf, ohne zu starten (START & LÖSCHEN liegen in den Details)
    listChildren[0].onclick();
    assert.equal(window.UI.selectedSlot, 0);
    assert.equal(listChildren[0].classList.contains('is-expanded'), true);
    assert.equal(listChildren[0].getAttribute('aria-expanded'), 'true');
    assert.equal(listChildren[1].classList.contains('is-expanded'), false);
    assert.equal(startedGames.length, 0);
    const slot0DetailsHtml = listChildren[0].querySelector('.char-slot-details').innerHTML;
    assert.match(slot0DetailsHtml, /START ▶/);
    assert.match(slot0DetailsHtml, /LÖSCHEN/);

    // Toggle-Button klappt offene Karte wieder zu, ohne zu starten
    window.UI.toggleCharSlot(0, { stopPropagation() {} });
    assert.equal(window.UI.selectedSlot, -1);
    assert.equal(listChildren[0].classList.contains('is-expanded'), false);
    assert.equal(startedGames.length, 0);

    // Erneutes Öffnen + 2. Klick auf dieselbe offene Karte startet das Spiel (Option B)
    listChildren[0].onclick();
    assert.equal(startedGames.length, 0);
    listChildren[0].onclick();
    assert.equal(startedGames.length, 1);
    assert.equal(startedGames[0].slot, 0);
    assert.equal(startedGames[0].save.playerName, 'HUGO');

    // Klick auf den nächstfreien Platz (Slot 2) klappt ihn auf und zeigt ERSTELLEN ＋ in den Details
    listChildren[2].onclick();
    assert.equal(window.UI.selectedSlot, 2);
    assert.equal(listChildren[0].classList.contains('is-expanded'), false);
    assert.equal(listChildren[2].classList.contains('is-expanded'), true);
    assert.match(listChildren[2].querySelector('.char-slot-details').innerHTML, /ERSTELLEN ＋/);
    // 2. Klick auf den aufgeklappten freien Platz öffnet die Charaktererstellung
    assert.equal(document.getElementById('new-char-overlay').classList.contains('hidden'), true);
    listChildren[2].onclick();
    assert.equal(document.getElementById('new-char-overlay').classList.contains('hidden'), false);

    // Koop-Recovery-Sperre: Slots dürfen NICHT verschoben werden
    compactedLog.length = 0;
    window.CoopReloadBarrier = ctx.CoopReloadBarrier = { isBlocked: () => true };
    window.UI.renderCharacterSelection({ 2: { playerName: 'GAST', lvl: 5, hp: 50, maxHp: 50, saveSlot: 2 } });
    assert.equal(window.UI.currentSaves[2].playerName, 'GAST');
    assert.equal(compactedLog.length, 0);
});

test('Boot, Login, Charakterwahl & Lade-Overlay teilen sich denselben CRT-Röhrenmonitor samt Hardware-Rahmen', () => {
    const html = fs.readFileSync(path.join(ROOT, 'shell', 'index.html'), 'utf8');
    const css = fs.readFileSync(path.join(ROOT, 'shell', 'style.css'), 'utf8');

    // Hardware-Leisten oben & unten im #pipboy-case vorhanden
    assert.match(html, /class="pip-hardware-top"/);
    assert.match(html, /class="pip-hardware-bar"/);

    // Pre-Game-Screens nutzen die gemeinsame Röhrenmonitor-Klasse inkl. CRT-Glas & Scanlines
    for (const id of ['login-screen', 'char-select-screen', 'spawn-screen']) {
        const re = new RegExp(`id="${id}"[^>]*class="[^"]*pip-crt-monitor`);
        assert.match(html, re, `${id} muss die Klasse pip-crt-monitor tragen`);
    }
    assert.ok((html.match(/class="crt-glass-sheen"/g) || []).length >= 4, 'CRT-Glasschimmer fehlt auf Pre-Game-Screens');
    assert.ok((html.match(/class="crt-vignette"/g) || []).length >= 3, 'CRT-Vignette fehlt auf Pre-Game-Screens');
    assert.match(html, /class="pip-terminal-topbar"/);

    // Overlays bleiben innerhalb des CRT-Monitors statt die Hardware-Leiste zu verdecken
    for (const id of ['crash-overlay', 'delete-confirm-overlay', 'new-char-overlay', 'game-over-screen']) {
        const re = new RegExp(`id="${id}"[^>]*class="[^"]*pip-crt-overlay`);
        assert.match(html, re, `${id} muss .pip-crt-overlay nutzen`);
    }

    // CSS hält alle CRT-Screens im Flex-Flow und passt Charakterwahl dynamisch ohne Scrollen an
    assert.match(css, /\.pip-crt-monitor,\s*#login-screen,\s*#char-select-screen,\s*#spawn-screen,\s*#game-screen\s*\{[\s\S]*flex:\s*1;/);
    assert.match(css, /\.pip-crt-overlay[\s\S]*top:\s*var\(--crt-top/);
    assert.match(css, /\.login-box\.char-select-box\s*\{[\s\S]*max-width:\s*none;/);
    assert.match(css, /\.char-slot\s*\{[\s\S]*padding:\s*clamp\(/);
    assert.match(css, /@media\s*\(max-height:\s*620px\)\s*and\s*\(min-width:\s*640px\)\s*\{[\s\S]*#char-slots-list\s*\{[\s\S]*grid-template-columns:\s*repeat\(2,/);

    // showLoadingSequence hängt sich in #pipboy-case als pip-crt-overlay ein, wenn vorhanden
    const { window } = loadScripts(['src/ui/ui_core.js'], {
        setTimeout: () => 0,
        clearTimeout: () => {},
        setInterval: () => 0,
        clearInterval: () => {}
    });
    const doc = window.document;
    const pipCase = doc.createElement('div');
    pipCase.id = 'pipboy-case';
    doc.body.appendChild(pipCase);
    window.UI.showLoadingSequence();
    const loadingEl = pipCase.querySelector('.pip-crt-overlay');
    assert.ok(loadingEl, 'PLEASE STAND BY muss als .pip-crt-overlay innerhalb #pipboy-case liegen');
    assert.match(loadingEl.textContent, /PLEASE STAND BY/);
});

test('Kampf-Reload (v15.11 Schwarzbild-Bug) & guest-save-integration-Pfad: kein leerer #view-container bei gespeichertem Kampf', async () => {
    const combatTpl = fs.readFileSync(path.join(ROOT, 'templates', 'combat.html'), 'utf8');
    const dom = new JSDOM('<!doctype html><html><body><div id="main-content"><div id="view-container"></div></div></body></html>', {
        url: 'http://localhost/'
    });
    const { window } = dom;
    window.console = console;
    window.UI = {};
    window.Game = { state: null };
    window.Network = { active: false };
    window.Combat = {};
    window.fetch = async (url) => {
        if (String(url).includes('templates/combat.html')) {
            return { ok: true, text: async () => combatTpl };
        }
        return { ok: false, text: async () => '' };
    };
    const ctx = vm.createContext({
        window,
        document: window.document,
        console,
        Math,
        Date,
        JSON,
        Number,
        String,
        Boolean,
        Array,
        Object,
        Set,
        Map,
        Uint8Array,
        Int32Array,
        Float32Array,
        Promise,
        setTimeout,
        clearTimeout,
        fetch: window.fetch,
        localStorage: window.localStorage,
        location: window.location,
        UI: window.UI,
        Game: window.Game,
        Network: window.Network,
        Combat: window.Combat
    });
    for (const rel of [
        'src/game/game_core.js',
        'src/game/game_combat.js',
        'src/ui/ui_render_core.js',
        'src/ui/ui_render_overlays.js',
        'src/ui/ui_view_combat.js'
    ]) {
        vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
        ctx.Game = window.Game;
        ctx.Combat = window.Combat;
        ctx.UI = window.UI;
        ctx.Network = window.Network;
    }
    window.Game.initCanvas = () => {};
    window.Game.initCache = () => {};
    window.Game.loadSector = () => {};
    window.Game.saveGame = () => {};
    window.UI.els = {
        view: window.document.getElementById('view-container'),
        gameOver: null
    };
    window.UI.log = () => {};
    window.UI.error = () => {};
    window.UI.update = () => {};
    window.UI.stopJoystick = () => {};
    window.UI.restoreOverlay = window.UI.restoreOverlay || (() => null);
    window.UI.updateButtonStates = () => {};
    window.UI.refreshSocialNoticeNow = () => {};
    window.UI.flushPendingLevelUp = () => {};

    // Fall 1: Save mit laufendem Kampf (view='combat' + lebender enemy) setzt V.A.T.S.-UI sauber fort
    const saveWithCombat = {
        saveSlot: 0,
        playerName: 'HUGO',
        worldSeed: 42,
        sector: { x: 2, y: 3 },
        player: { x: 25, y: 25, rot: 0 },
        stats: { STR: 5, PER: 6, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
        equip: { weapon: { id: 'fists', name: 'Fäuste', baseDmg: 2 }, body: null },
        inventory: [],
        hp: 526,
        maxHp: 555,
        lvl: 47,
        caps: 108205,
        view: 'combat',
        enemy: { id: 'raider', name: 'Raider-Plünderer', hp: 55, maxHp: 60, dmg: 12, xp: [15, 25] },
        isGameOver: false
    };
    window.Game.init(saveWithCombat, null, 0);
    await new Promise(r => setTimeout(r, 30));
    assert.equal(window.Game.state.view, 'combat');
    assert.ok(window.document.getElementById('enemy-name'), 'Kampfansicht muss nach Reload sichtbar sein (kein schwarzer Schirm)');
    assert.match(window.document.getElementById('enemy-name').textContent, /RAIDER-PLÜNDERER/);

    // Fall 2: Save mit veraltetem view='combat' ohne lebenden Gegner fällt sauber auf 'map' zurück
    window.UI.els.view.innerHTML = '';
    window.Game.init({ ...saveWithCombat, view: 'combat', enemy: { id: 'raider', name: 'Tot', hp: 0, _defeated: true } }, null, 0);
    await new Promise(r => setTimeout(r, 30));
    assert.equal(window.Game.state.view, 'map');
    assert.ok(window.document.getElementById('map-view'), '#map-view muss gerendert sein');

    // Fall 3: UI.switchView('map') bei leerem #view-container + aktivem Kampf rettet in 'combat'
    window.UI.els.view.innerHTML = '';
    window.Game.state.view = 'combat';
    window.Game.state.enemy = { id: 'raider', name: 'Raider', hp: 40, maxHp: 40, dmg: 8, xp: [10, 20] };
    window.Combat.enemy = window.Game.state.enemy;
    const rescued = await window.UI.switchView('map');
    assert.equal(rescued, true);
    assert.ok(window.document.getElementById('enemy-name'), 'Leerer Container darf im Kampf nie schwarz bleiben');

    // Fall 4: Combat.start() bei fehlgeschlagenem combat.html-Fetch lässt kein totes view='combat' zurück
    window.UI.clearTemplateCache();
    window.UI.els.view.innerHTML = '<div id="map-view"></div>';
    window.Game.state.view = 'map';
    window.Game.state.enemy = null;
    window.Combat.enemy = null;
    window.fetch = async () => ({ ok: false, status: 503, text: async () => '' });
    ctx.fetch = window.fetch;
    window.Combat.start({ id: 'raider', name: 'Netz-Raider', hp: 30, maxHp: 30, dmg: 5, xp: 10 });
    await new Promise(r => setTimeout(r, 30));
    assert.equal(window.Game.state.view, 'map');
    assert.equal(window.Game.state.enemy, null);

    // Fall 5: guest-save-integration.test.mjs verweist auf existierendes src/coop/coop_guards.js
    const rulesTestPath = path.join(ROOT, 'firebase', 'rules-test', 'guest-save-integration.test.mjs');
    const rulesTestSrc = fs.readFileSync(rulesTestPath, 'utf8');
    assert.ok(!rulesTestSrc.includes('coop-guest-save-bridge.js'), 'veralteter Pfad coop-guest-save-bridge.js entfernt');
    assert.match(rulesTestSrc, /\.\.\/\.\.\/src\/coop\/coop_guards\.js/);
    assert.equal(fs.existsSync(path.join(ROOT, 'src', 'coop', 'coop_guards.js')), true);

    dom.window.close();
});

