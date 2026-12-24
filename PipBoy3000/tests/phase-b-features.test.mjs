import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {webcrypto} from 'node:crypto';
import {JSDOM} from 'jsdom';
import {loadBundle} from './helpers/load-bundle.mjs';
import {createFirebaseCoopClient} from '../src/multiplayer/firebase-coop-client.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function setupGame(overrides = {}) {
  const {window} = loadBundle(join(ROOT, 'app.js'));
  window.document.body.innerHTML = '<div id="view-container"></div>';
  window.Game.state = {
    playerName: 'Tester',
    lvl: 5,
    xp: 0,
    hp: 100,
    maxHp: 100,
    rads: 0,
    caps: 500,
    kills: 0,
    stats: {STR: 5, PER: 5, END: 5, INT: 5, AGI: 5, LUC: 5},
    perks: {},
    inventory: [],
    equip: {
      weapon: {id: 'pistol_10mm', name: '10mm Pistole', type: 'weapon', count: 1},
      body: {id: 'vault_suit', name: 'Vault-Anzug', type: 'body', def: 1, count: 1}
    },
    activeQuests: [],
    completedQuests: [],
    knownRecipes: [],
    visitedSectors: ['0,0'],
    sector: {x: 0, y: 0},
    player: {x: 25, y: 25, rot: 0},
    explored: {},
    discoveredPOIs: {},
    zone: 'Ödland (0,0)',
    worldMinutes: 480,
    weather: {kind: 'clear', turnsLeft: 12},
    bestiary: {},
    ...overrides
  };
  window.Game.saveGame = () => {};
  window.Game.draw = () => {};
  if (window.UI) {
    window.UI.log = () => {};
    window.UI.update = () => {};
    window.UI.switchView = async () => {};
  }
  return {window, Game: window.Game, UI: window.UI, Combat: window.Combat};
}

test('B1: Rüstungs-Modding & Set-Boni wirken auf DEF, Tragekapazität, RAD-Schutz und Werkbank-UI', () => {
  const {window, Game, UI} = setupGame({
    inventory: [
      {id: 'armor_mod_lead', count: 1},
      {id: 'armor_mod_pockets', count: 1},
      {id: 'armor_mod_titanium', count: 1},
      {id: 'armor_mod_servo', count: 1}
    ],
    equip: {
      weapon: {id: 'fists', name: 'Fäuste', baseDmg: 2, type: 'weapon'},
      body: {id: 'combat_armor', name: 'Kampfrüstung', type: 'body', def: 12, count: 1},
      head: {id: 'helmet_combat', name: 'Kampfhelm', type: 'head', def: 5, count: 1},
      arms: {id: 'combat_arms', name: 'Kampfarmschienen', type: 'arms', def: 5, count: 1},
      legs: {id: 'combat_legs', name: 'Kampfbeinschützer', type: 'legs', def: 5, count: 1},
      back: {id: 'backpack_leather', name: 'Leder-Rucksack', type: 'back', bonus: {slots: 6}, count: 1}
    }
  });

  // Combat Set 4/5 aktiv: +8 DEF, +2 STR, +2 END, +5% Krit
  const activeSets = window.ArmorSets.getActiveSets(Game.state);
  assert.equal(activeSets.length, 1);
  assert.equal(activeSets[0].id, 'combat');
  assert.equal(activeSets[0].count, 4);

  const defBeforeMods = Game.equipDef();
  // 12 + 5 + 5 + 5 + 8 (Set-Bonus) = 35
  assert.equal(defBeforeMods, 35);
  const slotsBeforeMods = Game.getMaxSlots();
  // 10 + 5 Base-STR + 6 Rucksack = 21; Combat-Set (4/5) gibt +2 STR -> getStat('STR') == 7
  assert.equal(slotsBeforeMods, 21);
  assert.equal(Game.getStat('STR'), 7);

  // Mods anlegen: Blei + Titan auf Körper, Taschen auf Rucksack, Servo auf Arme
  assert.equal(window.ArmorMods.installMod('equip', 'body', 0), true); // armor_mod_lead (+1 DEF, +25 RAD_RESIST)
  // Nach splice ist titanium jetzt Index 1, pockets Index 0
  assert.equal(window.ArmorMods.installMod('equip', 'back', 0), true); // armor_mod_pockets (+4 slots)
  assert.equal(window.ArmorMods.installMod('equip', 'body', 0), true); // armor_mod_titanium (+4 DEF)
  assert.equal(window.ArmorMods.installMod('equip', 'arms', 0), true); // armor_mod_servo (+2 DEF, +1 STR, +1 AGI)

  assert.equal(Game.equipDef(), 35 + 1 + 4 + 2);
  // +4 slots von Taschen auf Rucksack; Servo erhöht STR & AGI auf 8 bzw. 6
  assert.equal(Game.getMaxSlots(), 21 + 4);
  assert.equal(Game.getStat('STR'), 8);
  assert.equal(Game.getStat('AGI'), 6);
  assert.ok(Game.equipBonus('RAD_RESIST') >= 25);
  // Strahlungsdosis sinkt durch Bleiauskleidung
  assert.ok(Game.strahlungsDosis(20, true) <= 15);

  // Werkbank MODDEN & Charakteransicht rendern sauber
  UI.renderCrafting('mod');
  assert.ok(window.document.getElementById('crafting-list').textContent.includes('RÜSTUNGS- & RUCKSACK-MODDING'));
  UI.renderStats('stats');
  assert.ok(window.document.getElementById('char-scroll-content').textContent.includes('Kampf-Set'));

  // Ausbauen & Zerlegen
  assert.equal(window.ArmorMods.removeMod('equip', 'body', 'lining'), true);
  const modIdx = Game.state.inventory.findIndex(i => i.id === 'armor_mod_lead');
  assert.ok(modIdx >= 0);
  assert.equal(window.ArmorMods.scrapMod(modIdx), true);
  assert.ok(Game.state.inventory.some(i => i.id === 'screws' && i.count >= 2));
});

test('B2: Taktik-Granaten & Kampf-Items wirken im V.A.T.S.-Kampf (inkl. 2.5× EMP-Betäubung & 100% Blend-Flucht)', () => {
  const {window, Game, UI, Combat} = setupGame({
    inventory: [
      {id: 'frag_grenade', count: 1},
      {id: 'emp_grenade', count: 1},
      {id: 'flash_grenade', count: 1},
      {id: 'stealth_boy', count: 1}
    ]
  });

  // Combat HTML in DOM laden
  window.document.getElementById('view-container').innerHTML = readFileSync(join(ROOT, 'templates/combat.html'), 'utf8');

  // Protectron spawnen
  Combat.start({id: 'protectron', name: 'Protectron', hp: 180, maxHp: 180, dmg: 15, xp: 40});
  Combat.turn = 'player';
  UI.updateVatsStatusBars(Combat.enemy);

  const tacBar = window.document.getElementById('vats-tactical-bar');
  assert.ok(tacBar && tacBar.textContent.includes('EMP'));
  assert.ok(tacBar.textContent.includes('SPLITTER'));
  assert.ok(tacBar.textContent.includes('BLITZ'));

  // 1. EMP-Granate gegen Roboter: 2.5x Schaden & Betäubung
  const hpBeforeEmp = Combat.enemy.hp;
  assert.equal(Combat.useCombatItem('emp_grenade'), true);
  const empDmg = hpBeforeEmp - Combat.enemy.hp;
  assert.ok(empDmg >= 70, `EMP sollte gegen Protectron >=70 Schaden machen, war ${empDmg}`);
  assert.equal(Combat.enemy._vatsDebuffs.stunnedTurns, 1);

  // enemyTurn überspringt Zug wegen Betäubung
  const playerHpBefore = Game.state.hp;
  Combat.enemyTurn();
  assert.equal(Game.state.hp, playerHpBefore);
  assert.equal(Combat.turn, 'player');

  // 2. Splittergranate verursacht Schaden + Blutung
  const hpBeforeFrag = Combat.enemy.hp;
  assert.equal(Combat.useCombatItem('frag_grenade'), true);
  assert.ok(hpBeforeFrag - Combat.enemy.hp >= 35);
  assert.ok(Combat.enemy._vatsDebuffs.bleedTurns >= 2);

  // 3. Blendgranate garantiert sichere Flucht trotz schlechtem Random
  Combat.turn = 'player';
  assert.equal(Combat.useCombatItem('flash_grenade'), true);
  assert.equal(Combat.enemy._vatsDebuffs.guaranteedFlee, true);
  Combat.turn = 'player';
  const origRandom = window.Math.random;
  window.Math.random = () => 0.99; // ohne Blendgranate würde Flucht scheitern
  try {
    Combat.flee();
  } finally {
    window.Math.random = origRandom;
  }
  assert.equal(Combat.ended, true);
});

test('B3: Ödland-Begleiter wird per Quest freigeschaltet, trägt Slots bei, warnt vor RAD-Wolken und greift im Kampf nach', () => {
  const {window, Game, UI, Combat} = setupGame({
    inventory: [{id: 'ammo_10mm', count: 10}]
  });

  const slotsBase = Game.getMaxSlots();
  // Begleiter-Quest starten & abschließen
  Game.state.activeQuests.push({id: 'q_companion_dog', progress: 2, max: 3, type: 'kill', target: 'wildDog'});
  Game.updateQuestProgress('kill', 'wildDog', 1);

  assert.ok(Game.state.completedQuests.includes('q_companion_dog'));
  const active = window.CompanionSystem.getActive(Game.state);
  assert.ok(active && active.id === 'rex');
  assert.equal(Game.getMaxSlots(), slotsBase + active.slotsBonus);

  // RAD-Wolken-Frühwarnung
  Game.state.radClouds = [{sektor: {x: 0, y: 0}, x: 29, y: 25, radius: 2, dichte: 1, zug: Date.now()}];
  const warnMsg = window.CompanionSystem.checkRadWarning(Game.state);
  assert.ok(warnMsg && warnMsg.includes('RAD-Wolke'));

  // Folgeangriff im Kampf
  Combat.start({id: 'raider', name: 'Raider', hp: 100, maxHp: 100, dmg: 5, xp: 20});
  Combat.turn = 'player';
  const origRandom = window.Math.random;
  window.Math.random = () => 0.1; // trifft UND löst Begleiter-Folgeangriff (< 0.35) aus
  try {
    Combat.playerAttack(1);
  } finally {
    window.Math.random = origRandom;
  }
  assert.ok(Combat.enemy.hp < 100, 'Gegner hätte Schaden nehmen müssen');
  assert.ok(Array.isArray(Combat.logData) && Combat.logData.some(e => (e && (e.t || '')).includes('Rex')), 'Begleiter Rex hätte Folgeangriff ausführen müssen');

  // Begleiter-Treff UI in Rusty Springs
  UI.renderCompanions();
  assert.ok(window.document.getElementById('companion-list').textContent.includes('Rex'));
});

test('B4: Wetter- & Tag/Nacht-Zyklus erhöht Nachtbeute/+XP und schützt/bestraft bei RAD-Stürmen', () => {
  const {window, Game} = setupGame({
    worldMinutes: 19 * 60 + 50, // 19:50
    weather: {kind: 'radstorm', turnsLeft: 5}
  });

  // 1 Schritt (+15 Min) -> 20:05 (Nacht) & ungeschützt im RAD-Sturm -> RAD steigt
  const radsBefore = Game.state.rads;
  const st = window.WorldWeather.tickStep(Game.state);
  assert.equal(st.isNight, true);
  assert.ok(Game.state.rads > radsBefore, 'Ungeschützt im RAD-Sturm muss RAD steigen');

  // Nacht-Spawns geben +25% Loot/XP
  let startedEnemy = null;
  window.Combat.start = (e) => { startedEnemy = e; };
  Game.startCombat();
  assert.ok(startedEnemy && startedEnemy.isNocturnal === true);

  // Schutz durch C.A.M.P. / Zelt oder Schutzanzug / Gasmaske+Bleiauskleidung
  Game.state.equip.body = {id: 'hazmat_suit', name: 'Strahlenschutzanzug', type: 'body', def: 2, bonus: {RAD: 1000}};
  const protSuit = window.WorldWeather.getStormProtection(Game.state);
  assert.equal(protSuit.protected, true);

  Game.state.equip.body = {id: 'vault_suit', name: 'Vault-Anzug', type: 'body', def: 1};
  Game.state.equip.head = {id: 'gas_mask', name: 'Gasmaske', type: 'head', def: 2, bonus: {RAD: 20}};
  Game.state.equip.body.props = {bonus: {RAD_RESIST: 50}};
  const protMaskLead = window.WorldWeather.getStormProtection(Game.state);
  assert.equal(protMaskLead.protected, true);

  const radsProtectedBefore = Game.state.rads;
  window.WorldWeather.tickStep(Game.state);
  assert.equal(Game.state.rads, radsProtectedBefore);
});

