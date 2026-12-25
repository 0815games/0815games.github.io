import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const HTML = readFileSync(join(ROOT, 'index.html'), 'utf8');
const BUNDLE = readFileSync(join(ROOT, 'app.js'), 'utf8');
const OVERWORLD_3D = readFileSync(join(ROOT, 'src', 'game', 'world3d', 'overworld_stage.js'), 'utf8');
const UI_INPUT = readFileSync(join(ROOT, 'src', 'ui', 'ui_input.js'), 'utf8');

function createDom() {
  const dom = new JSDOM(HTML.replace(/<script\b[^>]*src="app\.js[^"]*"[^>]*><\/script>/, ''), {
    url: 'https://0815games.github.io/PipBoy3000/',
    runScripts: 'dangerously',
  });
  dom.window.requestAnimationFrame = () => 1;
  dom.window.cancelAnimationFrame = () => {};
  dom.window.eval(BUNDLE);
  return dom;
}

test('v15.66: Biolumineszente Sporen & Wildnis-Lagerfeuer spawnen, skaliert bei Nacht & 3D/Tooltip-Support', () => {
  const dom = createDom();
  try {
    const { window } = dom;
    const { Game, TerrainSystem, WorldWeather } = window;
    const map = Array.from({ length: 30 }, () => Array(30).fill('.'));
    for (let y = 6; y <= 14; y++) {
      map[y][8] = 't';
      map[y][16] = '=';
    }

    const baseState = {
      seed: 4242,
      sector: { x: 5, y: 6 },
      currentBiome: 'forest',
      dungeonLevel: 0,
      player: { x: 10, y: 10 },
      currentMap: map,
      hp: 65,
      maxHp: 100,
      rads: 30,
      caps: 50,
      xp: 0,
      flashlightLevel: 2,
      worldMinutes: 23 * 60, // Nacht (23:00)
      weather: { kind: 'clear' },
      sectorTerrainEvents: {},
      inventory: []
    };

    // Prüfe mehrere Seeds bis Sporen & Lagerfeuer im Sektor erscheinen
    let sporeEv = null;
    let campEv = null;
    for (let sx = 1; sx <= 12 && (!sporeEv || !campEv); sx++) {
      baseState.sector = { x: sx, y: 6 };
      baseState.sectorTerrainEvents = {};
      const evs = TerrainSystem.ensureSectorEvents(baseState);
      if (!sporeEv) sporeEv = evs.find(e => e.type === 'biolum_spores');
      if (!campEv) campEv = evs.find(e => e.type === 'wild_campfire');
    }
    assert.ok(sporeEv, 'biolum_spores sollte in Überlandsektoren spawnen');
    assert.ok(campEv, 'wild_campfire sollte in Überlandsektoren spawnen');
    assert.equal(WorldWeather.isNight(baseState), true);
    assert.equal(TerrainSystem.isNightActive(baseState), true);
    assert.ok(TerrainSystem.getFlashlightScanRadius(baseState) > 4.0);

    // Bei Nacht sind biolum_spores auf Distanz 2 interaktiv (Taschenlampen-Reichweite)
    assert.equal(TerrainSystem.canRemoteInteract(sporeEv, sporeEv.x + 2, sporeEv.y, baseState), true);
    baseState.worldMinutes = 12 * 60; // Tag
    assert.equal(TerrainSystem.canRemoteInteract(sporeEv, sporeEv.x + 2, sporeEv.y, baseState), false);
    baseState.worldMinutes = 23 * 60; // wieder Nacht

    const given = [];
    let xpGained = 0;
    let revealed = null;
    Game.state = baseState;
    Game.items = Game.items || {
      radaway: { name: 'RadAway' },
      nuclear_mat: { name: 'Nukleares Material' },
      rad_antidote_broth: { name: 'Oasen-Kräutertee' }
    };
    Game.safeGiveItem = (id, count) => { given.push({ id, count }); return true; };
    Game.gainExp = (amt) => { xpGained += amt; };
    Game.reveal = (x, y, r) => { revealed = { x, y, r }; };
    Game.saveGame = () => {};
    Game.spawnParticle = () => {};

    // Sporen bei Nacht ernten -> RadAway + Nukleares Material + 14 KK + 18 XP
    assert.equal(TerrainSystem.triggerEventAt(Game, sporeEv.x, sporeEv.y), true);
    assert.equal(sporeEv.triggered, true);
    assert.ok(given.some(g => g.id === 'radaway'), 'Sporen liefern bei Nacht RadAway');
    assert.ok(given.some(g => g.id === 'nuclear_mat'), 'Sporen liefern bei Nacht zusätzliches Nukleares Material');
    assert.equal(baseState.caps, 64);
    assert.equal(xpGained, 18);

    // Wildnis-Lagerfeuer auslösen -> +18 TP, -15 RAD, Oasen-Kräutertee, Reveal & +12 XP
    assert.equal(TerrainSystem.triggerEventAt(Game, campEv.x, campEv.y), true);
    assert.equal(campEv.triggered, true);
    assert.equal(baseState.hp, 83);
    assert.equal(baseState.rads, 15);
    assert.ok(given.some(g => g.id === 'rad_antidote_broth'), 'Lagerfeuer teilt Oasen-Kräutertee');
    assert.ok(revealed && revealed.r === 9, 'Lagerfeuer deckt die nähere Sektor-Umgebung auf');
    assert.equal(xpGained, 30);

    // UI-Tooltips & 3D-Overworld unterstützen beide neuen Ökologie-Objekte
    assert.match(UI_INPUT, /biolum_spores:\s*'[^']*Biolumineszente Sporen/);
    assert.match(UI_INPUT, /wild_campfire:\s*'[^']*Wildnis-Lagerfeuer/);
    assert.match(OVERWORLD_3D, /ev\.type === 'biolum_spores'/);
    assert.match(OVERWORLD_3D, /ev\.type === 'wild_campfire'/);
  } finally {
    dom.window.close();
  }
});

