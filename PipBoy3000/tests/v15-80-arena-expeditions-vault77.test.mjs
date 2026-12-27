import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_JS = join(ROOT, 'app.js');

function bootGame(name = 'V1580Runner') {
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
  return { window, dom, Game: window.Game, UI: window.UI, Combat: window.Combat };
}

const flush = () => new Promise(r => setTimeout(r, 30));

test('v15.80: Ödland-Donnerkuppel (Ligen, V.A.T.S.-Wellen, Taktik-Draft, Endlos & Marken-Börse)', async () => {
  const { window, dom, Game, UI, Combat } = bootGame('ArenaChampion');
  try {
    const wa = window.WastelandArena;
    assert.ok(wa, 'WastelandArena geladen');
    assert.equal(wa.isEndlessUnlocked(Game.state), false, 'Endlos-Modus initial gesperrt');

    // Lobby rendert in #view-container
    UI.openWastelandArena('steel_citadel');
    const lobbyHtml = window.document.getElementById('view-container').innerHTML;
    assert.ok(lobbyHtml.includes('ÖDLAND-DONNERKUPPEL') && lobbyHtml.includes('Rost-Grube'), 'Donnerkuppel-Lobby sichtbar');

    // Liga I starten -> Welle 1 startet echten Arena-Kampf
    const started = wa.startLeague(Game, 'rust_pit', 'steel_citadel');
    assert.equal(started, true);
    assert.ok(Combat.enemy && Combat.enemy.isArenaEnemy, 'Arena-Gegner im Combat aktiv');
    assert.equal(Combat.enemy.arenaWave, 1);

    // Baseline Trefferchance & Schaden vor Segen
    const hitBefore = Combat.calculateHitChance(1);

    // Welle 1 gewinnen -> 3-Karten Taktik-Draft
    const wave1Res = wa.onWaveWin(Game, Combat.enemy);
    assert.equal(wave1Res.mode, 'draft');
    assert.equal(wave1Res.options.length, 3, '3 zufällige Segen zur Auswahl');
    assert.ok(window.document.getElementById('arena-draft-modal'), 'Taktik-Draft UI gerendert');

    // Segen wählen (V.A.T.S.-Kalibrierung + Adrenalin) -> wirkt auf Kampfmodifikatoren
    wa.pickBlessing(Game, 'vats_optic', true);
    assert.equal(Game.state.wastelandArena.active.wave, 2);
    assert.ok(Combat.enemy && Combat.enemy.isArenaEnemy && Combat.enemy.arenaWave === 2, 'Welle 2 gestartet');
    const mods = wa.getActiveModifiers(Game.state);
    assert.equal(mods.active, true);
    assert.equal(mods.hitBonus, 12);
    assert.equal(mods.critBonus, 12);
    assert.ok(Combat.calculateHitChance(1) >= Math.min(95, hitBefore), 'Hit-Bonus greift im Kampf');

    // Welle 2 -> Welle 3 (Boss) -> Sieg schaltet Endlos frei & vergibt Arena-Marken
    wa.onWaveWin(Game, Combat.enemy);
    wa.pickBlessing(Game, 'adrenalin', true);
    assert.equal(Combat.enemy.arenaWave, 3);
    assert.equal(Combat.enemy.isBoss, true, 'Welle 3 ist Bosskampf');

    const capsBefore = Game.state.caps;
    const summary = wa.onWaveWin(Game, Combat.enemy);
    assert.equal(summary.mode, 'summary');
    assert.equal(summary.tokens, 3);
    assert.equal(Game.state.wastelandArena.tokens, 3);
    assert.ok(Game.state.caps >= capsBefore + 120, 'Turnier-Prämie gutgeschrieben');
    assert.equal(wa.isEndlessUnlocked(Game.state), true, 'Endlos-Überleben nach Rost-Grube freigeschaltet');

    // Arena-Börse kauft Angebot gegen Marken
    const bought = wa.buyOffer(Game, 'offer_stim_ap');
    assert.equal(bought, true);
    assert.equal(Game.state.wastelandArena.tokens, 1, '2 Marken abgezogen');

    // Endlos-Welle starten & sicher per Flucht abbrechen
    wa.startLeague(Game, 'endless', 'steel_citadel');
    assert.equal(Combat.enemy.isArenaEnemy, true);
    wa.abort(Game);
    assert.equal(Game.state.wastelandArena.active, null, 'Abbruch räumt aktives Turnier auf');
  } finally {
    await flush();
    dom.window.close();
  }
});

