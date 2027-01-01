import test from 'node:test';
import assert from 'node:assert/strict';
import * as G from '../epochen/spiel.js';

const rng = (a) => () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t ^= t + Math.imul(t ^ (t >>> 7), 61 | t); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const start = (seed = 7) => G.deal(G.newTown({ seed, now: 0 }), rng(seed));
const clone = (o) => structuredClone(o);

/** Spielt eine ganze Stadt. Liefert Sekunden bis zum Ende jeder Epoche. */
function run(s, choose, rnd) {
  const ends = []; let sec = 0;
  for (let guard = 0; guard < 200; guard++) {
    const wait = Math.max(0, (G.price(s) - s.coins) / G.income(s)); sec += wait;
    s = { ...s, coins: Math.max(s.coins, G.price(s)) };
    assert.ok(Number.isFinite(wait));
    if (G.ready(s)) {
      ends.push(sec);
      if (G.isLast(s)) return { s, ends };
      s = G.advanceEpoch(s, rnd); continue;
    }
    const before = G.income(s);
    s = G.play(s, choose(s), rnd).s;
    assert.ok(G.income(s) > before, 'jede Karte bringt mehr Einnahmen');
    assert.equal(s.hand.length, 3);
    assert.ok(s.lots.length <= G.lotCount(s.seed, s.epoch), 'nie mehr Häuser als Plätze');
  }
  assert.fail('Stadt wird nicht fertig');
}

test('erste Karte ist sofort bezahlbar', () => { const s = start(); assert.ok(G.play(s, 0, rng(1))); });
test('ohne Geld keine Karte, Zustand bleibt unverändert', () => {
  const s = { ...start(), coins: 0 }, c = clone(s); assert.equal(G.play(s, 0), null); assert.deepEqual(s, c);
});
test('Spieltempo: jede Spielweise schafft die Stadt, Epochen im Zeitfenster', () => {
  const best = (s) => s.hand.map((c, i) => [G.gain(s, c), i]).sort((a, b) => b[0] - a[0])[0][1];
  const worst = (s) => s.hand.map((c, i) => [G.gain(s, c), i]).sort((a, b) => a[0] - b[0])[0][1];
  for (let seed = 1; seed <= 40; seed++) {
    const r = rng(seed);
    const b = run(start(seed), best, r).ends, z = run(start(seed), (() => Math.floor(r() * 3)), r).ends, w = run(start(seed), worst, r).ends;
    assert.ok(b[0] < 240, `Steinzeit unter 4 min: ${b[0]}`);
    assert.ok(b[1] < 1800 && z[1] < 2700, `Mittelalter: ${b[1]} ${z[1]}`);
    assert.ok(b[4] > 12 * 3600 && z[4] < 3 * 86400, `ganze Stadt: ${b[4] / 3600} ${z[4] / 3600} h`);
    assert.ok(w[4] > b[4] && w[4] < 3 * 86400, `einseitig gebaut: ${w[4] / 3600} h`);
    if (seed === 1) console.log('Minuten bis Epochenende | gut', b.map((v) => +(v / 60).toFixed(1)).join(' '), '| zufällig', z.map((v) => +(v / 60).toFixed(1)).join(' '), '| ungünstig', w.map((v) => +(v / 60).toFixed(1)).join(' '));
  }
});
test('vorgemerkte Karte wird in Abwesenheit genau einmal gebaut, Münzen stimmen', () => {
  const s = { ...start(), coins: 0, pick: 1 }, p = G.price(s);
  const r = G.tick(s, 3600e3, { rnd: rng(2) });
  assert.equal(r.s.total, 1); assert.equal(r.s.pick, null); assert.ok(Math.abs(r.earned - p - r.s.coins) < 0.01);
});
test('Abwesenheit zählt höchstens 24 Stunden, rückwärts laufende Uhr schadet nicht', () => {
  const s = { ...start(), coins: 0 };
  assert.ok(Math.abs(G.tick(s, 9 * 864e5).s.coins - 86400 * G.income(s)) < 1);
  const t = G.tick({ ...s, last: 1000 }, 0); assert.equal(t.s.coins, 0); assert.equal(t.s.last, 1000);
});
test('Andere Karten nur einmal je Runde', () => { const s = G.reroll(start(), rng(4)); assert.equal(G.reroll(s), null); });
test('fertige Stadt kommt ins Album und macht die nächste schneller', () => {
  const r = rng(3), e = run(start(3), () => 0, r).s, n = G.finish(e, { seed: 9, now: 5, name: 'Neu' }, r);
  assert.equal(n.album.length, 1); assert.equal(n.epoch, 0); assert.equal(n.lots.length, 0); assert.notEqual(n.theme, e.theme);
  assert.equal(G.starMult(n), 1.5); assert.equal(G.advanceEpoch(e), null);
});
test('Fest halbiert den nächsten Preis', () => {
  const s = { ...start(), total: 5, step: 5 }; assert.ok(Math.abs(G.price({ ...s, half: true }) * 2 - G.price(s)) <= 2);
});
test('Spielstand übersteht Speichern, Kaputtes wird abgelehnt', () => {
  const s = start(); assert.deepEqual(G.revive(JSON.stringify(s)), s);
  for (const x of ['', '{', 'null', '{"v":1}', JSON.stringify({ ...s, coins: null })]) assert.equal(G.revive(x), null);
});
test('Zahlen und Zeiten lesbar', () => { assert.equal(G.fmt(12480), '12.480'); assert.equal(G.fmt(2.5e9), '2,5 Mrd.'); assert.equal(G.fmtTime(90), '2 min'); });
