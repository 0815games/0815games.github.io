// Der Fehlerbericht hat zwei Seiten: was der Client schreibt und was die Rules
// zulassen. Beide müssen dasselbe verlangen, sonst scheitert jeder Bericht an
// einer Regel, die niemand liest.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const rules = JSON.parse(readFileSync(join(ROOT, 'firebase/database.rules.json'), 'utf8')).rules;
const netz = readFileSync(join(ROOT, 'src/network/network.mjs'), 'utf8');

test('Fehlerbericht: Rules verlangen uid, Client schreibt uid', () => {
  const bug = rules.bugs.$bugId;
  assert.match(bug['.validate'], /'uid'/, 'uid ist Pflichtfeld');
  assert.match(bug['.write'], /newData\.child\('uid'\)\.val\(\) === auth\.uid/, 'nur im eigenen Namen');
  assert.match(netz, /uid: this\.user\.uid/, 'Client setzt uid aus der Anmeldung');
});

test('Fehlerbericht: dieselben Schweregrade wie im Formular', () => {
  assert.match(rules.bugs.$bugId['.validate'], /stoerend\|blockierend\|datenverlust/);
  const view = readFileSync(join(ROOT, 'src/ui/views.mjs'), 'utf8');
  for (const grad of ['stoerend', 'blockierend', 'datenverlust']) {
    assert.ok(view.includes(`['${grad}'`), `${grad} fehlt im Formular`);
  }
});

test('Verwaltung: meta/adminUid ist einmalig und nur selbst setzbar', () => {
  const admin = rules.meta.adminUid;
  assert.equal(admin['.read'], false, 'niemand kann die UID auslesen');
  assert.match(admin['.write'], /!data\.exists\(\)/, 'nur einmal setzbar');
  assert.match(admin['.write'], /newData\.val\(\) === auth\.uid/, 'nur auf sich selbst');
});

test('Verwaltung: Leserecht hängt an meta/adminUid, nicht an der Config', () => {
  assert.match(rules.bugs['.read'], /meta\/adminUid/, 'Rules lesen die Datenbank als Wahrheit');
  const admin = readFileSync(join(ROOT, 'src/admin/admin.mjs'), 'utf8');
  assert.match(admin, /leseRolle/, 'Client fragt die Rolle ab');
  assert.match(admin, /abweichend/, 'Abweichung zwischen Config und Datenbank wird benannt');
});

test('Presence: nur eigener Eintrag schreibbar', () => {
  assert.match(rules.presence.$slot.$uid['.validate'], /auth\.uid === \$uid/);
});
