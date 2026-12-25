import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP = join(ROOT, 'app.js');

function setupGame() {
  const dom = loadBundle(APP);
  const w = dom.window;
  w.localStorage.clear();
  w.document.body.innerHTML = '<div id="view-container"></div><div id="hud-quickbar"></div><div id="camp-status-box"></div><div id="camp-main-actions"></div>';
  w.Game.initCanvas = () => {};
  w.Game.initCache = () => {};
  w.Game.renderStaticMap = () => {};
  w.Game.draw = () => {};
  w.Game.saveGame = () => {};
  w.UI.log = () => {};
  w.UI.showToast = () => {};
  w.UI.update = () => {};
  w.Game.init(null, null, 0, 'Tester', { hardcoreMode: false });
  w.Game.state.view = 'map';
  w.Game.state.inDialog = false;
  w.Game.state.lvl = 6;
  w.Game.state.caps = 500;
  return { w, dom };
}

test('v15.70 Biome: glassed_crater & flooded_valley erzeugen deterministische Sektoren, Kanäle/Stege & Zonennamen', () => {
  const { w, dom } = setupGame();
  try {
    const WG = w.WorldGen;
    w.Game.state.worldSeed = 424242;
    w.Game.worldData = {};
    WG.setSeed(424242);

    let craterSec = null;
    let valleySec = null;
    for (let sy = 0; sy < 10; sy++) {
      for (let sx = 0; sx < 10; sx++) {
        const b = WG.getSectorBiome(sx, sy);
        if (b === 'glassed_crater' && !craterSec) craterSec = { x: sx, y: sy };
        if (b === 'flooded_valley' && !valleySec) valleySec = { x: sx, y: sy };
      }
    }
    assert.ok(craterSec, 'glassed_crater muss auf Seed 424242 vorkommen');
    assert.ok(valleySec, 'flooded_valley muss auf Seed 424242 vorkommen');

    const valleyMap = WG.createSector(50, 50, valleySec.x, valleySec.y);
    let waterCount = 0;
    let bridgeCount = 0;
    for (let y = 0; y < 50; y++) {
      for (let x = 0; x < 50; x++) {
        if (valleyMap[y][x] === '~') waterCount++;
        if (valleyMap[y][x] === '+') bridgeCount++;
      }
    }
    assert.ok(waterCount >= 20, `flooded_valley braucht geflutete Kanäle (~), gefunden: ${waterCount}`);
    assert.ok(bridgeCount >= 6, `flooded_valley braucht Industrie-Stege (+), gefunden: ${bridgeCount}`);

    w.Game.loadSector(craterSec.x, craterSec.y);
    assert.equal(w.Game.state.currentBiome, 'glassed_crater');
    assert.match(w.Game.state.zone, /^Verglaste Krater-Zone/);
    assert.equal(w.TerrainSystem.getVatsHorizonSpec(w.Game.state).accent, '#f59e0b');

    w.Game.loadSector(valleySec.x, valleySec.y);
    assert.equal(w.Game.state.currentBiome, 'flooded_valley');
    assert.match(w.Game.state.zone, /^Überflutetes Industrie-Tal/);
    assert.equal(w.TerrainSystem.getVatsHorizonSpec(w.Game.state).accent, '#38bdf8');
  } finally {
    dom.window.close();
  }
});

test('v15.70 Monster & Wetter: rustMutant (V.A.T.S./Artwork/Pool), RAD-Wolken & Hitzewellen', () => {
  const { w, dom } = setupGame();
  try {
    const { Game, VatsSystem, UI, WorldWeather } = w;
    const SectorCreatures = w.eval('SectorCreatures');
    assert.ok(Game.monsters.rustMutant, 'rustMutant existiert im Katalog');
    assert.equal(UI.monsterArtworkPath({ id: 'rustMutant', name: 'Rost-Mutant' }), 'assets/monsters/rustMutant.jpg');
    assert.ok(existsSync(join(ROOT, 'assets/monsters/rustMutant.jpg')), 'rustMutant.jpg existiert im Assets-Ordner');

    const parts = VatsSystem.getBodyParts({ id: 'rustMutant', name: 'Rost-Mutant' });
    assert.ok(parts.length >= 4 && parts.length <= 5, 'rustMutant hat 4-5 V.A.T.S.-Körperteile');
    assert.ok(parts.some(p => p.key === 'weak'), 'rustMutant besitzt eine Tank-Schwachstelle');

    const valleyPool = SectorCreatures.buildPool(Game, { biome: 'flooded_valley', dungeonLevel: 0, sx: 9, sy: 9 }).pool;
    const craterPool = SectorCreatures.buildPool(Game, { biome: 'glassed_crater', dungeonLevel: 0, sx: 9, sy: 9 }).pool;
    assert.ok(valleyPool.some(m => m.name === 'Rost-Mutant'), 'rustMutant spawnt in flooded_valley');
    assert.ok(craterPool.some(m => m.name === 'Rost-Mutant'), 'rustMutant spawnt in glassed_crater');

    assert.equal(Game.radWolkenZahlFuerBiom('glassed_crater'), 4);
    assert.equal(Game.radWolkenZahlFuerBiom('flooded_valley'), 2);

    Game.state.dungeonLevel = 0;
    Game.state.inCity = false;
    Game.state.zone = 'Verglaste Krater-Zone (5,5)';
    Game.state.weather = { kind: 'heatwave', turnsLeft: 10 };
    const fx = WorldWeather.getTacticalEffects(Game.state);
    assert.equal(fx.kind, 'heatwave');
    assert.equal(fx.losRadiusMod, -1);
    assert.equal(fx.hitMod, -3);
    assert.equal(fx.energyDmgMult, 1.15);
  } finally {
    dom.window.close();
  }
});

