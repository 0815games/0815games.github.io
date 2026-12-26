import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { createTeamWalkRuntime } from '../src/multiplayer/team-walk-runtime.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

function setupGame(overrides = {}) {
  const html = readFileSync(join(root, 'shell/index.html'), 'utf8');
  const dom = new JSDOM(html, {
    runScripts: 'outside-only',
    url: 'https://example.test/PipBoy3000/',
    pretendToBeVisual: true
  });
  const window = dom.window;
  window.console = { log() {}, warn() {}, error() {} };
  window.fetch = () => Promise.resolve({ ok: true, text: async () => '0.0.0', json: async () => ({}) });
  window.eval(readFileSync(join(root, 'app.js'), 'utf8'));
  for (const chunk of ['views_town.js', 'views_combat.js', 'views_social.js', 'wiki.js']) {
    window.eval(readFileSync(join(root, chunk), 'utf8'));
  }
  const { Game, UI, WorldGen } = window;
  WorldGen.setSeed(123456);
  const start = { ...WorldGen.locations.vault };
  Game.worldData = {};
  Game.state = {
    view: 'map',
    zone: 'Ödland',
    inDialog: false,
    isGameOver: false,
    dungeonLevel: 0,
    hp: 100,
    maxHp: 100,
    xp: 25,
    lvl: 1,
    caps: 100,
    rads: 0,
    stats: { STR: 5, PER: 5, END: 5, INT: 5, AGI: 5, LUC: 5 },
    perks: {},
    equip: {
      weapon: { id: 'pipe_pistol', name: 'Rohrpistole', type: 'weapon', baseDmg: 8 },
      body: { id: 'vault_suit', name: 'Vault-Anzug', type: 'body', def: 1 }
    },
    inventory: [{ id: 'ammo', count: 20 }, { id: 'camp_kit', count: 1 }],
    sector: start,
    startSector: start,
    player: { x: 25, y: 25, rot: 0 },
    explored: {},
    visitedSectors: [`${start.x},${start.y}`],
    discoveredPOIs: {},
    notebook: [],
    triggeredEvents: {},
    bestiary: {},
    hiddenItems: {},
    activeQuests: [],
    completedQuests: [],
    knownRecipes: [],
    currentMap: Array.from({ length: 50 }, () => Array(50).fill('.')),
    ...overrides
  };
  if (typeof UI.init === 'function') UI.init();
  UI.captureBugScreenshot = async () => null;
  UI.log = () => {};
  Game.saveGame = () => {};
  Game.renderStaticMap = () => {};
  Game.reveal = () => {};
  return { window, dom, Game, UI, WorldGen };
}

