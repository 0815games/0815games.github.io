// Rohfleisch und Lagerschrank.
//
// Zwei Ergänzungen zu Version 14.0.2, die zusammengehören: Rohfleisch ist
// erstmals essbar (mehr RAD, weniger Heilung als gebraten), und das Lager
// bekommt einen Schrank. Beides betrifft dasselbe Problem — unterwegs ist das
// Inventar eng, und wer Beute sammelt, musste bisher wegwerfen statt einlagern.
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {loadBundle} from './helpers/load-bundle.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

function freshGame(overrides = {}) {
  const {window} = loadBundle(join(ROOT, 'app.js'));
  const {Game, UI} = window;
  window.Game.state = {
    inventory: [], caps: 1000, equip: {}, perks: {}, special: {}, playerName: 'Test',
    lvl: 5, saveSlot: 0, maxHp: 100, hp: 100, maxSlots: 50, rads: 0, xp: 0,
    quests: [], activeQuests: [], completedQuests: [], knownRecipes: [],
    explored: {}, discoveredPOIs: {}, sector: {x: 0, y: 0}, player: {x: 0, y: 0},
    dungeonLevel: 0, zone: 'Ödland', view: 'map', isGameOver: false,
    stats: {STR: 5, PER: 5, END: 5, INT: 5, AGI: 5, LUC: 5, CHA: 5},
    ...overrides
  };
  Game.saveGame = () => {};
  UI.log = () => {};
  UI.update = () => {};
  UI.renderInventory = () => {};
  UI.showGameOver = () => {};
  return {window, Game, UI, state: window.Game.state};
}

function camp(overrides = {}) {
  const spiel = freshGame({
    camp: {level: 1, sector: {x: 0, y: 0}, x: 0, y: 0, storage: []},
    ...overrides
  });
  return spiel;
}

// ---------------------------------------------------------------- Rohfleisch

const ROH = ['meat_roach', 'meat_fly', 'meat_mole', 'meat_dog', 'meat_lurk', 'meat_scorp', 'meat_yao'];

test('jedes rohe Fleischstück hat einen Esswert', () => {
  const {Game} = freshGame();
  for (const id of ROH) {
    const def = Game.items[id];
    assert.ok(def, `${id} fehlt im Katalog`);
    assert.ok(def.raw, `${id} ist nicht essbar (kein raw-Feld)`);
    assert.ok(def.raw.heal > 0, `${id} heilt nicht`);
    assert.ok(def.raw.rad > 0, `${id} verstrahlt nicht`);
  }
});

test('roh essen heilt und verstrahlt', () => {
  const {Game, state} = freshGame();
  state.hp = 50;
  state.inventory = [{id: 'meat_roach', count: 2}];

  Game.useItem(0, 1);

  const def = Game.items.meat_roach;
  assert.equal(state.hp, 50 + def.raw.heal, 'Heilung stimmt nicht');
  assert.equal(state.rads, def.raw.rad, 'RAD stimmt nicht');
  assert.equal(state.inventory[0].count, 1, 'es wurde nicht genau ein Stück verbraucht');
});

test('rohes Fleisch verstrahlt deutlich mehr als gebratenes', () => {
  const {Game} = freshGame();
  const paare = [['meat_roach', 'cooked_roach'], ['meat_mole', 'cooked_mole'], ['meat_scorp', 'cooked_scorp']];
  for (const [roh, gebraten] of paare) {
    assert.ok(Game.items[roh].raw.rad > Game.items[gebraten].rad,
      `${roh} verstrahlt nicht mehr als ${gebraten}`);
    assert.ok(Game.items[roh].raw.heal < Game.items[gebraten].val,
      `${roh} heilt nicht weniger als ${gebraten} - dann gäbe es keinen Grund zu braten`);
  }
});

test('roh essen bei vollen HP verstrahlt nicht', () => {
  const {Game, state} = freshGame();
  state.hp = 100;
  state.inventory = [{id: 'meat_roach', count: 1}];

  Game.useItem(0, 1);

  assert.equal(state.rads, 0, 'RAD trotz vollem Leben');
  assert.equal(state.inventory.length, 1, 'Item wurde trotzdem verbraucht');
});

