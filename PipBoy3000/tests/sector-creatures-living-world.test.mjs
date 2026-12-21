import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { loadBundle } from './helpers/load-bundle.mjs';

const BUNDLE_PATH = fileURLToPath(new URL('../app.js', import.meta.url));
const WORLD3D_PATH = fileURLToPath(new URL('../world3d.js', import.meta.url));

function createMockCtx() {
  const calls = [];
  const grad = () => ({ addColorStop() {} });
  return {
    _calls: calls,
    canvas: { clientWidth: 800, clientHeight: 600, width: 800, height: 600 },
    save() { calls.push({ op: 'save' }); },
    restore() { calls.push({ op: 'restore' }); },
    scale() {},
    translate() {},
    rotate() {},
    beginPath() {},
    closePath() {},
    moveTo() {},
    lineTo() {},
    arc() {},
    ellipse() {},
    rect() {},
    clip() {},
    fill() {},
    stroke() {},
    drawImage() {},
    clearRect() {},
    fillRect(x, y, w, h) { calls.push({ op: 'fillRect', fillStyle: this.fillStyle, x, y, w, h }); },
    strokeRect() {},
    fillText(text, x, y) { calls.push({ op: 'fillText', text, x, y, fillStyle: this.fillStyle }); },
    createLinearGradient: grad,
    createRadialGradient: grad,
    fillStyle: '#000',
    strokeStyle: '#000',
    lineWidth: 1,
    globalAlpha: 1,
    shadowBlur: 0,
    shadowColor: '#000',
    font: '10px monospace',
    textAlign: 'left',
  };
}

