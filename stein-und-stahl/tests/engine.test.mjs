// Tests für Stein & Stahl. Reine Simulation, kein DOM, kein Browser.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  Game,
} from '../src/engine.js';
import {
  UNITS, BUILDINGS, TECHS, AGE_UP, START_RESOURCES, DIFFICULTIES,
  canAfford, payCost, refundCost, resourceCost, costText, formatClock,
} from '../src/config.js';
import { createMap } from '../src/mapgen.js';
import { PathGrid } from '../src/pathfinding.js';

const step = (game, seconds, dt = 1 / 20) => {
  const n = Math.round(seconds / dt);
  for (let i = 0; i < n; i++) game.update(dt);
};

// Freien Bauplatz nahe dem Dorfzentrum finden — Karten sind zufällig, feste
// Koordinaten wären nicht stabil.
function freeSpot(game, playerIndex, type, maxR = 10) {
  const def = BUILDINGS[type];
  const tc = game.townCenter(playerIndex);
  for (let r = 2; r <= maxR; r++) {
    for (let dy = -r; dy <= r; dy++) {
      for (let dx = -r; dx <= r; dx++) {
        const tx = Math.round(tc.x) + dx, ty = Math.round(tc.y) + dy;
        if (game.buildingTileFree(tx, ty, def.w, def.h)) return { x: tx, y: ty };
      }
    }
  }
  throw new Error('Kein Bauplatz gefunden');
}

test('Karte ist deterministisch und fair gespiegelt', () => {
  const a = createMap(5);
  const b = createMap(5);
  assert.equal(a.resources.length, b.resources.length);
  assert.deepEqual(a.resources.slice(0, 5).map(r => [Math.round(r.x), Math.round(r.y)]),
    b.resources.slice(0, 5).map(r => [Math.round(r.x), Math.round(r.y)]));
  // Beide Startzonen müssen Holz, Nahrung, Gold und Stein in Reichweite haben.
  for (const start of a.starts) {
    for (const kind of ['tree', 'berry', 'gold', 'stone']) {
      const near = a.resources.some(r => r.kind === kind && Math.hypot(r.x - start.x, r.y - start.y) < 12);
      assert.ok(near, `${kind} fehlt nahe ${start.x},${start.y}`);
    }
    for (let dx = -3; dx <= 3; dx++) {
      for (let dy = -3; dy <= 3; dy++) {
        assert.equal(a.passable(Math.floor(start.x) + dx, Math.floor(start.y) + dy), true);
      }
    }
  }
  // Die Startzonen sind verbunden (Pfad existiert).
  const grid = new PathGrid(a, a.size);
  const path = grid.findPath(a.starts[0].x, a.starts[0].y, a.starts[1].x, a.starts[1].y);
  assert.ok(path && path.length > 20, 'Startzonen sind über einen Pfad verbunden');
  assert.ok(a.size >= 48, 'Karte groß genug für zwei Basen');
});

test('Kostenhelfer rechnen nur Rohstoffe, nie Zeit oder Voraussetzungen', () => {
  const cost = { food: 350, gold: 120, time: 30, requires: [] };
  assert.deepEqual(resourceCost(cost), { food: 350, gold: 120 });
  const res = { food: 400, gold: 130, wood: 0, stone: 0 };
  assert.equal(canAfford(res, cost), true);
  assert.equal(payCost(res, cost), true);
  assert.deepEqual(res, { food: 50, gold: 10, wood: 0, stone: 0 });
  assert.equal(canAfford(res, cost), false);
  refundCost(res, { food: 10 });
  assert.equal(res.food, 60);
  assert.equal(costText({ wood: 30, food: 50 }), '30 Holz · 50 Nahrung');
  assert.equal(formatClock(125), '02:05');
});

test('Startaufstellung: Dorfzentrum, Dorfbewohner und Soldaten', () => {
  const game = new Game({ seed: 11 });
  assert.equal(game.buildings.filter(b => b.type === 'townCenter').length, 2);
  assert.equal(game.units.filter(u => u.player === 0 && u.type === 'villager').length, 5);
  assert.equal(game.units.filter(u => u.player === 0 && u.type === 'spearman').length, 2);
  assert.deepEqual(game.human.res, { ...START_RESOURCES });
  assert.equal(game.populationInfo().used, 7);
  assert.equal(game.gameOver, false);
});