test('rohes Fleisch lässt sich weiterhin zum Braten verwenden', () => {
  const {Game} = freshGame();
  const rezepte = (Game.recipes || []).filter(r => r.type === 'cooking');
  const verbraucht = rezepte.flatMap(r => Object.keys(r.req));
  for (const id of ROH) {
    assert.ok(verbraucht.includes(id), `${id} wird in keinem Kochrezept verwendet - roh essen wäre die einzige Verwendung`);
  }
});

// -------------------------------------------------------------- Lagerschrank

test('der Schrank wächst mit der Lagerstufe', () => {
  const {Game, state} = camp();
  const stufen = [];
  for (let lvl = 1; lvl <= 10; lvl++) {
    state.camp.level = lvl;
    stufen.push(Game.getCampStorageSlots());
  }
  assert.equal(stufen[0], 10, 'Stufe 1 hat nicht 10 Plätze');
  assert.equal(stufen[9], 55, 'Stufe 10 hat nicht 55 Plätze');
  for (let i = 1; i < stufen.length; i++) {
    assert.ok(stufen[i] > stufen[i - 1], `Stufe ${i + 1} bringt keinen Platz dazu`);
  }
});

test('Einlagern nimmt das Item aus dem Rucksack', () => {
  const {Game, state} = camp();
  state.inventory = [{id: 'stimpack', count: 5}];

  const ok = Game.storeInCamp(0, 3);

  assert.equal(ok, true);
  assert.equal(state.inventory[0].count, 2, 'Rucksack wurde nicht geleert');
  assert.equal(Game.getCampStorage()[0].count, 3, 'Schrank hat nicht 3');
});

test('Einlagern ohne Menge nimmt den ganzen Stapel', () => {
  const {Game, state} = camp();
  state.inventory = [{id: 'screws', count: 12}];

  Game.storeInCamp(0);

  assert.equal(state.inventory.length, 0, 'Stapel blieb im Rucksack');
  assert.equal(Game.getCampStorageUsed(), 1);
  assert.equal(Game.getCampStorage()[0].count, 12);
});

test('gleiche Ware landet im selben Schrankfach', () => {
  const {Game, state} = camp();
  state.inventory = [{id: 'stimpack', count: 3}];
  Game.storeInCamp(0);
  state.inventory = [{id: 'stimpack', count: 4}];
  Game.storeInCamp(0);

  assert.equal(Game.getCampStorageUsed(), 1, 'zwei Fächer statt einem');
  assert.equal(Game.getCampStorage()[0].count, 7);
});

test('der Schrank hat eine feste Grenze', () => {
  const {Game, state} = camp();
  const ids = ['stimpack', 'radaway', 'screws', 'gears', 'cloth',
               'duct_tape', 'adhesive', 'springs', 'circuit', 'junk_metal'];
  state.inventory = ids.map(id => ({id, count: 1}));
  for (let i = 0; i < 10; i++) Game.storeInCamp(0);
  assert.equal(Game.getCampStorageUsed(), 10);

  state.inventory = [{id: 'radx', count: 1}];
  const ok = Game.storeInCamp(0);

  assert.equal(ok, false, 'das elfte Teil wurde angenommen');
  assert.equal(Game.getCampStorageUsed(), 10);
  assert.equal(state.inventory.length, 1, 'das abgelehnte Item ist trotzdem verschwunden');
});

test('Entnehmen legt die Ware zurück in den Rucksack', () => {
  const {Game, state} = camp();
  state.inventory = [{id: 'screws', count: 8}];
  Game.storeInCamp(0);

  const ok = Game.takeFromCamp(0, 3);

  assert.equal(ok, true);
  assert.equal(Game.getCampStorage()[0].count, 5, 'Schrank stimmt nicht');
  const imRucksack = state.inventory.find(i => i.id === 'screws');
  assert.equal(imRucksack.count, 3, 'Rucksack stimmt nicht');
});

