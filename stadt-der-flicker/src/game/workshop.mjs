// Werkstatt-Logik — reine Funktionen, kein DOM, kein Netz.
//
// Jede Reparatur ist ein Zustandsübergang: Zustand vorher -> Zustand nachher,
// nachvollziehbar, rückbaubar, prüfbar. Genau deshalb ist dieses Spiel ohne
// Kampf numerisch testbar.

import { clone } from './city.mjs';

export const REPAIR_KINDS = Object.freeze(['provisorium', 'instandsetzung', 'instandbesetzung']);

export const WORKSHOP_ERRORS = Object.freeze({
  UNKNOWN_SPOT: 'unknown-spot',
  UNKNOWN_KIND: 'unknown-kind',
  ALREADY_DONE: 'already-done',
  ALREADY_BROKEN: 'already-broken',
  NO_TOOL: 'no-tool',
  MISSING_MATERIALS: 'missing-materials',
  NO_TIME: 'no-time',
  NO_TENDER: 'no-tender',
  SAME_OWNER: 'same-owner',
  NOT_PROVISIONAL: 'not-provisional',
});

const has = (bag, key) => Object.prototype.hasOwnProperty.call(bag, key);

/** Was fehlt für diese Reparatur? Reine Auskunft, ändert nichts. */
export function missingMaterials(spot, stock) {
  if (!spot || !Array.isArray(spot.needs)) return [];
  return spot.needs.filter(id => !stock || (stock[id] ?? 0) <= 0);
}

export function canAfford(spot, stock) {
  return missingMaterials(spot, stock).length === 0;
}

/** Zeit ist die einzige harte Grenze. Darf nie negativ werden. */
export function hasTime(state, cost) {
  return Number.isFinite(state?.time) && state.time >= cost && cost > 0;
}

/**
 * Reparatur prüfen. Gibt {ok, error} zurück — nie eine Ausnahme, damit die UI
 * jeden Fall erklären kann, statt einen Absturz zu erzeugen.
 */
export function validateRepair(state, spotId, kind, { tools = [], stock = {}, tenders = [] } = {}) {
  if (!has(state?.city?.spots ?? {}, spotId)) return { ok: false, error: WORKSHOP_ERRORS.UNKNOWN_SPOT };
  if (!REPAIR_KINDS.includes(kind)) return { ok: false, error: WORKSHOP_ERRORS.UNKNOWN_KIND };

  const spot = state.city.spots[spotId];
  if (spot.state === 'fertig') return { ok: false, error: WORKSHOP_ERRORS.ALREADY_DONE };
  // Ein Provisorium ist nicht fertig, aber es steht. Erneut flicken wäre
  // Materialverschwendung ohne Zustandsänderung — also abweisen, nicht erlauben.
  if (spot.state === 'provisorisch') return { ok: false, error: WORKSHOP_ERRORS.ALREADY_DONE };
  if (spot.state === 'verfallen') return { ok: false, error: WORKSHOP_ERRORS.ALREADY_BROKEN };

  const tool = kind === 'provisorium' ? 'schnur' : kind === 'instandsetzung' ? 'hammer' : 'leim';
  if (!tools.includes(tool)) return { ok: false, error: WORKSHOP_ERRORS.NO_TOOL };

  const missing = missingMaterials(spot, stock);
  if (missing.length > 0) return { ok: false, error: WORKSHOP_ERRORS.MISSING_MATERIALS, missing };

  const cost = state.city.costs?.[kind] ?? 0;
  if (!hasTime(state, cost)) return { ok: false, error: WORKSHOP_ERRORS.NO_TIME, cost };

  // Instandbesetzung ist eine Übergabe, kein Werkzeuggriff: sie braucht jemanden,
  // der den Ort später übernimmt (geteilte Werkstatt).
  if (kind === 'instandbesetzung') {
    const tender = tenders.find(t => t.spotId === spotId);
    if (!tender) return { ok: false, error: WORKSHOP_ERRORS.NO_TENDER };
    if (tender.owner === state.profile.name) return { ok: false, error: WORKSHOP_ERRORS.SAME_OWNER };
  }

  return { ok: true, cost, tool };
}

