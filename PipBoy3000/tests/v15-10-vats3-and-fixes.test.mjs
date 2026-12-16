import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function setupCombatDom() {
  const dom = loadBundle(join(ROOT, 'app.js'));
  const w = dom.window;
  const doc = w.document;
  w.localStorage.clear();
  w.Game.initCanvas = () => {};
  w.Game.initCache = () => {};
  w.Game.renderStaticMap = () => {};
  w.Game.init(null, null, 0, 'TestRunner', { hardcoreMode: false });
  w.Game.saveGame = () => {};
  w.UI.log = () => {};
  w.UI.error = () => {};
  w.UI.toast = () => {};
  w.UI.update = () => {};

  const combatTpl = readFileSync(join(ROOT, 'templates/combat.html'), 'utf8');
  doc.body.innerHTML = `
    <div id="header-char-info" title="Charakter öffnen"><span>TestRunner</span></div>
    <span id="val-players">1 ONLINE</span>
    <div id="main-nav">
      <button id="btn-map" type="button">KARTE</button>
      <button id="btn-char" type="button">CHAR</button>
      <button id="btn-inv" type="button">INV</button>
      <button id="btn-quests" type="button">QUESTS</button>
      <button id="btn-wiki" type="button">WIKI</button>
      <button id="btn-friends" type="button">FREUNDE</button>
      <button id="btn-logout" type="button">LOGOUT</button>
      <button id="btn-menu-save" type="button">SPEICHERN</button>
      <button id="btn-highscores-game" type="button">LEGENDS</button>
      <button id="btn-patch-notes" type="button">PATCH</button>
    </div>
    <div id="nav-menu" class="hidden"></div>
    <div id="nav-eingabe" class="hidden" style="display:none"></div>
    <div id="player-list-overlay" class="hidden" style="display:none"></div>
    <div id="manual-overlay" class="hidden" style="display:none"></div>
    <div id="patch-notes-overlay" class="hidden" style="display:none"></div>
    <div id="dialog-overlay" class="hidden"></div>
    <div id="desktop-side-dock"></div>
    <div id="view-container">${combatTpl}</div>
  `;
  w.UI.els = {
    view: doc.getElementById('view-container'),
    headerCharInfo: doc.getElementById('header-char-info'),
    btnMap: doc.getElementById('btn-map'),
    btnChar: doc.getElementById('btn-char'),
    btnInv: doc.getElementById('btn-inv'),
    btnQuests: doc.getElementById('btn-quests'),
    btnWiki: doc.getElementById('btn-wiki'),
    btnLogout: doc.getElementById('btn-logout'),
    navMenu: doc.getElementById('nav-menu'),
    btnMenu: null,
    lvl: null,
    dialogOverlay: doc.getElementById('dialog-overlay'),
  };

  w.Game.state.inventory = [
    { id: 'stimpack', count: 3 },
    { id: 'super_stimpack', count: 1 },
    { id: 'radaway', count: 2 },
    { id: 'frag_grenade', count: 1 },
    { id: 'emp_grenade', count: 1 },
    { id: 'flash_grenade', count: 1 },
    { id: 'stealth_boy', count: 1 },
    { id: 'jet', count: 1 },
    { id: 'buffout', count: 1 },
  ];
  w.Game.state.enemy = { id: 'raider', name: 'Raider-Plünderer', hp: 60, maxHp: 60, dmg: 8, level: 2, loot: 15, xp: [15, 25] };
  w.Game.state.view = 'combat';
  w.Combat.enemy = w.Game.state.enemy;
  w.Combat.ended = false;
  w.Combat.turn = 'player';
  w.Combat.bodyParts = w.VatsSystem.getBodyParts(w.Combat.enemy);
  w.Combat.selectedPart = 0;

  return { dom, w, doc };
}

