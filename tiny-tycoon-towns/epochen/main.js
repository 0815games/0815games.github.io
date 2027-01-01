// Oberfläche der Epochen-Testversion: Karten, Menü, Ballon, Speichern. Die Regeln stehen in spiel.js.
import * as G from './spiel.js';
import { createWorld, thumb, cardArt, townArt } from './welt.js';

const $ = (q) => document.querySelector(q);
const SAVE = 'ttt.epochen.v1', OPT = 'ttt.epochen.opt';
const NAMES = ['Kleinhausen', 'Sonnental', 'Apfelbach', 'Mondfurt', 'Birkenau am See', 'Honigheim', 'Sternbrück', 'Moosingen'];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch { /* ohne Speicher läuft das Spiel weiter */ } } };
const seed = () => Math.floor(Math.random() * 1e9);
const fresh = () => G.deal(G.newTown({ seed: seed(), now: Date.now(), name: NAMES[0] }));

let opt = { ton: true }; try { opt = { ...opt, ...JSON.parse(store.get(OPT)) }; } catch { /* Standard */ }
let speed = 1, lastBalloon = performance.now(), shown = '', audio = null;
const world = createWorld($('#welt'), reduce);
let s;

// ---------- Ton ----------
function ping(notes, type = 'triangle') {
  if (!opt.ton) return;
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)(); audio.resume?.();
    notes.forEach((f, i) => { const o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime + i * 0.08; o.type = type; o.frequency.value = f; v.gain.setValueAtTime(0.07, t); v.gain.exponentialRampToValueAtTime(0.0001, t + 0.3); o.connect(v).connect(audio.destination); o.start(t); o.stop(t + 0.32); });
  } catch { /* kein Ton */ }
}

// ---------- Anzeige ----------
const pct = (v) => `+${Math.round(v * 100)} %`;
let toastTimer;
function toast(text) { const e = $('#toast'); e.textContent = text; e.classList.add('da'); clearTimeout(toastTimer); toastTimer = setTimeout(() => e.classList.remove('da'), 2400); }

function cards() {
  const e = G.EPOCHS[s.epoch], box = $('#karten'); box.replaceChildren();
  $('#neu').hidden = G.ready(s) || s.rerolled;
  if (G.ready(s)) {
    $('#frage').textContent = G.isLast(s) ? `${s.name} ist fertig!` : `Geschafft: ${e.name}`;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'weiter'; b.textContent = G.isLast(s) ? 'Ins Album kleben, neue Stadt gründen' : `${G.EPOCHS[s.epoch + 1].go} aufbrechen`; b.onclick = forward; box.append(b); return;
  }
  $('#frage').textContent = 'Was wächst als Nächstes?';
  s.hand.forEach((c, i) => {
    const b = document.createElement('button'), cv = document.createElement('canvas'), name = document.createElement('b'), sub = document.createElement('small'), plus = document.createElement('em');
    const level = c.act === 'grow' ? s.lots[c.lot].l + 1 : 1;
    b.type = 'button'; if (c.gold) b.classList.add('gold'); b.setAttribute('aria-pressed', String(s.pick === i)); b.classList.toggle('pick', s.pick === i);
    name.textContent = c.act === 'fest' ? 'Stadtfest' : G.typeName(s.epoch, c.k, c.t);
    sub.textContent = c.act === 'fest' ? 'Nächste Karte halber Preis' : c.act === 'grow' ? `Ausbau Stufe ${level}` : c.gold ? 'Glückskarte' : 'Neu bauen';
    plus.textContent = pct(G.gain(s, c)); plus.setAttribute('aria-label', `${pct(G.gain(s, c))} Einnahmen`);
    b.append(cv, name, sub, plus); b.onclick = () => choose(i); box.append(b);
    thumb(cv, cv.clientWidth || 110, cv.clientHeight || 84, (g, w, h) => cardArt(g, w, h, s.epoch, c, level));
  });
}
function hud() {
  const cost = G.price(s), rate = G.income(s) * speed, can = s.coins >= cost, e = G.EPOCHS[s.epoch];
  const set = (q, t) => { const n = $(q); if (n.textContent !== t) n.textContent = t; };
  set('#coins', G.fmt(s.coins)); set('#rate', `+${rate < 100 ? rate.toLocaleString('de-DE', { maximumFractionDigits: 1 }) : G.fmt(rate)} / s`);
  set('#epoche', e.name); set('#leute', `${G.fmt(G.people(s))} Bewohner`);
  $('#balken i').style.transform = `scaleX(${Math.min(1, s.coins / cost)})`;
  set('#warten', can ? `Preis ${G.fmt(cost)}` : `noch ${G.fmtTime((cost - s.coins) / rate)}`);
  set('#karte', G.ready(s) ? 'Epoche komplett' : `Karte ${s.step + 1} von ${e.cards}`);
  const w = $('.weiter'); if (w) w.disabled = !can;
  const k = `${s.seed}|${s.epoch}|${s.total}|${s.rerolled}|${s.pick}|${G.ready(s)}`;
  if (k !== shown) { shown = k; cards(); layout(); }
}
function layout() { world.resize($('#panel').offsetHeight + 12); }

