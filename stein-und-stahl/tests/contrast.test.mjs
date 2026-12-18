// Lesbarkeit: Textfarbe gegen den tatsächlichen Hintergrund.
//
// Der User hat ausdrücklich verlangt, die Schriftfarben auf ihren Hintergründen
// zu prüfen. Diese Prüfung rechnet die Kontrastwerte nach WCAG aus — nicht nach
// Augenmaß. Große Schrift darf 3:1 haben, alles andere braucht 4.5:1.

import test from 'node:test';
import assert from 'node:assert/strict';

const hex = (h) => {
  let v = h.replace('#', '');
  if (v.length === 3) v = v.split('').map(c => c + c).join('');
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
};
const lum = ([r, g, b]) => {
  const f = (x) => { const v = x / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
export const ratio = (fg, bg) => {
  const [a, b] = [lum(hex(fg)), lum(hex(bg))].sort((x, y) => y - x);
  return (a + 0.05) / (b + 0.05);
};

// [Bezeichnung, Textfarbe, Hintergrund, Mindestwert]
const PAIRS = [
  ['Tagebuch-Fließtext', '#2b1d10', '#e0cb9d', 4.5],
  ['Knopf auf Holz', '#fbeecd', '#5e3f22', 4.5],
  ['Knopf auf hellem Holz', '#fbeecd', '#86603a', 4.5],
  ['Primärknopf', '#241708', '#b8873a', 4.5],
  ['Menüknopf', '#f7e8c6', '#503419', 4.5],
  ['gedämpfter Menütext', '#9c947d', '#33220f', 4.5],
  ['HUD-Rohstoffwert', '#fdf0ce', '#5b3d20', 4.5],
  ['HUD-Wert auf hellem Streifen', '#fdf0ce', '#7a5530', 3],
  ['Fassungszeile', '#e2d2ae', '#33220f', 4.5],
  ['Tipptafel', '#e2d2ae', '#422c15', 4.5],
  ['Vorspann-Text', '#ded6c1', '#0c0f0b', 4.5],
  ['Vorspann-Hinweis', '#b6d087', '#0c0f0b', 4.5],
  ['kleine Schrittangabe', '#8d866f', '#050705', 3],
  ['Meldung (Toast)', '#efe7d2', '#241708', 4.5],
];

for (const [name, fg, bg, min] of PAIRS) {
  test(`Lesbar: ${name}`, () => {
    const r = ratio(fg, bg);
    assert.ok(r >= min, `${name}: ${r.toFixed(2)}:1 ist unter ${min}:1 (${fg} auf ${bg})`);
  });
}

test('Keine zu dunkle Schrift auf dunklem Grund im Stylesheet', async () => {
  const { readFileSync } = await import('node:fs');
  const css = readFileSync(new URL('../style.css', import.meta.url), 'utf8');
  // Gedämpfte Töne, die auf dem dunklen Holz stehen, müssen 4.5:1 erreichen.
  const dim = ['#7f8a76', '#9c947d', '#8d866f', '#8a8272'];
  for (const c of dim) {
    if (!css.includes(c)) continue;
    const r = ratio(c, '#241708');
    assert.ok(r >= 4.5, `${c} auf dunklem Holz: ${r.toFixed(2)}:1`);
  }
});
