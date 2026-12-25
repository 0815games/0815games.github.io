import { test } from 'node:test';
import assert from 'node:assert/strict';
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

test('v15.69: Begleiter-Ausrüstungsslots stärken Schaden, Schutz und Traglast', () => {
  const { w, dom } = setupGame();
  try {
    const cs = w.CompanionSystem;
    cs.unlock('rex', true);
    const baseSlots = cs.getSlotBonus(w.Game.state);
    cs.setStance('defensive');
    const baseDef = cs.getDefenseReduction(w.Game.state);

    w.Game.state.inventory.push({ id: 'hunting_rifle', count: 1 });
    w.Game.state.inventory.push({ id: 'combat_armor', count: 1 });
    const wIdx = w.Game.state.inventory.findIndex(i => i.id === 'hunting_rifle');
    assert.equal(cs.equipItem('rex', wIdx), true);
    const aIdx = w.Game.state.inventory.findIndex(i => i.id === 'combat_armor');
    assert.equal(cs.equipItem('rex', aIdx), true);

    const eq = cs.getEquip('rex', w.Game.state);
    assert.equal(eq.weapon?.id, 'hunting_rifle');
    assert.equal(eq.armor?.id, 'combat_armor');
    const bonus = cs.getEquipBonus('rex', w.Game.state);
    assert.ok(bonus.dmgBonus >= 7, 'Waffenbonus für Begleiter wirkt');
    assert.ok(bonus.defReduction > 0, 'Rüstungsbonus schützt Spieler');
    assert.equal(cs.getSlotBonus(w.Game.state), baseSlots + 1, 'Begleiter-Rüstung gibt +1 Slot');
    assert.ok(cs.getDefenseReduction(w.Game.state) > baseDef, 'Schadensreduktion steigt mit Begleiter-Rüstung');

    w.Math.random = () => 0.5;
    const foe = { name: 'Raider', hp: 100, maxHp: 100 };
    const fu = cs.performFollowUp(foe, { log() {} });
    assert.ok(fu && fu.dmg > 0 && foe.hp < 100, 'Folgeangriff mit ausgerüsteter Waffe trifft');

    assert.equal(cs.unequipItem('rex', 'weapon'), true);
    assert.equal(cs.getEquip('rex', w.Game.state).weapon, null);
    assert.ok(w.Game.state.inventory.some(i => i.id === 'hunting_rifle'), 'Abgelegte Waffe kehrt ins Inventar zurück');
  } finally {
    dom.window.close();
  }
});

test('v15.69: Begleiter-Lagerfeuer-Dialoge, Nebenquests & Companions/Camp UI', () => {
  const { w, dom } = setupGame();
  try {
    const cs = w.CompanionSystem;
    cs.unlock('boone', true);
    w.Game.state.hp = 80;
    w.Game.state.maxHp = 100;
    w.Game.state.camp = { deployed: true, level: 1, storage: [] };

    const res1 = cs.talkAtCampfire('boone', w.Game.state);
    assert.ok(res1 && res1.line && res1.gainedXp === true && res1.healed === 4);
    assert.equal(w.Game.state.hp, 84);
    const res2 = cs.talkAtCampfire('boone', w.Game.state);
    assert.equal(res2.gainedXp, false, 'Maximal +1 Loyalität je Stufe über Lagerfeuer');

    // Persönliche Begleiter-Nebenquests existieren & geben Bindungs-XP
    for (const qId of ['q_bond_rex', 'q_bond_ede', 'q_bond_boone']) {
      assert.ok(w.Game.questDefs.some(q => q.id === qId), `${qId} ist registriert`);
    }
    w.Game.state.completedQuests.push('q_companion_boone');
    w.Game.checkNewQuests();
    const bondQ = w.Game.state.activeQuests.find(q => q.id === 'q_bond_boone');
    assert.ok(bondQ, 'q_bond_boone wird nach Rekrutierung freigeschaltet');
    const xpBefore = w.Game.state.companions.xp.boone || 0;
    w.Game.updateQuestProgress('kill_with_companion', 'raider', 4);
    assert.ok((w.Game.state.companions.xp.boone || 0) >= xpBefore + 3, 'Abschluss von q_bond_boone erhöht Loyalität');

    // UI-Ansichten
    w.UI.renderCompanions();
    assert.ok(w.document.querySelector('[data-comp-talk="boone"]'), 'Gesprächs-Button im Begleiter-Treff');
    assert.ok(w.document.querySelector('[data-comp-equip-box="boone"]'), 'Ausrüstungs-Slots im Begleiter-Treff');
    w.UI.renderCamp(true);
    assert.ok(w.document.getElementById('camp-companion-talk-btn'), 'Lagerfeuer-Plausch im Camp');
  } finally {
    dom.window.close();
  }
});

