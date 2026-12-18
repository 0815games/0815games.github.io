// Stein & Stahl — zentrale Spielwerte.
// Reine Daten, damit Tests und Simulation ohne DOM laufen.

// Kartengröße. Die Partien laufen auf 128×128 Kacheln statt 72×72: doppelt so
// viel Fläche für Aufbau und Wegstrecken. (Der Wert bleibt als Vorgabe
// bestehen; die Kartentypen in mapgen.js bringen eigene Größen mit.)
export const MAP_SIZE = 128;
export const TICK_RATE = 20;              // Simulationsschritte pro Sekunde
export const GAME_SPEED = 1;              // Grundtempo
export const MAX_POP = 100;
export const START_RESOURCES = { wood: 260, food: 320, gold: 120, stone: 120 };
export const START_POP_CAP = 10;

export const RESOURCES = ['wood', 'food', 'gold', 'stone'];
export const RESOURCE_NAMES = { wood: 'Holz', food: 'Nahrung', gold: 'Gold', stone: 'Stein' };

export const AGES = [
  { id: 1, name: 'Zeitalter der Stämme', short: 'Stämme' },
  { id: 2, name: 'Bronzezeit', short: 'Bronze' },
  { id: 3, name: 'Eisenzeit', short: 'Eisen' },
];

// Kosten und Dauer für den Zeitalteraufstieg im Dorfzentrum.
export const AGE_UP = {
  2: { food: 350, gold: 120, time: 30, requires: [] },
  3: { food: 620, gold: 320, time: 45, requires: ['blacksmith'] },
};

export const UNITS = {
  villager: {
    name: 'Dorfbewohner', icon: 'villager', cost: { food: 50 }, time: 14,
    hp: 40, speed: 2.7, radius: 0.26, pop: 1, attack: 3, range: 0.7, cooldown: 1.4,
    armor: 0, carry: 10, buildRate: 0.55, sight: 6, age: 1, from: 'townCenter',
    desc: 'Sammelt Rohstoffe, baut und repariert Gebäude.',
  },
  spearman: {
    name: 'Speerkämpfer', icon: 'spearman', cost: { food: 40, wood: 20 }, time: 13,
    hp: 85, speed: 2.35, radius: 0.3, pop: 1, attack: 8, range: 0.9, cooldown: 1.15,
    armor: 1, sight: 6, age: 1, from: 'barracks',
    desc: 'Solide Nahkämpfer, stark gegen andere Fußtruppen.',
  },
  archer: {
    name: 'Bogenschütze', icon: 'archer', cost: { wood: 30, gold: 25 }, time: 15,
    hp: 55, speed: 2.5, radius: 0.27, pop: 1, attack: 6, range: 5, cooldown: 1.7,
    armor: 0, sight: 8, age: 2, from: 'barracks', projectile: 'arrow',
    desc: 'Fernkämpfer. Zerbrechlich, aber tödlich in Gruppen.',
  },
  ram: {
    name: 'Rammbock', icon: 'ram', cost: { wood: 120, gold: 40 }, time: 24,
    hp: 220, speed: 1.7, radius: 0.48, pop: 2, attack: 34, range: 1.1, cooldown: 2.6,
    armor: 3, sight: 6, age: 2, from: 'siegeWorkshop', onlyBuildings: true,
    desc: 'Nur gegen Gebäude. Reißt Mauern und Türme nieder.',
  },
  horseman: {
    name: 'Reiter', icon: 'horseman', cost: { food: 70, gold: 40 }, time: 18,
    hp: 110, speed: 4.1, radius: 0.34, pop: 2, attack: 11, range: 0.95, cooldown: 1, armor: 1,
    sight: 8, age: 3, from: 'stable',
    desc: 'Schnelle Einheit der Eisenzeit. Ideal für Überfälle auf die Wirtschaft.',
  },
};

