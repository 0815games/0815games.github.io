import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function makeCanvasCtx() {
  const noop = () => {};
  return {
    canvas: { width: 640, height: 480, clientWidth: 640, clientHeight: 480 },
    fillStyle: '#000', strokeStyle: '#39ff14', lineWidth: 1,
    font: '10px monospace', textAlign: 'left', textBaseline: 'top', globalAlpha: 1,
    fillRect: noop, strokeRect: noop, clearRect: noop,
    beginPath: noop, closePath: noop, moveTo: noop, lineTo: noop,
    arc: noop, ellipse: noop, fill: noop, stroke: noop,
    fillText: noop, strokeText: noop, measureText: () => ({ width: 10 }),
    save: noop, restore: noop, translate: noop, scale: noop, rotate: noop,
    setTransform: noop, drawImage: noop, rect: noop, roundRect: noop, clip: noop,
    createLinearGradient: () => ({ addColorStop: noop }),
    createRadialGradient: () => ({ addColorStop: noop }),
    createImageData: (cw, ch) => ({ data: new Uint8ClampedArray(cw * ch * 4), width: cw, height: ch }),
    getImageData: (x, y, cw, ch) => ({ data: new Uint8ClampedArray(cw * ch * 4), width: cw, height: ch }),
    putImageData: noop
  };
}

function bootGame() {
  const { window, dom } = loadBundle(path.join(ROOT, 'app.js'));
  window.HTMLCanvasElement.prototype.getContext = function () {
    const c = makeCanvasCtx();
    c.canvas = this;
    return c;
  };
  const viewContainer = window.document.createElement('div');
  viewContainer.id = 'view-container';
  window.document.body.appendChild(viewContainer);

  window.WorldGen.locations = {
    vault: { x: 4, y: 4 },
    city: { x: 3, y: 3 },
    oasis: { x: 1, y: 7 },
    citadel: { x: 7, y: 1 },
    ghostTown: { x: 8, y: 8 },
    overlord: { x: 9, y: 0 }
  };

  window.Game.state = {
    view: 'inventory',
    caps: 250,
    hp: 100,
    maxHp: 100,
    lvl: 5,
    xp: 0,
    rad: 0,
    hunger: 100,
    thirst: 100,
    sector: { x: 4, y: 4 },
    player: { x: 10, y: 10, dir: 'down', rot: 0 },
    equip: {
      weapon: { id: 'pipe_pistol', name: 'Rohrpistole', type: 'weapon', baseDmg: 8 },
      body: { id: 'vault_suit', name: 'Vault-Anzug', type: 'body', def: 3 },
      back: { id: 'leather_pack', name: 'Lederrucksack', type: 'back', bonus: { slots: 8 } }
    },
    inventory: [
      { id: 'stimpack', count: 2 },
      { id: 'stimpack', count: 3 },
      { id: 'laser_rifle', count: 1, props: { name: 'Lasergewehr' } },
      { id: 'combat_armor', count: 1 },
      { id: 'nuka_cola', count: 1 }
    ],
    explored: {},
    unreadNewItems: { combat_armor: true },
    discoveredPOIs: {
      '2,2': ['S'],
      '6,6': ['A']
    },
    visitedSectors: ['4,4', '3,3', '2,2', '6,6'],
    perks: {},
    stats: { STR: 5, PER: 6, END: 5, INT: 5, AGI: 5, LUC: 5 },
    flags: {},
    cooldowns: {},
    completedQuests: [],
    quests: [],
    activeQuests: []
  };
  return { w: window, dom };
}

