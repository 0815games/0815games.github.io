// Patch-Werkzeug: check und bump. Prüft, schreibt nie (außer bump --apply).
//
// Warum es das gibt: Bei den Vorgängern lebte die Version an vier Stellen, die
// niemand gegeneinander prüfte, und ein offener Tab lief mit veraltetem Bündel
// weiter. Hier ist die Version eine Zahl an drei Stellen, und `check` vergleicht
// sie. `bump` zählt sie hoch — der Cache-Stempel wird abgeleitet, nicht gepflegt.
//
//   node tools/patch.mjs check              schnelle Strukturprüfung
//   node tools/patch.mjs check --suite      + volle Tests
//   node tools/patch.mjs bump 0.1.1         Trockenlauf
//   node tools/patch.mjs bump 0.1.1 --apply schreiben
import { readFileSync, writeFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

export const GAME_ROOT = dirname(fileURLToPath(import.meta.url)) + '/..';
const read = file => {
  // Eine fehlende Datei ist ein Befund, kein Absturz. Vorher hat ein reiner
  // readFileSync hier den ganzen Lauf mit ENOENT beendet — und in CI sah das
  // aus wie ein Testfehler, nicht wie ein vergessener Commit.
  try {
    return readFileSync(join(GAME_ROOT, file), 'utf8');
  } catch {
    fail('datei', `${file} fehlt`);
    return '';
  }
};
const problems = [];
const notes = [];

const fail = (area, message) => problems.push(`${area}: ${message}`);
const ok = message => notes.push(message);

const args = process.argv.slice(2);
const command = args[0] ?? 'check';
const suite = args.includes('--suite');
const apply = args.includes('--apply');

if (command === 'check') check();
else if (command === 'bump') bump(args[1]);
else {
  console.error(`Unbekannter Befehl: ${command}. Erlaubt: check, bump`);
  process.exit(2);
}

function check() {
  checkVersions();
  checkStructure();
  checkSecrets();
  checkRulesList();
  checkDocs();

  if (suite) {
    try {
      execFileSync('node', ['--test', 'tests/*.test.mjs'], { cwd: GAME_ROOT, stdio: 'inherit', shell: false });
      ok('Testsuite grün');
    } catch {
      fail('tests', 'Testsuite rot (siehe Ausgabe oben)');
    }
  }

  report();
}

function checkVersions() {
  const pkg = JSON.parse(read('package.json'));
  if (!/^\d+\.\d+\.\d+$/.test(pkg.version)) fail('version', `package.json: "${pkg.version}" ist keine X.Y.Z-Version`);
  if (read('Version').trim() !== pkg.version) fail('version', `Version-Datei (${read('Version').trim()}) ≠ package.json (${pkg.version})`);
  const build = JSON.parse(read('build.json'));
  if (build.version !== pkg.version) fail('version', `build.json (${build.version}) ≠ package.json (${pkg.version})`);
  if (!read('sw.js').includes(pkg.version)) fail('version', 'sw.js trägt nicht die aktuelle Version (Cache bleibt alt)');
  if (!read('index.html').includes(`manifest.webmanifest?v=${pkg.version}`)) fail('version', 'index.html fragt das Manifest ohne Version ab');
  // Die App selbst kennt ihre Version ebenfalls. Zwei Zahlen, ein Wert.
  if (!read('src/ui/app.mjs').includes(`'${pkg.version}'`)) fail('version', `src/ui/app.mjs kennt ${pkg.version} nicht`);
  if (!read('src/admin/admin.mjs').includes(`'${pkg.version}'`)) fail('version', `src/admin/admin.mjs kennt ${pkg.version} nicht`);
  if (problems.length === 0) ok(`Version ${pkg.version} an allen Stellen gleich`);
}

function checkStructure() {
  for (const required of ['index.html', 'admin.html', 'app.js', 'admin.js', 'app.css', 'manifest.webmanifest', 'sw.js', 'Version', 'build.json']) {
    if (!existsSync(join(GAME_ROOT, required))) fail('struktur', `${required} fehlt — Build laufen lassen?`);
  }
  for (const dir of ['src', 'shell', 'templates', 'tests', 'tools', 'firebase', 'docs']) {
    if (!existsSync(join(GAME_ROOT, dir))) fail('struktur', `${dir}/ fehlt`);
  }
  // Quelldateien dürfen nicht im Wurzelverzeichnis liegen (Auslieferungsinventar).
  for (const file of readdirSync(GAME_ROOT)) {
    if (file.endsWith('.mjs') && file !== 'build.mjs' && file !== 'entries.mjs') {
      fail('struktur', `${file} liegt in der Wurzel und wird mit ausgeliefert. Bitte nach src/ oder tools/ verschieben.`);
    }
  }
  ok('Struktur vollständig');
}

function rulesFromFile() {
  return JSON.parse(read('firebase/database.rules.json'));
}

function walk(dir) {
  return readdirSync(dir).flatMap(name => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

function checkSecrets() {
  for (const file of walk(join(GAME_ROOT, 'src'))) {
    const rel = relative(GAME_ROOT, file);
    const text = readFileSync(file, 'utf8');
    if (/AIza[0-9A-Za-z_-]{30,}/.test(text)) fail('geheimnis', `${rel} enthält einen eingebetteten API-Key`);
    if (/-----BEGIN [A-Z ]*PRIVATE KEY-----/.test(text)) fail('geheimnis', `${rel} enthält einen privaten Schlüssel`);
  }
  // Ein Firebase-WEB-Key ist öffentlich und gehört genau hierher: in die
  // Config-Datei, die der Browser lädt. Geprüft wird deshalb das Gegenteil:
  // dass er NICHT im Quelltext daneben liegt (dort wäre er eine zweite Wahrheit)
  // und dass keine echten Geheimnisse (Service-Account, private Keys) im Repo sind.
  const config = JSON.parse(read('firebase/config.json'));
  for (const key of ['apiKey', 'authDomain', 'databaseURL', 'projectId', 'appId']) {
    if (!config[key]) fail('config', `firebase/config.json: ${key} fehlt`);
  }
  if (config.databaseURL && !config.databaseURL.startsWith('https://')) fail('config', 'databaseURL muss eine https-URL sein');
  if (!/^[a-z0-9-]+$/.test(config.projectId ?? '')) fail('config', `projectId "${config.projectId}" sieht nicht wie eine Firebase-Projekt-ID aus`);
  if (config.adminUid && /^AUSSTEHEND/.test(config.adminUid)) {
    // Kein Fehler, aber eine offene Aufgabe: ohne UID kann niemand verwalten.
    console.log('  ! adminUid ist noch ein Platzhalter — Verwaltung bleibt zu, bis sie gesetzt ist.');
  }
  for (const file of [...walk(join(GAME_ROOT, 'src')).map(path => relative(GAME_ROOT, path)), 'index.html', 'admin.html', 'app.js']) {
    try {
      const text = readFileSync(join(GAME_ROOT, file), 'utf8');
      if (/AIza[0-9A-Za-z_-]{30,}/.test(text)) fail('config', `${file} enthält den Key zusätzlich — er gehört nur in firebase/config.json`);
    } catch { /* Datei gibt es ggf. nicht */ }
  }
  if (!existsSync(join(GAME_ROOT, 'firebase/database.rules.json'))) fail('config', 'firebase/database.rules.json fehlt');
  // Der Einzeiler ist die Fassung zum Einfügen in die Firebase-Console. Er muss
  // inhaltlich identisch sein — sonst veröffentlicht jemand andere Regeln als
  // die getesteten.
  const oneline = 'firebase/database.rules.oneline.json';
  if (!existsSync(join(GAME_ROOT, oneline))) fail('config', `${oneline} fehlt (Fassung zum Einfügen)`);
  else if (JSON.stringify(JSON.parse(read(oneline))) !== JSON.stringify(rulesFromFile())) fail('config', `${oneline} weicht von database.rules.json ab`);
  ok('Config vollständig, keine echten Geheimnisse im Repo');
}

function checkRulesList() {
  // Die Listen in den Rules und im Client müssen gleich sein. Sonst schreibt
  // der Client etwas, das die Rules ablehnen — und niemand merkt es bis live.
  const rules = JSON.parse(read('firebase/database.rules.json'));
  const rulesSpots = rules.rules.notice.$slot.$spotId['.validate'];
  const client = read('src/network/network.mjs');
  for (const spot of ['brunnen', 'schule', 'wasserwerk', 'dach', 'tor']) {
    if (!rulesSpots.includes(spot)) fail('rules', `Ort ${spot} fehlt in den Rules`);
    if (!client.includes(`'${spot}'`)) fail('rules', `Ort ${spot} fehlt im Client`);
  }
  for (const kind of ['provisorium', 'instandsetzung', 'instandbesetzung']) {
    if (!rulesSpots.includes(kind)) fail('rules', `Art ${kind} fehlt in den Rules`);
    if (!client.includes(`'${kind}'`)) fail('rules', `Art ${kind} fehlt im Client`);
  }
  ok('Rules und Client kennen dieselben Listen');
}

function checkDocs() {
  for (const doc of ['README.md', 'docs/change.log', 'docs/FIREBASE-SETUP.md']) {
    if (!existsSync(join(GAME_ROOT, doc))) fail('doku', `${doc} fehlt`);
  }
  // Jede Version im Changelog braucht einen Eintrag mit Datum.
  const log = read('docs/change.log');
  const pkg = JSON.parse(read('package.json'));
  if (!log.includes(pkg.version)) fail('doku', `docs/change.log hat keinen Eintrag für ${pkg.version}`);
  ok('Dokumentation vorhanden');
}

function bump(target) {
  const pkg = JSON.parse(read('package.json'));
  const next = target ?? bumpPatch(pkg.version);
  if (!/^\d+\.\d+\.\d+$/.test(next)) {
    console.error(`Ungültige Zielversion: ${next} (erwartet X.Y.Z)`);
    process.exit(2);
  }
  console.log(`[patch] ${pkg.version} -> ${next}${apply ? '' : ' (Trockenlauf; --apply schreibt)'}`);
  if (!apply) return;

  pkg.version = next;
  writeFileSync(join(GAME_ROOT, 'package.json'), JSON.stringify(pkg, null, 2) + '\n');
  writeFileSync(join(GAME_ROOT, 'Version'), next + '\n');
  writeFileSync(join(GAME_ROOT, 'src/ui/app.mjs'), read('src/ui/app.mjs').replace(/const VERSION = '[^']+';/, `const VERSION = '${next}';`));
  writeFileSync(join(GAME_ROOT, 'src/admin/admin.mjs'), read('src/admin/admin.mjs').replace(/const VERSION = '[^']+';/, `const VERSION = '${next}';`));
  console.log('[patch] package.json, Version, src/ui/app.mjs, src/admin/admin.mjs geschrieben.');
  console.log('[patch] Jetzt build.mjs laufen lassen — build.json, sw.js und index.html folgen daraus.');
  console.log('[patch] Dann docs/change.log ergänzen und `check` erneut starten.');
}

function bumpPatch(version) {
  const [major, minor, patch] = version.split('.').map(Number);
  return `${major}.${minor}.${patch + 1}`;
}

function report() {
  for (const note of notes) console.log(`  ✓ ${note}`);
  if (problems.length === 0) {
    console.log(`\n[patch] OK — ${notes.length} Bereiche geprüft.`);
    return;
  }
  console.error('\n[patch] FEHLER:');
  for (const problem of problems) console.error(`  ✗ ${problem}`);
  process.exit(1);
}
