import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_JS = join(ROOT, 'app.js');

function bootGame(name = 'CinemaTester') {
  const { window, dom } = loadBundle(APP_JS);
  window.localStorage.clear();
  window.Game.initCanvas = () => {};
  window.Game.initCache = () => {};
  window.Game.renderStaticMap = () => {};
  window.Game.drawMap = () => {};
  window.Game.saveGame = () => {};
  window.UI.log = () => {};
  window.UI.drawVaultBoy = () => {};
  if (!window.document.getElementById('view-container')) {
    const vc = window.document.createElement('div');
    vc.id = 'view-container';
    window.document.body.appendChild(vc);
  }
  if (!window.UI.els) window.UI.els = {};
  window.UI.els.view = window.document.getElementById('view-container');
  window.Game.init(null, null, 0, name);
  return { window, dom, Game: window.Game, UI: window.UI };
}

const flush = () => new Promise(r => setTimeout(r, 30));

test('v15.81: StoryCinema (8 Cutscenes, Assets/Audio auf Platte, Beats, Skip & Kino-Archiv)', async () => {
  const { window, dom, Game, UI } = bootGame('CinemaHero');
  try {
    const sc = window.StoryCinema;
    assert.ok(sc, 'StoryCinema geladen');
    assert.equal(sc.SCENE_ORDER.length, 8, '8 Kampagnen-Cutscenes definiert');

    // Alle Szenen-Artworks & MP3-Sprachausgaben existieren physisch
    for (const id of sc.SCENE_ORDER) {
      const def = sc.SCENES[id];
      assert.ok(existsSync(join(ROOT, def.image)), `Bild fehlt: ${def.image}`);
      assert.ok(existsSync(join(ROOT, def.audio)), `Sprachdatei fehlt: ${def.audio}`);
    }

    // Cutscene abspielen, Beats weiterschalten & per Skip beenden
    let doneCalled = false;
    UI.playStoryCutscene('intro', {
      instantText: true,
      noAutoAdvance: true,
      onDone: () => { doneCalled = true; }
    });
    const ov = window.document.getElementById('story-cutscene-overlay');
    assert.ok(ov, '#story-cutscene-overlay gerendert');
    assert.ok(ov.textContent.includes('SZENE 1 / 3'));

    window.document.getElementById('btn-cinema-next').click();
    assert.ok(ov.textContent.includes('SZENE 2 / 3'), 'Beat-Fortschritt auf Szene 2/3');

    window.document.getElementById('btn-cinema-skip').click();
    assert.equal(doneCalled, true, 'onDone nach Überspringen ausgelöst');
    assert.equal(window.document.getElementById('story-cutscene-overlay'), null, 'Overlay sauber entfernt');
    assert.equal(Game.state._seenStoryCutscenes.intro, true, 'Intro als gesehen markiert');

    // Kino-Archiv öffnen & im Questlog-Banner prüfen
    UI.openStoryCinemaArchive();
    const arch = window.document.getElementById('story-cinema-archive');
    assert.ok(arch && arch.textContent.includes('KAMPAGNEN-KINO'), 'Kino-Archiv gerendert');
    UI.leaveDialog();

    const ql = window.document.createElement('div');
    ql.id = 'quest-list';
    window.document.body.appendChild(ql);
    UI.renderQuests();
    assert.ok(window.document.getElementById('btn-story-cinema-archive'), 'Kino-Button im Kampagnen-Banner');
  } finally {
    await flush();
    dom.window.close();
  }
});

test('v15.81: StoryDialogues (6 NPCs, Portraits, SPECIAL-Skillchecks, Stadt/Vault/Geisterstadt & KRONOS)', async () => {
  const { window, dom, Game, UI } = bootGame('DialogueDiplomat');
  try {
    const sd = window.StoryDialogues;
    assert.ok(sd, 'StoryDialogues geladen');
    for (const npc of Object.values(sd.NPCS)) {
      assert.ok(existsSync(join(ROOT, npc.portrait)), `Portrait fehlt: ${npc.portrait}`);
      for (const opt of npc.options || []) {
        for (const it of (opt.rewards?.items || [])) {
          assert.ok(Game.items[it.id], `Ungültige Belohnungs-Item-ID ${it.id} bei ${npc.id}.${opt.id}`);
        }
      }
    }

    // Skillcheck-Logik: INT 3 scheitert, INT 8 besteht einmalig mit Belohnung
    Game.state.stats.INT = 3;
    const failRes = sd.chooseOption(Game, 'vance', 'vance_evak');
    assert.equal(failRes.success, false, 'INT 3 scheitert am INT-6-Check');

    Game.state.stats.INT = 8;
    const capsBefore = Game.state.caps;
    const okRes = sd.chooseOption(Game, 'vance', 'vance_evak');
    assert.equal(okRes.success, true, 'INT 8 besteht INT-6-Check');
    assert.equal(Game.state.caps, capsBefore + 60, 'Skillcheck-Kronkorken vergeben');
    assert.ok(Game.state.notebook.some(n => n.id === 'lore_vance_bloodline'), 'Lore-Notiz eingetragen');

    const repeatRes = sd.chooseOption(Game, 'vance', 'vance_evak');
    assert.equal(repeatRes.alreadyDone, true, 'Belohnung nicht doppelt auszahlbar');

    // UI-Einstiege: Vault 101 (#btn-vault-vance), Stadt (#btn-city-story-npc), Geisterstadt (Echo)
    UI._showVaultMenuInternal();
    assert.ok(window.document.getElementById('btn-vault-vance'), 'Vance-Dialog im Vault-101-Menü');
    UI.leaveDialog();

    UI.renderCity('steel_citadel');
    const cityBtn = window.document.getElementById('btn-city-story-npc');
    assert.ok(cityBtn && cityBtn.textContent.includes('PALADIN VOSS'), 'Paladin Voss in Stahl-Zitadelle sichtbar');
    cityBtn.click();
    assert.ok(window.document.getElementById('story-dialogue-overlay')?.textContent.includes('PALADIN VOSS'));
    UI.leaveDialog();

    UI.renderGhostCity();
    assert.ok(window.document.getElementById('view-container').textContent.includes('ECHO'), 'Echo-Dialog in Geisterstadt sichtbar');

    // KRONOS Pre-Boss-Konfrontation + Schwächungs-Flag
    Game.state.dungeonType = 'overlord';
    Game.state._kronosConfronted = false;
    window.DungeonBosses.start();
    assert.equal(Game.state._kronosConfronted, true, 'KRONOS-Konfrontation geöffnet');
    assert.ok(window.document.getElementById('story-dialogue-overlay')?.textContent.includes('WÄCHTER KRONOS'));
    const kRes = sd.chooseOption(Game, 'kronos', 'kronos_paradox');
    assert.equal(kRes.success, true, 'INT-8-Paradoxon schwächt KRONOS');
    UI.leaveDialog();

    // Vergleich geschwächter KRONOS-Start
    window.Combat.start = (enemy) => { window._lastKronos = enemy; };
    window.DungeonBosses.start();
    assert.ok(window._lastKronos && window._lastKronos.name.includes('KRONOS'), 'KRONOS-Bosskampf startet nach Konfrontation');
  } finally {
    await flush();
    dom.window.close();
  }
});