test('v15.69: Lebendige Fraktionen (Eskorte/Schmuggel/Sabotage, Sektor-Kontrolle, Rabatt & Eliteware)', () => {
  const { w, dom } = setupGame();
  try {
    const cr = w.CityReputation;
    const cid = 'rusty_springs';
    w.Game.state.currentCityId = cid;
    assert.equal(cr.getFactionControl(w.Game.state, cid), 25);

    const ops = cr.ensureFactionOps(w.Game.state, cid);
    assert.equal(ops.length, 3);
    assert.deepEqual(Array.from(ops.map(o => o.kind)), ['escort', 'smuggle', 'sabotage']);

    const escortOp = ops.find(o => o.kind === 'escort');
    assert.equal(cr.acceptFactionOp(cid, escortOp.id), true);
    cr.onFactionOpProgress('escort', 2, w.Game.state);
    assert.equal(cr.claimFactionOp(cid, escortOp.id), true);
    assert.ok(cr.getFactionControl(w.Game.state, cid) >= 43);

    // Kontrolle >= 50% -> -10% zusätzlicher Händlerrabatt
    cr.addControl(w.Game.state, cid, 12, 'Test');
    assert.ok(cr.getFactionControl(w.Game.state, cid) >= 50);
    const rankFactor = cr.getRank(w.Game.state, cid).shopFactor;
    assert.equal(cr.getShopFactor(w.Game.state, cid), Number((rankFactor * 0.90).toFixed(2)));

    // Kontrolle >= 75% -> Fraktions-Eliteware beim Händler
    cr.addControl(w.Game.state, cid, 25, 'Hochburg');
    assert.ok(cr.getFactionControl(w.Game.state, cid) >= 75);
    w.Game.checkShopRestock();
    assert.ok((w.Game.state.shop.stock.carbine_10mm || 0) >= 1, 'Elite-Waffe im Laden freigeschaltet');
    assert.ok((w.Game.state.shop.stock.riot_shotgun || 0) >= 1, 'Riot-Schrotflinte im Laden freigeschaltet');

    w.UI.renderBountyBoard();
    assert.ok(w.document.getElementById('faction-ops-section'), 'Fraktions-Operationen auf dem Schwarzen Brett');
    w.UI.renderShop('buy');
    assert.ok(w.document.getElementById('shop-faction-control-banner'), 'Fraktions-Rabatt-/Elite-Banner im Laden');

    // Read-only Snapshot Check + CoopWalkActionGuard Sperre
    const snap = { companions: { active: 'rex', unlocked: ['rex'], equip: {} }, factionControl: { rusty_springs: 60 } };
    assert.deepEqual({ ...w.CompanionSystem.getEquip('rex', snap) }, { weapon: null, armor: null });
    assert.equal(cr.getFactionControl(snap, 'rusty_springs'), 60);

    w.CoopWalkActionGuard = { isBlocked: () => true };
    assert.equal(w.CompanionSystem.equipItem('rex', 0), false);
    assert.equal(w.CompanionSystem.unequipItem('rex', 'weapon'), false);
    assert.equal(w.CompanionSystem.talkAtCampfire('rex', w.Game.state), null);
    assert.equal(cr.addControl(w.Game.state, cid, 10), 0);
    assert.equal(cr.acceptFactionOp(cid, 'x'), false);
    assert.equal(cr.claimFactionOp(cid, 'x'), false);
  } finally {
    dom.window.close();
  }
});
