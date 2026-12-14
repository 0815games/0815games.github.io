import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (...p) => readFileSync(join(ROOT, ...p), 'utf8');

test('data_monsters.js führt Monsterdaten per Object.assign zusammen statt sie zu überschreiben (B10)', () => {
  const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>', {runScripts: 'outside-only'});
  const w = dom.window;
  w.GameData = { monsters: { customTestMonster: { name: 'Altbestand', hp: 99 } } };
  w.Game = {};
  w.eval(read('src/data', 'data_monsters.js'));
  assert.ok(w.GameData.monsters.customTestMonster, 'vorhandener Monster-Eintrag wurde überschrieben');
  assert.ok(w.GameData.monsters.radRoach, 'Katalogmonster fehlt');
  assert.ok(w.GameData.monsters.sentryBot, 'Neuzugang fehlt');
  dom.window.close();
});

test('Bewegung wird bei offenen hidden-Overlays (Burger-Menü, Handbuch, Spielerliste, POI-Fenster) gesperrt', () => {
  const html = read('shell', 'index.html');
  const dom = new JSDOM(html, {runScripts: 'outside-only', url: 'https://example.test/'});
  const w = dom.window;
  w.eval(read('src/ui', 'ui_core.js'));
  w.eval(`var Game = {
    MAP_W: 50, MAP_H: 50, WORLD_W: 16, WORLD_H: 16,
    state: {
      view: 'map', isGameOver: false, inDialog: false,
      sector: {x: 4, y: 4}, player: {x: 10, y: 10, rot: 0},
      currentMap: Array.from({length: 50}, () => Array(50).fill('.')),
      explored: {}, discoveredPOIs: {}
    },
    saveGame: function() {}
  };`);
  w.eval(read('src/game', 'game_map.js'));

  // Ohne offenes Overlay bewegt sich der Spieler normal.
  assert.equal(w.UI.istBlockierendesOverlayOffen(), false);
  w.Game.move(1, 0);
  assert.equal(w.Game.state.player.x, 11);

  // Offenes Burger-Menü (#main-nav über .hidden) blockiert Bewegung trotz inDialog === false.
  const nav = w.document.getElementById('main-nav');
  nav.classList.remove('hidden');
  nav.style.display = 'flex';
  assert.equal(w.UI.istBlockierendesOverlayOffen(), true);
  w.Game.move(1, 0);
  assert.equal(w.Game.state.player.x, 11, 'Spieler durfte sich bei offenem Burger-Menü nicht bewegen');
  nav.classList.add('hidden');
  nav.style.display = 'none';

  // Offene Spielerliste blockiert Bewegung ebenfalls.
  const pl = w.document.getElementById('player-list-overlay');
  pl.classList.remove('hidden');
  pl.style.display = 'flex';
  assert.equal(w.UI.istBlockierendesOverlayOffen(), true);
  w.Game.move(0, 1);
  assert.equal(w.Game.state.player.y, 10, 'Spieler durfte sich bei offener Spielerliste nicht bewegen');
  pl.classList.add('hidden');
  pl.style.display = 'none';

  // Geschlossene Overlays geben Bewegung wieder frei.
  assert.equal(w.UI.istBlockierendesOverlayOffen(), false);
  w.Game.move(0, 1);
  assert.equal(w.Game.state.player.y, 11);

  dom.window.close();
});

test('explored RLE-Speicherung komprimiert einen Sektor um >90% und erhält Altstände verlustfrei', () => {
  const dom = new JSDOM('<!DOCTYPE html><html><body></body></html>', {runScripts: 'outside-only'});
  const w = dom.window;
  w.eval(`var Game = {
    MAP_W: 50, MAP_H: 50, WORLD_W: 16, WORLD_H: 16,
    worldData: {},
    state: {
      view: 'map', isGameOver: false, inDialog: false,
      sector: {x: 4, y: 4}, player: {x: 25, y: 25, rot: 0},
      currentMap: Array.from({length: 50}, (_, y) => Array.from({length: 50}, (__, x) => (x === 25 && y === 25) ? 'V' : (x % 7 === 0 ? ',' : '.'))),
      explored: {}, discoveredPOIs: {}, visitedSectors: ['4,4']
    },
    saveGame: function() {}
  };`);
  w.eval(read('src/game', 'game_map.js'));

  // Komplette 50x50 Karte aufdecken: Legacy vs. RLE vergleichen.
  const legacyExplored = {};
  for (let y = 0; y < 50; y++) {
    for (let x = 0; x < 50; x++) {
      legacyExplored[`4,4_${x},${y}`] = w.Game.state.currentMap[y][x];
    }
  }
  const legacyBytes = Buffer.byteLength(JSON.stringify(legacyExplored));

  w.Game.state.explored = JSON.parse(JSON.stringify(legacyExplored));
  assert.equal(w.ExploredCodec.compact(w.Game), true);
  const compactBytes = Buffer.byteLength(JSON.stringify(w.Game.state.explored));

  assert.ok(compactBytes < legacyBytes * 0.1, `Kompaktierung zu schwach: ${compactBytes} vs ${legacyBytes}`);
  assert.equal(Object.keys(w.Game.state.explored).length, 1);
  assert.ok(w.Game.state.explored['s:4,4'].startsWith('rle1:'));

  // Verlustfreies Decodieren prüfen.
  const decoded = w.ExploredCodec.decodeGrid(w.Game.state.explored['s:4,4'], 2500);
  for (let y = 0; y < 50; y++) {
    for (let x = 0; x < 50; x++) {
      assert.equal(decoded[y * 50 + x], w.Game.state.currentMap[y][x]);
    }
  }

  // Dungeon-Betreten & Verlassen: sectorExploredCache wird wiederhergestellt und aufgeräumt.
  w.Game.worldData['4,4'] = { biome: 'wasteland', layout: w.Game.state.currentMap };
  w.Game.enterDungeon('tower', 1);
  assert.ok(w.Game.state.sectorExploredCache['s:4,4']);
  w.Game.leaveCity();
  assert.equal(w.Game.state.sectorExploredCache, undefined, 'sectorExploredCache muss nach Verlassen gelöscht werden');
  assert.ok(w.Game.state.explored['s:4,4'], 'Weltkarten-Erkundung muss wiederhergestellt sein');

  dom.window.close();
});