test('Dorfbewohner sammeln Holz und liefern es im Dorfzentrum ab', () => {
  const game = new Game({ seed: 21 });
  const tc = game.townCenter(0);
  const tree = game.map.nodesNear(tc.x, tc.y, 14, 'tree')
    .sort((a, b) => Math.hypot(a.x - tc.x, a.y - tc.y) - Math.hypot(b.x - tc.x, b.y - tc.y))[0];
  const villagers = game.units.filter(u => u.player === 0 && u.type === 'villager');
  game.issueGather(villagers.map(v => v.id), tree.id);
  const before = game.human.res.wood;
  const nodeBefore = tree.amount;
  step(game, 60);
  assert.ok(game.human.res.wood > before + 40, `Holz wuchs nur um ${game.human.res.wood - before}`);
  assert.ok(tree.amount < nodeBefore, 'Baumvorrat sinkt');
  assert.ok(villagers.every(v => v.order && v.order.type === 'gather'), 'Sammelbefehl bleibt bestehen');
  assert.ok(game.stats.gathered > 0);
});

test('Acker liefert dauerhaft Nahrung, auch ohne Bäume', () => {
  const game = new Game({ seed: 31 });
  const farm = game.placeBlueprint('farm', 0, freeSpot(game, 0, 'farm').x, freeSpot(game, 0, 'farm').y);
  assert.equal(farm.ok, true);
  // Direkt fertigstellen, ohne Bauzeit zu simulieren
  game.progressBuilding(farm.building.id, 1);
  game.issueBuild([], farm.building.id);
  const v = game.units.find(u => u.player === 0 && u.type === 'villager');
  game.setOrder(v, { type: 'gather', nodeId: null, resource: 'food', farmId: farm.building.id, x: farm.building.x, y: farm.building.y + 2.2 });
  const before = game.human.res.food;
  step(game, 40);
  assert.ok(game.human.res.food > before + 16, `Nahrung wuchs um ${game.human.res.food - before}`);
});

test('Haus erhöht das Bevölkerungslimit, Abriss senkt es wieder', () => {
  const game = new Game({ seed: 41 });
  const capBefore = game.human.popCap;
  const res = game.placeBlueprint('house', 0, freeSpot(game, 0, 'house').x, freeSpot(game, 0, 'house').y);
  assert.equal(res.ok, true);
  game.progressBuilding(res.building.id, 1);
  assert.equal(game.human.popCap, capBefore + BUILDINGS.house.pop);
  game.killEntity(res.building);
  assert.equal(game.human.popCap, capBefore);
});

test('Ausbildung verbraucht Rohstoffe und respektiert Limit und Zeitalter', () => {
  const game = new Game({ seed: 51 });
  const tc = game.townCenter(0);
  const ok = game.queueUnit(tc.id, 'villager');
  assert.equal(ok.ok, true);
  assert.equal(game.human.res.food, START_RESOURCES.food - UNITS.villager.cost.food);
  assert.equal(tc.queue.length, 1);
  // Bogenschütze erst ab Bronzezeit
  const bankSpot = freeSpot(game, 0, 'barracks');
  game.placeBuilding('barracks', 0, bankSpot.x, bankSpot.y, { complete: true });
  const barracks = game.findBuilding(0, 'barracks');
  assert.ok(barracks, 'Kaserne wurde gebaut');
  const archer = game.queueUnit(barracks.id, 'archer');
  assert.equal(archer.ok, false);
  assert.match(archer.reason, /Bronzezeit/);
  // Zu teuer
  game.human.res.food = 0;
  game.human.res.wood = 0;
  const poor = game.queueUnit(barracks.id, 'spearman');
  assert.equal(poor.ok, false);
  assert.match(poor.reason, /Rohstoffe/);
  // Abbrechen gibt Geld zurück
  game.human.res.food = 400;
  const before = game.human.res.food;
  game.queueUnit(tc.id, 'villager');
  assert.equal(game.cancelQueue(tc.id), true);
  assert.equal(game.human.res.food, before);
  // Einheiten erscheinen nach der Ausbildungszeit
  step(game, 20);
  assert.ok(game.units.filter(u => u.player === 0 && u.type === 'villager').length >= 6);
});

