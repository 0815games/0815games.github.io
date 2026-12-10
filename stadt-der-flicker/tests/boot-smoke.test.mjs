// Boot-Smoke-Test: das GEBaute in einer DOM-Attrappe durchklicken.
//
// Nachweisgrad ausdrücklich: „Browser mit Test-Doubles". Das ersetzt KEINE
// Geräteabnahme und keinen Test auf einem echten Handy. Es hat aber zwei echte
// Fehler gefunden, die kein Unit-Test sehen konnte:
//   1. der Namensdialog rief eine Funktion auf, die es noch nicht gab
//   2. `structuredClone` fehlte in der Testumgebung und riss die Reparatur ab
//
// Läuft nur, wenn jsdom installiert ist (devDependency). Fehlt es, wird der
// Test übersprungen statt rot zu sein — ein fehlendes Testwerkzeug ist kein
// Spielfehler.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url)) + '/..';

let JSDOM = null;
let VirtualConsole = null;
try {
  ({ JSDOM, VirtualConsole } = await import('jsdom'));
} catch {
  // kein jsdom installiert
}

test('gebautes Spiel: Boot, Anmeldung, Stadt, Reparatur, Tag, Kittbuch', { skip: !JSDOM && 'jsdom nicht installiert' }, async () => {
  const html = readFileSync(join(ROOT, 'index.html'), 'utf8');
  const bundle = readFileSync(join(ROOT, 'app.js'), 'utf8');

  const errors = [];
  const console_ = new VirtualConsole();
  console_.on('jsdomError', error => errors.push(error.message));
  console_.on('error', (...args) => errors.push(args.join(' ')));

  const dom = new JSDOM(html, {
    url: 'http://localhost/index.html',
    runScripts: 'outside-only',
    pretendToBeVisual: true,
    virtualConsole: console_,
  });
  const { window } = dom;

  // Test-Doubles für Dinge, die jsdom nicht hat. Bewusst minimal.
  window.fetch = async () => ({ ok: false, status: 404, json: async () => ({}) });
  window.navigator.clipboard = { writeText: async () => {} };
  if (!window.matchMedia) window.matchMedia = query => ({ matches: false, media: query, addEventListener() {}, addListener() {} });

  window.eval(bundle);

  const $ = selector => window.document.querySelector(selector);
  const $$ = selector => [...window.document.querySelectorAll(selector)];
  const click = node => node.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

  await wait(2200); // Boot dauert 1,6 s

  assert.ok($('.view-login'), 'Anmeldung erscheint');
  assert.ok($$('.link-btn').some(button => button.textContent.includes('Ohne Konto')), 'Spielen ohne Konto ist erreichbar');

  click($$('.link-btn').find(button => button.textContent.includes('Ohne Konto')));
  await wait(150);
  assert.equal($$('.slot').length, 5, 'fünf Plätze');

  click($('.slot'));
  await wait(150);
  assert.ok($('.name-input'), 'Namensdialog erscheint');
  $('.name-input').value = 'Testflicker';
  click($$('.dialog-actions .btn').find(button => button.textContent.includes('Losflicken')));
  await wait(250);

  assert.ok($('.view-city'), 'Stadt erscheint');
  assert.equal($$('.spot').length, 5, 'fünf Orte');

  // Einführung schließen
  const intro = $$('.dialog-actions .btn-primary').at(-1);
  if (intro) { click(intro); await wait(150); }

  click($('.spot[data-spot="schule"]'));
  await wait(150);
  const provisorium = $$('.kind').find(kind => kind.textContent.includes('Provisorium'));
  assert.ok(provisorium && !provisorium.disabled, 'Provisorium ist möglich');
  click(provisorium);
  await wait(250);
  assert.equal($('.spot[data-spot="schule"]').dataset.tone, 'provisorisch');
  assert.match($('#day-time').textContent, /5 Stunden/, 'eine Stunde verbraucht');

  click($$('.day-actions .btn').find(button => button.textContent.includes('Tag beenden')));
  await wait(250);
  assert.equal($('#day-number').textContent, '2');

  click($$('.day-actions .btn').find(button => button.textContent.includes('Kittbuch')));
  await wait(200);
  assert.ok($('.view-kittbuch'));
  assert.equal($$('.receipt').length, 1, 'ein Kittbuch-Eintrag');

  assert.deepEqual(errors, [], `keine Laufzeitfehler: ${errors.slice(0, 3).join(' | ')}`);

  // Timer aufräumen (Boot-Notausstieg, Toast, AFK). Sonst hält der Test-Prozess
  // 15 Sekunden offen und ein Watch-Lauf fühlt sich kaputt an.
  window.close();
});
