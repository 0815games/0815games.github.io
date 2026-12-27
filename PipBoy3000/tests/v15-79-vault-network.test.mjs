import { test } from 'node:test';
import assert from 'node:assert/strict';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadBundle } from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP_JS = join(ROOT, 'app.js');

function bootGame(name = 'SubRailRunner') {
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
  return { window, dom, Game: window.Game, UI: window.UI };
}

function twoLayerBfsReachable(pastMap, presentMap, sx, sy, tx, ty) {
  const h = presentMap.length;
  const w = presentMap[0].length;
  const pass = (t) => t && !['#', '^', '~'].includes(t);
  const visited = new Set([`${sx},${sy},present`]);
  const q = [[sx, sy, 'present']];
  let qi = 0;
  while (qi < q.length) {
    const [x, y, ph] = q[qi++];
    if (x === tx && y === ty) return true;
    const grid = ph === 'past' ? pastMap : presentMap;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      if (!pass(grid[ny][nx])) continue;
      const key = `${nx},${ny},${ph}`;
      if (!visited.has(key)) {
        visited.add(key);
        q.push([nx, ny, ph]);
      }
    }
    const other = ph === 'past' ? 'present' : 'past';
    const otherGrid = other === 'past' ? pastMap : presentMap;
    if (pass(otherGrid[y][x])) {
      const key = `${x},${y},${other}`;
      if (!visited.has(key)) {
        visited.add(key);
        q.push([x, y, other]);
      }
    }
  }
  return false;
}

const flush = () => new Promise(r => setTimeout(r, 25));

test('v15.79: Katalog, Icons, Monster-Anatomien, Rezepte & Sub-Rail-Hub-Einstieg', async () => {
  const { window, dom, Game, UI } = bootGame('CatalogCheck');
  try {
    const newItems = [
      'bio_filter', 'spore_grenade', 'chrono_cell',
      'mod_thermal_injector', 'mod_chrono_capacitor', 'armor_mod_stealth_weave',
      'weapon_mycelia_flamer', 'weapon_chrono_repeater', 'weapon_warden_silenced', 'weapon_prime_railgun',
      'armor_vault_officer', 'helmet_chrono_visor'
    ];
    for (const id of newItems) {
      assert.ok(Game.items[id], `Item ${id} existiert im Katalog`);
      assert.ok(window.GameData.itemBilder.includes(id), `Icon ${id} in data_item_icons.js`);
    }

    const newMobs = ['sporeCarrier', 'sporeBrute', 'chronoDrone', 'phaseGhoul', 'vaultGuard', 'primeAutomaton'];
    for (const mid of newMobs) {
      assert.ok(Game.monsters[mid], `Monster ${mid} existiert`);
      assert.ok(Array.isArray(window.VatsSystem.ANATOMIES[mid]) && window.VatsSystem.ANATOMIES[mid].length >= 4, `V.A.T.S.-Anatomie für ${mid}`);
    }

    assert.ok(Game.recipes.some(r => r.id === 'craft_bio_filter'), 'Rezept craft_bio_filter vorhanden');
    assert.ok(Game.recipes.some(r => r.id === 'craft_spore_grenade'), 'Rezept craft_spore_grenade vorhanden');

    // Vault-101-Menü enthält Sub-Rail-Button
    UI._showVaultMenuInternal();
    const subBtn = window.document.getElementById('btn-vault-subrail');
    assert.ok(subBtn, 'Sub-Rail-Button #btn-vault-subrail in Vault 101 gerendert');

    // Sub-Rail Hub öffnen & SVG-Streckenkarte prüfen
    UI.VaultNetwork.openHub();
    const hubHtml = window.document.getElementById('ui-dialog-overlay').innerHTML.toUpperCase();
    assert.ok(hubHtml.includes('<SVG') && hubHtml.includes('V-22X') && hubHtml.includes('VAULT 22-X') && hubHtml.includes('V-00'), 'Sub-Rail-Hub zeigt SVG-Streckenkarte und Stationen');

    // Questlog-Banner wird gerendert
    if (!window.document.getElementById('quest-list')) {
      const ql = window.document.createElement('div');
      ql.id = 'quest-list';
      window.document.body.appendChild(ql);
    }
    UI.renderQuests();
    const vnBanner = window.document.getElementById('vault-network-campaign-banner');
    assert.ok(vnBanner && vnBanner.textContent.includes('NETZWERK DER VAULTS'), 'Kampagnenbanner im Questlog');
  } finally {
    await flush();
    dom.window.close();
  }
});