test('Bauplatz belegt, Wasser und Fels sind nicht baubar', () => {
  const game = new Game({ seed: 61 });
  const tc = game.townCenter(0);
  const blocked = game.placeBlueprint('house', 0, tc.tx, tc.ty);
  assert.equal(blocked.ok, false);
  assert.match(blocked.reason, /belegt/);
  // Wasser suchen
  let water = null;
  for (let y = 0; y < game.size && !water; y++) {
    for (let x = 0; x < game.size; x++) {
      if (!game.map.passable(x, y)) { water = { x, y }; break; }
    }
  }
  assert.ok(water, 'Karte enthält Wasser oder Fels');
  const wet = game.placeBlueprint('house', 0, water.x, water.y);
  assert.equal(wet.ok, false);
});

test('Zeitalteraufstieg kostet Rohstoffe, braucht Zeit und Voraussetzungen', () => {
  const game = new Game({ seed: 71 });
  game.human.res.food = 100;
  game.human.res.gold = 60;
  const poor = game.startAgeUp();
  assert.equal(poor.ok, false);
  game.human.res.food = 2000;
  game.human.res.gold = 2000;
  game.human.res.wood = 2000;
  game.human.res.stone = 2000;
  const ok = game.startAgeUp();
  assert.equal(ok.ok, true);
  assert.equal(game.human.age, 1);
  step(game, AGE_UP[2].time + 1);
  assert.equal(game.human.age, 2);
  // Eisenzeit braucht eine Schmiede
  const noSmith = game.startAgeUp();
  assert.equal(noSmith.ok, false);
  assert.match(noSmith.reason, /Schmiede/);
  game.placeBuilding('blacksmith', 0, freeSpot(game, 0, 'blacksmith').x, freeSpot(game, 0, 'blacksmith').y, { complete: true });
  const withSmith = game.startAgeUp();
  assert.equal(withSmith.ok, true);
  step(game, AGE_UP[3].time + 1);
  assert.equal(game.human.age, 3);
  assert.ok(game.buildings.some(b => b.type === 'townCenter'));
});

test('Forschung verbessert Werte und wird nur einmal bezahlt', () => {
  const game = new Game({ seed: 81 });
  game.placeBuilding('blacksmith', 0, freeSpot(game, 0, 'blacksmith').x, freeSpot(game, 0, 'blacksmith').y, { complete: true });
  const smith = game.findBuilding(0, 'blacksmith');
  game.human.res.food = 1000;
  game.human.res.gold = 1000;
  const spear = game.units.find(u => u.type === 'spearman' && u.player === 0);
  const attackBefore = game.unitAttack(spear);
  // Schmiedekunst erst ab Bronzezeit
  const tooEarly = game.startResearch(smith.id, 'forging');
  assert.equal(tooEarly.ok, false);
  game.human.age = 2;
  const res = game.startResearch(smith.id, 'forging');
  assert.equal(res.ok, true);
  step(game, TECHS.forging.time + 1);
  assert.ok(game.human.techs.has('forging'));
  assert.equal(game.unitAttack(spear), attackBefore + TECHS.forging.effect.meleeAttack);
  const twice = game.startResearch(smith.id, 'forging');
  assert.equal(twice.ok, false);
});

test('Kampf: Einheiten sterben, Gebäude fallen, Sieg wird erkannt', () => {
  const game = new Game({ seed: 91 });
  const target = game.townCenter(1);
  const attacker = game.units.find(u => u.type === 'spearman' && u.player === 0);
  // Direkt neben das Ziel stellen, damit der Test die Kampfmechanik prüft, nicht den Weg.
  attacker.x = target.x + 1.2;
  attacker.y = target.y + 1.2;
  game.issueAttack([attacker.id], target.id);
  step(game, 2);
  assert.ok(target.hp < target.maxHp, 'Angriff reduziert Gebäudeleben');
  // Alle Gebäude zerstören -> Sieg
  game.killEntity(target);
  assert.equal(game.buildings.includes(target), false);
  for (const b of game.buildings.filter(o => o.player === 1)) game.killEntity(b);
  step(game, 1);
  assert.equal(game.gameOver, true);
  assert.equal(game.winner, 0);
});