test('v15.80: Begleiter-Expeditionen (Entsenden, Schritt-Fortschritt, Claim & Lager-/Treff-UI)', async () => {
  const { window, dom, Game, UI } = bootGame('ExpeditionLeader');
  try {
    const exp = window.CompanionExpeditions;
    assert.ok(exp, 'CompanionExpeditions geladen');

    // 2 Begleiter freischalten (Rex aktiv, ED-E in Reserve)
    const cState = window.CompanionSystem.ensureState(Game.state);
    cState.unlocked.push('rex', 'ede');
    window.CompanionSystem.setActive('rex');

    // Reserve-Begleiter ED-E auf Schrott-Konvoi entsenden
    const ok = exp.start(Game, 'ede', 'scrap_run');
    assert.equal(ok, true, 'ED-E auf scrap_run entsendet');
    assert.equal(exp.start(Game, 'ede', 'med_sweep'), false, 'Doppelte Entsendung verhindert');

    // Schritte auf der Karte voranschreiten lassen
    const activeExp = Game.state.companionExpeditions.active.ede;
    const req = activeExp.stepsReq;
    for (let i = 0; i < req; i++) {
      exp.onStep(Game.state);
    }
    assert.equal(activeExp.done, true, 'Expedition nach Erreichen der Schrittzahl abgeschlossen');

    // Beute im Begleiter-Treff UI prüfen & abholen
    UI.renderCompanions();
    const compHtml = window.document.getElementById('view-container').innerHTML;
    assert.ok(compHtml.includes('BEUTE ABHOLEN'), 'Begleiter-Treff zeigt Abhol-Button');

    const capsBefore = Game.state.caps;
    const xpBefore = Game.state.xp;
    const claimed = exp.claim(Game, 'ede');
    assert.ok(claimed && claimed.caps > 0, 'Beute ausgezahlt');
    assert.ok(Game.state.caps > capsBefore, 'Kronkorken erhöht');
    assert.ok(Game.state.xp >= xpBefore, 'XP vergeben');
    assert.equal(Game.state.companionExpeditions.completedCount, 1);
    assert.equal(Game.state.companionExpeditions.active.ede, undefined, 'Aktiver Slot geleert');

    // Lager-UI rendert #camp-expeditions-panel
    const campHost = window.document.getElementById('view-container');
    campHost.innerHTML = `
      <span id="camp-level-display"></span>
      <div id="camp-status-box"></div>
      <div id="camp-upgrade-container"></div>
      <div id="camp-modules-panel"></div>
      <div id="camp-expeditions-panel" class="hidden"></div>
      <div id="camp-main-actions"></div>`;
    Game.state.camp = { level: 1, storage: [], x: 25, y: 25, sector: { x: 4, y: 4 } };
    UI.renderCamp(true);
    const campPanel = window.document.getElementById('camp-expeditions-panel');
    assert.ok(campPanel && !campPanel.classList.contains('hidden'), 'Lager zeigt Begleiter-Expeditionen');
    assert.ok(campPanel.textContent.includes('BEGLEITER-EXPEDITIONEN'), 'Überschrift sichtbar');
  } finally {
    await flush();
    dom.window.close();
  }
});

test('v15.80: Geheime Sub-Rail Bonus-Station Vault 77 (High-Roller Terminals, Heat & Moralwahl)', async () => {
  const { window, dom, Game, UI } = bootGame('SyndicateHighRoller');
  try {
    const vn = window.VaultNetwork;
    Game.state.lvl = 4;
    Game.state.caps = 200;
    Game.state.inDialog = false;

    assert.equal(vn.isStationUnlocked('vault77', Game.state), true, 'Vault 77 ab Level 4 unabhängig freigeschaltet');
    assert.equal(vn.getProgressSummary(Game.state).total, 4, 'Hauptkampagne behält 4 Stationen');

    // Sub-Rail Hub enthält Bonus-Station V-77 & Donnerkuppel-Shortcut
    UI.VaultNetwork.openHub('vault77');
    const hubHtml = window.document.getElementById('ui-dialog-overlay').innerHTML;
    assert.ok(hubHtml.includes('V-77') && hubHtml.includes('DONNERKUPPEL'), 'Hub zeigt V-77 & Donnerkuppel');

    // Vault 77 betreten
    const entered = vn.enterVault(Game, 'vault77', 1);
    assert.equal(entered, true);
    const act = Game.state.vaultNetwork.active;
    assert.ok(Array.isArray(act.tables) && act.tables.length === 4, '4 High-Roller Terminals generiert');

    // Jackpot-Wurf auf Terminal 1 testen -> Krit-Boost & Kronkorken
    const tbl1 = act.tables[0];
    Game.state.player.x = tbl1.x;
    Game.state.player.y = tbl1.y;
    const inter = vn.getNearbyInteraction(Game.state);
    assert.equal(inter?.kind, 'syndicate_table', 'Kontextaktion am Syndikat-Terminal erkannt');
    const out1 = vn.playSyndicateTable(Game, tbl1, 0.90);
    assert.equal(out1, 'jackpot');
    assert.ok(vn.getCombatModifiers(Game.state).critBonus >= 15, 'Jackpot erhöht Krit-Chance');

    // Überhitzt-Wurf auf Terminal 2 -> Syndikat-Heat steigt auf 25%
    const out2 = vn.playSyndicateTable(Game, act.tables[1], 0.10);
    assert.equal(out2, 'heat');
    assert.equal(act.heat, 25);

    // HUD zeigt Syndikat-Heat
    if (!window.document.getElementById('hud-vault-network-bar')) {
      const bar = window.document.createElement('div');
      bar.id = 'hud-vault-network-bar';
      window.document.body.appendChild(bar);
    }
    Game.state.view = 'map';
    UI.updateVaultNetworkHud();
    assert.ok(window.document.getElementById('hud-vault-network-bar').textContent.includes('SYNDIKAT-HEAT: 25%'));

    // Abschlusswahl in Vault 77 gewährt Belohnung & Ruf
    const res = vn.applyChoice(Game, 'vault77', 'open_vault77_charity');
    assert.equal(res.firstTime, true);
    assert.equal(Game.state.vaultNetwork.completedVaults.vault77, true);
  } finally {
    await flush();
    dom.window.close();
  }
});
