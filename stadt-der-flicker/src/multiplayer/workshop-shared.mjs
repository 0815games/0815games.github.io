// Gemeinsame Werkstatt — kein Live-Koop, sondern ein Aushang.
//
// Was geteilt wird, ist eng umrissen:
//   * fünf Orte, drei Reparaturarten, ein Name (alles aus festen Listen)
//   * Übergaben: „diesen Ort macht jemand anderes weiter" (Instandbesetzung)
//   * eine Zahl: wie viele Menschen gerade in der Stadt sind
//
// Was NICHT geteilt wird: freier Text, Uhrzeiten, Spielstanddetails, E-Mail.
// Das ist keine technische Beschränkung, sondern die Moderation — und es macht
// den Ton stimmig: Aushänge sind knapp, weil es Aushänge sind.
const SPOTS = new Set(['brunnen', 'schule', 'wasserwerk', 'dach', 'tor']);
export const KINDS = Object.freeze(['provisorium', 'instandsetzung', 'instandbesetzung']);

export function noticeFromReceipt(receipt, { name, slot }) {
  if (!receipt || !SPOTS.has(receipt.spotId) || !KINDS.includes(receipt.kind)) return null;
  if (!Number.isInteger(slot) || slot < 1 || slot > 5) return null;
  return { spotId: receipt.spotId, kind: receipt.kind, name: String(name).slice(0, 24), slot };
}

/** Darf ich diesen Ort an jemanden übergeben? Nur, wenn er noch brachliegt. */
export function canHandOver(state, spotId, tenders = []) {
  const spot = state?.city?.spots?.[spotId];
  if (!spot) return { ok: false, error: 'unknown-spot' };
  if (spot.state === 'fertig') return { ok: false, error: 'already-done' };
  if (spot.state !== 'provisorisch' && spot.state !== 'kaputt') return { ok: false, error: 'not-provisional' };
  const tender = tenders.find(t => t.spotId === spotId);
  if (!tender) return { ok: false, error: 'no-tender' };
  if (tender.owner === state.profile.name) return { ok: false, error: 'same-owner' };
  if (state.time < 4) return { ok: false, error: 'no-time' };
  return { ok: true, tender };
}

/**
 * Aushänge zusammenführen — ohne doppelte, ohne eigene, ohne fremde Namen
 * doppelt zu zeigen.
 */
export function mergeNotices(notices = [], { selfName = null } = {}) {
  const seen = new Map();
  for (const notice of notices) {
    if (!notice || !SPOTS.has(notice.spotId) || !KINDS.includes(notice.kind)) continue;
    if (selfName && notice.name === selfName) continue;
    const key = `${notice.spotId}`;
    if (!seen.has(key)) seen.set(key, { ...notice });
  }
  return [...seen.values()];
}

/** Wie viele Menschen sagt der Aushang? Nur grob, absichtlich. */
export function crowdLabel(count) {
  if (!Number.isFinite(count) || count <= 0) return 'Die Stadt schweigt.';
  if (count === 1) return 'Eine Person hat etwas ausgehängt.';
  if (count < 4) return 'Ein paar Leute arbeiten gerade.';
  return 'Die Werkstatt ist voll.';
}