// ---------- Aktionen ----------
function built(r) {
  s = r.s; world.setTown(s, { built: r.lot }); ping(r.card.gold ? [523, 659, 784, 1047] : [392, 523]);
  if (r.card.act === 'fest') toast('Stadtfest! Die nächste Karte kostet nur die Hälfte.');
  save();
}
function choose(i) {
  const r = G.play(s, i);
  if (r) built(r);
  else { const off = s.pick === i; s = { ...s, pick: off ? null : i }; if (!off) toast('Vorgemerkt. Wird gebaut, sobald das Geld reicht.'); save(); }
  hud();
}
function forward() {
  if (G.isLast(s)) {
    const n = G.finish(s, { seed: seed(), now: Date.now(), name: NAMES[(s.album.length + 1) % NAMES.length] }); if (!n) return;
    const done = n.album.at(-1); s = n; world.setTown(s); save(); hud(); ping([523, 659, 784, 1047, 1319]);
    show(`<h2>Ab ins Album!</h2><div class="stadt"><canvas data-album="${n.album.length - 1}"></canvas><div><b></b><span class="klein">${G.fmt(done.people)} Bewohner</span></div></div><p>Alle neuen Städte verdienen jetzt dauerhaft <b>+${Math.round((G.starMult(s) - 1) * 100)} %</b>.</p><p>Deine nächste Stadt liegt in einer neuen Landschaft: <b>${G.THEMES[s.theme]}</b>.</p><button class="haupt" data-zu>Neue Stadt gründen</button>`);
    $('#inhalt .stadt b').textContent = done.name; return;
  }
  const n = G.advanceEpoch(s); if (!n) return;
  s = n; world.setTown(s, { epochChange: true }); ping([262, 330, 392, 523, 659, 784]); toast(`Willkommen: ${G.EPOCHS[s.epoch].name}! Einnahmen ×4`); save(); hud();
}

// ---------- Dialoge ----------
const dlg = $('#dlg');
function show(html) { $('#inhalt').innerHTML = html; if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0; $('#inhalt').querySelectorAll('[data-album]').forEach((c) => thumb(c, 130, 96, (g, w, h) => townArt(g, w, h, s.album[+c.dataset.album]))); }
function menu() {
  show(`<h2></h2><p class="klein">${G.THEMES[s.theme]}, ${G.fmt(G.people(s))} Bewohner</p>
  <h3>Reise durch die Zeit</h3><ol id="zeit">${G.EPOCHS.map((e, i) => `<li class="${i < s.epoch ? 'war' : i === s.epoch ? 'ist' : ''}">${e.name}</li>`).join('')}</ol>
  <h3>Stadtalbum</h3>${s.album.length ? s.album.map((a, i) => `<div class="stadt"><canvas data-album="${i}"></canvas><div><b data-name="${i}"></b><span class="klein">${G.fmt(a.people)} Bewohner</span></div></div>`).join('') : '<p class="klein">Noch leer. Jede fertige Stadt kommt hierher und gibt allen folgenden +50 % Einnahmen.</p>'}
  <h3>So geht’s</h3><p class="klein">Münzen kommen von allein, auch wenn du weg bist (bis zu 24 Stunden). Wähle eine Karte, den Platz findet die Stadt selbst. Reicht das Geld noch nicht, merkst du sie mit einem Tipp vor. Am meisten bringt eine Mischung aus Wohnen, Arbeit und Schönem.</p>
  <h3>Einstellungen</h3><button data-ton>Ton: ${opt.ton ? 'an' : 'aus'}</button>
  <button data-tempo>Zeitraffer zum Testen: ${speed === 1 ? 'aus' : `${speed}-fach`}</button>
  <button data-reset>Von vorn anfangen</button><button class="haupt" data-zu>Weiterspielen</button>`);
  $('#inhalt h2').textContent = s.name; $('#inhalt').querySelectorAll('[data-name]').forEach((e) => { e.textContent = s.album[+e.dataset.name].name; });
}
dlg.addEventListener('click', (ev) => {
  const b = ev.target.closest('button'); if (ev.target === dlg || b?.hasAttribute('data-zu')) return dlg.close(); if (!b) return;
  if (b.hasAttribute('data-ton')) { opt.ton = !opt.ton; store.set(OPT, JSON.stringify(opt)); b.textContent = `Ton: ${opt.ton ? 'an' : 'aus'}`; ping([523]); }
  if (b.hasAttribute('data-tempo')) { speed = { 1: 20, 20: 200, 200: 1 }[speed]; b.textContent = `Zeitraffer zum Testen: ${speed === 1 ? 'aus' : `${speed}-fach`}`; }
  if (b.hasAttribute('data-reset')) { if (!b.dataset.sicher) { b.dataset.sicher = 1; b.textContent = 'Wirklich? Stadt und Album werden gelöscht'; } else { s = fresh(); speed = 1; world.setTown(s); save(); dlg.close(); hud(); } }
});