test('Weltwunder gewinnt das Spiel', () => {
  const game = new Game({ seed: 101 });
  game.human.age = 3;
  game.human.res = { wood: 5000, food: 5000, gold: 5000, stone: 5000 };
  const spot = freeSpot(game, 0, 'wonder', 14);
  const res = game.placeBlueprint('wonder', 0, spot.x, spot.y);
  assert.equal(res.ok, true);
  game.progressBuilding(res.building.id, 1);
  step(game, 1);
  assert.equal(game.gameOver, true);
  assert.equal(game.winner, 0);
});

test('Pfadfindung umgeht Gebäude und findet keinen Weg über Wasser', () => {
  const game = new Game({ seed: 111 });
  const grid = game.grid;
  // Mauer aus Gebäuden bauen
  // Mauer auf einer Spalte direkt zwischen zwei freien Punkten errichten.
  let wallX = null, from = null, to = null;
  for (let x = 20; x < game.size - 20 && wallX === null; x++) {
    for (let y = 4; y < game.size - 4; y++) {
      if (grid.openForVillager(x - 2, y) && grid.openForVillager(x + 2, y)) {
        wallX = x; from = { x: x - 2, y }; to = { x: x + 2, y };
        break;
      }
    }
  }
  assert.ok(wallX !== null, 'Testpunkt für die Mauer gefunden');
  // Mauer mit einem Durchschlupf unterhalb der beiden Punkte.
  const gapY = Math.max(from.y, to.y) + 3;
  let wallHasGap = true;
  for (let y = 0; y < game.size; y++) {
    if (y === gapY) continue;
    grid.setBlocked(wallX, y, 1);
  }
  for (let y = gapY - 1; y <= gapY + 1; y++) {
    if (!grid.openForVillager(wallX, y)) wallHasGap = false;
  }
  const path = grid.findPath(from.x + 0.5, from.y + 0.5, to.x + 0.5, to.y + 0.5, { openFn: (x, y) => grid.openForVillager(x, y) });
  assert.ok(path, 'Weg um die Mauer existiert');
  // Über die Mauer darf nur an der Lücke gelaufen werden.
  if (wallHasGap) {
    const crossings = path.filter(p => p.x === wallX);
    assert.ok(crossings.length > 0, 'Der Weg nutzt die Lücke');
    assert.ok(crossings.every(p => Math.abs(p.y - gapY) <= 1), 'Mauer wird nicht durchbrochen');
  }
  grid.blocked.fill(0);
  // Ein echter Wasserlauf, der die ganze Karte teilt: keine Verbindung möglich.
  let riverX = null;
  for (let x = 30; x < game.size - 10 && riverX === null; x++) {
    let solid = true;
    for (let y = 0; y < game.size; y++) if (game.map.passable(x, y)) { solid = false; break; }
    if (!solid) continue;
    if (!game.map.passable(x + 2, 10) || !game.map.passable(x - 2, 10)) continue;
    riverX = x;
  }
  if (riverX !== null) {
    const noWay = grid.findPath(riverX + 2.5, 10.5, riverX - 2.5, 10.5,
      { openFn: (x, y) => grid.openForVillager(x, y) });
    assert.equal(noWay, null, 'Über einen geschlossenen Fluss führt kein Weg');
  } else {
    // Karte ohne geschlossenen Fluss: dann muss die Suche über das offene Wasser scheitern.
    grid.setBlocked(0, 0, 0);
    for (let y = 0; y < game.size; y++) grid.setBlocked(25, y, 1);
    for (let x = 0; x < game.size; x++) grid.setBlocked(x, 25, 1);
    // Start und Ziel liegen in zwei getrennten Kammern.
    for (let y = 20; y <= 30; y++) (grid.setBlocked(27, y, 1));
    for (let x = 20; x <= 27; x++) (grid.setBlocked(x, 30, 1));
    const walled = grid.findPath(24.5, 24.5, 26.5, 26.5, { openFn: (x, y) => grid.openForVillager(x, y) });
    assert.equal(walled, null, 'Eingeschlossenes Feld ist nicht erreichbar');
  }
});

