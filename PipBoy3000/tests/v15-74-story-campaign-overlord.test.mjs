import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_JS = join(ROOT, 'app.js');

function bootGame(name = 'StoryRunner') {
  const { window, dom } = loadBundle(APP_JS);
  window.localStorage.clear();
  window.Game.initCanvas = () => {};
  window.Game.initCache = () => {};
  window.Game.renderStaticMap = () => {};
  window.Game.drawMap = () => {};
  window.Game.saveGame = () => {};
  window.UI.log = () => {};
  window.UI.drawVaultBoy = () => {};
  window.Game.init(null, null, 0, name);
  return { window, dom, Game: window.Game, UI: window.UI, WorldGen: window.WorldGen };
}

test('v15.74: Story-Kampagne Akt 4-5 (Vault-Akte -> Pakt der Drei Städte -> Overlord-Bunker)', () => {
  const { window, dom, Game, UI } = bootGame('StoryRunner');
  try {
    Game.state.lvl = 9;
    Game.state.inDialog = false;
    Game.state.visitedCities = {};
    Game.state._ghostTerminalLvl = 0;
    Game.state.completedQuests.push(
      'q_start', 'q_explore', 'q_backpack', 'q_radio_silence',
      'q_ghost_machine', 'q_dungeon_dive', 'q_ghost_signal'
    );
    Game.checkNewQuests();

    assert.ok(Game.state.activeQuests.some(q => q.id === 'q_story_vault_archive'), 'q_story_vault_archive startet nach q_ghost_signal');
    assert.equal(window.StoryCampaign.isOverlordUnlocked(Game.state), false, 'Overlord-Bunker vor Pakt & Lvl 10 noch versiegelt');

    // Vault 101 Aufseher-Archiv oeffnen
    const okArchive = window.StoryCampaign.accessVaultStoryArchive(Game);
    assert.equal(okArchive, true);
    assert.equal(Game.state._vaultArchiveRead, true);
    assert.ok(Game.state.notebook.some(n => n.id === 'story_vault_dossier'), 'EVAK-Akte im Notizbuch gespeichert');
    assert.ok(Game.state.completedQuests.includes('q_story_vault_archive'), 'q_story_vault_archive abgeschlossen');
    assert.ok(Game.state.activeQuests.some(q => q.id === 'q_story_tri_city_accord'), 'q_story_tri_city_accord freigeschaltet');

    // Pakt der Drei Staedte: alle 3 Staedte + Geisterstadt-Terminal
    for (const cid of ['rusty_springs', 'new_arroyo', 'steel_citadel']) {
      Game.enterCity(cid);
    }
    assert.ok(!Game.state.completedQuests.includes('q_story_tri_city_accord'), 'Ohne Geisterstadt-Terminal noch 3/4');
    Game.updateQuestProgress('ghost_action', 'terminal', 1);

    assert.ok(Game.state.completedQuests.includes('q_story_tri_city_accord'), 'q_story_tri_city_accord nach 3 Staedten + Terminal fertig');
    assert.ok(Game.state.activeQuests.some(q => q.id === 'q_overlord_breach'), 'Finale q_overlord_breach startet');
    assert.equal(window.StoryCampaign.isOverlordUnlocked(Game.state), true, 'Overlord-Bunker nun freigeschaltet');

    // Quest-Banner im UI zeigt Story-Kampagne
    if (!window.document.getElementById('quest-list')) {
      const ql = window.document.createElement('div');
      ql.id = 'quest-list';
      window.document.body.appendChild(ql);
    }
    UI.renderQuests();
    const banner = window.document.getElementById('story-campaign-banner');
    assert.ok(banner && banner.textContent.includes('STORY-KAMPAGNE'), 'Story-Banner im Quest-Tab sichtbar');

    // Vault-101-Menü enthält Aufseher-Archiv-Button
    UI._showVaultMenuInternal();
    assert.ok(window.document.body.textContent.includes('AUFSEHER-ARCHIV'), 'Vault-101-Menü zeigt Aufseher-Archiv-Button');
    UI.leaveDialog();
  } finally {
    dom.window.close();
  }
});