test('Weltkarten-POI-Fenster listet entdeckte Orte, setzt Navigationsziel und schließt per X/ESC', () => {
  const wmHtml = read('templates', 'worldmap.html');
  const dom = new JSDOM(`<!DOCTYPE html><html><body><div id="val-sector-display"></div><div id="nav-pfeil" style="display:none"><canvas width="26" height="26"></canvas><span data-nav-text></span></div>${wmHtml}</body></html>`, {
    runScripts: 'outside-only',
    url: 'https://example.test/',
    pretendToBeVisual: true
  });
  const w = dom.window;
  w.eval(`
    var WorldGen = { locations: { vault: {x: 4, y: 4}, city: {x: 3, y: 3}, ghostTown: {x: 11, y: 9} } };
    var Game = {
      MAP_W: 50, MAP_H: 50, WORLD_W: 16, WORLD_H: 16,
      state: {
        view: 'worldmap',
        sector: {x: 4, y: 4},
        player: {x: 20, y: 20},
        camp: {sector: {x: 6, y: 7}, x: 12, y: 14},
        discoveredPOIs: { '3,3': ['C'], '8,5': ['K'], '2,6': ['S'] },
        explored: {}, nav: null
      },
      saveGame: function() {}
    };
  `);
  w.eval(read('src/ui', 'ui_core.js'));
  w.eval(read('src/ui', 'ui_navigation.js'));
  w.eval(read('src/ui', 'ui_render_overlays.js'));
  w.eval(read('src/ui', 'ui_overlay_scenes.js'));
  w.eval(read('src/ui', 'ui_view_world.js'));
  w.eval(read('src/ui', 'ui_input.js'));

  const pois = w.UI.collectWorldPois();
  assert.ok(pois.some(p => p.type === 'V' && p.x === 4 && p.y === 4));
  assert.ok(pois.some(p => p.type === 'C' && p.x === 3 && p.y === 3));
  assert.ok(pois.some(p => p.type === 'CAMP' && p.x === 6 && p.y === 7));
  assert.ok(pois.some(p => p.type === 'K' && p.x === 8 && p.y === 5));

  // Treffer-Prüfung auf Vault-Symbol bei scale=3, offset=0: (4*50+25)*3 = 675
  w.UI.mapState.scale = 3;
  w.UI.mapState.offsetX = 0;
  w.UI.mapState.offsetY = 0;
  const hit = w.UI.hitTestWorldPoi(675, 675);
  assert.ok(hit && hit.type === 'V', 'Klick auf Vault-POI nicht erkannt');

  // POI-Fenster öffnen und Rusty Springs als Ziel übernehmen
  w.UI.openWorldPoiWindow(hit);
  const ov = w.document.getElementById('worldmap-poi-overlay');
  assert.equal(ov.classList.contains('hidden'), false);
  assert.match(w.document.getElementById('worldmap-poi-list').textContent, /Rusty Springs/);
  assert.match(w.document.getElementById('worldmap-poi-list').textContent, /Funkturm/);

  w.UI.selectWorldPoi(3, 3, 'Rusty Springs');
  assert.deepEqual({x: w.Game.state.nav.x, y: w.Game.state.nav.y}, {x: 3, y: 3});
  assert.equal(ov.classList.contains('hidden'), true);

  // Erneut öffnen und über ESC schließen
  w.UI.openWorldPoiWindow();
  assert.equal(ov.classList.contains('hidden'), false);
  w.document.dispatchEvent(new w.KeyboardEvent('keydown', {key: 'Escape', bubbles: true}));
  assert.equal(ov.classList.contains('hidden'), true);

  dom.window.close();
});
