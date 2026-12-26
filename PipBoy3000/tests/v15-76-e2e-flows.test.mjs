// v15.76: E2E-Flows (Code-Splitting, 2D, 3D, Touch, Koop), WebWorker & Barrierefreiheit

import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { JSDOM, VirtualConsole } from 'jsdom';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const VERSION = readFileSync(join(ROOT, 'shell', 'Version'), 'utf8').trim();

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

let server;
let baseUrl;

before(async () => {
  server = createServer((req, res) => {
    const clean = decodeURIComponent((req.url || '/').split('?')[0]);
    const rel = clean === '/' ? 'index.html' : clean.replace(/^\/+/, '');
    const file = join(ROOT, rel);
    if (!existsSync(file)) {
      res.writeHead(404);
      res.end('not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream' });
    res.end(readFileSync(file));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  if (server) {
    if (typeof server.closeAllConnections === 'function') server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});

async function bootHttpSession({ isMobile = false, withSave = true } = {}) {
  let html = readFileSync(join(ROOT, 'index.html'), 'utf8');
  html = html.replace('runBootSequence(null);', '');

  const dom = new JSDOM(html, {
    url: `${baseUrl}/index.html`,
    runScripts: 'dangerously',
    resources: 'usable',
    pretendToBeVisual: true,
    virtualConsole: new VirtualConsole(),
    beforeParse(w) {
      if (isMobile) {
        Object.defineProperty(w.navigator, 'maxTouchPoints', { value: 5, configurable: true });
      }
      w.fetch = (u, opts) => String(u).startsWith('Version?')
        ? Promise.resolve({ ok: true, text: async () => VERSION })
        : fetch(new URL(String(u), `${baseUrl}/`), opts);
      w.HTMLCanvasElement.prototype.getContext = function() {
        return {
          canvas: this,
          scale() {}, clearRect() {}, fillRect() {}, strokeRect() {},
          beginPath() {}, arc() {}, ellipse() {}, fill() {}, stroke() {},
          save() {}, restore() {}, translate() {}, rotate() {},
          drawImage() {}, fillText() {}, strokeText() {},
          measureText() { return { width: 10 }; },
          createLinearGradient() { return { addColorStop() {} }; },
          createRadialGradient() { return { addColorStop() {} }; },
          createImageData: (cw, ch) => ({ data: new Uint8ClampedArray(cw * ch * 4), width: cw, height: ch }),
          getImageData: (x, y, cw, ch) => ({ data: new Uint8ClampedArray(cw * ch * 4), width: cw, height: ch }),
          putImageData() {},
          setTransform() {}, moveTo() {}, lineTo() {}, closePath() {},
          rect() {}, roundRect() {}, clip() {}
        };
      };
      w.AudioContext = undefined;
      w.webkitAudioContext = undefined;
    }
  });

  const w = dom.window;
  const deadline = Date.now() + 8000;
  while (Date.now() < deadline) {
    if (w.UI && w.UI.els && w.Game && w.WorldGen && w.bekannteVersion) break;
    await new Promise(r => setTimeout(r, 30));
  }
  assert.ok(w.UI && w.Game && w.WorldGen, 'Core-Bundle nicht vollständig gebootet');

  // Prefetch-Timer neutralisieren damit E2E-Tests deterministisch Lazy-Loading prüfen können
  if (w.UI._wikiPrefetchTimer) {
    w.clearTimeout(w.UI._wikiPrefetchTimer);
    w.UI._wikiPrefetchTimer = null;
  }

  if (withSave) {
    w.Game.saveGame = () => {};
    w.document.getElementById('login-screen').style.display = 'none';
    w.document.getElementById('login-screen').classList.add('hidden');
    const gs = w.document.getElementById('game-screen');
    gs.classList.remove('hidden', 'opacity-0');
    gs.style.display = 'flex';
    w.Game.init({
      saveSlot: 0,
      playerName: 'E2E_VAULT',
      worldSeed: 9090,
      lvl: 4,
      xp: 35,
      hp: 80,
      maxHp: 100,
      rads: 12,
      caps: 450,
      kills: 2,
      sector: { x: 4, y: 4 },
      player: { x: 25, y: 25, rot: 0 },
      stats: { STR: 5, PER: 6, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
      equip: { weapon: { id: 'pipe_pistol', name: 'Rohrpistole', type: 'weapon', baseDmg: 9, ammoType: 'ammo' }, body: null },
      inventory: [
        { id: 'ammo', count: 24 },
        { id: 'stimpack', count: 2 },
        { id: 'radaway', count: 1 }
      ],
      explored: { '4,4': true },
      activeQuests: [],
      completedQuests: [],
      perks: {},
      knownRecipes: [],
      tutorial: 'fertig'
    }, null, 0);
    await w.UI.switchView('map');
  }

  const close = async () => {
    if (w.UI && typeof w.UI.stoppeHintergrundTimer === 'function') w.UI.stoppeHintergrundTimer();
    await new Promise(r => setTimeout(r, 20));
    dom.window.close();
  };

  return { dom, w, document: w.document, close };
}

test('v15.76 Code-Splitting: app.js < 1600 kB & Lazy-Chunks laden über HTTP exakt bei Bedarf', async () => {
  const appBytes = statSync(join(ROOT, 'app.js')).size;
  assert.ok(appBytes < 1600 * 1024, `app.js ist ${(appBytes / 1024).toFixed(1)} kB (Ziel < 1600 kB)`);

  const swSrc = readFileSync(join(ROOT, 'sw.js'), 'utf8');
  for (const chunk of ['./views_town.js', './views_combat.js', './views_social.js', './worker_world.js', './wiki.js']) {
    assert.ok(swSrc.includes(chunk), `sw.js muss ${chunk} precachen`);
  }

  const { w, document, close } = await bootHttpSession();
  try {
    // Initial nach Boot ist noch kein Lazy-Chunk geladen
    assert.equal(w.TownViewsLoaded, undefined);
    assert.equal(w.CombatViewsLoaded, undefined);
    assert.equal(w.SocialViewsLoaded, undefined);
    assert.equal(w.WikiRenderLoaded, undefined);

    // 1. Charakteransicht -> lädt views_social.js
    await w.UI.switchView('char');
    assert.equal(w.SocialViewsLoaded, true);
    assert.equal(w.Game.state.view, 'char');
    assert.ok(document.getElementById('view-container').textContent.includes('E2E_VAULT'));

    // 2. Crafting / Stadt-Ansicht -> lädt views_town.js
    await w.UI.switchView('crafting');
    assert.equal(w.TownViewsLoaded, true);
    assert.equal(w.Game.state.view, 'crafting');

    // 3. Kampf-Ansicht -> lädt views_combat.js
    w.Combat.enemy = { id: 'radroach', name: 'Rad-Kakerlake', hp: 18, maxHp: 18, dmg: 4, xp: [8, 12] };
    await w.UI.switchView('combat');
    assert.equal(w.CombatViewsLoaded, true);
    assert.equal(w.Game.state.view, 'combat');
    assert.match(document.getElementById('enemy-name').textContent, /RAD-KAKERLAKE/);
    w.Combat.enemy = null;
    w.Game.state.enemy = null;
    await w.UI.switchView('map');

    // 4. Wiki-Ansicht -> lädt wiki.js
    await w.UI.switchView('wiki');
    assert.equal(w.WikiRenderLoaded, true);
    assert.equal(w.Game.state.view, 'wiki');
  } finally {
    await close();
  }
});

test('v15.76 WebWorker: worker_world.js (generateSector, generateDungeon, findPath) & WorldWorker-Fallback', async () => {
  // 1. Worker-Skript isoliert mit Mock-Worker-Scope prüfen
  const workerSrc = readFileSync(join(ROOT, 'worker_world.js'), 'utf8');
  const posted = [];
  let onMessageHandler = null;
  const scope = {
    Math, Date, Array, Object, Number, String, Boolean, Set, Map, Uint8Array, Int32Array, Float32Array, JSON,
    addEventListener: (ev, fn) => { if (ev === 'message') onMessageHandler = fn; },
    postMessage: (msg) => posted.push(msg)
  };
  scope.self = scope;
  scope.globalThis = scope;
  vm.runInNewContext(workerSrc, scope, { filename: 'worker_world.js' });
  assert.equal(typeof onMessageHandler, 'function', 'worker_world.js registriert message-Listener');

  onMessageHandler({ data: { id: 1, op: 'generateSector', payload: { seed: 4242, sx: 4, sy: 4 } } });
  const secMsg = posted.find(m => m.id === 1);
  assert.ok(secMsg && secMsg.ok && secMsg.result && Array.isArray(secMsg.result.layout), 'Worker erzeugt 50x50 Sektor-Karte');
  assert.equal(secMsg.result.layout.length, 50);

  onMessageHandler({ data: { id: 2, op: 'generateDungeon', payload: { seed: 4242, sx: 4, sy: 5, level: 2, type: 'vault' } } });
  const dngMsg = posted.find(m => m.id === 2);
  assert.ok(dngMsg && dngMsg.ok && dngMsg.result && Array.isArray(dngMsg.result.map), 'Worker erzeugt Dungeon-Karte');

  const grid = Array.from({ length: 10 }, () => Array(10).fill('.'));
  grid[2][3] = '#'; grid[3][3] = '#'; grid[4][3] = '#';
  onMessageHandler({ data: { id: 3, op: 'findPath', payload: { map: grid, sx: 1, sy: 3, tx: 6, ty: 3 } } });
  const pathMsg = posted.find(m => m.id === 3);
  assert.ok(pathMsg && pathMsg.ok && Array.isArray(pathMsg.result) && pathMsg.result.length > 5, 'Worker findet Umgehungs-Pfad um Hindernis');
  const lastStep = pathMsg.result[pathMsg.result.length - 1];
  assert.equal(lastStep.x, 6);
  assert.equal(lastStep.y, 3);

  // 2. Main-Thread-Client WorldWorker: Cache + Async-Pfad + Synchron-Fallback ohne Worker
  const { w, close } = await bootHttpSession();
  try {
    assert.ok(w.WorldWorker, 'window.WorldWorker existiert');
    assert.equal(typeof w.WorldGen.findTilePath, 'function', 'WorldGen.findTilePath steht synchron bereit');

    // Synchron-Fallback (da JSDOM kein natives Worker-Binary besitzt)
    const fallbackPath = await w.WorldWorker.findPathAsync({ map: grid, sx: 1, sy: 3, tx: 6, ty: 3 });
    assert.ok(Array.isArray(fallbackPath) && fallbackPath.length > 5);
    assert.equal(fallbackPath[fallbackPath.length - 1].x, 6);
    assert.equal(fallbackPath[fallbackPath.length - 1].y, 3);

    // Prefetch & Cache mit Fake-Worker
    let workerCallCount = 0;
    let fakeInstance = null;
    w.Worker = class MockWorker {
      constructor() {
        fakeInstance = this;
      }
      postMessage(msg) {
        workerCallCount++;
        if (!this._evaled) {
          this._out = [];
          let handler = null;
          const s = {
            Math, Date, Array, Object, Number, String, Boolean, Set, Map, Uint8Array, Int32Array, Float32Array, JSON,
            addEventListener: (ev, fn) => { if (ev === 'message') handler = fn; },
            postMessage: (m) => this._out.push(m)
          };
          s.self = s;
          s.globalThis = s;
          vm.runInNewContext(workerSrc, s, { filename: 'worker_world.js' });
          this._handler = handler;
          this._evaled = true;
        }
        this._handler({ data: msg });
        for (const m of this._out.splice(0)) {
          if (typeof this.onmessage === 'function') this.onmessage({ data: m });
        }
      }
      terminate() {
        this._terminated = true;
      }
    };

    const prefetchedCount = await w.WorldWorker.prefetchAdjacentSectors(4242, 4, 4, 50, 50, {});
    assert.equal(prefetchedCount, 4, 'prefetchAdjacentSectors erzeugt alle 4 Nachbarsektoren');
    assert.ok(workerCallCount >= 4);
    const cached = w.WorldWorker.takeCachedSector(4242, 5, 4);
    assert.ok(cached && Array.isArray(cached.layout), 'takeCachedSector liefert vorgenerierten Sektor');
    assert.equal(w.WorldWorker.takeCachedSector(4242, 5, 4), null, 'takeCachedSector entnimmt Eintrag einmalig');

    w.WorldWorker.terminate();
    assert.equal(fakeInstance._terminated, true, 'WorldWorker.terminate beendet laufenden Worker sauber');
  } finally {
    await close();
  }
});

test('v15.76 E2E-Flows: 2D-Laufen, 3D-Bridge, Touch-Steuerung & Koop-Schutz', async () => {
  // Desktop 2D + 3D + Koop
  const { w, document, close } = await bootHttpSession({ isMobile: false });
  try {
    // 2D-Walk + AutoWalk-Pfad
    w.Game.state.currentMap = Array.from({ length: 50 }, () => Array(50).fill('.'));
    w.Game.state.player = { x: 20, y: 20, rot: 0 };
    w.Game.move(1, 0);
    assert.equal(w.Game.state.player.x, 21, '2D-Bewegung verschiebt Spieler auf X=21');

    // 3D-Modus umschalten & Bridge prüfen
    w.PipSettings.set('renderMode', '3d');
    assert.equal(w.World3D.isEnabled(), true, '3D-Modus über PipSettings aktivierbar');
    assert.equal(typeof w.World3D.ensureReadyForMapView, 'function');
    assert.equal(typeof w.World3D.sync, 'function');
    w.PipSettings.set('renderMode', '2d');
    assert.equal(w.World3D.isEnabled(), false);

    // Koop-Zustand & Guards prüfen
    assert.ok(
      w.CoopSession && w.CoopSaveGuard && w.CoopWalkActionGuard && w.CoopInputGuard,
      'Koop-Module im Core-Bündel bereit'
    );
    assert.equal(w.CoopSession.isActive(), false, 'Koop startet inaktiv');
    const saveTok = w.CoopSaveGuard.lock();
    assert.equal(w.CoopSaveGuard.isLocked(), true, 'CoopSaveGuard sperrt im Gastmodus');
    w.CoopSaveGuard.unlock(saveTok);
    assert.equal(w.CoopSaveGuard.isLocked(), false, 'CoopSaveGuard gibt nach Unlock frei');
  } finally {
    await close();
  }

  // Mobile Touch-Flow
  const mob = await bootHttpSession({ isMobile: true });
  try {
    assert.equal(mob.w.UI.isMobile(), true, 'Touch-Gerät wird sauber erkannt');
    mob.w.UI.ensureJoystick();
    assert.ok(mob.document.getElementById('joystick-base'), 'Touch-Joystick wird angelegt');
    assert.ok(mob.document.getElementById('hud-quickbar')?.classList.contains('no-joystick'), 'Quickbar blockiert versehentlichen Joystick-Start');
  } finally {
    await mob.close();
  }
});

test('v15.76 Barrierefreiheit: Skip-Link, Landmarks, Progressbars, Focus-Trap, Dock-Tastatur & Kontrast/Font-Scale', async () => {
  const { w, document, close } = await bootHttpSession();
  try {
    // Landmarks & Skip-Link
    const skip = document.querySelector('a.pip-skip-link[href="#view-container"]');
    assert.ok(skip, 'Skip-Link zu #view-container fehlt');
    assert.ok(document.querySelector('nav#main-nav[aria-label]'), '<nav id="main-nav"> Landmark fehlt');
    assert.ok(document.querySelector('main#main-panel[aria-label]'), '<main id="main-panel"> Landmark fehlt');
    assert.ok(document.querySelector('section#login-screen[aria-label]'), '<section id="login-screen"> Landmark fehlt');

    // Dynamische aria-valuenow Werte in Statusleiste
    w.Game.state.hp = 45;
    w.Game.state.maxHp = 100;
    w.Game.state.rads = 25;
    w.UI.update(true);
    assert.equal(document.getElementById('bar-hp').getAttribute('aria-valuenow'), '45');
    assert.equal(document.getElementById('bar-rads').getAttribute('role'), 'progressbar');
    assert.equal(document.getElementById('bar-rads').getAttribute('aria-valuenow'), '25');
    assert.ok(document.getElementById('bar-exp-top').hasAttribute('aria-valuenow'));

    // Tastatur-Aktivierung auf Header-Char-Info & Spieler-Signal
    const hc = document.getElementById('header-char-info');
    assert.equal(hc.getAttribute('role'), 'button');
    assert.equal(hc.getAttribute('tabindex'), '0');
    hc.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await new Promise(r => setTimeout(r, 250));
    assert.equal(w.Game.state.view, 'char', 'Enter auf #header-char-info öffnet Charakteransicht');
    await w.UI.switchView('map');

    // Focus-Trap in Modalen + Return-Focus
    const triggerBtn = document.getElementById('btn-menu-toggle');
    triggerBtn.focus();
    const overlay = w.UI.restoreOverlay();
    overlay.style.display = 'flex';
    overlay.innerHTML = '<button id="trap-first">EINS</button><button id="trap-last">ZWEI</button>';
    w.UI._trapEscKey();
    assert.equal(overlay.getAttribute('aria-modal'), 'true');
    assert.equal(document.activeElement.id, 'trap-first', 'Focus-Trap fokussiert erstes Element im Dialog');
    document.getElementById('trap-last').focus();
    document.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Tab', bubbles: true }));
    assert.equal(document.activeElement.id, 'trap-first', 'Tab auf letztem Element zirkuliert zurück zum ersten');
    document.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert.equal(overlay.style.display, 'none');
    assert.equal(document.activeElement, triggerBtn, 'ESC gibt Fokus an Auslöser-Button zurück');

    // Desktop-Dock Pfeiltasten-Navigation
    if (w.DesktopDock) {
      w.DesktopDock.init();
      const firstTab = document.querySelector('#desktop-side-dock [data-dock-tab="quests"]');
      firstTab.focus();
      firstTab.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
      assert.equal(w.DesktopDock.activeTab, 'char', 'ArrowRight wechselt Dock-Tab');
    }

    // Schriftgröße & Kontrast
    w.PipSettings.set('fontSize', 'xlarge');
    w.PipSettings.set('highContrast', true);
    assert.equal(document.documentElement.dataset.pipFontSize, 'xlarge');
    assert.equal(document.documentElement.style.getPropertyValue('--pip-font-scale'), '1.24');
    assert.equal(document.body.classList.contains('high-contrast'), true);
  } finally {
    await close();
  }
});
