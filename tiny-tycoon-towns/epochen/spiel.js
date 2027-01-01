// Spielregeln der Epochen-Testversion. Rein: kein DOM, kein Canvas, mit node --test prüfbar.
// Ablauf: Münzen laufen von allein. Reichen sie, wählt man eine von drei Karten.
// Nach genug Karten wechselt die Stadt die Epoche. Nach der letzten Epoche kommt sie ins Album.

export const KINDS = ['home', 'work', 'joy'];
export const KIND_NAME = { home: 'Wohnen', work: 'Arbeit', joy: 'Schönes' };

// cards = Karten bis zum Epochenwechsel. wait = angepeilte Wartezeit in Sekunden, erste bis letzte Karte.
export const EPOCHS = [
  { id: 'stein', name: 'Steinzeit', go: '', cards: 8, wait: [4, 25], people: 4, radius: 2.7,
    center: 'Lagerfeuer', home: ['Zelt', 'Rundhütte'], work: ['Beerenfeld', 'Jagdlager', 'Steinwerkstatt'], joy: ['Steinkreis', 'Totem'] },
  { id: 'mittel', name: 'Mittelalter', go: 'Ins Mittelalter', cards: 10, wait: [30, 120], people: 12, radius: 3.5,
    center: 'Rathaus', home: ['Bauernhaus', 'Bürgerhaus'], work: ['Bauernhof', 'Marktstand', 'Sägewerk'], joy: ['Blumengarten', 'Brunnen'] },
  { id: 'dampf', name: 'Dampfzeit', go: 'In die Dampfzeit', cards: 12, wait: [180, 720], people: 60, radius: 4.3,
    center: 'Bahnhof', home: ['Backsteinhaus', 'Giebelhaus'], work: ['Fabrik', 'Lagerhaus', 'Gewächshaus'], joy: ['Pavillon', 'Springbrunnen'] },
  { id: 'heute', name: 'Gegenwart', go: 'In die Gegenwart', cards: 13, wait: [900, 3000], people: 400, radius: 5,
    center: 'Stadtturm', home: ['Wohnblock', 'Hochhaus'], work: ['Büroturm', 'Café', 'Windpark'], joy: ['Riesenrad', 'Stadtpark'] },
  { id: 'zukunft', name: 'Zukunft', go: 'In die Zukunft', cards: 14, wait: [3600, 9000], people: 2500, radius: 5.6,
    center: 'Sternenturm', home: ['Kuppelhaus', 'Gartenturm'], work: ['Sonnenfarm', 'Forscherring', 'Turmfarm'], joy: ['Schwebegarten', 'Lichtbaum'] },
];

export const THEMES = ['Flusstal', 'Waldlichtung', 'Sandbucht', 'Bergtal'];
export const OFFLINE_CAP = 24 * 3600;
const BASE = 2;            // Münzen je Sekunde ohne alles
const EPOCH_MULT = 4;      // jede Epoche vervierfacht die Einnahmen
const STAR_BONUS = 0.5;    // jede fertige Stadt im Album: +50 %
const MAX_LEVEL = 5;

