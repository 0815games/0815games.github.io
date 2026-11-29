// v0.10.13 – UI/UX-Polish II: Screen-Wechsel, Toast/Modal & Leere-Zustände.
//
// Dieser Test prüft als Quelltext-Assertion die eingeführten UI/UX-Polish-
// Vertiefungen in css/style.css:
//   • Sanfte Screen-Wechsel-Animation (Intro, Login, Slots, Klasse, Tod).
//   • Ausgeweitete Toast-Animationen (Success-Aufleuchten).
//   • Modal-/Dialog-Übergänge (Fade + Schatten).
//   • Leere-Zustände (Empty States) für leere Flächen.

import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const css = await readFile(
  new URL('../css/style.css', import.meta.url), 'utf8'
);

/* ---------- 1. Sanfte Screen-Wechsel-Animation ---------- */

assert.ok(
  /\.screen:not\(\.hidden\)\{[^}]*animation:screenIn/.test(css),
  'UI/UX II: Screens haben keine sanfte Wechsel-Animation.'
);
assert.ok(
  /@keyframes screenIn\{[^}]*transform:translateY/.test(css),
  'UI/UX II: Screen-Wechsel-Animation hat keine optische Bewegung.'
);

/* ---------- 2. Toast-Animationen ausgeweitet ---------- */

// Success-Toasts haben eine zusätzliche Glüh-Animation.
assert.ok(
  /#toast \.toast\.success\{[^}]*animation:toast-enter[^}]*toastGlow/.test(css),
  'UI/UX II: Success-Toast hat keine ausgeweitete Glüh-Animation.'
);
assert.ok(
  /@keyframes toastGlow\{/.test(css),
  'UI/UX II: fehlt die Success-Glüh-Keyframes.'
);

/* ---------- 3. Modal-/Dialog-Übergänge ---------- */

assert.ok(
  /dialog\[open\]\{[^}]*animation:dialogIn/.test(css),
  'UI/UX II: Dialog-Overlay hat keine Einblend-Animation.'
);
assert.ok(
  /dialog\[open\]::backdrop\{[^}]*animation:backdropIn/.test(css),
  'UI/UX II: Dialog-Backdrop hat keine Einblend-Animation.'
);

/* ---------- 4. Leere-Zustände ---------- */

assert.ok(
  /\.empty-state\{[^}]*border:1px dashed/.test(css),
  'UI/UX II: Leere-Zustand hat keine stilistische Gestaltung.'
);
assert.ok(
  /\.empty-state__icon\{/.test(css) && /\.empty-state__title\{/.test(css) &&
    /\.empty-state__hint\{/.test(css),
  'UI/UX II: Leere-Zustand hat keine vollständige Struktur (Icon/Titel/Hinweis).'
);

/* ---------- Barrierefreiheit: Animationen abschaltbar ---------- */

assert.ok(
  /@media \(prefers-reduced-motion: reduce\)\{[^}]*\.screen:not\(\.hidden\)/.test(css),
  'UI/UX II: Screen-Wechsel-Animation ist bei reduzierter Bewegung nicht abschaltbar.'
);

console.log('UI/UX-Polish II v0.10.13: alle Assertionen erfüllt.');
