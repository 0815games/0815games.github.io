import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

function makeThreeMock() {
    class Vec3 {
        constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; }
        set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; }
        copy(v) { this.x = v.x; this.y = v.y; this.z = v.z; return this; }
        add(v) { this.x += v.x; this.y += v.y; this.z += v.z; return this; }
        subVectors(a, b) { this.x = a.x - b.x; this.y = a.y - b.y; this.z = a.z - b.z; return this; }
        lerpVectors(a, b, t) {
            this.x = a.x + (b.x - a.x) * t;
            this.y = a.y + (b.y - a.y) * t;
            this.z = a.z + (b.z - a.z) * t;
            return this;
        }
        length() { return Math.hypot(this.x, this.y, this.z); }
        normalize() {
            const l = this.length() || 1;
            this.x /= l; this.y /= l; this.z /= l;
            return this;
        }
        clone() { return new Vec3(this.x, this.y, this.z); }
        project() { return this.set(0, 0, 0); }
        distanceTo(v) { return Math.hypot(this.x - v.x, this.y - v.y, this.z - v.z); }
    }
    class Vec2 { constructor(x = 0, y = 0) { this.x = x; this.y = y; } }
    class Quat { setFromUnitVectors() { return this; } }
    class Mat4 { compose() { return this; } }
    class Color {
        constructor(hex = 0) { this.r = 0; this.g = 0; this.b = 0; this.setHex(hex); }
        setHex(h) {
            this.r = ((h >> 16) & 255) / 255;
            this.g = ((h >> 8) & 255) / 255;
            this.b = (h & 255) / 255;
            return this;
        }
        setRGB(r, g, b) { this.r = r; this.g = g; this.b = b; return this; }
        getHex() {
            return ((Math.round(this.r * 255) & 255) << 16)
                | ((Math.round(this.g * 255) & 255) << 8)
                | (Math.round(this.b * 255) & 255);
        }
        lerp() { return this; }
        clone() { return new Color(this.getHex()); }
    }
    class Obj3D {
        constructor() {
            this.position = new Vec3();
            this.rotation = { x: 0, y: 0, z: 0, set(x, y, z) { this.x = x; this.y = y; this.z = z; } };
            this.scale = { x: 1, y: 1, z: 1, set(x, y, z) { this.x = x; this.y = y; this.z = z; }, setScalar(s) { this.x = s; this.y = s; this.z = s; } };
            this.quaternion = new Quat();
            this.matrix = new Mat4();
            this.children = [];
            this.userData = {};
            this.visible = true;
            this.parent = null;
        }
        add(...items) {
            for (const it of items) {
                if (it) { it.parent = this; this.children.push(it); }
            }
            return this;
        }
        remove(it) {
            const idx = this.children.indexOf(it);
            if (idx >= 0) this.children.splice(idx, 1);
        }
        updateMatrix() {}
        updateMatrixWorld() {}
        lookAt() {}
        traverse(fn) {
            fn(this);
            for (const ch of this.children) ch.traverse(fn);
        }
    }
    class BufferGeo {
        constructor(w = 1, h = 1, sx = 1, sy = 1) {
            this.attributes = {};
            const count = (sx + 1) * (sy + 1);
            const arr = new Float32Array(count * 3);
            this.attributes.position = {
                count,
                array: arr,
                getX: (i) => arr[i * 3] || 0,
                getZ: (i) => arr[i * 3 + 2] || 0,
                setY: (i, v) => { arr[i * 3 + 1] = v; }
            };
        }
        rotateX() { return this; }
        rotateY() { return this; }
        rotateZ() { return this; }
        setAttribute(k, v) { this.attributes[k] = v; return this; }
        setFromPoints() { return this; }
        computeVertexNormals() {}
        dispose() {}
    }
    class Mat {
        constructor(opts = {}) {
            Object.assign(this, opts);
            if (opts.color !== undefined) this.color = new Color(opts.color);
            if (opts.emissive !== undefined) this.emissive = new Color(opts.emissive);
        }
        dispose() {}
    }
    class Instanced extends Obj3D {
        constructor(geo, mat, count) { super(); this.geometry = geo; this.material = mat; this.count = count; this.instanceMatrix = { needsUpdate: false }; }
        setMatrixAt() {}
    }
    class Mesh extends Obj3D {
        constructor(geo, mat) { super(); this.geometry = geo; this.material = mat; }
    }
    return {
        Vector3: Vec3,
        Vector2: Vec2,
        Quaternion: Quat,
        Color,
        Object3D: Obj3D,
        Group: class extends Obj3D {},
        Scene: class extends Obj3D {},
        PerspectiveCamera: class extends Obj3D { updateProjectionMatrix() {} },
        BufferGeometry: BufferGeo,
        PlaneGeometry: BufferGeo,
        BoxGeometry: BufferGeo,
        CylinderGeometry: BufferGeo,
        ConeGeometry: BufferGeo,
        SphereGeometry: BufferGeo,
        OctahedronGeometry: BufferGeo,
        DodecahedronGeometry: BufferGeo,
        TorusGeometry: BufferGeo,
        RingGeometry: BufferGeo,
        BufferAttribute: class { constructor(arr, size) { this.array = arr; this.itemSize = size; this.count = arr.length / size; } },
        MeshStandardMaterial: Mat,
        MeshBasicMaterial: Mat,
        PointsMaterial: Mat,
        LineBasicMaterial: Mat,
        Mesh,
        InstancedMesh: Instanced,
        Points: Mesh,
        Line: Mesh,
        GridHelper: class extends Obj3D { constructor() { super(); this.material = new Mat(); } },
        HemisphereLight: class extends Obj3D {},
        DirectionalLight: class extends Obj3D { constructor() { super(); this.target = new Obj3D(); this.shadow = { mapSize: { width: 0, height: 0 }, camera: {} }; } },
        PointLight: class extends Obj3D {},
        SpotLight: class extends Obj3D { constructor() { super(); this.target = new Obj3D(); this.shadow = { mapSize: { width: 0, height: 0 }, camera: {} }; } },
        FogExp2: class { constructor(c, d) { this.color = new Color(c); this.density = d; } },
        SRGBColorSpace: 'srgb',
        ACESFilmicToneMapping: 1,
        PCFSoftShadowMap: 2,
        DoubleSide: 2,
        AdditiveBlending: 2
    };
}

