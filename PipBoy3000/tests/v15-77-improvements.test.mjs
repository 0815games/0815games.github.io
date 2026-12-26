import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { loadBundle } from './helpers/load-bundle.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function bootGame() {
  const { window, dom } = loadBundle(path.join(ROOT, 'app.js'));
  window.HTMLCanvasElement.prototype.getContext = function () {
    const noop = () => {};
    return {
      canvas: this,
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
  };
  const viewContainer = window.document.createElement('div');
  viewContainer.id = 'view-container';
  window.document.body.appendChild(viewContainer);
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
      { id: 'heavy_backpack', count: 1 },
      { id: 'nuka_cola', count: 1 }
    ],
    explored: {},
    unreadNewItems: {},
    perks: {},
    stats: { STR: 5, PER: 6, END: 5, INT: 5, AGI: 5, LUC: 5 },
    flags: {},
    cooldowns: {},
    completedQuests: [],
    quests: []
  };
  return { w: window, dom };
}

test('v15.77 Inventar-Komfort: Live-Suche, exakte Upgrade-Deltas, globale Sortierung & Stapeln', () => {
  const { w, dom } = bootGame();
  try {
    const invHtml = fs.readFileSync(path.join(ROOT, 'templates/inventory.html'), 'utf8');
    w.document.getElementById('view-container').innerHTML = invHtml;

    assert.ok(w.document.getElementById('inv-search-input'), '#inv-search-input fehlt');
    assert.ok(w.document.getElementById('inv-search-clear'), '#inv-search-clear fehlt');
    assert.ok(w.document.getElementById('btn-inv-stack'), '#btn-inv-stack fehlt');

    w.UI.setInvFilter('all');
    w.UI.setInvSort('category');
    w.UI.renderInventory();

    const listEl = w.document.getElementById('inventory-list');
    // Exakte Stat-Differenz statt nur generischem Pfeil
    const wDelta = w.UI.getEquipUpgradeDelta(w.Game.items.laser_rifle, { id: 'laser_rifle' });
    assert.ok(wDelta && wDelta.delta > 0 && wDelta.unit === 'DMG', 'Waffen-Delta muss > 0 DMG sein');
    assert.ok(listEl.textContent.includes(wDelta.label), `Inventar muss Badge ${wDelta.label} zeigen`);

    // Live-Suche filtert korrekt und markiert Trefferzahl
    w.UI.setInvSearch('laser');
    const searchMeta = w.document.getElementById('inv-search-meta');
    assert.equal(searchMeta.classList.contains('hidden'), false);
    assert.match(searchMeta.textContent, /1 Treffer/);
    assert.match(listEl.textContent, /Lasergewehr/i);
    assert.doesNotMatch(listEl.textContent, /Nuka[- ]Cola/i);

    // XSS-Schutz in Suchmeldung
    w.UI.setInvSearch('<script>window.__xss=1</script>');
    assert.equal(listEl.querySelector('script'), null);
    assert.equal(w.__xss, undefined);

    // Suche leeren stellt alles wieder her
    w.UI.clearInvSearch();
    assert.equal(w.UI.invSearch, '');
    assert.equal(searchMeta.classList.contains('hidden'), true);
    assert.match(listEl.textContent, /Nuka[- ]Cola/i);

    // Globale Sortierung funktioniert jetzt auch im Tab ALLE
    w.UI.setInvSort('name');
    assert.equal(listEl.querySelectorAll('[data-inv-section]').length, 0, 'Flache Sortierung auch in ALLE ohne Sektions-Trenner');

    // Stapeln führt doppelte einfache Stapel zusammen
    const beforeLen = w.Game.state.inventory.filter(it => it.id === 'stimpack').length;
    assert.equal(beforeLen, 2);
    const merged = w.UI.stackInventoryItems();
    assert.equal(merged, true);
    const stimStacks = w.Game.state.inventory.filter(it => it.id === 'stimpack');
    assert.equal(stimStacks.length, 1);
    assert.equal(stimStacks[0].count, 5);

    // Desktop-Dock zeigt Upgrade-Badge ebenfalls an
    w.UI.DesktopDock.setTab('inventory');
    w.UI.DesktopDock.setInvFilter('weapon');
    const dockHtml = w.UI.DesktopDock._renderInvHtml(false);
    assert.ok(dockHtml.includes(wDelta.label), 'DesktopDock muss exaktes Upgrade-Badge zeigen');
  } finally {
    dom.window.close();
  }
});

