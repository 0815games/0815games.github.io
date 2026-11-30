// Kurze Töne ohne Audiodateien (Web Audio). Lautstärke kommt aus den Einstellungen.
// Der Ton startet erst nach einer Berührung oder einem Klick, wie es der Browser verlangt.

let ctx = null;
let master = null;
let lastCoin = 0;

/** Lautstärke 0 bis 100 in einen Verstärkungsfaktor (0 bis 0,25). Ungültiges wird auf 0 gesetzt. */
export function volumeGain(volume) {
  const v = Number.isFinite(volume) ? Math.min(100, Math.max(0, volume)) : 0;
  return (v / 100) * 0.25;
}

function audio(volume) {
  if (!ctx) {
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume?.();
  master.gain.value = volumeGain(volume);
  return ctx;
}

function tone(c, { freq, slideTo = null, dur, type = 'sine', vol = 1, when = 0 }) {
  const t0 = c.currentTime + when;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(master);
  o.start(t0);
  o.stop(t0 + dur + 0.02);
}

/** Münze: zwei helle Töne. Höchstens alle 400 ms, damit Gutschriften nicht schrillen. */
export function playCoin(volume) {
  const now = performance.now();
  if (now - lastCoin < 400 || volume <= 0) return;
  lastCoin = now;
  const c = audio(volume);
  if (!c) return;
  tone(c, { freq: 880, dur: 0.09, type: 'triangle', vol: 0.8 });
  tone(c, { freq: 1320, dur: 0.14, type: 'triangle', vol: 0.8, when: 0.07 });
}

/** Bauen: dumpfer Schlag mit kurzem Ton darüber. */
export function playBuild(volume) {
  if (volume <= 0) return;
  const c = audio(volume);
  if (!c) return;
  tone(c, { freq: 180, slideTo: 90, dur: 0.18, type: 'sine', vol: 1 });
  tone(c, { freq: 660, dur: 0.12, type: 'triangle', vol: 0.5, when: 0.06 });
}
