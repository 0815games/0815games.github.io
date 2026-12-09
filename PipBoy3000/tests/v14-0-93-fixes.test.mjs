import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {loadBundle} from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function bootGame() {
  const {window, dom} = loadBundle(join(ROOT, 'app.js'));
  window.Game.state = {
    inventory: [{id: 'junk_metal', count: 4}, {id: 'ammo_10mm', count: 10}],
    caps: 500,
    equip: {weapon: {id: 'pistol_10mm', name: '10mm Pistole', type: 'weapon', baseDmg: 12}},
    perks: {},
    special: {},
    stats: {STR: 5, PER: 6, END: 5, INT: 5, AGI: 5, LUC: 5},
    playerName: 'Tester',
    lvl: 3,
    xp: 0,
    kills: 0,
    hp: 50,
    maxHp: 50,
    rads: 0,
    saveSlot: 0,
    maxSlots: 50,
    quests: [],
    activeQuests: [],
    completedQuests: [],
    knownRecipes: [],
    explored: {},
    discoveredPOIs: {},
    visitedSectors: [],
    notebook: [],
    sector: {x: 2, y: 3},
    player: {x: 25, y: 25},
    view: 'map',
    worldSeed: 12345,
    worldMinutes: 0,
    seenCaravanIntro: true,
    caravanStock: {},
    _talkedWanderers: {},
  };
  return {window, close: () => dom.window.close()};
}

test('Ticket 1: Quest-Complete-Banner hängt in #main-content statt unter #game-header / TP-Leiste', () => {
  const {window, close} = bootGame();
  try {
    const doc = window.document;
    const gameScreen = doc.createElement('div');
    gameScreen.id = 'game-screen';
    const header = doc.createElement('header');
    header.id = 'game-header';
    header.className = 'z-[4500]';
    const main = doc.createElement('main');
    main.id = 'main-content';
    gameScreen.appendChild(header);
    gameScreen.appendChild(main);
    doc.body.appendChild(gameScreen);

    window.UI.showQuestComplete({id: 'q_test_banner', title: 'TEST MISSION', reward: {xp: 50, caps: 25}});
    const overlay = doc.getElementById('hud-quest-overlay');
    assert.ok(overlay, '#hud-quest-overlay wird erstellt');
    assert.equal(overlay.parentElement?.id, 'main-content', 'Banner hängt im #main-content unterhalb des Headers');
    assert.ok(!overlay.className.includes('z-[100]'), 'Veraltet niedriges z-[100] entfernt');
  } finally {
    close();
  }
});

test('Tickets 2, 3, 4: Karawanen-Modal scrollbar, Späher-Karte auf 2 Orte & 120 KK begrenzt, Schrott-Ankauf mit Vorschau & +40%-Erklärung', () => {
  const {window, close} = bootGame();
  try {
    const doc = window.document;
    const game = window.Game;
    const caravan = window.CaravanTrader;
    const dlg = doc.createElement('div');
    dlg.id = 'dialog-overlay';
    doc.body.appendChild(dlg);

    // Preview & UI-Text mit Schrott im Rucksack
    const preview = caravan.previewJunkSale();
    assert.equal(preview.count, 4);
    assert.ok(preview.caps > 0);
    window.UI.openCaravanTrader(25, 25);

    const scrollBody = doc.getElementById('caravan-scroll-body');
    assert.ok(scrollBody, 'Gemeinsamer scrollbarer Mittelbereich #caravan-scroll-body existiert');
    assert.ok(scrollBody.querySelector('#caravan-offers'), 'Sortiment liegt im großzügig scrollbaren Bereich');

    const junkBtn = doc.getElementById('caravan-btn-junk');
    assert.equal(junkBtn.disabled, false);
    assert.match(junkBtn.textContent, /\+40% Ankaufspreis/);
    assert.match(junkBtn.textContent, new RegExp(`\\+${preview.caps} KK`));

    // Bei 0 Schrott deaktiviert mit klarer Erklärung
    game.state.inventory = [{id: 'ammo_10mm', count: 10}];
    window.UI.openCaravanTrader(25, 25);
    const emptyJunkBtn = doc.getElementById('caravan-btn-junk');
    assert.equal(emptyJunkBtn.disabled, true);
    assert.match(emptyJunkBtn.textContent, /KEIN SCHROTT IM RUCKSACK/);

    // Späher-Karte: 120 KK statt 40 KK, maximal 2 neue Orte aufgedeckt
    const scoutCost = caravan.getScoutIntelCost();
    assert.equal(scoutCost, 120);
    const capsBefore = game.state.caps;
    const scoutRes = caravan.buyScoutIntel();
    assert.ok(Array.isArray(scoutRes) && scoutRes.length >= 1 && scoutRes.length <= 2, `Max. 2 Orte aufgedeckt (erhalten: ${scoutRes?.length})`);
    assert.equal(game.state.caps, capsBefore - scoutCost, 'Genau 120 KK abgezogen');

    const scoutBtn = doc.getElementById('caravan-btn-scout');
    assert.match(scoutBtn.textContent, /120 KK/);
    assert.match(scoutBtn.textContent, /bis zu 2 nahe/i);
  } finally {
    close();
  }
});

