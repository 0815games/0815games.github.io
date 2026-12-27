import {test} from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {loadBundle} from './helpers/load-bundle.mjs';
import {buildPlayerCombatProfile} from '../src/multiplayer/firebase-coop-client.mjs';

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
    assert.ok(campBtn.parentElement.className.includes('inset-3') && campBtn.parentElement.className.includes('justify-between'), 'Stack trennt Lager-Button oben und Missions-Tracker unten');
    assert.ok(missionEl.classList.contains('mt-auto'), 'Missions-Tracker bleibt auch ohne Lager-Button unten links');
    assert.equal(campBtn.classList.contains('hidden'), false);
    assert.equal(missionEl.classList.contains('hidden'), false);
    assert.match(missionEl.textContent, /📌 MISSION: RUCKSACK BAUEN \[0\/1\]/);
    const css = readFileSync(join(ROOT, 'shell', 'style.css'), 'utf8');
    assert.match(css, /@media\s*\(max-width:\s*639px\)\s*\{[^}]*#hud-mission-tracker/s, 'Mobiles CSS für kompakten Missions-Tracker fehlt');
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

test('Alle Quests sind erreichbar, gültig verknüpft und Belohnungen/Ziele existieren im Spiel', () => {
  const {window, game, close} = bootGame();
  try {
    const defs = Array.from(game.questDefs || []);
    assert.ok(defs.length >= 17, `Erwartet ausgebaute Questliste (>=17), erhalten ${defs.length}`);

    const ids = new Set(defs.map(d => d.id));
    for (const q of defs) {
      if (q.preReq) assert.ok(ids.has(q.preReq), `preReq ${q.preReq} von ${q.id} fehlt`);
      if (q.type === 'kill') assert.ok(game.monsters[q.target], `Monster ${q.target} von ${q.id} fehlt`);
      if (q.type === 'collect') assert.ok(game.items[q.target], `Item ${q.target} von ${q.id} fehlt`);
      if (q.type === 'collect_multi') {
        assert.ok(q.reqItems && Object.keys(q.reqItems).length > 0, `${q.id} braucht reqItems`);
        for (const itemId of Object.keys(q.reqItems)) {
          assert.ok(game.items[itemId], `Item ${itemId} in ${q.id}.reqItems fehlt`);
        }
      }
      if (q.navTarget) {
        const ziel = window.Navigation.zielAusQuest(q.id);
        assert.ok(ziel && Number.isFinite(ziel.x) && Number.isFinite(ziel.y), `navTarget für ${q.id} nicht auflösbar`);
      }
      for (const rew of (q.reward?.items || [])) {
        assert.ok(game.items[rew.id], `Belohnungs-Item ${rew.id} in ${q.id} fehlt`);
      }
    }

    // Raider droppt Klemmbretter -> q_collector_rare ist machbar
    assert.ok((game.monsters.raider?.drops || []).some(d => d.id === 'clipboard'), 'Raider muss clipboard droppen');
    assert.ok(game.monsters.mirelurk && game.monsters.yaoGuai, 'Mirelurk und Yao Guai müssen definiert sein');

    // q_explore zeigt dynamisch auf WorldGen.locations.city
    window.WorldGen.locations.city = {x: 7, y: 2};
    assert.deepEqual({...window.Navigation.zielAusQuest('q_explore')}, {x: 7, y: 2});
  } finally {
    close();
  }
});

test('Neue Quest-Trigger (Camping, Kochen, Dungeon-Abschluss, Geisterstadt, Vorbestand) schließen sauber ab', () => {
  const {window, game, ui, close} = bootGame();
  try {
    ui.switchView = () => Promise.resolve();
    ui.showQuestComplete = () => {};
    ui.showDungeonVictory = () => {};
    ui.log = () => {};

    // 1. Camping-Quest
    game.renderStaticMap = () => {};
    game.drawMap = () => {};
    game.state.lvl = 6;
    game.state.zone = 'Ödland (1,1)';
    game.state.inventory = [
      {id: 'camp_kit', count: 1},
      {id: 'meat_roach', count: 3},
      {id: 'clipboard', count: 3}
    ];
    game.checkNewQuests();
    assert.ok(game.state.completedQuests.includes('q_collector_rare'), 'Bereits gesammelte Klemmbretter schließen q_collector_rare sofort ab');

    assert.ok(game.state.activeQuests.some(q => q.id === 'q_camp_builder'));
    game.deployCamp(0, true);
    assert.ok(game.state.completedQuests.includes('q_camp_builder'), 'Zelt aufschlagen muss q_camp_builder abschließen');

    // 2. Koch-Quest
    assert.ok(game.state.activeQuests.some(q => q.id === 'q_chef_wasteland'));
    for (let i = 0; i < 3; i++) game.craftItem('cook_roach');
    assert.ok(game.state.completedQuests.includes('q_chef_wasteland'), '3x Kochen muss q_chef_wasteland abschließen');

    // 3. Dungeon-Ebene-3-Abschluss + Geisterstadt
    game.state.completedQuests.push('q_start', 'q_backpack', 'q_explore', 'q_radio_silence', 'q_ghost_machine');
    game.checkNewQuests();
    assert.ok(game.state.activeQuests.some(q => q.id === 'q_dungeon_dive'), 'q_dungeon_dive muss nach q_ghost_machine starten');

    game.state.dungeonLevel = 3;
    game.state.dungeonType = 'market';
    game.state.currentMap = Array.from({length: 50}, () => Array(50).fill('.'));
    game.forceOpenChest(5, 5);
    assert.ok(game.state.completedQuests.includes('q_dungeon_dive'), 'Boss-Truhe in Ebene 3 muss q_dungeon_dive abschließen');
    assert.ok(game.state.activeQuests.some(q => q.id === 'q_ghost_signal'), 'q_ghost_signal muss danach starten');

    game.state.lvl = 8;
    game.state.inDialog = false;
    game.state.view = 'map';
    game.state.player = {x: 24, y: 21};
    game.state.currentMap[21][25] = 'G';
    game.move(1, 0);
    assert.ok(game.state.completedQuests.includes('q_ghost_signal'), 'Betreten von G muss q_ghost_signal abschließen');
    assert.ok(game.state.activeQuests.some(q => q.id === 'q_apex_predator'), 'q_apex_predator muss als Finale starten');
  } finally {
    close();
  }
});

test('Fallout-Dungeons (Supermarkt, Labyrinth-Funkturm, Höhle, Bunker, Raider) haben begehbare Wege, sichtbare Gegner und lösen Quests', () => {
  const { window, close } = bootGame();
  try {
    const game = window.Game;
    const wg = window.WorldGen;
    game.renderStaticMap = () => {};
    game.drawMap = () => {};

    // Alle 5 Dungeon-Typen auf Ebene 1, 2 und 3 prüfen (BFS-Erreichbarkeit + sichtbare Gegner)
    for (const type of ['market', 'tower', 'cave', 'military', 'raider']) {
      for (const lvl of [1, 2, 3]) {
        const d = wg.generateDungeonLayout(50, 50, type, lvl, 1000 + lvl * 77);
        const { map, startX, startY } = d;
        assert.equal(map[49][startX], 'E', `${type} Lvl ${lvl} hat Ausgang E`);
        assert.notEqual(map[startY][startX], '#', `${type} Lvl ${lvl} Startfeld frei`);

        const seen = new Set([`${startX},${startY}`]);
        const queue = [[startX, startY]];
        let goalCount = 0;
        let monsterCount = 0;
        let exitReachable = false;
        for (let i = 0; i < queue.length; i++) {
          const [cx, cy] = queue[i];
          const ch = map[cy][cx];
          if (lvl < 3 && ch === 'v') goalCount++;
          if (lvl === 3 && ch === 'X') goalCount++;
          if (ch === 'M') monsterCount++;
          if (ch === 'E') exitReachable = true;
          for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
            const nx = cx + dx, ny = cy + dy, k = `${nx},${ny}`;
            if (nx >= 0 && nx < 50 && ny >= 0 && ny < 50 && !seen.has(k) && map[ny][nx] !== '#' && map[ny][nx] !== '^') {
              seen.add(k);
              queue.push([nx, ny]);
            }
          }
        }
        assert.equal(goalCount, 1, `${type} Lvl ${lvl} hat genau 1 erreichbares Hauptziel`);
        assert.ok(monsterCount >= 4, `${type} Lvl ${lvl} hat mindestens 4 erreichbare Gegner (M), gefunden: ${monsterCount}`);
        assert.ok(exitReachable, `${type} Lvl ${lvl} hat erreichbaren Ausgang E`);
      }
    }

    // Betreten eines M-Tiles löst Kampf aus & setzt enemy.id; E verlässt den Dungeon
    let combatTriggered = null;
    window.Combat = {
      ...(window.Combat || {}),
      start: (enemy) => { combatTriggered = enemy; }
    };
    game.enterDungeon('market', 1);
    assert.ok(game.state.zone.includes('Supermarkt'), 'Supermarkt-Zone gesetzt');
    const mx = 25, my = 46;
    game.state.currentMap[my][mx] = 'M';
    game.state.player = { x: 25, y: 47 };
    game.state.inDialog = false;
    game.state.view = 'map';
    game.move(0, -1);
    assert.ok(combatTriggered && combatTriggered.id, 'Betreten von M muss Kampf mit gültiger enemy.id starten');
    assert.equal(game.state.currentMap[my][mx], '.', 'Besiegbares M-Tile wird beim Betreten geräumt');

    // Ausgang E verlässt den Dungeon
    game.state.player = { x: 25, y: 48 };
    game.state.currentMap[49][25] = 'E';
    game.move(0, 1);
    assert.equal(game.state.dungeonLevel, 0, 'Betreten von E muss Dungeon verlassen');

    // Neue Dungeon-Quests schließen bei passendem Dungeon-Typ auf Ebene 3 ab
    game.state.lvl = 6;
    game.state.completedQuests = [];
    game.state.activeQuests = [];
    game.checkNewQuests();
    for (const [qId, dType] of [['q_supermart_raid', 'market'], ['q_cave_crawler', 'cave'], ['q_tower_labyrinth', 'tower'], ['q_bunker_breach', 'military']]) {
      assert.ok(game.state.activeQuests.some(q => q.id === qId), `${qId} muss ab Level 6 aktiv sein`);
      game.state.dungeonLevel = 3;
      game.state.dungeonType = dType;
      game.state.currentMap = Array.from({length: 50}, () => Array(50).fill('.'));
      game.forceOpenChest(5, 5);
      assert.ok(game.state.completedQuests.includes(qId), `${qId} muss auf Ebene 3 in ${dType} abschließen`);
    }
  } finally {
    close();
  }
});