test('v15.77 WebWorker: Dungeon-Prefetch, Cache-Nutzung in enterDungeon & sauberes Bereinigen', async () => {
  const { w, dom } = bootGame();
  try {
    assert.equal(typeof w.WorldWorker.takeCachedDungeon, 'function');
    assert.equal(typeof w.WorldWorker.prefetchDungeonFloor, 'function');
    assert.equal(typeof w.WorldWorker.getDungeonCacheSize, 'function');

    const prefetched = [];
    const origTake = w.WorldWorker.takeCachedDungeon;
    const origPrefetch = w.WorldWorker.prefetchDungeonFloor;

    const fakeMap = Array.from({ length: 50 }, (_, y) =>
      Array.from({ length: 50 }, (__, x) => (x === 0 || y === 0 || x === 49 || y === 49 ? '#' : (x === 25 && y === 25 ? 'v' : '.')))
    );

    let takeCalled = 0;
    w.WorldWorker.takeCachedDungeon = (seed, type, level, maxLevel) => {
      takeCalled++;
      return { map: fakeMap, startX: 12, startY: 14, seed, type, level, maxLevel };
    };
    w.WorldWorker.prefetchDungeonFloor = (opts) => {
      prefetched.push(opts);
      return Promise.resolve(true);
    };

    w.Game.enterDungeon('cave', 1, 1);
    assert.equal(takeCalled, 1, 'enterDungeon muss takeCachedDungeon prüfen');
    assert.equal(w.Game.state.player.x, 12);
    assert.equal(w.Game.state.player.y, 14);
    assert.equal(prefetched.length, 1, 'enterDungeon auf Ebene 1 muss Ebene 2 vorabladen');
    assert.equal(prefetched[0].type, 'cave');
    assert.equal(prefetched[0].level, 2);

    w.WorldWorker.takeCachedDungeon = origTake;
    w.WorldWorker.prefetchDungeonFloor = origPrefetch;
    w.WorldWorker.clearCache();
    assert.equal(w.WorldWorker.getDungeonCacheSize(), 0);
  } finally {
    dom.window.close();
  }
});

test('v15.77 V.A.T.S. Ziffern-Kurzwahl 1..5 & F sowie aria-keyshortcuts', () => {
  const { w, dom } = bootGame();
  try {
    const combatHtml = fs.readFileSync(path.join(ROOT, 'templates/combat.html'), 'utf8');
    w.document.getElementById('view-container').innerHTML = combatHtml;
    w.Game.state.view = 'combat';
    w.Combat.turn = 'player';
    w.Combat.ended = false;
    w.Combat.enemy = { id: 'raider', name: 'Raider', hp: 60, maxHp: 60, dmg: 8, lvl: 3 };
    w.Combat.bodyParts = [
      { key: 'head', name: 'Kopf', mult: 1.8, hitMod: 0.7 },
      { key: 'torso', name: 'Torso', mult: 1.0, hitMod: 1.0 },
      { key: 'legs', name: 'Beine', mult: 0.9, hitMod: 0.95 }
    ];
    w.Combat.selectedPart = 0;

    w.UI.renderCombat();
    const btn0 = w.document.getElementById('btn-vats-0');
    assert.equal(btn0.getAttribute('aria-keyshortcuts'), '1');

    let selectedCalls = [];
    let confirmedCount = 0;
    w.Combat.selectPart = (idx) => {
      w.Combat.selectedPart = idx;
      selectedCalls.push(idx);
    };
    w.Combat.confirmSelection = () => {
      confirmedCount++;
    };

    // Erstes '2' wählt Körperteil 1 (Torso)
    w.UI.handleCombatKey({ key: '2' });
    assert.deepEqual(selectedCalls, [1]);
    assert.equal(confirmedCount, 0);

    // Zweites '2' auf bereits gewähltem Teil feuert sofort
    w.UI.handleCombatKey({ key: '2' });
    assert.equal(confirmedCount, 1);

    // 'f' feuert direkt auf aktives Ziel
    w.UI.handleCombatKey({ key: 'f' });
    assert.equal(confirmedCount, 2);
  } finally {
    dom.window.close();
  }
});
