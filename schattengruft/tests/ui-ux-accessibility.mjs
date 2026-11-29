// v0.10.12 – Barrierefreiheit II: globale Motion-Reduktion & Touch-Ziele.
//
// Dieser Test prüft als Quelltext-Assertion die eingeführten Barrierefreiheits-
// Verbesserungen in css/style.css:
//   • Globale Motion-Reduktion für Nutzer mit Bewegungsempfindlichkeit
//     (System-Einstellung „Bewegung reduzieren").
//   • Ausschalten der Intro-Atmosphären-Animationen.
//   • Touch-Ziele mit ausreichender Angriffsfläche auf Touch-Geräten.
//   • Sanftes, barrierefreies Scroll-Fließverhalten.

import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const css = await readFile(
  new URL('../css/style.css', import.meta.url), 'utf8'
);

/* ---------- 1. Globale Motion-Reduktion ---------- */

// Es gibt eine globale Regel, die Animationen/Übergänge reduziert.
assert.ok(
  /@media \(prefers-reduced-motion: reduce\)/.test(css),
  'Barrierefreiheit II: fehlt die globale prefers-reduced-motion-Rule.'
);
// Animationen und Übergänge werden auf ein Minimum reduziert.
assert.ok(
  /animation-duration:\.001ms!important/.test(css),
  'Barrierefreiheit II: Animationen werden nicht global reduziert.'
);
assert.ok(
  /transition-duration:\.001ms!important/.test(css),
  'Barrierefreiheit II: Übergänge werden nicht global reduziert.'
);
// Scrollen wird sofort, ohne smooth-Animation.
assert.ok(
  /scroll-behavior:auto!important/.test(css),
  'Barrierefreiheit II: Scrollen ist bei reduzierter Bewegung nicht sofort.'
);

/* ---------- 2. Intro-Atmosphären-Animationen aus ---------- */

assert.ok(
  /#intro-screen::before,#intro-screen::after/.test(css) &&
    /animation:none!important/.test(css),
  'Barrierefreiheit II: Intro-Animationen werden nicht explizit ausgeschaltet.'
);

/* ---------- 3. Touch-Ziele auf Touch-Geräten ---------- */

assert.ok(
  /@media \(hover:none\)/.test(css),
  'Barrierefreiheit II: fehlt die Touch-Ziel-Rule für hover:none.'
);
// Interaktive Elemente haben eine ausreichende Angriffsfläche.
assert.ok(
  /@media \(hover:none\)\{[^}]*min-height:44px/.test(css),
  'Barrierefreiheit II: Touch-Ziele haben keine 44px-Höhen-Angriffsfläche.'
);
assert.ok(
  /@media \(hover:none\)\{[^}]*min-width:44px/.test(css),
  'Barrierefreiheit II: Touch-Ziele haben keine 44px-Breiten-Angriffsfläche.'
);

/* ---------- 4. Scroll-Fließverhalten ---------- */

// Sanftes Scrollen globally, aber barrierefrei abschaltbar.
assert.ok(
  /html\{scroll-behavior:smooth\}/.test(css),
  'Barrierefreiheit II: fehlt das sanfte Scroll-Fließverhalten.'
);
assert.ok(
  /@media \(prefers-reduced-motion: reduce\)\{[\s\S]*?html\{scroll-behavior:auto/.test(css),
  'Barrierefreiheit II: sanftes Scrollen ist bei reduzierter Bewegung nicht abschaltbar.'
);
// Kein Scroll-Ketten-Effekt in Overlays.
assert.ok(
  /overscroll-behavior:contain/.test(css),
  'Barrierefreiheit II: Scroll-Ketten-Effekt in Overlays nicht unterbunden.'
);

console.log('Barrierefreiheit II v0.10.12: alle Assertionen erfüllt.');
