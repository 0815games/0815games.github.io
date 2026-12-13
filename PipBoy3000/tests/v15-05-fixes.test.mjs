import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
import test from 'node:test';
import {loadBundle} from './helpers/load-bundle.mjs';

const ROOT = join(import.meta.dirname, '..');
const read = (...parts) => readFileSync(join(ROOT, ...parts), 'utf8');

function bootGame() {
  const {window, dom} = loadBundle(join(ROOT, 'app.js'));
  return {
    window,
    dom,
    game: window.Game,
    ui: window.UI,
    close: () => dom.window.close()
  };
}

test('1. Haarklammern (lockpick) stapeln bis 20 statt einzeln', () => {
  const {game, close} = bootGame();
  try {
    assert.equal(game.getStackLimit('lockpick'), 20);
    assert.equal(game.getStackLimit('camp_kit'), 1);

    game.state = {
      inventory: [
        {id: 'lockpick', count: 1},
        {id: 'lockpick', count: 1},
        {id: 'lockpick', count: 1}
      ],
      equip: {},
      stats: {STR: 5},
      perks: {}
    };
    const merged = game.ordneInventarStapel();
    assert.equal(merged, true);
    assert.equal(game.state.inventory.length, 1);
    assert.equal(game.state.inventory[0].count, 3);

    game.addToInventory('lockpick', 22);
    const stacks = game.state.inventory.filter(it => it.id === 'lockpick').map(it => it.count);
    assert.deepEqual(stacks, [20, 5]);
  } finally {
    close();
  }
});

test('2. Ödland-Abzeichen zeigen sichtbare Erklärung, Fortschritt & Guide-Modal', () => {
  const {window, game, ui, close} = bootGame();
  try {
    game.state = {
      lvl: 6, kills: 9, equip: {weapon: {id: 'fists'}, body: {id: 'vault_suit'}},
      stats: {STR: 5, PER: 5, END: 5, INT: 5, AGI: 5, LUC: 5},
      perks: {}, inventory: [], explored: {'4,4': 'x'}, statsLog: {bossesKilled: 1, dungeonsCleared: 1},
      hp: 100, maxHp: 100, view: 'char'
    };

    const badges = window.WastelandChronicle.getBadges(game.state);
    assert.equal(badges.length, 12);
    for (const b of badges) {
      assert.ok(b.progressText && b.progressText.length > 0, `progressText fehlt bei ${b.id}`);
      assert.ok(b.howTo && b.howTo.length > 10, `howTo fehlt bei ${b.id}`);
    }

    window.document.body.innerHTML = '<div id="char-content"></div><div id="ui-dialog-overlay" style="display:none"></div>';
    ui.renderCharacterVisuals(window.document.getElementById('char-content'));
    const milestones = window.document.getElementById('char-milestones');
    assert.ok(milestones);
    assert.ok(window.document.getElementById('btn-badges-guide'), 'Erklär-Button fehlt');
    assert.match(milestones.textContent, /15\+ Gegner besiegt/);
    assert.match(milestones.textContent, /9\/15/);

    ui.showBadgesGuide('slayer');
    const modal = window.document.getElementById('badges-guide-modal');
    assert.ok(modal, 'Abzeichen-Guide-Modal öffnet nicht');
    assert.match(modal.textContent, /Besiege insgesamt 15 Gegner/);
    assert.match(modal.textContent, /RANG-SIEGEL/);
  } finally {
    close();
  }
});

