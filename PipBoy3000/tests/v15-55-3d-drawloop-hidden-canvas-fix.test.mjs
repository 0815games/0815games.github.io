import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_PATH = join(ROOT, 'app.js');
const WORLD3D_PATH = join(ROOT, 'world3d.js');

function stubWebGLOnCanvas(window) {
  const origCreate = window.document.createElement.bind(window.document);
  window.document.createElement = (tag, ...rest) => {
    const el = origCreate(tag, ...rest);
    if (String(tag).toLowerCase() === 'canvas') {
      el.getContext = (type) => {
        if (type === 'webgl2' || type === 'webgl' || type === 'experimental-webgl') {
          return {
            getExtension: (name) => (name === 'WEBGL_lose_context' ? { loseContext: () => {} } : null)
          };
        }
        return {
          save() {}, restore() {}, clearRect() {}, fillRect() {}, strokeRect() {},
          beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, arc() {}, rect() {}, clip() {},
          fill() {}, stroke() {}, translate() {}, rotate() {}, scale() {}, fillText() {}, drawImage() {},
          createLinearGradient() { return { addColorStop() {} }; },
          createRadialGradient() { return { addColorStop() {} }; },
          setTransform() {}
        };
      };
    }
    return el;
  };
}

describe('v15.55 · 3D-Render-Loop bei ausgeblendetem #game-canvas, Kamera-Snap, Radar-Rotation & Dungeon-Reload', () => {
  test('Game.draw() synchronisiert World3D auch wenn #game-canvas clientWidth === 0 hat (durch .hidden nach mount())', () => {
    const { window } = loadBundle(APP_PATH);
    try {
      const { document, Game, World3D, PipSettings } = window;
      stubWebGLOnCanvas(window);
      document.body.innerHTML = '<div id="view-container"><div id="map-view"><canvas id="game-canvas"></canvas></div></div>';
      const cvs = document.getElementById('game-canvas');
      Object.defineProperty(cvs, 'clientWidth', { get: () => 0, configurable: true });
      Object.defineProperty(cvs, 'clientHeight', { get: () => 0, configurable: true });

      Game.ctx = { canvas: cvs, fillRect() {}, save() {}, restore() {} };
      Game.cacheCanvas = document.createElement('canvas');
      Game.state = {
        view: 'map',
        sector: { x: 3, y: 3 },
        currentMap: Array.from({ length: 50 }, () => Array(50).fill('.')),
        player: { x: 12, y: 18, rot: 0 },
        explored: {}
      };

      let syncCalls = 0;
      let lastVisual = null;
      window.World3DEngine = {
        isMounted: () => true,
        mount: () => true,
        unmount: () => {},
        sync: (_g, vp) => {
          syncCalls++;
          lastVisual = vp;
          return true;
        }
      };

      PipSettings.set('renderMode', '3d');
      syncCalls = 0;
      Game.draw();
      assert.equal(syncCalls, 1, 'Game.draw() muss World3D.sync() trotz clientWidth===0 aufrufen');
      assert.equal(lastVisual.x, 12);
      assert.equal(lastVisual.y, 18);

      // ensureReadyForMapView() im bereits vorgeladenen Sync-Pfad triggert sofort Frame 1
      let mountCalls = 0;
      window.World3DEngine.mount = () => { mountCalls++; return true; };
      World3D.ensureReadyForMapView();
      assert.equal(mountCalls, 1);
      assert.equal(syncCalls, 2, 'ensureReadyForMapView() muss nach synchronem mount() sofort Game.draw() auslösen');

      // Im reinen 2D-Modus bleibt der clientWidth===0-Guard wirksam
      let drew2d = false;
      Game.ctx.fillRect = () => { drew2d = true; };
      PipSettings.set('renderMode', '2d');
      Game.draw();
      assert.equal(drew2d, false, 'Im 2D-Modus darf bei clientWidth===0 nichts auf #game-canvas gezeichnet werden');
    } finally {
      window.close();
    }
  });

  test('World3DEngine.sync() snappt die Kamera auf Frame 1 direkt auf den Spieler (auch am Kartenrand)', () => {
    const { window } = loadBundle(APP_PATH);
    window.eval(readFileSync(WORLD3D_PATH, 'utf8'));
    try {
      const { Game, World3DEngine } = window;
      const eng = World3DEngine;
      eng._ensureSharedAssets();
      eng.mounted = true;
      eng.container = { parentElement: {} };
      eng.renderer = { render() {}, shadowMap: {} };
      eng.scene = new THREE.Scene();
      eng.camera = new THREE.PerspectiveCamera(44, 0.7, 0.3, 180);
      eng.staticGroup = new THREE.Group();
      eng.dynamicGroup = new THREE.Group();
      eng.fxGroup = new THREE.Group();
      eng._snapCameraOnNextSync = true;
      eng.orbit = { yaw: 0.55, pitch: 0.78, distance: 18, targetX: 0, targetZ: 0 };

      Game.MAP_W = 50;
      Game.MAP_H = 50;
      Game.state = {
        view: 'map',
        sector: { x: 3, y: 3 },
        dungeonLevel: 0,
        currentBiome: 'wasteland',
        currentMap: Array.from({ length: 50 }, () => Array(50).fill('.')),
        player: { x: 1, y: 1, rot: 0 },
        explored: { 's:3,3': '50x50:...' },
        worldPOIs: [],
        activeQuests: [],
        completedQuests: []
      };

      assert.equal(eng.sync(Game, { x: 1, y: 1 }, 0.5, { kind: 'clear', phase: 0.5 }), true);
      assert.equal(eng.orbit.targetX, -23.5, 'Frame 1 muss sofort auf Spieler-X snappen statt in unerforschten Nebel bei 0 zu schauen');
      assert.equal(eng.orbit.targetZ, -23.5, 'Frame 1 muss sofort auf Spieler-Z snappen statt bei 0 hängen zu bleiben');
      assert.equal(eng._snapCameraOnNextSync, false);

      // Normale Schrittbewegung bleibt weich geglättet (Lerp 0.16)
      Game.state.player.x = 2;
      eng.sync(Game, { x: 2, y: 1 }, 0.5, { kind: 'clear', phase: 0.5 });
      assert.ok(Math.abs(eng.orbit.targetX - (-23.5 + 0.16)) < 1e-6);

      // Großer Sprung (> 16 Felder, z. B. Sektorwechsel) snappt wieder direkt
      Game.state.player.x = 48;
      Game.state.player.y = 48;
      eng.sync(Game, { x: 48, y: 48 }, 0.5, { kind: 'clear', phase: 0.5 });
      assert.equal(eng.orbit.targetX, 23.5);
      assert.equal(eng.orbit.targetZ, 23.5);
    } finally {
      window.close();
    }
  });

  test('Game.drawSectorRadar() skaliert bei 3D-Kameradrehung (camYaw != 0), sodass Eck-Spielerpunkte nicht abgeschnitten werden', () => {
    const { window } = loadBundle(APP_PATH);
    try {
      const { Game } = window;
      Game.MAP_W = 50;
      Game.MAP_H = 50;
      Game.state = {
        view: 'map',
        sector: { x: 3, y: 3 },
        dungeonLevel: 0,
        currentMap: Array.from({ length: 50 }, () => Array(50).fill('.')),
        player: { x: 1, y: 1, rot: 0 },
        explored: {},
        sectorDanger: { shortLabel: 'LVL 1-2', color: '#39ff14' }
      };

      // Matrix-Tracking für den Canvas-2D-Kontext (2x3 affine Matrix)
      let mat = [1, 0, 0, 1, 0, 0];
      const stack = [];
      const mul = (m) => {
        const [a, b, c, d, e, f] = mat;
        const [a2, b2, c2, d2, e2, f2] = m;
        mat = [
          a * a2 + c * b2, b * a2 + d * b2,
          a * c2 + c * d2, b * c2 + d * d2,
          a * e2 + c * f2 + e, b * e2 + d * f2 + f
        ];
      };
      let clipBox = null;
      let playerArcScreen = null;
      const ctx = {
        fillStyle: '#000', strokeStyle: '#000', lineWidth: 1, font: '', textAlign: 'left',
        save() { stack.push(mat.slice()); },
        restore() { mat = stack.pop() || [1, 0, 0, 1, 0, 0]; },
        translate(x, y) { mul([1, 0, 0, 1, x, y]); },
        rotate(a) { const ca = Math.cos(a), sa = Math.sin(a); mul([ca, sa, -sa, ca, 0, 0]); },
        scale(sx, sy) { mul([sx, 0, 0, sy, 0, 0]); },
        beginPath() {}, closePath() {}, moveTo() {}, lineTo() {},
        rect(x, y, w, h) {
          if (w === 74 && h === 74) clipBox = { x, y, w, h };
        },
        clip() {},
        arc(x, y) {
          if (this.fillStyle === '#39ff14') {
            playerArcScreen = {
              x: mat[0] * x + mat[2] * y + mat[4],
              y: mat[1] * x + mat[3] * y + mat[5]
            };
          }
        },
        fill() {}, stroke() {}, fillRect() {}, strokeRect() {}, fillText() {}, clearRect() {}, drawImage() {}
      };

      Game.drawSectorRadar(ctx, 700, 400, 1000, { cameraYaw: 0.55 });
      assert.ok(clipBox, 'Clip-Rechteck des Radars muss gesetzt werden');
      assert.ok(playerArcScreen, 'Spielerpunkt muss gezeichnet werden');
      assert.ok(
        playerArcScreen.x >= clipBox.x && playerArcScreen.x <= clipBox.x + clipBox.w &&
        playerArcScreen.y >= clipBox.y && playerArcScreen.y <= clipBox.y + clipBox.h,
        `Eck-Spielerpunkt (${playerArcScreen.x.toFixed(1)}, ${playerArcScreen.y.toFixed(1)}) muss im Clip-Bereich [${clipBox.x}..${clipBox.x + clipBox.w}, ${clipBox.y}..${clipBox.y + clipBox.h}] liegen`
      );
    } finally {
      window.close();
    }
  });

  test('Game.init() setzt verwaistes dungeonLevel > 0 aus geladenem Save vor loadSector() sauber auf Oberwelt zurück', () => {
    const { window } = loadBundle(APP_PATH);
    try {
      const { Game } = window;
      Game.initCanvas = () => {};
      Game.initCache = () => {};
      Game.renderStaticMap = () => {};
      Game.saveGame = () => {};

      const cachedSector = { 's:3,3': '50x50:...' };
      const savedSave = {
        saveSlot: 0,
        worldSeed: 123456,
        playerName: 'GILBERT',
        sector: { x: 3, y: 3 },
        player: { x: 5, y: 5, rot: 0 },
        savedPosition: { x: 24, y: 24 },
        dungeonLevel: 2,
        dungeonTier: 2,
        dungeonMaxLevel: 4,
        dungeonType: 'raider',
        sectorExploredCache: cachedSector,
        explored: { 'd:2': 'foo' },
        visitedSectors: ['3,3'],
        lvl: 2, xp: 47, caps: 151, hp: 109, maxHp: 109,
        inventory: [], equip: { weapon: null, body: null }
      };

      Game.init(savedSave, null, 0);
      assert.equal(Game.state.dungeonLevel, 0, 'Verwaistes dungeonLevel muss beim Laden auf 0 zurückgesetzt werden');
      assert.equal(Game.state.dungeonTier, 1);
      assert.ok(Game.state.explored['s:3,3'], 'Oberwelt-Erkundung muss aus sectorExploredCache + reveal() erhalten bleiben');
    } finally {
      window.close();
    }
  });
});