test('Bug 1: showGameOver + UI.logout verstecken Game-Over-Overlay sauber, blocken isGameOver-Save & rendern 3D-Fallen-Diorama', async () => {
    const { window: w } = await loadBundle(join(ROOT, 'app.js'));
    try {
        w.document.body.innerHTML = readFileSync(join(ROOT, 'shell/index.html'), 'utf8').match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] || '';
        w.UI.els = {
            gameOver: w.document.getElementById('game-over-screen'),
            loginScreen: w.document.getElementById('login-screen'),
            loginStatus: w.document.getElementById('login-status'),
            inputPass: w.document.getElementById('input-pass'),
            gameScreen: w.document.getElementById('game-screen')
        };
        w.Game.initCanvas = () => {};
        w.Game.initCache = () => {};
        w.Game.renderStaticMap = () => {};

        let saveCalls = 0;
        let sceneCalls = [];
        w.Game.saveGame = () => { saveCalls++; };
        w.World3D = {
            isEnabled: () => true,
            supportsWebGL: () => true,
            ensureReadyForScene: (el, kind, opts) => { sceneCalls.push({ el, kind, opts }); },
            unmountScene: () => {}
        };
        w.Game.state = { lvl: 7, kills: 19, isGameOver: true, deathCause: 'Todeskrallen-Hinterhalt', equip: {} };

        w.UI.showGameOver('Todeskrallen-Hinterhalt');
        const goEl = w.document.getElementById('game-over-screen');
        assert.equal(goEl.classList.contains('hidden'), false);
        assert.equal(goEl.style.display, 'flex');
        assert.equal(sceneCalls.length, 1);
        assert.equal(sceneCalls[0].kind, 'char');
        assert.equal(sceneCalls[0].opts?.subView, 'gameover');

        await w.UI.logout('PERMADEATH: CHARAKTER GELÖSCHT', true);
        assert.equal(saveCalls, 0);
        assert.equal(goEl.classList.contains('hidden'), true);
        assert.equal(goEl.style.display, 'none');
        assert.equal(w.document.getElementById('login-screen').style.display, 'flex');

        // Auch ohne skipSave darf isGameOver nicht mehr speichern
        w.Game.state = { lvl: 7, isGameOver: true };
        await w.UI.logout('TEST');
        assert.equal(saveCalls, 0);

        // 3D Fallen-Diorama in preview_models.js
        globalThis.THREE = makeThreeMock();
        const { buildCharPreviewContent } = await import(pathToFileURL(join(ROOT, 'src/game/world3d/preview_models.js')).href);
        const root = new globalThis.THREE.Group();
        const res = buildCharPreviewContent(root, { subView: 'gameover' }, { equip: {} });
        assert.equal(res.kind, 'char');
        assert.equal(res.scanRing.material.color.getHex(), 0xef4444);
        assert.ok(Math.abs(res.player.rotation.x + Math.PI / 2 - 0.12) < 0.05);
    } finally {
        w.close();
    }
});

