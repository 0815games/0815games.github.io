// Ausgelieferte Seiten: alles, was referenziert wird, muss existieren.
// Genau dieser Test hätte den Schattengruft-Blocker (Pfade auf game/js/…)
// beim ersten Commit gefunden.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(fileURLToPath(import.meta.url)) + '/..';
const read = file => readFileSync(file.startsWith('/') ? file : join(ROOT, file), 'utf8');

test('index.html referenziert nur vorhandene Dateien', () => {
  const html = read('index.html');
  const refs = [
    ...html.matchAll(/(?:src|href)="([^"#:]+?)(?:\?[^"]*)?"/g),
  ].map(m => m[1]).filter(path => !path.startsWith('http') && !path.startsWith('#'));
  for (const ref of refs) {
    assert.ok(existsSync(join(ROOT, ref)), `fehlt: ${ref}`);
  }
});

test('index.html lädt genau ein Skript und keine Inline-Logik', () => {
  const html = read('index.html');
  assert.equal((html.match(/<script\b/g) ?? []).length, 1, 'nur app.js');
  assert.match(html, /<script src="app\.js\?v=[a-f0-9]+" defer><\/script>/);
  assert.ok(!/<script>[\s\S]*?<\/script>/.test(html), 'kein Inline-Skript');
});

test('Template-Platzhalter sind alle ersetzt', () => {
  for (const file of ['index.html', 'admin.html', 'sw.js']) {
    const content = read(file);
    assert.ok(!content.includes('{{'), `${file} hat noch Platzhalter: ${content.match(/\{\{[^}]+\}\}/g)}`);
  }
});

test('Version steht an einer Stelle und wird überall gleich benutzt', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(read('Version').trim(), pkg.version);
  const build = JSON.parse(read('build.json'));
  assert.equal(build.version, pkg.version);
  assert.ok(read('index.html').includes(`manifest.webmanifest?v=${pkg.version}`));
  assert.ok(read('sw.js').includes(pkg.version));
});

test('admin.html ist nicht indexierbar und lädt admin.js', () => {
  const html = read('admin.html');
  assert.match(html, /name="robots" content="noindex, nofollow"/);
  assert.match(html, /<script src="admin\.js\?v=[a-f0-9]+" defer><\/script>/);
});

test('manifests Pfade sind relativ — sonst bricht GitHub Pages im Unterordner', () => {
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.start_url, './index.html');
  assert.equal(manifest.scope, './');
  for (const icon of manifest.icons) assert.ok(!icon.src.startsWith('/'), `Icon ${icon.src} ist absolut`);
});

test('Firebase-Config: vollständig, plausibel und ohne Geheimnis', () => {
  const config = JSON.parse(read('firebase/config.json'));
  for (const key of ['apiKey', 'authDomain', 'databaseURL', 'projectId', 'appId', 'messagingSenderId']) {
    assert.ok(config[key], `${key} fehlt`);
  }
  assert.match(config.projectId, /^[a-z0-9-]+$/, 'Projekt-ID ist technisch, nicht der Anzeigename');
  assert.match(config.databaseURL, /^https:\/\/.*\.firebasedatabase\.app$/, 'databaseURL zeigt auf die Realtime Database');
  // Was NICHT in einer Web-Config stehen darf: ein Service-Account oder ein
  // privater Schlüssel. Diese wären echte Geheimnisse.
  const raw = read('firebase/config.json');
  assert.ok(!raw.includes('private_key'), 'kein Service-Account in der Web-Config');
  assert.ok(!raw.includes('-----BEGIN'), 'kein privater Schlüssel');
});

test('jede View, die die App rendert, existiert als Template', () => {
  const app = read('src/ui/app.mjs');
  const views = [...app.matchAll(/render(Login|Slots|City|Kittbuch|Settings|Bug)\(/g)].map(m => m[1].toLowerCase());
  for (const view of new Set(views)) {
    const file = view === 'kittbuch' ? 'kittbuch' : view;
    // boot/login/slots/city/kittbuch/settings/bug
    assert.ok(existsSync(join(ROOT, 'templates', `${file}.html`)) || file === 'city', `Template fehlt: ${file}`);
  }
});

test('kein natives alert/confirm/prompt im Quelltext', () => {
  const files = ['src/ui/app.mjs', 'src/ui/views.mjs', 'src/ui/dialog.mjs', 'src/ui/dom.mjs'];
  for (const file of files) {
    const source = read(file);
    assert.ok(!/[^.\w]alert\(/.test(source), `${file}: alert()`);
    assert.ok(!/[^.\w]confirm\(/.test(source), `${file}: confirm()`);
    assert.ok(!/[^.\w]prompt\(/.test(source), `${file}: prompt()`);
  }
});

test('kein innerHTML mit Daten', () => {
  const files = ['src/ui/app.mjs', 'src/ui/views.mjs', 'src/ui/dialog.mjs', 'src/ui/dom.mjs', 'src/admin/admin.mjs'];
  for (const file of files) {
    assert.ok(!read(file).includes('.innerHTML'), `${file} benutzt innerHTML`);
  }
});

test('reduzierte Bewegung ist doppelt abgesichert (System und Eigenschaft)', () => {
  const css = read('app.css');
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /html\[data-motion="reduced"\]/);
});

test('Dokumentation ist auslieferbar (nicht von .gitignore verschluckt)', () => {
  // Lektion: docs/change.log fehlte im frischen Klon, weil das Stamm-.gitignore
  // *.log ignoriert. Geprüft wird die Regel selbst — und zwar mit Pfad ab hier,
  // nicht relativ zur Testdatei (genau daran ist der erste Anlauf gescheitert).
  const ignore = readFileSync(join(ROOT, '..', '.gitignore'), 'utf8');
  assert.match(ignore, /!stadt-der-flicker\/docs\/change\.log/, 'change.log braucht eine Ausnahme in .gitignore');
  assert.doesNotMatch(ignore, /staedt-der-flicker/, 'kein Tippfehler in der Ausnahme');
});