/**
 * Reparatur anwenden — mutiert eine Kopie, nicht das Original.
 * Rückgabe: {state, receipt}. Das Rezept ist die Grundlage fürs Kittbuch.
 */
export function applyRepair(state, spotId, kind, { tools = [], stock = {}, tenders = [], day = 1 } = {}) {
  const check = validateRepair(state, spotId, kind, { tools, stock, tenders });
  if (!check.ok) return { state, receipt: null, error: check.error };

  const next = clone(state);
  const spot = next.city.spots[spotId];
  const spotDef = { ...spot };
  const previous = spot.state;

  // Material verbrauchen, aber nur bis null — nie ins Minus.
  for (const id of spot.needs) {
    next.stock[id] = Math.max(0, (next.stock[id] ?? 0) - 1);
  }
  next.time = Math.max(0, next.time - check.cost);

  spot.state = kind === 'instandbesetzung' ? 'fertig' : 'provisorisch';
  spot.fixKind = kind;
  spot.fixDay = day;
  spot.tool = check.tool;
  spot.wear = kind === 'provisorium' ? 1 : kind === 'instandsetzung' ? 2 : 9;
  spot.hand = next.profile.name;

  // Menschen kehren zurück — aber ein Provisorium hält sie nur kurz.
  if (kind === 'provisorium') {
    next.city.people += Math.max(1, Math.floor(spotDef.people / 2));
    next.warmth += Math.max(0, Math.floor(spotDef.warmth / 2));
  } else if (kind === 'instandsetzung') {
    next.city.people += spotDef.people;
    next.warmth += spotDef.warmth;
  } else {
    next.city.people += spotDef.people + 1;
    next.warmth += spotDef.warmth + 1;
    next.city.tenders.push({ spotId, owner: next.profile.name, day });
    // Ein übergebenes Haus ist dauerhaft bewohnt und zählt nicht als dein Verdienst.
    next.city.legacy = (next.city.legacy ?? 0) + 1;
  }

  const receipt = {
    id: `${spotId}-${day}-${kind}`,
    spotId,
    spotLabel: spotDef.label,
    kind,
    previous,
    next: spot.state,
    tool: check.tool,
    consumed: [...spotDef.needs],
    time: check.cost,
    day,
    owner: next.profile.name,
  };
  next.city.receipts.push(receipt);
  return { state: next, receipt, error: null };
}

/**
 * Ein Tag vergeht. Provisorien verschleißen, Verfallene brechen Menschen weg.
 * Schlechtes Provisorium ist nicht „falsch" — es ist nur nicht für immer.
 */
export function tickDay(state) {
  const next = clone(state);
  const events = [];

  for (const [id, spot] of Object.entries(next.city.spots)) {
    if (spot.state !== 'provisorisch') continue;
    spot.wear = Math.max(0, (spot.wear ?? 1) - 1);
    if (spot.wear === 0) {
      spot.state = 'verfallen';
      next.city.people = Math.max(0, next.city.people - Math.max(1, Math.floor((next.city.spots[id].people ?? 2) / 2)));
      events.push({ type: 'collapsed', spotId: id, day: next.day });
    }
  }

  next.day += 1;
  if (next.day > next.seasonLength) {
    next.day = 1;
    next.seasonIndex = (next.seasonIndex + 1) % 4;
    next.season = ['frühling', 'sommer', 'herbst', 'winter'][next.seasonIndex];
    events.push({ type: 'season', season: next.season });
  }
  return { state: next, events };
}

/** Das Kittbuch: was bleibt, wenn du gehst. */
export function summarize(state) {
  const completed = Object.values(state.city.spots).filter(s => s.state === 'fertig' || s.state === 'provisorisch').length;
  const handed = state.city.legacy ?? 0;
  return {
    completed,
    handed,
    people: state.city.people,
    warmth: state.city.warmth,
    provisional: Object.values(state.city.spots).filter(s => s.state === 'provisorisch').length,
    collapsed: state.city.receipts.filter(r => r.kind === 'provisorium').length,
  };
}