test('Bug 2: V.A.T.S. zeigt auf Reticle-Nodes, Chips & Inspektor klare DMG-Multiplikatoren & Schadensaufschlüsselung', async () => {
    const { window: w } = await loadBundle(join(ROOT, 'app.js'));
    try {
        w.Game.state = {
            lvl: 5,
            stats: { STR: 6, PER: 7, END: 5, CHA: 5, INT: 5, AGI: 5, LCK: 6 },
            perks: { gunslinger: 1, sniper: 1 },
            critChance: 10,
            equip: { weapon: { id: 'pistol_10mm', name: '10mm Pistole', dmg: 14, ammoType: 'ammo_10mm' } },
            enemy: { name: 'Raider', type: 'raider', hp: 50, maxHp: 50 }
        };
        w.Combat.enemy = w.Game.state.enemy;
        w.Combat.turn = 'player';
        w.Combat.ended = false;
        w.Combat.bodyParts = w.VatsSystem.getBodyParts(w.Game.state.enemy);
        w.Combat.selectedPart = 0;

        w.document.body.innerHTML = `
            <div id="vats-reticle-overlay"></div>
            <div id="vats-targets-container"></div>
        `;
        w.UI.renderVatsTargets(w.document.body, w.Game.state.enemy);

        const headBtn = w.document.getElementById('btn-vats-0');
        assert.ok(headBtn, 'Kopf-Reticle-Button vorhanden');
        assert.match(headBtn.textContent, /×/);
        assert.match(headBtn.textContent, /~\d+/);

        const chip0 = w.document.querySelector('[data-vats-chip="0"]');
        assert.ok(chip0, 'Chip 0 vorhanden');
        assert.match(chip0.textContent, /×/);

        const inspector = w.document.querySelector('[data-vats-inspector="1"]');
        assert.ok(inspector, 'Inspektor vorhanden');
        assert.match(inspector.textContent, /Basis \d+ × Zone/);
        assert.match(inspector.textContent, /KRIT \(2×/);
    } finally {
        w.close();
    }
});

test('Bug 3 & 4: Weltkarte trennt Spieler (★ DU) klar von POIs und zeigt Legende & Labels in 2D und 3D', async () => {
    const html = readFileSync(join(ROOT, 'templates/worldmap.html'), 'utf8');
    assert.match(html, /id="worldmap-legend"/);
    assert.match(html, /◆ DU/);

    const holoSrc = readFileSync(join(ROOT, 'src/game/world3d/worldmap_holo.js'), 'utf8');
    assert.match(holoSrc, /worldmap-holo-labels/);
    assert.match(holoSrc, /★ DU \[\$\{st\.sector\.x\},\$\{st\.sector\.y\}\]/);
    assert.match(holoSrc, /_updateHoloLabels/);

    const worldSrc = readFileSync(join(ROOT, 'src/ui/ui_view_world.js'), 'utf8');
    assert.match(worldSrc, /★ DU \[\$\{currSX\},\$\{currSY\}\]/);
    assert.match(worldSrc, /const showPoiLabel = istAktivesZiel \|\| isSettlement \|\| poi\.isSectorEvent \|\| s >= 1\.65/);
});

test('Bug 5 & 6: Keine horizonGroup-Berge, sichere Bergpässe/Gipfel (^/Y), Sektorrand-Vorladung & nahtloses Border-Rendering', async () => {
    const stageSrc = readFileSync(join(ROOT, 'src/game/world3d/overworld_stage.js'), 'utf8');
    assert.equal(stageSrc.includes('new THREE.Group();\n        const horMat'), false);
    assert.match(stageSrc, /_buildNeighborBorderStrip/);
    assert.match(stageSrc, /damit der Charakter NIE im Berg steckt/);

    const { window: w } = await loadBundle(join(ROOT, 'app.js'));
    try {
        w.Game.initCanvas = () => {};
        w.Game.initCache = () => {};
        w.Game.renderStaticMap = () => {};
        w.Game.saveGame = () => {};
        w.Game.MAP_W = 50;
        w.Game.MAP_H = 50;
        w.Game.WORLD_W = 10;
        w.Game.WORLD_H = 10;
        w.Game.worldData = {};
        w.Game.state = {
            worldSeed: 4242,
            sector: { x: 4, y: 4 },
            player: { x: 49, y: 25 },
            explored: {},
            hiddenItems: {},
            visitedSectors: [],
            activeQuests: [],
            completedQuests: [],
            inventory: [],
            lvl: 3
        };

        // Zielsektor (5,4) gezielt am Einstiegsfeld (0,25) mit Berg/Mauer blockieren -> changeSector muss es freigeben
        const blockedLayout = Array.from({ length: 50 }, () => Array(50).fill('.'));
        blockedLayout[25][0] = 'Y';
        w.Game.worldData['5,4'] = { layout: blockedLayout, biome: 'mountain' };

        w.Game.changeSector(50, 25);
        assert.equal(w.Game.state.sector.x, 5);
        assert.equal(w.Game.state.sector.y, 4);
        assert.equal(w.Game.state.player.x, 0);
        assert.equal(w.Game.state.player.y, 25);
        assert.equal(w.Game.state.currentMap[25][0], '.');

        // ensureNeighborSector lädt Nachbarsektor deterministisch vor
        const neighbor = w.Game.ensureNeighborSector(6, 4);
        assert.ok(neighbor && Array.isArray(neighbor.layout) && neighbor.layout.length === 50);
        assert.ok(w.Game.worldData['6,4']);
    } finally {
        w.close();
    }
});

test('Bug 7 (Permadeath/Hardcore Null-Guard): Game.state === null nach deleteSave crasht move/changeSector/AutoWalk/Joystick nicht', async () => {
    const { window: w } = await loadBundle(join(ROOT, 'app.js'));
    try {
        w.document.body.innerHTML = readFileSync(join(ROOT, 'shell/index.html'), 'utf8').match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1] || '';
        w.UI.els = {
            gameOver: w.document.getElementById('game-over-screen'),
            loginScreen: w.document.getElementById('login-screen'),
            loginStatus: w.document.getElementById('login-status'),
            inputPass: w.document.getElementById('input-pass'),
            gameScreen: w.document.getElementById('game-screen')
        };
        w.Game.initCanvas = () => {};
        w.Game.initCache = () => {};
        w.Game.renderStaticMap = () => {};
        w.World3D = { isEnabled: () => false, supportsWebGL: () => false, unmountScene: () => {} };

        w.Game.state = {
            saveSlot: 0,
            hardcoreMode: true,
            lvl: 4,
            kills: 5,
            hp: 0,
            maxHp: 50,
            rads: 0,
            view: 'map',
            dungeonLevel: 0,
            sector: { x: 4, y: 4 },
            player: { x: 25, y: 25 },
            currentMap: Array.from({ length: 50 }, () => Array(50).fill('.')),
            equip: {},
            inventory: [],
            explored: {}
        };
        w.UI._autoWalkTimer = w.setInterval(() => {}, 5000);
        w.UI.touchState.active = true;
        w.UI.touchState.moveDir = { x: 1, y: 0 };
        w.UI.touchState.timer = w.setInterval(() => {}, 5000);
        w.__pipMapPath = [{ x: 26, y: 25 }, { x: 27, y: 25 }];

        // showGameOver im Hardcore-Modus löscht Save synchron (Game.state = null) & stoppt Timer
        w.UI.showGameOver('Todeskrallen-Treffer');
        assert.equal(w.Game.state, null);
        assert.equal(w.UI._autoWalkTimer, null);
        assert.equal(w.UI.touchState.active, false);
        assert.equal(w.UI.touchState.timer, null);

        // Nachlaufende Calls auf null state dürfen niemals TypeError werfen
        assert.doesNotThrow(() => w.Game.move(1, 0));
        assert.doesNotThrow(() => w.Game.changeSector(50, 25));
        assert.doesNotThrow(() => w.Game.addRadiation(200));
        assert.doesNotThrow(() => w.UI.processJoystickMovement());
        assert.doesNotThrow(() => w.UI.update());
    } finally {
        if (w.UI?._autoWalkTimer) clearInterval(w.UI._autoWalkTimer);
        if (w.UI?.touchState?.timer) clearInterval(w.UI.touchState.timer);
        w.close();
    }
});