test('B5: Koop-Dungeons (3-Stufen-Run + Boss) & Spieler-Handel (Bait-and-Switch-Schutz + Commit)', async () => {
  const store = {};
  const setAt = (path, val) => {
    const parts = path.split('/').filter(Boolean);
    let cur = store;
    for (let i = 0; i < parts.length - 1; i++) {
      if (!cur[parts[i]] || typeof cur[parts[i]] !== 'object') cur[parts[i]] = {};
      cur = cur[parts[i]];
    }
    cur[parts[parts.length - 1]] = val === undefined ? null : JSON.parse(JSON.stringify(val));
  };
  const getAt = (path) => {
    const parts = path.split('/').filter(Boolean);
    let cur = store;
    for (const p of parts) {
      if (!cur || typeof cur !== 'object') return null;
      cur = cur[p];
    }
    return cur === undefined ? null : JSON.parse(JSON.stringify(cur));
  };
  const makeDb = () => ({
    ref(path) {
      return {
        once: async () => ({exists: () => getAt(path) !== null, val: () => getAt(path)}),
        set: async (v) => setAt(path, v),
        transaction: async (fn) => {
          const next = fn(getAt(path));
          setAt(path, next);
          return {committed: true, snapshot: {val: () => getAt(path)}};
        }
      };
    }
  });

  const db = makeDb();
  const teamId = 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa';
  setAt(`coopDirect/teams/${teamId}/meta`, {
    id: teamId, host: 'host1', guest: 'guest1', state: 'active', until: Date.now() + 600000
  });
  setAt(`coopDirect/teams/${teamId}/profiles/host1`, {
    uid: 'host1', hp: 100, maxHp: 100, str: 5, per: 5, agi: 5, armor: 5, damage: 20, ranged: false, ammo: 0, ammoCost: 0, stimpacks: 2, heal: 20, crit: 10, lvl: 5
  });
  setAt(`coopDirect/teams/${teamId}/profiles/guest1`, {
    uid: 'guest1', hp: 100, maxHp: 100, str: 5, per: 5, agi: 5, armor: 5, damage: 20, ranged: false, ammo: 0, ammoCost: 0, stimpacks: 2, heal: 20, crit: 10, lvl: 5
  });

  const makeClient = (uid) => createFirebaseCoopClient({
    network: {db, myId: uid, sessionId: `sess_${uid}`, active: true, auth: {currentUser: {uid}}},
    identity: {check() {}},
    getGame: () => ({state: {sector: {x: 0, y: 0}, view: 'map', lvl: 5, equip: {}, inventory: []}}),
    getGameData: () => ({
      items: {frag_grenade: {name: 'Splittergranate', type: 'grenade'}, mod_scope: {name: 'Zielfernrohr', type: 'weapon_mod'}},
      monsters: {raider: {name: 'Raider', hp: 40, dmg: 6, xp: [10, 20], loot: 20, drops: []}}
    }),
    crypto: webcrypto
  });

  const host = makeClient('host1');
  const guest = makeClient('guest1');

  // 1. Koop-Dungeon: Start Ebene 1 -> 2 -> 3 (Boss) -> Cleared -> Belohnung
  const d1 = await host.startDungeon(teamId, 'market');
  assert.equal(d1.level, 1);
  assert.equal(d1.status, 'active');

  // Ebene 1 Kampf startet skaliert mit Dungeon-Kontext
  const b1 = await host.startLabCombat('bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb', {teamId, encounterId: 'cccccccccccccccccccccccccccccccc'});
  assert.equal(b1.status, 'active');

  const d2 = await host.advanceDungeon(teamId, d1.id);
  assert.equal(d2.level, 2);
  const d3 = await host.advanceDungeon(teamId, d1.id);
  assert.equal(d3.level, 3);
  const dCleared = await host.advanceDungeon(teamId, d1.id);
  assert.equal(dCleared.status, 'cleared');

  const claimedHost = await host.claimDungeonReward(teamId, d1.id);
  const claimedGuest = await guest.claimDungeonReward(teamId, d1.id);
  assert.equal(claimedHost.claimedBy.host1, true);
  assert.equal(claimedGuest.claimedBy.guest1, true);

  // 2. Spieler-Handel mit Bait-and-Switch-Schutz
  const tOpen = await host.openTrade(teamId);
  assert.equal(tOpen.status, 'open');

  await host.offerTrade(teamId, {tradeId: tOpen.id, caps: 100, item: {id: 'frag_grenade', count: 1}});
  await guest.offerTrade(teamId, {tradeId: tOpen.id, caps: 0, item: {id: 'mod_scope', count: 1}});

  // Host bestätigt zuerst
  const cHost1 = await host.confirmTrade(teamId, tOpen.id);
  assert.equal(cHost1.status, 'open');
  assert.equal(cHost1.offers.host1.confirmed, true);

  // Gast ändert Angebot -> Host-Bestätigung wird zurückgesetzt!
  const afterEdit = await guest.offerTrade(teamId, {tradeId: tOpen.id, caps: 25, item: {id: 'mod_scope', count: 1}});
  assert.equal(afterEdit.offers.host1.confirmed, false);

  // Jetzt bestätigen beide -> committed!
  await host.confirmTrade(teamId, tOpen.id);
  const committed = await guest.confirmTrade(teamId, tOpen.id);
  assert.equal(committed.status, 'committed');
  assert.equal(committed.offers.host1.caps, 100);
  assert.equal(committed.offers.guest1.caps, 25);
});

test('Savegame-Reparatur: Veraltete IDs (scrap_metal, alte Mods, bp_machete) & undefined-Einträge werden migriert und sauber im Lager angezeigt', () => {
  const { window, Game, UI } = setupGame({
    inventory: [
      { count: 1 }, // kaputter undefined-Eintrag
      { id: 'scrap_metal', count: 2 },
      { id: 'scrap_metal', count: 1 },
      { id: 'bp_machete', count: 1 },
      { id: 'mod_shotgun_rec_auto', count: 1 },
      { id: 'mod_10mm_rec_hard', count: 1 },
      { id: 'mod_machete_blade_serrated', count: 1 },
      { id: 'mod_10mm_grip_comf', count: 1 },
      { id: 'mod_rifle_bar_long', count: 1 }
    ],
    camp: {
      level: 1,
      storage: [
        { count: 1 },
        { id: 'scrap_metal', count: 3 }
      ]
    }
  });

  const repaired = Game.heileInventarUndLager();
  assert.ok(repaired > 0, 'Veraltete/kaputte Einträge werden repariert');

  // Keine undefined-Einträge mehr und jede ID existiert in Game.items + hat ein Icon
  for (const item of [...Game.state.inventory, ...Game.state.camp.storage]) {
    assert.ok(item && item.id && item.id !== 'undefined', `Gültige ID erwartet, war ${item && item.id}`);
    assert.ok(Game.items[item.id], `Item ${item.id} existiert im Katalog`);
    assert.ok(Game.itemBildPfad(item.id), `Item ${item.id} besitzt registriertes Bild`);
  }

  // scrap_metal-Stapel wurden zu junk_metal zusammengeführt (2 + 1 = 3)
  const junkStacks = Game.state.inventory.filter(i => i.id === 'junk_metal');
  assert.equal(junkStacks.length, 1);
  assert.equal(junkStacks[0].count, 3);
  assert.equal(Game.state.camp.storage[0].id, 'junk_metal');
  assert.equal(Game.state.camp.storage[0].count, 3);

  // addToInventory lehnt undefined/ungültige IDs ab
  assert.equal(Game.addToInventory(undefined, 1), false);
  assert.equal(Game.addToInventory({ count: 1 }, 1), false);

  // Lagertruhe rendert ohne "undefined"
  window.document.getElementById('view-container').innerHTML =
    '<div id="camp-storage-view"><div id="camp-storage-head"></div><div id="camp-storage-list"></div></div>';
  UI.renderCampStorage();
  const text = window.document.getElementById('camp-storage-list').textContent;
  assert.equal(text.includes('undefined'), false, 'Lagertruhe darf niemals "undefined" anzeigen');
  assert.ok(text.includes('Schrottmetall'), 'Migriertes Schrottmetall wird mit echtem Namen angezeigt');
});

test('Begleitersystem-Erweiterung: Hundefleisch-Rekrutierung, Bestiarium-Übernahme & Loyalitätsstufen 1–3', () => {
  const { window, Game, UI } = setupGame({
    lvl: 10,
    inventory: [{ id: 'meat_dog', count: 2 }],
    bestiary: { wildDog: { kills: 4 } }
  });

  // Hundefleisch-Rekrutierung schaltet Rex sofort frei
  assert.equal(window.CompanionSystem.recruitRexWithMeat(), true);
  assert.ok(window.CompanionSystem.getActive(Game.state)?.id === 'rex');
  assert.equal(Game.state.inventory.filter(i => i.id === 'meat_dog').length, 0);

  // Loyalitätsstufen skalieren Slots (+1 ab 10, +2 ab 25) & V.A.T.S.-Treffer (+2% ab 25)
  const baseSlots = window.CompanionSystem.getSlotBonus(Game.state);
  Game.state.companions.xp.rex = 10;
  assert.equal(window.CompanionSystem.getSlotBonus(Game.state), baseSlots + 1);
  Game.state.companions.xp.rex = 25;
  assert.equal(window.CompanionSystem.getSlotBonus(Game.state), baseSlots + 2);
  assert.equal(window.CompanionSystem.getHitBonus(Game.state), 2);

  // Begleiter-Treff rendert Banner, Stufen-Anzeige und Quest-Fortschritt für ED-E/Boone
  UI.renderCompanions();
  const banner = window.document.getElementById('companion-active-banner').textContent;
  assert.ok(banner.includes('Treuer Kamerad') && banner.includes('Stufe 3'));
  const listText = window.document.getElementById('companion-list').textContent;
  assert.ok(listText.includes('ED-E') && listText.includes('Boone'));
});

test('Tutorial & Tutorial-Missionen: Fortschrittsbalken, Überspringen/Wiederholen, Rucksack-Vorbestand & Belohnungsanzeige', () => {
  const { window, Game, UI } = setupGame({
    lvl: 3,
    completedQuests: ['q_start', 'q_explore'],
    equip: {
      weapon: { id: 'fists', name: 'Fäuste', type: 'weapon', baseDmg: 2 },
      body: { id: 'vault_suit', name: 'Vault-Anzug', type: 'body', def: 1 },
      back: { id: 'backpack_leather', name: 'Leder-Rucksack', type: 'back', bonus: { slots: 4 } }
    }
  });

  // q_mod_craft leakt keine rohe Item-ID im Text
  const modQuest = Game.questDefs.find(q => q.id === 'q_mod_craft');
  assert.ok(modQuest && !modQuest.desc.includes('mod_scope'), 'Quest-Text sollte keine rohe ID mod_scope enthalten');

  // Bereits getragener Rucksack schließt q_backpack automatisch ab (kein Soft-Lock)
  Game.checkNewQuests();
  assert.ok(Game.state.completedQuests.includes('q_backpack'), 'Vorhandener Rucksack muss q_backpack freigeben');

  // Tutorial-Fortschrittsbalken + Abschließen/Wiederholen in renderQuests
  window.Tutorial.start();
  const tutBar = window.document.querySelector('[data-tut-balken]');
  assert.ok(tutBar && parseInt(tutBar.style.width, 10) > 0, 'Tutorial-Fortschrittsbalken gesetzt');

  window.document.getElementById('view-container').innerHTML = '<div id="quest-list"></div>';
  UI.renderQuests();
  const missionEl = window.document.getElementById('tutorial-mission');
  assert.ok(missionEl.querySelector('[data-tutorial-abschliessen]'), 'Abschließen-Button vorhanden');
  assert.ok(window.document.getElementById('quest-list').textContent.includes('Stimpack'), 'Item-Belohnungen werden angezeigt');

  missionEl.querySelector('[data-tutorial-abschliessen]').click();
  assert.equal(Game.state.tutorial, 'fertig');
  assert.ok(window.document.getElementById('tutorial-mission').querySelector('[data-tutorial-wiederholen]'), 'Wiederholen-Button nach Abschluss vorhanden');
});

test('Visuelle & QoL-Upgrades: Quickbar, Item-Vergleich, Begleiter-Stufe-3-Perks, Shop-Ruf-Rabatt & Abzeichen', () => {
  const { window, Game, UI } = setupGame({
    lvl: 6,
    hp: 40,
    maxHp: 100,
    rads: 15,
    caps: 1000,
    kills: 20,
    bounties: { completed: 5, items: [] },
    companions: { unlocked: ['ede', 'boone', 'rex'], active: 'ede', xp: { ede: 25, boone: 25, rex: 25 } },
    equip: {
      weapon: { id: 'pipe_pistol', name: 'Rohrpistole', type: 'weapon', ammoType: 'ammo_10mm', baseDmg: 6 },
      body: { id: 'vault_suit', name: 'Vault-Anzug', type: 'body', def: 1 },
      back: { id: 'backpack_frame', name: 'Rucksack-Gestell', type: 'back', bonus: { slots: 2 } }
    },
    inventory: [
      { id: 'stimpack', count: 2 },
      { id: 'radaway', count: 1 },
      { id: 'hunting_rifle', count: 1 },
      { id: 'ammo_10mm', count: 10 }
    ]
  });

  // Quickbar auf Map
  Game.initCanvas = () => {};
  UI.renderMapScanline(window.document.getElementById('view-container'));
  const qb = window.document.getElementById('hud-quickbar');
  assert.ok(qb && qb.textContent.includes('STIM (2)') && qb.textContent.includes('RAD-AW (1)'), 'Quickbar zeigt Stimpack & RadAway');
  assert.equal(UI.quickUseItem('stimpack'), true);
  assert.ok(Game.state.hp > 40, 'Quickbar-Stimpack heilt direkt');

  // Delta-Vergleich im Item-Dialog
  const rifleIdx = Game.state.inventory.findIndex(i => i.id === 'hunting_rifle');
  UI.showItemConfirm(rifleIdx);
  assert.ok(window.document.getElementById('ui-dialog-overlay').textContent.includes('VERGLEICH VS. AKTIV'), 'Item-Vergleich im Dialog sichtbar');
  UI.leaveDialog();

  // Begleiter Stufe-3-Perks (ED-E Hacking +1 Versuch, Boone Kopftreffer +8%)
  window.MiniGames.hacking.init(() => {}, () => {}, 1);
  assert.equal(window.MiniGames.hacking.attempts, 5, 'ED-E Stufe 3 gibt 5 Hacking-Versuche');
  window.MiniGames._cleanup();

  window.CompanionSystem.setActive('boone');
  Game.state.enemy = { id: 'raider', name: 'Raider', hp: 50, maxHp: 50, dmg: 5 };
  window.Combat.bodyParts = [{ key: 'head', name: 'KOPF', hitMod: 0.6, dmgMod: 2.0, armor: 0 }];
  const booneHeadChance = window.Combat.calculateHitChance(0);
  window.CompanionSystem.setActive(null);
  const soloHeadChance = window.Combat.calculateHitChance(0);
  assert.ok(booneHeadChance > soloHeadChance + 5, 'Boone Stufe 3 erhöht Kopftrefferchance deutlich');

  // Shop Ruf-Rabatt (-10% ab 5 Kopfgeldern) & Munitions-Schnellkauf
  UI.renderShop('buy');
  const shopText = window.document.getElementById('view-container').textContent;
  assert.ok(shopText.includes('RUF-RABATT -10%'), 'Shop zeigt Ruf-Rabatt ab 5 Kopfgeldern');
  assert.ok(window.document.getElementById('btn-shop-refill-ammo'), 'Schnellkauf für aktive Munition vorhanden');

  // Ödland-Abzeichen im Charakterbildschirm
  UI.renderStats('stats');
  assert.ok(window.document.getElementById('char-milestones').textContent.includes('KAMMERJÄGER'), 'Abzeichen sichtbar');
});