test('v15.10 Bugfix Combat-Lock: verhindert Kampf-Ausbruch über Header, Nav-Buttons, Menüs, Overlays & Side-Dock', async () => {
  const { dom, w, doc } = setupCombatDom();
  try {
    assert.equal(w.UI.isCombatActive(), true, 'Kampf ist aktiv');
    assert.equal(w.UI.isCombatLocked('char'), true, 'Char-View ist im Kampf gesperrt');
    assert.equal(w.UI.isCombatLocked('map'), true, 'Map-View ist im Kampf gesperrt');
    assert.equal(w.UI.isCombatLocked('combat'), false, 'Combat-View selbst bleibt erlaubt');
    assert.equal(w.UI.isCombatLocked('dead'), false, 'Dead-View bei Spielertod bleibt erlaubt');

    w.UI.updateButtonStates();
    for (const id of ['btn-map', 'btn-char', 'btn-inv', 'btn-quests', 'btn-wiki', 'btn-friends', 'btn-logout', 'btn-menu-save', 'btn-highscores-game', 'btn-patch-notes']) {
      const btn = doc.getElementById(id);
      assert.equal(btn.disabled, true, `${id} ist im Kampf deaktiviert`);
      assert.equal(btn.classList.contains('combat-locked'), true, `${id} hat .combat-locked`);
      assert.equal(btn.getAttribute('aria-disabled'), 'true', `${id} hat aria-disabled=true`);
    }
    assert.equal(doc.getElementById('header-char-info').classList.contains('combat-locked'), true);
    assert.equal(doc.getElementById('val-players').classList.contains('combat-locked'), true);

    // Alle Ausbruchsversuche müssen in view === 'combat' verbleiben
    assert.equal(w.UI.toggleView('char'), false);
    assert.equal(w.Game.state.view, 'combat');

    let switched = false;
    w.UI.openEquipMenu('weapon');
    assert.equal(w.Game.state.view, 'combat');

    w.UI.handleHeaderClick({ stopPropagation() {} });
    assert.equal(w.Game.state.view, 'combat');

    w.UI.togglePlayerList();
    assert.equal(doc.getElementById('player-list-overlay').style.display, 'none');

    w.UI.showManualOverlay();
    assert.equal(doc.getElementById('manual-overlay').style.display, 'none');

    w.UI.showPatchNotes();
    assert.equal(doc.getElementById('patch-notes-overlay').style.display, 'none');

    w.UI.oeffneNavigation();
    assert.equal(doc.getElementById('nav-eingabe').style.display, 'none');

    await w.UI.showHighscoreBoard();
    assert.equal(doc.getElementById('dialog-overlay').classList.contains('hidden'), true);
    assert.equal(w.Game.state.view, 'combat');

    // Side-Dock Sperre
    if (w.DesktopDock) {
      w.DesktopDock.render();
      assert.ok(doc.getElementById('desktop-side-dock').textContent.includes('IM KAMPF GESPERRT'));
      assert.equal(w.DesktopDock.toggleTrack(), false);
      assert.equal(w.DesktopDock.openCharTab('special'), false);
      assert.equal(w.DesktopDock.actItem('stimpack'), false);
      assert.equal(w.Game.state.view, 'combat');
    }

    // Nach Kampfende werden Sperren sauber aufgehoben
    w.Game.state.enemy = null;
    w.Combat.enemy = null;
    w.Game.state.view = 'map';
    w.UI.updateButtonStates();
    assert.equal(w.UI.isCombatActive(), false);
    assert.equal(doc.getElementById('btn-char').disabled, false);
    assert.equal(doc.getElementById('header-char-info').classList.contains('combat-locked'), false);
    assert.equal(switched, false);
  } finally {
    dom.window.close();
  }
});