export function hash(x, y, salt = 0) {
  let h = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(salt | 0, 982451653);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

// ---------- Stadtplan ----------
// Gestreckte Ellipse: auf dem Handy wächst die Stadt nach oben und unten statt aus dem Bild.
const STRETCH = 1.35;
export function dist(x, y) {
  const u = (x + y) / Math.SQRT2 / STRETCH;
  const v = (x - y) / Math.SQRT2;
  return Math.hypot(u, v);
}
const mod3 = (n) => ((n % 3) + 3) % 3;
export const isRoad = (x, y) => mod3(x) === 0 || mod3(y) === 0;

/** Bauplätze einer Stadt, von innen nach außen mit etwas Zufall. Reihenfolge bleibt über alle Epochen gleich. */
export function lotOrder(seed) {
  const out = [];
  for (let y = -9; y <= 9; y++) for (let x = -9; x <= 9; x++) {
    if (isRoad(x, y)) continue;
    const d = dist(x, y);
    if (d > EPOCHS.at(-1).radius) continue;
    out.push({ x, y, d, o: d + hash(x, y, seed) * 0.9 });
  }
  return out.sort((a, b) => a.o - b.o);
}

/** Plätze, die in dieser Epoche schon bebaut werden dürfen. */
export function lotCount(seed, epoch) {
  let n = 0;
  for (const l of lotOrder(seed)) { if (l.d > EPOCHS[epoch].radius) break; n++; }
  return n;
}

// ---------- Zustand ----------
export function newTown({ seed, now, album = [], name = 'Kleinhausen' }) {
  const s = {
    v: 1, seed, name, theme: album.length % THEMES.length, epoch: 0, step: 0, total: 0,
    coins: 0, pts: { home: 0, work: 0, joy: 0 }, lots: [], half: false, rerolled: false,
    pick: null, hand: [], album, last: now, started: now,
  };
  s.coins = price(s);
  return s;
}

const factor = (p) => (1 + p.home) * (1 + p.work) * (1 + p.joy);
export const starMult = (s) => 1 + STAR_BONUS * s.album.length;

/** Münzen je Sekunde. Wohnen, Arbeit und Schönes multiplizieren sich: Mischung lohnt sich. */
export function income(s) {
  return BASE * EPOCH_MULT ** s.epoch * factor(s.pts) * starMult(s);
}

/** Preis der nächsten Karte oder des Epochenwechsels: Wartezeit × Einnahmen einer ausgewogenen Stadt. */
export function price(s) {
  const e = EPOCHS[s.epoch];
  const k = Math.min(1, s.step / (e.cards - 1));
  const wait = e.wait[0] * (e.wait[1] / e.wait[0]) ** k;
  const third = s.total / 3;
  // Wer einseitig baut, wartet höchstens 1,8-mal so lange. Niemand bleibt stecken.
  const ref = Math.min((1 + third) ** 3, factor(s.pts) * 1.8);
  const p = wait * BASE * EPOCH_MULT ** s.epoch * ref;
  return Math.ceil(ready(s) ? p * 1.5 : s.half ? p / 2 : p);
}

/** Sind alle Karten der Epoche gespielt? Dann steht der Wechsel an. */
export const ready = (s) => s.step >= EPOCHS[s.epoch].cards;
export const isLast = (s) => s.epoch === EPOCHS.length - 1;

export function people(s) {
  return s.lots.reduce((a, l) => a + (l.k === 'home' ? l.l : 0), 0) * EPOCHS[s.epoch].people + 3;
}

/** Zuwachs der Einnahmen durch eine Karte, als Anteil (0.25 = +25 %). */
export function gain(s, card) {
  return card.pts / (1 + s.pts[card.k]);
}

export const typeName = (epoch, k, t) => EPOCHS[epoch][k][t];

// ---------- Karten ----------
export function deal(s, rnd = Math.random) {
  const free = s.lots.length < lotCount(s.seed, s.epoch);
  const hand = [];
  for (const k of KINDS) {
    const grow = s.lots.map((l, i) => ({ ...l, i })).filter((l) => l.k === k && l.l < MAX_LEVEL);
    const gold = rnd() < 0.1;
    const wantNew = free && (!grow.length || rnd() < 0.62);
    if (wantNew || !grow.length) {
      if (!free) continue;
      hand.push({ k, act: 'new', t: Math.floor(rnd() * EPOCHS[s.epoch][k].length), pts: gold ? 2 : 1, gold });
    } else {
      const l = grow[Math.floor(rnd() * grow.length)];
      hand.push({ k, act: 'grow', t: l.t, lot: l.i, pts: gold ? 2 : 1, gold });
    }
  }
  // Selten ersetzt ein Stadtfest eine Karte: weniger Zuwachs, dafür kostet die nächste Karte die Hälfte.
  if (s.total > 3 && rnd() < 0.16) {
    const i = Math.floor(rnd() * hand.length);
    hand[i] = { k: 'joy', act: 'fest', t: 0, pts: 0.5, gold: false };
  }
  // Notfall: alles voll ausgebaut. Ein Fest geht immer.
  while (hand.length < 3) hand.push({ k: KINDS[hand.length], act: 'fest', t: 0, pts: 0.5, gold: false });
  return { ...s, hand, pick: null };
}

/** Spielt Karte i. Liefert { s, lot } oder null, wenn sie nicht geht. */
export function play(s, i, rnd = Math.random) {
  const card = s.hand[i];
  const cost = price(s);
  if (!card || ready(s) || s.coins < cost) return null;
  const lots = s.lots.map((l) => ({ ...l }));
  let lot = null;
  if (card.act === 'new') { lots.push({ k: card.k, t: card.t, l: 1 }); lot = lots.length - 1; }
  if (card.act === 'grow') { lots[card.lot].l += 1; lot = card.lot; }
  const next = {
    ...s, lots, coins: s.coins - cost, step: s.step + 1, total: s.total + 1,
    pts: { ...s.pts, [card.k]: s.pts[card.k] + card.pts }, half: card.act === 'fest', rerolled: false,
  };
  return { s: deal(next, rnd), lot, card };
}

/** Andere Karten: einmal je Runde, kostenlos. */
export function reroll(s, rnd = Math.random) {
  if (s.rerolled || ready(s)) return null;
  return { ...deal(s, rnd), rerolled: true };
}

/** Nächste Epoche. In der letzten Epoche stattdessen finish(). */
export function advanceEpoch(s, rnd = Math.random) {
  const cost = price(s);
  if (!ready(s) || isLast(s) || s.coins < cost) return null;
  return deal({ ...s, coins: s.coins - cost, epoch: s.epoch + 1, step: 0, half: false, rerolled: false }, rnd);
}

/** Fertige Stadt ins Album, neue Stadt beginnt mit dauerhaftem Bonus. */
export function finish(s, { seed, now, name }, rnd = Math.random) {
  if (!ready(s) || !isLast(s) || s.coins < price(s)) return null;
  const entry = { name: s.name, seed: s.seed, theme: s.theme, lots: s.lots, people: people(s), days: Math.max(1, Math.ceil((now - s.started) / 864e5)) };
  return deal(newTown({ seed, now, name, album: [...s.album, entry] }), rnd);
}

/** Zeit vergeht. Eine vorgemerkte Karte wird gebaut, sobald das Geld reicht. speed nur für die Testversion. */
export function tick(s, now, { rnd = Math.random, speed = 1, cap = OFFLINE_CAP } = {}) {
  let left = Math.min(cap, Math.max(0, (now - s.last) / 1000)) * speed;
  let cur = { ...s, last: Math.max(now, s.last) };
  let built = null;
  let earned = 0;
  if (cur.pick !== null && !ready(cur)) {
    const need = Math.max(0, (price(cur) - cur.coins) / income(cur));
    if (need <= left) {
      earned += need * income(cur);
      cur.coins = Math.max(price(cur), cur.coins + need * income(cur));
      built = play(cur, cur.pick, rnd);
      cur = built.s;
      left -= need;
    }
  }
  earned += left * income(cur);
  return { s: { ...cur, coins: cur.coins + left * income(cur) }, built, earned };
}

/** Gespeicherten Stand prüfen. Unbrauchbares liefert null. */
export function revive(raw) {
  try {
    const s = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (s?.v !== 1 || !EPOCHS[s.epoch] || !Number.isFinite(s.coins) || !Number.isFinite(s.last)) return null;
    if (!Array.isArray(s.lots) || !Array.isArray(s.hand) || !Array.isArray(s.album) || !KINDS.every((k) => Number.isFinite(s.pts?.[k]))) return null;
    return s;
  } catch { return null; }
}

export function fmt(n) {
  const units = [[1e15, 'Brd.'], [1e12, 'Bio.'], [1e9, 'Mrd.'], [1e6, 'Mio.']];
  for (const [v, u] of units) if (n >= v) return `${(n / v).toLocaleString('de-DE', { maximumFractionDigits: n / v < 100 ? 1 : 0 })} ${u}`;
  return Math.floor(n).toLocaleString('de-DE');
}

export function fmtTime(sec) {
  if (sec < 60) return `${Math.max(1, Math.ceil(sec))} s`;
  if (sec < 3600) return `${Math.ceil(sec / 60)} min`;
  const h = Math.floor(sec / 3600);
  return `${h} h ${Math.ceil((sec % 3600) / 60)} min`;
}