test('Bug 8 (Sektorübergang & Bewegungstakt): Max 5 Felder pro Eingabe, Sektor-Preload ab 6 Feldern vor Rand, Radius-7-Reveal', async () => {
    const { window: w } = await loadBundle(join(ROOT, 'app.js'));
    try {
        w.Game.initCanvas = () => {};
        w.Game.initCache = () => {};
        w.Game.renderStaticMap = () => {};
        w.Game.saveGame = () => {};
        w.Game.MAP_W = 50;
        w.Game.MAP_H = 50;
        w.Game.WORLD_W = 10;
        w.Game.WORLD_H = 10;
        w.Game.worldData = {};
        const openMap = Array.from({ length: 50 }, () => Array(50).fill('.'));
        w.Game.state = {
            worldSeed: 9191,
            view: 'map',
            dungeonLevel: 0,
            sector: { x: 4, y: 4 },
            currentBiome: 'wasteland',
            currentMap: openMap,
            player: { x: 8, y: 8 },
            hp: 100,
            maxHp: 100,
            ap: 100,
            maxAp: 100,
            stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LCK: 5 },
            perks: {},
            equip: {},
            inventory: [],
            explored: { '4,4': {} },
            hiddenItems: {},
            visitedSectors: ['4,4'],
            activeQuests: [],
            completedQuests: [],
            monsters: [],
            npcs: [],
            chests: []
        };

        // AutoWalk darf maximal 5 Felder weit planen (1 sofort + max 4 verbleibend)
        const ok = w.UI._startSectorAutoWalk(25, 8);
        assert.equal(ok, true);
        assert.equal(w.Game.state.player.x, 9);
        assert.ok((w.__pipMapPath?.length || 0) <= 4);
        w.UI.cancelSectorAutoWalk();

        // Joystick bricht nach 5 Schritten automatisch ab
        w.UI.touchState.active = true;
        w.UI.touchState.moveDir = { x: 1, y: 0 };
        w.UI.touchState.stepsTaken = 0;
        for (let i = 0; i < 8; i++) w.UI.processJoystickMovement();
        assert.equal(w.Game.state.player.x, 14);
        assert.equal(w.UI.touchState.active, false);

        // Annäherung <= 6 Felder an West-/Nordrand lädt West-, Nord- & Nordwest-Nachbarn synchron vor
        w.Game.state.player.x = 6;
        w.Game.state.player.y = 5;
        w.Game.move(-1, 0);
        assert.ok(w.Game.worldData['3,4'], 'West-Nachbar vorgeladen');
        assert.ok(w.Game.worldData['4,3'], 'Nord-Nachbar vorgeladen');
        assert.ok(w.Game.worldData['3,3'], 'Diagonaler NW-Nachbar vorgeladen');

        // Sektorwechsel deckt mindestens 7 Felder tief im neuen Sektor auf
        w.Game.state.player.x = 49;
        w.Game.state.player.y = 25;
        w.Game.changeSector(50, 25);
        assert.equal(w.Game.state.sector.x, 5);
        const grid54 = w.ExploredCodec.decodeGrid(w.Game.state.explored['s:5,4'], 2500);
        assert.notEqual(grid54[25 * 50 + 7], ' ');
    } finally {
        if (w.UI?._autoWalkTimer) clearInterval(w.UI._autoWalkTimer);
        if (w.UI?.touchState?.timer) clearInterval(w.UI.touchState.timer);
        w.close();
    }
});

