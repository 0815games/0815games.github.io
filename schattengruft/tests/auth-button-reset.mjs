// Regression: Der Auth-Submit-Button darf nach jeder Anmeldung nicht mehr
// auf "⏳ Siegel werden geprüft..." hängen bleiben.
//
// Fehlerbild: Charakter lädt im Dungeon, dann Rücksprung zum Login-Screen;
// der Button zeigt "⏳ Siegel werden geprüft", aber es passiert nichts weiter.
//
// Ursache: main.js setzt den Button-Text nur im onsubmit-Pfad. Der
// Erfolgs-Pfad und die 10-Min-AFK-Abmeldung (performAfkLogout) resetteten
// ihn nie – der Text blieb am Login-Screen hängen.
//
// Dieser Test prüft, dass ein zentraler Reset auf allen Login-Show-Pfaden
// aufgerufen wird.

import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const main = await readFile(new URL('../js/main.js', import.meta.url), 'utf8');
const session = await readFile(
  new URL('../js/systems/session-integration.js', import.meta.url), 'utf8'
);

/* ---------- 1. Ein zentraler Reset-Funktion existiert ---------- */

assert.ok(
  /function\s+resetAuthSubmit\s*\(\)\s*\{/.test(main),
  'main.js defineiert keine resetAuthSubmit()-Funktion, die den Button-Text ' +
    'und den disabled-Status wiederherstellt.'
);

/* ---------- 2. Erfolgs-Pfad: Reset nach erfolgreicher Anmeldung ---------- */

const submitStart = main.indexOf('el(\'auth-form\').onsubmit');
const submitBody = main.slice(submitStart, main.indexOf('}};', submitStart) + 3);

assert.ok(
  /openSlotScreen\(op\)\s*;\s*resetAuthSubmit\(\)/.test(submitBody),
  'Der Erfolgs-Pfad von onsubmit ruft resetAuthSubmit() nach openSlotScreen() ' +
    'nicht auf. Nach erfolgreichem Login bleibt der Button auf ' +
    '"⏳ Siegel werden geprüft" hängen.'
);

/* ---------- 3. Fehler-Pfad: Reset im catch ---------- */

assert.ok(
  /catch\(err\)\{if\(!isCurrent\(sid,op\)\)return;[\s\S]*?resetAuthSubmit\(\)/.test(submitBody),
  'Der Fehler-Pfad von onsubmit ruft resetAuthSubmit() nicht auf.'
);

/* ---------- 4. AFK-Abmeldung: Reset bevor Login-Screen zeigt ---------- */

const afkBody = main.slice(
  main.indexOf('async function performAfkLogout'),
  main.indexOf('async function performAfkLogout') + 700
);

assert.ok(
  /resetAuthSubmit\(\)\s*;\s*el\('login-screen'\)/.test(afkBody),
  'performAfkLogout() ruft resetAuthSubmit() vor dem Login-Screen-Show nicht ' +
    'auf. Nach der automatischen Abmeldung hängt der Button am "⏳"-Text.'
);

/* ---------- 5. Sitzungsübernahme: Reset ---------- */

assert.ok(
  /__sessionOverTaken\s*=\s*\(\)\s*=>\{[\s\S]*?resetAuthSubmit\(\)/.test(main),
  '__sessionOverTaken() ruft resetAuthSubmit() nicht auf.'
);

/* ---------- 6. session-integration: resetAuthButton setzt auch disabled ---------- */

assert.ok(
  /function\s+resetAuthButton\s*\(\)\s*\{[\s\S]*?button\.disabled=false/.test(session),
  'resetAuthButton() in session-integration.js setzt button.disabled=false ' +
    'nicht, der Button bleibt nach failedLogin gesperrt.'
);

console.log(
  'BESTANDEN: Der Auth-Button wird auf allen Login-Show-Pfaden zurückgesetzt. ' +
    'Kein Firebase-/Browser-Test.'
);
