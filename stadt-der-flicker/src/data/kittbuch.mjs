// Kittbuch-Texte als Modul — damit die Reihenfolge in entries.mjs stimmt und
// die Texte nicht zweimal gepflegt werden (JSON bleibt die Quelle).
import raw from './kittbuch.json' with { type: 'json' };

export const KITTBUCH_LINES = raw;

/** Eine Zeile je Jahreszeit, ohne dass die UI die Struktur kennen muss. */
export function bootLinesFor(season = 'herbst') {
  return raw.seasons?.[season]?.bootLines ?? raw.seasons.herbst.bootLines;
}
