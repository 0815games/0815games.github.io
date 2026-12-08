// Sehr kleine Soundkulisse mit WebAudio: Klicks, Baufertig, Angriffswarnung.
// Es werden keine Dateien geladen; alle Töne werden erzeugt.

let ctx = null;
let enabled = false;
let sfxVolume = 0.7;

function ensure() {
  if (!enabled) return null;
  if (!ctx) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, duration, type = 'sine', gain = 0.04, slideTo = null, delay = 0) {
  const audio = ensure();
  if (!audio) return;
  gain *= sfxVolume;
  const start = audio.currentTime + delay;
  const osc = audio.createOscillator();
  const amp = audio.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
  amp.gain.setValueAtTime(0.0001, start);
  amp.gain.exponentialRampToValueAtTime(gain, start + duration * 0.15);
  amp.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  osc.connect(amp).connect(audio.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

function noise(duration, gain = 0.03, lowpass = 0) {
  const audio = ensure();
  if (!audio) return;
  gain *= sfxVolume;
  const buffer = audio.createBuffer(1, Math.ceil(audio.sampleRate * duration), audio.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = audio.createBufferSource();
  const amp = audio.createGain();
  amp.gain.value = gain;
  src.buffer = buffer;
  if (lowpass) {
    const filter = audio.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = lowpass;
    src.connect(filter).connect(amp).connect(audio.destination);
  } else {
    src.connect(amp).connect(audio.destination);
  }
  src.start();
}

export const sfx = {
  setEnabled(value) {
    enabled = !!value;
    if (enabled) ensure();
  },
  setVolume(value) {
    const n = Number(value);
    sfxVolume = Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : 0.7;
  },
  get volume() { return sfxVolume; },
  /** Kurzer Ton, wenn eine neue Partie beginnt. */
  begin() {
    tone(262, 0.24, 'triangle', 0.05);
    tone(392, 0.3, 'triangle', 0.04, null, 0.12);
    tone(523, 0.4, 'sine', 0.045, null, 0.24);
  },
  get enabled() { return enabled; },
  click() { tone(520, 0.06, 'triangle', 0.03); },
  select() { tone(660, 0.05, 'triangle', 0.025); },
  build() { tone(392, 0.12, 'triangle', 0.035); tone(523, 0.16, 'triangle', 0.03, null, 0.08); },
  complete() { tone(523, 0.12, 'sine', 0.04); tone(784, 0.18, 'sine', 0.035, null, 0.1); },
  age() { [392, 494, 587, 784].forEach((f, i) => tone(f, 0.22, 'sine', 0.04, null, i * 0.09)); },
  attack() { tone(180, 0.35, 'sawtooth', 0.045, 120); noise(0.25, 0.02); },
  error() { tone(220, 0.12, 'square', 0.025, 165); },
  /** Hammerschlag auf dem Amboss: kurzer Knall, tiefer Körper, langer Nachhall. */
  anvil() {
    noise(0.14, 0.05, 5200);
    tone(96, 0.30, 'sine', 0.055, 62);
    tone(1488, 1.5, 'sine', 0.020, 1460);
    tone(2230, 1.1, 'sine', 0.012, 2190);
    tone(3310, 0.7, 'sine', 0.007);
  },
  /** Weiches Papierrascheln beim Blättern im Vorspann. */
  page() { noise(0.22, 0.012, 1400); },
  victory() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.35, 'triangle', 0.05, null, i * 0.14)); },
  defeat() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.4, 'sine', 0.05, null, i * 0.16)); },
};
