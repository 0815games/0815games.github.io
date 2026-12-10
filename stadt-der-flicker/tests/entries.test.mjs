// Ladereihenfolge und Eigentum: eine Datei, ein Zweck.
// Der Build prüft dasselbe. Hier prüfen wir es, ohne zu bauen.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ORDER, ADMIN_ORDER, KNOWN_OVERRIDES, ARTIFACTS, STATIC } from '../entries.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url)) + '/..';
const read = file => readFileSync(join(ROOT, file), 'utf8');

test('jede Datei in ORDER existiert', () => {
  for (const file of [...ORDER, ...ADMIN_ORDER]) {
    assert.ok(existsSync(join(ROOT, file)), `fehlt: ${file}`);
  }
});

test('shell/main.mjs importiert exakt ORDER in der richtigen Reihenfolge', () => {
  const imported = [...read('shell/main.mjs').matchAll(/^import\s+['"](.+?)['"];/gm)]
    .map(m => m[1]).filter(p => p.startsWith('.')).map(p => p.replace(/^\.\.?\//, ''));
  assert.deepEqual(imported, ORDER);
});

test('shell/admin-main.mjs importiert exakt ADMIN_ORDER', () => {
  const imported = [...read('shell/admin-main.mjs').matchAll(/^import\s+['"](.+?)['"];/gm)]
    .map(m => m[1]).filter(p => p.startsWith('.')).map(p => p.replace(/^\.\.?\//, ''));
  assert.deepEqual(imported, ADMIN_ORDER);
});

test('keine verwaisten Module in src/ (toter Code wird gefunden, nicht geduldet)', () => {
  const known = new Set([...ORDER, ...ADMIN_ORDER]);
  const walk = dir => readdirSync(dir).flatMap(name => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
  for (const file of walk(join(ROOT, 'src'))) {
    const rel = relative(ROOT, file).replaceAll('\\', '/');
    if (!rel.endsWith('.mjs')) continue;
    const importedByAnyone = known.has(rel);
    const isData = rel.includes('/data/');
    assert.ok(importedByAnyone || isData, `verwaist: ${rel}`);
  }
});

test('jedes Modul in ORDER wird von jemandem importiert (kein toter Eintrag)', () => {
  // Einstiegspunkte (shell/main.mjs, shell/admin-main.mjs) importieren die
  // letzten Module der Kette. Ohne sie sähe dieser Test einen toten Eintrag,
  // wo keiner ist.
  const entryFiles = ['shell/main.mjs', 'shell/admin-main.mjs'];
  const allSources = [...ORDER, ...ADMIN_ORDER, ...entryFiles].map(file => read(file)).join('\n');
  for (const file of ORDER) {
    const stem = file.split('/').pop();
    assert.ok(allSources.includes(stem), `${file} wird nirgends importiert`);
  }
});

test('KNOWN_OVERRIDES ist leer und dokumentiert', () => {
  assert.deepEqual([...KNOWN_OVERRIDES], [], 'Eine Ausnahme braucht hier eine Begründung');
});

test('Artefakte liegen nicht in src/ oder shell/ (Build schreibt nie in Quellen)', () => {
  for (const artifact of ARTIFACTS) {
    assert.ok(!artifact.startsWith('src/') && !artifact.startsWith('shell/'), artifact);
    assert.ok(!STATIC.includes(artifact), `${artifact} ist gleichzeitig Quelle`);
  }
});