test('81cc/8145: Bug-Report im Koop verändert inDialog nicht und rebindWalker erneuert Sektor-Bindung', async () => {
  const { window, dom, Game, UI } = setupGame();
  window.CoopSession = { getState: () => ({ phase: 'active' }) };
  await UI.openBugModal();
  const overlay = window.document.getElementById('bug-report-overlay');
  assert.ok(overlay, 'Bug-Report-Overlay muss eingehängt sein');
  assert.equal(Game.state.inDialog, false, 'Im Koop darf openBugModal inDialog nicht setzen');
  assert.equal(overlay.dataset.coopBugNoInDialog, '1');
  UI.schliesseBugModal();
  assert.equal(Game.state.inDialog, false);

  // rebindWalker im team-walk-runtime erneuert Sektor-Bindung ohne Restart-Fehler
  let sector = { x: 4, y: 4 };
  let stopped = 0;
  let movedSectors = [];
  const walk = createTeamWalkRuntime({
    runtime: {
      getPhase: () => 'active',
      start: async () => true,
      pulse: async () => true,
      stop: async () => true,
      recover: async () => true
    },
    makeWalker: () => {
      const boundSector = { ...sector };
      return {
        start: () => {},
        stop: () => { stopped++; },
        move: (dx, dy) => {
          movedSectors.push({ sx: boundSector.x, sy: boundSector.y, dx, dy });
          return { moved: true };
        }
      };
    }
  });
  await walk.start();
  walk.move(1, 0);
  sector = { x: 5, y: 4 };
  assert.equal(walk.rebindWalker(), true);
  assert.equal(stopped, 1);
  walk.move(0, 1);
  assert.deepEqual(movedSectors, [
    { sx: 4, sy: 4, dx: 1, dy: 0 },
    { sx: 5, sy: 4, dx: 0, dy: 1 }
  ]);

  // Coop-Session-Quelltext erlaubt Sektorrand-Vorschlag für Host und Gast & Hydratation besuchter Sektoren
  const coopSrc = readFileSync(join(root, 'src/coop/coop_session.js'), 'utf8');
  assert.match(coopSrc, /hydrateVisitedSectorForHost/);
  assert.match(coopSrc, /walkRuntime\.rebindWalker/);
  assert.ok(!/if\s*\(\s*!state\.connected\s*\|\|\s*role\s*!==\s*'host'\s*\)\s*return;\s*\n\s*if\s*\(\s*!isAtSectorBoundary/.test(coopSrc));
  dom.window.close();
});

test('8153: Koop-Kampfansicht zeigt V.A.T.S.-Trefferchance, Schadensvorschau und Zug-Banner', () => {
  const script = readFileSync(join(root, 'src/ui/ui_coop_combat.js'), 'utf8');
  const dom = new JSDOM('<body><main>SPIEL</main></body>', { url: 'https://example.test', runScripts: 'outside-only' });
  const w = dom.window;
  w.UI = {};
  w.CoopWalkActionGuard = { isBlocked: () => true, generation: () => 1 };
  w.Game = { state: { playerName: 'Ada', hp: 25 } };
  w.eval(script);

  w.UI.openCoopCombatView({
    teamId: 'a'.repeat(32),
    uid: 'alice',
    state: {
      id: 'b'.repeat(32),
      teamId: 'a'.repeat(32),
      revision: 0,
      status: 'active',
      turn: 0,
      enemy: { id: 'radRoach', name: 'Rad-Kakerlake', hp: 20, maxHp: 20 },
      players: [
        { uid: 'alice', hp: 25, maxHp: 25, per: 6, str: 5, damage: 10, ranged: true, weaponPerk: 0, ammo: 10, stimpacks: 2 },
        { uid: 'bob', hp: 30, maxHp: 30 }
      ]
    },
    onAction: async () => {},
    onRetry: async () => {},
    isCurrent: () => true,
    canClose: () => false
  });
  const text = w.document.body.textContent;
  assert.match(text, /DEIN ZUG/);
  assert.match(text, /48% · ~20 DMG/); // Kopf: floor((50+30)*0.6)=48%, damage 10*2=20
  assert.match(text, /80% · ~10 DMG/); // Körper: 80%, 10 DMG
  assert.match(text, /95% · ~8 DMG/);  // Beine: min(95, 104)=95%, 8 DMG
  dom.window.close();
});

test('811e: Weltkarte startet nur mit Vault 101, zeigt Sektor-Signal bei Besuch und vollen POI nach Fund + Rusty-Springs-Flow', () => {
  const { Game, UI, WorldGen, dom } = setupGame();
  const city = WorldGen.locations.city;
  const oasis = WorldGen.locations.oasis;

  // Stufe 1: Start -> nur Vault 101 sichtbar
  const startPois = UI.collectWorldPois();
  assert.equal(startPois.filter(p => p.type === 'V').length, 1);
  assert.equal(startPois.some(p => p.type === 'C' || p.type === 'O' || p.type === 'Z' || p.type === 'G'), false);

  // Stufe 2: Sektor betreten -> nur allgemeines Signal ohne Namen/Typ
  Game.state.visitedSectors.push(`${oasis.x},${oasis.y}`);
  const midPois = UI.collectWorldPois();
  const sig = midPois.find(p => p.x === oasis.x && p.y === oasis.y);
  assert.ok(sig && sig.isSectorHint === true && sig.type === 'SIGNAL');

  // Stufe 3: POI gefunden -> exakter Ort
  Game.state.discoveredPOIs[`${city.x},${city.y}`] = ['C'];
  const endPois = UI.collectWorldPois();
  assert.ok(endPois.some(p => p.type === 'C' && p.name === 'Rusty Springs'));

  // Rusty-Springs-Startflow: q_start -> q_explore -> q_backpack + Notizbuch-Eintrag
  const qExplore = Game.questDefs.find(q => q.id === 'q_explore');
  const qBackpack = Game.questDefs.find(q => q.id === 'q_backpack');
  assert.equal(qExplore.preReq, 'q_start');
  assert.equal(qBackpack.preReq, 'q_explore');

  Game.state.activeQuests = [{ id: 'q_start', progress: 3, max: 3, type: 'kill', target: 'radRoach' }];
  Game.completeQuest(0);
  assert.ok(Game.state.notebook.some(n => n.id === 'signal_rusty_springs' && n.sectorX === city.x && n.sectorY === city.y));
  assert.ok(Game.state.activeQuests.some(q => q.id === 'q_explore'));
  dom.window.close();
});

test('81c4: Wanderer-Aktionen sind einmalig/ausgegraut und Notizbuch-Reiter liegt neben Aufgaben', () => {
  const { window, Game, UI, dom } = setupGame();
  const questTpl = readFileSync(join(root, 'templates/quests.html'), 'utf8');
  assert.match(questTpl, /id="quests-tab-btn"/);
  assert.match(questTpl, /id="notebook-tab-btn"/);

  UI.showWandererEncounter(20, 20);
  const rumorBtn = window.document.getElementById('w-btn-rumor');
  const tradeBtn = window.document.getElementById('w-btn-trade');
  assert.equal(rumorBtn.disabled, false);
  assert.equal(tradeBtn.disabled, false);

  rumorBtn.click();
  assert.equal(rumorBtn.disabled, true);
  assert.ok(Game.state.notebook.length >= 1, 'Wanderer-Gerücht im Notizbuch gespeichert');

  tradeBtn.click();
  assert.equal(tradeBtn.disabled, true);
  assert.equal(Game.state.caps, 65);

  window.document.getElementById('view-container').innerHTML = questTpl;
  UI.renderQuests('notebook');
  const listText = window.document.getElementById('quest-list').textContent;
  assert.match(listText, /Gerücht|Zentrum/);
  dom.window.close();
});

test('8109: Ödland-Ereignisse sind sichtbare !-Tiles statt zufälliger Step-Popups', () => {
  const { window, Game, WorldGen, dom } = setupGame();
  let triggered = 0;
  window.WastelandEvents = { triggerRandom: () => { triggered++; } };
  Game.startCombat = () => {};

  // Normales Laufen über '.' löst kein zufälliges Event aus
  for (let i = 0; i < 40; i++) {
    Game.state.player = { x: 10, y: 10 };
    Game.state.currentMap[10][11] = '.';
    Game.move(1, 0);
  }
  assert.equal(triggered, 0, 'Normales Laufen darf kein blindes Event mehr auslösen');

  // Sichtbares '!'-Tile triggert genau 1× beim Betreten und wird zu '.'
  Game.state.player = { x: 10, y: 10 };
  Game.state.currentMap[10][11] = '!';
  Game.move(1, 0);
  assert.equal(triggered, 1);
  assert.equal(Game.state.currentMap[10][11], '.');

  // Prozedurale Sektoren außerhalb der Städte erhalten sichtbare '!'
  let foundEventTile = false;
  for (let sy = 0; sy < 10 && !foundEventTile; sy++) {
    for (let sx = 0; sx < 10 && !foundEventTile; sx++) {
      const m = WorldGen.createSector(50, 50, sx, sy);
      if (m.flat().includes('!')) foundEventTile = true;
    }
  }
  assert.equal(foundEventTile, true);
  dom.window.close();
});

test('8179: Keine Wasserstellen in Stadt-, Vault-, Geisterstadt-, Dungeon- oder Zelt-Sektoren', () => {
  const { Game, WorldGen, dom } = setupGame();
  const locs = WorldGen.locations;
  for (const loc of [locs.vault, locs.city, locs.ghostTown, locs.oasis, locs.citadel]) {
    if (!loc) continue;
    const m = Array.from({ length: 50 }, () => Array(50).fill('.'));
    WorldGen.placeWaterSources(m, loc.x, loc.y);
    assert.equal(m.flat().some(t => t === 'b' || t === 'p'), false);
  }
  // Sektor mit Dungeon-Tile 'S' -> keine Wasserstelle
  const dungeonMap = Array.from({ length: 50 }, () => Array(50).fill('.'));
  dungeonMap[20][20] = 'S';
  WorldGen.placeWaterSources(dungeonMap, 1, 1);
  assert.equal(dungeonMap.flat().some(t => t === 'b' || t === 'p'), false);

  // Sektor mit aufgeschlagenem Zelt -> Wasserstellen werden entfernt & verhindert
  Game.state.sector = { x: 1, y: 2 };
  Game.state.currentMap[15][15] = 'b';
  Game.deployCamp(null, true);
  assert.equal(Game.state.currentMap[15][15], '.');
  const campProbe = Array.from({ length: 50 }, () => Array(50).fill('.'));
  WorldGen.placeWaterSources(campProbe, 1, 2);
  assert.equal(campProbe.flat().some(t => t === 'b' || t === 'p'), false);
  dom.window.close();
});

test('81ff: Kurzes Tippen auf EXP-Leiste zeigt genaue fehlende XP; 1s-Hold öffnet Bug-Report', () => {
  const { window, UI, dom } = setupGame({ xp: 40, lvl: 1 });
  const xpBox = window.document.querySelector('#game-header .hud-xp');
  const xpTxt = window.document.getElementById('val-xp-txt');
  assert.ok(xpBox && xpTxt);

  // Kurzes Tippen (mousedown + sofort mouseup) -> Detailanzeige ohne Bug-Modal
  xpBox.dispatchEvent(new window.MouseEvent('mousedown', { bubbles: true, button: 0 }));
  xpBox.dispatchEvent(new window.MouseEvent('mouseup', { bubbles: true, button: 0 }));
  UI.update();
  assert.match(xpTxt.textContent, /40\/100 XP .*noch 60/);
  assert.equal(window.document.getElementById('bug-report-overlay'), null);

  // Zweites kurzes Tippen schaltet wieder zurück
  xpBox.dispatchEvent(new window.MouseEvent('mousedown', { bubbles: true, button: 0 }));
  xpBox.dispatchEvent(new window.MouseEvent('mouseup', { bubbles: true, button: 0 }));
  UI.update();
  assert.equal(xpTxt.textContent, '40');
  dom.window.close();
});

test('81c6/813d: Karawanen-Modal sperrt Horizontal-Scroll & Artworks nutzen weiche Einblendung ohne Box', () => {
  const css = readFileSync(join(root, 'shell/style.css'), 'utf8');
  assert.match(css, /#dialog-overlay\s*\{[^}]*overflow-x:\s*hidden/s);
  assert.match(css, /#dialog-overlay\s*\{[^}]*touch-action:\s*pan-y/s);
  assert.match(css, /\.pip-modal-box\s*\{[^}]*overflow-x:\s*hidden/s);
  assert.match(css, /\.pip-modal-box\s*\{[^}]*touch-action:\s*pan-y/s);
  assert.match(css, /\.artwork-soft\s*\{[^}]*mix-blend-mode:\s*screen/s);

  const { UI, dom } = setupGame();
  const html = UI.itemSymbol('pipe_pistol', 'weapon', 'gross');
  assert.match(html, /artwork-soft/);
  const viewsSrc = readFileSync(join(root, 'src/ui/ui_render_views.js'), 'utf8');
  assert.ok(!viewsSrc.includes('vats-monster-frame relative mx-auto mb-1.5 w-full max-w-[260px] sm:max-w-[300px] aspect-[16/9] border'));
  dom.window.close();
});