test('v15.78 Inventar-Quick-Toggles (UPGRADES & NEU) & Desktop-Dock Suche/Stapeln', () => {
  const { w, dom } = bootGame();
  try {
    w.document.getElementById('view-container').innerHTML = fs.readFileSync(path.join(ROOT, 'templates/inventory.html'), 'utf8');

    w.UI.setInvFilter('all');
    w.UI.setInvSort('category');
    w.UI.renderInventory();

    const btnUpg = w.document.getElementById('btn-inv-upgrades');
    const btnNew = w.document.getElementById('btn-inv-new');
    const listEl = w.document.getElementById('inventory-list');
    assert.ok(btnUpg && btnNew, 'Quick-Toggles fehlen');
    assert.equal(btnUpg.textContent, '▲ UPGRADES (2)');
    assert.equal(btnNew.textContent, '★ NEU (1)');

    // Nur Upgrades
    w.UI.toggleInvUpgradesOnly(true);
    assert.equal(btnUpg.getAttribute('aria-pressed'), 'true');
    assert.match(listEl.textContent, /Lasergewehr/i);
    assert.match(listEl.textContent, /Kampfrüstung/i);
    assert.doesNotMatch(listEl.textContent, /Stimpack/i);
    w.UI.toggleInvUpgradesOnly(false);

    // Nur NEU
    w.UI.toggleInvNewOnly(true);
    assert.equal(btnNew.getAttribute('aria-pressed'), 'true');
    assert.match(listEl.textContent, /Kampfrüstung/i);
    assert.doesNotMatch(listEl.textContent, /Lasergewehr/i);
    w.UI.toggleInvNewOnly(false);

    // DesktopDock Inventar: Suche & Stapeln
    w.UI.DesktopDock.setTab('inv');
    const dockBefore = w.UI.DesktopDock._renderInvHtml(false);
    assert.ok(dockBefore.includes('id="dock-inv-search"'), 'Dock-Suchfeld fehlt');
    assert.ok(dockBefore.includes('id="dock-inv-stack"'), 'Dock-Stapeln-Button fehlt');

    w.UI.DesktopDock.setInvSearch('laser');
    const dockFiltered = w.UI.DesktopDock._renderInvHtml(false);
    assert.match(dockFiltered, /Lasergewehr/i);
    assert.doesNotMatch(dockFiltered, /Nuka Cola/i);

    w.UI.DesktopDock.clearInvSearch();
    assert.equal(w.UI.DesktopDock.invSearch, '');

    w.UI.DesktopDock.stackItems();
    const stimStacks = w.Game.state.inventory.filter(it => it.id === 'stimpack');
    assert.equal(stimStacks.length, 1);
    assert.equal(stimStacks[0].count, 5);
  } finally {
    dom.window.close();
  }
});

test('v15.78 Weltkarten-Ortsfilter, Suche & Distanz-Sortierung in openWorldPoiWindow', () => {
  const { w, dom } = bootGame();
  try {
    w.document.getElementById('view-container').innerHTML = fs.readFileSync(path.join(ROOT, 'templates/worldmap.html'), 'utf8');
    w.Game.state.view = 'worldmap';

    w.UI.setWorldPoiFilter('all');
    w.UI.setWorldPoiSearch('');
    w.UI.openWorldPoiWindow();

    const filterBar = w.document.getElementById('worldmap-poi-filters');
    const listEl = w.document.getElementById('worldmap-poi-list');
    assert.ok(filterBar && w.document.getElementById('worldmap-poi-search'));
    assert.match(filterBar.textContent, /ALLE/);
    assert.match(filterBar.textContent, /STÄDTE\/CAMP/);
    assert.match(filterBar.textContent, /DUNGEONS/);
    assert.match(filterBar.textContent, /EREIGNISSE/);

    // Erster Eintrag ist aktueller Sektor Vault 101 [4,4]
    assert.match(listEl.firstElementChild.textContent, /Vault 101/i);

    // Filter auf Dungeons
    w.UI.setWorldPoiFilter('dungeons');
    assert.doesNotMatch(listEl.textContent, /Vault 101/i);
    assert.match(listEl.textContent, /Supermarkt|Militärbunker/i);

    // Suche nach Sektor-Koordinate + XSS-Sicherheit
    w.UI.setWorldPoiFilter('all');
    w.UI.setWorldPoiSearch('vault');
    assert.match(listEl.textContent, /Vault 101/i);
    assert.doesNotMatch(listEl.textContent, /Militärbunker/i);

    w.UI.setWorldPoiSearch('<img src=x onerror=window.__poiXss=1>');
    assert.equal(listEl.querySelector('img'), null);
    assert.equal(w.__poiXss, undefined);
  } finally {
    dom.window.close();
  }
});

test('v15.78 2.5D-Biome-Lookup-Cache in Game.draw läuft stabil ohne Fehler', () => {
  const { w, dom } = bootGame();
  try {
    const cvs = w.document.createElement('canvas');
    cvs.id = 'game-canvas';
    cvs.width = 640;
    cvs.height = 480;
    w.document.body.appendChild(cvs);

    w.Game.state.view = 'map';
    w.Game.state.currentBiome = 'forest';
    w.Game.state.currentMap = Array.from({ length: 50 }, (_, y) =>
      Array.from({ length: 50 }, (__, x) => ((x + y) % 5 === 0 ? 't' : '"'))
    );
    w.Game.ctx = makeCanvasCtx();
    w.Game.canvas = cvs;
    w.Game.reveal(10, 10);
    w.Game.draw();
    w.Game.draw();
    assert.ok(true, 'Zwei aufeinanderfolgende draw()-Durchläufe mit Biome-Cache erfolgreich');
  } finally {
    dom.window.close();
  }
});
