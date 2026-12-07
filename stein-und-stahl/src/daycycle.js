// Stein & Stahl — Tageszeit.
// Ein Spieltag dauert acht Minuten. Verlauf für Licht und Anzeige kommen aus
// derselben Rechnung, damit Kopfzeile und Karte nie auseinanderlaufen.

export const DAY_SECONDS = 480;
export const START_OFFSET = 0.24; // eine Partie beginnt am Morgen

/** 0 = Mitternacht, 0.5 = Mittag. */
export function dayTime(gameTime) {
  const t = (Number(gameTime) || 0) / DAY_SECONDS + START_OFFSET;
  return t - Math.floor(t);
}

/** Tageszeit aus dem Verlauf ableiten. */
export function phaseOf(t) {
  if (t < 0.12 || t >= 0.9) return 'Nacht';
  if (t < 0.3) return 'Morgen';
  if (t < 0.62) return 'Mittag';
  return 'Abend';
}

export function dayPhaseLabel(gameTime) {
  return phaseOf(dayTime(gameTime));
}
