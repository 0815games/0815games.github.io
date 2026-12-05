import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {loadBundle} from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function bootGame() {
  const {window, dom} = loadBundle(join(ROOT, 'app.js'));
  window.Game.state = {
    inventory: [{id: 'camp_kit', count: 1}],
    caps: 100,
    equip: {weapon: {id: 'knife'}},
    perks: {},
    special: {},
    stats: {STR: 5, PER: 5, END: 5, INT: 5, AGI: 5, LUC: 5},
    playerName: 'Tester',
    lvl: 1,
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
    sector: {x: 1, y: 1},
    player: {x: 10, y: 10, rot: 0},
    currentMap: Array.from({length: 50}, () => Array(50).fill('.')),
    view: 'map',
    inDialog: false
  };
  window.Game.saveGame = () => {};
  return {window, dom, game: window.Game, combat: window.Combat, ui: window.UI, close: () => dom.window.close()};
}

test('Einstellungen sind im SYSTEM-Menü vorhanden und schalten Benachrichtigungen, Partikel, CRT & Animationen', () => {
  const {window, ui, game, close} = bootGame();
  try {
    const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
    assert.match(html, /id="btn-settings"[^>]*>EINSTELLUNGEN</);

    window.document.body.innerHTML = '<div id="game-screen"><div id="main-content"><div id="view-container"></div></div></div><div id="game-toast-container"></div>';
    ui.els = {
      view: window.document.getElementById('view-container'),
      toastContainer: window.document.getElementById('game-toast-container')
    };

    // Benachrichtigungen ein/aus
    window.PipSettings.set('notifications', false);
    ui.log('Unterdrückte Nachricht', 'text-green-500');
    assert.equal(ui.toastQueue.length, 0);

    window.PipSettings.set('notifications', true);
    ui.log('Sichtbare Nachricht', 'text-green-500');
    assert.ok(ui.toastQueue.length > 0 || ui.isToastShowing);

    // Partikel ein/aus
    window.PipSettings.set('particles', false);
    game.particles = [];
    game.spawnParticle(5, 5, 'blood', 6);
    assert.equal(game.particles.length, 0);

    window.PipSettings.set('particles', true);
    game.spawnParticle(5, 5, 'blood', 6);
    assert.equal(game.particles.length, 6);

    // CRT und Animationen setzen Body-Klassen
    window.PipSettings.set('crtEffects', false);
    window.PipSettings.set('animations', false);
    assert.ok(window.document.body.classList.contains('no-crt'));
    assert.ok(window.document.body.classList.contains('reduced-fx'));

    // Einstellungs-Modal öffnet sich im #main-content unterhalb des Headers
    ui.showSettings();
    const modal = window.document.getElementById('ui-dialog-overlay');
    assert.ok(modal);
    assert.equal(modal.style.display, 'flex');
    assert.match(modal.textContent, /SYSTEM-EINSTELLUNGEN/);
    assert.match(modal.textContent, /LAUTSTÄRKE/);
    assert.match(modal.textContent, /PARTIKEL/);
  } finally {
    close();
  }
});

test('Aufgebautes Zelt wird auf der Minimap (Weltkarte) und im Standorttext angezeigt', () => {
  const {window, game, ui, close} = bootGame();
  try {
    const drawCalls = [];
    window.document.body.innerHTML = `
      <div style="width:400px;height:400px">
        <canvas id="world-map-canvas"></canvas>
        <div id="world-location-text"></div>
      </div>`;
    const cvs = window.document.getElementById('world-map-canvas');
    cvs.parentElement.getBoundingClientRect = () => ({width: 400, height: 400, left: 0, top: 0});
    cvs.getContext = () => ({
      scale() {}, fillRect() {}, beginPath() {}, arc() {}, fill() {}, stroke() {},
      moveTo() {}, lineTo() {}, closePath() {}, save() {}, restore() {}, translate() {},
      rotate() {}, drawImage() {},
      fillText(text) { drawCalls.push(String(text)); }
    });

    game.state.view = 'worldmap';
    game.state.camp = {sector: {x: 1, y: 1}, x: 18, y: 22, level: 1, storage: []};
    ui.mapState.worldBuffer = {width: 500, height: 500, getContext: () => ({fillRect() {}})};
    ui.mapState.lastExploredCount = 0;
    ui._lastLocUpdate = 0;
    cvs.dataset.init = 'true';

    ui.renderWorldMap();

    assert.ok(drawCalls.includes('⛺'), 'Zelt-Symbol ⛺ muss auf der Weltkarte gezeichnet werden');
    assert.ok(drawCalls.includes('LAGER'), 'LAGER-Label muss auf der Weltkarte gezeichnet werden');
    const locEl = window.document.getElementById('world-location-text');
    assert.match(locEl.innerText || locEl.textContent, /⛺ LAGER \[1, 1\]/);
  } finally {
    close();
  }
});