test('Ticket 5: Erschöpfte NPCs laufen sichtbar davon, 1 Welt-Karawane reist über Sektoren & Biome unterscheiden sich samt weichem Übergang', () => {
  const {window, close} = bootGame();
  try {
    const doc = window.document;
    const game = window.Game;
    const wg = window.WorldGen;
    wg.setSeed(12345);

    // 1. Eine einzelne aktive Welt-Karawane entlang der Route
    const active0 = wg.getActiveCaravanSector(0);
    const activeLater = wg.getActiveCaravanSector(180);
    assert.ok(active0 && Number.isFinite(active0.x), 'Aktiver Karawanen-Sektor existiert');
    if (wg.getCaravanRoute().length > 1) {
      assert.notDeepEqual(active0, activeLater, 'Die eine Karawane wandert mit der Zeit von Sektor zu Sektor');
    }

    // 2. loadSector setzt currentBiome & behält 'N' nur im aktiven Karawanen-Sektor
    game.worldData = {};
    game.renderStaticMap = () => {};
    game.reveal = () => {};
    game.ensureWalkableSpawn = () => {};
    game.baueRadWolken = () => {};
    game.state.worldMinutes = 0;
    const nonActive = wg.getCaravanRoute().find(s => s.x !== active0.x || s.y !== active0.y) || {x: 0, y: 0};
    game.state.sector = {x: nonActive.x, y: nonActive.y};
    game.loadSector(nonActive.x, nonActive.y);
    assert.equal(game.state.currentBiome, wg.getSectorBiome(nonActive.x, nonActive.y), 'currentBiome wird beim Sektor-Laden gesetzt');
    assert.equal(game.state.currentMap.flat().includes('N'), false, 'Keine Karawane in inaktiven Sektoren');

    game.state.sector = {x: active0.x, y: active0.y};
    game.loadSector(active0.x, active0.y);
    assert.equal(game.state.currentMap.flat().includes('N'), true, 'Die eine aktive Karawane erscheint in ihrem aktuellen Sektor');

    // 3. Erschöpfter Wanderer startet NpcDeparture, wandert Richtung Kartenrand und verschwindet
    const dlg = doc.createElement('div');
    dlg.id = 'dialog-overlay';
    doc.body.appendChild(dlg);
    game.state.currentMap = Array.from({length: 50}, () => Array(50).fill('.'));
    game.state.player = {x: 24, y: 25};
    game.state.currentMap[25][26] = 'W';
    game.state.sector = {x: 3, y: 3};
    game.state.currentBiome = 'desert';

    window.UI.showWandererEncounter(26, 25);
    assert.match(dlg.textContent, /GLÜHENDE SEE|Prospektor|Sammlerin/i, 'Biomspezifischer Wüsten-NPC erscheint in der Wüste');
    doc.getElementById('w-btn-rumor').click();
    doc.getElementById('w-btn-trade').click();
    doc.getElementById('w-btn-gift').click();
    doc.getElementById('w-btn-close').click();

    assert.ok(Array.isArray(game.state._departingNPCs) && game.state._departingNPCs.length === 1, 'Erschöpfter Wanderer startet Abgang');
    assert.ok((game.state._npcRespawnCooldowns?.['wanderer_3_3'] || 0) > game.state.worldMinutes, 'Respawn-Cooldown gesetzt');

    // Timer stoppen und manuell Schritt für Schritt bis zum Verschwinden voranschreiten
    if (window.NpcDeparture._timer) {
      clearInterval(window.NpcDeparture._timer);
      window.NpcDeparture._timer = null;
    }
    for (let i = 0; i < 40 && game.state._departingNPCs.length > 0; i++) {
      window.NpcDeparture.stepAll();
    }
    assert.equal(game.state._departingNPCs.length, 0, 'Wanderer hat Sektor verlassen');
    assert.equal(game.state.currentMap.flat().includes('W'), false, 'Wanderer-Tile von der Karte verschwunden');

    // 4. Biome zeichnen unterschiedliche Bodenfarben (inkl. Übergang)
    const fakeCtxCalls = [];
    const fakeCtx = {
      fillStyle: '',
      strokeStyle: '',
      lineWidth: 1,
      fillRect(x, y, w, h) { fakeCtxCalls.push({fill: this.fillStyle, x, y}); },
      strokeRect() {},
      beginPath() {},
      moveTo() {},
      lineTo() {},
      quadraticCurveTo() {},
      ellipse() {},
      arc() {},
      fill() {},
      stroke() {}
    };
    game.state.dungeonLevel = 0;
    game.drawFloorDetail(fakeCtx, 25, 25, '.', {center: 'desert', west: 'desert', east: 'desert', north: 'desert', south: 'desert'});
    const desertFill = fakeCtxCalls[0].fill;
    fakeCtxCalls.length = 0;
    game.drawFloorDetail(fakeCtx, 25, 25, '.', {center: 'forest', west: 'forest', east: 'forest', north: 'forest', south: 'forest'});
    const forestFill = fakeCtxCalls[0].fill;
    fakeCtxCalls.length = 0;
    game.drawFloorDetail(fakeCtx, 1, 25, '.', {center: 'forest', west: 'desert', east: 'forest', north: 'forest', south: 'forest'});
    const borderFill = fakeCtxCalls[0].fill;
    assert.notEqual(desertFill, forestFill, 'Wüste und Wald haben klar verschiedene Bodenfarben');
    assert.notEqual(borderFill, forestFill, 'Übergangs-Tile am Sektorrand mischt beide Nachbarbiome weich');
    assert.notEqual(borderFill, desertFill, 'Übergangs-Tile liegt farblich zwischen Wald und Wüste');
  } finally {
    close();
  }
});