test('Zelt ist in Dungeons und POI-Sektoren verboten; alle neuen Monster-, Stadt-, Camp- & Szenen-Artworks existieren', () => {
  const { window, close } = bootGame();
  try {
    const document = window.document;
    const game = window.Game;
    game.state.inventory = [{ id: 'camp_kit', count: 1 }];
    game.state.camp = null;

    // 1. Verbot im Dungeon
    game.state.dungeonLevel = 1;
    game.state.zone = 'Supermarkt (Ebene 1)';
    game.state.currentMap = Array.from({length: 50}, () => Array(50).fill('.'));
    game.deployCamp(0, true);
    assert.equal(game.state.camp, null, 'Zelt darf im Dungeon nicht aufgebaut werden');

    // 2. Verbot in jedem POI-Sektor (z. B. Supermarkt S, Funkturm K, Vault V, Stadt C, Geisterstadt G)
    game.state.dungeonLevel = 0;
    game.state.sector = { x: 1, y: 1 };
    game.state.zone = 'Ödland (1,1)';
    for (const poiTile of ['S', 'H', 'A', 'R', 'K', 'V', 'C', 'G']) {
      game.state.currentMap = Array.from({length: 50}, () => Array(50).fill('.'));
      game.state.currentMap[15][15] = poiTile;
      game.deployCamp(0, true);
      assert.equal(game.state.camp, null, `Zelt darf in Sektor mit POI '${poiTile}' nicht aufgebaut werden`);
    }

    // UI-Button in POI-Sektor ausgeblendet
    const btnCamp = document.getElementById('btn-camp-overlay');
    if (btnCamp) {
      window.UI.update();
      assert.ok(btnCamp.classList.contains('hidden'), 'Camp-BAUEN-Button muss in POI-Sektoren versteckt sein');
    }

    // 3. Erlaubt im freien Ödland-Sektor ohne POI
    game.state.currentMap = Array.from({length: 50}, () => Array(50).fill('.'));
    game.deployCamp(0, true);
    assert.ok(game.state.camp, 'Zelt muss im freien Ödland ohne POI aufgebaut werden können');

    // 4. Alle 11 Monster + Stadt-/Camp-/Szenen-Artworks sind als echte Dateien vorhanden
    for (const id of Object.keys(game.monsters)) {
      const p = join(ROOT, 'assets', 'monsters', `${id}.jpg`);
      assert.ok(existsSync(p), `Monster-Artwork fehlt: ${p}`);
      assert.equal(window.UI.monsterArtworkPath({ id, name: game.monsters[id].name }), `assets/monsters/${id}.jpg`);
    }
    for (const asset of [
      'town-trader.jpg', 'town-clinic.jpg', 'town-workbench.jpg', 'town-modbench.jpg',
      'camp-sleep.jpg', 'camp-cook.jpg', 'camp-pack.jpg', 'lagertruhe.png',
      'ghost-town.jpg', 'dungeon-supermarket.jpg', 'dungeon-bunker.jpg', 'caravan-trader.jpg'
    ]) {
      assert.ok(existsSync(join(ROOT, 'assets', asset)), `Artwork fehlt: assets/${asset}`);
    }
  } finally {
    close();
  }
});