test('Zelt-Button und fixierte Mission sind im HUD getrennt und überlappen nicht', async () => {
  const {window, game, ui, close} = bootGame();
  try {
    window.document.body.innerHTML = '<div id="main-panel"><div id="view-container"></div></div>';
    ui.els = {view: window.document.getElementById('view-container')};
    game.initCanvas = () => {};
    game.questDefs = [{id: 'q_test', title: 'Rucksack bauen', type: 'collect', amount: 1}];
    game.state.activeQuests = [{id: 'q_test', progress: 0, max: 1, type: 'collect'}];
    game.state.trackedQuestId = 'q_test';

    await ui.switchView('map');
    const campBtn = window.document.getElementById('btn-camp-overlay');
    const missionEl = window.document.getElementById('hud-mission-tracker');

    assert.ok(campBtn && missionEl);
    assert.equal(campBtn.parentElement, missionEl.parentElement, 'Beide HUD-Elemente müssen im selben Flex-Stack liegen');
    assert.ok(campBtn.parentElement.className.includes('flex-col'), 'Stack muss vertikal anordnen statt zu überlappen');
    assert.equal(campBtn.classList.contains('hidden'), false);
    assert.equal(missionEl.classList.contains('hidden'), false);
    assert.match(missionEl.textContent, /📌 MISSION: RUCKSACK BAUEN \[0\/1\]/);
  } finally {
    close();
  }
});

test('Missionen in einer Stadt (z.B. Werkbank) setzen automatisch Stadt-Zielsetzung', () => {
  const {window, game, close} = bootGame();
  try {
    window.WorldGen.locations.city = {x: 6, y: 2};
    game.state.activeQuests = [{id: 'q_backpack', progress: 0, max: 1, type: 'collect', target: 'backpack_frame'}];

    const zielBackpack = window.Navigation.zielAusQuest('q_backpack');
    assert.deepEqual({...zielBackpack}, {x: 6, y: 2});

    const zielFunk = window.Navigation.zielAusQuest('q_radio_silence');
    assert.deepEqual({...zielFunk}, {x: 6, y: 2});

    game.trackQuest('q_backpack');
    assert.deepEqual({x: game.state.nav.x, y: game.state.nav.y}, {x: 6, y: 2});
  } finally {
    close();
  }
});