test('v15.79: Vault 22-X (O2-Timer, Bio-Filter, Sporennester & Moralwahl)', async () => {
  const { window, dom, Game } = bootGame('Vault22Runner');
  try {
    Game.state.lvl = 12;
    Game.state.inDialog = false;
    Game.checkNewQuests();
    Game.addToInventory('bio_filter', 1);

    const ok = window.VaultNetwork.enterVault(Game, 'vault22', 1);
    assert.equal(ok, true, 'Vault 22-X betreten');
    assert.equal(Game.state.dungeonType, 'vault22');
    const act = Game.state.vaultNetwork.active;
    assert.equal(act.o2, 100);
    assert.ok(Array.isArray(act.spores) && act.spores.length >= 2, 'Sporennester generiert');

    // Schritte senken O2
    const map = Game.state.currentMap;
    let moved = false;
    for (const [dx, dy] of [[1, 0], [0, 1]]) {
      const nx = Game.state.player.x + dx;
      const ny = Game.state.player.y + dy;
      if (map[ny]?.[nx] && !['#', 'M', 'v', 'X'].includes(map[ny][nx])) {
        Game.move(dx, dy);
        moved = true;
        break;
      }
    }
    assert.ok(moved, 'Bewegung in Vault 22-X möglich');
    assert.ok(act.o2 < 100, `O2 sinkt nach Schritt (${act.o2})`);

    // Bio-Luftfilter stellt O2 auf 100% wieder her
    const idx = Game.state.inventory.findIndex(s => s && s.id === 'bio_filter');
    assert.ok(idx >= 0);
    Game.useItem(idx);
    assert.equal(act.o2, 100, 'bio_filter füllt O2 auf 100%');

    // Alle Sporennester klären & Wahl treffen
    for (const sp of act.spores) sp.cleared = true;
    const res = window.VaultNetwork.applyChoice(Game, 'vault22', 'rescue_researchers');
    assert.equal(res.firstTime, true);
    assert.equal(Game.state.vaultNetwork.completedVaults.vault22, true);
    assert.ok(Game.state.inventory.some(s => s && s.id === 'weapon_mycelia_flamer'), 'Belohnung Sporen-Brenner erhalten');
    assert.ok(Game.state.completedQuests.includes('q_vn_22'), 'Quest q_vn_22 abgeschlossen');
  } finally {
    await flush();
    dom.window.close();
  }
});

test('v15.79: Vault 99 (Dual-Timeline 2077/2277, 2-Schichten-BFS & Taste T)', async () => {
  const { window, dom, Game, UI } = bootGame('Vault99Runner');
  try {
    Game.state.lvl = 12;
    Game.state.inDialog = false;

    for (const lvl of [1, 2, 3]) {
      const ok = window.VaultNetwork.enterVault(Game, 'vault99', lvl);
      assert.equal(ok, true, `Vault 99 Ebene ${lvl} geladen`);
      const act = Game.state.vaultNetwork.active;
      assert.ok(
        twoLayerBfsReachable(act.pastMap, act.presentMap, act.startX, act.startY, act.goal.x, act.goal.y),
        `Vault 99 Ebene ${lvl}: Ziel über Zeitriss-Wechsel erreichbar`
      );
    }

    // Live-Phasenwechsel per Taste T testen
    window.VaultNetwork.enterVault(Game, 'vault99', 1);
    const act = Game.state.vaultNetwork.active;
    assert.equal(act.phase, 'present');

    // Auf Startfeld ist in beiden Zeitlinien frei -> Wechsel klappt
    Game.state.view = 'map';
    Game.state.inDialog = false;
    UI.handleKeyDown({ key: 't', preventDefault: () => {} });
    assert.equal(act.phase, 'past', 'Taste T wechselt in Phase 2077 (past)');
    assert.ok(window.VaultNetwork.getCombatModifiers(Game.state).playerDmgMult > 1, '2077-Phase gewährt Kampfbonus');

    // Wand in Zielphase blockiert Wechsel
    const px = Game.state.player.x;
    const py = Game.state.player.y;
    act.presentMap[py][px] = '#';
    const chk = window.VaultNetwork.canSwitchPhase(Game.state);
    assert.equal(chk.ok, false, 'Wechsel in blockierte Kachel wird verhindert');
  } finally {
    await flush();
    dom.window.close();
  }
});