test('Neue Städte (Oase Neu-Arroyo & Stahl-Zitadelle), Stadtplatz, Karawanen-Schnellreise & Wanderer funktionieren', () => {
  const { window, Game, UI } = setupGame();
  const { WorldGen, Navigation } = window;
  Game.renderStaticMap = () => {};
  WorldGen.setSeed(987654);

  assert.ok(WorldGen.locations.oasis && WorldGen.locations.citadel, 'oasis und citadel erzeugt');
  const oasisLoc = WorldGen.locations.oasis;
  const citLoc = WorldGen.locations.citadel;
  assert.notDeepEqual(oasisLoc, WorldGen.locations.city);
  assert.notDeepEqual(citLoc, WorldGen.locations.city);
  assert.notDeepEqual(oasisLoc, citLoc);

  const oasisMap = WorldGen.createSector(50, 50, oasisLoc.x, oasisLoc.y);
  assert.equal(oasisMap[21][25], 'O');
  assert.equal(WorldGen.getSectorBiome(oasisLoc.x, oasisLoc.y), 'city');

  const citMap = WorldGen.createSector(50, 50, citLoc.x, citLoc.y);
  assert.equal(citMap[21][25], 'Z');
  assert.equal(WorldGen.getSectorBiome(citLoc.x, citLoc.y), 'city');

  // Am Start ist nur Vault 101 auf der Weltkarte; nach Erreichen des Sektors erscheint ein Sektor-Signal;
  // erst nach echtem Entdecken erscheinen Name & Typ exakt.
  const startPois = UI.collectWorldPois();
  assert.ok(!startPois.some(p => p.type === 'O' || p.type === 'Z'), 'Unentdeckte Städte noch verborgen');
  Game.state.visitedSectors = [`${oasisLoc.x},${oasisLoc.y}`];
  const hintPois = UI.collectWorldPois();
  assert.ok(hintPois.some(p => p.isSectorHint && p.x === oasisLoc.x && p.y === oasisLoc.y), 'Besuchter Sektor zeigt nur allgemeines Signal');

  Game.state.discoveredPOIs = {
    [`${oasisLoc.x},${oasisLoc.y}`]: ['O'],
    [`${citLoc.x},${citLoc.y}`]: ['Z']
  };
  const pois = UI.collectWorldPois();
  assert.ok(pois.some(p => p.type === 'O' && p.name.includes('Neu-Arroyo')));
  assert.ok(pois.some(p => p.type === 'Z' && p.name.includes('Stahl-Zitadelle')));

  assert.deepEqual(Navigation.zielAusQuest('q_visit_arroyo'), oasisLoc);
  assert.deepEqual(Navigation.zielAusQuest('q_visit_citadel'), citLoc);

  // Städte rendern & Bewohner-Dialog / Schnellreise prüfen
  Game.state.caps = 500;
  Game.state.discoveredPOIs = {
    [`${WorldGen.locations.city.x},${WorldGen.locations.city.y}`]: ['C']
  };
  UI.renderCity('new_arroyo');
  assert.ok(window.document.getElementById('view-container').textContent.includes('OASE NEU-ARROYO'));
  assert.ok(window.document.getElementById('view-container').textContent.includes('OASEN-HEILQUELLE'));

  // Unbesuchte Städte lassen sich über die Karawane weder direkt bereisen noch selbst per KK freischalten
  assert.equal(Game.travelBetweenCities('steel_citadel'), false);
  UI.renderCaravanTravel('new_arroyo');
  const caravanText = window.document.getElementById('view-container').textContent;
  assert.ok(!caravanText.includes('ROUTE ERKUNDEN'), 'Routen dürfen nicht selbst freischaltbar sein');
  assert.ok(caravanText.includes('NOCH NICHT BESUCHT'));

  // Erst nach echtem Besuch/Entdecken der Zielstadt ist die Karawanen-Route offen und kostet spürbar (ab 120 KK nach Distanz)
  Game.state.discoveredPOIs[`${oasisLoc.x},${oasisLoc.y}`] = ['O'];
  Game.state.discoveredPOIs[`${citLoc.x},${citLoc.y}`] = ['Z'];
  const expectedCost = Game.getCaravanTravelCost('steel_citadel');
  assert.ok(expectedCost >= 120, `Karawanen-Preis muss zur Spielbalance passen (>= 120 KK, war ${expectedCost})`);

  UI.renderTownSquare('steel_citadel');
  assert.ok(window.document.getElementById('view-container').textContent.includes('Paladin Vance'));

  const capsBeforeTravel = Game.state.caps;
  assert.equal(Game.travelBetweenCities('steel_citadel'), true);
  assert.equal(Game.state.currentCityId, 'steel_citadel');
  assert.equal(Game.state.caps, capsBeforeTravel - expectedCost);

  // Wanderer-Begegnung
  if (!window.document.getElementById('dialog-overlay')) {
    const dlg = window.document.createElement('div');
    dlg.id = 'dialog-overlay';
    window.document.body.appendChild(dlg);
  }
  Game.state.view = 'map';
  const capsBeforeWanderer = Game.state.caps;
  Game.talkToWanderer(24, 24);
  assert.ok(window.document.getElementById('w-btn-rumor'));
  window.document.getElementById('w-btn-gift').click();
  assert.equal(Game.state.caps, capsBeforeWanderer + 12);
  window.document.getElementById('w-btn-close').click();
  assert.equal(Game.state.inDialog, false);
});

test('Städte-Ruf, Saloon/Ernte/Arena & Ödland-Radio-Funkfeuer funktionieren zusammen', () => {
  const { window, Game, UI } = setupGame();
  const { WorldGen, CityReputation, WastelandRadio } = window;
  Game.renderStaticMap = () => {};
  WorldGen.setSeed(246810);

  // Stadt-Ruf: Erstbesuch, Spende, Rabatt, Gratis-Karawane & Ehrenbürger-Truhe
  Game.state.caps = 200;
  Game.state.currentCityId = 'new_arroyo';
  CityReputation.add(Game.state, 'new_arroyo', 25);
  assert.equal(CityReputation.getRank(Game.state, 'new_arroyo').label, 'BEKANNTER');
  assert.equal(CityReputation.getShopFactor(Game.state, 'new_arroyo'), 0.90);

  CityReputation.add(Game.state, 'new_arroyo', 40); // >= 60 -> Verbündeter + Gratis-Karawane
  assert.equal(CityReputation.isFreeTravel(Game.state, 'new_arroyo'), true);

  Game.state.currentCityId = 'rusty_springs';
  Game.state.visitedCities = { rusty_springs: true, new_arroyo: true };
  Game.state.caps = 100;
  assert.equal(Game.travelBetweenCities('new_arroyo'), true);
  assert.equal(Game.state.caps, 100, 'Verbündete reisen kostenlos nach Neu-Arroyo');

  CityReputation.add(Game.state, 'new_arroyo', 50); // >= 100 -> Ehrenbürger
  assert.equal(CityReputation.claimHonorGift(Game.state, 'new_arroyo'), true);
  assert.equal(Game.state.caps, 250);
  assert.ok(Game.state.inventory.some(i => i.id === 'unique_arroyo_coat'), 'Ehrenbürger-Truhe in Neu-Arroyo vergibt Unikat-Mantel');
  assert.equal(CityReputation.claimHonorGift(Game.state, 'new_arroyo'), false);

  // Fundbörse, Ernte, Arena sichtbar in jeweiliger Stadt
  UI.renderCity('rusty_springs');
  assert.ok(window.document.getElementById('view-container').textContent.includes('KARAWANEN-FUNDBÖRSE'));
  UI.renderCity('new_arroyo');
  assert.ok(window.document.getElementById('view-container').textContent.includes('HYDROPONIK-ERNTE'));
  UI.renderCity('steel_citadel');
  assert.ok(window.document.getElementById('view-container').textContent.includes('STÄHLERNER RING'));

  // Zitadellen-Sparring-Arena öffnet Best-of-3-UI
  UI.renderCitadelArena();
  assert.ok(window.document.getElementById('view-container').textContent.includes('STÄHLERNER RING'));

  // Ödland-Radio Funkfeuer-Fund
  Game.state.sector = { x: 4, y: 4 };
  Game.state.radioCacheTarget = { x: 4, y: 4 };
  const capsBefore = Game.state.caps;
  assert.equal(WastelandRadio.checkCachePickup(Game.state), true);
  assert.equal(Game.state.caps, capsBefore + 45);
  assert.equal(WastelandRadio.checkCachePickup(Game.state), false);
});

test('12. Gebietsabhängiges Gegner-Scaling, Gefahrenanzeige & ausführliches Stadt-Briefing', () => {
  const { window, Game, UI } = setupGame({ lvl: 1, hp: 100, maxHp: 100, caps: 100 });
  const { WorldGen } = window;
  Game.renderStaticMap = () => {};
  WorldGen.setSeed(246810);

  const vault = WorldGen.locations.vault;
  const startDanger = WorldGen.getSectorDanger(vault.x, vault.y);
  assert.equal(startDanger.minLvl, 1);
  assert.equal(startDanger.maxLvl, 2);
  assert.equal(startDanger.shortLabel, 'LVL 1-2');

  const ghost = WorldGen.locations.ghostTown;
  const ghostDanger = WorldGen.getSectorDanger(ghost.x, ghost.y);
  assert.equal(ghostDanger.tier, 'EXTREM');
  assert.ok(ghostDanger.minLvl >= 6);

  // Selbst im Sumpf-Biom spawnt in einem LVL 1-2 Sektor kein Mirelurk (minLvl 4 / 95 TP) gegen einen Level-1-Spieler
  Game.state.lvl = 1;
  Game.state.sector = { x: vault.x, y: vault.y };
  Game.state.zone = 'Sumpf-Schneise (0,0)';
  Game.state.dungeon = { active: false, level: 0 };
  for (let i = 0; i < 20; i++) {
    Game.startCombat();
    const e = Game.state.enemy || (Game.state.combat && Game.state.combat.enemy);
    assert.ok(e, 'Gegner wurde erzeugt');
    assert.ok((e.minLvl || 1) <= 2, `Startsektor darf keine Hochlevel-Monster spawnen (bekam ${e.name} minLvl=${e.minLvl})`);
    assert.ok(e.level >= 1 && e.level <= 2, `Enemy-Level im Startsektor sollte 1-2 sein (war ${e.level})`);
    Game.state.inCombat = false;
    Game.state.enemy = null;
  }

  // Quickbar zeigt Gefahren-Stufe an
  Game.initCanvas = () => {};
  UI.renderMapScanline(window.document.getElementById('view-container'));
  Game.state.sectorDanger = startDanger;
  UI.updateQuickbar();
  assert.ok(window.document.getElementById('hud-quickbar').textContent.includes('LVL 1-2'));

  // Stadt-Briefing erklärt Spezialität, Ruf & Aktivitäten für alle 3 Städte
  for (const cid of ['rusty_springs', 'new_arroyo', 'steel_citadel']) {
    UI.renderCity(cid);
    const panel = window.document.getElementById('city-briefing-panel');
    assert.ok(panel, `Briefing-Panel in ${cid} vorhanden`);
    const txt = panel.textContent;
    assert.ok(txt.includes('STADT-SPEZIALITÄT'), `${cid} erklärt Stadt-Spezialität`);
    assert.ok(txt.includes('DEIN RUF'), `${cid} erklärt Ruf-Vorteile`);
    assert.ok(txt.includes('VERFÜGBARE ORTE & AKTIVITÄTEN'), `${cid} erklärt alle Aktivitäten`);
  }
});

test('13. Header Vorschlag B (XP oben, sauberer 2-Zeilen-Segment-Monitor), Admin-Panel-Abgleich & Geisterstadt', () => {
  const { window, Game, UI } = setupGame({ lvl: 6, hp: 90, maxHp: 120, rads: 20, caps: 150 });
  const { WorldGen, Combat } = window;
  Game.renderStaticMap = () => {};
  WorldGen.setSeed(246810);

  // Header Vorschlag B: XP-Balken ganz oben vor .hud-leiste, .hud-leben hat Segment-Overlay
  const indexHtml = readFileSync(join(ROOT, 'index.html'), 'utf8');
  const indexDom = new JSDOM(indexHtml);
  const header = indexDom.window.document.getElementById('game-header');
  assert.ok(header, 'Header vorhanden');
  const firstChild = header.firstElementChild;
  assert.ok(firstChild && firstChild.classList.contains('hud-xp'), 'XP-Balken steht ganz oben im Header');
  assert.ok(header.querySelector('.hud-leben #bar-hp'), 'TP-Balken liegt in .hud-leben');
  assert.ok(header.querySelector('.hud-leben .hud-tp-segments'), 'Segment-Overlay in .hud-leben vorhanden');

  // Admin-Bundle enthält alle aktuellen Daten, Mods, Stadt-Ruf, Lager & 50x50-Teleport
  const adminJs = readFileSync(join(ROOT, 'admin.js'), 'utf8');
  assert.ok(adminJs.includes('mod_heavy_barrel') && adminJs.includes('armor_mod_lead'), 'Admin-Items enthalten neue Waffen-/Rüstungs-Mods');
  assert.ok(adminJs.includes('q_ghost_overseer') && adminJs.includes('superMutant'), 'Admin-Bundle enthält Geisterstadt-Quests & Monster');
  assert.ok(adminJs.includes('cityRep/') && adminJs.includes('world-quick-warps'), 'Admin-Panel unterstützt Stadt-Ruf & Schnell-Teleport');

  // Geisterstadt-Karte besitzt Truhen (X), Strahlungs-Hotspots (r) & Zentrum (G)
  const ghostLoc = WorldGen.locations.ghostTown;
  const gMap = Array.from({ length: 50 }, () => Array(50).fill('.'));
  WorldGen.placeGhostTown(gMap, 50, 50);
  assert.equal(gMap[21][25], 'G');
  const flat = gMap.flat();
  assert.ok(flat.filter(c => c === 'X').length >= 4, 'Geisterstadt enthält mindestens 4 Ruinen-Truhen');
  assert.ok(flat.filter(c => c === 'r').length >= 4, 'Geisterstadt enthält Strahlungs-Hotspots');

  // Geisterstadt-Betreten öffnet Hub mit Aktivitäten & Missionen
  Game.enterGhostCity();
  assert.equal(Game.state.view, 'ghost_city');
  UI.renderGhostCity();
  const vc = window.document.getElementById('view-container');
  assert.ok(vc.textContent.includes('NEBEL-PATROUILLE JAGEN'));
  assert.ok(vc.textContent.includes('LEUCHTENDES REAKTOR-HERZ'));
  assert.ok(vc.textContent.includes('STIMMEN-TERMINAL HACKEN'));
  assert.ok(window.document.getElementById('ghost-briefing-panel'));

  // Geisterstadt-Gegner im Sektor spawnen Mutanten-Varianten mit gültiger Basis-ID
  Game.state.sector = { x: ghostLoc.x, y: ghostLoc.y };
  Game.state.zone = `Geisterstadt (${ghostLoc.x},${ghostLoc.y})`;
  Game.state.dungeon = { active: false, level: 0 };
  Game.startCombat();
  assert.ok(Game.state.enemy && Game.state.enemy.isGhostMutant, 'Geisterstadt-Begegnung erzeugt Geisterstadt-Mutanten');
  assert.ok(Game.monsters[Game.state.enemy.id], 'Basis-Monster-ID für V.A.T.S. & Artwork gültig');
  Game.state.inCombat = false;
  Game.state.enemy = null;

  // Geisterstadt-Patrouille & Boss inkl. Questfortschritt
  Game.startGhostCityPatrol();
  assert.ok(Game.state.enemy && Game.state.enemy.isGhostMutant);
  Game.state.inCombat = false;
  Game.state.enemy = null;

  Game.state.activeQuests.push({ id: 'q_ghost_overseer', type: 'ghost_action', target: 'boss', progress: 0, amount: 1 });
  Game.startGhostCityBoss();
  assert.ok(Game.state.enemy && Game.state.enemy.isGhostBoss && Game.state.enemy.name.includes('Leuchtende Aufseher'));
  Game.state.enemy.hp = 0;
  Combat.win();
  assert.equal(Game.state._ghostBossLvl, 6);
  assert.ok(Game.state.completedQuests.includes('q_ghost_overseer') || (Game.state.activeQuests.find(q => q.id === 'q_ghost_overseer')?.progress || 0) >= 1);
});