test('8 neue Monster, Waffen-Modding-System und Fahrender Karawanen-Händler funktionieren Ende-zu-Ende', () => {
  const { window, close } = bootGame();
  try {
    const game = window.Game;
    const mods = window.WeaponMods;
    const caravan = window.CaravanTrader;

    // 1. Alle 26 Monster haben Definition + Artwork
    assert.equal(Object.keys(game.monsters).length, 26, '26 Monster (20 bisherige + 6 Vault-Netzwerk-Kreaturen) im Katalog');
    for (const id of ['gecko', 'protectron', 'cazador', 'nightstalker', 'gulper', 'centaur', 'gunner', 'sentryBot', 'rustMutant']) {
      assert.ok(game.monsters[id], `Monster ${id} existiert`);
      assert.equal(window.UI.monsterArtworkPath({ id, name: game.monsters[id].name }), `assets/monsters/${id}.jpg`);
    }

    // 2. Waffen-Modding: kompatible Mods einbauen, Schaden/Treffer steigern, Quest lösen, Ausbauen
    game.state.lvl = 5;
    game.state.caps = 500;
    game.state.equip.weapon = { id: 'pistol_10mm', name: '10mm Pistole', type: 'weapon', baseDmg: 12, ammoType: 'ammo_10mm', ammoCost: 1 };
    game.state.inventory = [
      { id: 'mod_heavy_barrel', count: 1 },
      { id: 'mod_scope', count: 1 },
      { id: 'mod_serrated_blade', count: 1 },
      { id: 'junk_metal', count: 5 }
    ];
    game.checkNewQuests();
    assert.ok(game.state.activeQuests.some(q => q.id === 'q_weapon_mod'), 'Waffen-Mod-Quest startet ab Lvl 2');

    // Nahkampf-Mod auf Pistole abgelehnt
    assert.equal(mods.installMod('equip', 0, 2), false, 'Nahkampf-Mod darf nicht auf Pistole passen');
    // Schwerer Lauf (+25% DMG) + Zielfernrohr (+18% HIT) einbauen
    assert.equal(mods.installMod('equip', 0, 0), true, 'Schwerer Lauf auf 10mm Pistole eingebaut');
    assert.equal(mods.installMod('equip', 0, 0), true, 'Zielfernrohr auf 10mm Pistole eingebaut');
    assert.ok(game.state.completedQuests.includes('q_weapon_mod'), 'Mod-Einbau schließt q_weapon_mod ab');

    const moddedStats = window.Combat.getWeaponStats(game.state.equip.weapon);
    assert.equal(moddedStats.dmg, 15, '12 * 1.25 = 15 Schaden nach Schwerem Lauf');
    assert.ok(window.Combat.calculateHitChance(1) >= 93, 'Zielfernrohr erhöht Trefferchance');

    // Mod-Tab in der Werkbank rendert sauber
    if (!window.document.getElementById('view-container')) {
      const vc = window.document.createElement('div');
      vc.id = 'view-container';
      window.document.body.appendChild(vc);
    }
    window.UI.renderCrafting('mod');
    const html = window.document.getElementById('view-container').innerHTML;
    assert.ok(html.includes('WAFFEN-WERKBANK') && html.includes('MODDEN'), 'Modden-Tab wird gerendert');

    // Ausbauen gibt Mod zurück ins Inventar
    assert.equal(mods.removeMod('equip', 0, 'barrel'), true, 'Mod ausbauen erfolgreich');
    assert.ok(game.state.inventory.some(i => i.id === 'mod_heavy_barrel'), 'Ausgebauter Mod liegt wieder im Rucksack');

    // 3. Fahrender Karawanen-Händler ('N') auf Map + Spezialfunktionen
    const mapWithCaravan = window.WorldGen.createSector(50, 50, 2, 2);
    const hasCaravan = mapWithCaravan.some(row => row.includes('N'));
    assert.ok(hasCaravan || window.WorldGen.placeCaravanTrader(mapWithCaravan, 3, 3, ['N']) !== null, 'Fahrender Händler spawnt in Sektoren');

    game.state.sector = { x: 2, y: 2 };
    game.state.zone = 'Ödland (2,2)';
    game.state.dungeonLevel = 0;
    game.state.currentMap = Array.from({ length: 50 }, () => Array(50).fill('.'));
    game.state.currentMap[25][26] = 'N';
    game.state.player = { x: 25, y: 25 };
    game.state.inDialog = false;
    game.state.view = 'map';
    game.move(1, 0);
    assert.ok(game.state.completedQuests.includes('q_caravan_deal'), 'Begegnung mit N schließt q_caravan_deal ab');
    assert.equal(game.state.inDialog, true, 'Karawanen-Händler-Dialog öffnet sich');

    const junkSale = caravan.sellAllJunk();
    assert.equal(junkSale.count, 5, 'Schrott-Ankauf verkauft alle 5 Schrottteile');
    assert.ok(junkSale.caps > 0, 'Schrott-Ankauf zahlt Kronkorken');
    assert.equal(caravan.tuneEquippedWeapon(), true, 'Karawanen-Feldjustierung aufgerüstet');
    assert.ok(game.state.equip.weapon.props.caravanTuned, 'caravanTuned Flag gesetzt');
    const scoutRes = caravan.buyScoutIntel();
    assert.ok(Array.isArray(scoutRes) && scoutRes.length > 0, 'Späher-Karte meldet POIs/Stadt');
  } finally {
    close();
  }
});

