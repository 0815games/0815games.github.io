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
    inventory: [{id: 'ammo_10mm', count: 10}],
    caps: 100,
    equip: {weapon: {id: 'pistol_10mm', name: '10mm Pistole', type: 'weapon', baseDmg: 12}},
    perks: {},
    special: {},
    stats: {STR: 5, PER: 6, END: 5, INT: 5, AGI: 5, LUC: 5},
    statPoints: 0,
    perkPoints: 0,
    playerName: 'Tester',
    lvl: 1,
    xp: 0,
    kills: 0,
    hp: 50,
    maxHp: 100,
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
    sector: {x: 8, y: 3},
    player: {x: 25, y: 25},
    view: 'map',
    worldSeed: 12345,
  };
  return {window, close: () => dom.window.close()};
}

test('Ticket 1: V.A.T.S. Combat-Log ist standardmäßig ausgeblendet, per Toggle optional einblendbar und verdrängt Zielbuttons nicht', () => {
  const {window, close} = bootGame();
  try {
    const doc = window.document;
    const vc = doc.createElement('div');
    vc.id = 'view-container';
    vc.innerHTML = readFileSync(join(ROOT, 'templates/combat.html'), 'utf8');
    doc.body.appendChild(vc);

    assert.equal(window.PipSettings.get('combatLog'), false, 'combatLog ist standardmäßig aus');

    window.Game.state.view = 'combat';
    window.Game.state.enemy = {id: 'raider', name: 'Raider', hp: 40, maxHp: 40, dmg: 5, level: 2};
    window.Combat.enemy = window.Game.state.enemy;
    window.Combat.bodyParts = window.VatsSystem.getBodyParts(window.Combat.enemy);
    window.UI._combatLogOpen = false;
    window.UI.applyVatsStyle();

    const logEl = doc.getElementById('combat-log');
    const toggleBtn = doc.getElementById('btn-combat-log-toggle');
    const targetsEl = doc.getElementById('vats-targets-container');

    assert.ok(logEl.classList.contains('hidden'), '#combat-log ist standardmäßig ausgeblendet');
    assert.equal(toggleBtn.getAttribute('aria-expanded'), 'false');
    assert.match(targetsEl.className, /\bshrink-0\b/, 'Mobile Ziel-Liste darf durch Log/Header nicht auf 0 geschrumpft werden');
    assert.ok(doc.getElementById('btn-vats-0'), 'V.A.T.S.-Zielbuttons sind sichtbar im DOM');

    // Optional einblenden & wieder ausblenden
    window.UI.toggleCombatLog();
    assert.equal(logEl.classList.contains('hidden'), false, '#combat-log lässt sich optional einblenden');
    assert.equal(toggleBtn.getAttribute('aria-expanded'), 'true');
    assert.match(toggleBtn.textContent, /EIN/);

    window.UI.toggleCombatLog();
    assert.equal(logEl.classList.contains('hidden'), true, '#combat-log lässt sich wieder ausblenden');
    assert.equal(toggleBtn.getAttribute('aria-expanded'), 'false');
  } finally {
    close();
  }
});

test('Ticket 2: Level Up erscheint prunkvoll und mittig über der Karte – und wird nach Kampfende auf der Karte nachgeholt', async () => {
  const {window, close} = bootGame();
  try {
    const doc = window.document;
    const gameScreen = doc.createElement('div');
    gameScreen.id = 'game-screen';
    const main = doc.createElement('main');
    main.id = 'main-content';
    const vc = doc.createElement('div');
    vc.id = 'view-container';
    main.appendChild(vc);
    gameScreen.appendChild(main);
    doc.body.appendChild(gameScreen);

    window.UI.els.view = vc;
    window.Game.initCanvas = () => {};
    window.Game.saveGame = () => {};
    window.UI.update = () => {};
    window.UI.toggleControls = () => {};
    window.UI.updateButtonStates = () => {};
    window.UI.stopJoystick = () => {};

    // 1. Direkter Level-Up auf der Map (inkl. Mehrfachaufstieg bis Level 3 -> Perk-Punkt!)
    window.Game.state.view = 'map';
    window.Game.gainExp(400); // Level 1 -> 2 (100 XP) -> 3 (282 XP)

    assert.equal(window.Game.state.lvl, 3, 'Mehrfach-Stufenaufstieg bei hoher XP');
    assert.equal(window.Game.state.statPoints, 2);
    assert.equal(window.Game.state.perkPoints, 1);

    const overlay = doc.getElementById('hud-levelup-overlay');
    assert.ok(overlay, '#hud-levelup-overlay wird erstellt');
    assert.equal(overlay.parentElement?.id, 'main-content', 'Banner hängt im #main-content');
    assert.match(overlay.className, /items-center/, 'Banner ist vertikal zentriert');
    assert.match(overlay.className, /justify-center/, 'Banner ist horizontal zentriert');

    const card = overlay.querySelector('[data-levelup-banner="3"]');
    assert.ok(card, 'Level-Up-Karte für Stufe 3 gerendert');
    assert.match(card.textContent, /LEVEL UP!/);
    assert.match(card.textContent, /STUFE 3 ERREICHT/);
    assert.match(card.textContent, /\+2 S\.P\.E\.C\.I\.A\.L\./);
    assert.match(card.textContent, /\+1 PERK-PUNKT/);

    // 2. Level-Up während eines Kampfes wird vorgemerkt und nach Rückkehr zur Map mittig angezeigt
    overlay.remove();
    window.Game.state.view = 'combat';
    window.Game.state.xp = window.Game.expToNextLevel(3) - 5;
    window.Game.gainExp(20);
    assert.equal(window.Game.state.lvl, 4);
    assert.equal(doc.getElementById('hud-levelup-overlay'), null, 'Während view === combat wird das Banner für die Map vorgemerkt');

    await window.UI.switchView('map');
    const postCombatOverlay = doc.getElementById('hud-levelup-overlay');
    assert.ok(postCombatOverlay, 'Nach Rückkehr auf die Karte erscheint das vorgemerkte Level-Up-Banner');
    assert.match(postCombatOverlay.textContent, /STUFE 4 ERREICHT/);

    // Timer aufräumen, damit jsdom sauber schließen kann
    if (window.UI._levelUpDismissTimer) clearTimeout(window.UI._levelUpDismissTimer);
    if (window.UI._pendingLevelUpFallback) clearTimeout(window.UI._pendingLevelUpFallback);
  } finally {
    close();
  }
});