test('Ticket 6: V.A.T.S.-Desktop-Layout platziert Mod-/Debuff-Leiste in .vats-info-slot und skaliert Skyline sauber', () => {
  const {window, close} = bootGame();
  try {
    const doc = window.document;
    const combatHtml = readFileSync(join(ROOT, 'templates/combat.html'), 'utf8');
    const vc = doc.createElement('div');
    vc.id = 'view-container';
    vc.innerHTML = combatHtml;
    doc.body.appendChild(vc);

    window.Game.state.view = 'combat';
    window.Game.state.enemy = {id: 'raider', name: 'Raider', hp: 40, maxHp: 40, dmg: 5, level: 2};
    window.Combat.enemy = window.Game.state.enemy;
    window.Combat.bodyParts = window.VatsSystem.getBodyParts(window.Combat.enemy);
    window.UI.applyVatsStyle();

    const infoSlot = doc.querySelector('.vats-info-slot');
    const scannerSlot = doc.querySelector('.vats-scanner-slot');
    const modsBar = doc.getElementById('vats-weapon-mods-bar');
    const debuffsBar = doc.getElementById('vats-debuffs-bar');
    const frame = doc.querySelector('.vats-monster-frame');
    const svg = doc.querySelector('.vats-fx-layer svg');

    assert.equal(frame?.parentElement, scannerSlot, 'Monster-Scanner sitzt sauber in der linken Spalte');
    assert.equal(modsBar?.parentElement, infoSlot, 'Waffen-Mods sitzen im breiteren Info-Slot über den Zielen');
    assert.equal(debuffsBar?.parentElement, infoSlot, 'Debuffs sitzen im Info-Slot über den Zielen');
    assert.equal(svg?.getAttribute('preserveAspectRatio'), 'xMidYMax slice', 'Skyline-SVG wird nicht verzerrt');
  } finally {
    close();
  }
});
