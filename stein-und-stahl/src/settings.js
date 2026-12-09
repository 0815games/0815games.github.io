// Stein & Stahl — Einstellungen.
// Eine Stelle für alle Schalter: Standardwerte, Laden, Speichern, Anwenden.
// Die Oberfläche liest nur dieses Objekt, damit es keinen zweiten Ort gibt, an
// dem eine Einstellung anders heißt.

const KEY = 'stein-stahl.settings.v2';
const OLD_KEY = 'stein-stahl.settings.v1';

// Ohne localStorage (Test, privater Modus) gelten einfach die Standardwerte.
function store() {
  try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch { return null; }
}

export const DEFAULTS = {
  // Ton
  soundOn: false,
  sfxVolume: 0.7,
  musicOn: true,
  musicVolume: 0.4,
  // Grafik
  effects: 'full',        // 'full' | 'light' | 'minimal'
  dayNight: true,         // Tageszeit-Licht
  critters: true,         // Schmetterlinge und Vögel
  cloudShadows: true,
  // Spiel
  difficulty: 'normal',
  mapType: 'tal',
  autosaveSeconds: 60,
  afkCapMinutes: 10,
  tutorialHints: true,
  // Einführung
  introSeen: false,
  introOn: true,          // Vorspann beim Start einer neuen Partie
  cameraFlyIn: true,      // kurzer Kameraflug zum Dorfzentrum
  // Bedienung
  doubleTapMs: 320,
  panSensitivity: 1,      // 0.6 … 1.6
  tapClearsSelection: true,
};

/** Reihenfolge und Beschriftung für die Oberfläche. */
export const SETTING_GROUPS = [
  {
    id: 'ton', title: 'Ton', items: [
      { key: 'soundOn', type: 'toggle', label: 'Geräusche', hint: 'Klicks, Bau, Angriff, Sieg — alles synthetisch erzeugt.' },
      { key: 'sfxVolume', type: 'range', label: 'Lautstärke Geräusche', min: 0, max: 1, step: 0.05, format: 'percent' },
      { key: 'musicOn', type: 'toggle', label: 'Musik', hint: 'Ruhiger Klangteppich aus gezeichneten Tönen.' },
      { key: 'musicVolume', type: 'range', label: 'Lautstärke Musik', min: 0, max: 1, step: 0.05, format: 'percent' },
    ],
  },
  {
    id: 'grafik', title: 'Grafik', items: [
      {
        key: 'effects', type: 'choice', label: 'Effekte',
        hint: 'Sparsam hilft auf schwachen Geräten.',
        options: [['full', 'Voll'], ['light', 'Sparsam'], ['minimal', 'Minimal']],
      },
      { key: 'dayNight', type: 'toggle', label: 'Tageszeit-Licht', hint: 'Morgen, Mittag, Abend und Nacht färben die Karte.' },
      { key: 'critters', type: 'toggle', label: 'Kleintiere', hint: 'Schmetterlinge über Wiesen, Vögel am Himmel.' },
      { key: 'cloudShadows', type: 'toggle', label: 'Wolkenschatten', hint: 'Langsam ziehende Schatten über der Karte.' },
    ],
  },
  {
    id: 'spiel', title: 'Spiel', items: [
      {
        key: 'difficulty', type: 'choice', label: 'Schwierigkeit für neue Partien',
        options: [['easy', 'Leicht'], ['normal', 'Normal'], ['hard', 'Schwer']],
      },
      {
        key: 'autosaveSeconds', type: 'choice', label: 'Automatisch speichern',
        options: [[30, 'alle 30 s'], [60, 'jede Minute'], [180, 'alle 3 Minuten']],
      },
      {
        key: 'afkCapMinutes', type: 'choice', label: 'Sparmodus rechnet nach',
        hint: 'Höchstens so viel Spielzeit pro Rückkehr.',
        options: [[5, '5 Minuten'], [10, '10 Minuten'], [30, '30 Minuten']],
      },
      { key: 'tutorialHints', type: 'toggle', label: 'Hinweise am Anfang', hint: 'Kurze Sprechblasen, die die ersten Schritte zeigen.' },
    ],
  },
  {
    id: 'einstieg', title: 'Einstieg', items: [
      { key: 'introOn', type: 'toggle', label: 'Vorspann zeigen', hint: 'Gemalte Zwischenbilder beim Start einer neuen Partie.' },
      { key: 'cameraFlyIn', type: 'toggle', label: 'Kamera fliegt zum Dorf', hint: 'Sanfter Flug statt Sprung beim Partiebeginn.' },
    ],
  },
  {
    id: 'bedienung', title: 'Bedienung', items: [
      { key: 'panSensitivity', type: 'range', label: 'Wisch-Empfindlichkeit', min: 0.6, max: 1.6, step: 0.1, format: 'factor' },
      {
        key: 'doubleTapMs', type: 'choice', label: 'Doppeltipp erkennt',
        options: [[240, 'schnell'], [320, 'normal'], [450, 'gemütlich']],
      },
      { key: 'tapClearsSelection', type: 'toggle', label: 'Tippen auf freie Fläche hebt Auswahl auf' },
    ],
  },
];

export function loadSettings() {
  const ls = store();
  if (!ls) return { ...DEFAULTS };
  try {
    const raw = ls.getItem(KEY);
    const old = JSON.parse(ls.getItem(OLD_KEY) || '{}');
    const data = raw ? JSON.parse(raw) : {};
    // Alte Fassung übernehmen, damit niemand seine Tonwahl verliert.
    const merged = { ...DEFAULTS, ...(old.soundOn != null ? { soundOn: !!old.soundOn } : {}), ...(old.difficulty ? { difficulty: old.difficulty } : {}), ...(old.mapType ? { mapType: old.mapType } : {}) };
    return sanitize({ ...merged, ...data });
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveSettings(values) {
  const clean = sanitize(values);
  const ls = store();
  try { ls?.setItem(KEY, JSON.stringify(clean)); } catch {}
  return clean;
}

export function resetSettings() {
  const ls = store();
  try { ls?.removeItem(KEY); } catch {}
  return { ...DEFAULTS };
}

/** Unbekannte oder kaputte Werte fallen auf den Standard zurück. */
export function sanitize(values) {
  const out = { ...DEFAULTS };
  for (const group of SETTING_GROUPS) {
    for (const item of group.items) {
      const value = values?.[item.key];
      if (value === undefined || value === null) continue;
      if (item.type === 'toggle') out[item.key] = !!value;
      else if (item.type === 'range') {
        const n = Number(value);
        if (Number.isFinite(n)) out[item.key] = Math.max(item.min, Math.min(item.max, n));
      } else if (item.type === 'choice') {
        const allowed = item.options.map(o => o[0]);
        if (allowed.includes(value) || allowed.map(String).includes(String(value))) {
          out[item.key] = typeof item.options[0][0] === 'number' ? Number(value) : value;
        }
      }
    }
  }
  // Freie Schalter, die nicht in der Oberfläche stehen
  out.introSeen = !!values?.introSeen;
  return out;
}

/** Ein einzelner Wert, lesbar fürs HUD (z. B. „70 %“). */
export function describeValue(item, value) {
  if (item.format === 'percent') return `${Math.round(Number(value) * 100)} %`;
  if (item.format === 'factor') return `${Number(value).toFixed(1)}×`;
  if (item.type === 'toggle') return value ? 'an' : 'aus';
  const hit = item.options?.find(o => o[0] === value);
  return hit ? hit[1] : String(value);
}
