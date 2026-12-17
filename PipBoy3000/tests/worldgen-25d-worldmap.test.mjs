import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_PATH = join(ROOT, 'app.js');

function makeMockCtx(log) {
    return {
        fillStyle: '#000',
        strokeStyle: '#000',
        globalAlpha: 1,
        lineWidth: 1,
        font: '10px monospace',
        textAlign: 'left',
        textBaseline: 'alphabetic',
        shadowBlur: 0,
        shadowColor: 'transparent',
        lineCap: 'butt',
        lineJoin: 'miter',
        save() { log?.push({ op: 'save', alpha: this.globalAlpha }); },
        restore() { log?.push({ op: 'restore', alpha: this.globalAlpha }); },
        translate() {},
        rotate() {},
        scale() {},
        setTransform() {},
        clearRect() {},
        beginPath() {},
        closePath() {},
        moveTo() {},
        lineTo() {},
        quadraticCurveTo() {},
        rect() {},
        clip() {},
        arc() {},
        ellipse() {},
        fill() {},
        stroke() {},
        fillRect(x, y, w, h) { log?.push({ op: 'fillRect', x, y, w, h, fill: this.fillStyle, alpha: this.globalAlpha }); },
        strokeRect() {},
        fillText(t, x, y) { log?.push({ op: 'fillText', t, x, y, fill: this.fillStyle }); },
        setLineDash() {},
        drawImage() { log?.push({ op: 'drawImage', alpha: this.globalAlpha }); },
        createLinearGradient() { return { addColorStop() {} }; },
        createRadialGradient() { return { addColorStop() {} }; },
        createImageData(w, h) { return { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }; },
        putImageData() {}
    };
}

function makeBaseState(overrides = {}) {
    return {
        inventory: [],
        caps: 100,
        equip: { weapon: { id: 'knife' }, body: null, head: null, hands: null, legs: null },
        perks: {},
        special: {},
        stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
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
        sector: { x: 4, y: 4 },
        player: { x: 25, y: 25, rot: 0 },
        currentMap: Array.from({ length: 50 }, () => Array(50).fill('.')),
        monsters: [],
        items: [],
        companions: [],
        particles: [],
        projectiles: [],
        floatingTexts: [],
        worldSeed: 202611,
        ...overrides
    };
}

test('WorldGen: Seeds erzeugen einzigartige Welten mit voller Biom-Vielfalt und festem Vault [4,4]', () => {
    const { window } = loadBundle(APP_PATH);
    const WG = window.WorldGen;

    const biomeCounts = {};
    const signatures = new Set();
    const seeds = [111111, 202611, 424242, 777777, 987654];

    for (const seed of seeds) {
        WG.setSeed(seed);
        assert.equal(WG.locations.vault.x, 4, 'Vault 101 bleibt vertraglich auf x=4');
        assert.equal(WG.locations.vault.y, 4, 'Vault 101 bleibt vertraglich auf y=4');

        // Einzigartige Standorte + Flusspfad + Krater pro Seed
        assert.ok(Array.isArray(WG._rivers) && WG._rivers.length >= 2, 'Mindestens 2 einzigartige Flüsse pro Seed');
        assert.ok(Array.isArray(WG._craters) && WG._craters.length >= 1, 'Mindestens 1 Krater pro Seed');
        assert.ok(Array.isArray(WG._lakes) && WG._lakes.length >= 2, 'Mindestens 2 Seen pro Seed');

        signatures.add(JSON.stringify({
            c: WG.locations.city,
            o: WG.locations.oasis,
            z: WG.locations.citadel,
            g: WG.locations.ghostTown,
            r0: Math.round(WG._rivers[0].base)
        }));

        for (let sy = 0; sy < 10; sy++) {
            for (let sx = 0; sx < 10; sx++) {
                const b = WG.getSectorBiome(sx, sy);
                biomeCounts[b] = (biomeCounts[b] || 0) + 1;
            }
        }
    }

    assert.equal(signatures.size, seeds.length, 'Jeder Seed muss eine eigenständige Weltgeografie erzeugen');
    for (const expectedBiome of ['wasteland', 'forest', 'desert', 'mountain', 'city', 'jungle', 'swamp']) {
        assert.ok((biomeCounts[expectedBiome] || 0) > 0, `Biom '${expectedBiome}' muss in Weltproben vorkommen`);
    }
    assert.ok(biomeCounts.wasteland < 250, `Wasteland darf nicht länger überdominieren (ist ${biomeCounts.wasteland}/500)`);
});

test('WorldGen: Hauptorte behalten Marker + begehbaren Zentrumspunkt und besitzen gebaute Festungs-/Dorf-Layouts', () => {
    const { window } = loadBundle(APP_PATH);
    const WG = window.WorldGen;
    WG.setSeed(202611);

    const checks = [
        ['vault', 'V', false],
        ['city', 'C', true],
        ['oasis', 'O', true],
        ['citadel', 'Z', true],
        ['ghostTown', 'G', true]
    ];

    for (const [key, marker, expectWalls] of checks) {
        const loc = WG.locations[key];
        const m1 = WG.createSector(50, 50, loc.x, loc.y);
        const m2 = WG.createSector(50, 50, loc.x, loc.y);
        assert.deepEqual(m1, m2, `createSector für ${key} muss deterministisch sein`);
        assert.equal(m1[21][25], marker, `${key} behält Haupt-Marker '${marker}' auf [21][25]`);
        assert.notEqual(m1[25][25], '#', `${key} behält begehbaren Spawnpunkt [25][25]`);
        assert.notEqual(m1[25][25], 'Y', `${key} blockiert [25][25] nicht mit Felsen`);

        let wallCount = 0;
        let bridgeCount = 0;
        for (let y = 0; y < 50; y++) {
            for (let x = 0; x < 50; x++) {
                if (m1[y][x] === '#') wallCount++;
                if (m1[y][x] === '+') bridgeCount++;
            }
        }
        if (expectWalls) {
            assert.ok(wallCount >= 12, `${key} benötigt echte Gebäudestrukturen/Mauern (gefunden: ${wallCount})`);
        }
        if (key === 'oasis') {
            assert.ok(bridgeCount >= 2, `Oase benötigt Stege '+' über den See (gefunden: ${bridgeCount})`);
        }
    }
});

