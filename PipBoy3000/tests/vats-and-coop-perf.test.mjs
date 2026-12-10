import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {webcrypto} from 'node:crypto';
import {loadBundle} from './helpers/load-bundle.mjs';
import {createFirebaseCoopClient} from '../src/multiplayer/firebase-coop-client.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function bootGame() {
  const {window, dom} = loadBundle(join(ROOT, 'app.js'));
  window.Game.state = {
    inventory: [{id: 'camp_kit', count: 1}, {id: 'ammo_10mm', count: 10}],
    caps: 100,
    equip: {weapon: {id: 'pipe_pistol'}},
    perks: {},
    special: {},
    stats: {STR: 5, PER: 6, END: 5, INT: 5, AGI: 5, LUC: 5},
    playerName: 'Tester',
    lvl: 2,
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
    explored: {'1,1,10,10': true},
    discoveredPOIs: {},
    sector: {x: 1, y: 1},
    player: {x: 10, y: 10},
    view: 'map',
    worldSeed: 12345,
  };
  return {window, close: () => dom.window.close()};
}

test('V.A.T.S.-Template nutzt 2-Spalten-Desktop-Layout, Status-Banner, optionales Combat-Log und Toggle-Button', () => {
  const combatHtml = readFileSync(join(ROOT, 'templates/combat.html'), 'utf8');
  assert.match(combatHtml, /data-vats-root="1"/);
  assert.match(combatHtml, /md:grid-cols-\[minmax\(220px,270px\)_1fr\]/);
  assert.match(combatHtml, /class="vats-scanner-slot/);
  assert.match(combatHtml, /class="vats-info-slot/);
  assert.match(combatHtml, /id="vats-turn-status"/);
  assert.match(combatHtml, /id="combat-log"/);
  assert.match(combatHtml, /id="btn-combat-log-toggle"/);
  assert.ok(!combatHtml.includes('<script>'), 'Kein totes Inline-Script im Template');
});

test('V.A.T.S.-Wiederherstellung: fehlender Gegner wechselt zur Karte, hängendes _isAttacking & enemyTurn werden sicher gelöst', async () => {
  const {window, close} = bootGame();
  try {
    const doc = window.document;
    let vc = doc.getElementById('view-container');
    if (!vc) {
      vc = doc.createElement('div');
      vc.id = 'view-container';
      doc.body.appendChild(vc);
    }

    // 1. Fehlender Gegner in view === 'combat' -> automatisch zur Karte zurückkehren
    let switchedTo = null;
    window.UI.switchView = async v => { switchedTo = v; window.Game.state.view = v; };
    window.Game.state.view = 'combat';
    window.Game.state.enemy = null;
    window.Combat.enemy = null;
    window.UI._isAttacking = true;
    window.UI.renderCombat();
    assert.equal(switchedTo, 'map', 'Stuck combat view ohne Gegner muss zur Karte zurückkehren');
    assert.equal(window.UI._isAttacking, false, 'renderCombat muss veraltetes _isAttacking zurücksetzen');

    // 2. Game.state.enemy vorhanden, aber Combat.enemy null -> synchronisieren & rendern
    vc.innerHTML = readFileSync(join(ROOT, 'templates/combat.html'), 'utf8');
    window.Game.state.view = 'combat';
    window.Game.state.enemy = {id: 'raider', name: 'Raider', hp: 30, maxHp: 30, dmg: 4, xp: 10};
    window.Combat.enemy = null;
    window.Combat.ended = true;
    window.Combat.turn = 'ended';
    window.UI.renderCombat();
    assert.equal(window.Combat.enemy, window.Game.state.enemy);
    assert.equal(window.Combat.ended, false);
    assert.equal(window.Combat.turn, 'player');
    assert.ok(doc.getElementById('btn-vats-0'), 'V.A.T.S.-Zielbuttons müssen gerendert sein');
    assert.equal(doc.getElementById('combat-per-val')?.textContent, '6', 'PER-Wert muss im UI stehen');

    // 3. triggerVatsAttack gibt _isAttacking im Fehlerfall per finally wieder frei und zerstört Monster-Frame nicht
    const frameBefore = doc.querySelector('.vats-monster-frame');
    const origAttack = window.Combat.playerAttack;
    window.Combat.playerAttack = () => { throw new Error('Test-Angriffsfehler'); };
    window.UI.triggerVatsAttack(0, 60);
    await new Promise(r => setTimeout(r, 320));
    assert.equal(window.UI._isAttacking, false, '_isAttacking darf bei Fehler nicht blockiert bleiben');
    window.Combat.playerAttack = origAttack;

    // 4. Normaler Angriff erhält .vats-monster-frame im DOM statt ihn neu zu laden
    window.UI.triggerVatsAttack(1, 80);
    await new Promise(r => setTimeout(r, 320));
    const frameAfter = doc.querySelector('.vats-monster-frame');
    if (frameBefore && frameAfter) {
      assert.equal(frameBefore, frameAfter, 'Monster-Scanner-Frame darf pro Schuss nicht zerstört werden');
    }

    // 5. Combat.enemyTurn stellt turn = 'player' per finally wieder her, auch bei Fehler
    window.Combat.turn = 'enemy';
    const origTrigger = window.Combat.triggerFeedback;
    window.Combat.triggerFeedback = () => { throw new Error('Feedback-Fehler'); };
    window.Combat.enemyTurn();
    window.Combat.triggerFeedback = origTrigger;
    assert.equal(window.Combat.turn, 'player', 'enemyTurn darf Combat.turn nicht dauerhaft auf enemy blockieren');
  } finally {
    close();
  }
});

test('Firebase-Coop-Client readActive nutzt Meta-Cache und vermeidet Doppel-Reads pro Tick', async () => {
  let metaReads = 0;
  const nowMs = 1_700_000_000_000;
  const teamId = 'c'.repeat(32);
  const net = {
    active: true,
    myId: 'alice',
    sessionId: 'S_ALICE',
    auth: {currentUser: {uid: 'alice'}},
    db: {
      ref(path) {
        return {
          async once() {
            if (path.endsWith('/meta')) metaReads++;
            return {
              exists: () => true,
              val: () => ({id: teamId, host: 'alice', guest: 'bob', state: 'active', until: nowMs + 60_000, session: 'S_ALICE'}),
            };
          },
        };
      },
    },
  };
  const client = createFirebaseCoopClient({network: net, identity: {check() {}}, now: () => nowMs, crypto: webcrypto});
  await client.readActive(teamId);
  await client.readActive(teamId);
  assert.equal(metaReads, 1, 'Zwei schnelle readActive-Aufrufe (teamCheck vor/nach refresh) dürfen nur 1 Meta-Read auslösen');
});

test('Canvas DPR-Cap und Sektor-Radar-Caching sparen Zeichenarbeit', () => {
  const {window, close} = bootGame();
  try {
    const game = window.Game;
    const map = Array.from({length: 50}, () => Array(50).fill('.'));
    map[5][5] = '#';
    game.map = map;
    game.state.currentMap = map;
    game.state.explored = {'1,1,5,5': true, '1,1,10,10': true};

    const ops = [];
    const mockCtx = {
      save() {}, restore() {}, beginPath() {}, rect() {}, arc() {}, moveTo() {}, lineTo() {}, closePath() {},
      clip() {}, fill() {}, stroke() {}, strokeRect() {}, fillText() {},
      measureText() { return {width: 10}; },
      fillRect() { ops.push('fillRect'); },
      drawImage() { ops.push('drawImage'); },
    };
    // Erzeuge echtes Mini-2D-Stub auf document.createElement('canvas')
    const origCreate = window.document.createElement.bind(window.document);
    let radarRects = 0;
    window.document.createElement = tag => {
      const el = origCreate(tag);
      if (tag === 'canvas') {
        el.getContext = () => ({
          clearRect() {},
          fillRect() { radarRects++; },
          fillStyle: '',
        });
      }
      return el;
    };

    game.drawSectorRadar(mockCtx, 800, 600, 1000);
    const firstBuild = radarRects;
    assert.ok(firstBuild > 0, 'Erstes Zeichnen füllt den Radar-Cache');
    game.drawSectorRadar(mockCtx, 800, 600, 1050);
    assert.equal(radarRects, firstBuild, 'Zweites Zeichnen innerhalb des Cache-Fensters nutzt drawImage statt 2500-Tile-Schleife');
    assert.ok(ops.includes('drawImage'), 'Gecachter Radar wird per drawImage gezeichnet');
  } finally {
    close();
  }
});
