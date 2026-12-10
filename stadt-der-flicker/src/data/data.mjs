// Alle Daten an einer Stelle für die UI. Die JSON-Dateien bleiben die Quelle
// (sie werden zur Laufzeit importiert, nicht abgeschrieben).
import core from './data_core.json' with { type: 'json' };
import materials from './materials.json' with { type: 'json' };
import city from './city.json' with { type: 'json' };
import kit from './kittbuch.json' with { type: 'json' };

export const CORE = core;
export const MATERIALS = materials.materials;
export const TOOLS = materials.tools;
export const REPAIR_KINDS = materials.repairKinds;
export const CITY = city;
export const KITTBUCH = kit;

export const SEASONS = ['frühling', 'sommer', 'herbst', 'winter'];

/** Wie der Spielstand den Ort beschreibt — eine Stelle, nicht drei. */
export function spotTone(spot) {
  if (spot.state === 'fertig') return 'fertig';
  if (spot.state === 'provisorisch') return 'provisorisch';
  if (spot.state === 'verfallen') return 'verfallen';
  return 'kaputt';
}

export function spotLabel(spot) {
  return {
    fertig: 'hergerichtet',
    provisorisch: 'geflickt',
    verfallen: 'verfallen',
    kaputt: 'beschädigt',
  }[spotTone(spot)];
}

/** Fehlt etwas fürs Material? Gibt die deutsche Erklärung, nicht einen Code. */
export function missingText(ids) {
  return ids.map(id => MATERIALS[id]?.label ?? id).join(', ');
}