test('Entnehmen bei vollem Rucksack wird abgelehnt', () => {
  const {Game, state} = camp();
  state.inventory = [{id: 'screws', count: 5}];
  Game.storeInCamp(0);

  // Rucksack künstlich füllen
  state.maxSlots = 1;
  state.stats.STR = 0;
  state.equip = {};
  Game.getMaxSlots = () => 0;

  const ok = Game.takeFromCamp(0);

  assert.equal(ok, false);
  assert.equal(Game.getCampStorage()[0].count, 5, 'Ware verschwand beim abgelehnten Entnehmen');
});

test('ein eingepacktes Lager nimmt den Schrank mit', () => {
  const {Game, state} = camp();
  state.inventory = [{id: 'stimpack', count: 2}];
  Game.storeInCamp(0);

  Game.packCamp();

  assert.equal(state.camp, null, 'Lager wurde nicht abgebaut');
  assert.equal((state.savedCampStorage || []).length, 1, 'Schrankinhalt ging beim Abbauen verloren');
  assert.equal(state.savedCampStorage[0].count, 2);
});

test('ein neu aufgeschlagenes Lager bringt den Schrank zurück', () => {
  const {Game, state} = camp();
  // Zustand wie nach packCamp():
  state.camp = null;
  state.inventory = [{id: 'camp_kit', count: 1}];
  state.savedCampStorage = [{id: 'gears', count: 4}];
  state.savedCampLevel = 3;
  state.caps = 500;
  state.zone = 'Ödland';
  state.dungeonLevel = 0;

  Game.deployCamp(0, true);

  assert.ok(state.camp, 'Lager wurde nicht aufgeschlagen');
  assert.equal(state.camp.level, 3, 'Stufe ging verloren');
  assert.equal(Game.getCampStorageUsed(), 1, 'Schrank ist leer');
  assert.equal(Game.getCampStorage()[0].count, 4);
});

test('Truhe bewahrt legendäre Daten beim Ein- und Auslagern', () => {
  const {Game, state} = camp();
  const waffe = {id: 'pistol_10mm', count: 1, uid: 'einzigartig', isLegendary: true, name: 'Stern', dmg: 47, props: {dmgMult: 1.5}};
  state.inventory = [structuredClone(waffe)];
  assert.equal(Game.storeInCamp(0), true);
  assert.equal(Game.takeFromCamp(0), true);
  assert.deepEqual(JSON.parse(JSON.stringify(state.inventory[0])), waffe);
});

test('volle Truhe erlaubt vorhandenen Stapel; zu voller Rucksack verliert keine Ware', () => {
  const {Game, state} = camp();
  state.camp.storage = Array.from({length: 10}, (_, i) => ({id: i ? `item${i}` : 'ammo_10mm', count: 99}));
  state.inventory = [{id: 'ammo_10mm', count: 50}];
  assert.equal(Game.storeInCamp(0), true);
  assert.equal(state.camp.storage[0].count, 149);
  Game.getMaxSlots = () => 1;
  assert.equal(Game.takeFromCamp(0), false);
  assert.equal(state.camp.storage[0].count, 149);
  assert.equal(state.inventory.length, 0);
  assert.equal(Game.takeFromCamp(0, 100), true);
  assert.equal(state.inventory[0].count, 100);
  assert.equal(state.camp.storage[0].count, 49);
});

test('Zeltbausatz ist wiederverwendbar und wird nicht eingelagert', () => {
  const {Game, state} = camp();
  state.inventory = [{id: 'camp_kit', count: 1}];
  assert.equal(Game.storeInCamp(0), false);
  assert.equal(state.inventory[0].id, 'camp_kit');
  assert.equal(state.camp.storage.length, 0);
});

test('Nuka Cola heilt 15 TP wie in den Daten und wird gespeichert', () => {
  const {Game, state} = freshGame();
  let speicherungen = 0; Game.saveGame = () => { speicherungen++; };
  state.hp = 50; state.inventory = [{id: 'nuka_cola', count: 1}];
  Game.useItem(0);
  assert.equal(Game.items.nuka_cola.val, 15);
  assert.match(Game.items.nuka_cola.desc, /\+15 HP/);
  assert.equal(state.hp, 65);
  assert.equal(state.rads, 5);
  assert.equal(state.caps, 1001);
  assert.ok(speicherungen > 0);
});

