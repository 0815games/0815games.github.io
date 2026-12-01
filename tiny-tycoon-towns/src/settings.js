// Spieleinstellungen: bestimmen Bildrate und Grafik-Effekte. Gespeichert im Browser (localStorage).
// Reine Logik ohne DOM, damit sie testbar bleibt.

export const SETTINGS_KEY = 'ttt-settings';

export const DEFAULT_SETTINGS = Object.freeze({
  fps: 30,        // 30 oder 60. 60 braucht mehr Akku.
  water: true,    // zweite Wellenlinie auf dem Wasser
  trees: true,    // stärker wehende Bäume
  shadows: true,  // weiche Gebäudeschatten
  dust: true,     // Staubwolke beim Bauen
  volume: 60,     // Lautstärke der Töne, 0 bis 100 (0 = stumm)
  walkers: true,  // laufende Arbeiter zwischen Häusern und Betrieben
  reduceMotion: false, // weniger Bewegung: keine Arbeiter, keine Wellen, keine Animation der Stadt
});

/** Bringt beliebige gespeicherte Werte in gültige Form. Unbekanntes fällt auf den Standard zurück. */
export function normalizeSettings(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  return {
    fps: r.fps === 60 ? 60 : 30,
    water: typeof r.water === 'boolean' ? r.water : DEFAULT_SETTINGS.water,
    trees: typeof r.trees === 'boolean' ? r.trees : DEFAULT_SETTINGS.trees,
    shadows: typeof r.shadows === 'boolean' ? r.shadows : DEFAULT_SETTINGS.shadows,
    dust: typeof r.dust === 'boolean' ? r.dust : DEFAULT_SETTINGS.dust,
    walkers: typeof r.walkers === 'boolean' ? r.walkers : DEFAULT_SETTINGS.walkers,
    reduceMotion: typeof r.reduceMotion === 'boolean' ? r.reduceMotion : DEFAULT_SETTINGS.reduceMotion,
    volume: Number.isFinite(r.volume) ? Math.min(100, Math.max(0, Math.round(r.volume))) : DEFAULT_SETTINGS.volume,
  };
}

/** Liest die Einstellungen aus einem Speicher (localStorage-ähnlich). Fehler ergeben den Standard. */
export function loadSettings(storage) {
  try {
    return normalizeSettings(JSON.parse(storage?.getItem(SETTINGS_KEY) ?? 'null'));
  } catch {
    return normalizeSettings(null);
  }
}

/** Speichert die Einstellungen. Gibt die normalisierte Fassung zurück. */
export function saveSettings(storage, settings) {
  const clean = normalizeSettings(settings);
  try { storage?.setItem(SETTINGS_KEY, JSON.stringify(clean)); } catch { /* voll oder gesperrt: ignorieren */ }
  return clean;
}

/** Welche Grafik-Effekte aktiv sind, als Flags für die Zeichnung. */
export function fancyFlags(settings) {
  return { water: settings.water, trees: settings.trees, shadows: settings.shadows, dust: settings.dust, walkers: settings.walkers };
}

// Zwischenspeicher, damit die Animationsschleife nicht bei jedem Bild den Speicher liest.
let cache = null;

/** Aktuelle Einstellungen (aus dem Zwischenspeicher oder einmal aus dem Browser geladen). */
export function currentSettings() {
  if (!cache) cache = loadSettings(globalThis.localStorage);
  return cache;
}

/** Ändert einzelne Einstellungen, speichert sie und gibt die neue Fassung zurück. */
export function updateSettings(patch) {
  cache = saveSettings(globalThis.localStorage, { ...currentSettings(), ...patch });
  return cache;
}
