// Spielzustand: eine Quelle, klare Übergänge, versioniertes Speicherformat.
//
// Dieses Modul kennt weder DOM noch Firestone. Es hält nur den Zustand und
// gibt bei jeder Änderung ein Rezept zurück, das geloggt werden KANN.
import { createCity, pickForSave, isValidSave, migrate, clone, SAVE_VERSION } from './city.mjs';
import { applyRepair, tickDay, summarize, validateRepair } from './workshop.mjs';

const STORAGE_KEY = 'flicker-save-v1';
const SLOT_KEY = 'flicker-slot-v1';

export class GameState {
  constructor({ storage = safeStorage(), onChange = () => {} } = {}) {
    this.storage = storage;
    this.onChange = onChange;
    this.state = null;
    this.slot = Number(storage.getItem(SLOT_KEY) ?? 0) || null;
    this.rules = [];
  }

  /** Tageslimit, damit niemand ohne Erklärung im Nichts arbeitet. */
  setRules(rules) {
    this.rules = Array.isArray(rules) ? rules : [];
  }

  start(profileName = 'Flicker', seed = 1) {
    this.state = createCity(profileName, seed);
    return this.persist();
  }

  get ready() {
    return this.state !== null;
  }

  snapshot() {
    return this.state ? pickForSave(this.state) : null;
  }

  /** Jede Änderung geht durch diese eine Tür. */
  commit(nextState, { events = [], receipt = null } = {}) {
    if (!nextState) return false;
    this.state = nextState;
    this.persist();
    this.onChange({ state: this.state, events, receipt, summary: summarize(this.state) });
    return true;
  }

  persist() {
    if (!this.state || !this.storage) return false;
    try {
      this.storage.setItem(STORAGE_KEY, JSON.stringify(pickForSave(this.state)));
      if (this.slot) this.storage.setItem(SLOT_KEY, String(this.slot));
      return true;
    } catch {
      // Voller Speicher darf das Spiel nicht anhalten. Es läuft dann eben nur
      // bis zum Neuladen — und das wird in der UI gesagt, nicht verschwiegen.
      return false;
    }
  }

  load(slot = this.slot) {
    const raw = this.read();
    if (!raw) return { ok: false, reason: 'leer' };
    const result = migrate(raw);
    if (!result.ok) return result;
    this.state = result.state;
    this.slot = slot || null;
    return { ok: true, state: this.state };
  }

  read() {
    try {
      const text = this.storage.getItem(STORAGE_KEY);
      return text ? JSON.parse(text) : null;
    } catch {
      return null;
    }
  }

  readSlot(slot) {
    try {
      const text = this.storage.getItem(`${STORAGE_KEY}-slot-${slot}`);
      if (!text) return null;
      const parsed = JSON.parse(text);
      return isValidSave(parsed) ? parsed : null;
    } catch {
      return null;
    }
  }

  saveToSlot(slot) {
    if (!this.state) return false;
    try {
      this.storage.setItem(`${STORAGE_KEY}-slot-${slot}`, JSON.stringify(pickForSave(this.state)));
      this.slot = slot;
      this.storage.setItem(SLOT_KEY, String(slot));
      return true;
    } catch {
      return false;
    }
  }

  clear() {
    this.state = null;
    try {
      this.storage.removeItem(STORAGE_KEY);
      this.storage.removeItem(SLOT_KEY);
    } catch {}
  }

  /** Reparatur mit allen Prüfungen; gibt immer ein Ergebnis zurück. */
  repair(spotId, kind, { tenders = [] } = {}) {
    if (!this.state) return { ok: false, error: 'kein-spiel' };
    const options = { tools: this.state.tools, stock: this.state.stock, tenders, day: this.state.day };
    const check = validateRepair(this.state, spotId, kind, options);
    if (!check.ok) return { ok: false, ...check };
    const { state, receipt } = applyRepair(this.state, spotId, kind, options);
    this.commit(state, { receipt, events: [{ type: 'repair', receipt }] });
    return { ok: true, receipt, summary: summarize(state) };
  }

  endDay() {
    if (!this.state) return { ok: false, error: 'kein-spiel' };
    const { state, events } = tickDay(this.state);
    state.city.days.push({ day: this.state.day, people: this.state.city.people, warmth: this.state.city.warmth });
    this.commit(state, { events });
    return { ok: true, events, summary: summarize(state) };
  }

  rename(name) {
    if (!this.state) return false;
    const clean = String(name ?? '').trim().slice(0, 24);
    if (!clean) return false;
    const next = clone(this.state);
    next.profile.name = clean;
    return this.commit(next);
  }

  setting(key, value) {
    if (!this.state || !(key in this.state.profile)) return false;
    const next = clone(this.state);
    next.profile[key] = value;
    return this.commit(next);
  }

  summary() {
    return this.state ? summarize(this.state) : null;
  }
}

function safeStorage() {
  try {
    const probe = '__flicker_probe__';
    window.localStorage.setItem(probe, '1');
    window.localStorage.removeItem(probe);
    return window.localStorage;
  } catch {
    // Privater Modus / blockierte Cookies: In-Memory-Fallback, damit das Spiel
    // nicht mit einer Ausnahme startet.
    const map = new Map();
    return {
      getItem: key => (map.has(key) ? map.get(key) : null),
      setItem: (key, value) => map.set(key, String(value)),
      removeItem: key => map.delete(key),
    };
  }
}

export { SAVE_VERSION };