export const BUILDINGS = {
  townCenter: {
    name: 'Dorfzentrum', icon: 'townCenter', w: 3, h: 3, hp: 1600, armor: 4,
    cost: {}, buildTime: 0, age: 1, pop: 5, dropoff: ['wood', 'food', 'gold', 'stone'],
    trains: ['villager'], researches: ['handcart'], sight: 8, unique: true, starting: true,
    desc: 'Herz der Siedlung. Bildet Dorfbewohner aus, nimmt alle Rohstoffe an.',
  },
  house: {
    name: 'Haus', icon: 'house', w: 2, h: 2, hp: 250, armor: 1,
    cost: { wood: 30 }, buildTime: 11, age: 1, pop: 5, sight: 3,
    desc: 'Erhöht das Bevölkerungslimit um 5.',
  },
  farm: {
    name: 'Acker', icon: 'farm', w: 2, h: 2, hp: 200, armor: 0,
    cost: { wood: 60 }, buildTime: 9, age: 1, farm: true, sight: 2,
    desc: 'Unerschöpfliche Nahrungsquelle, wird von Dorfbewohnern bestellt.',
  },
  lumberCamp: {
    name: 'Holzfällerlager', icon: 'lumberCamp', w: 2, h: 2, hp: 400, armor: 1,
    cost: { wood: 80 }, buildTime: 12, age: 1, dropoff: ['wood'], sight: 5,
    desc: 'Sammelpunkt für Holz. Spart weite Wege durch den Wald.',
  },
  miningCamp: {
    name: 'Bergwerkslager', icon: 'miningCamp', w: 2, h: 2, hp: 400, armor: 1,
    cost: { wood: 80 }, buildTime: 12, age: 1, dropoff: ['gold', 'stone'], sight: 5,
    desc: 'Sammelpunkt für Gold und Stein.',
  },
  barracks: {
    name: 'Kaserne', icon: 'barracks', w: 3, h: 3, hp: 750, armor: 2,
    cost: { wood: 120, stone: 30 }, buildTime: 20, age: 1,
    trains: ['spearman', 'archer'], sight: 5,
    desc: 'Bildet Speerkämpfer (ab Stämme) und Bogenschützen (ab Bronze) aus.',
  },
  tower: {
    name: 'Wachturm', icon: 'tower', w: 1, h: 1, hp: 520, armor: 2,
    cost: { wood: 50, stone: 60 }, buildTime: 16, age: 2,
    attack: 7, range: 7, cooldown: 1.3, sight: 9,
    desc: 'Schießt Pfeile auf Feinde in Reichweite.',
  },
  blacksmith: {
    name: 'Schmiede', icon: 'blacksmith', w: 2, h: 2, hp: 520, armor: 2,
    cost: { wood: 100, stone: 50 }, buildTime: 20, age: 2,
    researches: ['forging', 'fletching', 'scaleArmor'], sight: 4,
    desc: 'Forscht Waffen- und Rüstungsverbesserungen.',
  },
  siegeWorkshop: {
    name: 'Belagerungswerkstatt', icon: 'siegeWorkshop', w: 3, h: 3, hp: 650, armor: 2,
    cost: { wood: 150, stone: 50 }, buildTime: 24, age: 2,
    trains: ['ram'], sight: 4,
    desc: 'Baut Rammböcke gegen feindliche Gebäude.',
  },
  stable: {
    name: 'Stall', icon: 'stable', w: 3, h: 2, hp: 650, armor: 2,
    cost: { wood: 140, stone: 40 }, buildTime: 22, age: 3, trains: ['horseman'], sight: 4,
    desc: 'Bildet Reiter aus, sobald die Eisenzeit erreicht ist.',
  },
  wonder: {
    name: 'Weltwunder', icon: 'wonder', w: 4, h: 4, hp: 2600, armor: 3,
    cost: { wood: 700, stone: 400, gold: 400 }, buildTime: 90, age: 3,
    wonder: true, sight: 6,
    desc: 'Vollendet, gewinnt das Weltwunder sofort das Spiel. Beschütze es!',
  },
};

// Kosten für die Zeitalter. Die Schmiede wandert in die Eisenzeit-Voraussetzung.
AGE_UP[3].requires = ['blacksmith'];

export const TECHS = {
  handcart: {
    name: 'Schubkarre', cost: { wood: 100, food: 50 }, time: 12, age: 1,
    at: 'townCenter', effect: { carry: 1.5, speed: 1.05 },
    desc: 'Dorfbewohner tragen 50 % mehr und laufen 5 % schneller.',
  },
  forging: {
    name: 'Schmiedekunst', cost: { food: 150, gold: 100 }, time: 20, age: 2,
    at: 'blacksmith', effect: { meleeAttack: 2 },
    desc: '+2 Angriff für Speerkämpfer und Rammböcke.',
  },
  fletching: {
    name: 'Bogenkunst', cost: { food: 120, gold: 120 }, time: 20, age: 2,
    at: 'blacksmith', effect: { rangedAttack: 2 },
    desc: '+2 Angriff für Bogenschützen und Türme.',
  },
  scaleArmor: {
    name: 'Schuppenpanzer', cost: { food: 150, gold: 150 }, time: 22, age: 2,
    at: 'blacksmith', effect: { armor: 1 },
    desc: '+1 Rüstung für alle eigenen Einheiten.',
  },
};