test('Bausatz erforderlich, kostenloser Aufbau und Umzug erhalten Stufe und Inhalt', () => {
  const {Game, UI, state} = freshGame({caps: 0, camp: null});
  UI.switchView = () => {};
  Game.deployCamp(undefined, true);
  assert.equal(state.camp, null);
  state.inventory.push({id: 'camp_kit', count: 1});
  Game.deployCamp(undefined, true);
  assert.ok(state.camp);
  assert.equal(state.caps, 0);
  state.camp.level = 2;
  state.camp.storage = [{id: 'cloth', count: 2}];
  Game.packCamp();
  Game.deployCamp(undefined, true);
  assert.equal(state.camp.level, 2);
  assert.equal(state.camp.storage[0].count, 2);
  assert.equal(state.inventory[0].id, 'camp_kit');
});

test('Schlafen speichert und heilt nach tödlicher Strahlung nicht', () => {
  const {Game, state} = camp({hp: 50});
  let saves = 0;
  Game.saveGame = () => saves++;
  Game.restInCamp();
  assert.equal(saves, 1);
  assert.equal(state.rads, 5);
  assert.equal(state.hp, 78);
  state.rads = 99; state.hp = 1;
  Game.restInCamp();
  assert.equal(state.isGameOver, true);
  assert.equal(state.hp, 0);
  assert.equal(saves, 2);
});

test('Händler ergänzt alte Bestände und verkauft alle Ausbau-Materialien und Bausatz', () => {
  const {Game, UI, state} = freshGame({shop: {nextRestock: Date.now() + 3600000, stock: {cloth: 0}, merchantCaps: 1000}});
  UI.error = () => {};
  Game.checkShopRestock();
  assert.equal(state.shop.stock.cloth, 0);
  for (let level = 1; level < 10; level++) {
    const cost = Game.getCampUpgradeCost(level);
    assert.ok(Object.hasOwn(state.shop.stock, cost.id), cost.id);
    assert.ok(Game.items[cost.id]);
  }
  Game.buyItem('camp_kit', 1);
  assert.equal(state.inventory.filter(i => i.id === 'camp_kit').length, 1);
  const caps = state.caps;
  Game.buyItem('camp_kit', 1);
  assert.equal(state.caps, caps);
});

test('neuer Charakter startet unmittelbar mit einem Zelt-Bausatz', async () => {
  const {window, Game, UI} = freshGame();
  Game.initCache = () => {};
  Game.syncAmmo = () => {};
  Game.recalcStats = () => {};
  Game.checkNewQuests = () => {};
  Game.loadSector = () => {};
  UI.switchView = () => Promise.resolve();
  UI.els.gameOver = null;
  UI.showPermadeathWarning = () => {};
  Game.init(null, null, 0, 'Test');
  assert.ok(Game.state.inventory.some(i => i.id === 'camp_kit' && i.count === 1));
  assert.equal(Game.state.caps, 50);
  window.close();
});

test('Aufbaubestätigung vom Kartensymbol funktioniert ohne Inventarindex', () => {
  const {Game, UI, state} = freshGame({camp: null, caps: 0, inventory: [{id: 'camp_kit', count: 1}]});
  UI.switchView = () => {};
  UI.els.dialog = {style: {}, innerHTML: ''};
  Game.deployCamp();
  assert.equal(state.camp, null);
  assert.match(UI.els.dialog.innerHTML, /Game\.deployCamp\(null, true\)/);
  assert.match(UI.els.dialog.innerHTML, /kostenlos/);
  Game.deployCamp(null, true);
  assert.ok(state.camp);
});