function makeFreshState(w, overrides = {}) {
  const { Game, WorldGen } = w;
  if (WorldGen && typeof WorldGen.setSeed === 'function') WorldGen.setSeed(424242);
  const base = {
    saveSlot: 0,
    worldSeed: 424242,
    playerName: 'Tester',
    sector: { x: 4, y: 4 },
    player: { x: 25, y: 25, rot: 0 },
    stats: { STR: 5, PER: 5, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
    equip: { weapon: { id: 'pipe_pistol', name: 'Rohrpistole', baseDmg: 8, type: 'weapon' }, body: null },
    inventory: [],
    hp: 100,
    maxHp: 100,
    xp: 0,
    lvl: 1,
    caps: 100,
    ammo: 20,
    perks: {},
    rads: 0,
    kills: 0,
    view: 'map',
    zone: 'Ödland',
    inDialog: false,
    isGameOver: false,
    explored: {},
    visitedSectors: ['4,4'],
    discoveredPOIs: {},
    triggeredEvents: {},
    activeQuests: [],
    completedQuests: [],
    hunger: 100,
    thirst: 100,
    radClouds: [],
    weather: { kind: 'clear', turnsLeft: 999 },
    worldMinutes: 720,
    ...overrides
  };
  Game.worldData = {};
  Game.state = base;
  return base;
}

test('Keine blinden Zufallskämpfe mehr beim normalen Laufen über freie Felder', () => {
  const { window: w, dom } = loadBundle(BUNDLE_PATH);
  try {
    const { Game } = w;
    makeFreshState(w, { lvl: 3 });
    const map = Array.from({ length: 50 }, () => Array(50).fill('.'));
    Game.state.currentMap = map;
    Game.state.monsters = [];
    Game.state.sectorMonsters = { '4,4': [] };
    Game.renderStaticMap = () => {};

    let combatCalls = 0;
    Game.startCombat = () => { combatCalls++; };

    for (let i = 0; i < 200; i++) {
      const dir = i % 2 === 0 ? 1 : -1;
      Game.move(dir, 0);
    }
    assert.equal(combatCalls, 0, 'Normales Laufen darf keinen blinden Zufallskampf auslösen');
  } finally {
    dom.window.close();
  }
});

test('Sektorweise Kreaturen-Verteilung: begrenzt, nicht überfüllt, abstandswahrend und levelgefiltert', () => {
  const { window: w, dom } = loadBundle(BUNDLE_PATH);
  try {
    const { Game, WorldGen } = w;
    const vaultLoc = WorldGen.locations.vault;

    // 1) Start-/Vault-Sektor auf Level 1: nur 2 schwache Start-Kreaturen außerhalb des sicheren Kerns
    makeFreshState(w, { lvl: 1, sector: { x: vaultLoc.x, y: vaultLoc.y } });
    Game.loadSector(vaultLoc.x, vaultLoc.y);
    const vaultMonsters = Game.state.monsters || [];
    assert.equal(vaultMonsters.length, 2, 'Vault-Sektor startet mit exakt 2 sichtbaren Kreaturen am Rand');
    for (const m of vaultMonsters) {
      assert.ok((m.minLvl || 1) <= 2, `Vault-Kreatur ${m.id} darf höchstens minLvl 2 sein`);
      assert.ok(Math.abs(m.x - 25) + Math.abs(m.y - 21) >= 12, 'Vault-Eingang bleibt kreaturenfrei');
      assert.equal(Game.state.currentMap[m.y][m.x], 'M');
    }

    // 2) Niedrig-Gefahr-Sektor vs. Hoch-/Extrem-Sektor
    let lowSector = null;
    let highSector = null;
    for (let sy = 0; sy < 10; sy++) {
      for (let sx = 0; sx < 10; sx++) {
        if (sx === vaultLoc.x && sy === vaultLoc.y) continue;
        const d = WorldGen.getSectorDanger(sx, sy);
        if (!lowSector && (d.tier === 'NIEDRIG' || d.tier === 'SICHER')) lowSector = { sx, sy, d };
        if (!highSector && (d.tier === 'HOCH' || d.tier === 'EXTREM')) highSector = { sx, sy, d };
      }
    }
    assert.ok(lowSector && highSector, 'Sowohl Niedrig- als auch Hoch-Gefahr-Sektor existieren');

    makeFreshState(w, { lvl: 1, sector: { x: lowSector.sx, y: lowSector.sy } });
    Game.loadSector(lowSector.sx, lowSector.sy);
    const lowList = Game.state.monsters;
    assert.ok(lowList.length >= 2 && lowList.length <= 4, `Niedrig-Sektor nicht überfüllt (${lowList.length})`);
    for (const m of lowList) {
      assert.ok((m.minLvl || 1) <= Math.max(2, lowSector.d.maxLvl), `Niedrig-Sektor-Kreatur ${m.id} passt zum Sektorlevel`);
    }

    makeFreshState(w, { lvl: 9, sector: { x: highSector.sx, y: highSector.sy } });
    Game.loadSector(highSector.sx, highSector.sy);
    const highList = Game.state.monsters;
    assert.ok(highList.length >= 5 && highList.length <= 7, `Hoch-Sektor gut gefüllt aber begrenzt (${highList.length})`);
    for (let i = 0; i < highList.length; i++) {
      for (let j = i + 1; j < highList.length; j++) {
        const spacing = Math.abs(highList[i].x - highList[j].x) + Math.abs(highList[i].y - highList[j].y);
        assert.ok(spacing >= 6, `Kreaturen halten Mindestabstand (${spacing} >= 6)`);
      }
    }

    // 3) Betreten einer sichtbaren Kreatur kämpft exakt gegen diese Kreatur & Sektor-Clear bleibt erhalten
    const initialCount = highList.length;
    const target = highList[0];
    let startedEnemy = null;
    w.Combat = { ...(w.Combat || {}), start: (enemy) => { startedEnemy = enemy; } };
    Game.state.currentMap[target.y][target.x - 1] = '.';
    Game.state.player = { x: target.x - 1, y: target.y, rot: 0 };
    Game.move(1, 0);
    assert.ok(startedEnemy, 'Kollision mit sichtbarer Kreatur startet den Kampf');
    assert.equal(startedEnemy.id, target.id, 'Kampf übernimmt exakt die sichtbare Kreaturen-Spezies');
    assert.equal(startedEnemy.name, target.name, 'Kampf übernimmt exakt den Namen der sichtbaren Kreatur');
    assert.ok(Game.state.currentMap[target.y][target.x] !== 'M', 'Besiegte/gestartete Kreatur verschwindet vom Feld');
    assert.equal(Game.state.sectorMonsters[`${highSector.sx},${highSector.sy}`].length, initialCount - 1);
  } finally {
    dom.window.close();
  }
});

test('Kreaturen bewegen sich selbstständig, erhalten den Untergrund und verfolgen Spieler in Sichtlinie', () => {
  const { window: w, dom } = loadBundle(BUNDLE_PATH);
  try {
    const { Game, SectorCreatures } = w;
    makeFreshState(w, { lvl: 4, sector: { x: 2, y: 2 } });
    const map = Array.from({ length: 50 }, () => Array(50).fill('.'));
    map[20][22] = '"';
    map[20][23] = 'h';
    map[20][24] = '"';
    Game.state.currentMap = map;
    Game.state.player = { x: 25, y: 25, rot: 0 };
    Game.state.monsters = [{
      uid: 'cre_test_patrol',
      id: 'wildDog',
      name: 'Wilder Hund',
      level: 3,
      hp: 30,
      maxHp: 30,
      dmg: 6,
      loot: 8,
      aggroRange: 5,
      movePeriod: 1,
      x: 20,
      y: 20,
      underTile: '"',
      rot: Math.PI / 2,
      alerted: false
    }];
    map[20][20] = 'M';

    // 1) Patrouillen-Schritt bei freiem Feld erhält underTile ('"')
    const origRand = w.Math.random;
    w.Math.random = () => 0.1;
    try {
      const moved = SectorCreatures.stepCreatures(Game, 'live');
      assert.equal(moved, true, 'Patrouillierende Kreatur bewegt sich selbstständig');
    } finally {
      w.Math.random = origRand;
    }
    const cre = Game.state.monsters[0];
    assert.ok(cre.x !== 20 || cre.y !== 20, 'Koordinaten in state.monsters aktualisiert');
    assert.equal(map[20][20], '"', 'Ursprünglicher Untergrund (Gras) wurde beim Weiterlaufen wiederhergestellt');
    assert.equal(map[cre.y][cre.x], 'M', 'Karten-Tile M wanderte mit der Kreatur');

    // 2) Sichtlinien-Verfolgung: Kreatur in Aggro-Reichweite rückt auf den Spieler zu und greift auf Zugkontakt an
    map[cre.y][cre.x] = cre.underTile || '.';
    cre.x = 23; cre.y = 25; cre.underTile = 'h';
    map[25][23] = 'M';
    let ambushEnemy = null;
    w.Combat = { ...(w.Combat || {}), start: (e) => { ambushEnemy = e; } };

    SectorCreatures.stepCreatures(Game, 'turn');
    assert.equal(cre.alerted, true, 'Kreatur erkennt Spieler in Sichtlinie und wird alarmiert');
    assert.equal(cre.x, 24, 'Alarmierte Kreatur läuft zielstrebig Richtung Spieler');
    assert.equal(map[25][23], 'h', 'Hügel-Untergrund bleibt beim Betreten und Verlassen erhalten');

    // Nächster Turn-Schritt aus Distanz 1 löst den Angriff aus
    SectorCreatures.stepCreatures(Game, 'turn');
    assert.ok(ambushEnemy && ambushEnemy.uid === 'cre_test_patrol', 'Direkt angrenzende verfolgende Kreatur greift im Zug an');
    assert.equal(map[25][24], '.', 'Feld nach Angriffsstart wieder frei');
  } finally {
    dom.window.close();
  }
});

test('2D-Renderer: Lichtkegel & Sichtfeld zeigen Kreaturen unverdeckt bei Nacht und Baumüberdeckung, aber niemals hinter Wänden', () => {
  const { window: w, dom } = loadBundle(BUNDLE_PATH);
  try {
    const { Game, ExploredCodec } = w;
    const map = Array.from({ length: 50 }, () => Array(50).fill('.'));
    map[22][25] = 'M'; // Direkt nördlich im Blickfeld & Lichtkegel (rot=0 -> Nord)
    map[22][24] = '.';
    map[25][28] = 'M'; // Kreatur im Osten mit Baum südlich darunter
    map[26][28] = 't'; // Baum direkt südlich der Ost-Kreatur (nicht zwischen Spieler & Kreatur)
    map[25][27] = '.';
    map[25][23] = '#'; // Wand blockiert Sicht nach Westen
    map[25][21] = 'M'; // Monster hinter der West-Wand (darf nie gezeichnet werden)

    const grid = new Array(50 * 50).fill(' ');
    grid[22 * 50 + 25] = 'M';
    grid[25 * 50 + 28] = 'M';
    grid[25 * 50 + 21] = 'M';

    const ctx = createMockCtx();
    Game.ctx = ctx;
    Game.camera = { x: 520, y: 520 };
    Game.cacheCanvas = { width: 1500, height: 1500 };
    Game.state = {
      view: 'map',
      sector: { x: 4, y: 4 },
      player: { x: 25, y: 25, rot: 0 },
      currentMap: map,
      explored: { 's:4,4': ExploredCodec.encodeGrid(grid) },
      monsters: [
        { uid: 'm_north', id: 'deathclaw', name: 'Todeskralle', level: 8, x: 25, y: 22, alerted: true },
        { uid: 'm_east', id: 'yaoGuai', name: 'Yao Guai', level: 6, x: 28, y: 25, alerted: false },
        { uid: 'm_hidden', id: 'ghoul', name: 'Ghul', level: 3, x: 21, y: 25, alerted: false }
      ],
      dungeonLevel: 0,
      lvl: 5,
      hp: 100,
      maxHp: 100,
      rads: 0,
      worldMinutes: 23 * 60 // Nacht -> darkness = 0.85
    };

    const monsterCalls = [];
    const origDrawMonster = Game.drawMonster.bind(Game);
    Game.drawMonster = (c, mx, my, t, opts) => {
      monsterCalls.push({ mx, my, opts: opts || null });
      return origDrawMonster(c, mx, my, t, opts);
    };

    Game.draw();

    // Monster hinter Wand darf nicht gezeichnet werden
    assert.equal(monsterCalls.some(c => c.mx === 21 && c.my === 25), false, 'Verdecktes Monster hinter Wand bleibt unsichtbar');
    // Monster im Lichtkegel wurde zuerst normal UND danach im Nacht-Lichtkegel-Pass klar gezeichnet
    const litPass = monsterCalls.find(c => c.mx === 25 && c.my === 22 && c.opts && c.opts.litInDarkness === true);
    assert.ok(litPass && litPass.opts.inBeam === true, 'Kreatur im Nacht-Taschenlampenkegel wird über der Dunkelheit klar gezeichnet');

    // Auch am Tag überlagert Baum südlich der Kreatur das Badge nicht (revealBadgeOnly)
    monsterCalls.length = 0;
    Game.state.worldMinutes = 12 * 60; // Mittag -> darkness = 0
    Game.draw();
    const treeBadgePass = monsterCalls.find(c => c.mx === 28 && c.my === 25 && c.opts && c.opts.revealBadgeOnly === true);
    assert.ok(treeBadgePass, 'Baum südlich einer sichtbaren Kreatur legt Sicht-Badge frei');

    // Radar zeigt sichtbare Kreaturen (25,22) & (28,25), nicht aber die hinter der Wand (21,25)
    ctx._calls.length = 0;
    Game.drawSectorRadar(ctx, 800, 600, 1000);
    const redDots = ctx._calls.filter(c => c.op === 'fillRect' && c.fillStyle === '#ef4444');
    assert.equal(redDots.length, 2, 'Radar markiert genau die 2 sichtbaren Kreaturen und versteckt das Monster hinter der Wand');
  } finally {
    dom.window.close();
  }
});

test('3D-Engine: hashMapStrings ignoriert Kreaturenbewegung, In-Place-Update und Nacht-Lichtkegel', () => {
  const { window: w, dom } = loadBundle(BUNDLE_PATH);
  try {
    w.eval(readFileSync(WORLD3D_PATH, 'utf8'));
    const Engine = w.World3DEngine;
    const THREE = Engine.raycaster.constructor;
    const { Game, ExploredCodec } = w;

    const map = Array.from({ length: 50 }, () => Array(50).fill('.'));
    map[23][25] = 'M';
    const grid = new Array(50 * 50).fill('.');
    Game.state = {
      view: 'map',
      worldSeed: 99,
      sector: { x: 4, y: 4 },
      currentBiome: 'forest',
      currentMap: map,
      player: { x: 25, y: 25, rot: 0 },
      equip: {},
      explored: { 's:4,4': ExploredCodec.encodeGrid(grid) },
      monsters: [{ uid: 'cre_3d_1', id: 'yaoGuai', name: 'Yao Guai', level: 6, x: 25, y: 23, rot: 0, alerted: true }],
      dungeonLevel: 0,
      worldMinutes: 23 * 60
    };

    const fakeGroup = () => {
      const ch = [];
      return {
        children: ch,
        add(o) { ch.push(o); },
        remove(o) { const i = ch.indexOf(o); if (i >= 0) ch.splice(i, 1); }
      };
    };
    Engine._ensureSharedAssets();
    Engine.staticGroup = fakeGroup();
    Engine.dynamicGroup = fakeGroup();
    Engine.fxGroup = fakeGroup();
    Engine.scene = { background: null, fog: { color: { copy() {} } } };
    Engine.ambientLight = { intensity: 1 };
    Engine.sunLight = { intensity: 1 };
    Engine.flashlight = { intensity: 0, position: { set() {} } };
    Engine.flashTarget = { position: { set() {} }, updateMatrixWorld() {} };
    Engine.flashConeMesh = { visible: false, position: { set() {} }, rotation: { y: 0 } };
    Engine.camera = { position: { set() {} }, lookAt() {} };
    Engine.container = w.document.createElement('div');
    w.document.body.appendChild(Engine.container);
    Engine.renderer = { render() {}, setSize() {}, dispose() {}, domElement: w.document.createElement('canvas') };
    Engine.mounted = true;

    Engine.sync(Game, { x: 25, y: 25 }, 0.96, { kind: 'clear', label: 'KLAR' });
    assert.equal(Engine.entityCache.monsters.length, 1, '3D-Szene rendert sichtbare Sektor-Kreatur');
    assert.ok(Engine.entityCache.monsters[0].sightPip, '3D-Kreatur besitzt Sicht-Indikator (sightPip) gegen Verdeckung');
    assert.equal(Engine.flashConeMesh.visible, true, '3D-Taschenlampenkegel ist nachts sichtbar');

    const staticCountBefore = Engine.staticGroup.children.length;
    const prevStaticSig = Engine.lastStaticSig;
    const prevMonsterGroup = Engine.entityCache.monsters[0].group;

    // Kreatur bewegt sich um 1 Feld weiter: weder staticGroup noch dynamicGroup werden neu gebaut!
    map[23][25] = '.';
    map[22][25] = 'M';
    Game.state.monsters[0].y = 22;
    Engine.sync(Game, { x: 25, y: 25 }, 0.96, { kind: 'clear', label: 'KLAR' });

    assert.equal(Engine.lastStaticSig, prevStaticSig, 'Statische 3D-Geometrie-Signatur ändert sich nicht durch Kreaturenbewegung');
    assert.equal(Engine.staticGroup.children.length, staticCountBefore, 'Statische 3D-Szene wird nicht neu aufgebaut');
    assert.equal(Engine.entityCache.monsters[0].group, prevMonsterGroup, '3D-Kreatur aktualisiert Zielposition flackerfrei in-place');
    assert.ok(Engine.entityCache.monsters[0].targetZ < -2, 'Ziel-Z wurde auf neues Feld (y=22) aktualisiert');
  } finally {
    dom.window.close();
  }
});