test('Bug 9 (Kartenoptik & Sektorrand-3D): Reichere Biom-Details, keine fremden Rand-Berge & kontinuierliche Kamera beim Sektorwechsel', () => {
    const paletteSrc = readFileSync(join(ROOT, 'src/game/world3d/palette.js'), 'utf8');
    assert.match(paletteSrc, /patchLight:/);
    assert.match(paletteSrc, /patchDark:/);
    assert.match(paletteSrc, /grassBlade:/);
    assert.match(paletteSrc, /floraBud:/);
    assert.match(paletteSrc, /fencePost:/);

    const stageSrc = readFileSync(join(ROOT, 'src/game/world3d/overworld_stage.js'), 'utf8');
    assert.match(stageSrc, /grassTuftPos/);
    assert.match(stageSrc, /floraAccentPos/);
    assert.match(stageSrc, /boulderPos/);
    assert.match(stageSrc, /roadPostPos/);
    assert.match(stageSrc, /fallenLogPos/);
    assert.match(stageSrc, /Keine fremden Hintergrund-Berge/);
    assert.equal(stageSrc.includes('this._sharedGeo.roadSlab'), false);
    assert.match(stageSrc, /this\._sharedGeo\.roadFlat/);
    assert.match(stageSrc, /depthW = .*14 : 4/);
    assert.match(stageSrc, /this\.orbit\.targetX -= dsx \* mw/);

    const renderSrc = readFileSync(join(ROOT, 'src/game/game_render.js'), 'utf8');
    assert.match(renderSrc, /isAdjacentOverworldCross/);
    assert.match(renderSrc, /animMs: 195/);
});