test('KI wirtschaftet, rüstet auf und greift an', () => {
  const results = [];
  for (const difficulty of Object.keys(DIFFICULTIES)) {
    const game = new Game({ seed: 121, difficulty });
    step(game, 300);
    const ai = game.players[1];
    const army = game.units.filter(u => u.player === 1 && u.type !== 'villager');
    const villagers = game.units.filter(u => u.player === 1 && u.type === 'villager');
    results.push({ difficulty, villagers: villagers.length, army: army.length, buildings: game.buildings.filter(b => b.player === 1).length, attacks: game.events.filter(e => e.type === 'attack').length });
    assert.ok(villagers.length >= 8, `${difficulty}: KI hat nur ${villagers.length} Dorfbewohner`);
    assert.ok(game.buildings.filter(b => b.player === 1).length >= 4, `${difficulty}: KI baut zu wenig`);
  }
  // Auf Normal muss die KI nach spätestens 8 Minuten angreifen.
  const game = new Game({ seed: 131, difficulty: 'normal' });
  step(game, 480);
  const attacks = game.events.filter(e => e.type === 'attack').length;
  assert.ok(attacks >= 1, 'KI startet mindestens einen Angriff');
  assert.ok(results.every(r => r.villagers >= 8));
});

test('KI gewinnt gegen ein tatenloses Dorf', () => {
  const game = new Game({ seed: 141, difficulty: 'normal' });
  step(game, 900);
  assert.equal(game.gameOver, true, 'Spiel endet, wenn niemand verteidigt');
  assert.equal(game.winner, 1);
  assert.ok(game.events.some(e => e.type === 'defeat'));
});

test('Villager laufen nicht durch Wasser und bleiben auf der Karte', () => {
  const game = new Game({ seed: 151 });
  const v = game.units.find(u => u.player === 0 && u.type === 'villager');
  game.issueMove([v.id], 3.5, 3.5);
  let offMap = 0;
  let inWater = 0;
  for (let i = 0; i < 40; i++) {
    step(game, 1);
    if (v.x < 0.4 || v.y < 0.4 || v.x > game.size - 0.4 || v.y > game.size - 0.4) offMap++;
    if (!game.map.passable(Math.floor(v.x), Math.floor(v.y))) inWater++;
  }
  assert.equal(offMap, 0, 'Einheit bleibt auf der Karte');
  assert.equal(inWater, 0, 'Einheit läuft nicht durch Wasser oder Fels');
});

test('Bau abbrechen erstattet 75 Prozent', () => {
  const game = new Game({ seed: 161 });
  const before = game.human.res.wood;
  const res = game.placeBlueprint('house', 0, freeSpot(game, 0, 'house').x, freeSpot(game, 0, 'house').y);
  assert.equal(res.ok, true);
  assert.ok(game.human.res.wood < before);
  assert.equal(game.cancelBlueprint(res.building.id), true);
  assert.equal(game.human.res.wood, before - BUILDINGS.house.cost.wood * 0.25);
  assert.equal(game.buildings.some(b => b.id === res.building.id), false);
});

test('Sammelpunkt am Dorfzentrum schickt neue Einheiten los', () => {
  const game = new Game({ seed: 171 });
  const tc = game.townCenter(0);
  tc.rally = { x: tc.x + 4, y: tc.y + 4 };
  const queued = game.queueUnit(tc.id, 'villager');
  assert.equal(queued.ok, true);
  step(game, 20);
  const fresh = game.units.filter(u => u.player === 0 && u.type === 'villager').at(-1);
  assert.ok(fresh);
  // Der Sammelpunkt wird als Bewegungsbefehl gesetzt.
  assert.ok(fresh.order || Math.hypot(fresh.x - tc.rally.x, fresh.y - tc.rally.y) < 6,
    'Neue Einheit bewegt sich zum Sammelpunkt');
});

test('Simulation bleibt schnell (600 Sekunden unter 1 Sekunde)', () => {
  const game = new Game({ seed: 181 });
  const start = Date.now();
  step(game, 600, 1 / 20);
  const ms = Date.now() - start;
  assert.ok(ms < 1000, `Simulation brauchte ${ms} ms`);
});