test('Zelt-Starthilfe ist einmalig, auch bei vollem Inventar und bestehendem Lager', () => {
  const {Game, state} = freshGame({inventory: Array.from({length: 50}, () => ({id:'junk_metal', count:1})), camp: {level: 2, storage: []}});
  assert.equal(Game.nachruestenZelt(), true);
  assert.equal(state.inventory.length, 51);
  assert.equal(state.inventory.at(-1).id, 'camp_kit');
  state.inventory.pop();
  assert.equal(Game.nachruestenZelt(), false);
  assert.equal(state.inventory.length, 50);
});

test('Zelt-Starthilfe dupliziert weder vorhandenen noch eingelagerten Bausatz', () => {
  for (const key of ['inventory', 'savedCampStorage', 'campStorage']) {
    const {Game, state} = freshGame({camp: {level: 1, storage: []}});
    const bausatz = {id: 'camp_kit', count: 1, uid: 'alt'};
    if (key === 'campStorage') state.camp.storage.push(bausatz);
    else state[key] = [bausatz];
    assert.equal(Game.nachruestenZelt(), false);
    assert.equal(state.zeltStarthilfeErhalten, true);
    assert.deepEqual(JSON.parse(JSON.stringify(bausatz)), {id:'camp_kit', count:1, uid:'alt'});
    assert.equal(state.inventory.filter(i => i.id === 'camp_kit').length, key === 'inventory' ? 1 : 0);
  }
});

test('Schlafvorschau rechnet Schutz und Rundungsrest ohne Änderung und stimmt mit Schlaf überein', () => {
  const {Game, state} = camp({hp: 20, rads: 10, radRest: 0.75});
  Game.equipBonus = key => key === 'RAD_RESIST' ? 30 : 0;
  Game.buffBonus = () => 0;
  const vorher = Game.campSchlafVorschau();
  assert.equal(vorher.dosis, 4);
  assert.equal(state.radRest, 0.75);
  Game.restInCamp();
  assert.equal(state.rads, vorher.radDanach);
  assert.equal(state.hp, vorher.hpDanach);
  assert.equal(state.radRest, 0.25);
});

test('Schlafdialog warnt vor tödlicher Strahlung und Abbrechen ändert nichts', async () => {
  const {window, Game, UI, state} = camp({view:'camp', hp: 1, rads: 99});
  let options;
  window.PipDialog = {confirm: async opt => { options = opt; return false; }};
  await UI.schlafBestaetigen();
  assert.match(options.text, /tödlich/);
  assert.match(options.text, /TP 1 → 0/);
  assert.equal(state.hp, 1);
  assert.equal(state.rads, 99);
  assert.equal(state.inDialog, undefined);
});

test('Schlafdialog führt nur bestätigte und unveränderte Vorschau aus', async () => {
  const {window, UI, state} = camp({view:'camp', hp: 40});
  window.PipDialog = {confirm: async () => true};
  await UI.schlafBestaetigen();
  assert.equal(state.rads, 5);
  assert.equal(state.hp, 68);
  state.hp = 40;
  window.PipDialog.confirm = async () => { state.rads = 20; return true; };
  await UI.schlafBestaetigen();
  assert.equal(state.hp, 40);
  assert.equal(state.rads, 20);
});

test('Laden eines alten Spielstands vergibt und speichert die einmalige Starthilfe', () => {
  const {window, Game, UI, state} = freshGame({camp: null, inventory: [{id:'cloth', count:3}]});
  Game.initCache = () => {};
  Game.heileAusruestung = () => {};
  Game.syncAmmo = () => {};
  Game.recalcStats = () => {};
  Game.checkNewQuests = () => {};
  Game.loadSector = () => {};
  UI.switchView = () => Promise.resolve();
  UI.els.gameOver = null;
  let saves = 0;
  Game.saveGame = () => saves++;
  Game.init(state, null, 0);
  assert.equal(state.inventory.filter(i => i.id === 'camp_kit').length, 1);
  assert.equal(state.zeltStarthilfeErhalten, true);
  assert.equal(saves, 1);
  Game.init(state, null, 0);
  assert.equal(state.inventory.filter(i => i.id === 'camp_kit').length, 1);
  assert.equal(saves, 1);
  window.close();
});
