// v0.10.14 – Barrierefreiheit III: ARIA-Tab-Rohr & Tastatur-Navigation.
//
// Dieser Test prüft als Quelltext-Assertion die eingeführten Barrierefreiheits-
// Vertiefungen in index.html und js/systems/keyboard.js:
//   • ARIA-Tab-Rohr für die Spiel-Seitenleiste (tablist/tab/tabpanel).
//   • ARIA-Labels für Icon-Buttons ohne sichtbaren Text.
//   • Live-Bereiche für Toasts und Kampf-Log (Screenreader-Feedback).
//   • Pfeiltasten-Navigation (Roving-Tabindex) für die Tabs.

import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const html = await readFile(
  new URL('../index.html', import.meta.url), 'utf8'
);
const keyboard = await readFile(
  new URL('../js/systems/keyboard.js', import.meta.url), 'utf8'
);

/* ---------- 1. ARIA-Tab-Rohr ---------- */

// Die Navigation ist ein tablist.
assert.ok(
  /<nav role="tablist"[^>]*aria-label/.test(html),
  'ARIA III: <nav> ist kein barrierefreies tablist.'
);
// Jeder Tab-Button hat role, aria-controls und aria-selected.
assert.ok(
  /role="tab"[^>]*aria-controls="inv"/.test(html),
  'ARIA III: Tab-Button hat kein aria-controls.'
);
assert.ok(
  /role="tab"[^>]*aria-selected="true"/.test(html),
  'ARIA III: aktiver Tab-Button hat kein aria-selected.'
);
// Panels sind tabpanels mit Verweis auf den Tab.
assert.ok(
  /id="inv" class="panel[^"]*" role="tabpanel" aria-labelledby="tab-inv"/.test(html),
  'ARIA III: Panel hat kein barrierefreies tabpanel.'
);

/* ---------- 2. ARIA-Labels für Icon-Buttons ---------- */

for(const [id,label] of [
  ['sound','Sound'],
  ['save','Spiel'],
  ['btn-chars','Charakter'],
  ['logout','Abmelden'],
]){
  assert.ok(
    new RegExp(`id="${id}"[^>]*aria-label="[^"]*${label}`).test(html),
    `ARIA III: Icon-Button #${id} hat kein aria-label.`
  );
}

/* ---------- 3. Live-Bereiche ---------- */

// Toasts sind ein live-Bereich für Screenreader.
assert.ok(
  /<div id="toast"[^>]*aria-live="polite"/.test(html),
  'ARIA III: Toast-Container ist kein aria-live-Bereich.'
);
// Kampf-Log ist ein live-Bereich.
assert.ok(
  /<p id="combat-log"[^>]*aria-live="polite"/.test(html),
  'ARIA III: Kampf-Log ist kein aria-live-Bereich.'
);

/* ---------- 4. Pfeiltasten-Navigation (keyboard.js) ---------- */

// Es gibt einen Arrow-Key-Handler für das Tablist.
assert.ok(
  /tablist\.addEventListener\('keydown'/.test(keyboard) &&
    /ArrowRight/.test(keyboard) && /ArrowLeft/.test(keyboard),
  'ARIA III: Tablist hat keine Pfeiltasten-Navigation.'
);
// Roving-Tabindex: Home/End-Großbuchstaben-Navigation.
assert.ok(
  /e\.key==='Home'/.test(keyboard) && /e\.key==='End'/.test(keyboard),
  'ARIA III: Tablist hat keine Home/End-Navigation.'
);

console.log('Barrierefreiheit III v0.10.14: alle Assertionen erfüllt.');