test('V.A.T.S. 2.0: 4-5 Monster-Anatomien, individuelle Chancen/Panzerung, Waffen-/Mod-Fähigkeiten & neue Dungeon-Artworks', () => {
  const { window, close } = bootGame();
  try {
    const game = window.Game;
    const combat = window.Combat;
    const vats = window.VatsSystem;
    const document = window.document;
    assert.ok(vats, 'VatsSystem muss global verfügbar sein');

    // 1. Neue Dungeon-Artworks & Mod-Icons existieren
    for (const rel of ['assets/dungeon-tower.jpg', 'assets/dungeon-raider.jpg', 'assets/dungeon-cave.jpg']) {
      assert.ok(existsSync(join(ROOT, rel)), `Dungeon-Artwork fehlt: ${rel}`);
    }

    // 2. Alle 26 Monster haben 4-5 individuelle Körperteile
    const monsterIds = Object.keys(game.monsters);
    assert.equal(monsterIds.length, 26, 'Alle 26 Monster vorhanden');
    for (const mId of monsterIds) {
      const parts = vats.getBodyParts({ id: mId, name: game.monsters[mId].name });
      assert.ok(parts.length >= 4 && parts.length <= 5, `${mId} muss 4-5 V.A.T.S.-Teile haben (gefunden: ${parts.length})`);
    }

    // 3. Individuelle Monster-Trefferchancen: großer Kopf (Supermutant/Maulwurfsratte) > kleiner/beweglicher Kopf (Todeskralle/Cazador)
    game.state.stats = { STR: 5, PER: 5, END: 5, INT: 5, AGI: 5, LUC: 5 };
    game.state.equip.weapon = { id: 'pistol_10mm', name: '10mm Pistole', type: 'weapon', baseDmg: 12, ammoType: 'ammo_10mm', ammoCost: 1 };
    combat.enemy = { id: 'superMutant', name: 'Supermutant', hp: 200, maxHp: 200, dmg: 30 };
    combat.bodyParts = vats.getBodyParts(combat.enemy);
    const superMutantHead = combat.calculateHitChance(0);

    combat.enemy = { id: 'deathclaw', name: 'Todeskralle', hp: 500, maxHp: 500, dmg: 80 };
    combat.bodyParts = vats.getBodyParts(combat.enemy);
    const deathclawHead = combat.calculateHitChance(0);
    assert.ok(superMutantHead > deathclawHead + 15, `Supermutant-Kopf (${superMutantHead}%) muss deutlich leichter zu treffen sein als Todeskralle-Kopf (${deathclawHead}%)`);

    // 4. Gepanzerter Körper reduziert Schaden vs. Schwachstelle; AP-Mod (Gehärteter Verschluss) & Plasma durchschlagen Panzer
    const mirelurkParts = vats.getBodyParts({ id: 'mirelurk', name: 'Mirelurk' });
    const shell = mirelurkParts.find(p => p.key === 'shell');
    const weak = mirelurkParts.find(p => p.key === 'weak');
    const plainMods = vats.getPartModifiers(game.state.equip.weapon, shell, { id: 'mirelurk' });
    const weakMods = vats.getPartModifiers(game.state.equip.weapon, weak, { id: 'mirelurk' });
    assert.ok(plainMods.effectiveArmor >= 0.45, 'Mirelurk-Rückenpanzer hat starke Panzerung');
    assert.ok(weakMods.effectiveDmgMult > plainMods.effectiveDmgMult * 3, 'Schwachstelle macht deutlich mehr Schaden als gepanzerter Rücken');

    const apPistol = { id: 'pistol_10mm', mods: { receiver: 'mod_receiver_hardened' } };
    const apMods = vats.getPartModifiers(apPistol, shell, { id: 'mirelurk' });
    assert.ok(apMods.effectiveArmor < plainMods.effectiveArmor, 'Gehärteter Verschluss durchschlägt Körperteil-Panzerung');

    const plasmaRifle = { id: 'plasma_rifle', mods: { coil: 'mod_overcharge_coil' } };
    const sentryCore = vats.getBodyParts({ id: 'sentryBot' }).find(p => p.key === 'core');
    const robotMods = vats.getPartModifiers(plasmaRifle, sentryCore, { id: 'sentryBot' });
    assert.equal(robotMods.vsRobotMult, 1.3, 'Überladene Spule gibt +30% Roboter-Schaden');
    assert.ok(robotMods.critBonus >= 40, 'Fusionskern + Überladene Spule geben massiven Krit-Bonus');

    // 5. Waffen-Abstimmung: Schrotflinte trifft Torso leichter, hat ohne Visier Abzug auf kleine Schwachstellen, Zielfernrohr hebt ihn auf
    const sg = { id: 'shotgun' };
    const sgScoped = { id: 'shotgun', mods: { optic: 'mod_scope' } };
    const sgShell = vats.getPartModifiers(sg, shell, { id: 'mirelurk' });
    const sgWeak = vats.getPartModifiers(sg, weak, { id: 'mirelurk' });
    const sgWeakScoped = vats.getPartModifiers(sgScoped, weak, { id: 'mirelurk' });
    assert.ok(sgShell.hitBonus > 0, 'Schrotflinte bekommt Trefferbonus auf breite Zonen');
    assert.ok(sgWeak.hitBonus < 0, 'Schrotflinte hat ohne Zielfernrohr Präzisionsabzug auf kleine Schwachstellen');
    assert.ok(sgWeakScoped.hitBonus > sgWeak.hitBonus, 'Zielfernrohr hebt Abzug auf und steigert Präzision');

    // 6. Echter Kampfablauf: Verkrüppeln + Blutung (Gezahnte Klinge) ticken in enemyTurn
    game.state.equip.weapon = { id: 'machete', name: 'Machete', type: 'weapon', baseDmg: 28, mods: { edge: 'mod_serrated_blade' } };
    combat.enemy = { id: 'raider', name: 'Raider', hp: 120, maxHp: 120, dmg: 16, _vatsDebuffs: { hitPenalty: 0, dmgMult: 1, bleedDmg: 0, bleedTurns: 0, crippledParts: [] } };
    combat.bodyParts = vats.getBodyParts(combat.enemy);
    combat.turn = 'player';
    combat.ended = false;
    const origRand = window.Math.random;
    window.Math.random = () => 0.01; // garantierter Treffer im JSDOM-Kontext
    try {
      const armIdx = combat.bodyParts.findIndex(p => p.key === 'arms');
      const prevEnemyHp = combat.enemy.hp;
      combat.playerAttack(armIdx);
      assert.ok(combat.enemy.hp < prevEnemyHp, 'Machete trifft Waffenarm');
      assert.ok(combat.enemy._vatsDebuffs.dmgMult < 1, 'Waffenarm-Treffer senkt Feind-Schaden');
      assert.ok(combat.enemy._vatsDebuffs.bleedTurns === 2 && combat.enemy._vatsDebuffs.bleedDmg > 0, 'Gezahnte Klinge löst Blutung aus');
      const hpBeforeBleed = combat.enemy.hp;
      combat.enemyTurn();
      assert.ok(combat.enemy.hp < hpBeforeBleed, 'Blutung tickt beim Gegnerzug');
    } finally {
      window.Math.random = origRand;
    }

    // 7. V.A.T.S. UI rendert alle 5 Ziele des Wachbots & Mod-Fähigkeiten-Leiste
    if (!document.getElementById('view-container')) {
      const vc = document.createElement('div');
      vc.id = 'view-container';
      document.body.appendChild(vc);
    }
    const combatHtml = readFileSync(join(ROOT, 'templates/combat.html'), 'utf8');
    document.getElementById('view-container').innerHTML = combatHtml;
    game.state.equip.weapon = { id: 'hunting_rifle', name: 'Jagdgewehr', mods: { optic: 'mod_scope', receiver: 'mod_receiver_hardened' } };
    game.state.enemy = { id: 'sentryBot', name: 'Wachbot', hp: 340, maxHp: 340, dmg: 52, _vatsDebuffs: { hitPenalty: 18, dmgMult: 0.8, bleedDmg: 0, bleedTurns: 0, crippledParts: ['legs'] } };
    combat.enemy = game.state.enemy;
    combat.bodyParts = vats.getBodyParts(combat.enemy);
    combat.selectedPart = 3; // FUSIONSKERN
    window.UI.applyVatsStyle();
    for (let i = 0; i < 5; i++) {
      assert.ok(document.getElementById(`btn-vats-${i}`), `btn-vats-${i} muss gerendert sein`);
    }
    const modsBarText = document.getElementById('vats-weapon-mods-bar')?.textContent || '';
    assert.ok(modsBarText.includes('V.A.T.S.-FOKUS') && modsBarText.includes('AP-DURCHSCHLAG'), 'Mod-V.A.T.S.-Fähigkeiten-Badges sichtbar');
  } finally {
    close();
  }
});