test('14. Benannte Unikate (Named Uniques): Drops, Bilder, V.A.T.S.-Boni, Stats & On-Hit-Heilung', () => {
  const { window, Game, Combat } = setupGame({
    lvl: 8,
    hp: 60,
    maxHp: 120,
    rads: 0,
    caps: 100,
    perks: { strong_back: 5 },
    stats: { STR: 5, PER: 5, END: 5, INT: 5, AGI: 5, LUC: 5 }
  });
  const { CityReputation, VatsSystem, UI } = window;
  Game.renderStaticMap = () => {};

  const uniques = [
    'unique_reaktor_plasma',
    'unique_rusty_carbine',
    'unique_arroyo_coat',
    'unique_citadel_fist',
    'unique_tundra_helm'
  ];
  for (const id of uniques) {
    assert.ok(Game.items[id] && Game.items[id].isUnique, `${id} als Unikat im Katalog`);
    assert.ok(Game.itemBildPfad(id), `${id} besitzt registriertes Bild über iconId`);
  }

  // V.A.T.S.-Boni (Treffer, Krit, AP) wirken direkt aus dem Katalog
  const carbineMod = VatsSystem.getPartModifiers({ id: 'unique_rusty_carbine' }, { key: 'head', armor: 0.2 }, { id: 'raider' });
  assert.ok(carbineMod.hitBonus >= 15, 'Staubläufer-Karabiner gibt +15% V.A.T.S.-Treffer');
  assert.ok(carbineMod.critBonus >= 10, 'Staubläufer-Karabiner gibt +10% Krit');

  const plasmaMod = VatsSystem.getPartModifiers({ id: 'unique_reaktor_plasma' }, { key: 'torso', armor: 0.4 }, { id: 'superMutant' });
  assert.ok(plasmaMod.armorPierce >= 0.45, 'Grüner Zorn kombiniert Energie-AP +25% Durchschlag');

  // Rüstungs-Unikate liefern Katalog-Stats über Game.getStat
  const baseRadResist = Game.getStat('RAD_RESIST');
  Game.state.equip.body = { id: 'unique_arroyo_coat', count: 1 };
  Game.state.equip.head = { id: 'unique_tundra_helm', count: 1 };
  assert.equal(Game.getStat('END'), 6, 'Mantel des Oasen-Hüters gibt +1 END');
  assert.equal(Game.getStat('PER'), 8, 'Mantel (+1) + Späher-Helm (+2) geben zusammen +3 PER');
  assert.ok(Game.getStat('RAD_RESIST') >= baseRadResist + 45, 'Beide Unikate liefern mindestens +45 RAD-Resistenz');

  // Erstkill Geisterstadt-Boss dropt unique_reaktor_plasma genau 1×
  Game.startGhostCityBoss();
  Game.state.enemy.hp = 0;
  Combat.win();
  assert.equal(Game.state.inventory.filter(i => i.id === 'unique_reaktor_plasma').length, 1);
  Game.state.lvl = 9;
  Game.startGhostCityBoss();
  Game.state.enemy.hp = 0;
  Combat.win();
  assert.equal(Game.state.inventory.find(i => i.id === 'unique_reaktor_plasma').count, 1, 'Boss-Unikat dropt nur beim Erstkill');

  // Ersthack Geisterstadt-Terminal dropt unique_tundra_helm genau 1×
  UI.startMinigame = (_type, onWin) => onWin();
  Game.runGhostCityTerminal();
  assert.equal(Game.state.inventory.find(i => i.id === 'unique_tundra_helm')?.count, 1);
  Game.state.lvl = 10;
  Game.runGhostCityTerminal();
  assert.equal(Game.state.inventory.find(i => i.id === 'unique_tundra_helm')?.count, 1, 'Terminal-Unikat dropt nur beim Ersthack');

  // Ehrenbürger-Truhen vergeben alle 3 Stadt-Unikate
  CityReputation.add(Game.state, 'rusty_springs', 100);
  CityReputation.add(Game.state, 'new_arroyo', 100);
  CityReputation.add(Game.state, 'steel_citadel', 100);
  assert.equal(CityReputation.claimHonorGift(Game.state, 'rusty_springs'), true);
  assert.equal(CityReputation.claimHonorGift(Game.state, 'new_arroyo'), true);
  assert.equal(CityReputation.claimHonorGift(Game.state, 'steel_citadel'), true);
  assert.ok(Game.state.inventory.some(i => i.id === 'unique_rusty_carbine'));
  assert.ok(Game.state.inventory.some(i => i.id === 'unique_arroyo_coat'));
  assert.ok(Game.state.inventory.some(i => i.id === 'unique_citadel_fist'));

  // Stahlbrecher (effectHeal) heilt beim Treffer
  Game.state.equip.weapon = { id: 'unique_citadel_fist', count: 1 };
  Game.state.hp = 60;
  Game.state.maxHp = 120;
  Combat.enemy = { id: 'raider', name: 'Raider', hp: 500, maxHp: 500, dmg: 1 };
  Combat.bodyParts = [{ key: 'torso', name: 'TORSO', hitMod: 2.0, dmgMod: 1.0, armor: 0 }];
  Combat.turn = 'player';
  Combat.ended = false;
  const origRandom = window.Math.random;
  const origEnemyTurn = Combat.enemyTurn;
  window.Math.random = () => 0.01; // garantierter Treffer, kein Krit-Problem
  Combat.enemyTurn = () => {};
  try {
    Combat.playerAttack(0);
  } finally {
    window.Math.random = origRandom;
    Combat.enemyTurn = origEnemyTurn;
  }
  assert.ok(Game.state.hp > 60, 'Stahlbrecher heilt Spieler beim Treffer (effectHeal)');
});

test('15. Endgame-Ausbau: Legendäre Veredelung (LegendaryForge), Begleiter-Meisterquests, Apex-Weltbosse & PWA-Service-Worker', () => {
  const { window, Game, Combat, UI } = setupGame({
    lvl: 9,
    hp: 100,
    maxHp: 140,
    caps: 1000,
    perks: { strong_back: 5 },
    completedQuests: ['q_companion_dog', 'q_companion_ed', 'q_companion_boone', 'q_apex_predator'],
    companions: { unlocked: ['rex', 'ede', 'boone'], active: null, xp: { rex: 25, ede: 25, boone: 25 }, mastery: [] },
    equip: {
      weapon: { id: 'laser_rifle', count: 1 },
      body: { id: 'combat_armor', count: 1 }
    },
    inventory: [
      { id: 'legendary_part', count: 3 },
      { id: 'mod_scope', count: 1 }
    ]
  });
  const { LegendaryForge, WeaponMods, CompanionSystem, WastelandApex, VatsSystem } = window;
  Game.renderStaticMap = () => {};

  // 1. Legendäre Veredelung (Waffe + Rüstung) & Mod-Persistenz
  Game.checkNewQuests();
  assert.ok(Game.state.activeQuests.some(q => q.id === 'q_legendary_forge'), 'q_legendary_forge aktiviert');

  const forgedWpn = LegendaryForge.forgeWeapon('equip', 0, 'brutal');
  assert.equal(forgedWpn.id, 'brutal');
  assert.ok(Game.state.equip.weapon.isLegendary);
  assert.ok(Game.state.completedQuests.includes('q_legendary_forge'), 'Veredelung schließt q_legendary_forge ab');

  // Mod-Einbau und -Ausbau dürfen das Legendär-Affix nicht löschen
  const scopeIdx = Game.state.inventory.findIndex(i => i.id === 'mod_scope');
  assert.equal(WeaponMods.installMod('equip', 0, scopeIdx), true);
  assert.equal(Game.state.equip.weapon.props.legendaryAffix, 'brutal');
  assert.equal(WeaponMods.removeMod('equip', 0, 'optic'), true);
  assert.equal(Game.state.equip.weapon.props.legendaryAffix, 'brutal', 'Legendär-Affix bleibt nach Mod-Ausbau erhalten');
  assert.ok(Combat.getWeaponStats(Game.state.equip.weapon).dmg > Game.items.laser_rifle.baseDmg, 'Brutale Veredelung erhöht Schaden');

  // Rüstungs-Veredelung (Bastion +3 DEF) + Raumwunder (+2 Slots)
  const defBefore = Game.equipDef();
  const forgedArm = LegendaryForge.forgeArmor('equip', 'body', 'bastion');
  assert.equal(forgedArm.id, 'bastion');
  assert.equal(Game.equipDef(), defBefore + 3, 'Bastions-Veredelung gibt +3 DEF');
  const slotsBefore = Game.getMaxSlots();
  LegendaryForge.forgeArmor('equip', 'body', 'cargo');
  assert.equal(Game.getMaxSlots(), slotsBefore + 2, 'Raumwunder-Veredelung gibt +2 Inventar-Slots');

  // 2. Werkbank-UI zeigt Legendäre Veredelung
  UI.renderCrafting('mod');
  assert.ok(window.document.getElementById('legendary-forge-panel'), 'Veredelungs-Panel im Tab MODDEN gerendert');

  // 3. Begleiter-Meisterquests (nur mit passendem aktivem Begleiter!)
  assert.ok(Game.state.activeQuests.some(q => q.id === 'q_loyalty_ede'));
  CompanionSystem.setActive('rex');
  Game.updateQuestProgress('minigame_with_companion', 'chest', 1);
  assert.equal(Game.state.activeQuests.find(q => q.id === 'q_loyalty_ede').progress, 0, 'ED-E-Meisterquest zählt nicht mit Rex');

  CompanionSystem.setActive('ede');
  Game.updateQuestProgress('minigame_with_companion', 'chest', 3);
  assert.ok(Game.state.completedQuests.includes('q_loyalty_ede'), 'ED-E-Meisterquest nach 3 Truhen abgeschlossen');
  assert.equal(CompanionSystem.hasMastery('ede', Game.state), true);
  assert.ok(Game.getStat('RAD_RESIST') >= 15, 'ED-E Energiefeld gibt +15 RAD-Resistenz');
  const edeEnergyMod = VatsSystem.getPartModifiers(Game.state.equip.weapon, { key: 'torso', armor: 0 }, { id: 'raider' });
  assert.ok(edeEnergyMod.dmgMultExtra >= 1.10, 'ED-E Energiefeld stärkt Energiewaffen um +10%');

  // 4. Apex-Weltbosse & Abschlussquest Ödland-Legende
  assert.ok(Game.state.activeQuests.some(q => q.id === 'q_wasteland_legend'));
  UI.renderBountyBoard();
  assert.ok(window.document.getElementById('view-container').textContent.includes('Matriarchin der Todeskrallen'));

  for (const apexId of ['apex_deathclaw', 'apex_behemoth', 'apex_koloss']) {
    assert.equal(WastelandApex.startFight(apexId), true, `${apexId} startet`);
    assert.ok(VatsSystem.getBodyParts(Game.state.enemy).length >= 4, `${apexId} nutzt passende V.A.T.S.-Anatomie`);
    Game.state.enemy.hp = 0;
    Combat.win();
    assert.equal(WastelandApex.startFight(apexId), false, `${apexId} auf derselben Stufe nicht doppelt farmbar`);
  }
  assert.ok(Game.state.completedQuests.includes('q_wasteland_legend'), 'Ödland-Legende nach 3 Apex-Siegen abgeschlossen');

  // 5. PWA Service Worker existiert mit aktueller Version und wird in index.html registriert
  const version = readFileSync(join(ROOT, 'shell', 'Version'), 'utf8').trim();
  const swJs = readFileSync(join(ROOT, 'sw.js'), 'utf8');
  assert.ok(swJs.includes(`pipboy3000-${version}`), 'sw.js trägt aktuelle Cache-Version');
  const indexHtml = readFileSync(join(ROOT, 'index.html'), 'utf8');
  assert.ok(indexHtml.includes("serviceWorker.register('sw.js')"), 'index.html registriert sw.js');
});

test('16. Werkbank-Modding-Tutorial, aktualisierte Städte-Wiki & Apex-Bestiarium', () => {
  const { window, Game, UI } = setupGame({
    lvl: 6,
    caps: 300,
    equip: {
      weapon: { id: 'laser_rifle', name: 'Lasergewehr', count: 1 },
      body: { id: 'leather_armor', name: 'Lederrüstung', count: 1 }
    },
    inventory: [
      { id: 'mod_scope', count: 1 },
      { id: 'legendary_part', count: 1 }
    ]
  });
  Game.renderStaticMap = () => {};

  // 1. Werkbank-Modding-Tutorial öffnet beim ersten Besuch von MODDEN automatisch
  UI.renderCrafting('mod');
  const tutPanel = window.document.getElementById('workbench-tutorial-panel');
  assert.ok(tutPanel, 'Werkbank-Modding-Tutorial wird im MODDEN-Tab automatisch angezeigt');
  assert.match(tutPanel.textContent, /WERKBANK- & MODDING-TUTORIAL/);
  assert.match(tutPanel.textContent, /ABGESTIMMT/);
  assert.match(tutPanel.textContent, /Legendäre Veredelung/);
  assert.match(window.document.getElementById('crafting-list').textContent, /ENERGIE/, 'Waffen-Kategorie-Badge wird angezeigt');

  // Ausblenden speichert Zustand, Toggle öffnet auf jedem Reiter wieder
  window.document.getElementById('workbench-tutorial-dismiss').click();
  assert.equal(Game.state._workbenchTutDismissed, true, 'Dismiss-Flag wird gespeichert');
  assert.equal(window.document.getElementById('workbench-tutorial-panel'), null, 'Tutorial nach Ausblenden geschlossen');

  UI.renderCrafting('create');
  assert.equal(window.document.getElementById('workbench-tutorial-panel'), null, 'Auf HERSTELLEN bleibt Tutorial ausgeblendet');
  window.document.getElementById('workbench-tutorial-toggle').click();
  assert.ok(window.document.getElementById('workbench-tutorial-panel'), 'Tutorial lässt sich über Toggle-Button jederzeit wieder öffnen');

  // 2. Städte-Wiki & Kopfgeldbrett spiegeln alle 3 Städte ohne veraltetes Glücksspiel
  const locNames = (window.GameData.locations || []).map(l => l.name).join(' | ');
  const locDescs = (window.GameData.locations || []).map(l => l.desc).join(' | ');
  assert.ok(locNames.includes('Rusty Springs'), 'Rusty Springs im Wiki ORTE');
  assert.ok(locNames.includes('Oase Neu-Arroyo'), 'Oase Neu-Arroyo im Wiki ORTE');
  assert.ok(locNames.includes('Stahl-Zitadelle'), 'Stahl-Zitadelle im Wiki ORTE');
  assert.ok(!locDescs.includes('Glücksspiel'), 'Veraltetes Stadt-Glücksspiel aus Rusty Springs entfernt');

  Game.state.currentCityId = 'new_arroyo';
  UI.renderBountyBoard();
  assert.match(window.document.getElementById('view-container').textContent, /OASE NEU-ARROYO KOPFGELDER/);

  // 3. Bestiarium zeigt auch Apex-Weltbosse
  const wikiContent = window.document.createElement('div');
  wikiContent.id = 'wiki-content';
  window.document.body.appendChild(wikiContent);
  UI.renderWiki('monsters');
  assert.match(wikiContent.textContent, /Matriarchin der Todeskrallen/);
  assert.match(wikiContent.textContent, /Supermutanten-Behemoth/);
  assert.match(wikiContent.textContent, /Wachbot-Koloss OMEGA/);
});