test('v15.66: Nachtaktive Mutanten vs. tagaktive Kreaturen im Sektor-Verhalten', () => {
  const dom = createDom();
  try {
    const { window } = dom;
    const { SectorCreatures } = window;
    const map = Array.from({ length: 30 }, () => Array(30).fill('.'));
    map[10][15] = 'M';
    map[15][10] = 'M';

    const nocturnal = {
      uid: 'm_night',
      id: 'nightstalker',
      name: 'Nachtpirscher',
      x: 15,
      y: 10,
      homeX: 15,
      homeY: 10,
      aggroRange: 4,
      patrolRadius: 6,
      underTile: '.'
    };
    const diurnal = {
      uid: 'm_day',
      id: 'radRoach',
      name: 'Rad-Kakerlake',
      x: 10,
      y: 15,
      homeX: 10,
      homeY: 15,
      aggroRange: 5,
      patrolRadius: 6,
      underTile: '.'
    };

    const nightState = {
      view: 'map',
      dungeonLevel: 0,
      sector: { x: 6, y: 6 },
      worldMinutes: 23 * 60,
      weather: { kind: 'clear' },
      player: { x: 10, y: 10 },
      currentMap: map,
      monsters: [nocturnal, diurnal]
    };
    const fakeGame = {
      state: nightState,
      MAP_W: 30,
      MAP_H: 30,
      checkLineOfSight: () => true
    };

    SectorCreatures.stepCreatures(fakeGame, 'turn');
    // Nachtpirscher: Distanz 5 <= aggroRange (4 + 1 = 5) -> entdeckt Spieler und rückt auf (14,10) vor!
    assert.equal(nocturnal.alerted, true, 'Nachtpirscher wittert bei Nacht auf Distanz 5');
    assert.equal(nocturnal.x, 14, 'Nachtpirscher rückt bei Nacht auf Distanz 5 vor');
    // Rad-Kakerlake: Distanz 5 > aggroRange (5 - 1 = 4) -> verfolgt bei Nacht nicht über 4 Felder hinaus
    assert.notEqual(diurnal.alerted, true, 'Tagaktive Rad-Kakerlake jagt bei Nacht nicht auf Distanz 5');
  } finally {
    dom.window.close();
  }
});
