// Spielsimulation von Stein & Stahl.
// Bewusst ohne DOM: Die Engine läuft in Tests, im Browser und headless.
// Koordinaten sind Kachel-Einheiten (1 Kachel = 1 Einheit), y wächst nach unten.

import {
  MAP_SIZE, MAP_TYPES, MAX_POP, START_RESOURCES, START_POP_CAP, UNITS, BUILDINGS, TECHS,
  NODE_TYPES, AGES, AGE_UP, PLAYER_COLORS, DIFFICULTIES,
  canAfford, payCost, refundCost,
} from './config.js';
import { createMap } from './mapgen.js';
import { PathGrid, lineClear } from './pathfinding.js';
import { Rng, dist, clamp } from './rng.js';

const GATHER_NEAR = 1.25;
const DROPOFF_NEAR = 2.2;
const VILLAGER_STOP_DIST = 0.45;

export class Game {
  constructor(options = {}) {
    this.seed = options.seed ?? 1;
    this.difficultyId = DIFFICULTIES[options.difficulty] ? options.difficulty : 'normal';
    this.rng = new Rng(this.seed * 7919 + 13);
    this.mapType = MAP_TYPES[options.mapType] ? options.mapType : 'tal';
    this.map = createMap(this.seed, this.mapType);
    this.grid = new PathGrid(this.map, this.map.size);
    this.size = this.map.size;
    this.time = 0;
    this.tickCount = 0;
    this.tickLength = 1 / 20;
    this.nextId = 1;
    this.units = [];
    this.buildings = [];
    this.projectiles = [];
    this.effects = [];
    // Ein Mensch, der Rest sind Rechner-Völker. Die Zahl kommt vom Kartentyp:
    // 2, 3 oder 4 Völker je Karte.
    const enemyNames = ['Feind', 'Nordvolk', 'Bergstamm'];
    this.players = [this.createPlayer(0, 'Mensch', false)];
    for (let i = 1; i < this.map.starts.length; i++) {
      this.players.push(this.createPlayer(i, enemyNames[i - 1] || `Volk ${i + 1}`, true));
    }
    this.winner = null;
    this.gameOver = false;
    this.stats = { killed: 0, lost: 0, built: 0, trained: 0, gathered: 0 };
    this.dirtyGrid = true;
    this.events = [];
    this.setupStart();
    this.rebuildGrid();
  }

  createPlayer(index, name, isAI) {
    return {
      index,
      name,
      isAI,
      color: PLAYER_COLORS[index],
      res: { ...START_RESOURCES },
      age: 1,
      popCap: START_POP_CAP + 5,
      techs: new Set(),
      ageUp: null,
      ai: isAI ? {
        difficulty: DIFFICULTIES[this.difficultyId],
        nextAttack: DIFFICULTIES[this.difficultyId].firstAttack,
        lastBuild: 0,
        lastTrain: 0,
        wave: 0,
        rallySet: false,
      } : null,
    };
  }

  events_log(type, text, data = {}) {
    this.events.push({ type, text, data, time: this.time });
    if (this.events.length > 40) this.events.splice(0, this.events.length - 40);
    if (this.onEvent) this.onEvent(type, text, data);
  }

  get human() { return this.players[0]; }
  /** Alle Rechnervölker (Index ≥ 1). */
  get aiPlayers() { return this.players.slice(1); }
  get aiPlayer() { return this.players[1].ai; }

  setupStart() {
    this.players.forEach((player, i) => {
      const start = new BattleStart(this, player, this.map.starts[i], i);
      start.place();
    });
    // Starttrupps je Volk — gleiche Zahl, sonst wäre die Partie unfair.
    this.players.forEach((player, i) => {
      const c = { x: this.map.starts[i].x, y: this.map.starts[i].y };
      for (let k = 0; k < 5; k++) {
        this.spawnUnit('villager', i, c.x + Math.cos(k * 1.3) * 2.6, c.y + Math.sin(k * 1.3) * 2.6);
      }
      this.spawnUnit('spearman', i, c.x + 2.4, c.y + 3.2);
      this.spawnUnit('spearman', i, c.x - 2.2, c.y + 3.4);
    });
    this.events_log('age', 'Zeitalter der Stämme beginnt.');
  }

  // ---------------------------------------------------------------- Entitäten

  spawnUnit(type, playerIndex, x, y) {
    const def = UNITS[type];
    if (!def) throw new Error(`Unbekannte Einheit: ${type}`);
    let px = x, py = y;
    if (!this.grid.openForArmy(Math.floor(px), Math.floor(py))) {
      const spot = this.nearestOpen(px, py, def.radius);
      if (spot) { px = spot.x; py = spot.y; }
    }
    const unit = {
      id: this.nextId++, kind: 'unit', type, player: playerIndex,
      x: px, y: py, hp: def.hp, maxHp: def.hp, facing: 0,
      order: null, path: [], pathIndex: 0, cooldown: 0,
      carrying: 0, carryType: null, workTimer: 0, anim: this.rng.next() * 10,
      wanderTimer: this.rng.between(1, 3),
      state: 'idle',
    };
    this.units.push(unit);
    return unit;
  }

  buildingTileFree(tx, ty, w, h, ignoreBuilding = null) {
    if (tx < 0 || ty < 0 || tx + w > this.size || ty + h > this.size) return false;
    for (let y = ty; y < ty + h; y++) {
      for (let x = tx; x < tx + w; x++) {
        if (!this.map.passable(x, y)) return false;
        if (this.map.resources.some(r => r.amount > 0 && Math.floor(r.x) === x && Math.floor(r.y) === y)) return false;
        for (const b of this.buildings) {
          if (b === ignoreBuilding) continue;
          if (x >= b.tx && x < b.tx + b.w && y >= b.ty && y < b.ty + b.h) return false;
        }
      }
    }
    return true;
  }

  placementScore(type, tx, ty, playerIndex = 0) {
    const def = BUILDINGS[type];
    if (!def || !this.buildingTileFree(tx, ty, def.w, def.h)) return null;
    const cx = tx + def.w / 2, cy = ty + def.h / 2;
    const tc = this.findBuilding(playerIndex, 'townCenter');
    let score = 0;
    if (def.dropoff) {
      // Lager wollen nahe an Rohstoffen stehen.
      for (const r of this.map.resources) {
        const res = NODE_TYPES[r.kind].resource;
        if (!def.dropoff.includes(res) || r.amount <= 0) continue;
        const d = dist(cx, cy, r.x, r.y);
        if (d < 10) score += (10 - d) * 2;
      }
    }
    if (def.farm) {
      const farms = this.buildings.filter(b => b.player === playerIndex && b.type === 'farm').length;
      score += Math.max(0, 6 - farms) * 4;
    }
    if (def.pop) score += 2;
    if (def.wonder) score -= 0;
    const tcDist = tc ? dist(cx, cy, tc.x, tc.y) : 0;
    score -= tcDist * (def.pop ? 0.4 : 0.25);
    return score;
  }