test('3. Ausrüstungs-Loadouts speichern, laden & aktualisieren den Char-Screen korrekt', () => {
  const {window, game, ui, close} = bootGame();
  try {
    const srcViews = read('src', 'ui', 'ui_render_views.js');
    const srcInv = read('src', 'game', 'game_inv_logic.js');
    assert.doesNotMatch(srcViews, /renderCharacterTab/);
    assert.doesNotMatch(srcInv, /renderCharacterTab/);

    window.document.body.innerHTML = '<div id="char-content"></div><div id="char-tab-stats"></div>';
    game.state = {
      lvl: 5, view: 'char', charTab: 'stats',
      stats: {STR: 5, PER: 5, END: 5, INT: 5, AGI: 5, LUC: 5},
      perks: {},
      equip: {
        weapon: {...game.items.pipe_pistol, id: 'pipe_pistol'},
        body: {...game.items.leather_armor, id: 'leather_armor'},
        back: {...game.items.backpack_leather, id: 'backpack_leather'}
      },
      inventory: [
        {id: 'machete', count: 1},
        {id: 'vault_suit', count: 1}
      ],
      hp: 100, maxHp: 100, rads: 0
    };
    let statsRenders = 0;
    ui.renderStats = () => { statsRenders++; };

    assert.equal(window.EquipLoadouts.save(1), true);
    assert.ok(statsRenders >= 1, 'Loadout.save muss UI.renderStats aufrufen');
    assert.match(window.EquipLoadouts.getSummary(1, game.state), /Rohrpistole/);
    assert.match(window.EquipLoadouts.getSummary(1, game.state), /Leder-Rucksack/);

    // Waffe wechseln, dann Loadout 1 laden
    game.useItem(0); // machete ausrüsten
    assert.equal(game.state.equip.weapon.id, 'machete');
    assert.equal(window.EquipLoadouts.apply(1), true);
    assert.equal(game.state.equip.weapon.id, 'pipe_pistol');

    assert.equal(window.EquipLoadouts.clear(1), true);
    assert.equal(window.EquipLoadouts.getSummary(1, game.state), 'Leer');
  } finally {
    close();
  }
});

test('4. Weltkarte ohne Vollbreiten-Header nutzt Eck-HUDs und Zoom/Zentrierung', () => {
  const {window, game, ui, close} = bootGame();
  try {
    const wmHtml = read('templates', 'worldmap.html');
    assert.doesNotMatch(wmHtml, /worldmap-header/);
    assert.match(wmHtml, /id="worldmap-nav-eingabe"/);
    assert.match(wmHtml, /id="worldmap-poi-btn"/);
    assert.match(wmHtml, /id="worldmap-center-btn"/);
    assert.match(wmHtml, /id="worldmap-zoom-in"/);
    assert.match(wmHtml, /id="worldmap-zoom-out"/);

    window.document.body.innerHTML = '<div id="view-container"></div>';
    ui.renderFullscreenWorldMap(window.document.getElementById('view-container'));
    assert.equal(window.document.querySelector('.worldmap-header'), null);
    assert.ok(window.document.getElementById('world-map-canvas'));
    assert.ok(window.document.getElementById('worldmap-center-btn'));

    const cvs = window.document.getElementById('world-map-canvas');
    cvs.getBoundingClientRect = () => ({width: 800, height: 400, left: 0, top: 0});
    game.state = {sector: {x: 4, y: 4}, player: {x: 25, y: 25}};
    ui.mapState.scale = 3;
    ui.zoomWorldMap(1.25);
    assert.equal(ui.mapState.scale, 3.75);
    ui.centerWorldMapOnPlayer();
    assert.equal(ui.mapState.centeredOnce, true);
  } finally {
    close();
  }
});