test('Rusty-Springs-Einzugsanimation hat eigenes Artwork und respektiert Skip/Animations-Einstellung', () => {
  const {window, ui, close} = bootGame();
  try {
    assert.ok(existsSync(join(ROOT, 'assets', 'rusty-springs-eingang.jpg')), 'Stadt-Eingangsartwork fehlt');
    assert.ok(existsSync(join(ROOT, 'assets', 'rusty-springs-tor.jpg')), 'Stadt-Torartwork fehlt');
    assert.ok(existsSync(join(ROOT, 'assets', 'rusty-springs-eingang-portrait.jpg')), 'Stadt-Eingangsartwork (Portrait) fehlt');
    assert.ok(existsSync(join(ROOT, 'assets', 'rusty-springs-tor-portrait.jpg')), 'Stadt-Torartwork (Portrait) fehlt');

    const css = readFileSync(join(ROOT, 'shell', 'style.css'), 'utf8');
    assert.doesNotMatch(css, /background-size:\s*200%\s+100%/, 'Torflügel dürfen nicht mit 200% 100% verzerrt werden');
    assert.match(css, /rusty-springs-tor-portrait\.jpg/, 'Portrait-Torartwork muss per Media Query eingebunden sein');
    assert.match(css, /rusty-springs-eingang-portrait\.jpg/, 'Portrait-Straßenartwork muss per Media Query eingebunden sein');

    let entered = false;
    window.PipSettings.set('animations', true);
    ui.enterCityCinematic(() => { entered = true; });

    const layer = window.document.getElementById('city-anim-layer');
    assert.ok(layer && layer.classList.contains('city-cinematic'));
    assert.ok(layer.querySelector('.city-cinematic-street'));
    assert.ok(layer.querySelector('.city-cinematic-door-left'));
    assert.ok(layer.querySelector('.city-cinematic-door-right'));

    layer.querySelector('.city-cinematic-skip').click();
    assert.equal(entered, true);
    assert.equal(window.document.getElementById('city-anim-layer'), null);

    // Bei abgeschalteten Animationen direkt betreten
    let enteredDirect = false;
    window.PipSettings.set('animations', false);
    ui.enterCityCinematic(() => { enteredDirect = true; });
    assert.equal(enteredDirect, true);
    assert.equal(window.document.getElementById('city-anim-layer'), null);
  } finally {
    close();
  }
});

test('Abschluss einer Mission löst die Abschluss-Benachrichtigung nur genau einmal aus', () => {
  const {window, game, ui, close} = bootGame();
  try {
    let bannerCalls = 0;
    const origShow = ui.showQuestComplete;
    ui.showQuestComplete = function(def) {
      bannerCalls++;
      return origShow.call(this, def);
    };

    window.document.body.innerHTML = '<div id="game-screen"></div>';
    game.questDefs = [
      {
        id: 'q_double_test',
        title: 'Test-Bau',
        type: 'collect',
        target: 'screws',
        amount: 1,
        minLvl: 1,
        reward: {xp: 10, caps: 10, items: [{id: 'screws', c: 1}]}
      }
    ];
    game.state.activeQuests = [{id: 'q_double_test', progress: 0, max: 1, type: 'collect', target: 'screws'}];
    game.state.completedQuests = [];

    // Reward gibt selbst 'screws' per addItem -> löste früher rekursiv erneut completeQuest aus!
    game.updateQuestProgress('collect', 'screws', 1);

    assert.equal(bannerCalls, 1, `Erwartet 1 Quest-Benachrichtigung, erhalten ${bannerCalls}`);
    assert.deepEqual(Array.from(game.state.completedQuests), ['q_double_test']);
    assert.equal(game.state.activeQuests.length, 0);
  } finally {
    close();
  }
});

test('Schnelles mehrfaches Klicken beim letzten Schlag vergibt EXP nur einmal', () => {
  const {game, combat, ui, close} = bootGame();
  try {
    ui.switchView = () => Promise.resolve();
    ui.log = () => {};
    ui.showCombatEffect = () => {};
    combat.log = () => {};
    combat.render = () => {};

    let expGiven = 0;
    const origGainExp = game.gainExp;
    game.gainExp = function(amount) {
      expGiven += amount;
      return origGainExp.call(this, amount);
    };

    combat.enemy = {
      id: 'radRoach',
      name: 'Rad-Kakerlake',
      hp: 1,
      maxHp: 15,
      dmg: 2,
      xp: [25, 25],
      loot: 0,
      drops: []
    };
    game.state.enemy = combat.enemy;
    game.state.view = 'combat';
    combat.turn = 'player';
    combat.ended = false;

    // 100% Treffer simulieren
    const origCalc = combat.calculateHitChance;
    combat.calculateHitChance = () => 100;

    // Spieler klickt fünfmal direkt hintereinander auf Angriff
    for (let i = 0; i < 5; i++) {
      combat.playerAttack();
    }
    combat.calculateHitChance = origCalc;

    assert.equal(expGiven, 25, `EXP wurde mehrfach vergeben (${expGiven} statt 25)`);
    assert.equal(game.state.kills, 1, 'Kill-Zähler darf nur um 1 steigen');
  } finally {
    close();
  }
});