  placeBuilding(type, playerIndex, tx, ty, options = {}) {
    const def = BUILDINGS[type];
    if (!def) throw new Error(`Unbekanntes Gebäude: ${type}`);
    tx = Math.round(tx); ty = Math.round(ty);
    if (!this.buildingTileFree(tx, ty, def.w, def.h)) return null;
    const player = this.players[playerIndex];
    const building = {
      id: this.nextId++, kind: 'building', type, player: playerIndex,
      tx, ty, w: def.w, h: def.h,
      x: tx + def.w / 2, y: ty + def.h / 2,
      hp: options.complete ? def.hp : Math.max(1, def.hp * 0.08),
      maxHp: def.hp, progress: options.complete ? 1 : 0,
      built: !!options.complete,
      queue: [], rally: options.rally || null,
      trains: def.trains || [], researches: def.researches || [],
      research: null, cooldown: 0, anim: 0, age: player.age,
    };
    this.buildings.push(building);
    if (!building.built) {
      building.hp = Math.max(1, Math.round(def.hp * 0.08));
      this.rebuildGrid();
    } else {
      this.applyBuildingEffect(building);
      this.rebuildGrid();
    }
    if (options.complete) this.events_log('build', `${def.name} errichtet.`, { building: building.id });
    return building;
  }

  applyBuildingEffect(building) {
    const def = BUILDINGS[building.type];
    if (def.pop) {
      this.players[building.player].popCap += def.pop;
    }
  }

  removeBuilding(building) {
    const def = BUILDINGS[building.type];
    if (def.pop) this.players[building.player].popCap = Math.max(0, this.players[building.player].popCap - def.pop);
    this.buildings = this.buildings.filter(b => b !== building);
    this.rebuildGrid();
  }

  rebuildGrid() {
    this.grid.blocked.fill(0);
    for (const b of this.buildings) {
      for (let y = b.ty; y < b.ty + b.h; y++) {
        for (let x = b.tx; x < b.tx + b.w; x++) this.grid.setBlocked(x, y, 1);
      }
    }
    this.dirtyGrid = false;
  }

