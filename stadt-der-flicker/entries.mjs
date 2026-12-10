// Einzige Ladereihenfolge. Diese Datei ist die Wahrheit; build.mjs prüft, dass
// shell/main.js exakt diese Importe in exakt dieser Reihenfolge hat.
//
// Regel: Eine Datei, ein Zweck. Was hier nicht steht, wird nicht ausgeliefert.

export const ORDER = [
  'src/data/data.mjs',
  'src/game/city.mjs',
  'src/game/workshop.mjs',
  'src/game/state.mjs',
  'src/network/firebase-sdk.mjs',
  'src/network/network.mjs',
  'src/network/sync.mjs',
  'src/multiplayer/workshop-shared.mjs',
  'src/ui/dom.mjs',
  'src/ui/dialog.mjs',
  'src/ui/boot.mjs',
  'src/ui/views.mjs',
  'src/ui/styles-owned.mjs',
  'src/ui/app.mjs',
];

export const ADMIN_ORDER = [
  'src/data/data.mjs',
  'src/network/firebase-sdk.mjs',
  'src/network/network.mjs',
  'src/ui/dom.mjs',
  'src/ui/dialog.mjs',
  'src/admin/admin.mjs',
];

/** Einstiegspunkte: Datei -> (Export, Bundle-Name) */
export const BUNDLES = {
  'shell/main.mjs': { entry: 'src/ui/app.mjs', out: 'app.js', order: ORDER },
  'shell/admin-main.mjs': { entry: 'src/admin/admin.mjs', out: 'admin.js', order: ADMIN_ORDER },
};

/** Bekannte, geprüfte Methodenüberschreibungen. Alles andere ist ein Fehler. */
export const KNOWN_OVERRIDES = Object.freeze([
  // Es gibt aktuell keine. Ein Eintrag hier braucht eine Begründung im
  // Kittbuch: warum zwei Stellen dasselbe dürfen.
]);

/** Dateien, die der Build ins Spiel-Root schreibt. */
export const ARTIFACTS = Object.freeze([
  'index.html',
  'admin.html',
  'app.js',
  'admin.js',
  'app.css',
  'build.json',
  'Version',
  'manifest.webmanifest',
  'sw.js',
]);

/** Icons: Quelle in shell/, Ziel im Spiel-Root. */
export const ICONS = Object.freeze([
  'icon.svg',
  'icon-192.png',
  'icon-512.png',
  'apple-touch-icon.png',
  'favicon.ico',
]);

/** Wird mit ausgeliefert, aber nicht erzeugt. */
export const STATIC = Object.freeze(['templates', 'assets']);
