// Stadt-Zustand — Erzeugung, Speicherformat, Migration.
// Reine Daten, kein DOM. Alles, was gespeichert wird, hat hier eine Form.
import cityData from '../data/city.json' with { type: 'json' };

export const SAVE_VERSION = 1;
export const SLOT_IDS = [1, 2, 3, 4, 5];

export const MATERIAL_IDS = ['holz', 'eisen', 'stoff', 'kitt', 'scherbe'];

/**
 * Tiefe Kopie ohne Annahme über die Umgebung. `structuredClone` gibt es in
 * allen modernen Browsern, aber nicht in jeder Test-/Fremdumgebung — und ein
 * Spielstand, der sich nicht kopieren lässt, ist ein Spiel, das nicht speichert.
 */
export function clone(value) {
  if (typeof structuredClone === 'function') {
    try { return structuredClone(value); } catch { /* fällt unten durch */ }
  }
  return JSON.parse(JSON.stringify(value));
}

/** Ein neuer Spielstand. Deterministisch, damit Tests nicht raten müssen. */
export function createCity(profileName = 'Flicker', seed = 1) {
  const spots = {};
  for (const [id, def] of Object.entries(cityData.spots)) {
    spots[id] = {
      id,
      label: def.label,
      area: def.area,
      needs: [...def.needs],
      damage: def.damage,
      who: def.who,
      line: def.line,
      winterLine: def.winterLine,
      warmth: def.warmth,
      people: def.people,
      state: 'kaputt',
      fixKind: null,
      fixDay: 0,
      tool: null,
      wear: 0,
      hand: null,
    };
  }

  return {
    version: SAVE_VERSION,
    seed,
    profile: { name: profileName, created: Date.now(), help: true, reducedMotion: 'auto', sound: true, theme: 'werkstatt' },
    day: 1,
    seasonLength: cityData.seasonStart.herbst.days + 1,
    seasonIndex: 2,
    season: 'herbst',
    time: cityData.seasonStart.herbst.days,
    stock: { holz: 4, eisen: 2, stoff: 3, kitt: 3, scherbe: 1 },
    tools: ['hand', 'hammer', 'schnur'],
    city: {
      spots,
      costs: { ...cityData.timeCost },
      people: 6,
      warmth: 0,
      legacy: 0,
      receipts: [],
      tenders: [],
      days: [],
    },
  };
}

/** Pflichtfelder, ohne die ein Stand nicht ladbar ist. */
const REQUIRED = ['version', 'profile', 'day', 'season', 'stock', 'tools', 'city'];

export function isValidSave(value) {
  if (!value || typeof value !== 'object') return false;
  if (REQUIRED.some(key => !(key in value))) return false;
  if (!value.profile || typeof value.profile.name !== 'string' || !value.profile.name.trim()) return false;
  if (!Number.isFinite(value.day) || value.day < 1) return false;
  if (!value.city || typeof value.city !== 'object') return false;
  if (!value.city.spots || typeof value.city.spots !== 'object') return false;
  if (!Array.isArray(value.city.receipts)) return false;
  if (!MATERIAL_IDS.every(id => Number.isFinite(value.stock?.[id]))) return false;
  return true;
}

/**
 * Laden mit Migration. Unbekannte, neuere Versionen werden NICHT angefasst —
 * ein alter Client darf keinen neuen Stand zerstören.
 */
export function migrate(raw) {
  if (!isValidSave(raw)) return { ok: false, reason: 'ungültig' };
  if (raw.version > SAVE_VERSION) return { ok: false, reason: 'neuere-version', version: raw.version };
  const next = clone(raw);
  if (next.version < 1) next.version = 1;
  return { ok: true, state: next };
}

/** Nur die Felder ablegen, die das Spiel braucht — kein UI-Kram, keine Fremddaten. */
export function pickForSave(state) {
  return {
    version: SAVE_VERSION,
    seed: state.seed,
    profile: {
      name: state.profile.name,
      created: state.profile.created,
      help: state.profile.help,
      reducedMotion: state.profile.reducedMotion,
      sound: state.profile.sound,
      theme: state.profile.theme,
    },
    day: state.day,
    seasonLength: state.seasonLength,
    seasonIndex: state.seasonIndex,
    season: state.season,
    time: state.time,
    stock: { ...state.stock },
    tools: [...state.tools],
    city: {
      spots: state.city.spots,
      costs: state.city.costs,
      people: state.city.people,
      warmth: state.city.warmth,
      legacy: state.city.legacy,
      receipts: state.city.receipts,
      tenders: state.city.tenders,
      days: state.city.days,
    },
  };
}

/** Zeile für die Slot-Auswahl. */
export function slotSummary(state) {
  if (!state) return { empty: true, title: 'Leerer Platz', meta: 'Neue Stadt beginnen' };
  const done = Object.values(state.city.spots).filter(s => s.state === 'fertig').length;
  const prov = Object.values(state.city.spots).filter(s => s.state === 'provisorisch').length;
  return {
    empty: false,
    title: state.profile.name,
    meta: `${capitalize(state.season)} · Tag ${state.day} · ${done} hergerichtet, ${prov} geflickt · ${state.city.people} Menschen`,
  };
}

const capitalize = value => (value ? value[0].toUpperCase() + value.slice(1) : '');