test('v15.79: Vault 51 (Drohnen-Infiltration, Kamera-Kegel, Offiziers-Sabotage) & Vault 00 (Heist + Flucht)', async () => {
  const { window, dom, Game, UI } = bootGame('Vault51And00');
  try {
    Game.state.lvl = 14;
    Game.state.inDialog = false;
    Game.state.companions = { ede: true, boone: true };

    // Vault 51 Ebene 1: Drohnenmodus
    window.VaultNetwork.enterVault(Game, 'vault51', 1);
    let act = Game.state.vaultNetwork.active;
    assert.equal(act.mode, 'drone', 'Ebene 1 startet im Drohnen-Modus');
    assert.ok(act.nodes.length >= 2 && act.cameras.length >= 2, 'Sicherheitsknoten & Kameras platziert');

    // Knoten direkt hacken per Kontextaktion (Taste F)
    const firstNode = act.nodes.find(n => !n.hacked);
    Game.state.player.x = firstNode.x;
    Game.state.player.y = firstNode.y;
    const hacked = window.VaultNetwork.performContextAction(Game);
    assert.equal(hacked, true, 'Drohne hackt Sicherheitsknoten per F/Kontextaktion');
    assert.equal(firstNode.hacked, true);

    // Ebene 2: Offiziers-Tarnung & Sabotage-Bonus
    window.VaultNetwork.enterVault(Game, 'vault51', 2);
    act = Game.state.vaultNetwork.active;
    assert.equal(act.mode, 'infiltrator', 'Ebene 2 wechselt in Offiziers-Tarnung');
    act.sabotaged = true;

    // HUD rendert Status
    if (!window.document.getElementById('hud-vault-network-bar')) {
      const bar = window.document.createElement('div');
      bar.id = 'hud-vault-network-bar';
      window.document.body.appendChild(bar);
    }
    Game.state.view = 'map';
    UI.updateVaultNetworkHud();
    const hudText = window.document.getElementById('hud-vault-network-bar').textContent;
    assert.ok(hudText.includes('TARNUNG') && hudText.includes('SABOTIERT'), 'Vault-51-HUD zeigt Tarnung & Sabotage');

    // Quests für Vault 22, 99, 51, 00 durchspielen
    Game.checkNewQuests();
    window.VaultNetwork.applyChoice(Game, 'vault22', 'rescue_researchers');
    window.VaultNetwork.applyChoice(Game, 'vault99', 'anchor_timeline');
    window.VaultNetwork.applyChoice(Game, 'vault51', 'spare_clones');
    assert.ok(Game.state.completedQuests.includes('q_vn_51'), 'Quest q_vn_51 abgeschlossen');
    assert.ok(Game.state.activeQuests.some(q => q.id === 'q_vn_00'), 'Finale Quest q_vn_00 freigeschaltet');

    // Vault 00 Heist Board + Plan + Evakuierung + Schnellreise
    UI.VaultNetwork.openHeistBoard();
    const heistHtml = window.document.getElementById('ui-dialog-overlay').innerHTML;
    assert.ok(heistHtml.includes('HEIST-BOARD'), 'Heist-Board gerendert');

    const heistPlan = { breach: 'ede_unit', flank: 'boone_sniper', strike: 'rex_hound' };
    window.VaultNetwork.enterVault(Game, 'vault00', 1, heistPlan);
    act = Game.state.vaultNetwork.active;
    assert.ok(act.heistLogs.length >= 1, 'Heist-Crew Phase 1 ausgelöst');

    window.VaultNetwork.enterVault(Game, 'vault00', 3);
    window.VaultNetwork.startVault00Evacuation(Game);
    act = Game.state.vaultNetwork.active;
    assert.equal(act.evacActive, true);
    assert.equal(act.evacSteps, 28);

    // Flucht abschließen & Wahl treffen -> schaltet Sub-Rail Schnellreise frei
    window.VaultNetwork.completeVault00Escape(Game, true);
    const res00 = window.VaultNetwork.applyChoice(Game, 'vault00', 'open_rail_republic');
    assert.equal(res00.firstTime, true);
    assert.equal(Game.state.vaultNetwork.subRailUnlocked, true, 'Sub-Rail Schnellreise freigeschaltet');
    assert.ok(Game.state.inventory.some(s => s && s.id === 'weapon_prime_railgun'), 'Sub-Rail-Gausskanone erhalten');
    assert.ok(Game.state.completedQuests.includes('q_vn_00'), 'Finale Quest q_vn_00 abgeschlossen');

    // Sub-Rail Schnellreise UI öffnet sich
    UI.VaultNetwork.openFastTravel();
    const ftHtml = window.document.getElementById('ui-dialog-overlay').innerHTML;
    assert.ok(ftHtml.includes('SUB-RAIL SCHNELLREISE'), 'Sub-Rail Schnellreise UI sichtbar');
  } finally {
    await flush();
    dom.window.close();
  }
});