test('Dungeon-Endbosse auf Ebene 3, Mod-Tiefe (Synergie/Zerlegen), 5 neue Quests, Koop-Profil-Schaden & V.A.T.S.-Balance', async () => {
  const { window, close } = bootGame();
  try {
    const game = window.Game;
    const combat = window.Combat;
    const ui = window.UI;
    ui.switchView = () => Promise.resolve();
    ui.showQuestComplete = () => {};
    ui.showDungeonVictory = () => {};
    ui.log = () => {};

    // 1. Koop buildPlayerCombatProfile liest baseDmg, modDmgMult, critBonus & ammoReduction korrekt
    const profile = buildPlayerCombatProfile('uid1', {
      hp: 80, maxHp: 100,
      stats: { STR: 5, PER: 6, END: 5, AGI: 5, LUC: 7 },
      inventory: [{ id: 'ammo_308', count: 20 }, { id: 'stimpack', count: 3 }],
      equip: {
        weapon: { id: 'hunting_rifle', count: 1, props: { modDmgMult: 1.25, critBonus: 10, ammoReduction: 0 } },
        body: { id: 'combat_armor', armor: 15 }
      }
    }, game.items);
    const rifleBase = game.items.hunting_rifle.baseDmg;
    assert.equal(profile.damage, Math.floor(rifleBase * 1.25), 'Koop-Waffenschaden muss Katalog-baseDmg * modDmgMult nutzen (nicht Default 6)');
    assert.equal(profile.crit, 22, 'Koop-Kritchance muss 5 + LUC(7) + critBonus(10) nutzen');

    // 2. Kein doppelter dmgMult in Combat.playerAttack bei nicht-legendärer Waffe mit props.dmgMult
    game.state.equip.weapon = { id: 'pistol_10mm', count: 1, props: { dmgMult: 1.5 } };
    game.state.inventory.push({ id: 'ammo_10mm', count: 10 });
    const stats = combat.getWeaponStats(game.state.equip.weapon);
    assert.equal(stats.dmg, Math.floor(12 * 1.5), 'getWeaponStats wendet dmgMult einmalig an');
    combat.enemy = { id: 'raider', name: 'Raider', hp: 500, maxHp: 500, dmg: 10, _vatsDebuffs: { hitPenalty: 0, dmgMult: 1, bleedDmg: 0, bleedTurns: 0, crippledParts: [] } };
    combat.bodyParts = window.VatsSystem.getBodyParts(combat.enemy);
    combat.turn = 'player';
    combat.ended = false;
    const origRand = window.Math.random;
    window.Math.random = () => 0.99; // garantierter Nicht-Krit wenn hitChance=100
    const origCalc = combat.calculateHitChance;
    combat.calculateHitChance = () => 100;
    try {
      const torsoIdx = combat.bodyParts.findIndex(p => p.key === 'torso');
      const beforeHp = combat.enemy.hp;
      combat.playerAttack(torsoIdx);
      const dealt = beforeHp - combat.enemy.hp;
      // 18 * 1.0 (torso dmgMod) * 0.85 (15% armor) = 15 (nicht 18 * 1.5 = 27!)
      assert.ok(dealt >= 14 && dealt <= 18, `Schaden darf dmgMult nicht doppelt multiplizieren (erhalten: ${dealt})`);
    } finally {
      window.Math.random = origRand;
      combat.calculateHitChance = origCalc;
    }

    // 3. Mod-Set-Synergie & Mod-Zerlegung
    game.state.inventory = [
      { id: 'pistol_10mm', count: 1 },
      { id: 'mod_scope', count: 1 },
      { id: 'mod_ext_mag', count: 1 },
      { id: 'mod_serrated_blade', count: 1 }
    ];
    game.state.equip.weapon = { id: 'pistol_10mm', count: 1 };
    assert.equal(window.WeaponMods.installMod('equip', 0, 1), true);
    assert.equal(window.WeaponMods.installMod('equip', 0, 1), true);
    assert.ok(game.state.equip.weapon.props.modSynergy && game.state.equip.weapon.props.modSynergy.includes('ABGESTIMMT'), 'Ab 2 Mods greift Mod-Synergie');
    assert.ok(game.state.equip.weapon.props.modDmgMult >= 1.15, 'Mod-Synergie erhöht modDmgMult');
    const serIdx = game.state.inventory.findIndex(i => i.id === 'mod_serrated_blade');
    assert.equal(window.WeaponMods.scrapMod(serIdx), true, 'Übriger Mod lässt sich zerlegen');
    assert.ok(game.state.inventory.some(i => i.id === 'screws' && i.count >= 2), 'Mod-Zerlegung liefert Schrauben');

    // 4. 5 neue Quests (Anfänger-, Tutorial-, Modding-, Boss-Quest) vorhanden & auslösbar
    for (const qId of ['q_first_aid', 'q_tutorial_gear', 'q_mod_craft', 'q_mod_master', 'q_boss_hunter']) {
      assert.ok(game.questDefs.some(q => q.id === qId), `Neue Quest ${qId} fehlt in questDefs`);
    }

    // 5. Benannte Dungeon-Endbosse auf Ebene 3 versperren openChest bis zum Sieg
    assert.equal(Object.keys(window.DungeonBosses.configs).length, 5, 'Alle 5 Dungeon-Typen haben einen benannten Endboss');
    game.state.lvl = 6;
    game.state.dungeonLevel = 3;
    game.state.dungeonType = 'military';
    game.state.dungeonBossDefeated = false;
    game.state.completedQuests.push('q_start', 'q_backpack', 'q_explore', 'q_radio_silence', 'q_ghost_machine', 'q_dungeon_dive');
    game.checkNewQuests();
    assert.ok(game.state.activeQuests.some(q => q.id === 'q_boss_hunter'), 'q_boss_hunter muss nach q_dungeon_dive starten');

    let startedEnemy = null;
    const origStart = combat.start.bind(combat);
    combat.start = (e) => { startedEnemy = e; origStart(e); };
    game.openChest(10, 10);
    assert.ok(startedEnemy && startedEnemy.isBoss === true, 'openChest auf Ebene 3 muss zuerst den Dungeon-Endboss starten');
    assert.equal(startedEnemy.name, 'Bunker-Wachbot MK-IX', 'Militärbunker hat eigenen Endboss');
    combat.win();
    assert.equal(game.state.dungeonBossDefeated, true, 'Boss-Sieg gibt Ebene-3-Truhe frei');
    assert.ok(game.state.completedQuests.includes('q_boss_hunter'), 'Boss-Sieg schließt q_boss_hunter ab');
    await Promise.resolve();
  } finally {
    close();
  }
});