  nearestOpen(x, y, radius = 0.3) {
    for (let r = 1; r < 8; r++) {
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          if (Math.max(Math.abs(dx), Math.abs(dy)) !== r) continue;
          const nx = Math.floor(x) + dx, ny = Math.floor(y) + dy;
          if (this.grid.openForArmy(nx, ny)) return { x: nx + 0.5, y: ny + 0.5 };
        }
      }
    }
    return null;
  }

  findBuilding(playerIndex, type) {
    return this.buildings.find(b => b.player === playerIndex && b.type === type && b.built) || null;
  }

  findBuildings(playerIndex, type) {
    return this.buildings.filter(b => b.player === playerIndex && b.type === type && b.built);
  }

  unitsOf(playerIndex) {
    return this.units.filter(u => u.player === playerIndex);
  }

  population(playerIndex) {
    return this.units.filter(u => u.player === playerIndex).reduce((sum, u) => sum + UNITS[u.type].pop, 0);
  }

  townCenter(playerIndex) {
    return this.buildings.find(b => b.player === playerIndex && b.type === 'townCenter') || null;
  }

  // ------------------------------------------------------------------ Befehle

  canTrain(playerIndex, building, type) {
    const def = UNITS[type];
    const player = this.players[playerIndex];
    if (!def) return 'Unbekannte Einheit';
    if (def.age > player.age) return `Braucht ${AGES[def.age - 1].name}`;
    if (def.from && building.type !== def.from) return `Nur in ${BUILDINGS[def.from].name}`;
    if (!building.trains.includes(type)) return 'Wird hier nicht ausgebildet';
    if (building.queue.length >= 8) return 'Warteschlange voll';
    if (!canAfford(player.res, def.cost)) return 'Zu wenig Rohstoffe';
    if (this.population(playerIndex) + def.pop > player.popCap) return 'Bevölkerungslimit erreicht';
    return null;
  }

  queueUnit(buildingId, type) {
    const building = this.buildings.find(b => b.id === buildingId);
    if (!building || !building.built) return { ok: false, reason: 'Gebäude nicht fertig' };
    const player = this.players[building.player];
    const err = this.canTrain(building.player, building, type);
    if (err) return { ok: false, reason: err };
    if (!payCost(player.res, UNITS[type].cost)) return { ok: false, reason: 'Zu wenig Rohstoffe' };
    building.queue.push({ type, progress: 0, time: UNITS[type].time });
    return { ok: true };
  }

  cancelQueue(buildingId, index = -1) {
    const building = this.buildings.find(b => b.id === buildingId);
    if (!building || !building.queue.length) return false;
    const i = index < 0 ? building.queue.length - 1 : index;
    const item = building.queue[i];
    if (!item) return false;
    building.queue.splice(i, 1);
    refundCost(this.players[building.player].res, UNITS[item.type].cost);
    return true;
  }

  startResearch(buildingId, techId) {
    const building = this.buildings.find(b => b.id === buildingId);
    const tech = TECHS[techId];
    const player = building && this.players[building.player];
    if (!building || !tech || !building.built) return { ok: false, reason: 'Nicht möglich' };
    if (building.research) return { ok: false, reason: 'Forschung läuft bereits' };
    if (player.techs.has(techId)) return { ok: false, reason: 'Bereits erforscht' };
    if (tech.age > player.age) return { ok: false, reason: `Braucht ${AGES[tech.age - 1].name}` };
    if (!payCost(player.res, tech.cost)) return { ok: false, reason: 'Zu wenig Rohstoffe' };
    building.research = { id: techId, progress: 0, time: tech.time };
    return { ok: true };
  }

  ageUpCost() {
    const next = this.human.age + 1;
    return AGE_UP[next] ? { ...AGE_UP[next] } : null;
  }

  startAgeUp() {
    const player = this.human;
    const next = player.age + 1;
    const def = AGE_UP[next];
    if (!def) return { ok: false, reason: 'Höchstes Zeitalter erreicht' };
    if (player.ageUp) return { ok: false, reason: 'Aufstieg läuft' };
    const tc = this.townCenter(0);
    if (!tc) return { ok: false, reason: 'Kein Dorfzentrum' };
    for (const req of def.requires) {
      if (!this.buildings.some(b => b.player === 0 && b.type === req && b.built)) {
        return { ok: false, reason: `Braucht ${BUILDINGS[req].name}` };
      }
    }
    if (!payCost(player.res, def)) return { ok: false, reason: 'Zu wenig Rohstoffe' };
    player.ageUp = { to: next, progress: 0, time: def.time };
    return { ok: true };
  }

  // Bauauftrag: Dorfbewohner errichten das Gebäude.
  placeBlueprint(type, playerIndex, tx, ty) {
    const def = BUILDINGS[type];
    const player = this.players[playerIndex];
    if (!def) return { ok: false, reason: 'Unbekannt' };
    if (def.age > player.age) return { ok: false, reason: `Braucht ${AGES[def.age - 1].name}` };
    if (def.unique && this.buildings.some(b => b.player === playerIndex && b.type === type)) {
      return { ok: false, reason: 'Nur einmal baubar' };
    }
    if (!this.buildingTileFree(Math.round(tx), Math.round(ty), def.w, def.h)) {
      return { ok: false, reason: 'Platz ist belegt' };
    }
    if (!this.canReachBlueprint(playerIndex, Math.round(tx), Math.round(ty), def)) {
      return { ok: false, reason: 'Nicht erreichbar' };
    }
    if (!canAfford(player.res, def.cost)) return { ok: false, reason: 'Zu wenig Rohstoffe' };
    payCost(player.res, def.cost);
    const building = this.placeBuilding(type, playerIndex, tx, ty, { complete: false });
    if (!building) return { ok: false, reason: 'Platz ist belegt' };
    this.events_log('blueprint', `${def.name} in Bau.`, { building: building.id });
    return { ok: true, building };
  }

  // Baufeld muss von der eigenen Siedlung aus erreichbar sein (kein See, kein Fels).
  canReachBlueprint(playerIndex, tx, ty, def) {
    const tc = this.townCenter(playerIndex) || this.buildings.find(b => b.player === playerIndex);
    if (!tc) return true;
    const openFn = (x, y) => this.grid.openForVillager(x, y);
    let start = null;
    for (let dy = -1; dy <= tc.h && !start; dy++) {
      for (let dx = -1; dx <= tc.w && !start; dx++) {
        const x = tc.tx + dx, y = tc.ty + dy;
        if (openFn(x, y)) start = [x, y];
      }
    }
    if (!start) return true;
    const path = this.grid.findPath(start[0] + 0.5, start[1] + 0.5, tx + def.w / 2, ty + def.h / 2, { openFn, limit: 4000 });
    return !!path;
  }

  cancelBlueprint(buildingId) {
    const building = this.buildings.find(b => b.id === buildingId);
    if (!building || building.built) return false;
    refundCost(this.players[building.player].res, BUILDINGS[building.type].cost, 0.75);
    this.removeBuilding(building);
    return true;
  }

  issueMove(unitIds, x, y, opts = {}) {
    const units = this.units.filter(u => unitIds.includes(u.id));
    let i = 0;
    for (const unit of units) {
      const radius = opts.formation === false ? 0 : Math.ceil(Math.sqrt(units.length) * 0.62);
      const angle = i * 2.399963;
      const dist = radius * Math.sqrt((i + 1) / units.length);
      const tx = x + Math.cos(angle) * dist;
      const ty = y + Math.sin(angle) * dist;
      this.setOrder(unit, {
        type: 'move',
        x: clamp(tx, 0.5, this.size - 0.5),
        y: clamp(ty, 0.5, this.size - 0.5),
      });
      i++;
    }
  }

  armyCenter(units) {
    if (!units.length) return null;
    return {
      x: units.reduce((s, u) => s + u.x, 0) / units.length,
      y: units.reduce((s, u) => s + u.y, 0) / units.length,
    };
  }

  issueGather(unitIds, nodeId, forcedType = null) {
    const node = this.map.resources.find(r => r.id === nodeId);
    if (!node) return;
    const resType = forcedType || NODE_TYPES[node.kind].resource;
    for (const unit of this.units) {
      if (!unitIds.includes(unit.id) || unit.type !== 'villager') continue;
      this.setOrder(unit, {
        type: 'gather', nodeId, resource: resType,
        phase: 'toNode', target: node.id,
      });
    }
  }

  issueBuild(unitIds, buildingId) {
    const building = this.buildings.find(b => b.id === buildingId);
    if (!building) return;
    for (const unit of this.units) {
      if (!unitIds.includes(unit.id) || unit.type !== 'villager') continue;
      this.setOrder(unit, { type: 'build', buildingId, phase: 'toSite' });
    }
  }

  issueRepair(unitIds, buildingId) {
    const building = this.buildings.find(b => b.id === buildingId);
    if (!building) return;
    for (const unit of this.units) {
      if (!unitIds.includes(unit.id) || unit.type !== 'villager') continue;
      this.setOrder(unit, { type: 'repair', buildingId });
    }
  }

  issueAttackMove(unitIds, x, y) {
    const list = this.units.filter(u => unitIds.includes(u.id));
    list.forEach((unit, i) => {
      // Auch hier leicht versetzt, sonst laufen alle auf denselben Punkt.
      const cols = Math.max(1, Math.ceil(Math.sqrt(list.length)));
      const tx = clamp(x + ((i % cols) - (cols - 1) / 2) * 0.6, 0.5, this.size - 0.5);
      const ty = clamp(y + (Math.floor(i / cols) - 0.5) * 0.6, 0.5, this.size - 0.5);
      this.setOrder(unit, { type: 'attackMove', x: tx, y: ty });
    });
  }

  issueAttack(unitIds, targetId) {
    const target = this.units.find(u => u.id === targetId) || this.buildings.find(b => b.id === targetId);
    if (!target) return;
    for (const unit of this.units) {
      if (!unitIds.includes(unit.id)) continue;
      this.setOrder(unit, { type: 'attack', targetId });
    }
  }

  setOrder(unit, order) {
    unit.order = order;
    unit.path = [];
    unit.pathIndex = 0;
    unit.pathGoal = null;
    unit.state = 'moving';
    unit.anim = this.rng.next() * 10;
  }

  stopUnit(unit) {
    unit.order = null;
    unit.path = [];
    unit.state = 'idle';
  }

  // -------------------------------------------------------------- Fähigkeiten

  carryingCapacity(player) {
    return 10 * (player.techs.has('handcart') ? 1.5 : 1);
  }

  unitSpeed(unit) {
    const def = UNITS[unit.type];
    let speed = def.speed;
    if (unit.type === 'villager' && this.players[unit.player].techs.has('handcart')) speed *= 1.05;
    return speed;
  }

  unitArmor(unit) {
    const def = UNITS[unit.type];
    return def.armor + (this.players[unit.player].techs.has('scaleArmor') ? 1 : 0);
  }

  unitAttack(unit) {
    const def = UNITS[unit.type];
    let attack = def.attack;
    const techs = this.players[unit.player].techs;
    if (unit.type === 'spearman' && techs.has('forging')) attack += 2;
    if (unit.type === 'archer' && techs.has('fletching')) attack += 2;
    if (unit.type === 'ram' && techs.has('forging')) attack += 2;
    return attack;
  }

  buildingAttack(building) {
    const def = BUILDINGS[building.type];
    let attack = def.attack || 0;
    if (building.type === 'tower' && this.players[building.player].techs.has('fletching')) attack += 2;
    return attack;
  }

  // ------------------------------------------------------------------- Update

  update(dt) {
    if (this.gameOver) return;
    this.time += dt;
    this.tickCount++;
    const steps = Math.max(1, Math.round(dt / this.tickLength));
    const sub = dt / steps;
    for (let i = 0; i < steps; i++) this.step(sub);
  }

  step(dt) {
    if (this.builders) {
      for (const b of this.builders) {
        b.timer += dt;
        if (b.timer > 45 && this.buildings.some(o => o.id === b.buildingId && !o.built)) {
          // Sicherheitsnetz: KI-Baustelle nicht endlos offen lassen.
          this.progressBuilding(b.buildingId, 0.06);
          b.timer = 0;
        }
        if (!this.buildings.some(o => o.id === b.buildingId && !o.built)) b.done = true;
      }
      this.builders = this.builders.filter(b => !b.done);
    }
    for (const player of this.players) {
      if (player.ageUp) {
        player.ageUp.progress += dt;
        if (player.ageUp.progress >= player.ageUp.time) {
          player.age = player.ageUp.to;
          player.ageUp = null;
          this.events_log('age', `${player.name}: ${AGES[player.age - 1].name} erreicht.`, { player: player.index, age: player.age });
        }
      }
    }

    for (const b of this.buildings) this.updateBuilding(b, dt);
    for (const u of this.units) this.updateUnit(u, dt);
    this.separateUnits();
    this.updateProjectiles(dt);
    this.updateEffects(dt);
    if (this.aiPlayer) this.updateAI(dt);
    this.checkVictory();
  }

  updateBuilding(b, dt) {
    const def = BUILDINGS[b.type];
    b.anim += dt;
    if (!b.built) return;
    // Ausbildung
    if (b.queue.length) {
      const item = b.queue[0];
      const player = this.players[b.player];
      const aiP = this.players[b.player] && this.players[b.player].ai;
      const speed = aiP ? aiP.difficulty.trainSpeed : 1;
      item.progress += dt * speed;
      if (item.progress >= item.time) {
        b.queue.shift();
        // Einheiten erscheinen am Sammelpunkt oder vor dem Gebäude.
        let spawn = b.rally || this.exitSpot(b);
        if (this.population(b.player) + UNITS[item.type].pop <= player.popCap) {
          const unit = this.spawnUnit(item.type, b.player, spawn.x, spawn.y);
          this.stats.trained++;
          if (b.rally && b.queue.length === 0) this.moveToRally(unit, b);
          if (b.player === 0) this.events_log('trained', `${UNITS[item.type].name} ausgebildet.`);
        }
      }
    }
    // Forschung
    if (b.research) {
      b.research.progress += dt;
      if (b.research.progress >= b.research.time) {
        const techId = b.research.id;
        const tech = TECHS[techId];
        this.players[b.player].techs.add(techId);
        if (b.player === 0) this.events_log('tech', `${tech.name} erforscht.`);
        b.research = null;
      }
    }
    // Türme
    if (def.attack) {
      b.cooldown -= dt;
      if (b.cooldown <= 0) {
        const target = this.nearestEnemy(b.x, b.y, def.range, b.player);
        if (target) {
          b.cooldown = def.cooldown;
          this.fireProjectile(b.x, b.y - 0.6, target, this.buildingAttack(b), b.player, 'towerArrow');
          if (b.player === 0 || target.player === 0) this.effects.push({ type: 'hit', x: target.x, y: target.y, t: 0.25, life: 0.25 });
        }
      }
    }
  }

  moveToRally(unit, building) {
    this.setOrder(unit, { type: 'move', x: building.rally.x, y: building.rally.y });
  }

  exitSpot(b) {
    const def = BUILDINGS[b.type];
    for (let r = 0; r < 5; r++) {
      for (let dy = -1; dy <= def.h; dy++) {
        for (let dx = -1; dx <= def.w; dx++) {
          const x = b.tx + dx + r, y = b.ty + dy;
          if (!this.grid.openForArmy(x, y)) continue;
          if (this.buildings.some(o => x >= o.tx && x < o.tx + o.w && y >= o.ty && y < o.ty + o.h)) continue;
          return { x: x + 0.5, y: y + 0.5 };
        }
      }
    }
    return { x: b.x, y: b.y + def.h / 2 + 1 };
  }

  updateUnit(u, dt) {
    const def = UNITS[u.type];
    u.anim += dt;
    if (u.cooldown > 0) u.cooldown -= dt;
    if (!u.order) {
      // Leerlauf: Dorfbewohner dösen, Soldaten halten Stellung.
      if (u.type === 'villager') {
        u.wanderTimer -= dt;
        if (u.wanderTimer <= 0) {
          u.wanderTimer = this.rng.between(3, 7);
          u.state = u.state === 'idle' ? 'idle' : 'idle';
        }
      }
      u.state = 'idle';
      u.path = [];
      return;
    }
    const order = u.order;
    switch (order.type) {
      case 'move': this.doMove(u, order, dt); break;
      case 'gather': this.doGather(u, order, dt); break;
      case 'build': this.doBuild(u, order, dt); break;
      case 'repair': this.doRepair(u, order, dt); break;
      case 'attack': this.doAttack(u, order, dt); break;
      case 'attackMove': this.doAttackMove(u, order, dt); break;
      case 'return': this.doReturn(u, order, dt); break;
      default: u.order = null;
    }
    u.hp = Math.min(u.maxHp, u.hp);
  }

  // Bewegung entlang eines Pfades; kehrt true zurück, wenn Ziel erreicht.
  followPath(u, dt, goalX, goalY, arriveDist = 0.25) {
    const speed = this.unitSpeed(u);
    if (dist(u.x, u.y, goalX, goalY) <= arriveDist) {
      u.state = 'idle';
      return true;
    }
    u.repathTimer = (u.repathTimer || 0) + dt;
    // Ein fester, weit entferntes Ziel: Einmal planen, dann nur noch gehen.
    if (u.path.length && u.pathGoal &&
        Math.abs(u.pathGoal.x - goalX) < 0.6 && Math.abs(u.pathGoal.y - goalY) < 0.6 &&
        u.pathIndex < u.path.length) {
      return this.advancePath(u, dt, goalX, goalY, arriveDist);
    }
    if (u.path.length && u.pathIndex >= u.path.length) u.path = [];
    if (!u.path.length || !u.pathGoal ||
        Math.abs(u.pathGoal.x - goalX) > 1.5 || Math.abs(u.pathGoal.y - goalY) > 1.5) {
      const path = this.grid.findPath(u.x, u.y, goalX, goalY, {
        openFn: u.type === 'villager'
          ? (x, y) => this.grid.openForVillager(x, y)
          : (x, y) => this.grid.openForArmy(x, y),
      });
      u.path = path ? this.smoothPath(path, u) : [];
      u.pathIndex = 0;
      u.pathGoal = { x: goalX, y: goalY };
      u.repathTimer = 0;
    }
    u.repathTimer = (u.repathTimer || 0) + dt;
    if (!u.path.length) {
      // Ziel unerreichbar: direkt versuchen.
      const dx = goalX - u.x, dy = goalY - u.y;
      const len = Math.hypot(dx, dy) || 1;
      const step = Math.min(speed * dt, len);
      u.x += (dx / len) * step;
      u.y += (dy / len) * step;
      u.facing = Math.atan2(dy, dx);
      u.state = 'moving';
      return dist(u.x, u.y, goalX, goalY) <= arriveDist;
    }
    if (u.pathIndex >= u.path.length) {
      u.state = 'idle';
      return dist(u.x, u.y, goalX, goalY) <= Math.max(arriveDist, 0.6);
    }
    const node = u.path[u.pathIndex];
    const targetX = node.x + 0.5, targetY = node.y + 0.5;
    const dx = targetX - u.x, dy = targetY - u.y;
    const len = Math.hypot(dx, dy);
    if (len < 0.08) {
      u.pathIndex++;
      return false;
    }
    const step = Math.min(speed * dt, len);
    u.x += (dx / len) * step;
    u.y += (dy / len) * step;
    u.facing = Math.atan2(dy, dx);
    u.state = 'moving';
    if (step >= len) u.pathIndex++;
    return u.pathIndex >= u.path.length && dist(u.x, u.y, goalX, goalY) <= 0.6;
  }

  advancePath(u, dt, goalX, goalY, arriveDist) {
    const speed = this.unitSpeed(u);
    const node = u.path[u.pathIndex];
    const targetX = node.x + 0.5, targetY = node.y + 0.5;
    const dx = targetX - u.x, dy = targetY - u.y;
    const len = Math.hypot(dx, dy);
    if (len < 0.1) {
      u.pathIndex++;
      return false;
    }
    const step = Math.min(speed * dt, len);
    u.x += (dx / len) * step;
    u.y += (dy / len) * step;
    u.facing = Math.atan2(dy, dx);
    u.state = 'moving';
    if (step >= len) u.pathIndex++;
    return u.pathIndex >= u.path.length && dist(u.x, u.y, goalX, goalY) <= Math.max(arriveDist, 0.8);
  }

  smoothPath(path, unit) {
    if (path.length < 3) return path;
    const openFn = unit.type === 'villager'
      ? (x, y) => this.grid.openForVillager(x, y)
      : (x, y) => this.grid.openForArmy(x, y);
    const out = [path[0]];
    let i = 0;
    while (i < path.length - 1) {
      let j = path.length - 1;
      for (; j > i + 1; j--) {
        if (lineClear(openFn, path[i].x, path[i].y, path[j].x, path[j].y)) break;
      }
      out.push(path[j]);
      i = j;
    }
    return out;
  }

  doMove(u, order, dt) {
    if (this.followPath(u, dt, order.x, order.y)) {
      if (order.after) {
        const next = order.after;
        this.setOrder(u, next);
        return;
      }
      u.order = null;
    }
  }

  doAttackMove(u, order, dt) {
    const enemy = this.nearestEnemy(u.x, u.y, UNITS[u.type].sight + 1.5, u.player);
    if (enemy && (!order.targetId || enemy.kind !== 'unit')) {
      const effective = enemy.kind === 'building' ? UNITS[u.type].sight + 4 : UNITS[u.type].sight;
      if (dist(u.x, u.y, enemy.x, enemy.y) <= effective) {
        this.setOrder(u, { type: 'attack', targetId: enemy.id });
        return;
      }
    }
    if (this.followPath(u, dt, order.x, order.y)) {
      // Am Ziel: alles Angreifbare in der Nähe.
      const target = this.nearestEnemy(u.x, u.y, 3.5, u.player);
      if (target) this.setOrder(u, { type: 'attack', targetId: target.id });
      else u.order = null;
    }
  }

  doGather(u, order, dt) {
    const player = this.players[u.player];
    const carryMax = this.carryingCapacity(player);
    if (order.farmId) {
      const farm = this.buildings.find(b => b.id === order.farmId && b.built);
      if (!farm) { u.order = null; return; }
      if (u.carrying >= carryMax) {
        // Der Arbeiter steht am Ackerrand: Ernte direkt abliefern.
        if (dist(u.x, u.y, order.x, order.y) <= 1.4) {
          player.res.food += u.carrying;
          if (u.player === 0) this.stats.gathered += u.carrying;
          u.carrying = 0;
          u.carryType = 'food';
        } else {
          this.followPath(u, dt, order.x, order.y, VILLAGER_STOP_DIST);
          return;
        }
      }
      const tx = order.x, ty = order.y;
      const nearFarm = Math.abs(u.x - tx) < 0.7 && Math.abs(u.y - ty) < 0.9;
      if (!nearFarm) {
        u.state = 'moving';
        if (!this.followPath(u, dt, tx, ty, VILLAGER_STOP_DIST)) return;
      }
      u.state = 'working';
      u.path = [];
      u.carryType = 'food';
      const aiP = this.players[u.player] && this.players[u.player].ai;
      const rate = 0.52 * (aiP ? aiP.difficulty.eco : 1);
      u.carrying = Math.min(carryMax, u.carrying + rate * dt);
      return;
    }
    const node = this.map.resources.find(r => r.id === order.nodeId);
    if (!node || node.amount <= 0) {
      // Nachbarvorkommen desselben Typs suchen.
      const next = this.map.nodesNear(u.x, u.y, 7, node ? node.kind : null)
        .filter(r => NODE_TYPES[r.kind].resource === order.resource)
        .sort((a, b) => dist(u.x, u.y, a.x, a.y) - dist(u.x, u.y, b.x, b.y))[0];
      if (next) { order.nodeId = next.id; return; }
      u.order = null;
      return;
    }
    const def = NODE_TYPES[node.kind];

    if (u.carrying >= carryMax) {
      const drop = this.nearestDropoff(u, order.resource);
      if (!drop) { u.order = null; return; }
      const d = dist(u.x, u.y, drop.x, drop.y);
      if (d <= DROPOFF_NEAR) {
        player.res[order.resource] = (player.res[order.resource] || 0) + u.carrying;
        if (u.player === 0) this.stats.gathered += u.carrying;
        u.carrying = 0;
        u.order = { ...order, phase: 'toNode' };
        u.path = [];
        u.pathGoal = null;
      } else {
        u.state = 'moving';
        this.followPath(u, dt, drop.x, drop.y, 0.4);
      }
      return;
    }

    const near = dist(u.x, u.y, node.x, node.y) <= GATHER_NEAR + def.radius;
    if (!near) {
      u.state = 'moving';
      const blocked = this.map.resources.some(r => r !== node && r.amount > 0 && r.x === node.x && r.y === node.y);
      this.followPath(u, dt, node.x, node.y, GATHER_NEAR + def.radius - 0.15);
      return;
    }
    u.state = 'working';
    u.path = [];
    if (u.carryType !== order.resource) { u.carrying = 0; u.carryType = order.resource; }
    const aiP = this.players[u.player] && this.players[u.player].ai;
    const rate = def.gather * (aiP ? aiP.difficulty.eco : 1);
    const amount = Math.min(rate * dt, node.amount, carryMax - u.carrying);
    u.carrying += amount;
    node.amount -= amount;
    if (node.amount <= 0) {
      node.amount = 0;
      u.order = { ...order, nodeId: null };
    }
  }

  nearestDropoff(u, resource) {
    let best = null, bestD = Infinity;
    for (const b of this.buildings) {
      if (b.player !== u.player || !b.built) continue;
      const def = BUILDINGS[b.type];
      if (!def.dropoff || !def.dropoff.includes(resource)) continue;
      const d = dist(u.x, u.y, b.x, b.y);
      if (d < bestD) { bestD = d; best = b; }
    }
    return best;
  }

  doBuild(u, order, dt) {
    const site = this.buildings.find(b => b.id === order.buildingId);
    if (!site) { u.order = null; return; }
    if (site.built) { u.order = null; return; }
    const def = BUILDINGS[site.type];
    const near = dist(u.x, u.y, site.x, site.y) <= Math.max(site.w, site.h) * 0.75 + 0.9;
    if (!near) {
      u.state = 'moving';
      this.followPath(u, dt, site.x, site.y, Math.max(site.w, site.h) * 0.75 + 0.7);
      return;
    }
    u.state = 'working';
    u.path = [];
    const builders = this.units.filter(o =>
      o.order && o.order.type === 'build' && o.order.buildingId === site.id &&
      dist(o.x, o.y, site.x, site.y) <= Math.max(site.w, site.h) * 0.9 + 1.2).length;
    const rate = (UNITS.villager.buildRate / Math.max(1, Math.sqrt(Math.max(1, builders)))) / Math.max(1, def.w * def.h * 0.35);
    const before = site.progress;
    this.progressBuilding(site.id, rate * dt);
    if (site.built && before < 1) u.order = null;
  }

  doRepair(u, order, dt) {
    const b = this.buildings.find(o => o.id === order.buildingId);
    if (!b) { u.order = null; return; }
    if (b.hp >= b.maxHp) { u.order = null; return; }
    const near = dist(u.x, u.y, b.x, b.y) <= Math.max(b.w, b.h) * 0.75 + 0.9;
    if (!near) {
      u.state = 'moving';
      this.followPath(u, dt, b.x, b.y, Math.max(b.w, b.h) * 0.75 + 0.7);
      return;
    }
    u.state = 'working';
    b.hp = Math.min(b.maxHp, b.hp + 12 * dt);
  }

  doAttack(u, order, dt) {
    const target = this.units.find(o => o.id === order.targetId)
      || this.buildings.find(o => o.id === order.targetId);
    if (!target || target.hp <= 0) {
      u.order = null;
      return;
    }
    const def = UNITS[u.type];
    const range = def.range + (target.kind === 'building' ? Math.max(target.w, target.h) / 2 - 0.5 : 0);
    const d = dist(u.x, u.y, target.x, target.y);
    if (d > range) {
      u.state = 'moving';
      this.followPath(u, dt, target.x, target.y, Math.max(0.5, range - 0.15));
      return;
    }
    u.path = [];
    u.state = 'attacking';
    u.facing = Math.atan2(target.y - u.y, target.x - u.x);
    if (u.cooldown > 0) return;
    u.cooldown = def.cooldown;
    if (def.projectile) {
      this.fireProjectile(u.x, u.y - 0.35, target, this.unitAttack(u), u.player, def.projectile, u);
    } else {
      this.damageTarget(target, this.unitAttack(u), u);
    }
  }

  progressBuilding(buildingId, amount) {
    const site = this.buildings.find(b => b.id === buildingId);
    if (!site || site.built) return;
    const def = BUILDINGS[site.type];
    site.progress = clamp(site.progress + amount, 0, 1);
    site.hp = Math.max(site.hp, site.maxHp * (0.08 + 0.92 * site.progress));
    if (site.progress >= 1) {
      site.built = true;
      site.progress = 1;
      site.hp = site.maxHp;
      this.applyBuildingEffect(site);
      this.stats.built++;
      if (site.player === 0) this.events_log('build', `${def.name} fertiggestellt.`, { building: site.id });
    }
  }

  fireProjectile(x, y, target, damage, playerIndex, style, source = null) {
    const speed = style === 'towerArrow' ? 16 : 13;
    this.projectiles.push({
      x, y, targetId: target.id, targetKind: target.kind,
      damage, player: playerIndex, style, source: source ? source.id : null, speed,
      sx: x, sy: y, t: 0,
    });
  }

  updateProjectiles(dt) {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      const target = p.targetKind === 'unit'
        ? this.units.find(u => u.id === p.targetId)
        : this.buildings.find(b => b.id === p.targetId);
      if (!target) { this.projectiles.splice(i, 1); continue; }
      const dx = target.x - p.x, dy = target.y - p.y;
      const len = Math.hypot(dx, dy);
      const step = p.speed * dt;
      if (len <= step + 0.2) {
        this.damageTarget(target, p.damage, null, p.player);
        this.effects.push({ type: 'hit', x: target.x, y: target.y, t: 0.2, life: 0.2 });
        this.projectiles.splice(i, 1);
      } else {
        p.x += (dx / len) * step;
        p.y += (dy / len) * step;
        p.angle = Math.atan2(dy, dx);
      }
    }
  }

  updateEffects(dt) {
    for (let i = this.effects.length - 1; i >= 0; i--) {
      const e = this.effects[i];
      e.t -= dt;
      if (e.t <= 0) this.effects.splice(i, 1);
    }
  }

  damageTarget(target, damage, sourceUnit = null, playerIndex = null) {
    if (!target || target.hp <= 0) return;
    let armor = 0;
    if (target.kind === 'unit') armor = this.unitArmor(target);
    else armor = BUILDINGS[target.type].armor || 0;
    const dealt = Math.max(1, damage - armor);
    target.hp -= dealt;
    // Trefferzahlen: kurz sichtbar, damit man sieht, was ein Schlag bewirkt.
    this.effects.push({ type: 'damage', x: target.x, y: target.y, t: 0.9, life: 0.9, amount: dealt, player: target.player });
    if (target.hp <= 0) this.killEntity(target);
    return dealt;
  }

  killEntity(entity) {
    if (entity.kind === 'unit') {
      const owner = this.players[entity.player];
      this.effects.push({ type: 'death', x: entity.x, y: entity.y, t: 0.6, life: 0.6, player: entity.player });
      this.units = this.units.filter(u => u !== entity);
      if (entity.player === 0) this.stats.lost++;
      else this.stats.killed++;
      owner.popCap = Math.max(0, owner.popCap);
    } else {
      this.effects.push({ type: 'rubble', x: entity.x, y: entity.y, t: 1.4, life: 1.4, w: entity.w, h: entity.h });
      if (entity.player === 0) this.events_log('lost', `${BUILDINGS[entity.type].name} zerstört!`, { building: entity.id });
      this.removeBuilding(entity);
    }
  }

  separateUnits() {
    const units = this.units;
    for (let i = 0; i < units.length; i++) {
      const a = units[i];
      for (let j = i + 1; j < units.length; j++) {
        const b = units[j];
        const dx = b.x - a.x, dy = b.y - a.y;
        const d2 = dx * dx + dy * dy;
        const minD = (UNITS[a.type].radius + UNITS[b.type].radius) * 0.95;
        if (d2 >= minD * minD || d2 < 1e-6) continue;
        const d = Math.sqrt(d2);
        const push = (minD - d) * 0.5;
        const nx = dx / d, ny = dy / d;
        a.x -= nx * push; a.y -= ny * push;
        b.x += nx * push; b.y += ny * push;
      }
      a.x = clamp(a.x, 0.4, this.size - 0.4);
      a.y = clamp(a.y, 0.4, this.size - 0.4);
    }
  }

  nearestEnemy(x, y, radius, playerIndex) {
    let best = null, bestD = radius;
    for (const u of this.units) {
      if (u.player === playerIndex) continue;
      const d = dist(x, y, u.x, u.y);
      if (d < bestD) { bestD = d; best = u; }
    }
    if (best) return best;
    for (const b of this.buildings) {
      if (b.player === playerIndex) continue;
      const d = dist(x, y, b.x, b.y) - Math.max(b.w, b.h) / 2;
      if (d < bestD) { bestD = d; best = b; }
    }
    return best;
  }

  // ----------------------------------------------------------------------- KI

  /** Alle Rechnervölker durchgehen — jedes denkt für sich. */
  updateAI(dt) {
    for (let i = 1; i < this.players.length; i++) {
      if (this.buildings.some(b => b.player === i) || this.units.some(u => u.player === i)) {
        this.updateAiPlayer(i, dt);
      }
    }
  }

  updateAiPlayer(index, dt) {
    const player = this.players[index];
    const ai = player.ai;
    if (!ai) return;
    const diff = ai.difficulty;
    ai.thinkTimer = (ai.thinkTimer || 0) + dt;
    if (ai.thinkTimer < 0.4) return;
    ai.thinkTimer = 0;

    const tcs = this.findBuildings(index, 'townCenter');
    const tc = tcs[0];
    if (!tc) return;
    const villagers = this.units.filter(u => u.player === index && u.type === 'villager');
    const army = this.units.filter(u => u.player === index && u.type !== 'villager');

    // Sparen für den Zeitalteraufstieg, damit die KI nicht alles sofort ausgibt.
    const nextAge = AGE_UP[player.age + 1];
    const wantedVillagers = Math.min(diff.villagerTarget, 9);
    const armyCap = 5 + player.age * 4 + ai.wave * 2;
    const savingForAge = !!nextAge && !player.ageUp && player.age < 3 &&
      villagers.length >= wantedVillagers && army.length >= Math.min(armyCap, 6) &&
      nextAge.requires.every(req => this.findBuilding(index, req));

    // 1. Dorfbewohner ausbilden
    if (!savingForAge && villagers.length < diff.villagerTarget && tc.queue.length < 2) {
      this.queueUnit(tc.id, 'villager');
    }
    // 2. Idle- und Neue Dorfbewohner zuweisen
    for (const v of villagers) {
      if (!v.order) this.assignAiWorker(v, player, null, index);
    }
    // Rebalancieren: Sollverteilung der Sammler herstellen.
    ai.workerTimer = (ai.workerTimer || 0) + 0.4;
    if (ai.workerTimer > 5) {
      ai.workerTimer = 0;
      this.rebalanceAiWorkers(player, index);
    }
    // 3. Bauen
    const houses = this.findBuildings(1, 'house').length;
    const myPop = this.population(1);
    if (player.popCap - myPop <= 3 && this.time > ai.lastBuild + 4) {
      if (this.aiBuild('house', diff, index)) ai.lastBuild = this.time;
    }
    if (this.time > ai.lastBuild + 5) {
      const have = type => this.buildings.filter(b => b.player === index && b.type === type).length;
      // Wirtschaftliche Reihenfolge; die Schmiede (Eisenzeit-Voraussetzung) zuerst.
      const wants = [];
      const push = (type, count) => {
        if (have(type) >= count) return;
        const def = BUILDINGS[type];
        if (!def || def.age > player.age) return;
        if (type === 'tower' && this.time < 150) return;
        wants.push(type);
      };
      if (player.age >= 2) push('blacksmith', 1);
      push('lumberCamp', 1);
      push('barracks', 1);
      push('miningCamp', 1);
      push('farm', 2 + player.age * 2);
      if (player.age >= 3) push('stable', 1);
      if (player.age >= 2) push('siegeWorkshop', 1);
      if (player.age >= 2) push('tower', 2);
      if (player.age >= 3) push('wonder', 1);
      for (const type of wants) {
        if (!canAfford(player.res, BUILDINGS[type].cost)) continue;
        // Beim Sparen für das nächste Zeitalter keine teuren Extras bauen.
        if (savingForAge && !['farm', 'house', 'blacksmith'].includes(type)) continue;
        if (this.aiBuild(type, diff, index)) { ai.lastBuild = this.time; break; }
      }
    }
    // 4. Forschen
    if (this.time > 40 && !savingForAge) {
      const smith = this.findBuilding(index, 'blacksmith');
      if (smith && !smith.research) {
        for (const tech of ['forging', 'fletching', 'scaleArmor']) {
          if (!player.techs.has(tech) && canAfford(player.res, TECHS[tech].cost) && TECHS[tech].age <= player.age) {
            this.startResearch(smith.id, tech);
            break;
          }
        }
      }
    }
    // 5. Ausbildung
    const barracks = this.findBuildings(1, 'barracks');
    for (const b of savingForAge ? [] : barracks) {
      if (b.queue.length < 2 && army.length < armyCap) {
        const wantArcher = player.age >= 2 && this.rng.chance(0.45);
        this.queueUnit(b.id, wantArcher ? 'archer' : 'spearman');
      }
    }
    // 6. Zeitalter
    if (savingForAge && canAfford(player.res, nextAge)) {
      payCost(player.res, nextAge);
      player.ageUp = { to: player.age + 1, progress: 0, time: nextAge.time };
      this.events_log('age', `${player.name} steigt auf: ${AGES[player.age + 1 - 1].name}.`, { player: index });
    }
    // 7. Angriff
    const group = diff.armyGroup + ai.wave * 2;
    if (this.time >= ai.nextAttack && army.length >= Math.max(3, group)) {
      this.launchAiAttack(army, diff, index);
      ai.nextAttack = this.time + Math.max(55, 120 - ai.wave * 6);
      ai.wave++;
    }
    // Ohne Gegnerbasis hilft Warten nicht: Restarmee sucht das Weite.
    const enemyLeft = this.buildings.some(b => b.player === 0) || this.units.some(u => u.player === 0);
    if (!enemyLeft || (!this.buildings.some(b => b.player === 0) && army.length > 0 && !ai.moppingUp)) {
      ai.moppingUp = true;
      for (const u of army) if (!u.order) this.setOrder(u, { type: 'attackMove', x: this.map.starts[0].x, y: this.map.starts[0].y });
    } else if (army.length >= 2) {
      // Verteidigung: Feinde in der Nähe der Basis abfangen
      const base = tc;
      const threat = this.nearestEnemy(base.x, base.y, 13, 1);
      if (threat && threat.player === 0) {
        for (const u of army) {
          if (!u.order || u.order.type === 'move' && this.rng.chance(0.02)) {
            this.setOrder(u, { type: 'attack', targetId: threat.id });
          }
        }
      }
    }
    // Bogenschützen erst ab Bronze usw. (queueUnit prüft selbst)
  }

  launchAiAttack(army, diff, index) {
    const tc = this.townCenter(0) || this.buildings.find(b => b.player === 0);
    const humanUnits = this.units.filter(u => u.player === 0);
    const target = humanUnits.length
      ? this.nearestEnemy(army[0].x, army[0].y, 999, index)
      : tc || this.buildings.find(b => b.player === 0);
    if (!target) return;
    this.events_log('attack', `Feindlicher Angriff! ${army.length} Einheiten rücken vor.`, { count: army.length });
    for (const u of army) {
      this.setOrder(u, { type: 'attackMove', x: target.x, y: target.y, targetId: target.id });
    }
  }

  assignAiWorker(v, player, forced = null, index = v.player) {
    const need = forced || this.aiPickResource(index);
    if (need === 'food') {
      // Farm bevorzugen, solange Plätze frei sind.
      const farms = this.findBuildings(1, 'farm');
      const farmWorkers = this.units.filter(u => u.player === index && u.type === 'villager' && u.order && u.order.farmId).length;
      if (farms.length && farmWorkers < farms.length * 3) {
        this.setFarmWork(v, farms[farmWorkers % farms.length]);
        return;
      }
      const berry = this.map.nodesNear(v.x, v.y, 12, 'berry')
        .sort((a, b) => dist(v.x, v.y, a.x, a.y) - dist(v.x, v.y, b.x, b.y))[0];
      if (berry) { this.issueGather([v.id], berry.id); return; }
      const gold = this.map.nodesNear(v.x, v.y, 12, 'gold')[0];
      if (gold) { this.issueGather([v.id], gold.id); return; }
    }
    const kind = need === 'wood' ? 'tree' : need === 'gold' ? 'gold' : need === 'stone' ? 'stone' : 'tree';
    const nodes = this.map.nodesNear(v.x, v.y, 14, kind)
      .sort((a, b) => dist(v.x, v.y, a.x, a.y) - dist(v.x, v.y, b.x, b.y));
    if (nodes[0]) { this.issueGather([v.id], nodes[0].id); return; }
    // Fallback: irgendetwas sammelbares
    const any = this.map.resources.filter(r => r.amount > 0)
      .sort((a, b) => dist(v.x, v.y, a.x, a.y) - dist(v.x, v.y, b.x, b.y))[0];
    if (any) this.issueGather([v.id], any.id);
  }

  rebalanceAiWorkers(player, index = 1) {
    const villagers = this.units.filter(u => u.player === index && u.type === 'villager' && u.order && u.order.type === 'gather');
    if (villagers.length < 4) return;
    const farms = this.findBuildings(index, 'farm');
    const maxFarmWorkers = farms.length * 3;
    const counts = { wood: 0, food: 0, gold: 0, stone: 0 };
    const byRes = { wood: [], food: [], gold: [], stone: [] };
    for (const v of villagers) {
      const key = v.order.farmId ? 'food' : (v.order.resource || 'wood');
      counts[key]++;
      byRes[key].push(v);
    }
    const total = villagers.length;
    const savingForAge = !player.ageUp && player.age < 3 && player.res.gold > 60;
    const want = {
      food: Math.max(2, Math.round(total * (savingForAge ? 0.46 : 0.38))),
      wood: Math.max(2, Math.round(total * 0.3)),
      gold: Math.max(2, Math.round(total * (savingForAge ? 0.2 : 0.22))),
      stone: Math.max(1, Math.round(total * 0.08)),
    };
    // Ackerbau ist nur sinnvoll, wenn auch Äcker stehen.
    want.food = Math.max(2, Math.min(want.food, farms.length * 3));
    // Farmarbeiter nicht abziehen, solange Acker Früchte tragen.
    want.food = Math.min(want.food, maxFarmWorkers + Math.max(1, total * 0.2 | 0));
    let guard = 0;
    while (guard++ < 12) {
      let deficitKey = null, deficit = 0;
      let surplusKey = null, surplus = 0;
      for (const key of ['food', 'wood', 'gold', 'stone']) {
        const diff = want[key] - counts[key];
        if (diff > deficit) { deficit = diff; deficitKey = key; }
        const over = counts[key] - want[key];
        if (over > surplus) { surplus = over; surplusKey = key; }
      }
      if (!deficitKey || !surplusKey || surplus < 1) break;
      const mover = byRes[surplusKey].pop();
      if (!mover) break;
      counts[surplusKey]--;
      counts[deficitKey]++;
      byRes[deficitKey].push(mover);
      const farmWorkers = byRes.food.filter(v => v.order.farmId).length;
      if (deficitKey === 'food' && farmWorkers < maxFarmWorkers) {
        this.setFarmWork(mover, farms[farmWorkers % farms.length]);
      } else {
        this.assignAiWorker(mover, player, deficitKey, index);
      }
    }
  }

  setFarmWork(v, farm) {
    // Arbeitsplatz am Rand des Ackers, nicht auf den blockierten Feldern.
    const spots = [
      { x: farm.x - farm.w / 2 - 0.5, y: farm.y - farm.h / 2 - 0.4 },
      { x: farm.x + farm.w / 2 + 0.5, y: farm.y - farm.h / 2 - 0.4 },
      { x: farm.x - farm.w / 2 - 0.5, y: farm.y + farm.h / 2 + 0.4 },
      { x: farm.x + farm.w / 2 + 0.5, y: farm.y + farm.h / 2 + 0.4 },
      { x: farm.x, y: farm.y + farm.h / 2 + 0.6 },
      { x: farm.x, y: farm.y - farm.h / 2 - 0.6 },
    ];
    const open = spots.filter(s => this.grid.openForVillager(Math.floor(s.x), Math.floor(s.y)));
    const spot = (open.length ? open : spots)[v.id % (open.length || spots.length)];
    this.setOrder(v, {
      type: 'gather', nodeId: null, resource: 'food', farmId: farm.id,
      x: spot.x, y: spot.y,
    });
  }

  aiPickResource(index = 1) {
    const p = this.players[index];
    const weights = [
      ['food', p.res.food < 200 ? 3 : 1],
      ['wood', p.res.wood < 250 ? 2.5 : 1],
      ['gold', p.res.gold < 150 ? 2 : 0.8],
      ['stone', p.res.stone < 120 ? 1.4 : 0.3],
    ];
    const total = weights.reduce((s, w) => s + w[1], 0);
    let r = this.rng.next() * total;
    for (const [key, w] of weights) { r -= w; if (r <= 0) return key; }
    return 'wood';
  }

  aiBuild(type, diff, index = 1) {
    const def = BUILDINGS[type];
    const tc = this.townCenter(index);
    if (!tc) return false;
    const player = this.players[index];
    if (!canAfford(player.res, def.cost)) return false;
    // Bauplatz suchen
    let best = null, bestScore = -Infinity;
    const rng = this.rng;
    for (let i = 0; i < 40; i++) {
      const a = rng.next() * Math.PI * 2;
      const r = 2.5 + Math.sqrt(rng.next()) * 10;
      const tx = Math.round(tc.x + Math.cos(a) * r - def.w / 2);
      const ty = Math.round(tc.y + Math.sin(a) * r - def.h / 2);
      const s = this.placementScore(type, tx, ty, index);
      if (s !== null && s > bestScore) { bestScore = s; best = { tx, ty }; }
    }
    if (!best) return false;
    if (!this.canReachBlueprint(index, best.tx, best.ty, def)) return false;
    payCost(player.res, def.cost);
    const site = this.placeBuilding(type, index, best.tx, best.ty, { complete: false });
    if (!site) { refundCost(player.res, def.cost); return false; }
    // Ein paar Dorfbewohner zum Bauen schicken
    const villagers = this.units.filter(u => u.player === index && u.type === 'villager');
    const builders = villagers.sort((a, b) => dist(a.x, a.y, site.x, site.y) - dist(b.x, b.y, site.x, site.y)).slice(0, 2);
    for (const v of builders) this.setOrder(v, { type: 'build', buildingId: site.id });
    // Falls niemand in der Nähe ist, den Baumeister automatisch erledigen lassen
    this.builders = this.builders || [];
    this.builders.push({ buildingId: site.id, timer: 0 });
    return true;
  }

  checkVictory() {
    if (this.gameOver) return;
    // Regel: Wer keine Gebäude mehr hat, hat verloren. Übrig gebliebene
    // Einheiten können keine Siedlung mehr aufbauen.
    const humanAlive = this.buildings.some(b => b.player === 0);
    // Sieg erst, wenn ALLE feindlichen Völker keine Siedlung mehr haben.
    const aiAlive = this.buildings.some(b => b.player !== 0);
    if (!aiAlive) {
      this.winner = 0;
      this.gameOver = true;
      this.events_log('victory', 'Sieg! Alle feindlichen Siedlungen sind gefallen.');
    } else if (!humanAlive) {
      this.winner = 1;
      this.gameOver = true;
      this.events_log('defeat', 'Niederlage. Deine Siedlung wurde ausgelöscht.');
    }
    const actualWonder = this.buildings.find(b => b.type === 'wonder' && b.built);
    if (actualWonder) {
      this.winner = actualWonder.player;
      this.gameOver = true;
      this.events_log(actualWonder.player === 0 ? 'victory' : 'defeat',
        actualWonder.player === 0 ? 'Weltwunder vollendet — Sieg!' : 'Der Feind hat ein Weltwunder vollendet.');
    }
  }

  // Hilfen für Oberfläche und Tests
  populationInfo() {
    return { used: this.population(0), cap: this.players[0].popCap, max: MAX_POP };
  }

  serializeHumanState() {
    return {
      time: this.time,
      res: { ...this.human.res },
      age: this.human.age,
      winner: this.winner,
    };
  }
}

// Startplatzierung: baut das Dorfzentrum und merkt sich die Mitte.
class BattleStart {
  constructor(game, player, start, index) {
    this.game = game;
    this.player = player;
    this.start = start;
    this.index = index;
    const size = 3;
    const tx = Math.round(start.x - size / 2);
    const ty = Math.round(start.y - size / 2);
    this.center = { x: tx + size / 2, y: ty + size / 2 };
    this.tx = tx;
    this.ty = ty;
  }
  place() {
    const tc = this.game.placeBuilding('townCenter', this.player.index, this.tx, this.ty, { complete: true });
    if (!tc) {
      // Notlösung: nahegelegenen freien Platz suchen
      for (let r = 1; r < 10 && !this.game.findBuilding(this.player.index, 'townCenter'); r++) {
        for (let dy = -r; dy <= r; dy++) {
          for (let dx = -r; dx <= r; dx++) {
            const done = this.game.placeBuilding('townCenter', this.player.index, this.tx + dx, this.ty + dy, { complete: true });
            if (done) break;
          }
        }
      }
    }
    const center = this.game.townCenter(this.player.index) || tc;
    if (center) this.center = { x: center.x, y: center.y };
  }
}

export { dist };