test('17. Welle 1 (v14.0.66): Loadouts, Legendär-Recycling, Begleiter-Haltungen, Tages-Herausforderung, neue Sets & Statistiken', () => {
  const { window, Game, UI } = setupGame({
    lvl: 6,
    caps: 100,
    kills: 12,
    explored: { '4,4': true, '4,5': true },
    statsLog: { vatsCrits: 4, scrapped: 2 },
    equip: {
      weapon: { id: 'laser_rifle', name: 'Lasergewehr', type: 'weapon', count: 1, mods: { optic: 'mod_scope' } },
      body: { id: 'combat_armor', name: 'Kampfrüstung', type: 'body', count: 1, def: 12 },
      head: { id: 'helmet_combat', name: 'Kampfhelm', type: 'head', count: 1, def: 5 }
    },
    inventory: [
      { id: 'pipe_pistol', name: 'Rohrpistole', count: 1 },
      { id: 'hazmat_suit', name: 'Strahlenschutzanzug', count: 1 },
      { id: 'gas_mask', name: 'Gasmaske', count: 1 },
      {
        id: 'hunting_rifle',
        name: 'Brutale Jagdgewehr ★',
        isLegendary: true,
        mods: { optic: 'mod_scope' },
        count: 1
      }
    ],
    companions: { unlocked: ['rex'], active: 'rex', xp: { rex: 25 }, stance: 'offensive' }
  });

  // 1. Ausrüstungs-Loadouts speichern & wechseln
  assert.equal(window.EquipLoadouts.save(1), true);
  const pipeIdx = Game.state.inventory.findIndex(i => i.id === 'pipe_pistol');
  Game.useItem(pipeIdx);
  const hazIdx = Game.state.inventory.findIndex(i => i.id === 'hazmat_suit');
  Game.useItem(hazIdx);
  const maskIdx = Game.state.inventory.findIndex(i => i.id === 'gas_mask');
  Game.useItem(maskIdx);
  assert.equal(Game.state.equip.weapon.id, 'pipe_pistol');
  assert.equal(Game.state.equip.body.id, 'hazmat_suit');
  assert.equal(window.EquipLoadouts.save(2), true);

  // Neues Rüstungs-Set „Strahlenläufer-Set“ aktiv
  const hazSet = window.ArmorSets.getActiveSets(Game.state).find(s => s.id === 'hazmat');
  assert.ok(hazSet, 'Strahlenläufer-Set (hazmat_suit + gas_mask) muss aktiv sein');
  assert.equal(window.ArmorSets.getTotalBonus('RAD_RESIST', Game.state), 25);

  // Zurück zu Loadout 1 wechseln
  assert.equal(window.EquipLoadouts.apply(1), true);
  assert.equal(Game.state.equip.weapon.id, 'laser_rifle');
  assert.equal(Game.state.equip.body.id, 'combat_armor');

  // 2. Legendär-Recycling + Mod-Rettung an der Werkbank
  Game.state.view = 'crafting';
  const legIdx = Game.state.inventory.findIndex(i => i.isLegendary && i.id === 'hunting_rifle');
  assert.ok(legIdx >= 0);
  Game.scrapItem(legIdx);
  assert.ok(Game.state.inventory.some(i => i.id === 'legendary_part'), 'Legendäres Zerlegen liefert legendary_part');
  assert.ok(Game.state.inventory.some(i => i.id === 'mod_scope'), 'Legendäres Zerlegen rettet verbaute Mods');
  assert.equal(Game.state.statsLog.scrapped, 3);

  // 3. Begleiter-Kampfhaltungen & Kampf-UI
  window.CompanionSystem.setStance('scout');
  assert.equal(window.CompanionSystem.getHitBonus(Game.state), 2 + 6);
  assert.equal(window.CompanionSystem.getCritBonus(Game.state), 4);
  window.CompanionSystem.setStance('defensive');
  assert.equal(window.CompanionSystem.getDefenseReduction(Game.state), 0.18);

  UI.renderCompanions();
  assert.match(window.document.getElementById('companion-active-banner').textContent, /KAMPFHALTUNG/);

  window.document.getElementById('view-container').innerHTML = readFileSync(join(ROOT, 'templates', 'combat.html'), 'utf8');
  window.Combat.start({ id: 'raider', name: 'Raider', hp: 30, maxHp: 30, dmg: 6, xp: 10, loot: 5 });
  UI.renderCombat();
  assert.ok(window.document.getElementById('combat-companion-stance')?.textContent.includes('DEFENSIV'), 'Kampf-HUD zeigt Haltungs-Umschalter');
  window.Combat.ended = true;

  // 4. Tages-Herausforderung am Schwarzen Brett
  const dc = window.BountyBoard.getDailyChallenge(Game.state);
  assert.ok(dc && dc.max > 0);
  window.BountyBoard.onDailyProgress(dc.kind, dc.max);
  assert.equal(window.BountyBoard.countClaimable(Game.state), 1);
  const capsBefore = Game.state.caps;
  const partsBefore = Game.state.inventory.filter(i => i.id === 'legendary_part').reduce((s, i) => s + i.count, 0);
  assert.equal(window.BountyBoard.claimDailyChallenge(), true);
  assert.equal(Game.state.caps, capsBefore + dc.reward.caps);
  const partsAfter = Game.state.inventory.filter(i => i.id === 'legendary_part').reduce((s, i) => s + i.count, 0);
  assert.equal(partsAfter, partsBefore + 1);
  UI.renderBountyBoard();
  assert.ok(window.document.getElementById('daily-challenge-card'), 'Tages-Herausforderung wird am Schwarzen Brett gerendert');

  // 5. Status-Ansicht zeigt Loadouts & Überlebens-Statistiken
  UI.renderCharacterVisuals(window.document.getElementById('view-container'));
  assert.ok(window.document.getElementById('char-loadouts'), 'Loadout-Leiste in renderCharacterVisuals sichtbar');
  const statsEl = window.document.getElementById('char-survival-stats');
  assert.ok(statsEl, 'Überlebens-Statistik in renderCharacterVisuals sichtbar');
  assert.match(statsEl.textContent, /2\/100/);
  assert.match(statsEl.textContent, /KRITS:\s*4/);
});

