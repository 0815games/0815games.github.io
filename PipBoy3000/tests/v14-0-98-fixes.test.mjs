import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {JSDOM} from 'jsdom';

const ROOT = path.resolve(import.meta.dirname, '..');

function loadScript(win, relPath) {
  const abs = path.join(ROOT, relPath);
  const code = fs.readFileSync(abs, 'utf8');
  vm.runInContext(code, win.getInternalVMContext ? win.getInternalVMContext() : vm.createContext(win), {
    filename: relPath,
  });
}

function makeBootWindow(html) {
  const dom = new JSDOM(html, {
    url: 'https://0815games.github.io/PipBoy3000/',
    runScripts: 'outside-only',
  });
  const w = dom.window;
  w.requestAnimationFrame = (fn) => setTimeout(fn, 0);
  w.cancelAnimationFrame = (id) => clearTimeout(id);
  w.PipDialog = {
    info: async () => true,
    confirm: async () => true,
    alert: async () => true,
  };
  w.Network = {active: false, otherPlayers: {}, myDisplayName: 'HUGO'};
  w.GameData = w.GameData || {};
  return {dom, w};
}

test('v14.0.98 CSS: Desktop-Breitbild, Rechts-Dock und sichtbarer .key-focus sind definiert', () => {
  const css = fs.readFileSync(path.join(ROOT, 'shell/style.css'), 'utf8');
  assert.match(css, /max-width:\s*min\(98vw,\s*1920px\)/, '#pipboy-case nutzt Desktop-Breite bis 1920px');
  assert.match(css, /#desktop-side-dock\s*\{/, 'Desktop-Rechts-Dock definiert');
  assert.match(css, /#desktop-side-dock\.dock-collapsed/, 'Dock-Einklapp-Zustand definiert');
  assert.match(css, /\.key-focus\s*\{[^}]*outline:\s*2px solid #facc15/, '.key-focus hat sichtbaren Fokus-Rahmen');
});

test('v14.0.98 Quests-Menü: keine doppelte Überschrift, aktive Tabs in Pip-Boy-Grün mit role=tab', () => {
  const questsTpl = fs.readFileSync(path.join(ROOT, 'templates/quests.html'), 'utf8');
  assert.match(questsTpl, /id="quests-view-title"[^>]*class="[^"]*sr-only/, 'Doppelte Überschrift ist per sr-only ausgeblendet');
  assert.match(questsTpl, /role="tablist"/, 'Tab-Leiste hat role=tablist');
  assert.match(questsTpl, /id="quests-tab-btn"[^>]*role="tab"/, 'Quests-Button hat role=tab');
  assert.match(questsTpl, /id="notebook-tab-btn"[^>]*role="tab"/, 'Notizbuch-Button hat role=tab');

  const html = `<!doctype html><html><body>
    <div id="pipboy-case"><div id="game-screen"><div id="main-content"><div id="main-panel"><div id="view-container"></div></div></div></div></div>
  </body></html>`;
  const {w} = makeBootWindow(html);
  w.Game = {
    state: {
      view: 'quests',
      quests: [{id: 'q1', title: 'Test-Auftrag', desc: 'Finde Wasser', progress: 0, reqCount: 1, rewardCaps: 20, rewardXp: 30, completed: false}],
      notebook: [],
    },
    saveGame: () => {},
  };
  w.UI = {
    els: {view: w.document.getElementById('view-container')},
    updateQuestTracker: () => {},
  };
  w.document.getElementById('view-container').innerHTML = questsTpl;
  w.eval(fs.readFileSync(path.join(ROOT, 'src/ui/ui_view_journal.js'), 'utf8'));
  w.UI.renderQuests();

  const qBtn = w.document.getElementById('quests-tab-btn');
  const nBtn = w.document.getElementById('notebook-tab-btn');
  assert.equal(qBtn.getAttribute('aria-selected'), 'true');
  assert.equal(nBtn.getAttribute('aria-selected'), 'false');
  assert.match(qBtn.className, /bg-\[#39ff14\]/, 'Aktiver Tab leuchtet Pip-Boy-Grün');
  assert.doesNotMatch(qBtn.className, /bg-yellow-950|text-yellow-300/, 'Keine gelbe Doppelbeschriftung mehr');

  w.UI.renderQuests('notebook');
  assert.equal(nBtn.getAttribute('aria-selected'), 'true');
  assert.equal(qBtn.getAttribute('aria-selected'), 'false');
  assert.match(nBtn.className, /bg-\[#39ff14\]/);
});

test('v14.0.98 Desktop-Dock: Umschalten, Tab-Wechsel, Item-Aktion und Karten-Resize funktionieren ohne ID-Kollision', async () => {
  const shellHtml = fs.readFileSync(path.join(ROOT, 'shell/index.html'), 'utf8');
  assert.match(shellHtml, /id="desktop-side-dock"/, 'shell/index.html enthält #desktop-side-dock');
  assert.match(shellHtml, /id="btn-dock-toggle"/, 'shell/index.html enthält #btn-dock-toggle');

  const html = `<!doctype html><html><body>
    <div id="pipboy-case"><div id="game-screen"><header id="game-header"></header>
      <div id="main-content">
        <div id="main-panel"><div id="view-container"></div></div>
        <aside id="desktop-side-dock" aria-expanded="true">
          <div class="dock-header">
            <div class="dock-tabs">
              <button type="button" class="dock-tab dock-tab-active" data-dock-tab="quests">MISSIONEN</button>
              <button type="button" class="dock-tab" data-dock-tab="char">CHAR</button>
              <button type="button" class="dock-tab" data-dock-tab="inv">INVENTAR</button>
            </div>
            <button type="button" id="btn-dock-toggle">»</button>
          </div>
          <div id="dock-body"></div>
        </aside>
      </div>
    </div>
  </body></html>`;

  const {w} = makeBootWindow(html);
  Object.defineProperty(w, 'innerWidth', {value: 1440, configurable: true});

  let usedIdx = -1;
  let canvasInits = 0;
  let switchedTo = null;
  let renderedCharTab = null;
  w.Game = {
    state: {
      view: 'map',
      playerName: 'HUGO',
      lvl: 4,
      hp: 85,
      maxHp: 100,
      rads: 10,
      caps: 250,
      xp: 40,
      critChance: 9,
      statPoints: 2,
      perkPoints: 1,
      inventory: [{id: 'stimpack', uid: 'stim-1', name: 'Stimpack', type: 'consumable', count: 2}],
      equip: {weapon: {id: 'pistol_10mm', name: '10mm Pistole'}},
      quests: [{id: 'q-dock', title: 'Signal prüfen', desc: 'Finde Sektor 2,3', progress: 1, reqCount: 2, rewardCaps: 50, rewardXp: 40, completed: false}],
    },
    items: {stimpack: {name: 'Stimpack', type: 'consumable'}, pistol_10mm: {name: '10mm Pistole', type: 'weapon', baseDmg: 18}},
    getStat: (k) => (k === 'DEF' ? 12 : 5),
    getUsedSlots: () => 1,
    getMaxSlots: () => 25,
    useItem: (idx) => { usedIdx = idx; },
    saveGame: () => {},
    initCanvas: () => { canvasInits += 1; },
    draw: () => {},
  };
  w.Combat = {
    getWeaponStats: () => ({dmg: 18, ammoType: 'ammo_10mm', ammoCost: 1}),
  };
  w.UI = {
    update: () => {},
    updateQuestTracker: () => {},
    switchView: (v) => { switchedTo = v; return Promise.resolve(); },
    renderStats: (tab) => { renderedCharTab = tab; },
    openEquipMenu: () => {},
  };
  w.eval(fs.readFileSync(path.join(ROOT, 'src/ui/ui_desktop_dock.js'), 'utf8'));

  w.UI.DesktopDock.init();
  const body = w.document.getElementById('dock-body');
  assert.match(body.innerHTML, /Signal prüfen/, 'Missionen-Tab rendert aktive Quest');

  w.UI.DesktopDock.setTab('char');
  assert.match(body.innerHTML, /10mm Pistole/, 'Char-Tab zeigt ausgerüstete Waffe');
  assert.match(body.innerHTML, />18</, 'Char-Tab zeigt echten Waffenschaden');
  assert.match(body.innerHTML, />12</, 'Char-Tab zeigt echten DEF-Wert');
  assert.match(body.innerHTML, />9%</, 'Char-Tab zeigt echte Krit-Chance');
  assert.doesNotMatch(body.innerHTML, /showSpecialAllocOverlay|showPerkAllocOverlay/, 'Dock nutzt keine fehlenden Overlay-Handler');

  await w.UI.DesktopDock.openCharTab('special');
  assert.equal(switchedTo, 'char', 'openCharTab wechselt auf Char-Ansicht');
  assert.equal(renderedCharTab, 'special', 'openCharTab öffnet gewünschten S.P.E.C.I.A.L.-Tab');

  w.UI.DesktopDock.setTab('inv');
  assert.match(body.innerHTML, /Stimpack/, 'Inventar-Tab zeigt Stimpack');
  assert.match(body.innerHTML, /PLÄTZE:.*1.*\/25/, 'Inventar-Tab zeigt echte Slot-Kapazität');
  assert.equal(w.document.querySelectorAll('#inv-list').length, 0, 'Dock nutzt keine kollidierenden View-IDs');

  w.UI.DesktopDock.actItem('stim-1');
  assert.equal(usedIdx, 0, 'Dock-Aktion ruft Game.useItem für gewähltes Item auf');

  w.UI.DesktopDock.toggle();
  const dock = w.document.getElementById('desktop-side-dock');
  assert.ok(dock.classList.contains('dock-collapsed'), 'Dock klappt auf Klick ein');
  await new Promise(r => setTimeout(r, 100));
  assert.ok(canvasInits >= 1, 'Karten-Canvas wird beim Ein-/Ausklappen neu bemessen');
});

test('v14.0.98 Tastatursteuerung: Pfeiltasten + Leertaste bedienen Menüs und V.A.T.S.', () => {
  const html = `<!doctype html><html><body>
    <div id="pipboy-case"><div id="game-screen"><div id="main-content">
      <div id="main-nav" class="hidden">
        <div id="menu-main">
          <button id="btn-inv">INVENTAR</button>
          <button id="btn-menu-system">SYSTEM ›</button>
        </div>
        <div id="menu-system" hidden>
          <button id="btn-menu-back">‹ ZURÜCK</button>
          <button id="btn-settings">EINSTELLUNGEN</button>
        </div>
      </div>
      <div id="main-panel"><div id="view-container">
        <button id="camp-btn-1" type="button">RAST</button>
        <button id="camp-btn-2" type="button">WERKBANK</button>
      </div></div>
    </div></div></div>
  </body></html>`;

  const {w} = makeBootWindow(html);
  let clicked = [];
  w.document.getElementById('camp-btn-1').addEventListener('click', () => clicked.push('camp-1'));
  w.document.getElementById('camp-btn-2').addEventListener('click', () => clicked.push('camp-2'));

  let attacked = 0;
  let fled = 0;
  w.Game = {
    state: {view: 'camp', inDialog: false, isGameOver: false},
    move: () => {},
  };
  w.Combat = {
    bodyParts: [{key: 'head'}, {key: 'torso'}, {key: 'legs'}],
    selectedPart: 1,
    turn: 'player',
    ended: false,
    moveSelection(dir) {
      this.selectedPart = (this.selectedPart + dir + 3) % 3;
    },
    selectPart(i) { this.selectedPart = i; },
    confirmSelection() { attacked += 1; },
    flee() { fled += 1; },
  };
  w.UI = {
    els: {
      view: w.document.getElementById('view-container'),
      navMenu: w.document.getElementById('main-nav'),
    },
    focusableEls: [],
    focusIndex: -1,
    inputMethod: 'key',
    touchState: {active: false, timer: null, moveDir: {x: 0, y: 0}},
    stopJoystick: () => {},
    switchView: () => {},
    istBlockierendesOverlayOffen: () => false,
    menueSeite: (showSys) => {
      w.document.getElementById('menu-main').hidden = showSys;
      w.document.getElementById('menu-system').hidden = !showSys;
    },
  };
  w.eval(fs.readFileSync(path.join(ROOT, 'src/ui/ui_input.js'), 'utf8'));

  // 1. Camp-Menü: Pfeil runter + Leertaste
  w.UI.refreshFocusables();
  w.UI.handleKeyDown({key: 'ArrowDown', preventDefault() {}});
  w.UI.handleKeyDown({key: ' ', preventDefault() {}});
  assert.deepEqual(clicked, ['camp-2'], 'Pfeiltaste + Leertaste wählt und aktiviert zweiten Menü-Button');
  assert.ok(w.document.getElementById('camp-btn-2').classList.contains('key-focus'), '.key-focus markiert aktives Menüelement');

  // 2. V.A.T.S.: Pfeil links/rechts + Leertaste + Escape
  w.Game.state.view = 'combat';
  w.document.getElementById('view-container').innerHTML = `
    <div id="vats-targets-container">
      <button id="btn-vats-0" type="button">KOPF</button>
      <button id="btn-vats-1" type="button">TORSO</button>
      <button id="btn-vats-2" type="button">BEINE</button>
    </div>
    <button id="btn-combat-flee" type="button">FLUCHT</button>
  `;
  w.document.getElementById('btn-combat-flee').addEventListener('click', () => { fled += 1; });

  w.UI.handleKeyDown({key: 'ArrowLeft', preventDefault() {}});
  assert.equal(w.Combat.selectedPart, 0, 'ArrowLeft wechselt V.A.T.S.-Ziel auf Kopf');
  w.UI.handleKeyDown({key: ' ', preventDefault() {}});
  assert.equal(attacked, 1, 'Leertaste greift gewähltes V.A.T.S.-Ziel an');
  w.UI.handleKeyDown({key: 'Escape', preventDefault() {}});
  assert.equal(fled, 1, 'Escape löst Flucht im V.A.T.S.-Kampf aus');
});

test('v14.0.98 Bug-Report & Charakter-Grafik: Timeout >= 2000ms, Scene-Canvas und freies Hologramm', () => {
  const bugCode = fs.readFileSync(path.join(ROOT, 'src/ui/ui_bug_report.js'), 'utf8');
  assert.match(bugCode, /setTimeout\(\(\)\s*=>\s*finish\(null\),\s*2000\)/, 'rasterizeForeignObject nutzt mindestens 2000 ms Timeout');
  assert.match(bugCode, /char-silhouette-canvas/, 'char-silhouette-canvas wird als Szenen-Canvas unter UI-Layer komponiert');
  assert.match(bugCode, /collectVisibleImages/, 'Sichtbare DOM-Bilder werden für Safari/WebKit eingesammelt');

  const viewsCode = fs.readFileSync(path.join(ROOT, 'src/ui/ui_render_views.js'), 'utf8');
  assert.match(viewsCode, /BIOMETRIE/, 'Charakter-Ansicht zeigt eigene Biometrie-Hologramm-Bühne');
  assert.match(viewsCode, /data-equip-slot="\$\{slotName\}"/, 'Ausrüstungsslots sind als fokussierbare Buttons gerendert');
});