test('v15.74: Overlord-Bunker Sektor [Q], 3-Ebenen-Layout, Wächter KRONOS & 3 Enden', () => {
  const { window, dom, Game, UI, WorldGen } = bootGame('OverlordTester');
  try {
    Game.state.lvl = 8;
    // Vor Pakt & Lvl 10 blockiert der Overlord-Bunker den Zutritt
    assert.equal(window.StoryCampaign.onEnterOverlordTile(Game), false, 'Versiegelter Overlord-Bunker verweigert Eintritt');

    Game.state.lvl = 9;
    Game.state.completedQuests.push('q_story_tri_city_accord');
    Game.checkNewQuests();

    const ov = WorldGen.locations.overlord;
    assert.ok(ov && Number.isFinite(ov.x) && Number.isFinite(ov.y), 'WorldGen.locations.overlord existiert');
    const others = [WorldGen.locations.vault, WorldGen.locations.city, WorldGen.locations.ghostTown, WorldGen.locations.oasis, WorldGen.locations.citadel];
    assert.ok(!others.some(l => l.x === ov.x && l.y === ov.y), 'Overlord-Bunker liegt in eigenem Sektor');

    const sectorMap = WorldGen.createSector(50, 50, ov.x, ov.y);
    assert.equal(sectorMap[21][25], 'Q', 'Sektor-Kern traegt Overlord-Eingang Q');
    const waterTest = Array.from({ length: 50 }, () => Array(50).fill('.'));
    WorldGen.placeWaterSources(waterTest, ov.x, ov.y);
    assert.equal(waterTest.flat().some(t => t === 'b' || t === 'p'), false, 'Keine Wasserstellen im Overlord-Sektor');

    // Alle 3 Dungeon-Ebenen des Overlord-Bunkers begehbar
    for (const lvl of [1, 2, 3]) {
      const d = WorldGen.generateDungeonLayout(50, 50, 'overlord', lvl, 9001 + lvl, 3);
      assert.equal(d.map[49][d.startX], 'E', `Overlord Lvl ${lvl} hat Ausgang E`);
      const seen = new Set([`${d.startX},${d.startY}`]);
      const q = [[d.startX, d.startY]];
      let goalFound = false;
      for (let i = 0; i < q.length; i++) {
        const [cx, cy] = q[i];
        const tile = d.map[cy][cx];
        if ((lvl < 3 && tile === 'v') || (lvl === 3 && tile === 'X')) goalFound = true;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
          const nx = cx + dx, ny = cy + dy, k = `${nx},${ny}`;
          if (nx >= 0 && ny >= 0 && nx < 50 && ny < 50 && !seen.has(k) && d.map[ny][nx] !== '#' && d.map[ny][nx] !== '^') {
            seen.add(k); q.push([nx, ny]);
          }
        }
      }
      assert.equal(goalFound, true, `Overlord Lvl ${lvl} Ziel erreichbar`);
    }

    assert.equal(window.DungeonBosses.overlordConfig.name, 'OVERLORD-WÄCHTER KRONOS');

    // Dungeon betreten & Finale-Wahl fuer Ende A + Ende C testen
    Game.enterDungeon('overlord', 3, 1);
    assert.equal(Game.state.dungeonType, 'overlord');
    assert.ok(Game.state.zone.includes('Overlord-Bunker'));

    const edA = window.StoryCampaign.chooseEnding(Game, 'republic');
    assert.equal(edA.id, 'republic');
    assert.equal(Game.state.campaignCompleted, true);
    assert.equal(Game.state.campaignEnding, 'republic');
    assert.ok(Game.state.completedQuests.includes('q_overlord_breach'), 'q_overlord_breach abgeschlossen');
    assert.ok(Game.state.inventory.some(i => i && i.id === 'unique_overlord_gauss'), 'Overlord-Gaußgewehr ★ vergeben');

    const card = window.WastelandChronicle.formatRunCard(Game.state);
    assert.match(card.summaryLine, /NEUE REPUBLIK/, 'Run-Chronik zeigt gewaehltes Ende');
    assert.equal(window.WastelandChronicle.getBadges(Game.state).length, 12, '12 Abzeichen-Invariante bleibt intakt');

    const edC = window.StoryCampaign.chooseEnding(Game, 'chaos');
    assert.equal(edC.id, 'chaos');
    assert.equal(Object.keys(Game.state.unlockedEndings).length, 2, 'Mehrere Enden sammelbar');

    // UI-Finale-Auswahl zeigt alle 3 Enden
    window.StoryCampaign.onOverlordVaultOpened(Game, 400);
    const txt = window.document.body.textContent;
    assert.ok(txt.includes('ENDE A') && txt.includes('ENDE B') && txt.includes('ENDE C'), 'Schicksals-Konsole zeigt alle 3 Enden');
    const edB = window.StoryCampaign.chooseEnding(Game, 'citadel');
    assert.equal(edB.id, 'citadel');
    assert.equal(Game.state.overlordClearedCount, 3);
    assert.ok(Game.state.inventory.some(i => i && i.id === 'armor_mod_exo_pack'), 'Ende B vergibt Exoskelett-Modul');
    UI.leaveDialog();
  } finally {
    dom.window.close();
  }
});