test('v15.70 Mehrstufige Umgebungsrätsel: Generator->Tresor, Schleuse->Depot & Funk-Peilung / UV-Scanner', () => {
  const { w, dom } = setupGame();
  try {
    const { Game, TerrainSystem, FlashlightSystem } = w;
    Game.state.dungeonLevel = 0;
    Game.state.sector = { x: 6, y: 6 };
    Game.state.currentBiome = 'flooded_valley';
    Game.state.currentMap = Array.from({ length: 50 }, () => Array(50).fill('.'));
    Game.state.currentMap[18][19] = '~';
    Game.state.currentMap[18][21] = '~';
    Game.state.player = { x: 25, y: 25 };
    Game.state.rads = 25;
    Game.state.sectorPuzzleFlags = {};
    Game.state.sectorTerrainEvents = {
      '6,6': [
        { id: 'pgen_6,6', type: 'power_generator', x: 10, y: 10, linkId: 'ecache_6,6', triggered: false },
        { id: 'ecache_6,6', type: 'energy_cache', x: 12, y: 12, linkId: 'pgen_6,6', triggered: false },
        { id: 'svalve_6,6', type: 'sluice_valve', x: 15, y: 15, linkId: 'sdepot_6,6', triggered: false },
        { id: 'sdepot_6,6', type: 'sluice_depot', x: 20, y: 18, linkId: 'svalve_6,6', triggered: false },
        { id: 'srelay_6,6', type: 'signal_relay', x: 22, y: 22, linkId: 'scache_6,6', triggered: false },
        { id: 'scache_6,6', type: 'signal_cache', x: 30, y: 30, linkId: 'srelay_6,6', hidden: true, triggered: false }
      ]
    };

    // 1. Energie-Tresor vor Generator gesperrt, danach offen
    assert.equal(TerrainSystem.triggerEventAt(Game, 12, 12), false, 'Energie-Tresor ohne Generator gesperrt');
    assert.equal(TerrainSystem.triggerEventAt(Game, 10, 10), true, 'Notstrom-Generator aktiviert');
    assert.equal(TerrainSystem.triggerEventAt(Game, 12, 12), true, 'Energie-Tresor nach Generator geöffnet');
    assert.ok(Game.state.inventory.some(i => i.id === 'ammo_cell'), 'Energie-Tresor liefert Energiezellen');

    // 2. Schleusen-Depot vor Ventil gesperrt (+RAD), Ventil legt Wasser trocken, dann Depot offen
    assert.equal(TerrainSystem.triggerEventAt(Game, 20, 18), false, 'Schleusen-Depot ohne Ventil gesperrt');
    const radsAfterSplash = Game.state.rads;
    assert.ok(radsAfterSplash > 25, `Überflutetes Depot verursacht +RAD (jetzt ${radsAfterSplash})`);
    assert.equal(TerrainSystem.triggerEventAt(Game, 15, 15), true, 'Schleusenventil umgelegt');
    assert.equal(Game.state.currentMap[18][19], '+', 'Umliegendes Wasser per Steg (+) begehbar gemacht');
    assert.equal(Game.state.rads, radsAfterSplash - 12, 'Schleusenventil senkt RAD um 12');
    assert.equal(TerrainSystem.triggerEventAt(Game, 20, 18), true, 'Schleusen-Depot nach Trockenlegung geborgen');

    // 3. Signal-Versteck per UV-Scanner (Lampe St. 3+) direkt aufdeckbar & plünderbar
    assert.equal(TerrainSystem.triggerEventAt(Game, 30, 30), false, 'Versteck ohne Peilung/UV noch gesperrt');
    Game.state.flashlightLevel = 3;
    Game.state.player = { x: 28, y: 30 };
    FlashlightSystem.toggleUvScanner(Game.state, Game);
    const scache = TerrainSystem.getSectorEvents(Game.state).find(e => e.id === 'scache_6,6');
    assert.equal(scache.hidden, false, 'UV-Scanner deckt verstecktes Signal-Versteck auf');
    assert.equal(TerrainSystem.triggerEventAt(Game, 30, 30), true, 'Signal-Versteck nach UV-Ortung geöffnet');
  } finally {
    dom.window.close();
  }
});