test('18. Welle 2 + 3: Mobile-Viewport/Safe-Area, Sektor-Events auf Weltkarte & kombinierte Lagerfeuer-Küche', () => {
  // 1. Mobile Viewport & Safe-Area-Meta/CSS
  const shellHtml = readFileSync(join(ROOT, 'shell', 'index.html'), 'utf8');
  assert.match(shellHtml, /viewport-fit=cover/, 'viewport-fit=cover für Notch-Mobilgeräte gesetzt');
  const styleCss = readFileSync(join(ROOT, 'shell', 'style.css'), 'utf8');
  assert.match(styleCss, /env\(safe-area-inset-top/, 'Safe-Area-Insets im CSS verankert');
  assert.match(styleCss, /touch-action:\s*manipulation/, 'touch-action: manipulation auf Buttons gesetzt');

  // 2. Dynamische Sektor-Events + Weltkarten-POIs + Auflösung
  const { window, Game, UI } = setupGame({
    lvl: 5,
    hp: 60,
    maxHp: 120,
    rads: 30,
    caps: 100,
    sector: { x: 4, y: 4 },
    stats: { STR: 7, PER: 7, END: 7, INT: 7, AGI: 6, LUC: 7 },
    inventory: [
      { id: 'meat_mole', count: 2 },
      { id: 'meat_lurk', count: 1 },
      { id: 'tin_can', count: 1 },
      { id: 'meat_fly', count: 2 },
      { id: 'acid', count: 1 },
      { id: 'cloth', count: 1 },
      { id: 'nuka_cola', count: 1 },
      { id: 'meat_scorp', count: 1 }
    ]
  });

  const activeEvs = window.SectorEvents.ensureActive(Game.state, 2);
  assert.equal(activeEvs.length, 2, 'Maximal 2 Sektor-Events aktiv');
  const pois = UI.collectWorldPois();
  assert.ok(pois.filter(p => p.isSectorEvent).length >= 2, 'Sektor-Events erscheinen als POIs für Weltkarte & ORTE-Fenster');

  // Eintritt in Event-Sektor löst Event aus und entfernt Marker
  const firstEv = activeEvs[0];
  Game.state.sector = { x: firstEv.x, y: firstEv.y };
  let openedTitle = '';
  UI.showWastelandEvent = (ev) => { openedTitle = ev.title; };
  const triggered = window.SectorEvents.checkEntry(Game.state);
  assert.ok(triggered, 'Betreten eines Event-Sektors triggert das Event');
  assert.equal(openedTitle, triggered.title);
  assert.equal(window.SectorEvents.getActive(Game.state).length, 1, 'Ausgelöstes Event wird aus aktiven Markern entfernt');

  // Event-Entscheidungen über WastelandEvents.resolve auflösbar
  const resEmp = window.WastelandEvents.resolve('sector_emp', 0);
  assert.equal(resEmp.tone, 'success');
  assert.ok(Game.state.inventory.some(i => i.id === 'emp_grenade'), 'EMP-Anomalie vergibt EMP-Granate');

  // 3. Erweiterte Lagerfeuer-Küche (3 kombinierte Rezepte + Kochliste-UI)
  const campCooking = window.document.createElement('div');
  campCooking.id = 'camp-cooking-view';
  const cookingList = window.document.createElement('div');
  cookingList.id = 'cooking-list';
  campCooking.appendChild(cookingList);
  window.document.body.appendChild(campCooking);

  UI.renderCampCooking(true);
  assert.match(cookingList.textContent, /Ödland-Eintopf/);
  assert.match(cookingList.textContent, /Oasen-Kräutertee/);
  assert.match(cookingList.textContent, /Nuka-Boost/);
  assert.match(cookingList.textContent, /KOCHEN/);

  Game.craftItem('cook_wasteland_stew');
  Game.craftItem('cook_rad_antidote_broth');
  Game.craftItem('cook_nuka_boost');
  assert.ok(Game.state.inventory.some(i => i.id === 'wasteland_stew'));
  assert.ok(Game.state.inventory.some(i => i.id === 'rad_antidote_broth'));
  assert.ok(Game.state.inventory.some(i => i.id === 'nuka_boost'));

  // Oasen-Kräutertee entfernt RADs und heilt HP
  const radsBefore = Game.state.rads;
  const brothIdx = Game.state.inventory.findIndex(i => i.id === 'rad_antidote_broth');
  Game.useItem(brothIdx);
  assert.equal(Game.state.rads, radsBefore - 25, 'Oasen-Kräutertee senkt Strahlung um 25 RAD');

  // Nuka-Boost heilt HP und setzt AP/STR-Buff
  const hpBefore = Game.state.hp;
  const boostIdx = Game.state.inventory.findIndex(i => i.id === 'nuka_boost');
  Game.useItem(boostIdx);
  assert.ok(Game.state.hp > hpBefore, 'Nuka-Boost heilt HP');
  assert.ok(Game.state.buffs.some(b => b.id === 'nuka_boost'), 'Nuka-Boost aktiviert Buff');
});

test('19. Welle 4: Späte Mods (Schalldämpfer/Kryo/Keramik/Exo), 4 neue Perks & Dungeon-Gefahrenstufe II/III (Ebene 4-5)', () => {
  const { window, Game, Combat, UI } = setupGame({
    lvl: 10,
    hp: 160,
    maxHp: 160,
    caps: 1000,
    rads: 0,
    stats: { STR: 5, PER: 6, END: 5, CHA: 5, INT: 5, AGI: 5, LUC: 5 },
    perks: {
      master_crafter: 2,
      demolition_expert: 2,
      night_stalker: 2,
      caravan_favorite: 2
    },
    completedQuests: ['q_wasteland_legend'],
    equip: {
      weapon: { id: 'hunting_rifle', count: 1 },
      body: { id: 'combat_armor', count: 1 },
      back: { id: 'backpack_military', count: 1 }
    },
    inventory: [
      { id: 'mod_suppressor', count: 1 },
      { id: 'mod_cryo_coil', count: 1 },
      { id: 'armor_mod_ceramic', count: 1 },
      { id: 'armor_mod_exo_pack', count: 1 },
      { id: 'laser_rifle', count: 1 },
      { id: 'ammo_308', count: 10 },
      { id: 'frag_grenade', count: 2 },
      { id: 'junk_metal', count: 10 },
      { id: 'gunpowder', count: 10 },
      { id: 'screws', count: 10 },
      { id: 'leather', count: 10 }
    ]
  });
  const { WeaponMods, ArmorMods, VatsSystem, GameData, CaravanTrader } = window;
  Game.renderStaticMap = () => {};

  // 1. Alle 4 neuen Mods in Items, Rezepten & Icon-Manifest
  for (const id of ['mod_suppressor', 'mod_cryo_coil', 'armor_mod_ceramic', 'armor_mod_exo_pack']) {
    assert.ok(Game.items[id], `${id} in Game.items`);
    assert.ok(GameData.itemBilder.includes(id), `${id} in itemBilder`);
    assert.ok(Game.recipes.some(r => r.out === id), `${id} hat Crafting-Rezept`);
  }

  // Kompatibilität & Boni prüfen
  const supIdx = Game.state.inventory.findIndex(i => i.id === 'mod_suppressor');
  assert.equal(WeaponMods.installMod('equip', 0, supIdx), true, 'Schalldämpfer auf ballistisches Gewehr');
  Game.state.worldMinutes = 23 * 60; // Nachtzeit (23:00) -> +20% Nacht-Krit durch Schalldämpfer
  const pModNight = VatsSystem.getPartModifiers(Game.state.equip.weapon, { key: 'head', dmgMod: 2.0, armor: 0 }, { id: 'raider' });
  assert.ok(pModNight.critBonus >= 35, 'Schalldämpfer gibt Präzisions- & Nacht-Krit-Bonus');

  const laserInvIdx = Game.state.inventory.findIndex(i => i.id === 'laser_rifle');
  const cryoIdx = Game.state.inventory.findIndex(i => i.id === 'mod_cryo_coil');
  assert.equal(WeaponMods.installMod('inv', laserInvIdx, cryoIdx), true, 'Kryo-Spule auf Energiewaffe');

  const cerIdx = Game.state.inventory.findIndex(i => i.id === 'armor_mod_ceramic');
  const defBeforeCer = Game.equipDef();
  const radResBefore = Game.equipBonus('RAD_RESIST');
  assert.equal(ArmorMods.installMod('equip', 'body', cerIdx), true, 'Keramikplatte auf Rüstung');
  assert.equal(Game.equipDef(), defBeforeCer + 6, 'Keramikplatte gibt +6 DEF');
  assert.equal(Game.equipBonus('RAD_RESIST'), radResBefore + 15, 'Keramikplatte gibt +15 RAD_RESIST');

  const exoIdx = Game.state.inventory.findIndex(i => i.id === 'armor_mod_exo_pack');
  assert.equal(ArmorMods.isCompatible(Game.state.equip.body, Game.items.armor_mod_exo_pack), false, 'Exo-Tragegestell passt nicht auf Brustrüstung');
  const slotsBeforeExo = Game.getMaxSlots();
  assert.equal(ArmorMods.installMod('equip', 'back', exoIdx), true, 'Exo-Tragegestell auf Rucksack');
  assert.equal(Game.getMaxSlots(), slotsBeforeExo + 8, 'Exo-Tragegestell gibt +8 Inventar-Slots');

  // 2. Alle 14 Perks vorhanden & aktiv
  assert.equal(GameData.perks.length, 17);
  // Meister-Tüftler: +2 Bonus bei Munition/Granaten-Crafting & +2 Schrott (+1 Schraube) beim Zerlegen
  const fragBefore = Game.state.inventory.filter(i => i.id === 'frag_grenade').reduce((s, i) => s + i.count, 0);
  Game.craftItem('craft_frag_grenade');
  const fragAfter = Game.state.inventory.filter(i => i.id === 'frag_grenade').reduce((s, i) => s + i.count, 0);
  assert.equal(fragAfter - fragBefore, 4, 'Meister-Tüftler Stufe 2 liefert 2+2=4 Splittergranaten');

  Game.state.view = 'crafting';
  const junkBefore = Game.state.inventory.find(i => i.id === 'junk_metal').count;
  const laserScrapIdx = Game.state.inventory.findIndex(i => i.id === 'laser_rifle');
  Game.scrapItem(laserScrapIdx);
  const junkAfter = Game.state.inventory.find(i => i.id === 'junk_metal').count;
  assert.ok(junkAfter > junkBefore + 2, 'Meister-Tüftler erhöht Schrott-Ausbeute beim Zerlegen');

  // Sprengmeister: +50% Granatenschaden auf Stufe 2
  const origSetTimeout = window.setTimeout;
  window.setTimeout = () => 1;
  try {
    Combat.enemy = { name: 'Raider', hp: 200, maxHp: 200, dmg: 10 };
    Combat.turn = 'player';
    Combat.ended = false;
    Combat.useCombatItem('frag_grenade');
    const dmgWithDemo = 200 - Combat.enemy.hp;
    // Basis 35 + floor(6*1.5)=9 = 44; mit Stufe 2 (+50%) = 66
    assert.equal(dmgWithDemo, 66, 'Sprengmeister Stufe 2 erhöht Splittergranaten-Schaden um 50%');

    // Nachtpirscher bei Nacht vs. Tag (deterministischer Zufall ohne Krit)
    Combat.bodyParts = [{ key: 'torso', name: 'TORSO', hitMod: 2.0, dmgMod: 1.0, armor: 0 }];
    const origRand = window.Math.random;
    const origEnemyTurn = Combat.enemyTurn;
    window.Math.random = () => 0.50;
    Combat.enemyTurn = () => {};
    let dmgNight = 0;
    let dmgDay = 0;
    try {
      Game.state.worldMinutes = 23 * 60;
      Combat.enemy = { name: 'Raider', hp: 300, maxHp: 300, dmg: 10 };
      Combat.turn = 'player';
      Combat.ended = false;
      Combat.playerAttack(0);
      dmgNight = 300 - Combat.enemy.hp;

      Game.state.worldMinutes = 12 * 60;
      Combat.enemy = { name: 'Raider', hp: 300, maxHp: 300, dmg: 10 };
      Combat.turn = 'player';
      Combat.ended = false;
      Combat.playerAttack(0);
      dmgDay = 300 - Combat.enemy.hp;
    } finally {
      window.Math.random = origRand;
      Combat.enemyTurn = origEnemyTurn;
    }
    assert.ok(dmgDay > 0, 'Schuss trifft am Tag');
    assert.ok(dmgNight > dmgDay, `Nachtpirscher erhöht Nachtschaden (${dmgNight}) > Tagschaden (${dmgDay})`);
  } finally {
    window.setTimeout = origSetTimeout;
  }

  // Karawanen-Liebling: Kaufpreis sinkt, Verkaufspreis steigt
  Game.state.shop = { stock: { stimpack: 5 }, merchantCaps: 1000, ammoStock: 50 };
  const capsBeforeBuy = Game.state.caps;
  Game.buyItem('stimpack', 1);
  const spentWithPerk = capsBeforeBuy - Game.state.caps;
  Game.state.perks.caravan_favorite = 0;
  const capsBeforeBuyNoPerk = Game.state.caps;
  Game.buyItem('stimpack', 1);
  const spentNoPerk = capsBeforeBuyNoPerk - Game.state.caps;
  assert.ok(spentWithPerk < spentNoPerk, 'Karawanen-Liebling senkt Kaufpreis');

  Game.state.perks.caravan_favorite = 2;
  const offerWithPerk = CaravanTrader.getOffer(Game.state.sector);
  Game.state.perks.caravan_favorite = 0;
  const offerNoPerk = CaravanTrader.getOffer(Game.state.sector);
  if (offerWithPerk.length && offerNoPerk.length) {
    assert.ok(offerWithPerk[0].price <= offerNoPerk[0].price, 'Karawanen-Liebling reduziert Karawanen-Angebote');
  }

  // 3. Endgame-Dungeon Gefahrenstufe II / III (bis Ebene 5) für Militärbunker & Funkturm
  assert.equal(window.DungeonTiers.isUnlocked(Game.state), true);
  UI.showDungeonWarning(() => {}, 'military');
  const tierSel = window.document.getElementById('dungeon-tier-selector');
  assert.ok(tierSel, 'Gefahrenstufen-Auswahl im Militärbunker-Overlay');
  const tier3Btn = tierSel.querySelector('button[data-tier="3"]');
  assert.ok(tier3Btn && !tier3Btn.disabled, 'Stufe III nach q_wasteland_legend freigeschaltet');
  UI.leaveDialog();

  Game.state.view = 'map';
  Game.enterDungeon('military', 1, 3);
  assert.equal(Game.state.dungeonTier, 3);
  assert.equal(Game.state.dungeonMaxLevel, 5);
  assert.match(Game.state.zone, /\[STUFE III\] \(Ebene 1\/5\)/);
  // Ebene 1 hat Abstieg 'v'
  let hasStairsL1 = false;
  for (let y = 0; y < Game.MAP_H; y++) for (let x = 0; x < Game.MAP_W; x++) if (Game.state.currentMap[y][x] === 'v') hasStairsL1 = true;
  assert.equal(hasStairsL1, true, 'Ebene 1 hat Abstieg auf Stufe III');

  // Ebene 5 hat Boss-Truhe 'X' und keine Treppe 'v'
  Game.enterDungeon('military', 5);
  let hasChestL5 = false;
  let hasStairsL5 = false;
  for (let y = 0; y < Game.MAP_H; y++) {
    for (let x = 0; x < Game.MAP_W; x++) {
      if (Game.state.currentMap[y][x] === 'X') hasChestL5 = true;
      if (Game.state.currentMap[y][x] === 'v') hasStairsL5 = true;
    }
  }
  assert.equal(hasChestL5, true, 'Ebene 5 hat Boss-Truhe X');
  assert.equal(hasStairsL5, false, 'Ebene 5 hat keinen weiteren Abstieg');

  // Boss-Start skaliert Stufe III & droppt späten Mod
  window.DungeonBosses.start();
  assert.match(Combat.enemy.name, /\[STUFE III\]/);
  assert.ok(Combat.enemy.drops.some(d => d.id === 'mod_cryo_coil'), 'Stufe-III-Militärbunker-Boss droppt Kryo-Spule');

  // Sperre vor Endgame-Quest verifizieren
  Game.state.completedQuests = [];
  assert.equal(window.DungeonTiers.isUnlocked(Game.state), false);
  Game.enterDungeon('tower', 1, 3);
  assert.equal(Game.state.dungeonTier, 1, 'Ohne Endgame-Quest fällt Gefahrenstufe auf Stufe I zurück');
  assert.equal(Game.state.dungeonMaxLevel, 3);
});

test('20. Welle 5: Ruhmeshalle (Vault Legends), Ödland-Chronik, 12 Abzeichen, Hardcore-Siegel & Todesursache', async () => {
  const { window, Game, Combat, UI } = setupGame({
    playerName: 'VaultHero',
    lvl: 10,
    hp: 160,
    maxHp: 160,
    caps: 1000,
    kills: 26,
    bounties: { active: [], completed: 5 },
    companions: { unlocked: ['rex', 'ede'], active: 'rex', xp: { rex: 5, ede: 5 }, mastery: [] },
    camp: { level: 2 },
    explored: Object.fromEntries(Array.from({ length: 26 }, (_, i) => [`${i % 10},${Math.floor(i / 10)}`, {}])),
    bestiary: { raider: { kills: 2 }, ghoul: { kills: 2 }, moleRat: { kills: 2 }, radRoach: { kills: 2 }, wildDog: { kills: 2 }, sentryBot: { kills: 1 } },
    equip: {
      weapon: { id: 'laser_rifle', count: 1, mods: { optic: 'mod_scope' }, isLegendary: true, props: { legendaryAffix: 'brutal' } },
      body: { id: 'combat_armor', count: 1 }
    },
    statsLog: { vatsCrits: 12, scrapped: 8, bossesKilled: 2, apexKilled: 0, dungeonsCleared: 2, forgedCount: 1, chronicle: [] }
  });
  const { WastelandChronicle, Network } = window;
  Game.renderStaticMap = () => {};

  // 1. 12 Abzeichen & Hardcore-Siegel
  assert.ok(WastelandChronicle, 'WastelandChronicle global registriert');
  assert.equal(WastelandChronicle.getBadges(Game.state).length, 12, '12 Langzeit-Abzeichen');
  assert.equal(WastelandChronicle.getHardcoreSeal(Game.state).id, 'VETERAN', 'VETERAN-Siegel vor Boss-Schwellenwert');

  // Boss-Sieg in Combat.win erhöht bossesKilled, apexKilled & schreibt Chronik
  Combat.enemy = { id: 'deathclaw', name: 'Ödland-Behemoth', isBoss: true, isApexBoss: true, apexId: 'apex_behemoth', hp: 0, maxHp: 500, loot: 100, xp: 300, drops: [] };
  Combat.ended = false;
  Combat.win();
  assert.equal(Game.state.statsLog.bossesKilled, 3);
  assert.equal(Game.state.statsLog.apexKilled, 1);
  assert.ok(Game.state.statsLog.chronicle.some(e => e.text.includes('Apex-Weltboss besiegt')));
  assert.equal(WastelandChronicle.getHardcoreSeal(Game.state).id, 'LEGEND', 'LEGEND-Siegel nach 3 Bossen / Apex-Sieg');

  // Final-Truhe im Dungeon erhöht dungeonsCleared
  Game.state.dungeonLevel = 3;
  Game.state.dungeonMaxLevel = 3;
  Game.state.dungeonType = 'military';
  Game.state.currentMap = Array.from({ length: Game.MAP_H }, () => Array(Game.MAP_W).fill('.'));
  const origSetTimeout = window.setTimeout;
  window.setTimeout = () => 1;
  try {
    Game.forceOpenChest(2, 2);
  } finally {
    window.setTimeout = origSetTimeout;
  }
  assert.equal(Game.state.statsLog.dungeonsCleared, 3);
  const badgesNow = WastelandChronicle.getBadges(Game.state);
  assert.equal(badgesNow.filter(b => b.ok).length, 12, 'Alle 12 Abzeichen freigeschaltet');

  // 2. Status-Tab rendert 12 Abzeichen, Hardcore-Siegel, Chronik & 6 Statistiken
  Game.state.view = 'char';
  UI.renderCharacterVisuals(window.document.getElementById('view-container'));
  const sealEl = window.document.getElementById('char-hardcore-seal');
  const milEl = window.document.getElementById('char-milestones');
  const chronEl = window.document.getElementById('char-chronicle');
  assert.ok(sealEl && sealEl.textContent.includes('LEGENDE'), 'Hardcore-Siegel im Status-Tab');
  assert.ok(milEl && milEl.textContent.includes('(12/12)'), '12/12 Abzeichen im Status-Tab');
  assert.ok(chronEl && chronEl.textContent.includes('Dungeon gecleared'), 'Chronik-Meilenstein sichtbar');

  // 3. Network.updateHighscore & registerDeath schreiben erweiterte Legenden-Felder
  const written = {};
  Network.active = true;
  Network.myId = 'uid-test';
  Network.auth = { currentUser: { uid: 'uid-test' } };
  Network.db = {
    ref: (path) => ({
      update: async (v) => { written[path] = { op: 'update', v }; },
      set: async (v) => { written[path] = { op: 'set', v }; },
      remove: async () => { written[path] = { op: 'remove' }; }
    })
  };
  Network.updateHighscore(Game.state);
  const aliveEntry = written['leaderboard/VaultHero']?.v;
  assert.ok(aliveEntry, 'Lebender Leaderboard-Eintrag geschrieben');
  assert.equal(aliveEntry.bossesKilled, 3);
  assert.equal(aliveEntry.dungeonsCleared, 3);
  assert.equal(aliveEntry.badgesCount, 12);
  assert.match(aliveEntry.seal, /LEGENDE/);

  // Tödliche Verstrahlung setzt Todesursache & befüllt #game-over-chronicle
  window.document.body.insertAdjacentHTML('beforeend', '<div id="game-over-screen" class="hidden"><div class="login-box"><button id="btn-restart"></button></div></div>');
  Game.state.hp = 10;
  Game.state.maxHp = 100;
  Game.state.rads = 0;
  Game.state.perks = {};
  Game.state.equip = {};
  Game.state.buffs = [];
  Game.deleteSave = () => {};
  Game.addRadiation(120);
  assert.equal(Game.state.isGameOver, true);
  assert.equal(Game.state.deathCause, 'Tödliche Verstrahlung (RAD)');
  const goChron = window.document.getElementById('game-over-chronicle');
  assert.ok(goChron && goChron.textContent.includes('Tödliche Verstrahlung (RAD)'), 'Game-Over zeigt Todesursache');
  const ripKey = Object.keys(written).find(k => k.startsWith('leaderboard/VaultHero_RIP_'));
  assert.ok(ripKey, 'Todeseintrag mit _RIP_ geschrieben');
  assert.equal(written[ripKey].v.deathCause, 'Tödliche Verstrahlung (RAD)');
  assert.equal(written[ripKey].v.bossesKilled, 3);

  // 4. Erweiterte Vault Legends UI (Filter, Boss-Sortierung, Todesursache, XSS-sicher)
  Network.getHighscores = async () => [
    { name: 'AliveLegend', lvl: 12, kills: 40, bossesKilled: 5, dungeonsCleared: 4, badgesCount: 11, badgesTotal: 12, seal: '🏆 LEGENDE', xp: 15000, status: 'alive' },
    { name: '<script>Bad', lvl: 6, kills: 18, bossesKilled: 1, dungeonsCleared: 1, badgesCount: 4, badgesTotal: 12, seal: '🛡️ VETERAN', deathCause: 'Erschlagen von Alpha-Todeskralle', xp: 6400, status: 'dead' }
  ];
  await UI.showHighscoreBoard();
  const sumEl = window.document.getElementById('vault-legends-summary');
  const listEl = window.document.getElementById('highscore-list');
  assert.ok(sumEl && sumEl.textContent.includes('BOSSE'), 'Ruhmeshallen-Zusammenfassung sichtbar');
  assert.ok(listEl && listEl.textContent.includes('Erschlagen von Alpha-Todeskralle'), 'Todesursache in Ruhmeshalle sichtbar');
  assert.equal(listEl.querySelector('script'), null, 'Keine rohen Script-Tags in Ruhmeshalle');

  // Filter auf Gefallene
  const deadFilterBtn = window.document.querySelector('button[data-legend-filter="dead"]');
  deadFilterBtn.click();
  assert.equal(listEl.textContent.includes('AliveLegend'), false, 'Lebende beim Gefallenen-Filter ausgeblendet');
  assert.equal(listEl.textContent.includes('Erschlagen von Alpha-Todeskralle'), true, 'Gefallene beim Gefallenen-Filter sichtbar');
  UI.leaveDialog();
});

test('21. Welle 6: Harter Ödland-Modus (+25% XP, +35% RAD, -25% Heilung, Abzeichen) & Lategame-Ökonomie', async () => {
  const { window, Game } = setupGame();
  const { WastelandChronicle, UI, Network } = window;
  Game.loadSector = () => {};
  Game.renderStaticMap = () => {};
  UI.switchView = async () => {};

  // 1. Lategame-Ökonomie-Werte prüfen
  assert.equal(Game.items.ammo_cell.cost, 4, 'Energiezellen auf 4 KK ausbalanciert');
  assert.equal(Game.items.ammo_shell.cost, 3, 'Schrotpatronen auf 3 KK ausbalanciert');
  assert.equal(Game.items.plasma_rifle.ammoCost, 2, 'Plasmagewehr nutzt 2 Energiezellen/Schuss');
  assert.equal(Game.monsters.deathclaw.loot, 85, 'Todeskralle droppt 85 max KK');
  assert.equal(Game.monsters.sentryBot.loot, 65, 'Wachbot droppt 65 max KK');

  // Händlerbudget skaliert mit Spieler-Level
  Game.state.lvl = 12;
  Game.state.shop = { nextRestock: 0, stock: {}, merchantCaps: 0 };
  Game.checkShopRestock();
  assert.ok(Game.state.shop.merchantCaps >= 1950, `Händlerbudget im Endgame skaliert (${Game.state.shop.merchantCaps})`);

  // 2. Charakterstart im Harten Ödland-Modus
  Game.init(null, null, 0, 'IRONMAN', { hardcoreMode: true });
  assert.equal(Game.state.hardcoreMode, true, 'hardcoreMode im Spielstand aktiv');
  assert.equal(Game.state.caps, 25, 'Startkapital im Harten Modus reduziert (25 KK)');
  assert.equal(Game.state.ammo, 6, 'Startmunition im Harten Modus reduziert (6 Schuss)');
  assert.ok(Game.state.statsLog.chronicle.some(e => e.text.includes('Harten Ödland-Modus')), 'Start in Chronik vermerkt');

  // +25 % XP
  const xpBefore = Game.state.xp;
  Game.gainExp(40);
  assert.equal(Game.state.xp - xpBefore, 50, '+25 % XP-Bonus im Harten Modus (40 -> 50)');

  // +35 % Strahlung
  Game.state.perks = {};
  Game.state.equip = {};
  Game.state.buffs = [];
  Game.state.radRest = 0;
  assert.equal(Game.strahlungsDosis(20), 27, '+35 % Strahlung im Harten Modus (20 -> 27 RAD)');

  // -25 % Heilung durch Stimpacks
  Game.state.hp = 40;
  Game.state.rads = 0;
  Game.state.maxHp = 110;
  Game.state.inventory = [{ id: 'stimpack', count: 2 }];
  Game.useItem('stimpack');
  assert.equal(Game.state.hp, 70, 'Stimpack heilt im Harten Modus 30 statt 40 HP (-25 %)');

  // Klinik kostet 40 KK statt 25 KK
  Game.state.caps = 30;
  Game.heal();
  assert.equal(Game.state.caps, 30, 'Klinik verweigert Heilung unter 40 KK im Harten Modus');
  Game.state.caps = 45;
  Game.heal();
  assert.equal(Game.state.caps, 5, 'Klinik zieht 40 KK im Harten Modus ab');

  // Eigenes Hardcore-Abzeichen im Status-Tab & Vault Legends
  const hcBadge = WastelandChronicle.getHardcoreBadge(Game.state);
  assert.equal(hcBadge.active, true);
  assert.match(hcBadge.label, /HARTER ÖDLAND-MODUS/);
  Game.state.view = 'char';
  UI.renderCharacterVisuals(window.document.getElementById('view-container'));
  const badgeEl = window.document.getElementById('char-hardcore-mode-badge');
  assert.ok(badgeEl && badgeEl.textContent.includes('HARTER ÖDLAND-MODUS'), 'Hardcore-Modus-Abzeichen im Status-Tab sichtbar');

  const written = {};
  Network.active = true;
  Network.myId = 'uid-hc';
  Network.auth = { currentUser: { uid: 'uid-hc' } };
  Network.db = {
    ref: (path) => ({
      update: async (v) => { written[path] = v; },
      set: async (v) => { written[path] = v; }
    })
  };
  Network.updateHighscore(Game.state);
  assert.equal(written['leaderboard/IRONMAN'].hardcoreMode, true, 'hardcoreMode im Leaderboard gespeichert');

  Network.getHighscores = async () => [written['leaderboard/IRONMAN']];
  await UI.showHighscoreBoard();
  const listEl = window.document.getElementById('highscore-list');
  assert.ok(listEl && listEl.textContent.includes('HARTER MODUS'), 'Ruhmeshalle kennzeichnet Harten Modus');
  UI.leaveDialog();
});

test('22. Minispiele & Integration (v14.0.71): Wiring, Safecracker, Haarklammer-Ersatz, DoorSecurity & Events', async () => {
  const { window, Game } = setupGame();
  const { MiniGames, DoorSecurity, WastelandEvents, UI } = window;
  Game.init(null, null, 0, 'TUEFTLER');
  Game.state.tutorialsSeen = {
    hacking: true, lockpicking: true, defusal: true, memory: true,
    dice: true, wiring: true, safecracker: true
  };
  Game.saveGame = () => {};
  UI.log = () => {};
  UI.switchView = async () => {};

  // 1. MiniGames.wiring: Start ungelöst, Drehen auf solvedRot schließt Stromkreis
  let wireWon = false;
  MiniGames.active = 'wiring';
  MiniGames.wiring.init(() => { wireWon = true; }, () => {}, 2);
  assert.equal(MiniGames.wiring.size, 3);
  assert.equal(MiniGames.wiring.solved, false, 'Schaltkreis startet nicht bereits gelöst');
  for (let r = 0; r < MiniGames.wiring.size; r++) {
    for (let c = 0; c < MiniGames.wiring.size; c++) {
      const tile = MiniGames.wiring.grid[r][c];
      if (tile.isPath) tile.rot = tile.solvedRot;
    }
  }
  assert.equal(MiniGames.wiring.computePower(), true, 'Pfad auf solvedRot schließt den Stromkreis per BFS');
  MiniGames.wiring.end(true);
  await new Promise(r => setTimeout(r, 520));
  assert.equal(wireWon, true, 'Wiring-Erfolg löst onSuccess-Callback aus');

  // 2. MiniGames.safecracker: PER-Hinweis, exact/misplaced-Auswertung und Knacken
  let safeWon = false;
  Game.state.stats.PER = 7;
  MiniGames.active = 'safecracker';
  MiniGames.safecracker.init(() => { safeWon = true; }, () => {}, 6);
  assert.equal(MiniGames.safecracker.digits, 4, 'Schwierigkeit >= 6 nutzt 4 Walzen');
  assert.equal(MiniGames.safecracker.maxAttempts, 6, 'PER >= 6 gibt Bonusversuch');
  MiniGames.safecracker.secret = [4, 7, 2, 9];
  MiniGames.safecracker.setDigit(0, 1);
  MiniGames.safecracker.setDigit(1, 7);
  MiniGames.safecracker.setDigit(2, 9);
  MiniGames.safecracker.setDigit(3, 0);
  MiniGames.safecracker.submit();
  const lastHist = MiniGames.safecracker.history[0];
  assert.equal(lastHist.exact, 1, '1 exakter Treffer (7)');
  assert.equal(lastHist.misplaced, 1, '1 verschobener Treffer (9)');
  assert.match(lastHist.hint, /Walze 1: ▲ höher/, 'PER >= 6 liefert Richtungshinweis');
  MiniGames.safecracker.guess = [4, 7, 2, 9];
  MiniGames.safecracker.submit();
  for (let i = 0; i < 40 && !safeWon; i++) await new Promise(r => setTimeout(r, 50));
  assert.equal(safeWon, true, 'Exakter Code knackt den Tresor');

  // 3. MiniGames.lockpicking: Haarklammer im Inventar rettet vor sofortigem Bruch
  Game.state.inventory = [{ id: 'lockpick', count: 1 }];
  let pickFailed = false;
  MiniGames.active = 'lockpicking';
  MiniGames.lockpicking.init(() => {}, () => { pickFailed = true; }, 5);
  MiniGames.lockpicking.sweetSpot = 80;
  MiniGames.lockpicking.currentAngle = -80;
  MiniGames.lockpicking.health = 5;
  MiniGames.lockpicking.rotateLock();
  assert.equal(pickFailed, false, 'Ersatz-Haarklammer verhindert sofortigen Abbruch');
  assert.equal(MiniGames.lockpicking.health, 100, 'Haltbarkeit wieder auf 100% nach Ersatz');
  assert.equal(MiniGames.lockpicking.getSpareCount(), 0, '1 Haarklammer wurde verbraucht');
  MiniGames._cleanup();

  // 4. DoorSecurity: Supermarkt, Militärbunker, Funkturm, Raider-Lager & Höhle
  assert.equal(DoorSecurity.isUnlocked(Game.state, 'cave'), true, 'Höhle ist ohne Schloss betretbar');
  assert.equal(DoorSecurity.isUnlocked(Game.state, 'market'), false, 'Supermarkt-Rolltor zunächst verschlossen');
  assert.equal(DoorSecurity.getConfig('market').minigame, 'lockpicking');
  assert.equal(DoorSecurity.getConfig('military').minigame, 'hacking');
  assert.equal(DoorSecurity.getConfig('tower').minigame, 'wiring');
  assert.equal(DoorSecurity.getConfig('raider').minigame, 'defusal');

  const capsBefore = Game.state.caps || 0;
  DoorSecurity.markUnlocked(Game.state, 'market', true);
  assert.equal(DoorSecurity.isUnlocked(Game.state, 'market'), true, 'Supermarkt bleibt nach Knacken offen');
  assert.equal(Game.state.statsLog.doorsUnlocked, 1, 'Geknackte Türen werden gezählt');
  assert.ok(Game.state.caps > capsBefore, 'Sauberes Knacken gewährt Kassenrest-Bonus');

  // Not-Zugang bei ungenügendem Attribut kostet HP und öffnet Tür
  Game.state.stats.AGI = 3;
  Game.state.hp = 50;
  const bypassRes = DoorSecurity.bypass(Game.state, 'raider');
  assert.equal(bypassRes.waived, false);
  assert.equal(bypassRes.dmg, 14);
  assert.equal(Game.state.hp, 36);
  assert.equal(DoorSecurity.isUnlocked(Game.state, 'raider'), true);

  // showDungeonWarning zeigt Sicherheitspanel bei verschlossenem Funkturm
  let launchedType = null;
  const origStart = UI.startMinigame;
  UI.startMinigame = (t, onWin) => { launchedType = t; onWin(); return true; };
  let enteredDungeon = false;
  UI.showDungeonWarning(() => { enteredDungeon = true; }, 'tower');
  const secPanel = window.document.getElementById('door-security-panel');
  const crackBtn = window.document.getElementById('btn-door-crack');
  assert.ok(secPanel && secPanel.textContent.includes('HOCHSPANNUNGS-WARTUNGSTÜR'));
  assert.ok(crackBtn, 'Knacken-Button im Dungeon-Dialog sichtbar');
  crackBtn.click();
  assert.equal(launchedType, 'wiring', 'Funkturm-Tür startet wiring-Minispiel');
  assert.equal(enteredDungeon, true, 'Nach Tür-Überbrückung wird Dungeon betreten');
  assert.equal(DoorSecurity.isUnlocked(Game.state, 'tower'), true);

  // 5. WastelandEvents-Direktaktionen starten Minispiele
  const evTypes = [];
  UI.startMinigame = (t) => { evTypes.push(t); return true; };
  const rSafe = WastelandEvents.resolve('vault_safe', 2);
  const rBot = WastelandEvents.resolve('broken_bot', 1);
  const rNest = WastelandEvents.resolve('sniper_nest', 1);
  assert.equal(rSafe.handled, true);
  assert.equal(rBot.handled, true);
  assert.equal(rNest.handled, true);
  assert.deepEqual(evTypes, ['safecracker', 'wiring', 'defusal']);
  UI.startMinigame = origStart;
});

test('23. Basisausrüstung zum Spielstart, Minispiel-Trainer & risikofreier Trainingsmodus', async () => {
  const { window, Game } = setupGame();
  const { UI, MiniGames, Tutorial } = window;
  Game.saveGame = () => {};
  UI.log = () => {};
  UI.switchView = async (v) => { if (Game.state) Game.state.view = v; };
  UI.els = UI.els || {};
  UI.els.view = window.document.getElementById('view-container');

  // 1. Neuer Charakter erhält Vault-Tec Basisausrüstung im Rucksack (Start ausgerüstet: Fäuste + Vault-Anzug)
  Game.init(null, null, 0, 'REKRUT');
  Game.saveGame = () => {};
  assert.equal(Game.state.equip.weapon.id, 'fists');
  assert.equal(Game.state.equip.body.id, 'vault_suit');
  const invIds = Game.state.inventory.map(i => i.id);
  for (const expectedId of ['camp_kit', 'stimpack', 'ammo', 'pipe_pistol', 'switchblade', 'boots_worn', 'lockpick']) {
    assert.ok(invIds.includes(expectedId), `Basisausrüstung ${expectedId} fehlt im Startinventar`);
  }

  // 2. Trainer-Modal listet alle 7 Minispiele und Status
  Game.state.tutorialsSeen = {
    hacking: true, lockpicking: true, defusal: true, memory: true,
    wiring: true, safecracker: true, dice: true
  };
  UI.openMinigameTrainer({ fromTutorial: true });
  const modal = window.document.getElementById('minigame-trainer-modal');
  assert.ok(modal, 'Minispiel-Trainer-Modal geöffnet');
  assert.equal(modal.querySelectorAll('[data-train-game]').length, 7, 'Alle 7 Minispiele im Trainer verfügbar');
  UI.leaveDialog();

  // 3. Training lockpicking: verbraucht keine Haarklammern aus dem Rucksack
  const startPicks = Game.state.inventory.find(i => i.id === 'lockpick').count;
  UI.startMinigamePractice('lockpicking');
  await new Promise(r => setTimeout(r, 70));
  assert.equal(MiniGames.active, 'lockpicking');
  assert.equal(MiniGames.practiceMode, true);
  MiniGames.lockpicking.sweetSpot = 80;
  MiniGames.lockpicking.currentAngle = -80;
  MiniGames.lockpicking.health = 5;
  MiniGames.lockpicking.rotateLock();
  assert.equal(Game.state.inventory.find(i => i.id === 'lockpick').count, startPicks, 'Haarklammer darf im Training nicht verbraucht werden');
  MiniGames.lockpicking.end(null);
  assert.equal(MiniGames.practiceMode, false, 'practiceMode nach Abbruch zurückgesetzt');
  assert.equal(Game.state.minigameTrained.lockpicking, true, 'lockpicking als geübt markiert');

  // 4. Training defusal: kein Schaden/RAD bei Fehler und kein XP-Exploit bei Erfolg
  const hpBefore = Game.state.hp;
  const xpBefore = Game.state.xp;
  UI.startMinigamePractice('defusal');
  await new Promise(r => setTimeout(r, 70));
  MiniGames.defusal.end(false);
  await new Promise(r => setTimeout(r, 300));
  assert.equal(Game.state.hp, hpBefore, 'Kein TP-Verlust bei Fehlversuch im Training');
  assert.equal(Game.state.rads, 0, 'Keine Strahlung bei Fehlversuch im Training');

  UI.startMinigamePractice('defusal');
  await new Promise(r => setTimeout(r, 70));
  MiniGames.defusal.end(true);
  await new Promise(r => setTimeout(r, 300));
  assert.equal(Game.state.xp, xpBefore, 'Kein XP-Exploit im Trainingsmodus');
  assert.equal(Game.state.minigameTrained.defusal, true);

  // 5. Training dice: kein Loot-/Caps-Exploit & sauberer Abbruch via abort()
  const capsBefore = Game.state.caps;
  UI.startMinigamePractice('dice');
  await new Promise(r => setTimeout(r, 70));
  assert.equal(MiniGames.active, 'dice');
  MiniGames.dice.abort();
  assert.equal(Game.state.caps, capsBefore);
  assert.equal(MiniGames.practiceMode, false);
  assert.equal(Game.state.minigameTrained.dice, true);

  // 6. Tutorial prüft Basisausrüstung und Minispiel-Training korrekt
  Tutorial.start();
  Tutorial.zeigen(4);
  const tutBtn = window.document.querySelector('#tutorial-feld [data-tut-weiter]');
  assert.equal(tutBtn.hidden, true, 'Basisausrüstung vor Anlegen noch gesperrt');
  const pipeIdx = Game.state.inventory.findIndex(i => i.id === 'pipe_pistol');
  Game.useItem(pipeIdx);
  Tutorial.pruefen();
  assert.equal(tutBtn.hidden, false, 'Nach Anlegen der Rohrpistole freigeschaltet');
  Tutorial.zeigen(6);
  assert.equal(tutBtn.hidden, false, 'Minispiel-Schritt nach abgeschlossenem Training freigeschaltet');
  Tutorial.pausieren();
});

test('24. Eigene Unikat-Icons & anspruchsvolle Spezial-Quests (multi_trial) für alle 5 Unikate', () => {
  const { window, Game, UI } = setupGame({
    lvl: 9,
    hp: 150,
    maxHp: 150,
    caps: 500,
    perks: { strong_back: 5 },
    completedQuests: ['q_explore', 'q_visit_arroyo', 'q_visit_citadel', 'q_ghost_beacon', 'q_ghost_overseer']
  });

  const uniques = [
    'unique_reaktor_plasma',
    'unique_rusty_carbine',
    'unique_arroyo_coat',
    'unique_citadel_fist',
    'unique_tundra_helm'
  ];
  for (const id of uniques) {
    assert.equal(Game.items[id].iconId, undefined, `${id} darf keinen iconId-Fallback mehr nutzen`);
    assert.equal(Game.itemBildPfad(id), `img/items/${id}.png`, `${id} nutzt eigenes dediziertes Icon`);
  }

  Game.checkNewQuests();
  const specialIds = [
    'q_unique_rusty_carbine',
    'q_unique_arroyo_coat',
    'q_unique_tundra_helm',
    'q_unique_citadel_fist',
    'q_unique_reaktor_plasma'
  ];
  for (const qId of specialIds) {
    const active = Game.state.activeQuests.find(q => q.id === qId);
    assert.ok(active, `Spezial-Quest ${qId} wurde freigeschaltet`);
    assert.equal(active.type, 'multi_trial');
    assert.ok(Array.isArray(active.steps) && active.steps.length >= 4, `${qId} hat mindestens 4 Teilziele`);
  }

  // Test 1: Sammel-Schritt sinkt wieder, wenn Material aus dem Inventar entfernt wird
  Game.addToInventory('ballistic_fiber', 2);
  let carbineQ = Game.state.activeQuests.find(q => q.id === 'q_unique_rusty_carbine');
  assert.equal(carbineQ.steps.find(s => s.target === 'ballistic_fiber').progress, 2);
  Game.removeFromInventory('ballistic_fiber', 1);
  carbineQ = Game.state.activeQuests.find(q => q.id === 'q_unique_rusty_carbine');
  assert.equal(carbineQ.steps.find(s => s.target === 'ballistic_fiber').progress, 1, 'Sammel-Schritt synchronisiert bei Abgabe nach unten');

  // Test 2: Quest darf nicht abschließen, bevor alle Teilschritte erfüllt sind
  for (let i = 0; i < 8; i++) Game.updateQuestProgress('kill', 'raider', 1);
  Game.updateQuestProgress('dungeon_clear', 'raider', 1);
  Game.addToInventory('gold_circuit', 2);
  assert.ok(!Game.state.completedQuests.includes('q_unique_rusty_carbine'), 'Fehlendes Ballistik-Faser verhindert vorzeitigen Abschluss');

  // Letztes fehlendes Teilziel nachliefern -> Abschluss + Unikat-Vergabe
  Game.addToInventory('ballistic_fiber', 1);
  assert.ok(Game.state.completedQuests.includes('q_unique_rusty_carbine'), 'Prüfung der Staubläufer abgeschlossen');
  const carbine = Game.state.inventory.find(i => i.id === 'unique_rusty_carbine');
  assert.ok(carbine, 'Staubläufer-Karabiner ★ über Spezial-Quest erhalten');

  // Test 3: Wenn Unikat bereits im Besitz/ausgerüstet ist, wird es auf Stufe +1 veredelt
  Game.addToInventory('unique_citadel_fist', 1);
  Game.useItem(Game.state.inventory.findIndex(i => i.id === 'unique_citadel_fist'));
  assert.equal(Game.state.equip.weapon?.id, 'unique_citadel_fist');
  for (let i = 0; i < 6; i++) Game.updateQuestProgress('kill', 'superMutant', 1);
  Game.updateQuestProgress('dungeon_clear', 'military', 1);
  Game.addToInventory('titanium', 4);
  Game.addToInventory('ultracite', 3);
  assert.ok(Game.state.completedQuests.includes('q_unique_citadel_fist'));
  assert.equal(window.EquipmentUpgrade.getLevel(Game.state.equip.weapon), 1, 'Bereits besessener Stahlbrecher ★ wird auf +1 veredelt');

  // Journal-Rendering zeigt Spezial-Sektion & Schritt-Checkliste
  const qList = window.document.createElement('div');
  qList.id = 'quest-list';
  window.document.body.appendChild(qList);
  UI.renderQuests();
  const qHtml = qList.innerHTML;
  assert.ok(qHtml.includes('Spezial-Aufträge: Unikat-Prüfungen'), 'Spezial-Sektion im Journal gerendert');
  assert.ok(qHtml.includes('Herz aus grünem Feuer ★'), 'Endgame-Unikat-Quest sichtbar');
});

test('25. MP-Verbindungsstärkung: Firebase-Coop-Retry bei Netz-Aussetzer & Network.reconnect()/.info/connected', async () => {
  // 1. createFirebaseCoopClient wiederholt transiente Netzwerkfehler, bricht bei PERMISSION_DENIED aber sofort ab
  let readAttempts = 0;
  let deniedAttempts = 0;
  const fakeNetwork = {
    active: true,
    myId: 'alice',
    sessionId: 'sess_1',
    auth: { currentUser: { uid: 'alice' } },
    db: {
      ref(path) {
        return {
          async once() {
            if (path.includes('flaky')) {
              readAttempts++;
              if (readAttempts < 3) throw new Error('network timeout');
              return { exists: () => true, val: () => ({ id: 'a'.repeat(32), state: 'active', host: 'alice', guest: 'bob', until: Date.now() + 60000 }) };
            }
            if (path.includes('denied')) {
              deniedAttempts++;
              const err = new Error('PERMISSION_DENIED');
              err.code = 'PERMISSION_DENIED';
              throw err;
            }
            return { exists: () => false, val: () => null };
          },
          async set() {}
        };
      }
    }
  };
  const client = createFirebaseCoopClient({
    network: fakeNetwork,
    identity: { check() {} },
    crypto: webcrypto
  });
  const metaFlaky = await client.readMeta('a'.repeat(32).replace(/a/, 'f').replace(/^./, 'a'));
  // Test read retry via findMyTeam / readMeta on flaky path
  let teamReadAttempts = 0;
  const flakyTeamClient = createFirebaseCoopClient({
    network: {
      ...fakeNetwork,
      db: {
        ref(path) {
          return {
            async once() {
              if (path === `coopDirect/teams/${'a'.repeat(32)}/meta`) {
                teamReadAttempts++;
                if (teamReadAttempts < 3) throw new Error('network disconnected');
                return { exists: () => true, val: () => ({ id: 'a'.repeat(32), state: 'active', host: 'alice', guest: 'bob', until: Date.now() + 60000 }) };
              }
              if (path === `coopDirect/teams/${'b'.repeat(32)}/meta`) {
                deniedAttempts++;
                const err = new Error('PERMISSION_DENIED');
                err.code = 'PERMISSION_DENIED';
                throw err;
              }
              return { exists: () => false, val: () => null };
            }
          };
        }
      }
    },
    identity: { check() {} },
    crypto: webcrypto
  });
  const recoveredMeta = await flakyTeamClient.readMeta('a'.repeat(32));
  assert.equal(teamReadAttempts, 3, 'readMeta wiederholt transiente Netzwerkfehler bis zu 2×');
  assert.equal(recoveredMeta.state, 'active');
  await assert.rejects(flakyTeamClient.readMeta('b'.repeat(32)), /PERMISSION_DENIED/);
  assert.equal(deniedAttempts, 1, 'PERMISSION_DENIED wird niemals unnötig wiederholt');
  assert.equal(metaFlaky, null);

  // 2. Network.monitorConnection & Network.reconnect() aktualisieren ConnectionState sauber
  const { window } = setupGame();
  const { Network, UI } = window;
  const states = [];
  UI.setConnectionState = s => states.push(s);
  let connectedCb = null;
  let goOnlineCalls = 0;
  let heartbeatWrites = 0;
  Network.active = true;
  Network.myId = 'alice';
  Network.sessionId = 'sess_1';
  Network.auth = { currentUser: { uid: 'alice' } };
  Network.sessionRef = null;
  Network.db = {
    goOnline() { goOnlineCalls++; },
    ref(path) {
      if (path === '.info/connected') {
        return {
          on(_ev, cb) { connectedCb = cb; return cb; },
          off() { connectedCb = null; }
        };
      }
      return {
        once: async () => ({ val: () => 0 }),
        set: async () => { heartbeatWrites++; },
        off() {}
      };
    }
  };
  Network.monitorConnection();
  assert.ok(typeof connectedCb === 'function', '.info/connected Listener aktiv');
  connectedCb({ val: () => false });
  assert.equal(Network.connectionOnline, false);
  assert.equal(states.at(-1), 'reconnecting');

  const rec = await Network.reconnect();
  assert.equal(rec.ok, true);
  assert.equal(goOnlineCalls, 1, 'reconnect() triggert db.goOnline()');
  assert.ok(heartbeatWrites >= 1, 'reconnect() sendet frischen Heartbeat');
  assert.equal(states.at(-1), 'online');

  await Network.disconnect();
  assert.equal(connectedCb, null, 'disconnect() räumt .info/connected Listener sauber auf');
});


