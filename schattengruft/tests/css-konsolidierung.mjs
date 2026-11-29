// v0.10.15 – CSS-Konsolidierung: reduzierte-Motion-Blöcke zusammenfassen.
//
// Dieser Test prüft die CSS-Konsolidierung in css/style.css:
//   • Die drei getrennten @media (prefers-reduced-motion)-Blöcke (v0.10.12
//     global+Intro, v0.10.12 html-Scrollen, v0.10.13 Screen/Dialog) wurden
//     auf zwei Blöcke zusammengefasst.
//   • Der konsolidierte Block enthält die globalen Regeln, das html-Scrollen
//     und die Intro-Animationen.
//   • Der Screen/Dialog-Block bleibt als eigener Block erhalten.
//   • CSS-Klammern sind balanciert.

import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const css = await readFile(
  new URL('../css/style.css', import.meta.url), 'utf8'
);

/* ---------- 1. Reduzierte-Motion-Blöcke konsolidiert ---------- */

// Es gibt genau zwei @media (prefers-reduced-motion: reduce)-Blöcke
// (vorher drei – Konsolidierung).
const blockCount = (css.match(/@media \(prefers-reduced-motion: reduce\)/g) || []).length;
assert.equal(
  blockCount, 2,
  `CSS-Konsolidierung: erwartet 2 konsolidierte reduzierte-Motion-Blöcke, gefunden ${blockCount}.`
);

/* ---------- 2. Konsolidierter Block (global + Intro + html) ---------- */

// Globale Regeln sind im ersten Block enthalten.
assert.ok(
  /@media \(prefers-reduced-motion: reduce\)\{[\s\S]*?animation-duration:\.001ms!important/.test(css),
  'CSS-Konsolidierung: globale Regeln fehlen im konsolidierten Block.'
);
// html-Scrollen ist im konsolidierten Block enthalten.
assert.ok(
  /@media \(prefers-reduced-motion: reduce\)\{[\s\S]*?html\{scroll-behavior:auto/.test(css),
  'CSS-Konsolidierung: html-Scrollen fehlt im konsolidierten Block.'
);
// Intro-Animationen sind im konsolidierten Block enthalten.
assert.ok(
  /@media \(prefers-reduced-motion: reduce\)\{[\s\S]*?#intro-screen::before,#intro-screen::after/.test(css),
  'CSS-Konsolidierung: Intro-Animationen fehlen im konsolidierten Block.'
);

/* ---------- 3. Screen/Dialog-Block bleibt erhalten ---------- */

assert.ok(
  /@media \(prefers-reduced-motion: reduce\)\{[\s\S]*?\.screen:not\(\.hidden\),dialog\[open\][\s\S]*?\.empty-state\{animation:none\}\s*\}/.test(css),
  'CSS-Konsolidierung: Screen/Dialog-Block fehlt oder ist beschädigt.'
);

/* ---------- 4. CSS-Klammern balanciert ---------- */

const opens = (css.match(/\{/g) || []).length;
const closes = (css.match(/\}/g) || []).length;
assert.equal(opens, closes, 'CSS-Konsolidierung: Klammern sind nicht balanciert.');

console.log('CSS-Konsolidierung v0.10.15: alle Assertionen erfüllt.');