test('5. PIN-System 2.0 unterstützt Multi-Pin (bis 3), Rotation, HUD-Tracker & DesktopDock', () => {
  const {window, game, ui, close} = bootGame();
  try {
    window.WorldGen.locations.city = {x: 6, y: 2};
    game.state = {
      view: 'quests',
      sector: {x: 4, y: 4},
      player: {x: 25, y: 25},
      inventory: [],
      completedQuests: [],
      activeQuests: [
        {id: 'q_start', progress: 0, max: 1},
        {id: 'q_explore', progress: 1, max: 3},
        {id: 'q_backpack', progress: 0, max: 1},
        {id: 'q_radio_silence', progress: 0, max: 1}
      ]
    };

    // 4 Quests anpinnen -> max. 3 gemerkt
    game.trackQuest('q_start', 'focus');
    game.trackQuest('q_explore', 'focus');
    game.trackQuest('q_backpack', 'focus');
    game.trackQuest('q_radio_silence', 'focus');
    assert.equal(game.state.pinnedQuestIds.length, 3);
    assert.equal(game.state.trackedQuestId, 'q_radio_silence');

    // Cycle rotiert den Fokus-Pin
    game.trackQuest('q_radio_silence', 'cycle');
    assert.notEqual(game.state.trackedQuestId, 'q_radio_silence');

    // Render Quests zeigt #quests-pin-bar & moderne Pin-Buttons
    window.document.body.innerHTML = '<div id="quest-list"></div>';
    ui.renderQuests('quests');
    const pinBar = window.document.getElementById('quests-pin-bar');
    assert.ok(pinBar, '#quests-pin-bar muss gerendert werden');
    assert.match(pinBar.textContent, /ANGEPINNTE MISSIONEN \(3\/3\)/);
    assert.match(window.document.getElementById('quest-list').textContent, /FOKUS-PIN/);

    // HUD Tracker + DesktopDock synchron
    window.document.body.innerHTML = '<div id="hud-mission-tracker" class="hidden"></div><div id="desktop-side-dock"><div id="dock-body"></div></div>';
    game.state.view = 'map';
    game.state.inDialog = false;
    ui.updateQuestTracker();
    const hudEl = window.document.getElementById('hud-mission-tracker');
    assert.equal(hudEl.classList.contains('hidden'), false);
    assert.match(hudEl.textContent, /📌 MISSION:/);
    assert.ok(hudEl.querySelector('[data-pin-cycle]'));
    assert.ok(hudEl.querySelector('[data-pin-unpin]'));

    ui.DesktopDock.isOpen = true;
    ui.DesktopDock.activeTab = 'quests';
    const dockHtml = ui.DesktopDock._renderQuestsHtml();
    assert.match(dockHtml, /AKTIV: <strong[^>]*>4<\/strong>/);
    assert.match(dockHtml, /FOKUS/);
  } finally {
    close();
  }
});

test('6. Rucksack-System evolviert angelegte Rucksäcke direkt in-place mit Upgrade- & Mod-Erhalt', () => {
  const {window, game, ui, close} = bootGame();
  try {
    // Keine veraltete quest-Definition für backpack_frame mehr
    assert.equal(game.items.backpack_frame.type, 'back');

    const bp = {...game.items.backpack_frame, id: 'backpack_frame', count: 1};
    bp.upgradeLevel = 2;
    bp.mods = {utility: 'armor_mod_pockets'};
    window.ArmorMods.recalcProps(bp);
    window.EquipmentUpgrade.syncUpgradeProps(bp);

    game.state = {
      lvl: 5, caps: 500, view: 'inventory',
      stats: {STR: 5, PER: 5, END: 5, INT: 5, AGI: 5, LUC: 5},
      perks: {},
      equip: {back: bp},
      inventory: [
        {id: 'leather', count: 8},
        {id: 'duct_tape', count: 5},
        {id: 'cloth', count: 4}
      ],
      knownRecipes: ['craft_bp_frame', 'craft_bp_leather'],
      activeQuests: [], completedQuests: []
    };

    // Vor Ausbau: 10 + 5 + 2 (frame) + 4 (+2 upgrade) + 4 (pockets mod) = 25 Slots
    const before = window.BackpackSystem.getCapacityBreakdown(game.state);
    assert.equal(before.total, 25);

    // Direkt über Game.craftItem('craft_bp_leather') ausbauen, obwohl backpack_frame angelegt ist!
    Game_craft(game, 'craft_bp_leather');
    const evolved = game.state.equip.back;
    assert.equal(evolved.id, 'backpack_leather');
    assert.equal(evolved.upgradeLevel, 2, 'Upgrade-Stufe +2 muss erhalten bleiben');
    assert.equal(evolved.mods.utility, 'armor_mod_pockets', 'Rüstungs-Mod muss erhalten bleiben');

    // Nach Ausbau: 10 + 5 + 6 (leather) + 4 (+2 upgrade) + 4 (pockets mod) = 29 Slots
    const after = window.BackpackSystem.getCapacityBreakdown(game.state);
    assert.equal(after.total, 29);

    // UI Modal öffnet sauber
    window.document.body.innerHTML = '<div id="ui-dialog-overlay" style="display:none"></div>';
    ui.openBackpackManager();
    const mgr = window.document.getElementById('backpack-manager-modal');
    assert.ok(mgr, 'Backpack-Manager-Modal muss öffnen');
    assert.match(mgr.textContent, /RUCKSACK-SYSTEM/);
    assert.match(mgr.textContent, /29 PLÄTZE/);
    assert.match(mgr.textContent, /Stufe \+2\/5/);
  } finally {
    close();
  }
});

function Game_craft(game, id) {
  game.craftItem(id);
}
