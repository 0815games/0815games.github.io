// Drei Dinge, die „Stil" im Spiel tatsächlich bedeuten:
//   1. Bewegung einstellen (System, voll, ruhig) — ohne Information zu verlieren
//   2. Klang, prozedural erzeugt, damit keine Audiodatei geladen werden muss
//   3. AFK: pausieren, wenn niemand da ist — nicht heimlich weiterspielen
//
// Alles hier ist optional. Fehlt WebAudio oder der Tab, läuft das Spiel weiter.

const MOTION_KEY = 'flicker-motion';

export class Motion {
  constructor(storage = globalThis.localStorage) {
    this.storage = storage;
    this.choice = 'auto';
  }

  init() {
    let saved = null;
    try { saved = this.storage?.getItem(MOTION_KEY); } catch {}
    this.apply(saved ?? 'auto');
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', () => {
      if (this.choice === 'auto') this.apply('auto');
    });
    return this;
  }

  apply(choice) {
    this.choice = ['auto', 'full', 'reduced'].includes(choice) ? choice : 'auto';
    const reduced = this.choice === 'reduced' ||
      (this.choice === 'auto' && matchMedia('(prefers-reduced-motion: reduce)').matches);
    document.documentElement.dataset.motion = reduced ? 'reduced' : 'full';
    try { this.storage?.setItem(MOTION_KEY, this.choice); } catch {}
    return reduced;
  }

  get reduced() {
    return document.documentElement.dataset.motion === 'reduced';
  }

  duration(ms) {
    return this.reduced ? Math.min(ms, 80) : ms;
  }
}

/**
 * Werkstattklänge ohne Dateien.
 * Hammer = dumpfer Schlag, Schnur = kurzes Reiben, Leim = langer weicher Ton,
 * Papier = Rauschen. Kurz, leise, abschaltbar.
 */
export class Sound {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
    if (!this.enabled) this.suspend();
  }

  /** Erst nach einer echten Nutzeraktion starten (Autoplay-Regel). */
  ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AudioCtx = globalThis.AudioContext ?? globalThis.webkitAudioContext;
      if (!AudioCtx) return null;
      try { this.ctx = new AudioCtx(); } catch { return null; }
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  suspend() {
    if (this.ctx?.state === 'running') this.ctx.suspend().catch(() => {});
  }

  tone({ freq = 180, dur = 0.12, type = 'sine', gain = 0.05, sweep = null } = {}) {
    const ctx = this.ensure();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    if (sweep) osc.frequency.exponentialRampToValueAtTime(Math.max(40, sweep), ctx.currentTime + dur);
    amp.gain.setValueAtTime(0, ctx.currentTime);
    amp.gain.linearRampToValueAtTime(gain, ctx.currentTime + 0.012);
    amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur + 0.02);
  }

  /** Ein Geräusch pro Werkzeug — die Rückmeldung ist hörbar, nicht nur sichtbar. */
  tool(tool) {
    const voice = {
      hammer: { freq: 120, dur: 0.1, type: 'square', gain: 0.045, sweep: 60 },
      schnur: { freq: 420, dur: 0.16, type: 'triangle', gain: 0.03, sweep: 240 },
      leim: { freq: 190, dur: 0.34, type: 'sine', gain: 0.035, sweep: 150 },
      zange: { freq: 260, dur: 0.09, type: 'sawtooth', gain: 0.025, sweep: 200 },
      hand: { freq: 210, dur: 0.07, type: 'sine', gain: 0.03 },
    }[tool] ?? { freq: 200, dur: 0.08 };
    this.tone(voice);
  }

  page() {
    this.tone({ freq: 320, dur: 0.05, type: 'triangle', gain: 0.018, sweep: 280 });
  }

  collapse() {
    this.tone({ freq: 90, dur: 0.4, type: 'sawtooth', gain: 0.04, sweep: 45 });
  }

  season() {
    this.tone({ freq: 240, dur: 0.5, type: 'sine', gain: 0.03, sweep: 320 });
  }
}

/**
 * AFK: nach 5 Minuten ohne Eingabe wird pausiert — der Tag läuft NICHT weiter.
 * Das ist eine Zusage: Zeit im Spiel gewinnt man nicht durch Weggehen.
 */
export class Afk {
  constructor({ minutes = 5, onChange = () => {} } = {}) {
    this.ms = minutes * 60_000;
    this.onChange = onChange;
    this.active = false;
    this.enabled = true;
    this.timer = null;
    this.bound = () => this.touch();
  }

  start(target = document) {
    this.target = target;
    for (const type of ['pointerdown', 'keydown', 'touchstart', 'wheel']) {
      target.addEventListener(type, this.bound, { passive: true });
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.set(true, 'versteckt');
      else this.touch();
    });
    this.touch();
    return this;
  }

  stop(target = this.target ?? document) {
    for (const type of ['pointerdown', 'keydown', 'touchstart', 'wheel']) {
      target.removeEventListener(type, this.bound);
    }
    clearTimeout(this.timer);
  }

  setEnabled(value) {
    this.enabled = Boolean(value);
    if (!this.enabled) this.set(false, 'aus');
    else this.touch();
  }

  touch() {
    if (!this.enabled) return;
    if (this.active) this.set(false, 'zurück');
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.set(true, 'inaktiv'), this.ms);
  }

  set(active, reason) {
    if (this.active === active) return;
    this.active = active;
    this.onChange(active, reason);
  }
}