test('Karawanen-Kauflogik: Erstbegegnungs-Info, Ausverkauf gekaufter Posten & wechselnde Sortimente', () => {
  const { window, close } = bootGame();
  try {
    const game = window.Game;
    const caravan = window.CaravanTrader;
    const doc = window.document;

    game.state.caps = 5000;
    game.state.worldSeed = 424242;
    game.state.worldMinutes = 0;
    game.state.sector = { x: 2, y: 2 };
    game.state.seenCaravanIntro = false;
    game.state.caravanStock = {};
    game.state.inventory = [];
    game.state.equip = { weapon: { id: 'fists', name: 'Fäuste', type: 'weapon', baseDmg: 2 } };
    game.getMaxSlots = () => 50;

    // 1. Erstbegegnung zeigt Karawanen-Info-Kasten, danach beim nächsten Öffnen nicht mehr
    window.UI.openCaravanTrader(10, 10);
    assert.ok(doc.getElementById('caravan-first-meet-info'), 'Erstbegegnungs-Info wird beim ersten Treffen angezeigt');
    assert.equal(game.state.seenCaravanIntro, true, 'seenCaravanIntro wird gespeichert');

    window.UI.leaveDialog();
    window.UI.openCaravanTrader(10, 10);
    assert.equal(doc.getElementById('caravan-first-meet-info'), null, 'Bei Folgebesuch erscheint das Erstbegegnungs-Info nicht erneut');

    // 2. Verschiedene Sektoren haben unterschiedliche Sortimente
    const offersS1 = caravan.getOffer({ x: 2, y: 2 });
    const offersS2 = caravan.getOffer({ x: 5, y: 6 });
    assert.ok(offersS1.length >= 5, 'Karawane bietet vielfältiges Sortiment');
    assert.notDeepEqual(offersS1.map(o => o.id), offersS2.map(o => o.id), 'Unterschiedliche Sektoren haben verschiedene Waren');

    // 3. Gekaufte Ware verschwindet sofort aus dem Angebot
    const firstOffer = offersS1[0];
    const capsBefore = game.state.caps;
    assert.equal(caravan.buyOffer(0), true, 'Erster Posten erfolgreich gekauft');
    assert.equal(game.state.caps, capsBefore - firstOffer.price, 'Kronkorken exakt abgezogen');

    const offersAfterBuy = caravan.getOffer({ x: 2, y: 2 });
    assert.equal(offersAfterBuy.length, offersS1.length - 1, 'Gekaufter Posten verschwindet aus dem Bestand');
    assert.equal(offersAfterBuy.some(o => o.id === firstOffer.id), false, 'Gekauftes Item ist nicht mehr im Sortiment');

    // Alles leerkaufen -> Ausverkauft-Anzeige
    while (caravan.getOffer({ x: 2, y: 2 }).length > 0) {
      assert.equal(caravan.buyOffer(0), true);
    }
    window.UI.openCaravanTrader(10, 10);
    assert.ok(doc.getElementById('caravan-sold-out'), 'Leerkauf zeigt Ausverkauft-Meldung');

    // 4. Nach 12 Spielstunden (Rotation) kommt im selben Sektor ein frisches Sortiment
    game.state.worldMinutes += caravan.ROTATION_MINUTES;
    const offersRotated = caravan.getOffer({ x: 2, y: 2 });
    assert.ok(offersRotated.length >= 5, 'Nach Karawanen-Rotation ist wieder frische Ware da');
    assert.notDeepEqual(offersRotated.map(o => o.id), offersS1.map(o => o.id), 'Rotierte Karawane bringt neues Sortiment');
  } finally {
    close();
  }
});