test('v15.10 Bugfix Taktik-Leiste & Laptop-Lesbarkeit: vollständige Labels, Icons/Zähler & lesbare Styles', () => {
  const { dom, w, doc } = setupCombatDom();
  try {
    w.UI.renderCombat();
    const tacBar = doc.getElementById('vats-tactical-bar');
    assert.ok(tacBar, '#vats-tactical-bar existiert');

    const stimBtn = tacBar.querySelector('[data-tactical-item="stimpack"]');
    const radBtn = tacBar.querySelector('[data-tactical-item="radaway"]');
    assert.ok(stimBtn, 'Stimpak-Button in Taktik-Leiste vorhanden');
    assert.ok(radBtn, 'RadAway-Button in Taktik-Leiste vorhanden');
    assert.equal(stimBtn.querySelector('.vats-tac-label')?.textContent, 'STIMPAK');
    assert.equal(radBtn.querySelector('.vats-tac-label')?.textContent, 'RADAWAY');
    assert.equal(stimBtn.querySelector('.vats-tac-count')?.textContent, '(3)');
    assert.equal(radBtn.querySelector('.vats-tac-count')?.textContent, '(2)');
    assert.ok(stimBtn.querySelector('.vats-tac-icon')?.textContent, 'Stimpak-Icon vorhanden');

    const styleCss = readFileSync(join(ROOT, 'shell/style.css'), 'utf8');
    assert.match(styleCss, /@media\s*\(max-width:\s*639px\)[\s\S]*\.vats-tac-label\s*\{\s*display:\s*none;/, 'Kleine Fenster blenden Label aus (nur Symbol + Zähler)');
    assert.match(styleCss, /@media\s*\(min-width:\s*768px\)\s*and\s*\(min-height:\s*541px\)[\s\S]*\.vats-tac-btn/, 'Desktop/Laptop vergrößert Taktik-Leiste & Lesbarkeit');
    const combatHtml = readFileSync(join(ROOT, 'templates/combat.html'), 'utf8');
    assert.match(combatHtml, /opacity-\[0\.06\]/, 'Scanlines im Kampf-Template gedämpft');
    assert.match(combatHtml, /V\.A\.T\.S\. 3\.0 ACTIVE/, 'V.A.T.S. 3.0 Badge aktiv');
  } finally {
    dom.window.close();
  }
});

test('v15.10 V.A.T.S. 3.0: großes Gegnerbild mit direkt anklickbaren Körperteil-Callouts, Leader-Lines & Ziel-Telemetrie', () => {
  const { dom, w, doc } = setupCombatDom();
  try {
    w.UI.renderCombat();

    const frame = doc.querySelector('.vats-monster-frame');
    assert.ok(frame, '.vats-monster-frame existiert');
    assert.match(frame.className, /md:max-w-\[420px\]/, 'V.A.T.S. 3.0 vergrößert das Gegnerbild deutlich');

    const reticle = doc.getElementById('vats-reticle-overlay');
    assert.ok(reticle, '#vats-reticle-overlay existiert');
    const svg = reticle.querySelector('svg.vats-reticle-svg');
    assert.ok(svg, 'SVG-Führungslinien & Ankerpunkte im Overlay');

    const partCount = w.Combat.bodyParts.length;
    assert.ok(partCount >= 4, 'Raider hat mind. 4 V.A.T.S.-Körperteile');

    // Alle Körperteil-Buttons sitzen direkt im #vats-reticle-overlay auf dem Gegnerbild
    for (let i = 0; i < partCount; i++) {
      const nodeBtn = reticle.querySelector(`#btn-vats-${i}[data-vats-node="${i}"]`);
      assert.ok(nodeBtn, `#btn-vats-${i} ist direkt auf dem Gegner-Overlay positioniert`);
      assert.ok(nodeBtn.classList.contains('vats-node-callout'));
    }

    // Kollisionsfreie Koordinaten innerhalb der sicheren Stage-Grenzen
    const layout = w.UI.resolveVatsNodeLayout(w.Combat.enemy, w.Combat.bodyParts);
    for (const node of layout) {
      assert.ok(node.bx >= 10 && node.bx <= 90, `bx=${node.bx} im sichtbaren Rahmen`);
      assert.ok(node.by >= 10 && node.by <= 90, `by=${node.by} im sichtbaren Rahmen`);
    }

    // Ziel-Telemetrie-Inspektor in #vats-targets-container aktualisiert sich bei Fokuswechsel
    const targetsEl = doc.getElementById('vats-targets-container');
    const inspector = targetsEl.querySelector('[data-vats-inspector="1"]');
    assert.ok(inspector, 'Ziel-Telemetrie-Inspektor existiert');
    w.UI.focusVatsPart(2);
    assert.equal(w.Combat.selectedPart, 2);
    assert.ok(inspector.textContent.includes(w.Combat.bodyParts[2].name), 'Inspektor zeigt Namen von Teil 2');
    assert.match(inspector.textContent, /DMG/, 'Inspektor zeigt Live-Schadensvorschau');
    assert.match(inspector.textContent, /KRIT/, 'Inspektor zeigt Live-Kritchance');

    // Klick auf Körperteil direkt auf dem Gegnerbild greift genau dieses Teil an
    let attackedPart = null;
    w.Combat.playerAttack = (idx) => { attackedPart = idx; };
    const origSetTimeout = w.setTimeout;
    w.setTimeout = (fn) => { fn(); return 0; };
    try {
      reticle.querySelector('#btn-vats-3').click();
    } finally {
      w.setTimeout = origSetTimeout;
    }
    assert.equal(attackedPart, 3, 'Klick auf Körperteil 3 auf dem Gegnerbild greift Teil 3 an');
  } finally {
    dom.window.close();
  }
});