export const NODE_TYPES = {
  tree: { name: 'Baum', resource: 'wood', amount: 120, gather: 0.62, radius: 0.34 },
  berry: { name: 'Beerenbusch', resource: 'food', amount: 180, gather: 0.55, radius: 0.3 },
  gold: { name: 'Goldvorkommen', resource: 'gold', amount: 420, gather: 0.46, radius: 0.35 },
  stone: { name: 'Steinbruch', resource: 'stone', amount: 360, gather: 0.46, radius: 0.35 },
};

export const DIFFICULTIES = {
  easy: {
    id: 'easy', name: 'Leicht', desc: 'Ruhiger Aufbau, kleine Angriffstrupps.',
    villagerTarget: 10, armyGroup: 5, firstAttack: 330, eco: 0.9, trainSpeed: 0.9,
  },
  normal: {
    id: 'normal', name: 'Normal', desc: 'Ausgeglichen: Die KI sammelt und greift regelmäßig an.',
    villagerTarget: 16, armyGroup: 8, firstAttack: 290, eco: 1.2, trainSpeed: 1,
  },
  hard: {
    id: 'hard', name: 'Schwer', desc: 'Schneller Aufstieg, große Angriffswellen.',
    villagerTarget: 24, armyGroup: 12, firstAttack: 210, eco: 1.45, trainSpeed: 1.15,
  },
};

// Spielerfarben wie in den Originalen: kräftig, aber gedämpft und warm
// abgestimmt. Das grelle Himmelblau von vorher stach aus der Landschaft heraus
// wie ein Werbeschild.
export const PLAYER_COLORS = [
  { id: 0, name: 'Blau', main: '#3c74a8', dark: '#204a6e', light: '#7fa8cc' },
  { id: 1, name: 'Rot', main: '#b8462f', dark: '#7c2a1b', light: '#d98a6e' },
  { id: 2, name: 'Grün', main: '#4a7c3f', dark: '#2b4d24', light: '#8cb37a' },
  { id: 3, name: 'Gelb', main: '#b8912f', dark: '#7c5f18', light: '#dcc177' },
];

// Kartentypen. Jeder Typ bringt Größe, Startzahl und Geländeform mit; die
// Gegner sitzen auf den übrigen Startplätzen.
export const MAP_TYPES = {
  tal: {
    id: 'tal', name: 'Das Tal', size: 112, players: 2,
    desc: 'Fluss in der Mitte, Berge an den Rändern. Zwei Völker.',
  },
  delta: {
    id: 'delta', name: 'Flussdelta', size: 128, players: 3,
    desc: 'Wasserwege teilen das Land in drei Stücke. Drei Völker.',
  },
  insel: {
    id: 'insel', name: 'Inselkette', size: 128, players: 3,
    desc: 'Landzungen an einer weiten Bucht, kaum Deckung. Drei Völker.',
  },
  gebirge: {
    id: 'gebirge', name: 'Hochland', size: 144, players: 4,
    desc: 'Fels und enge Pässe, vier Völker. Lange Wege, harte Kämpfe.',
  },
};

export function unitCost(type) { return { ...UNITS[type].cost }; }
export function buildingCost(type) { return { ...BUILDINGS[type].cost }; }

// Kostenobjekte können Zusatzfelder (time, requires) tragen: nur Rohstoffe zählen.
export function resourceCost(cost) {
  const out = {};
  for (const key of RESOURCES) if (cost[key]) out[key] = cost[key];
  return out;
}

export function canAfford(res, cost) {
  return Object.entries(resourceCost(cost)).every(([key, value]) => (res[key] || 0) >= value);
}

export function payCost(res, cost) {
  const price = resourceCost(cost);
  if (!canAfford(res, price)) return false;
  for (const [key, value] of Object.entries(price)) res[key] -= value;
  return true;
}

export function refundCost(res, cost, factor = 1) {
  for (const [key, value] of Object.entries(resourceCost(cost))) res[key] = (res[key] || 0) + value * factor;
}

export function costText(cost) {
  return Object.entries(resourceCost(cost))
    .map(([k, v]) => `${v} ${RESOURCE_NAMES[k]}`).join(' · ');
}

export function formatClock(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