test('Game-Renderer: 2.5D-Oblique rendert cave ^ als Wand, dämpft verdeckende Bäume und respektiert Fog-of-War-Vertrag', () => {
    const { window } = loadBundle(APP_PATH);
    const Game = window.Game;

    const map = Array.from({ length: 50 }, () => Array(50).fill('.'));
    map[8][8] = '^';   // Höhlenwand -> muss via drawConnectedWall gezeichnet werden, nicht drawMountain
    map[11][10] = 't'; // Baum direkt südlich des Spielers -> verdeckt Spieler -> globalAlpha < 1 beim Zeichnen
    map[9][9] = '~';   // Wasser -> 2.5D-Uferböschung

    Game.state = makeBaseState({
        sector: { x: 3, y: 3 },
        currentBiome: 'forest',
        dungeonLevel: 1,
        dungeonType: 'cave',
        player: { x: 10, y: 10, rot: 0 },
        currentMap: map,
        explored: { '3,3': new Set(['10,10', '11,10', '8,8', '9,9']) }
    });

    let wallCalls = 0;
    let mountainCalls = 0;
    const treeAlphas = [];
    const origWall = Game.drawConnectedWall;
    const origMountain = Game.drawMountain;
    const origTree = Game.drawTree;
    Game.drawConnectedWall = function (...args) { wallCalls++; return origWall.apply(this, args); };
    Game.drawMountain = function (...args) { mountainCalls++; return origMountain.apply(this, args); };
    Game.drawTree = function (ctx, x, y, ...rest) {
        if (x === 10 && y === 11) treeAlphas.push(ctx.globalAlpha);
        return origTree.apply(this, [ctx, x, y, ...rest]);
    };

    const cacheLog = [];
    const cacheCtx = makeMockCtx(cacheLog);
    const cacheCanvas = { width: 1600, height: 1600, getContext: () => cacheCtx };
    Game.cacheCanvas = cacheCanvas;
    Game.cacheCtx = cacheCtx;
    Game.cacheSector = null;
    Game.renderStaticMap(map);

    assert.ok(wallCalls >= 1, 'cave "^"-Kacheln müssen über drawConnectedWall gerendert werden');
    assert.equal(mountainCalls, 0, 'cave "^"-Kacheln dürfen nicht als Außen-Gebirgskegel gezeichnet werden');

    const mainLog = [];
    const mainCtx = makeMockCtx(mainLog);
    Game.canvas = {
        width: 480,
        height: 360,
        clientWidth: 480,
        clientHeight: 360,
        parentElement: { clientWidth: 480, clientHeight: 360 },
        style: {},
        getContext: () => mainCtx
    };
    mainCtx.canvas = Game.canvas;
    Game.ctx = mainCtx;
    Game.viewport = { w: 480, h: 360, scale: 1 };
    Game.draw(1200);

    assert.ok(mainLog.some(e => e.op === 'drawImage'), 'draw() muss den statischen Sektoren-Cache als Single-Blit nutzen');
    assert.ok(treeAlphas.some(a => a > 0.2 && a < 0.8), `Verdeckender Baum südlich des Spielers muss halbtransparent werden (Alphas: ${treeAlphas})`);
});

test('WorldMap-UI: updateWorldBuffer & renderWorldMap zeichnen Topografie, Karawanen und Wetterfronten pro Seed', () => {
    const { window } = loadBundle(APP_PATH);
    const { Game, UI, WorldGen } = window;
    Game.state = makeBaseState({
        worldSeed: 112233,
        explored: { '4,4': new Set(['25,25']), '5,4': new Set(['10,10']) }
    });

    const mockBufferCtx = makeMockCtx([]);
    const mockMainCtx = makeMockCtx([]);
    const mockCanvas = { width: 320, height: 320, getContext: () => mockMainCtx };
    const origCreate = window.document.createElement.bind(window.document);
    window.document.createElement = (tag) => {
        if (tag === 'canvas') {
            return { width: 300, height: 300, getContext: () => mockBufferCtx };
        }
        return origCreate(tag);
    };

    WorldGen.setSeed(112233);
    UI.updateWorldBuffer(true);
    const bufA = UI.mapState.topoBuffer;
    assert.ok(bufA, 'topoBuffer muss erzeugt werden');
    assert.equal(UI.mapState.worldSeedPainted, 112233);

    WorldGen.setSeed(998877);
    Game.state.worldSeed = 998877;
    UI.updateWorldBuffer(false);
    assert.equal(UI.mapState.worldSeedPainted, 998877, 'Seed-Wechsel muss Topografie-Cache automatisch neu zeichnen');

    // Aktive Karawane + Wetterfront simulieren und renderWorldMap ohne Fehler ausführen
    Game.state.caravan = { sectorX: 4, sectorY: 4, destX: 5, destY: 4 };
    window.WorldWeather = { fronts: [{ x: 4, y: 4, radius: 1.5, type: 'radstorm' }] };
    UI.renderWorldMap(mockCanvas, { zoom: 1.5, offsetX: 0, offsetY: 0, cursor: { x: 4, y: 4 }, pingTime: 100 });
});