// ---------- Welt bedienen ----------
const fingers = new Map(); let moved = 0;
const cv = $('#welt');
cv.addEventListener('pointerdown', (e) => { fingers.set(e.pointerId, [e.clientX, e.clientY]); if (fingers.size === 1) moved = 0; try { cv.setPointerCapture(e.pointerId); } catch { /* egal */ } });
cv.addEventListener('pointermove', (e) => {
  const a = fingers.get(e.pointerId); if (!a) return; const dx = e.clientX - a[0], dy = e.clientY - a[1]; moved += Math.abs(dx) + Math.abs(dy);
  if (fingers.size === 2) { const b = [...fingers].find(([id]) => id !== e.pointerId)[1]; const d0 = Math.hypot(a[0] - b[0], a[1] - b[1]), d1 = Math.hypot(e.clientX - b[0], e.clientY - b[1]); if (d0 > 10) world.zoom(d1 / d0); moved += 20; } 
  world.pan(dx / fingers.size, dy / fingers.size); fingers.set(e.pointerId, [e.clientX, e.clientY]);
});
const up = (e) => {
  const was = fingers.delete(e.pointerId); if (!was || e.type === 'pointercancel' || moved > 10 || fingers.size) return;
  const q = world.hit(e.clientX, e.clientY); if (!q) return; const c = G.income(s) * 0.5; s = { ...s, coins: s.coins + c }; world.tap(q, `+${G.fmt(Math.max(1, c))}`); ping([700 + Math.random() * 200]);
};
cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
cv.addEventListener('wheel', (e) => { e.preventDefault(); world.zoom(Math.exp(-e.deltaY / 500)); }, { passive: false });
$('#menu').onclick = menu;
$('#neu').onclick = () => { const n = G.reroll(s); if (n) { s = n; save(); hud(); } };
const ballon = $('#ballon');
const ballonWeg = () => { ballon.hidden = true; lastBalloon = performance.now(); };
ballon.onclick = () => { const c = G.price(s) * 0.15; s = { ...s, coins: s.coins + c }; ballonWeg(); toast(`Geschenk vom Ballon: +${G.fmt(c)} Münzen`); ping([659, 880, 1175]); hud(); };
ballon.addEventListener('animationend', (e) => { if (e.target === ballon) ballonWeg(); });
addEventListener('resize', () => { shown = ''; hud(); });

// ---------- Ablauf ----------
function save() { store.set(SAVE, JSON.stringify(s)); }
function catchUp(hello) {
  const away = (Date.now() - s.last) / 1000, r = G.tick(s, Date.now(), { speed: away > 30 ? 1 : speed }); s = r.s;
  if (r.built) { world.setTown(s, { built: r.built.lot }); if (away < 30) ping([392, 523]); }
  if (hello && away > 90) {
    const name = r.built && (r.built.card.act === 'fest' ? 'ein Stadtfest' : G.typeName(s.epoch, r.built.card.k, r.built.card.t));
    show(`<h2>Schön, dass du da bist!</h2><p>In ${G.fmtTime(Math.min(away, G.OFFLINE_CAP))} hat <b></b> verdient:</p><p class="zahl">${G.fmt(r.earned)} Münzen</p>${name ? `<p>Deine vorgemerkte Karte ist fertig: ${name}.</p>` : ''}<button class="haupt" data-zu>Weiter geht’s</button>`);
    $('#inhalt b').textContent = s.name;
  }
}
s = G.revive(store.get(SAVE)) ?? fresh();
world.setTown(s); catchUp(true); world.setTown(s); hud();
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); else { catchUp(true); hud(); } });
addEventListener('pagehide', save);
setInterval(() => { if (!document.hidden) { catchUp(false); hud(); if (ballon.hidden && performance.now() - lastBalloon > 75000 && !dlg.open) { ballon.hidden = false; if (reduce) setTimeout(ballonWeg, 26000); } } }, 200);
setInterval(save, 5000);
let prev = 0;
(function loop(ms) { requestAnimationFrame(loop); if (ms - prev < 30 || document.hidden) return; prev = ms; world.frame(ms / 1000); })(0);
