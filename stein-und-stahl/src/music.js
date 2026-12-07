// Stein & Stahl — Musik.
// Kein Musikstück als Datei, sondern ein ruhiger Klangteppich: zwei weiche
// Dreiecksflächen, eine tiefe Grundstimme und gelegentliche Glockentöne aus
// einer pentatonischen Tonleiter. Alles über WebAudio erzeugt.
//
// Die Tonfolge folgt der Tageszeit: morgens hell, mittags weit, abends warm,
// nachts tief.

let ctx = null;
let master = null;
let padGain = null;
let bellGain = null;
let timer = null;
let step = 0;
let playing = false;
let volume = 0.4;
let phase = 'Mittag';

// Frequenzen in Hertz; kleine Terz und Quinte geben den dorflich-ruhigen Klang.
const SCALES = {
  Morgen: [392.0, 440.0, 523.25, 587.33, 659.25],
  Mittag: [349.23, 392.0, 466.16, 523.25, 587.33],
  Abend: [293.66, 349.23, 392.0, 440.0, 523.25],
  Nacht: [220.0, 261.63, 293.66, 349.23, 392.0],
};

function ensure() {
  if (ctx) return ctx;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;
  ctx = new Ctor();
  master = ctx.createGain();
  master.gain.value = 0;
  // Weichzeichner: ein Tiefpass nimmt der Musik die Schärfe.
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 1800;
  filter.Q.value = 0.4;
  master.connect(filter).connect(ctx.destination);
  padGain = ctx.createGain();
  padGain.gain.value = 0.5;
  padGain.connect(master);
  bellGain = ctx.createGain();
  bellGain.gain.value = 0.4;
  bellGain.connect(master);
  return ctx;
}

function pad(freq, duration, level = 0.05) {
  if (!ctx) return;
  const t0 = ctx.currentTime;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = 'triangle';
  osc.frequency.value = freq;
  // Ein zweiter, leicht verstimmter Ton macht den Klang breiter.
  const osc2 = ctx.createOscillator();
  osc2.type = 'sine';
  osc2.frequency.value = freq * 1.005;
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.linearRampToValueAtTime(level, t0 + duration * 0.4);
  amp.gain.linearRampToValueAtTime(0.0001, t0 + duration);
  osc.connect(amp);
  osc2.connect(amp);
  amp.connect(padGain);
  osc.start(t0);
  osc2.start(t0);
  osc.stop(t0 + duration + 0.05);
  osc2.stop(t0 + duration + 0.05);
}

function bell(freq, delay = 0) {
  if (!ctx) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq * 2;
  amp.gain.setValueAtTime(0.0001, t0);
  amp.gain.exponentialRampToValueAtTime(0.05, t0 + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.9);
  osc.connect(amp).connect(bellGain);
  osc.start(t0);
  osc.stop(t0 + 1);
}

// Eine Phrase: Grundakkord plus zwei Töne darüber.
function phrase() {
  const scale = SCALES[phase] || SCALES.Mittag;
  const root = scale[step % scale.length];
  pad(root / 2, 5.5, 0.045);                      // Bass
  pad(root, 5.2, 0.038);                          // Grundton
  pad(scale[(step + 2) % scale.length], 4.6, 0.03); // Quinte
  if (step % 2 === 0) bell(scale[(step + 3) % scale.length], 1.4);
  if (step % 4 === 1) bell(scale[(step + 1) % scale.length], 2.9);
  if (step % 3 === 0) pad(scale[(step + 4) % scale.length], 3.2, 0.02);
  step++;
}

export const music = {
  get playing() { return playing; },
  /** Musik starten; ohne Nutzergeste bleibt der Browser still, dann passiert nichts. */
  start() {
    if (playing) return;
    if (!ensure()) return;
    playing = true;
    ctx.resume?.();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(volume, ctx.currentTime + 2.5);
    phrase();
    if (timer) clearInterval(timer);
    timer = setInterval(() => { if (playing) phrase(); }, 5200);
  },
  stop(fade = 1.6) {
    if (!playing || !ctx) return;
    playing = false;
    if (timer) { clearInterval(timer); timer = null; }
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(0, ctx.currentTime + fade);
  },
  setVolume(value) {
    const n = Number(value);
    volume = Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : 0.4;
    if (ctx && playing) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.4);
    }
  },
  get volume() { return volume; },
  /** Die Tonlage wandert mit der Tageszeit. */
  setPhase(next) {
    if (next === phase) return;
    phase = next;
  },
  /** Kurzer Trommelwirbel vor dem Losspielen. */
  flourish() {
    if (!ensure()) return;
    ctx.resume?.();
    [0, 0.12, 0.24, 0.36].forEach((d, i) => bell(392 * (1 + i * 0.12), d));
    pad(196, 2.2, 0.05);
  },
};
