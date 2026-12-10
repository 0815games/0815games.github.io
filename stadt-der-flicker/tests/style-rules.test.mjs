// Stilregeln als Test. Ein Leitfaden, den niemand prüft, ist eine Meinung.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url)) + '/..';
const css = readFileSync(join(ROOT, 'app.css'), 'utf8');
const html = readFileSync(join(ROOT, 'index.html'), 'utf8');

test('genau eine Akzentfarbe, klar benannt', () => {
  const root = css.slice(css.indexOf(':root'), css.indexOf('}', css.indexOf(':root')));
  const accents = [...root.matchAll(/--akzent[^:]*:\s*([^;]+);/g)].map(m => m[1].trim());
  assert.ok(accents.length >= 1);
  // Ein Akzent + eine helle Variante, nicht fünf konkurrierende Farben.
  assert.ok(accents.length <= 2, `zu viele Akzenttöne: ${accents.join(', ')}`);
});

test('Bewegungsdauern halten die Obergrenze ein (max. 900 ms)', () => {
  const durations = [...css.matchAll(/--(antwort|wechsel|szene|kapitel):\s*(\d+)ms/g)].map(m => [m[1], Number(m[2])]);
  assert.equal(durations.length, 4);
  for (const [name, value] of durations) {
    assert.ok(value <= 900, `${name} ist ${value}ms`);
  }
  const [antwort, wechsel, szene, kapitel] = durations.map(d => d[1]);
  assert.ok(antwort <= wechsel && wechsel <= szene && szene <= kapitel, 'Dauern wachsen mit der Größe der Bewegung');
});

test('maximal zwei Schriftfamilien', () => {
  const root = css.slice(css.indexOf(':root'), css.indexOf('}', css.indexOf(':root')));
  const families = [...root.matchAll(/--(?:serif|mono|sans|display|serif-alt|[a-z-]+):\s*[^;]*(?:serif|monospace|Georgia|Palatino)/g)];
  assert.ok(families.length <= 2, `zu viele Familien: ${families.length}`);
});

test('kein Dauerglühen und keine Endlos-Pulsation im Ruhezustand', () => {
  assert.ok(!/animation:\s*[^;]*infinite/.test(css), 'keine endlose Animation');
}, );

test('Abstände sind Vielfache von 4 (Rastermaß), mit dokumentierten Ausnahmen', () => {
  // Ausnahmen sind bewusst: 1px-Haarlinien, 3px-Kantenschatten und die
  // 2px/6px-Korrekturen an Rahmen sind Stil, nicht Schlamperei.
  // 1/2/3/6 px: Haarlinien, Kantenschatten, Fokus-Offsets. -9999px: der
  // unsichtbare Skip-Link, der erst beim Fokus in den Viewport springt.
  const erlaubt = new Set([0, 1, 2, 3, 6, 9999]);
  const scale = new Set([4, 8, 12, 16, 20, 24, 28, 32, 40, 48, 56, 64, 76, 92, 120]);
  const offenders = [];
  for (const match of css.matchAll(/(?:padding|margin|gap|inset|top|right|bottom|left):\s*([^;]+);/g)) {
    for (const part of match[1].split(/\s+/)) {
      const px = /^(-?\d+)px$/.exec(part);
      if (!px) continue;
      const value = Math.abs(Number(px[1]));
      if (value === 0 || erlaubt.has(value) || scale.has(value)) continue;
      offenders.push(`${match[0].split(':')[0]}: ${part}`);
    }
  }
  assert.deepEqual(offenders, [], `krumme Abstände: ${offenders.slice(0, 8).join(' | ')}`);
});

test('Touch-Ziele sind mindestens 44 px hoch', () => {
  assert.match(css, /\.btn\s*\{[^}]*min-height:\s*44px/s, 'Knöpfe');
  assert.match(css, /\.icon-btn\s*\{[^}]*height:\s*44px/s, 'Icon-Knöpfe');
  assert.match(css, /\.radio, \.switch\s*\{[^}]*min-height:\s*44px/s, 'Schalter');
  assert.match(css, /\.link-btn\s*\{[^}]*min-height:\s*44px/s, 'Textlinks');
});

test('Fokus ist überall sichtbar (nie outline: none ohne Ersatz)', () => {
  const stateents = [...css.matchAll(/outline:\s*none;?/g)];
  const focusVisible = [...css.matchAll(/:focus-visible\s*\{[^}]*outline:/g)];
  assert.ok(focusVisible.length >= 4, 'Fokusrahmen für Knöpfe, Orte, Felder');
  assert.ok(stateents.length <= 2, 'outline: none nur dort, wo ein eigener Rahmen folgt');
});

test('kein Text unter 1,5er Zeilenhöhe im Fließtext', () => {
  const body = css.slice(css.indexOf('html, body'), css.indexOf('}', css.indexOf('html, body')));
  assert.match(body, /line-height:\s*1\.5/);
});

test('die Seite hat einen Skip-Link und eine Landmarke', () => {
  assert.match(html, /class="skip-link" href="#main-content"/);
  assert.match(html, /<main id="main-content"/);
});

test('keine externen Schriften oder CDNs (Offline-Fähigkeit)', () => {
  assert.ok(!/@import\s+url\(https?:/.test(css), 'kein externer CSS-Import');
  assert.ok(!/fonts\.googleapis|cdn\.jsdelivr|unpkg\.com/.test(html + css), 'kein CDN');
});
