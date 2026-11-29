// v0.10.11 – UI/UX-Polish: Barrieren, Fokus, Scrollbalken, HUD.
//
// Dieser Test prüft als Quelltext-Assertion die eingeführten Stil-Verbesserungen
// in css/style.css:
//   • Barrieren / Barrierefreiheit: Fokus-Ring (:focus-visible) für Tastatur.
//   • Thema-konsistente Scrollbalken (Dunkles Theme) statt OS-Standard.
//   • Klare Deaktivierungs-Zustände für Buttons.
//   • HUD-Balken als sanfte Gradienten + glatte Wertwechsel.
//   • Glutte Übergänge für Aktiv-/Hover-Zustände.

import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const css = await readFile(
  new URL('../css/style.css', import.meta.url), 'utf8'
);

/* ---------- 1. Barrieren / Fokus-Ring ---------- */

// Klare, thema-konsistente Fokus-Ring für Tastaturnavigation.
assert.ok(
  /button:focus-visible/.test(css),
  'Polish: kein :focus-visible-Fokus-Ring für Buttons.'
);
assert.ok(
  /outline:2px solid #ffe082/.test(css),
  'Polish: Fokus-Ring hat keine konsistente Gold-Kontur.'
);

/* ---------- 2. Thema-konsistente Scrollbalken ---------- */

// WebKit-Scrollbalken im Dunkel-Theme.
assert.ok(
  /::-webkit-scrollbar\{[^}]*width:10px/.test(css),
  'Polish: fehlt der WebKit-Scrollbalken-Styling.'
);
assert.ok(
  /::-webkit-scrollbar-thumb\{[^}]*border-radius:999px/.test(css),
  'Polish: Scrollbalken-Thumb hat keine abgerundete Form.'
);
// Firefox-Fallback.
assert.ok(
  /scrollbar-width:thin/.test(css) && /scrollbar-color:/.test(css),
  'Polish: fehlt der Firefox-Scrollbalken-Fallback.'
);

/* ---------- 3. Deaktivierungs-Zustände ---------- */

// Deaktivierte Buttons: klares Feedback, kein Hover-Glitzern.
assert.ok(
  /button:disabled[^{]*\{[^}]*cursor:not-allowed/.test(css),
  'Polish: deaktivierte Buttons haben kein klares Feedback.'
);
assert.ok(
  /button:disabled:hover[^{]*\{[^}]*box-shadow:none/.test(css),
  'Polish: deaktivierte Buttons glitzern noch beim Hover.'
);

/* ---------- 4. HUD-Balken-Gradients ---------- */

// TP/MP/EP-Balken als sanfte Gradienten.
assert.ok(
  /\.bars i i\{[^}]*background:linear-gradient\(180deg,#e24b55,#c8323b\)/.test(css),
  'Polish: TP-Balken ist kein sanfter Gradient.'
);
assert.ok(
  /\.bars i i\.mana\{[^}]*background:linear-gradient/.test(css),
  'Polish: MP-Balken ist kein sanfter Gradient.'
);
assert.ok(
  /\.bars i i\.xp\{[^}]*background:linear-gradient/.test(css),
  'Polish: XP-Balken ist kein sanfter Gradient.'
);
// Glattzahlige Wertwechsel.
assert.ok(
  /\.bars i i\{[^}]*transition:width \.2s ease/.test(css),
  'Polish: HUD-Balken hat keinen glatten Übergang.'
);

/* ---------- 5. Glutte Übergänge ---------- */

// Aktiv-/Hover-Zustände übergehen glatt.
assert.ok(
  /nav button,[^}]*\.combat-buttons button\{transition:/.test(css),
  'Polish: fehlen glatte Übergänge für Tabs/Kampf-Buttons.'
);

console.log('UI/UX-Polish v0.10.11: alle Assertionen erfüllt.');
