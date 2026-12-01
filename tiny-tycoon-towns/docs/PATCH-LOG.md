# Tiny Tycoon Towns: Patch-Log

Einstiegspunkt für künftige Änderungen. Vorher lesen, danach fortschreiben. Der Ablauf
steht in [`PATCH-ABLAUF.md`](PATCH-ABLAUF.md), die Regeln in [`../AGENTS.md`](../AGENTS.md).
Kennungen `TTT-NNNN`, fortlaufend. Commits und PRs werden nur nach dem tatsächlichen
Ereignis ergänzt.

## TTT-0001 – Spielplan und spielbarer Vertical Slice

- Zeit / Quelle: Sitzung 2026-11-24 (UTC). Commit-Zeit aus Git.
- Block / Ziel: Nutzerwunsch: Spielplan als `docs/GAME_PLAN.md` speichern, einen passenden
  Ordner anlegen und mit dem Spiel beginnen. Umsetzung als statisches Browserspiel ohne
  Build, passend zur Struktur des Repos (GitHub Pages). Abweichung vom Plan: kein
  Vite/TypeScript/Pixi im ersten Schritt.
- Branch / Basis: `arena/7efbfaa5-0815games-github-io`, Basis `ee9daa4` (`main`).
- Änderungen / Dateien: `docs/GAME_PLAN.md` (Plan, unverändert übernommen), `data/*.json`
  (Balance), `src/domain/*.js` (Regeln), `src/main.js` (Oberfläche), `index.html`,
  `style.css`, `favicon.svg`, `tests/domain.test.mjs`, `README.md`.
- Prüfungen:
  - `node --test tests/domain.test.mjs`: 31 Tests, 31 pass, 0 fail, Exit 0 (Unit).
  - Browser-Prüfung: in dieser Sitzung nicht durchgeführt. Der Stand ist nur über
    Syntaxprüfung und Domain-Tests belegt.
- Git / PR / Veröffentlichung: Commit `3399cef` (Vorgänger-HEAD im Branch, vor dieser
  Sitzung). Ob er auf GitHub liegt, ist nicht geprüft. Kein PR. Nicht veröffentlicht.
- Offen / nächster Schritt: Cloud-Speicher (siehe TTT-0002).

## TTT-0002 – Konto (E-Mail), Cloud-Speicher, Regeln und Patch-Werkzeug

- Zeit / Quelle: Sitzung 2026-11-24 (UTC). Betreiber-Angaben zu Firebase: Realtime
  Database im Sperrmodus in `europe-west1`, E-Mail-Anmeldung aktiviert.
- Block / Ziel: Nutzerwunsch: Firebase anbinden (Konfiguration vom Betreiber), E-Mail-
  Registrierung und Anmeldung, Speicher als Web-App. Zusätzlich: Firebase-Regeln in einer
  Datei mit Link zum Veröffentlichen und den Patch-Ablauf von IronPath übernehmen.
  Abweichung vom Plan: Der Plan sieht Firestore vor, der Betreiber hat Realtime Database
  angelegt. Umgesetzt wurde RTDB.
- Branch / Basis: wie TTT-0001.
- Änderungen / Dateien:
  - `src/firebase-config.js` (öffentliche Web-Konfiguration)
  - `src/cloud.js` (Anmeldung, Laden, Speichern, Löschen, Fehlertexte)
  - `src/main.js` (Anmelde-Dialog, Laden nach Anmeldung, Speicherung lokal alle 5 s und
    in der Cloud höchstens alle 60 s, Abmelden, Feldnotizen, Stadt-Reset auch in der Cloud)
  - `src/domain/engine.js` (`hydrateTown`: RTDB verwirft leere Objekte, die werden
    beim Laden wiederhergestellt)
  - `firebase/database.rules.json`, `firebase.json`, `.firebaserc`
  - `scripts/check-rules.mjs` (Regelprüfung, Dry-Run gegen Live-Export)
  - `scripts/patch.mjs` (`check`, `bump`), `src/patch-notes.mjs` (Feldnotizen DE/EN)
  - `tests/hydrate.test.mjs`, `tests/rules.test.mjs`, `tests/patch-notes.test.mjs`,
    `tests/patch-tooling.test.mjs`
  - `package.json`, `release-version.json` (Welle `20261124-konto1`), `AGENTS.md`,
    `docs/PATCH-ABLAUF.md`, `docs/PATCH-BLOECKE.md`, `docs/FIREBASE.md`,
    `docs/patch-log-vorlage.md`, Cache-Welle (`?v=`) in `index.html` und `src/`.
- Prüfungen (lokal, Node 22.22.3):
  - `node --test tests/*.test.mjs`: 42 Tests, 42 pass, 0 fail, Exit 0 (Unit).
  - `npm run check:suite`: Exit 0, alle Blöcke grün (stempel, struktur, patchlog,
    geheimnisse, regeln, verträge+tests).
  - `node scripts/check-rules.mjs`: Regeln: OK.
  - Vorher rot und behoben: `scripts/patch.mjs` hatte ein `await` in einer nicht-async
    Funktion (Syntaxfehler), und der Geheimnis-Scan fand sich selbst. Suchmuster sind
    jetzt so geschrieben, dass der Text sie nicht wörtlich enthält. Der Scanner wurde
    mit einer Testzeile erneut geprüft.
  - Grenzen: Keine Verbindung zu Firebase aus der Sandbox möglich (nur GitHub, npm,
    PyPI erreichbar). Die Anmeldung und der Speicher sind **nicht** gegen das echte Projekt
    getestet. Kein Emulator (Java fehlt). Die Regeln sind nicht ausgeführt, nur geprüft.
- Git / PR / Veröffentlichung: Commit siehe Ereignis-Nachtrag unten. Kein PR. Nicht
  veröffentlicht. Die Regeln wurden nicht in Firebase eingespielt.
- Abweichung, offen: `scripts/patch.mjs` (180 Zeilen) und `scripts/check-rules.mjs`
  (112 Zeilen) sind eigene Umsetzungen nach dem Muster von IronPath
  (`IronPath/scripts/patch.mjs` 617 Zeilen, `rules-publish-dry-run.mjs` 132 Zeilen).
  Sie sind nicht identisch. Der Nutzer will den Ablauf „genau so“. Die Angleichung ist
  nicht erledigt.
- Offen / nächster Schritt:
  1. Betreiber: Regeln nach `docs/FIREBASE.md` veröffentlichen (Backup, Dry-Run, Konsole).
  2. Betreiber: Autorisierte Domains prüfen (`0815games.github.io`).
  3. Agent oder Betreiber: Anmeldung auf einem Gerät prüfen, Ergebnis als Nachtrag.
  4. Emulator-Tests einrichten, sobald Java verfügbar ist.

### Ereignis-Nachtrag zu TTT-0002

- Commit: lokaler Checkpoint-Commit auf `arena/7efbfaa5-0815games-github-io` (Hash siehe
  `git log -1`, wird nach dem Commit nicht im Log selbst eingetragen).
- Push, PR, Regelveröffentlichung: nicht erfolgt.

## TTT-0003 – Patch-Werkzeug nach IronPath-Muster nachgebaut (Welle `20261124-konto1`)

- Zeit / Quelle: Sitzung 2026-11-24 (UTC). Vorlage: `IronPath/scripts/patch.mjs` (617 Zeilen)
  und `IronPath/scripts/rules-publish-dry-run.mjs` (132 Zeilen), nur gelesen.
- Block / Ziel: Nutzerwunsch: Den IronPath-Ablauf „passend für dieses Projekt“ nachbauen.
  Gleiche Gliederung, gleiche Befehle (`check`, `check --fast`, `check --suite`, `bump`,
  Regel-Dry-Run), gleiche Prüfblöcke. Anker, Pfade und Kennungen sind die dieses Projekts.
  Bewusste Unterschiede:
  - Kennungen `TTT-NNNN` statt `IPL-NNNN`, Log-Archiv gleich (`docs/PATCH-LOG-ARCHIV.md`, 20 Einträge).
  - Keine Emulator-Suite wie bei IronPath (Java fehlt hier). Die Regeln bekommen dafür eine
    Sperrmodus-Prüfung im Dry-Run.
  - Die Regeldatei bleibt reines JSON, ohne Kommentare und ohne eingebetteten Link. Der
    Publish-Link steht in `docs/FIREBASE.md`, gleich wie bei IronPath, wo die Regel-JSONs
    ebenfalls keine Kommentare haben.
  - Anker: `release-version.json` (`build`), `index.html` (`ttt-build`-Meta und `build-stamp`),
    `src/main.js` (`BUILD`), `src/patch-notes.mjs` (`RELEASED_PATCHES[0].build`).
- Branch / Basis: `arena/7efbfaa5-0815games-github-io`, Basis `ee9daa4`. `origin/main` steht
  inzwischen bei `aa6bfb9`. Der Vergleich der Geheimnisse läuft gegen den Abzweigpunkt, nicht
  gegen die bewegliche Spitze von `main`.
- Änderungen / Dateien:
  - `scripts/patch.mjs` (neu, Nachbau), `scripts/rules-publish-dry-run.mjs` (neu, Nachbau mit
    Sperrmodus-Prüfung); `scripts/check-rules.mjs` entfernt.
  - `.github/workflows/tiny-tycoon-towns-patch.yml` (neu): `npm run check:suite` und
    `npm run rules:check` bei Änderungen unter `tiny-tycoon-towns/**`.
  - `release-version.json` (Schlüssel `build`), `index.html` (Meta und Build-Stempel),
    `src/main.js` (`BUILD`-Konstante), `src/patch-notes.mjs` (`token` → `build`), `style.css`.
  - `tests/patch-tooling.test.mjs` (2 Tests dazu: Bump auf einer Kopie, Bissfestigkeit).
  - `tests/rules.test.mjs` (Import umgestellt), `tests/patch-notes.test.mjs` (`build`).
  - `package.json` (`rules:check` zeigt auf den Dry-Run), `AGENTS.md`, `docs/PATCH-ABLAUF.md`,
    `docs/FIREBASE.md`.
- Fehler, die beim Nachbau gefunden und behoben wurden:
  1. `scripts/patch.mjs`: `await` in einer nicht-async Funktion (Syntaxfehler, Exit 1).
  2. Geheimnis-Scan: Suchmuster standen wörtlich im Werkzeug, der Scan fand sich selbst.
  3. Geheimnis-Scan: Ausgabe des Diffs über 1 MB ließ `execFileSync` abbrechen. Die Prüfung
     meldete dann „kein Diff“ statt zu prüfen. `maxBuffer` auf 512 MB gesetzt.
  4. Geheimnis-Scan lief gegen die bewegliche Spitze `origin/main`. Dateien, die `main` seit der
     Abzweigung entfernt hat, erschienen als neu. Jetzt Abzweigpunkt (`git merge-base`).
  5. Bump-Test prüfte den Anker zu früh: Die Feldnotizen-Zeile ist absichtlich erst nach dem
     neuen Eintrag grün. Der Test bildet das jetzt ab.
- Prüfungen (lokal, Node 22.22.3):
  - `npm test`: 44 Tests, 44 pass, 0 fail, Exit 0 (Unit, Vertrag, Werkzeug, Kopie-Bump).
  - `npm run check:suite`: Exit 0, „Kein Fehler, 1 Hinweis“ (der Hinweis: unkommittierte Änderungen).
  - Bump-Probe auf einer Kopie (`20261201-probe1`): Alle 5 Anker wandern; bleibt nur die
    Feldnotizen-Zeile zurück, schlägt die Prüfung korrekt fehl, bis der neue Eintrag steht.
  - `npm run rules:check` (ohne Export): „Regeln: OK“, Exit 0. Mit ungültiger Datei: Exit 2.
  - Nicht geprüft: die Workflow-Datei auf GitHub (sie ist nur als YAML-Struktur gesichtet, Lauf steht aus).
    Der Live-Vergleich der Regeln (`rules:check -- <export>`) ist nicht gelaufen, weil kein Export vorliegt.
  - Grenzen: Die Regeln sind nicht im Emulator getestet. Die Anmeldung ist nicht auf einem
    Gerät geprüft. Die Sandbox erreicht Firebase nicht.
- Git / PR / Veröffentlichung: Commit `c5ddda63` auf `arena/7efbfaa5-0815games-github-io` (lokal,
  Push und PR siehe Nachtrag). Nicht veröffentlicht. Die Abweichung „eigene Werkzeuge“ aus
  TTT-0002 ist damit behoben.
- Offen / nächster Schritt:
  1. Betreiber: Regeln veröffentlichen (`docs/FIREBASE.md`, Schritte 1 bis 5).
  2. Betreiber: Autorisierte Domains in Firebase Auth prüfen.
  3. Anmeldung auf einem Gerät prüfen, Ergebnis als Nachtrag.
  4. Entscheidung Standort RTDB (`europe-west1` angelegt, ADR-005 nannte Frankfurt).
  5. Emulator-Tests für die Regeln einrichten, sobald Java verfügbar ist.

### Ereignis-Nachtrag zu TTT-0003

- Commit: `c5ddda63` (siehe oben), lokal angelegt.
- Push: `git push origin arena/7efbfaa5-0815games-github-io` ausgeführt, Ausgabe
  `3399cef9..c5ddda63` (Fast-forward, Exit 0). Branch auf GitHub zeigt `c5ddda63`.
- PR: nicht erstellt. Veröffentlichung der Regeln: nicht erfolgt.
- CI-Lauf des neuen Workflows: noch nicht beobachtet.

## TTT-0004 – Branch mit `main` abgeglichen, veraltete Ordner entfernt (Welle `20261124-konto1`)

- Zeit / Quelle: Sitzung 2026-11-24 (UTC). Git-Stand vor und nach dem Merge.
- Block / Ziel: Nutzerfrage: „Was suchen wir im Verzeichnis `ufo/`?“ Antwort: Der Ordner
  gehört zu einem Spiel, das `main` in `d058e038` („UFO-Jagd und Neon Pong entfernt“) gelöscht
  hat. Der Branch trug ihn noch aus seiner Basis `ee9daa4`. Dort kamen die Geheimnis-Funde aus
  TTT-0003 her (Google-API-Schlüssel in alten Backup-Dateien). Ebenso fehlte `vendetta/`.
- Branch / Basis: `arena/7efbfaa5-0815games-github-io`. Basis war `ee9daa4`, `origin/main` jetzt `e4e2cb9e`.
- Änderungen: `git merge origin/main` (kein Rebase, keine Umschreibung der Historie). Merge-Commit
  `3fe9ed27`. Entfernt wurden durch den Merge `ufo/` (111 Dateien) und `vendetta/`. Unsere Dateien
  unter `tiny-tycoon-towns/` und `.github/workflows/tiny-tycoon-towns-patch.yml` waren von `main` nicht berührt.
- Prüfungen (lokal, Node 22.22.3):
  - `npm run check:suite`: Exit 0, „Kein Fehler, 0 Hinweis(e)“.
  - Geheimnisse: 4765 neue Zeilen gegen den Abzweigpunkt `e4e2cb9e` geprüft, kein Muster.
  - `npm test`: 44 pass, 0 fail (über die Suite belegt).
  - `npm run rules:check`: Regeln OK, Exit 0.
- Git / PR / Veröffentlichung: Push siehe Nachtrag. Kein PR. Nicht veröffentlicht.
- Offen: wie in TTT-0003 (Regeln veröffentlichen, Domains prüfen, Gerätetest, Standort, Emulator).

### Ereignis-Nachtrag zu TTT-0004

- Push: `git push origin arena/7efbfaa5-0815games-github-io`, Ausgabe `2efc81ce..82f7e906` (Fast-forward, Exit 0).
- PR: nicht erstellt.

## TTT-0005 – „Stadt wird geladen …“ hängt nicht mehr (Welle `20261124-konto2`)

- Zeit / Quelle: Sitzung 2026-11-24 (UTC). Meldung des Betreibers: Spiel startet, Erstellen und Anmelden
  funktionieren, danach bleibt der Bildschirm auf „Stadt wird geladen …“.
- Ursache (aus dem Code, nicht im Live-Projekt belegt): `onUser` wartete ohne Zeitlimit auf
  `cloud.loadTown`. Antwortete die Realtime Database nicht, blieb die Anzeige stehen, und der lokale
  Stand war nicht spielbar. Fehler beim Anzeigen wurden nur in der Konsole sichtbar.
- Änderungen:
  - `src/async-util.js` (neu): `withTimeout`, getestet mit `tests/async-util.test.mjs` (3 Tests).
  - `src/main.js`: Cloud-Lesen mit 10 s Zeitlimit. Ohne Antwort mit lokalem Stand weiterspielen,
    Speichern in die Cloud erst nach erfolgreichem Lesen (kein Überschreiben neuerer Stände).
    Ohne lokalen Stand: Meldung mit Grund und Knopf „Erneut versuchen“. Im Hintergrund wird die Cloud
    erneut gelesen; ein neuerer Cloud-Stand gewinnt. Fehler beim Anzeigen werden sichtbar.
    Unbehandelte Fehler erscheinen als Hinweis.
  - `src/cloud.js`: `onConnected` (`.info/connected`) für die Verbindungsanzeige.
  - Cache-Welle `20261124-konto2` (`bump --apply`), Feldnotizen-Eintrag ergänzt.
- Prüfungen (lokal, Node 22.22.3):
  - `npm test`: 47 Tests, 47 pass, 0 fail.
  - `npm run check:suite`: Exit 0.
  - Oberflächentest in jsdom (ad hoc, nicht im Repo): echte `index.html` und `src/main.js` mit
    `cloud.js`, Firebase-Module durch Stubs ersetzt.
    - Lesen hängt, kein lokaler Stand: nach 10 s Meldung „Zeitlimit“ und Knopf „Erneut versuchen“.
    - Lesen hängt, lokaler Stand vorhanden: Spiel läuft mit 100 Feldern weiter.
    - Lesen liefert nichts: Gründungsdialog erscheint, keine Fehler.
  - Rundlauf-Test Domäne (ad hoc): Stand mit Gebäuden und Verkaufsschalter durch RTDB-ähnliches
    Entfernen leerer Werte und `hydrateTown` ergibt 0 Abweichungen.
  - Grenzen: Die Stubs ersetzen Firebase. Ein echter Browser und das Live-Projekt sind nicht geprüft.
    Ob die Regeln im Live-Projekt veröffentlicht sind, ist nicht bekannt.
- Git / PR / Veröffentlichung: siehe Nachtrag. Nicht gemergt, nicht veröffentlicht.
- Offen: Regeln veröffentlichen (`docs/FIREBASE.md`), Domains prüfen, Test im echten Browser.

## TTT-0006 – Welt, Anmeldung, Versions-Gate, Tutorial (Welle `20261124-welt1`)

- Zeit / Quelle: Sitzung 2026-11-24 (UTC). Auftrag des Betreibers: Kachel-Optik ersetzen durch eine große,
  animierte Spielwelt; Anmeldung als erster Bildschirm; IronPath-Patch-Logik übernehmen; Pinch-Zoom am Handy;
  Abmelden mit Rückfrage; keine doppelte Anmeldung; Tutorial einmal pro Konto mit Hilfe-Übersicht; Neuerungen
  nach einem Update.
- Änderungen (Commits auf `arena/28851d80-0815games-github-io` bzw. `arena/4f82f7fb-0815games-github-io`):
  - PR #393 gemergt (`b5870ea1`): Canvas-Weltansicht (`src/world/`), Anmeldung mit animierter Insel
    (`src/world/login-scene.js`), Versions-Gate aus IronPath (`src/version-check.mjs`, `src/version-ui.mjs`,
    `src/bounded-json.mjs`), `release-version.json` im Format 1, ADR `docs/ADR-world-rendering.md`,
    `docs/ADR-update-gate.md`.
  - `5df987c`: Pinch-Zoom (zwei Finger) in `src/world/board.js`; Rückfrage beim Abmelden; Sperre gegen doppelte
    Anmeldung im selben Browser über `BroadcastChannel` (`ttt-session`).
  - `cc50336`: Tutorial (8 Schritte, `src/tutorial.js`), Fortschritt als `town.tutorialStep` mit dem Konto
    gespeichert, Aktion `setTutorialStep` in `src/domain/engine.js`; Hilfe-Button mit Übersicht aller Regeln.
  - `4a45967`: Cache-Welle `20261124-welt1` (`bump --apply`, 14 Dateien, 5 Anker); Neuerungen-Dialog einmal
    pro Browser und Version (`ttt:notes-seen`), danach das Tutorial; Feldnotizen-Eintrag DE/EN.
- Prüfungen (lokal, Node 22.22.3):
  - `node --test tests/*.test.mjs`: 57 Tests, 57 pass, 0 fail (neu: `version-check`, `tutorial`).
  - `node scripts/patch.mjs check --fast`: kein Fehler, Hinweise zu Branch und flachem Klon.
  - Oberflächenlauf in jsdom (ad hoc, nicht im Repo, Stand vor `4a45967`): Anmeldebildschirm sichtbar,
    Spiel nach Anmeldung klickbar, Auswahl per Klick und Pfeiltaste, keine Fehler.
- Grenzen, nicht geprüft:
  - Kein echter Browser. Pinch-Zoom, Anmeldung am Handy, Tutorial-Hervorhebung und Neuerungen-Dialog sind nur
    im Code und in Tests belegt, nicht gesehen.
  - Der Harness für den Oberflächenlauf ist nach dieser Sitzung nicht mehr vorhanden.
  - Anmeldung über Geräte hinweg (IronPath-Sitzungssperre in der Datenbank) fehlt. Dafür braucht es
    Datenbankregeln und eine Veröffentlichung.
  - Offline-Start wird vom Versions-Gate blockiert, wie bei IronPath. Entscheidung offen.
  - Regeln sind nicht veröffentlicht; ob sie im Live-Projekt liegen, ist unbekannt.
- Veröffentlichung: Code liegt auf dem Branch, nicht auf `main`. Kein Merge ohne Freigabe.
- Offen: Browser-Test der neuen Welle, Entscheidung zum Offline-Start, Regeln veröffentlichen
  (`docs/FIREBASE.md`), geräteübergreifende Sitzungssperre.

### Nachtrag TTT-0006 (vor Merge, Welle `20261124-welt1` unverändert)

- Zeit / Quelle: Sitzung 2026-11-24 (UTC). Auftrag des Betreibers: kein Offline-Start, Datenbankregeln
  bereitstellen, IronPath-Verweise aus den Spieltexten entfernen.
- Änderungen (Commit 304d798):
  - `src/main.js`: Ist der Cloud-Stand nicht lesbar, bleibt das Spiel gesperrt (Wiederholen-Knopf). Der
    lokale Stand wird nicht mehr gespielt, bleibt aber als Sicherung erhalten.
  - `src/patch-notes.mjs`, `index.html`, `style.css`, Kommentare: Verweise auf IronPath entfernt, die
    Spieltexte nennen IronPath nicht mehr.
  - Regeln (`firebase/database.rules.json`) unverändert. Geprüft: alle Felder des Spielstands sind erlaubt.
- Prüfungen: 57 Tests grün, `check --fast` ohne Fehler, `rules:check` ohne Live-Export: Struktur OK.
- Offen: Regeln in der Konsole oder per CLI veröffentlichen (`docs/FIREBASE.md`, Schritte 1 bis 5).

## TTT-0007 – Anmeldung über alle Geräte nur einmal (Welle `20261124-sitz1`)

- Zeit / Quelle: Sitzung 2026-11-24 (UTC). Auftrag des Betreibers: Doppelanmeldung auch über verschiedene
  Browser und Geräte verhindern, und die Regel dafür in den Firebase-Regeln absichern.
- Änderungen (Commit d8fd459):
  - `firebase/database.rules.json`: neuer Pfad `sessions/{uid}` (nur Inhaber, Felder `id` und `at`, unbekannte
    Felder abgewiesen).
  - `src/cloud.js`: `claimSession` (Transaktion, Ablauf nach 120 s ohne Herzschlag), `releaseSession`,
    `watchSession`.
  - `src/main.js`: Herzschlag alle 30 s. Ein zweites Fenster bekommt „Hier übernehmen“. Das bisherige Fenster
    speichert nichts mehr und bietet selbst „Hier übernehmen“ an. Kennung pro Tab in `sessionStorage`,
    damit Neuladen nicht sperrt. Der Browser-Kanal aus TTT-0006 ist ersetzt.
  - `scripts/rules-publish-dry-run.mjs`: kennt `sessions/{uid}` und prüft die Eigentümerregeln.
  - Welle `20261124-sitz1` (bump --apply, 14 Dateien), Neuerungen-Eintrag DE/EN, Hilfe-Text angepasst.
  - `docs/FIREBASE.md`: Hinweis, dass die Regeln vor der Welle veröffentlicht werden müssen.
- Prüfungen: 58 Tests grün. `rules:check` ohne Live-Export: OK, Struktur. `check --fast` ohne Fehler.
- Grenzen, nicht geprüft: kein echter Browser, kein Test über zwei Geräte. Die Sperre hängt an den
  Gerätezeiten (Zeitstempel vom Client). Eine Abweichung von mehreren Minuten kann die Sperre verkürzen.
- Vor dem Merge: Regeln in Firebase veröffentlichen. Ohne Regeln schlägt die Anmeldung fehl.

### Nachtrag TTT-0007 – App-Icon (vor Merge, Welle `20261124-sitz1`)

- Zeit / Quelle: Sitzung 2026-11-24 (UTC). Auftrag: sauberes Icon für iOS und andere Geräte, statt Haus-Symbol.
- Änderungen: `icons/` (Apple-Touch-Icon 180, 192, 512, Favicon 32, undurchsichtig), `manifest.webmanifest`,
  Icon- und Manifest-Verweise plus Apple-Web-App-Angaben in `index.html`. Das Quellbild (1024 px, 1,7 MB)
  liegt nicht im Repo.
- Prüfungen: 58 Tests grün, `check --fast` ohne Fehler. Auf dem iPhone noch nicht gesehen.

### Nachtrag TTT-0007 – Logo und Intro (vor Merge, Welle `20261124-sitz1`)

- Auftrag: Logo auf der Anmeldeseite und ein Intro (Animation), das bisher fehlte.
- Änderungen: `icons/logo.png` (512 px, Emblem ohne Schrift, Titel als Text), Intro in `index.html`
  (`#auth-intro`) und `style.css` (Keyframes, Reduce-Motion-Fallback), `playIntro()` in `src/main.js`
  (einmal pro Seitenaufruf, Klick oder Taste überspringt, ca. 3,6 s). Logo in der Anmeldekarte.
- Prüfungen: 58 Tests grün, `check --fast` ohne Fehler. Auf dem Bildschirm noch nicht gesehen.

### TTT-0008 – Fehler Hilfe und Tutorial (Welle `20261124-sitz2`)

- Befund: Nach dem Merge von #395 brach der Start mit `ReferenceError: showHelp is not defined` ab. Dadurch
  fehlten auch Intro und Anmeldung. Ursache: Beim Umbau der Sitzungssperre (TTT-0007) wurde ein zu großer
  Textblock ersetzt, in dem `showHelp`, `showTutorialStep` und `endTutorial` standen. Die Funktionen waren
  danach nicht mehr definiert.
- Behebung: Die drei Funktionen neu geschrieben. Tutorial-Fortschritt wird wieder über `setTutorialStep`
  gespeichert (der Import war vorhanden, der Aufruf fehlte).
- Prüfung: eslint `no-undef` über `src/` ohne Befund (vorher 4). 58 Tests grün. `check --fast` ohne Fehler.
- Lehre: Vor dem Merge alle Funktionsaufrufe mit `no-undef` prüfen. Das deckt diesen Fehler sofort auf.
- Im Browser noch nicht getestet. Offen für den Betreiber: Test auf dem Handy (Intro, Hilfe, Tutorial).

### TTT-0009 – Neues Logo (Welle `20261124-sitz3`)

- Auftrag: das bisherige Logo (eckiger Block) ersetzen. Gewünscht: Stadt im Hintergrund, Spielname darüber.
- Änderungen: `icons/logo.png` (640 px, abgerundetes Wappen, Stadtbild, Name „TINY TYCOON / TOWNS“ in DejaVu Sans Bold,
  erzeugt mit ImageMagick). Intro zeigt Logo und Untertitel, der Titel steht nicht mehr doppelt. Quelldateien
  nicht im Repo.
- Prüfungen: 58 Tests grün, `check` ohne Fehler, lint `no-undef` ohne Befund. Auf dem Bildschirm noch nicht gesehen.

### TTT-0010 – Logo ohne Kasten (Welle `20261124-sitz4`)

- Auftrag: kein eckiger Block mehr. Das Logo soll frei stehen und sich ins Bild einfügen.
- Änderungen: `icons/logo.png` (transparent, freigestellte Stadt mit Name darüber), `icons/town.png` (nur die Stadt,
  für die kleine Anmeldekarte). Quelldateien nicht im Repo.
- Prüfungen: 58 Tests grün, `check` ohne Fehler, lint `no-undef` ohne Befund.

### TTT-0011 – Oberfläche: Werte auf der Karte, Menü (Welle `20261124-sitz5`)

- Auftrag: Die Knöpfe oben stören. Ressourcen sollen als Anzeige auf der Karte stehen.
- Änderungen: Münzen, Stadtlevel und Stadtname schweben als Pillen auf dem Spielfeld. Hilfe, Feldnotizen,
  Neu beginnen und Abmelden liegen im Menü oben rechts (`#menu-btn`, `#menu-list`). Die Hilfe-Markierung im Tutorial
  zeigt jetzt auf das Menü.
- Prüfungen: 58 Tests grün, `check` ohne Fehler, lint `no-undef` ohne Befund. Im Browser noch nicht geprüft.

### TTT-0012 – Vollbild-Karte, Feld-Popup, Lager-Dialog (Welle `20261124-sitz6`)

- Auftrag: Karte füllt den Bildschirm. Lager und Geld raus aus der Karte. Nach dem Feldklick ein kleines Fenster mit
  durchblätterbaren Bauoptionen.
- Änderungen: Karte füllt den Container (`board.js` nutzt die volle Höhe). Feld-Popup (`#panel`, unten mittig) mit
  ‹ › für die Bauoptionen und ✕ zum Schließen, Escape schließt es. Lager, Münzen und Händler im Dialog `#stock-sheet`,
  geöffnet über `#stock-btn` (unten links). Tutorial-Ziele angepasst.
- Prüfungen: 58 Tests grün, `check` ohne Fehler, lint `no-undef` ohne Befund, alle statischen IDs in `main.js` vorhanden.
- Im Browser noch nicht geprüft. Offen: Verhalten auf schmalen Bildschirmen, Lesbarkeit der Pillen über der Karte.

### TTT-0013 – Betreiber-Bereich (Welle `20261124-sitz7`)

- Auftrag: Admin-Panel zum Kontrollieren des Spiels. Einbindung über die Anmeldeseite, eigene Anmeldemaske, Rechte
  nur für die angegebene UID. Optik wie das Spiel.
- Änderungen: `admin.html` und `src/admin.js` (Anmeldung, Spielerliste, Stadt-Editor: Stadt, Lager und Verkauf,
  Zeit vorspulen, Händler-Angebote, Gebäude je Feld, Speichern, Stadt löschen). `src/cloud.js`: `isAdmin`, `listSaves`.
  Login-Seite: Link „Betreiber-Anmeldung“. Regeln: `admins/{uid}` und Admin-Lese- und Schreibrechte auf `saves`.
- Regel-Trockenlauf kennt `admins`. Tests für Eigentümerprüfung von `admins` ergänzt. 59 Tests grün.
- Vor der Nutzung: Regeln veröffentlichen und den `admins`-Eintrag anlegen (siehe `docs/FIREBASE.md`).
- Im Browser noch nicht geprüft.

### TTT-0014 – Fenster per Klick daneben schließen (Welle `20261124-sitz9`)

- Auftrag: Lager und Geld und alle anderen Fenster sollen sich per Klick daneben schließen lassen.
- Änderungen: Klick auf den Hintergrund schließt `#stock-sheet` und `#dlg`. Ausnahme: Sitzung übernommen und Gründung
  der Stadt (`data-persist`), dort muss entschieden werden. Feld-Popup schließt sich bei Klick auf die Karte neben
  einem Feld (`onEmpty` in `board.js`). Escape und ✕ bleiben.
- Prüfungen: 59 Tests grün, `check` ohne Fehler, lint `no-undef` ohne Befund. Im Browser noch nicht geprüft.

### TTT-0015 – Feld-Popup mittig (Welle `20261124-sitz10`)

- Befund: Das Bau-Popup saß im Hochformat zu weit rechts. Ursache: Die Einblend-Animation `card-in` setzt `transform`
  und hob damit die Zentrierung per `translateX(-50%)` auf.
- Behebung: Zentrierung über `left`/`right` und auto-Ränder. Gestaltung überarbeitet (Karte, runde Blätter-Pfeile, Bau-Option als Karte).
- Prüfungen: 59 Tests grün, `check` ohne Fehler, lint `no-undef` ohne Befund. Im Browser noch nicht geprüft.

### TTT-0016 – Keine Browser-Dialoge mehr (Welle `20261124-sitz11`)

- Befund: „Neu beginnen“ zeigte den Browser-Dialog `confirm()`. Dazu kamen Browser-Sprechblasen bei Pflichtfeldern,
  ein nativer Tooltip über der Karte und Standard-Scrollbalken.
- Behebung: gemeinsame In-Game-Rückfrage `askConfirm` (Spiel und Betreiber-Seite). Gründung ohne Browser-Pflichtfeld,
  eigene Meldung. Karten-Tooltip durch `aria-label` ersetzt. Scrollbalken im Spiel-Stil.
- Prüfungen: 59 Tests grün, `check` ohne Fehler, lint `no-undef` ohne Befund. Im Browser nicht geprüft (keine Browser-Umgebung in der Sandbox).

### TTT-0017 – Fremde Städte sehen, Betreiber-Hinweis (Welle `20261124-sitz12`)

- Regeln: `saves/$uid/town/{name,biome,townLevel,tiles}` sind für jeden angemeldeten Spieler lesbar. Münzen, Lager,
  Verwaltung und der Stadt-Knoten bleiben privat. Neues Feld `adminEditedAt` (Zeitstempel der Betreiber-Änderung).
- Prüfung: `scripts/rules-publish-dry-run.mjs` lässt `.read` unterhalb der Stadt nur für die Ansichtsfelder zu (`PUBLIC_VIEW`).
- Spiel: Ändert der Betreiber eine Stadt, zeigt das Spiel „Neu laden“. Speichern stoppt, die lokale Sicherung wird verworfen.
- Reihenfolge beim Ausrollen: erst die Regeln veröffentlichen, dann den Code. Sonst lehnt die alte Regel den Zeitstempel ab.
- Prüfungen: 60 Tests grün. Im Browser nicht geprüft (Firebase ist in der Sandbox nicht erreichbar).

### TTT-0018 – Freunde und eindeutige Stadtnamen (Welle `20261124-sitz13`)

- Regeln (`firebase/database.rules.json`): neue Zweige `profiles`, `friendCodes`, `ownCodes`, `friendRequests`,
  `friends`, `townNames`. Freunde dürfen die ganze Stadt lesen (Vorbereitung für „Besuchen“). Fremde nur die Ansicht.
  Eindeutige Namen: `townNames/{schlüssel}` mit UID des Besitzers.
- Spiel: Menü „Freunde“ mit eigenem Code, Einladung per Name oder Code, Anfragen (annehmen/ablehnen) und klappbarer Liste.
  Gründung prüft den Namen. Altbestand: freie Namen werden beim Laden gesichert, vergebene bleiben unverändert.
- Betreiber: Umbenennen prüft die Eindeutigkeit.
- Ausrollen: erst die Regeln veröffentlichen, dann mergen. Sonst scheitern Gründung und Freunde.
- Offen: „Besuchen“ (folgt im nächsten Schritt). Alte doppelte Stadtnamen werden nicht automatisch umbenannt.
- Prüfungen: 65 Tests grün, `check` ohne Fehler, lint ohne Befund. Im Browser nicht gegen Firebase geprüft.

### TTT-0019 – Intro-Logo fliegt zur Anmeldung, Besuch bei Freunden (Welle `20261124-sitz14`)

- Intro: Das Logo mit Spielname fliegt vom Intro an seinen Platz oben auf der Anmeldekarte und bleibt dort (220 px).
  Die Karte blendet nur ein, ohne sich zu verschieben. Die Zielposition wurde in einer Testseite gemessen: Versatz 0 px.
- Besuchen: Freunde öffnen die Stadt schreibgeschützt. Der Stand wird im Speicher mit der aktuellen Zeit weitergerechnet
  (`advance`), nie gespeichert. Auch der eigene Stand bleibt unberührt. Escape oder „Zurück“ beendet den Besuch.
- Prüfungen: 65 Tests grün, lint ohne Befund, Seiten laden ohne Fehler. Im echten Login und im Besuch mit Firebase nicht geprüft.

### TTT-0020 – Übergang Intro zur Anmeldung flüssig (Welle `20261124-sitz15`)

- Ursache: Das ganze Intro-Overlay wurde ab 2,9 s ausgeblendet. Der Flug startete erst bei 3,6 s. Das Logo war also
  schon unsichtbar, die Kopie erschien voll sichtbar und schrumpfte dann zur Karte.
- Behebung: Das Overlay blendet nicht mehr aus, nur der Schriftzug. Das Logo bleibt bis zum Flug voll sichtbar.
  Der Flug dauert 1,1 s mit weicherer Kurve.
- Prüfungen: 65 Tests grün, lint ohne Befund. Im echten Login nicht geprüft (Firebase nicht erreichbar).

### TTT-0021 – Offene Punkte aktualisiert (Welle `20261124-sitz16`)

- Die Liste „Offen“ im Spiel nannte die Regeln noch als nicht veröffentlicht. Sie sind jetzt live.
- Neu aufgeführt: Freunde, Einladungen und Besuche sind noch nicht auf einem Gerät geprüft. Alte gleiche Stadtnamen bleiben bis zur Entscheidung.
- Prüfungen: 65 Tests grün, `check` ohne Fehler.

### TTT-0022 – Profil beim Laden schreiben (Welle `20261124-sitz17`)

- Befund: Das Profil (Name, Level) wurde nur beim Speichern geschrieben. Wer nach dem Update nichts änderte, war für Freunde nicht
  auffindbar (Name und Code liefen ins Leere).
- Behebung: Beim Laden werden Name und Profil geschrieben. Vergebene Namen bleiben unverändert.
- Entscheidung Altbestand: Variante B (ältere Stadt mit gleichem Namen bekommt eine Nummer, nach Rückfrage). Noch nicht umgesetzt,
  weil es aktuell nur eine Stadt gibt. Wird umgesetzt, sobald ein Duplikat entsteht.
- Prüfungen: 65 Tests grün, `check` ohne Fehler.

### TTT-0023 – Freibriefe: Rechenregeln (Welle `20261124-sitz18`)

- Neu: `src/domain/charters.js` mit Gründungsbedingung (Stadtlevel 8, 100.000 Gesamtertrag), Gewinn
  `floor(sqrt(Ertrag / 100000))`, Perk-Baum (28 Punkte) und Kaufregeln. Quelle: `docs/GAME_PLAN.md`, Abschnitt 4.11.
- Noch nicht im Spiel: kein Stand-Feld, keine Oberfläche, keine Regeländerung. Offen: Zurücksetzen der Stadt, Anbindung der Perk-Wirkungen an die Produktion.
- Prüfungen: 71 Tests grün, `check` ohne Fehler.

### TTT-0024 – Freibriefe im Spiel, Münzanzeige, Symbolkosten (PR #424, ohne eigene Welle)

- Zeit / Quelle: PR #424 gemergt am 2026-11-24 16:09:10 UTC (GitHub-Angabe), Merge-Commit `12d7a2d`.
- Block / Ziel: B3 Fortschritt (Freibrief und Perks). Nutzerwunsch: Freibriefe im Spiel, Perk-Wirkung, Münzen und Material beim Bauen sichtbar.
- Branch / Basis: `arena/a6f5f272-0815games-github-io`, Basis `5ea8a17`.
- Commits: `f25cd03` (Menüeintrag, Gründung, Perk-Baum, Speichern unter `charters/{uid}`), `a0356d3` (Perk-Wirkung über `applyCharterToData`), `39eb534` (Münzpille auf der Karte, Kosten als Symbole mit Vorrat).
- Dateien: `src/main.js`, `src/cloud.js`, `src/domain/charters.js`, `src/domain/economy.js`, `index.html`, `style.css`, `firebase/database.rules.json`, `tests/charters.test.mjs`, `tests/rules.test.mjs`, `scripts/rules-publish-dry-run.mjs`.
- Prüfungen: `npm test` 74 pass, 0 fail. `npm run check` ohne Fehler. Nachweis: Unit-Tests und Strukturprüfung der Regeln. Nicht geprüft: Emulator, Browser mit Anmeldung (in der Sandbox nicht möglich), echtes Gerät.
- Git / PR / Veröffentlichung: PR #424 gemergt. Die Regeln `charters/$uid` sind **nicht veröffentlicht**. Der Code ging auf `main`, bevor es dafür einen Patch-Notes-Eintrag und eine eigene Welle gab. Das holt TTT-0025 nach.
- Offen / nächster Schritt: Regeln `charters/$uid` veröffentlichen (Nutzer). Gerätetest für Freibriefe, Münzpille und Symbolkosten (Nutzer). „Eilpost“ bleibt bis P2 markiert.

### TTT-0025 – Fahrplan und Umbenennung „Feldnotizen“ zu „Stadtchronik“ (Welle `20261124-chronik`)

- Zeit / Quelle: Nutzerwunsch im Chat: zuerst das Log nachtragen, dann eine Datei mit dem langfristigen Plan, offene Punkte herausnehmen, sobald sie fertig und im Spiel sind. Der Name „Feldnotizen“ klingt nach Notizblock und passt nicht zur Stadt.
- Block / Ziel: Fahrplan als Arbeitsgrundlage, Ablauf. Keine Spielmechanik.
- Änderungen: neu `docs/ROADMAP.md` (Fahrplan, Entscheidungen, Erledigt). Hinweis in `docs/GAME_PLAN.md` Abschnitt 12, dass dessen Technikplan überholt ist. `AGENTS.md` und `docs/PATCH-ABLAUF.md` verweisen auf den Fahrplan und nennen die Chronik. `index.html`, `src/main.js`: Knopf und Fenster heißen „Stadtchronik“. `src/patch-notes.mjs`: neuer Eintrag oben. Historische Log-Einträge bleiben unverändert.
- Welle: `node scripts/patch.mjs bump 20261124-chronik --apply` (Cache-Token in allen Dateien).
- Prüfungen: `npm test` 74 pass, 0 fail, Exit 0. `npm run check:suite` ohne Fehler (Serienlauf 11 Dateien, 74 Tests grün). Nachweis: Unit und Strukturprüfung. Nicht geprüft: Browser mit Anmeldung, Gerät.
- Git / PR / Veröffentlichung: Commit und PR folgen; Merge erst nach Nutzerfreigabe. Die Welle wird mit dem Merge auf `main` ausgeliefert.
- Offen / nächster Schritt: siehe `docs/ROADMAP.md`, Abschnitt „Jetzt“.

### TTT-0026 – Balance-Simulation nach GAME_PLAN 8.2 (ohne Welle, nur Werkzeug)

- Zeit / Quelle: Nutzerwunsch im Chat: Balance prüfen, Schritt für Schritt. Keine Spielmechanik geändert.
- Block / Ziel: P1 Balance (GAME_PLAN 4.17, 8.2). Offen bleibt die Einheit „4 bis 8 h“ bei Stadtlevel 5.
- Branch / Basis: `arena/3a30c5d7-0815games-github-io`, Basis `12d7a2d`.
- Änderungen / Dateien: neu `scripts/simulate-balance.mjs` (Bot, 2 × 15 min aktiv pro Tag, Offline-Obergrenze 8 h, echte `advance`, `placeBuilding`, `upgradeBuilding`), neu `tests/simulate-balance.test.mjs`, `package.json` (Skript `simulate`), `docs/ROADMAP.md`.
- Ergebnis, 30 Tage, alle vier Biome (Spielzeit ist Kalenderzeit, inklusive Offline):
  - Erster Verkauf nach erstem Gebäude: 1 bis 3 min (Korridor ≤ 3, ok).
  - 5 Gebäude: 4 bis 8 min aktiv (Korridor ≤ 15, ok).
  - Stadtlevel 5: nach 0,37 bis 0,40 h aktiver Zeit, Kalenderzeit 19,1 h (Korridor 4 bis 8 h, nicht erfüllt). Die Einheit ist offen.
  - Stadtlevel 8: 43 bis 57 h Kalenderzeit. Engpass für den Freibrief.
  - Erster Freibrief: 67 bis 129 h (Korridor 36 bis 72 h, in zwei von vier Biomen außerhalb). Gesamtertrag 100.000 wird erst nach Stadtlevel 8 relevant.
  - Invarianten (Münzen, Lager nicht negativ, Lager nicht über Kapazität): 0 Verletzungen.
- Prüfungen: `npm test` 76 pass, 0 fail, Exit 0. `npm run simulate` Exit 1, weil 7 Meilensteine außerhalb liegen. Das ist beabsichtigt, bis die Einheit geklärt ist.
- Grenzen: Der Bot ist ein idealer Spieler. Echte Spieler sind langsamer. Händlerpreis und Perk-Punkte in 2 bis 4 Wochen sind nicht simuliert. Am Ende der 30 Tage war das Gitter mit 99 Gebäuden voll. Wann genau, ist nicht gemessen.
- Git / PR / Veröffentlichung: noch nicht committet, Stand dieser Eintrag.
- Offen / nächster Schritt: Einheit festlegen (Nutzer), dann Werte anpassen (Agent).

### TTT-0027 – Stadtlevel 5 auf 4 bis 8 h aktiver Spielzeit: Messung, keine Werte geändert

- Zeit / Quelle: Nutzerentscheidung im Chat: „4 bis 8 Stunden aktive Spielzeit bis Level fünf finde ich fair“.
- Block / Ziel: P1 Balance (GAME_PLAN 4.17).
- Änderungen / Dateien: keine im Spiel. `data/economy.json` bleibt unverändert. Die Experimente liefen in einer Kopie unter `/tmp`.
- Messung: XP-Schwellen (`townLevelThresholds`) gleichmäßig mit einem Faktor skaliert, 60 Tage, 4 Biome, Bot wie TTT-0026.
  - Ausgangslage (Faktor 1): Stadtlevel 5 nach 0,37 bis 0,40 h aktiv.
  - Faktor 10: 1,5 bis 1,8 h aktiv. Faktor 20: 2,3 bis 3,3 h aktiv.
  - Faktor 35: 3,2 bis 6,0 h aktiv. Stadtlevel 8 in 60 Tagen nicht erreicht.
  - Faktor 40: 4,1 bis 8,5 h aktiv (riverlands 7,0; deepwoods 4,1; highlands 4,8; coast 8,5). Stadtlevel 8 in 60 Tagen nicht erreicht.
- Folge: Der Freibrief hängt an Stadtlevel 8 (GAME_PLAN 4.11). Damit wird er um Wochen bis Monate später. Das ist eine Designentscheidung, keine Einstellung.
- Prüfungen: keine neuen Tests. `npm run simulate` bleibt mit Exit 1, bis die Werte gesetzt sind.
- Offen / nächster Schritt: Nutzer entscheidet die Kurve (Jetzt 5). Danach setzt der Agent die Werte und belegt sie mit `npm run simulate`.

### TTT-0028 – Balance: Simulation korrigiert, Kurve bis Stadtlevel 10 gemessen (keine Spielwerte geändert)

- Zeit / Quelle: Nutzerentscheidung im Chat: Freibrief erst ab Stadtlevel 10, bis Stadtlevel 10 zwölf aktive Stunden, davor flexibel.
- Änderungen / Dateien: `scripts/simulate-balance.mjs` (Bot: Wert je Produktion mit Preis und Lagerdruck statt reiner Kosten; Begrenzung auf 2 Aktionen je aktiver Minute; Zeiten je Stadtstufe). Keine Änderung an `data/`, `src/`.
- Befunde:
  1. Der erste Bot baute nur Getreide-Farmen. Das Gitter war bei 63 Gebäuden voll, und der Bot blieb bei Stufe 7 stehen. Ursache: der Bot, nicht das Spiel. Korrigiert.
  2. Mit 5 Aktionen je Minute erreicht der Bot Stufe 10 nach etwa 1,6 h. Mit 2 Aktionen je Minute nach etwa 3,4 h. 2 Aktionen sind eine Annahme für einen Menschen. Sie ist nicht belegt.
  3. Ziel Stadtlevel 5 (4 bis 8 h aktiv): Faktor 22 auf die Schwellen 2 bis 5 ergibt 3,6 bis 4,6 h. Also knapp unter dem Ziel in Riverlands.
  4. Ziel Stadtlevel 10 (12 h aktiv): nicht erreicht. Das Gitter ist ab Stufe 8 bei 80 Gebäuden voll. Danach kommen XP nur aus Ausbauten, deren Münzkosten (1,15 hoch Stufe) stärker steigen als die Einnahmen. Der Bot bleibt bei Stufe 9 (etwa 10 h aktiv) stehen. Auch mit einer Schwelle von 100.000 XP für Stufe 10 wurde sie in 150 Tagen nicht erreicht.
  5. Bei zu hohem Faktor für die Stufen 6 bis 10 (ab etwa 15) bleibt der Bot schon bei Stufe 7 oder 8 stehen, aus demselben Grund.
- Fehler im Experiment, korrigiert: Eine Schwellenliste mit nicht aufsteigenden Werten erzeugt Sprünge. Die Ergebnisse dieser Läufe wurden verworfen. Kontrolle eingebaut (aufsteigend).
- Prüfungen: `npm test` 76 pass, 0 fail. `npm run simulate` (30 Tage): Exit 1, Stufe 5 bei 0,5 h aktiv und Stufe 10 bei 2,9 h aktiv, beides mit Standardwerten.
- Grenzen: Modell mit idealem Bot, Annahme 2 Aktionen je Minute, keine Lagerverwaltung durch den Spieler. Die Zahlen sind eine Richtung, keine Abnahme.
- Offen / nächster Schritt: Entscheidung des Nutzers, wie Stufe 10 erreichbar wird (Jetzt 5 in ROADMAP.md). Danach Werte setzen und Tests anpassen. Der Freibrief-Gate auf Stufe 10 ist noch nicht im Code (CHARTER_MIN_LEVEL steht noch auf 8).

### TTT-0029 – Balance: XP aus Ausbauten (Messung in Kopie, Spiel unverändert)

- Zeit / Quelle: Nutzerentscheidung im Chat: Stadtlevel 10 über mehr XP aus Ausbauten erreichen.
- Änderungen im Repo: keine am Spiel. `data/economy.json` und `src/domain/engine.js` unverändert. Die Varianten liefen nur in einer Kopie unter `/tmp`.
- Befunde:
  1. XP je Ausbau linear (5 × neue Stufe): Alles wird schneller. Stufe 10 bei 1,3 bis 1,9 h, je nach Schwelle.
  2. XP je Ausbau quadratisch (1 × Stufe²): Das Verhältnis Stufe 10 zu Stufe 5 sinkt auf etwa 2. Das ist das Verhältnis, das die Ziele brauchen (12 h zu 6 h). Lineare Varianten hatten etwa 3.
  3. Bester Kandidat (Schwellen 2 bis 5 × 40, Schwellen 6 bis 11 × 34, XP = Stufe²): Stufe 5 bei 3,2 bis 4,6 h, Stufe 10 bei 9,6 bis 10,6 h in Deepwoods, Highlands und Coast. Stufe 5 in Riverlands bei 3,2 h, unter dem Ziel.
  4. Riverlands bleibt in allen Varianten ab Stufe 9 stehen. Das Gitter ist bei 80 Gebäuden voll, und die XP reichen nicht mehr. Das ist eine Wirtschaftsfrage von Riverlands, keine Schwellenfrage.
  5. Ergebnis: Die Ziele (Stufe 5 bei 4 bis 8 h, Stufe 10 bei 12 h) sind mit diesen Stellschrauben in drei Bioms nahe, in Riverlands nicht erreichbar. Noch offen ist, ob Riverlands mehr Einnahmen braucht oder ob das Gitter später wächst.
- Prüfungen: keine neuen Tests, Stand von TTT-0028 (76 pass, 0 fail).
- Grenzen: Bot mit 2 Aktionen je aktiver Minute (Annahme), Gitter-Erweiterung nur an Stufen gebunden, 150 Tage Simulation.
- Offen / nächster Schritt: Nutzer entscheidet über Riverlands (mehr Einnahmen, Gitterwachstum oder Ziel anpassen) und die Formel für XP je Ausbau. Danach Umsetzung im Spiel, Tests, Freibrief-Gate auf Stufe 10 (CHARTER_MIN_LEVEL).


### TTT-0030 – Balance umgesetzt, Klick zentriert die Karte nicht mehr, Freibrief ab Stadtlevel 10 (Stempel 20261124-zentrieren)

- Zeit / Quelle: Nutzerentscheidung im Chat: Option 1 (mehr Einnahmen für Riverlands), danach „mach wie du denkst“. Nutzerbericht: Klick auf ein Feld verschiebt die Karte und nervt. Der Nutzer will die Testversion online.
- Änderungen / Dateien:
  - `data/biomes.json`: Riverlands `scarce` = `["stone"]` (Holz nicht mehr knapp).
  - `data/economy.json`: `townLevelThresholds` ab Stufe 5 neu (Stufe 5 bei 162.000 XP, Stufe 10 bei 1.938.000 XP); `gridSizeByTownLevel` mit `"10": 10` statt `"12": 10`.
  - `src/domain/engine.js`: XP je Ausbau = `upgradePerNewLevel × Stufe²`.
  - `src/domain/charters.js`: `CHARTER_MIN_LEVEL` = 10 (vorher 8).
  - `src/main.js`: `selectTile` ruft kein `focusTile` mehr auf. Klick und Tipp verschieben die Karte nicht.
  - `src/world/board.js`: Die Pfeiltasten zentrieren weiter die Auswahl (`focusOn`).
  - `src/patch-notes.mjs`: neuer Eintrag `20261124-zentrieren` (DE/EN). Der Eintrag `20261124-chronik` bleibt unverändert.
  - `tests/charters.test.mjs`, `tests/domain.test.mjs`: Werte an Stufe 10 und an die neue XP-Formel angepasst.
  - `scripts/simulate-balance.mjs`: Freibrief-Meilenstein auf Stufe 10.
  - `docs/GAME_PLAN.md`: Gründung ab Stadtlevel 10.
  - Stempel `20261124-chronik` → `20261124-zentrieren` in 17 Dateien (`bump --apply`).
- Messung (`npm run simulate`, 30 Tage, Bot wie TTT-0028): Stadtlevel 5 bei Tiefwald 4,4 h, Hochland 4,5 h, Küste 4,1 h, Riverlands 3,6 h (unter 4 h). Stadtlevel 10 bei Tiefwald 11,3 h; Hochland 10,9 h (knapp unter 11); Küste und Riverlands bleiben bei Stufe 9 stehen. Exit 1 mit 4 Meilensteinen außerhalb des Korridors.
- Prüfungen: `npm test` 76 pass, 0 fail. `npm run check:suite` Exit 0, 76 Tests grün.
- Nachweisgrad: Unit-Test und Bot-Simulation. Der Klick-Fix ist nicht automatisch getestet. Browser-Test auf dem Preview steht aus.
- Grenzen: Der Bot füllt das Raster mit Lagern und baut keine Eisenmine. Ob der Stillstand bei Stufe 9 im echten Spiel auftritt, ist offen. Stufe 5 in Riverlands liegt unter dem Ziel.
- Offen / nächster Schritt: Betreiber testet den Klick auf dem Preview. Danach Entscheidung über Riverlands (Stillstand auf Stufe 9) und über das Raster ab Stufe 10.

### TTT-0040 – Konvois Scheiben 3 bis 5, Kronen-Konto, Welle `20261124-konvoi1`

- Zeit / Quelle: Sitzung 2026-11-24 (UTC). Commit-Zeiten aus Git.
- Block / Ziel: Nutzerwunsch: „großes Update-Paket“ mit den offenen Konvoi-Scheiben. Scheibe 3
  (Abrechnung), Scheibe 4 (Handels-Dialog), Scheibe 5 (Kronen-Konto).
- Branch / Basis: `arena/f8bf0bda-0815games-github-io`, Basis `964ebf5` (`main`).
- Änderungen / Dateien (Scheibe 5 in diesem Eintrag, Scheiben 3 und 4 in früheren Commits):
  - `src/domain/charters.js`: `emptyCharter` um `crowns` und `creditedConvoys` ergänzt,
    neu `reconcileCrowns` (idempotent je Konvoi-ID, holt Gutschriften nach).
  - `src/main.js`: `syncCrowns` (speichert nur bei Änderung), Abgleich beim Abrechnen, Abgleich
    vor dem Gründen eines Freibriefs, Kronenstand im Handels-Dialog.
  - `src/trade-ui.js`: Kronenstand im Dialog (`data-crowns`).
  - `firebase/database.rules.json`: `charters/$uid.crowns` (0 bis 100000) und
    `charters/$uid.creditedConvoys/$convoyId` (`true`, Länge bis 128). `$other` bleibt gesperrt.
  - `tests/crowns.test.mjs` (neu, 4 Tests), `tests/trade-ui.test.mjs` (+1 Test).
  - `src/patch-notes.mjs`: Stadtchronik-Eintrag `20261124-konvoi1` (DE/EN) und offener Punkt
    zur Regel-Veröffentlichung.
  - Cache-Welle `20261124-konvoi1` über 19 Dateien (`scripts/patch.mjs bump --apply`, nur `?v=`).
  - `release-version.json`: `20261124-konvoi1`.
- Prüfungen (lokal, Node 22.22.3):
  - `npm test`: 116 Tests, 116 pass, 0 fail, Exit 0 (Unit; Regel-Dry-Run inklusive).
  - `npm run check`: Exit 0, kein Fehler. Hinweis: flacher Klon, Vorfahren-Prüfungen abgeschnitten.
  - Nicht geprüft: Browser, Emulator, Live-Regeln. Die Regel-Erweiterung ist nur als Datei und
    im Dry-Run belegt.
- Git / PR / Veröffentlichung:
  - Scheibe 3: Commit `8a99f64` (TTT-0038), gepusht.
  - Scheibe 4: Commit `15aa42d` (TTT-0039), gepusht.
  - Scheibe 5 und dieser Eintrag: Commit `960ac9b` (Kronen-Konto, Welle, Tests), lokal. Das
    Push und der PR-Stand folgen im Schritt danach.
  - Firebase-Regeln: **nicht veröffentlicht**. Ohne Veröffentlichung wird das Kronen-Feld beim
    Speichern abgelehnt. Die Gutschrift wird dann nicht gespeichert und beim nächsten Abgleich
    erneut versucht. Betreiber: `docs/FIREBASE.md`, Schritte 1 bis 4.
- Lücke im Log: Die Kennungen TTT-0031 bis TTT-0037 und die Commits zu TTT-0035 bis TTT-0037
  (Konvoi-Plan, Scheibe 1, Scheibe 2) stehen nicht eigenständig im Log. Die Kennung TTT-0040
  ist die nächste freie Nummer nach den Commit-Texten (`git log --oneline`). Die Nachträge
  folgen separat, nicht jetzt.
- Offen / nächster Schritt:
  - Betreiber: Regeln veröffentlichen (siehe oben), danach Gutschrift im Handels-Dialog prüfen.
  - Nutzer: Konvoi-Werte am Gerät testen. Dauer, Distanzsteuer, Eilpost.
  - Offen aus dem Konvoi-Plan: Reziprozitäts-Bonus (+25 %) ist noch nicht entschieden.
  - Scheibe 6: noch nicht geplant.

### Ereignis-Nachtrag zu TTT-0040

- Push: `960ac9b` und `654b595` auf `arena/f8bf0bda-0815games-github-io` gepusht (`15aa42d..654b595`).
  PR #442 ist offen. Nicht gemergt.
- Vercel: Projekt für dieses Spiel nicht vorhanden. Die Liste zeigt nur `ironpath-live-session`
  (IronPath, nicht dieses Spiel) und keine Deployments. Es wurde nichts deployed und kein Projekt
  angelegt. Die Preview-Prüfung steht aus, bis ein Projekt für dieses Spiel festgelegt ist.
- Firebase-Regeln: weiterhin nicht veröffentlicht.

### TTT-0042 – AFK-Modus und Sitzungsmeldung nur auf dem neuen Gerät (Welle `20261124-konvoi1`)

- Zeit / Quelle: Sitzung 2026-11-25 (UTC). Nutzerwunsch wörtlich: „AFK Modus nach 5 Minuten
  Inaktivität, abmelden, zurück zum Loginbildschirm, passendes Popup, volle Hütte für AFK“ und
  „Beim Anmelden im 2. Gerät erscheint die Meldung auf beiden Geräten. Nur auf dem neuen Gerät.“
- Branch / Basis: `arena/f8bf0bda-0815games-github-io`, Basis `964ebf5` (`main`).
- Änderungen / Dateien:
  - `src/afk.js` (neu): Zeitlogik (`isAfk`, `startAfkWatch`) und Vollbild-Hinweis (`showAfkOverlay`).
  - `src/main.js`: AFK-Abmeldung (`onAfkTimeout`), Abmeldung ohne Rückfrage auf dem alten Gerät
    (`onSessionLost`), Rückfrage „Abmelden oder hierbleiben“ nur auf dem neuen Gerät
    (`showSessionTaken`), Hinweis auf dem Anmeldebildschirm.
  - `style.css`: Stil des AFK-Overlays (Mond, Zzz-Animation, reduzierte Bewegung respektiert).
  - `tests/afk.test.mjs` (neu, 5 Tests). `src/patch-notes.mjs`: Stadtchronik DE/EN.
- Verhalten:
  - 5 Minuten ohne Tastatur, Maus, Touch oder Scrollen: Stadt sichern, abmelden, Overlay „Deine
    Stadt schläft“ über dem Anmeldebildschirm.
  - Neues Gerät, Konto offen: Dialog nur dort, Buttons „Abmelden“ und „Hierbleiben“.
  - Altes Gerät: wird ohne Dialog abgemeldet. Auf dem Anmeldebildschirm steht ein kurzer Text
    „Dieses Konto ist jetzt auf einem anderen Gerät geöffnet.“ Das ist eine Entscheidung, die
    der Nutzer prüfen soll.
- Prüfungen (lokal, Node 22.22.3):
  - `npm test`: 121 Tests, 121 pass, 0 fail, Exit 0 (Unit). Die Stopp-Regel war zuerst rot
    (`check()` nach `stop()` konnte auslösen) und ist behoben.
  - `npm run check`: Exit 0, kein Fehler.
  - Nicht geprüft: Browser, zwei echte Geräte, Firebase-Sitzungen end-to-end.
- Git / PR / Veröffentlichung: Commit folgt im Schritt danach. Nicht veröffentlicht.
- Offen / nächster Schritt: Auf zwei Geräten prüfen (Nutzer). Prüfen, ob der Hinweis auf dem
  alten Gerät gewünscht ist oder ganz wegfallen soll.

### TTT-0043 – „Cloud Safe fehlgeschlagen“: Regeln für Konvoi-Felder fehlten

- Zeit / Quelle: Sitzung 2026-11-25 (UTC). Nutzermeldung: „Cloud Safe fehlgeschlagen, prüfe die Regeln“
  nach der Veröffentlichung der Regeln.
- Ursache: `saves/{uid}/town` hat `$other: false`. Die Engine schreibt seit den Konvois die Felder
  `convoySeq` und `convoys` in den Stadtstand. Beide standen nicht in der Regel. Die Datenbank hat
  deshalb jedes Speichern des Stadtstands abgelehnt.
- Änderungen / Dateien:
  - `firebase/database.rules.json`: `convoySeq` (Zahl ab 0) und `convoys/$convoyIndex` (Index
    1 bis 6 Ziffern, `id`, `status`, `departAt`, `arriveAt`; `status` nur `travelling`, `arrived`
    oder `settled`).
  - `tests/rules-town-keys.test.mjs` (neu, 3 Tests): Wächter. Jedes Feld, das die Engine in den
    Stadtstand schreibt, muss in der Regel stehen. Probe: ohne die zwei Felder schlägt der Test
    mit „Felder ohne Regel: convoySeq, convoys“ fehl, danach wieder grün.
- Prüfungen (lokal, Node 22.22.3):
  - `npm test`: 124 Tests, 124 pass, 0 fail, Exit 0 (Unit).
  - `npm run check`: Exit 0, kein Fehler.
  - Nicht geprüft: Firebase-Emulator (nicht eingerichtet), Live-Regeln.
- Git / PR / Veröffentlichung: Die Regeln sind in diesem Branch geändert, **nicht in Firebase
  veröffentlicht**. Der Betreiber muss `firebase/database.rules.json` erneut veröffentlichen
  (`docs/FIREBASE.md`, Schritte 1 bis 4). Bis dahin scheitert das Speichern weiter.
- Offen / nächster Schritt: Betreiber veröffentlicht die Regeln. Danach Test: Stadt speichern,
  Konvoi starten, abrechnen, Seite neu laden.

### Ereignis-Nachtrag zu TTT-0043

- Veröffentlichung: Die Regeln aus `firebase/database.rules.json` (Stand Commit `7f087c6`) sind
  laut Betreiber in Firebase veröffentlicht. Bestätigung durch den Betreiber, nicht durch einen
  Test des Agenten.
- Offen: Test auf Live-Daten (Stadt speichern, Konvoi starten und abrechnen, neu laden). Ergebnis
  ins Log eintragen, sobald vorhanden.

### TTT-0044 – Lager-Leiste, Handel-Schalter, Freundesanfragen-Regel (Welle `20261125-lager1`)

- Zeit / Quelle: Sitzung 2026-11-25 (UTC). Nutzermeldung mit Konsolenausgabe: Freundesanfrage
  `permission_denied`, „Cloud Save fehlgeschlagen“, und Wünsche zu Handel und Lager.
- Ursache Freundesanfragen: In `friendRequests/$to/$from` stand ein `$other` mit `.validate: false`.
  `name` und `at` hatten keine eigene Regel und wurden deshalb abgelehnt. Behoben durch eigene
  Regeln für `name` und `at`.
- Änderungen / Dateien:
  - `firebase/database.rules.json`: `name` (Text, höchstens 24 Zeichen), `at` (Zahl) unter
    `friendRequests`.
  - `tests/rules-town-keys.test.mjs`: Wächter für Freundesanfragen (Probe: ohne `name` schlägt er fehl).
  - `src/stock-dock.js` (neu) und `tests/stock-dock.test.mjs` (neu, 2 Tests).
  - `index.html`: Lager-Leiste unten links statt des einzelnen Knopfs.
  - `src/main.js`: `renderDock`, Ausklappen (Mobile eingeklappt, Desktop offen), Tipp öffnet die Gesamtansicht.
  - `style.css`: Leiste, roter Zustand mit „!“, Handel-Schalter.
  - `src/patch-notes.mjs`: Stadtchronik `20261125-lager1` (DE/EN), offene Punkte.
  - Cache-Welle `20261125-lager1` (`scripts/patch.mjs bump --apply`, nur `?v=`).
- Prüfungen (lokal, Node 22.22.3):
  - `npm test`: 127 Tests, 127 pass, 0 fail, Exit 0 (Unit). Der Regel-Wächter war vorher rot.
  - `npm run check`: Exit 0, kein Fehler. Hinweis: Werkzeug liest nur `##`-Überschriften, der Eintrag ist `###`.
  - Nicht geprüft: Browser-Darstellung (kein Browser im Agenten), Firebase-Emulator (nicht verfügbar).
- Git / PR / Veröffentlichung: Commit folgt. Regeln **nicht** in Firebase veröffentlicht, Betreiber
  muss `firebase/database.rules.json` erneut einspielen (Raw-Link wie gehabt).
- Offen / nächster Schritt:
  - Cloud-Speichern: Die Ursache ist nicht bestätigt. Benötigt wird die Fehlermeldung aus der Konsole
    (Zeile mit „Cloud“ oder „permission_denied“, mit Pfad).
  - Test der Leiste und des Handels auf Mobile und Desktop (Nutzer).

### TTT-0045 – Freundschaftsanfragen: Popup beim Spielen, Hinweis am Menü (Welle `20261125-anfrage1`)

- Zeit / Quelle: Sitzung 2026-11-25 (UTC). Nutzerwunsch wörtlich: Der andere Spieler soll aktiv
  sehen, dass eine Anfrage da ist. Solange er spielt, ein Popup zum Bestätigen oder Ablehnen. Ist er
  offline, soll er es am Menü rechts oben optisch erkennen.
- Branch / Basis: `arena/2f0471fb-0815games-github-io`, Basis `362b091` (`main`).
- Änderungen / Dateien:
  - `src/friend-requests.js` (neu): Auswahl der nächsten Anfrage, Beschriftung des Menü-Hinweises.
  - `tests/friend-requests.test.mjs` (neu, 2 Tests).
  - `src/main.js`: globaler Anfrage-Watch solange angemeldet (`startRequestWatch`, `stopRequestWatch`),
    roter Punkt am Menü (`renderRequestBadge`), Popup mit Annehmen, Ablehnen, Später
    (`maybeShowRequestPopup`, `showRequestPopup`). Der Tick prüft erneut, falls ein anderes Fenster offen ist.
  - `index.html`: Punkt `#menu-badge` im Menü-Knopf. `style.css`: Punkt, Pulsieren (nur ohne reduzierte Bewegung).
  - `src/patch-notes.mjs`: Stadtchronik `20261125-anfrage1` (DE/EN).
  - Cache-Welle `20261125-anfrage1`.
- Verhalten:
  - Popup nur beim Spielen (Stand geladen) und nur, wenn kein anderes Fenster offen ist. Sonst wird es
    beim nächsten Tick gezeigt. Jede Anfrage erscheint pro Sitzung einmal, „Später“ schiebt sie in den Menü-Hinweis.
  - Der Menü-Punkt zeigt alle offenen Anfragen. Er hängt an der Datenbank, nicht an der Sitzung, also erscheint er nach dem Anmelden wieder.
- Prüfungen (lokal, Node 22.22.3):
  - `npm test`: 129 Tests, 129 pass, 0 fail, Exit 0 (Unit).
  - `npm run check`: Exit 0, kein Fehler.
  - Nicht geprüft: Browser-Darstellung, zwei echte Konten mit Popup. Die Regeln für Freundesanfragen
    sind laut Nutzer funktionsfähig, daran ändert dieser Schritt nichts.
- Git / PR / Veröffentlichung: Commit folgt. Nicht veröffentlicht.
- Offen / nächster Schritt: Zwei-Konten-Test (Nutzer): A schickt eine Anfrage an B. Erwartet: B sieht
  das Popup beim Spielen, B meldet sich ab, A schickt erneut, B meldet sich wieder an, erwartet: roter Punkt am Menü.

### TTT-0046 – Zoom-Performance: Wellen, Außenkacheln, 30 fps (Welle `20261125-zoom1`)

- Zeit / Quelle: Sitzung 2026-11-25 (UTC). Nutzerbericht: Das Spiel hängt und laggt beim Herauszoomen.
- Branch / Basis: `arena/2f0471fb-0815games-github-io`, Basis `362b091` (`main`).
- Ursache (Messung, lokal, Node 22 mit `@napi-rs/canvas` als Ersatz für Canvas, nur Näherung):
  `renderWorld` zeichnet jeden Frame alle sichtbaren Kacheln neu. Beim Herauszoomen steigt die Zahl
  bis zum vollen Raster mit Rand. Der Profiler zeigt Pfadaufrufe (`stroke`, `fill`) als Hauptkosten,
  darunter die Wellenlinien auf jeder Wasserkachel. Der Ticker zeichnete außerdem im Stillstand weiter.
- Änderungen / Dateien:
  - `src/world/scene.js`: Wellen nur auf Rasterkacheln und ab Zoom 0,75 (`WAVE_MIN_ZOOM`).
  - `src/world/art.js`: `drawTile` respektiert `env.waves`.
  - `src/world/board.js`: reine Zeitanimation höchstens 30 mal pro Sekunde; Eingaben (`dirty`) zeichnen sofort.
  - `src/patch-notes.mjs`: Stadtchronik `20261125-zoom1` (DE/EN).
  - Cache-Welle `20261125-zoom1`: alle `?v=`, `index.html`, `src/main.js` (BUILD), `release-version.json`.
- Messung (`/tmp/bench`, 30 Durchläufe, lokal, grob): bei k=0,45 vorher ~25–31 ms pro Frame,
  nachher ~15–17 ms. Bei k=2,6 vorher ~12–13 ms, nachher ~10 ms. Die Werte schwanken, die Richtung ist klar.
- Prüfungen (lokal):
  - `npm test`: 129 Tests, 129 pass, 0 fail.
  - `npm run check`: kein Fehler, 3 Hinweise.
  - Nicht geprüft: Browser-Darstellung und Live-Gefühl auf Handy. Nur Vercel-Vorschau kann das zeigen.
- Git / PR / Veröffentlichung: Commit folgt. Nicht veröffentlicht.
- Offen / nächster Schritt: Nutzer testet die Vorschau (Herauszoomen auf Handy und Desktop).
  Weitere Kosten sind möglich: ein Offscreen-Cache für die statischen Kacheln wäre der nächste Schritt.

### TTT-0047 – Mindestzoomstufe für kleine Details (Welle `20261125-zoom2`)

- Zeit / Quelle: Sitzung 2026-11-25 (UTC). Folgeschritt zu TTT-0046, Nutzerwunsch: Mindestzoomstufe.
- Branch / Basis: `arena/84679235-0815games-github-io`, Basis `72cba04` (`main`, enthält TTT-0046).
- Änderungen / Dateien:
  - `src/world/scene.js`: `DETAIL_MIN_ZOOM` = 0,75. Unterhalb davon `env.detail = false`. Wellen gelten weiter nur auf dem Raster.
  - `src/world/art.js`: `drawTile` zeichnet Gras, Blumen, Sandlinien, Zweitbäume und Zweitfelsen nur mit `detail`. Gebäude, Hauptbaum und Hauptfelsen bleiben immer.
  - `src/patch-notes.mjs`: Stadtchronik `20261125-zoom2` (DE/EN).
  - Cache-Welle `20261125-zoom2` (`?v=`, `index.html`, `src/main.js`, `release-version.json`).
- Messung (lokal, `@napi-rs/canvas` als Ersatz für Browser-Canvas, 60 Durchläufe, zwei Läufe, Vergleich mit `HEAD` = TTT-0046):
  - Zoom 0,41 (k=0,45): 23,2–23,5 ms → 15,3–16,7 ms pro Frame.
  - Zoom 0,63 (k=0,70): 24,0–24,6 ms → 15,5–15,6 ms.
  - Zoom 0,90 (k=1,00): unverändert ~25 ms (Details aktiv).
  - Zoom 2,34 (k=2,60): unverändert ~14 ms.
- Prüfungen (lokal, Node 22.22.3):
  - `npm test`: 129 Tests, 129 pass, 0 fail.
  - `npm run check`: kein Fehler, 3 Hinweise.
  - Nicht geprüft: Darstellung im Browser und auf dem Handy. Ob die Details bei 0,75 optisch stören, muss der Nutzer sehen.
- Git / PR / Veröffentlichung: Commit folgt. Nicht veröffentlicht.
- Offen / nächster Schritt: Bei Standardzoom kostet das Zeichnen weiter ~25 ms in der Messung. Ein Zwischenspeicher für die statischen Kacheln wäre dafür der nächste Schritt, falls das Ruckeln bleibt.

### TTT-0048 – Ökosystem: Platzierungsregeln, Berge, Felder der Farm, Fischerei-Arten (Welle `20261125-zoom3`)

- Zeit / Quelle: Sitzung 2026-11-25 (UTC). Nutzerwunsch: Gebäude sollen zum Ort passen (Mine nur auf Berg,
  Farm braucht Felder, Fischerei nur auf Wasser). Antworten des Nutzers: Berg als neues Gelände; Felder auf
  freien Nachbarwiesen, je Stufe der Farm ein Feld mehr, nur direkt daneben; Fischerei beides (Steg auf Wasser
  mit weniger Ertrag, Boot am Ufer mit mehr Ertrag); Regeln für alle Rohstoffgebäude.
- Branch / Basis: `arena/84679235-0815games-github-io`, Basis `72cba04` (`main`).
- Änderungen / Dateien:
  - `data/buildings.json`: `placement` je Gebäude (Gelände, Nachbarschaft, Hinweistext). Farm: `perField`.
    Fischerei: `modes` (Steg 0,6, Boot 1,3). Mine: Bergbonus 1,2. Perlenhütte: Wasser, Bonus 1,4. Imkerei: Wald daneben.
  - `data/economy.json`: `fields` (10 Münzen, 2 Holz je Feld).
  - `src/domain/placement.js` (neu): `checkPlacement`, Felder-Helfer, Nachbarschaft.
  - `src/domain/engine.js`: `placeBuilding` prüft Regeln; neu `plantField`, `removeField`; Produktion über `ratePerMin`.
  - `src/domain/economy.js`: Betriebsart-Faktor; `ratePerMin` für Farm = Felder × Grundrate.
  - `src/domain/terrain.js`: Berge (Hochland 2–3 Züge, andere Biome höchstens einer, klein); Startfläche garantiert
    mindestens 4 Wald und 2 Fels (sonst fehlt Holz im Hochland, dort gab es keinen Wald).
  - `src/world/art.js`, `src/world/scene.js`: Berggipfel, Ackerfurchen.
  - `src/main.js`: Bauauswahl zeigt Regel und sperrt Bauen; Farm-Panel mit Feldern anlegen/entfernen; Betriebsart.
  - `firebase/database.rules.json`: Gelände `mountain` erlaubt (**Regeländerung**).
  - `scripts/simulate-balance.mjs`: Bot hält Platzregeln ein, legt Felder an, baut höchstens 5 Lager.
  - Tests: `tests/placement.test.mjs` (neu, 17 Tests), `tests/domain.test.mjs` (3 Tests angepasst).
  - `src/patch-notes.mjs`: Stadtchronik `20261125-zoom3` (DE/EN). Cache-Welle `20261125-zoom3`.
- Bestehende Gebäude auf anderem Gelände bleiben stehen und produzieren weiter. Nur neue Platzierungen werden geprüft.
  Bestehende Farmen ohne Felder liefern ab jetzt nichts, bis Felder angelegt sind.
- Prüfungen (lokal, Node 22.22.3):
  - `npm test`: 146 Tests, 146 pass, 0 fail.
  - `npm run check`: kein Fehler, 3 Hinweise.
  - `npm run simulate` (Bot, 30 Tage, 2 × 15 min aktiv je Tag). Ergebnis nach dieser Änderung:
    - Stadtlevel 5 nach ca. 2,6 bis 3,6 aktiven Stunden. Korridor 4 bis 8 wird unterschritten (zu früh).
    - Stadtlevel 10: Deepwoods nach 13,5 h (Korridor 11 bis 13, knapp darüber). Highlands, Coast, Riverlands
      nicht in 30 Tagen (Level 9, 9, 8).
    - Vor dieser Änderung (Stand `72cba04`): Deepwoods 11,3 h, Highlands 10,9 h, Riverlands und Coast ohne Level 10.
    - Die Balance-Kurve ist damit **nicht** eingehalten. Die Korridor-Zahlen sind nicht geändert worden.
  - Nicht geprüft: Darstellung im Browser (Berge, Felder, Bauauswahl), Vercel-Vorschau, Firebase-Regeln im Emulator.
- Git / PR / Veröffentlichung: Commit folgt. Regeln **nicht** in Firebase veröffentlicht. Der Betreiber muss
  `firebase/database.rules.json` erneut einspielen (siehe Hinweis im Antworttext).
- Offen / nächster Schritt:
  - Balance: Level 5 zu früh, Level 10 zu spät bzw. nicht erreicht. Entscheidung nötig: Feldplätze, XP oder Kartenform anpassen.
  - Wald-Regeneration und Fischbestände (Ökosystem im engeren Sinn) sind noch nicht umgesetzt.
  - Browser-Prüfung der neuen Oberfläche.

### TTT-0049 – Ökosystem wirkt: Wald, Fisch, Boden; Imkerei mit Blüten (Welle `20261125-eco1`)

- Ziel: Ökosystem aus TTT-0048 in der Engine verdrahten (Erschöpfung und Erholung), Felder erneuerbar machen,
  Imkerei nach Vorgabe „Wald oder Blüten“ (Blüten = Wiese).
- Dateien:
  - `src/domain/engine.js`: `depleteFor` (Sägewerk senkt Waldbestand, Fischerei senkt Fischbestand der Fangkachel,
    Farm senkt Bodenfruchtbarkeit der Felder), `regrow` (Erholung je Minute), neu `renewField`.
  - `data/economy.json`: `ecology.forest.wearPerUnit` 0,05 → 0,1; `ecology.fish.wearPerUnit` 0,05 → 0,08
    (bei 0,05 blieb der Bestand bei 100 %, Verbrauch < Erholung).
  - `data/buildings.json`: Imkerei `near.terrain` = `["forest", "meadow"]`.
  - `src/domain/placement.js`: `near` akzeptiert eine Liste.
  - `src/main.js`: Gebäudeansicht zeigt Waldbestand und Fischbestand; Felder zeigen Boden und Button „Erneuern“.
  - `scripts/simulate-balance.mjs`: Bot erneuert ausgelaugte Felder.
  - `src/patch-notes.mjs`: Stadtchronik `20261125-eco1` (DE/EN).
  - `tests/placement.test.mjs`: neuer Test Imkerei Wald/Wiese; Pearl-Test angepasst.
  - Cache-Welle `20261125-zoom3` → `20261125-eco1` (20 Dateien, 64 Vorkommen).
- Tests (lokal, Node 22.22.3):
  - `npm test`: 147 Tests, 147 pass, 0 fail.
  - `npm run check`: kein Fehler, 3 Hinweise. `patch.mjs check --fast` ohne Fehler.
  - Ökosystem-Probe: Sägewerk auf einer Waldkachel senkt den Bestand in einer Stunde auf ca. 12 %; danach stabil.
    (Vor der Verbrauchsanpassung blieb der Bestand bei 100 %.)
  - `npm run simulate` (30 Tage, Bot): Tiefwald Stadtlevel 10 nach 13,5 h; Hochland Level 10 erreicht (vorher 9);
    Küste Level 9; Riverlands Level 8.
- Grenzen / offen:
  - **Balance nicht im Korridor.** Stadtlevel 5 zu früh (2,6 bis 3,6 h, Ziel 4 bis 8 h). Stadtlevel 10 in
    Küste und Riverlands nicht erreicht. Korridor unverändert gelassen. Entscheidung nötig.
  - Browser-/Vercel-Prüfung der neuen Oberfläche noch nicht erfolgt.
  - Keine Firebase-Regeländerung in diesem Schritt.
  - Vor dem Merge keine Geräteabnahme; Commit, PR und Merge erfolgen nach diesem Eintrag.

### TTT-0050 – Balance: Stadtlevel über Ertrag, Höchststufe 10 (Welle `20261125-bal1`)

- Ziel: Stadtlevel 5 nach ca. 4–8 aktiven Stunden, Stadtlevel 10 nach ca. 11–13 Stunden (Ziel 12), Freibriefe ab
  Stadtlevel 10. Auftrag des Nutzers: sinnvolles Balancing-System, Höchststufe und Freibriefe frei wählbar.
- Befund (Simulation, vorher): Die Stadt-XP kamen fast nur aus Upgrades. Upgrade-XP = 5·L² explodierte bei hohen
  Stufen. Gleichzeitig blieb der Bot nach ca. 3 aktiven Stunden stehen: Das 7×7-Raster war voll, die nächste Stufe
  brauchte aber XP. Ergebnis: Stadtlevel 4 bis 5, dann keine Entwicklung mehr. Ohne Stufenerweiterung kein Platz.
- Änderungen:
  - `src/domain/engine.js`: Upgrade-XP linear (5 × neue Stufe, nicht quadratisch). Neu: Verkaufserlöse und
    Konvoi-Auszahlungen geben zusätzlich XP je Münze (`xp.perCoin` = 1).
  - `data/economy.json`: `townLevelThresholds` auf 10 Stufen (Höchststufe 10). Schwellen 765 000 (Stufe 5) bis
    1 980 000 (Stufe 10), Stufen 1 bis 4 unverändert. `xp.perCoin` neu.
  - `tests/domain.test.mjs`, `tests/convoys.test.mjs`: Erwartungen an neue XP-Formel und Schwellen angepasst.
  - `src/patch-notes.mjs`: Stadtchronik `20261125-bal1` (DE/EN).
  - Cache-Welle `20261125-eco1` → `20261125-bal1`.
- Tests (lokal, Node 22.22.3):
  - `npm test`: 147 Tests, 147 pass, 0 fail.
  - `npm run check`: kein Fehler; `patch.mjs check --fast` ohne Fehler (Hinweis zu diesem Eintrag ist damit erledigt).
  - `npm run simulate` (30 Tage, Bot), aktive Stunden:
    - Stadtlevel 5: Riverlands 5,5 · Tiefwald 8,0 · Hochland 5,5 · Küste 5,3 — alle im Korridor 4 bis 8.
    - Stadtlevel 10: Riverlands 11,3 · Tiefwald 13,9 · Hochland 13,0 · Küste 10,0 — Korridor 11 bis 13.
      Abweichung: Tiefwald 0,9 h über dem Korridor, Küste 1,0 h darunter.
    - Zwischen 0,85 und 0,9 Faktor getestet. Keiner passt für alle vier Biome. Die Spanne der Biome ist die Grenze.
- Grenzen / offen:
  - Tiefwald und Küste liegen bei Stufe 10 außerhalb des Korridors. Ursache: unterschiedliche Erträge je Biom.
    Lösung wäre eine biomeabhängige Stufenkurve oder ein Ausgleich bei Biomen mit viel ungenutztem Geld
    (Tiefwald endet mit ca. 480 000 Münzen ungenutzt, weil dem Bot Platz fehlt). Entscheidung nötig.
  - Freibrief-Stärke (Perk-Werte, Anzahl Freibriefe) nicht verändert.
  - Browser-/Vercel-Prüfung nicht erfolgt. Keine Firebase-Regeländerung.
  - Commit, PR und Merge nach diesem Eintrag.

### TTT-0051 – Balance Tiefwald: Markt, Schwellen 1,1× (Welle `20261125-bal2`)

- Auftrag des Nutzers („2“): Tiefwald ausbauen, Platz- und Materialproblem lösen.
- Befund: Tiefwald endete mit ca. 480 000 ungenutzten Münzen. Das Raster war voll (81 Gebäude, Felder dazu). Waren
  stauten sich am Lagerlimit (560 je Ware), weil der Bot nie einen Marktplatz baute. Verkäufe bringen XP, der Bot
  kam deshalb nicht voran. Eisen fehlt (kein Berg in Tiefwald), Salz kaum vorhanden.
- Änderungen:
  - `scripts/simulate-balance.mjs`: Bot-Regel Marktplatz. Ist ein Lager zu mehr als 50 % voll, baut der Bot einen
    Marktplatz (einmal) und bringt ihn auf Stufe. Spielregel selbst unverändert.
  - `data/economy.json`: `townLevelThresholds` Stufen 5 bis 10 mit Faktor 1,1 gegenüber TTT-0050
    (935 000 bis 2 420 000 XP).
  - `tests/domain.test.mjs`: Schwellen-Erwartungen angepasst.
  - `src/patch-notes.mjs`: Stadtchronik `20261125-bal2` (DE/EN).
  - Cache-Welle `20261125-bal1` → `20261125-bal2`.
- Tests (lokal, Node 22.22.3):
  - `npm test`: 147 Tests, 147 pass, 0 fail. `npm run check`: kein Fehler.
  - `npm run simulate` (30 Tage, aktive Stunden):
    - Stadtlevel 5 (Faktor 1,1): Riverlands 6,5 · Tiefwald 6,3 · Hochland 5,3 · Küste 4,0. Alle im Korridor 4 bis 8.
    - Stadtlevel 10 (Faktor 1,1): **Tiefwald 12,5 im Korridor** (11 bis 13). Riverlands 13,8 · Hochland 10,5 · Küste 7,8 außerhalb.
- Grenzen / offen:
  - Ein einziger Schwellenwert passt nicht für alle Biome. Ursache: XP kommen aus verkauften Waren. Küste verkauft am
    meisten und ist deshalb zu schnell, Riverlands verkauft wenig und ist zu langsam. Lösung wäre ein biomeabhängiger
    XP-Faktor für Verkäufe (Entscheidung nötig).
  - Browser-/Vercel-Prüfung nicht erfolgt. Keine Firebase-Regeländerung.

### TTT-0052 – Biomeabhängige Faktoren: XP-Ausgleich je Biom (Welle `20261125-bal3`)

- Auftrag des Nutzers: alle biomeabhängigen Faktoren angehen. Ziel: jedes Biom Stadtlevel 5 nach ca. 4 bis 8 aktiven
  Stunden und Stadtlevel 10 nach 11 bis 13 Stunden.
- Biomeabhängig sind im Spiel: Produktionsfaktor je Ressourcenklasse (abundant 1,5 / neutral 1,0 / scarce 0,25),
  Verkaufsfreigabe (scarce nicht verkauft), Händler-Gewichtung, Gelände, XP aus Verkäufen und Konvois.
- Entscheidung: Die Ertragsfaktoren und Verkaufsregeln bleiben, weil sie das Profil der Biome ausmachen (Tiefwald
  Holz, Küste Salz, Hochland Stein). Ausgeglichen wird der Stadtfortschritt: XP je verdienter Münze mit einem
  Biom-Faktor. Der Ausgleich ist eine Zahl je Biom in `data/economy.json` (`xp.biomeFactor`).
- Änderungen:
  - `src/domain/engine.js`: `coinXp(s, data)` (XP je Münze × Biom-Faktor) für Verkäufe und Konvoi-Auszahlungen.
  - `data/economy.json`: `xp.biomeFactor` = Riverlands 1,15 · Tiefwald 1,051 · Hochland 0,875 · Küste 0,639.
  - `tests/convoys.test.mjs`: XP-Erwartung mit Biom-Faktor, Toleranzvergleich.
  - `src/patch-notes.mjs`: Stadtchronik `20261125-bal3` (DE/EN).
  - Cache-Welle `20261125-bal2` → `20261125-bal3`.
- Kalibrierung: vier Schleifen (Faktor × Verhältnis Stufe-10-Zeit / 12 h). Konvergiert nach drei Schleifen.
- Tests (lokal, Node 22.22.3):
  - `npm test`: 147 Tests, 147 pass, 0 fail. `npm run check`: kein Fehler.
  - `npm run simulate` (30 Tage, aktive Stunden):
    - Stadtlevel 5: Riverlands 5,8 · Tiefwald 6,0 · Hochland 6,0 · Küste 6,0. Alle im Korridor 4 bis 8.
    - Stadtlevel 10: Riverlands 12,0 · Tiefwald 12,0 · Hochland 12,0 · Küste 12,0. Alle im Korridor 11 bis 13.
- Grenzen / offen:
  - Der Bot ist ein Modell. Echte Spieler können anders vorgehen. Der Ausgleich gilt für den Bot-Pfad.
  - Die Ertragsfaktoren je Biom (0,25 bis 1,5) sind unverändert. Eine Änderung dort würde die Biom-Identität treffen
    und ist eine Designentscheidung.
  - Browser-/Vercel-Prüfung nicht erfolgt. Keine Firebase-Regeländerung.

### TTT-0053 – Fehler beim Erstellen einer neuen Stadt (Welle `20261125-bal4`)

- Meldung des Nutzers (F12-Konsole, Build 20261125-bal3): `TypeError: Cannot read properties of null (reading 'townLevel')`
  in `main.js` (`getModel().unlocked`), aufgerufen aus `scene.js` `renderWorld` und `board.js` (Zeichenlauf). Die
  Meldung wiederholte sich in jedem Frame.
- Ursache: Der Zeichenlauf des Spielbretts läuft auch, wenn keine Stadt geladen ist (`state === null`, beim Erstellen
  einer neuen Stadt). `unlocked` las dann `state.townLevel`.
- Änderung: `src/main.js` (zwei Stellen, Spielbrett und zweites Brett): `unlocked` gibt `false` zurück, solange kein
  Stand geladen ist.
- Cache-Welle `20261125-bal3` → `20261125-bal4`. Stadtchronik DE/EN.
- Tests: `npm test` siehe Lauf unten; `npm run check` ohne Fehler.
- Grenzen: Der Fehler ließ sich in der Sandbox nicht direkt auslösen, weil die Firebase-Module von
  `gstatic.com` nicht erreichbar sind und das Spiel dort nicht startet. Die Korrektur folgt aus dem Code, nicht aus
  einem Lauf im Spiel. Die Prüfung im Live-Spiel steht aus.
- Kein Vercel verwendet (Nutzerwunsch). Keine Firebase-Regeländerung.

### TTT-0054 – Handy-Zoom bis an die Gebäude (Welle `20261125-bal5`)

- Auftrag des Nutzers: auf dem Handy so nah heranzoomen wie am Desktop.
- Ursache: Die Grundgröße der Karte (`base = min(W/1400, H/880)`) ist auf schmalen Bildschirmen klein. Die Obergrenze
  `K_MAX = 2,6` ergab dann nur einen Weltmaßstab von etwa 0,7. Die Detailansicht beginnt aber erst bei 0,75
  (`DETAIL_MIN_ZOOM`), das Handy erreichte sie also nicht.
- Änderung: `src/world/board.js`: `cameraMaxK(base)` rechnet die Obergrenze in Weltmaßstab. Der Desktop-Wert bleibt
  (2,6), Handys erhalten dieselbe Nähe (Weltmaßstab 2,36). Gilt für Pinch, Mausrad und Tasten.
- Neu: `tests/board-zoom.test.mjs` (4 Tests).
- Cache-Welle `20261125-bal4` → `20261125-bal5`. Stadtchronik DE/EN.
- Tests: `npm test` 151 Tests, 151 pass, 0 fail. `npm run check` ohne Fehler.
- Grenzen: Nicht im Gerät geprüft. Die Firebase-Meldungen (permission_denied bei `profiles` und `sessions`) sind
  **nicht** Teil dieses Patches. Die Regeln im Repo passen zu den geschriebenen Daten. Vermutlich läuft in der
  Firebase-Konsole noch eine ältere Fassung. Prüfung ausstehend (siehe Antworttext). Keine Regeländerung in diesem Patch.

### TTT-0055 – Startgebiet entschärfen und Inventar-Leiste (Welle `20261125-bal6`)

- Auftrag des Nutzers: Der Nebel verdeckt den Anfang, weil im Startbereich zu viel Wasser, Wald und Berg liegt.
  Option 2 gewählt (Startlayout entschärfen, kein Feldkauf). Zusätzlich: die orangene Leiste „Lager und Geld“ ist zu
  grell. Sie soll ruhiger aussehen und anders heißen (Ressourcen oder Inventar).
- Änderung Generator: `src/domain/terrain.js`. In der 6×6-Startfläche höchstens 4 Wasserkacheln (überzählige werden
  Furt-Strand). Mindestens 12 Wiesenkacheln. Die Umwandlung betrifft nur Wald und Fels oberhalb der Mindestmengen
  (Wald 4, Fels 2 bleiben). Berge werden nicht umgewandelt.
- Messung (400 Seeds je Biom, nur die 36 Startfelder):
  - Flusslande: Wasser Ø 4,0 (vorher Ø 5,8), Wiese Ø 22,5 (vorher Ø 23,5), Minimum Wiese 19.
  - Tiefwald: Wasser Ø 3,7, Wiese Ø 12,9 (vorher Ø 12,5), Minimum Wiese 12.
  - Hochland: Wasser 0, Wiese Ø 14,4, Minimum Wiese 11 (vorher nicht gemessen). Die Berge belegen Felder, die sich
    nicht umwandeln lassen. Das Ziel „12“ gilt daher nicht in jedem Hochland-Start.
  - Küste: Wasser Ø 1,8, Wiese Ø 20,2, Minimum Wiese 15.
- Änderung Anzeige: `index.html` (Titel und Aria-Labels „Inventar“), `src/tutorial.js` (Texte), `style.css` (Leiste
  hell, dünner Rahmen, Balken grau-braun, Rot nur bei vollem Lager). Die Logik der Leiste bleibt unverändert.
- Cache-Welle `20261125-bal5` → `20261125-bal6`. Stadtchronik DE/EN.
- Grenzen: Nicht im Browser oder Gerät geprüft. Das Biom-Gleichgewicht (Ertrag, XP) ist nicht neu gerechnet. Die
  Startwerte ändern sich leicht, daher ist eine neue Simulationsrunde sinnvoll. Historische Einträge nennen weiter
  „Lager und Geld“. Keine Firebase-Regeländerung.

### TTT-0056 – Freundschaftsanfragen: Popup nachholen (Welle `20261125-bal7`)

- Auftrag des Nutzers: Freundschaftsanfragen (Popup und Badge) prüfen und fertigstellen. Badge und Popup waren
  bereits gebaut (`src/main.js`, `src/friend-requests.js`, `style.css`).
- Lücken, die im Code gefunden wurden:
  - Kam eine Anfrage, bevor die Stadt geladen war, blieb das Popup aus. Nachgeholt wurde es nie.
  - Lief ein anderes Fenster (Freunde, Lager, Angebot), blieb das Popup aus. Nach dem Schließen kam es nicht wieder.
- Änderung:
  - `src/friend-requests.js`: `canShowRequestPopup(...)` als reine Prüfung (Stadt geladen, gleiches Konto, kein Fenster offen).
  - `src/main.js`: Prüfung nutzt diese Funktion. Nachprüfung beim Schließen von `#dlg` und `#stock-sheet` sowie beim Spielstart (`startGame`).
- Tests: `tests/friend-requests.test.mjs` +1 Test (fünf Fälle der Prüfung). Probe: ohne die Fensterbedingung wird der Test rot,
  mit ihr grün. `npm test` 152/152 grün, `npm run check` ohne Fehler.
- Cache-Welle `20261125-bal6` → `20261125-bal7`. Stadtchronik DE/EN.
- Grenzen / offen:
  - Der Zwei-Konten-Test auf zwei Geräten steht aus (Nutzer). Im Sandbox-Browser ist Firebase nicht erreichbar, daher keine Live-Prüfung.
  - Die Regeln für `friendRequests` und `friends` sind unverändert. Sie passen zum Ablauf (Anfrage senden, annehmen, ablehnen).
  - Keine Firebase-Regeländerung.

### TTT-0058 – Siedlungen: Regeln und Tests (lokal, noch nicht im Spiel)

- Auftrag des Nutzers: Wohnhäuser mit Bevölkerung, automatische Zuweisung zu Produktionsgebäuden mit
  manueller Möglichkeit, Tageslohn, fünf sichtbare Stufen. Erste Version nur Arbeitszuweisung, ohne Bedürfnisse.
- Entscheidungen (Nutzer, 2026-11-25): Zuweisung automatisch, dort wo es sinnvoll ist. Manuell möglich.
  Fünf Stufen. Lohn je Arbeiter und Tag, automatisch abgezogen (Option B).
- Neu:
  - `src/domain/settlement.js`: Stufe je Gebäude, Kapazität, Wachstum (mit Bruchteil), Besetzungsfaktor,
    Lohn je Minute, automatische und manuelle Zuweisung (Pendelbereich 3 Felder).
  - `data/settlements.json`: Startwerte (Kapazität 2 bis 10, Wachstum 0,05 je Minute, Lohn 6 je Tag,
    drei Arbeitsplätze je Produktionsgebäude, Stufen ab Stadtlevel 1, 6, 12, 20, 28).
  - `tests/settlement.test.mjs`: 9 Tests.
- Nicht im Spiel: Das Modul wird von keinem Spielcode importiert. Kein Spielstand, keine Anzeige, keine Welle.
- Tests: `node --test tests/settlement.test.mjs` 9/9 grün. Probe: ohne Pendelbereich-Prüfung wird ein Test rot.
  `npm test` 161/161 grün.
- Grenzen / offen:
  - Die Zahlen sind Startwerte. Lohn, Wachstum und Ertrag müssen in der Balance-Simulation geprüft werden,
    bevor sie ins Spiel kommen.
  - Der Besetzungsfaktor (50 bis 100 %) ist eine Annahme. Sie soll mit den Spielern geprüft werden.
  - Noch nicht umgesetzt: Anbindung an Spielstand und Gebäude-Upgrades, Anzeige, Gestalten der fünf Stufen.
  - Keine Firebase-Regeländerung. Kein Vercel.

### TTT-0059 – Siedlungen: Anbindung an den Spielstand (lokal, nicht veröffentlicht)

- Auftrag des Nutzers: Siedlungen im Spiel. Automatische Zuweisung, manuelle Zuweisung möglich, Lohn je Arbeiter
  und Tag, Wachstum bis zur Kapazität.
- Neu im Spiel (lokal):
  - Gebäude `house` (Wohnhaus) in `data/buildings.json`, ab Stadtlevel 2, auf Land, Kosten 120 Münzen und 8 Holz.
  - Werte in `data/economy.json` unter `settlements` (Kapazität je Stufe, Wachstum 0,05 je Minute, Lohn 6 je Tag,
    drei Arbeitsplätze, Pendelbereich 3, Besetzungsbonus +25 %).
  - `src/domain/engine.js`: Bewohner wachsen bei jedem Zeitschritt. Die Zuweisung wird neu berechnet. Der Lohn
    wird von den Münzen abgezogen (nicht unter 0). Produktion mit Besetzungsfaktor. Neue Aktion
    `setWorkerAssignment` (manuelle Zuweisung, wird abgelehnt bei Entfernung oder fehlendem Platz).
  - `src/main.js`: Detailansicht zeigt für Wohnhäuser die Bewohnerzahl (noch ohne Zuweisungs-Auswahl).
  - Speicherung: Bewohner und manuelle Zuweisung liegen innerhalb des Kachel-Eintrags (`pop`, `progress`, `manual`).
    Die Firebase-Regeln erlauben das ohne Änderung. `firebase/database.rules.json` ist unverändert.
- Entscheidung, die von der vorherigen Notiz abweicht: Ein Betrieb ohne Arbeiter produziert weiter (Faktor 1). Voll
  besetzt bringt er +25 %. Die Vorfassung (ohne Arbeiter 0) hätte alle bestehenden Städte auf null gesetzt. Ob der
  Betrieb ohne Arbeiter wirklich nichts bringen soll, ist eine Balance-Entscheidung. Schalter: `unstaffedFactor`.
- Tests: `tests/settlement.test.mjs` 13 Tests (Regeln und Engine). Probe: ohne Pendelbereich-Prüfung wird ein Test rot.
  `npm test` 165/165 grün. `npm run check` ohne Fehler.
- Keine Welle und keine Veröffentlichung in diesem Schritt. Die Bewohner-Anzeige in der Detailansicht ist nur ein Text.
- Grenzen / offen:
  - Keine Zuweisungs-Auswahl im Spiel (Schritt 2). Keine fünf Gestalten (Schritt 3).
  - Lohn: Bei zu wenig Münzen bleibt die Arbeiterzahl gleich. Gehen Arbeiter bei fehlendem Lohn? Nicht umgesetzt.
  - Die Balance-Simulation kennt Siedlungen noch nicht. Ohne sie sind Lohn, Wachstum und Bonus Schätzungen.
  - Die Produktionsrate in der Anzeige (`ratePerMin`) berücksichtigt den Besetzungsfaktor noch nicht.

### TTT-0060 – Siedlungen: Zuweisung im Spiel (lokal, nicht veröffentlicht)

- Auftrag des Nutzers: „Weiter“, also Schritt 2 (Anzeige und Zuweisung im Spiel).
- Neu:
  - Produktionsgebäude: Abschnitt „Arbeiter“ im Feld-Fenster. Zeigt Besetzung (X von 3), Faktor, manuell und
    automatisch. Darunter die Wohnhäuser im Umkreis von 3 Feldern mit Bewohnern und freien Plätzen, „−“ und „+“.
  - Wohnhaus: Bewohner p / Kapazität, Zahl der Arbeiter in Betrieben, freie Bewohner.
  - Produktionsrate im Fenster berücksichtigt jetzt den Besetzungsfaktor.
  - Fehlertexte für die neuen Fehler (`tooFar`, `noRoom`, `notHouse`, `notProducer`, `badAmount`).
  - `src/domain/engine.js`: `staffing(state, data)` als Lesezugriff für die Anzeige.
  - `src/main.js`: Aktion `worker` ruft `setWorkerAssignment` über die übliche `dispatch`-Schiene auf.
- Tests: `tests/settlement.test.mjs` 14 Tests (eins neu für `staffing`). `npm test` 166/166 grün. `npm run check` ohne Fehler.
- Grenzen / offen:
  - Die Anzeige ist nicht im Browser geprüft. Firebase ist in der Sandbox nicht erreichbar, das Spiel startet dort
    nicht. Die Logik ist mit Tests belegt, das Aussehen nicht.
  - Gestalten der fünf Stufen (Schritt 3) fehlen.
  - Die Frage „Betrieb ohne Arbeiter: normal oder null?“ ist offen. Aktuell gilt normal + Bonus bei voller Besetzung.
  - Keine Welle, keine Veröffentlichung, keine Firebase-Regeländerung.

### TTT-0061 – Siedlungen: fünf sichtbare Stufen (lokal, nicht veröffentlicht)

- Auftrag des Nutzers: „jedes Mal einen sichtbaren Unterschied“ bei Upgrades, fünf Stufen.
- Vorher: Das Wohnhaus hatte keine Zeichnung. `drawBuilding` kehrte dann sofort zurück, Häuser blieben unsichtbar.
  Upgrades wuchsen nur um etwa 1,2 % je Stufe.
- Neu:
  - `src/world/art.js`: Zeichnung für das Wohnhaus (`house`). Stufenteile über `stageDecor`:
    2 Fahne · 3 Zaun mit Büschen · 4 Schornstein und Laternen · 5 goldene Kante und Funkeln.
  - `src/world/scene.js`: berechnet die Stufe aus `economy.settlements.stages` und übergibt sie an `drawBuilding`.
    Die Schwellen (Stadtlevel 1, 6, 12, 20, 28) stammen aus den Daten, nicht aus dem Zeichencode.
  - `tests/world-stages.test.mjs`: 4 Tests mit einem Protokoll-Kontext. Jede Stufe erzeugt mehr Zeichenbefehle als die
    vorige, und Stufe 5 unterscheidet sich von Stufe 1. Probe: Stufe 5 wirkungslos gemacht, Test wird rot.
- Tests: `npm test` 170/170 grün. `npm run check` ohne Fehler.
- Grenzen / offen:
  - Nicht im Browser angesehen. Die Testumgebung mit Browser ist in der Sandbox nicht mehr vorhanden. Die Stufen sind
    durch Befehlszählung belegt, nicht durch Blick auf das Bild. Bitte am Gerät prüfen, ob Fahne und Zaun
    bei jedem Gebäude passen. Bei hohen Gebäuden (Mine, Turm) kann etwas verdeckt sein.
  - Die Stufenteile sind bei allen Gebäuden gleich (Fahne, Zaun, Schornstein, Gold). Gebäudespezifische Gestalten
    pro Stufe sind nicht umgesetzt.
  - Keine Welle, keine Veröffentlichung, keine Firebase-Regeländerung.

### TTT-0062 – Balance-Simulation: Bot baut Wohnhäuser (lokal, nicht veröffentlicht)

- Auftrag des Nutzers: Balance-Simulation um Siedlungen erweitern, Korridore einhalten.
- Befund: Ohne Schwelle verdrängen Wohnhäuser die Produktion. Küste hatte am Ende nur 7 von 49 freigeschalteten Feldern frei
  und blieb bei Stadtlevel 4. Hauskosten, Wachstum, Lohn und Bedarfsanteil allein bringen keine Lösung für alle Biome.
- Geändert: nur `scripts/simulate-balance.mjs`. Der Bot baut Wohnhäuser nur
  - ab Stadtlevel 5 (`HOUSE_MIN_LEVEL`),
  - ab 8 Produzenten (`HOUSE_MIN_PRODUCERS`),
  - solange mindestens 10 freie Landfelder übrig bleiben (`HOUSE_LAND_RESERVE`),
  - und solange die Bewohner unter 60 % der Arbeitsplätze liegen (`HOUSE_NEED`).
  Volle Häuser werden ausgebaut, wenn Münzen und Holz reichen.
- Wichtig: Das ist eine Regel des Bots, keine Spielregel. Spielerinnen können Wohnhäuser weiter ab Stadtlevel 2 bauen.
  Die Schwelle 5 wurde gewählt, weil sie alle Korridore hält. Sie ist nicht aus einer Spielerbeobachtung abgeleitet.
- Messung (`npm run simulate`, 30 Tage): alle Meilensteine in allen vier Biomen im Korridor.
  Stadtlevel 5 zwischen 5,8 und 6,0 h, Stadtlevel 10 zwischen 12,0 und 13,0 h aktiver Zeit.
- Verworfene Versuche (nicht wieder versuchen): Hauskosten 60 oder Wachstum 0,1 allein; Lohn 0; Bedarfsanteil 0,3, 0,15, 0,08;
  Hausbau nur auf Wiese mit Reserve; Hausbau auf dem Gelände mit den meisten freien Feldern.
- Tests: `npm test` 170/170 grün. `npm run check` ohne Fehler.
- Grenzen / offen:
  - Die Testsuite prüft die Korridore nicht, nur Invarianten. Deshalb hier die Messung im Eintrag.
  - Balance-Werte in `data/` unverändert.
  - Keine Welle, keine Veröffentlichung, keine Firebase-Regeländerung.

### TTT-0063 – Siedlungen: gebäudespezifische Akzente ab Stufe 3 (lokal, nicht veröffentlicht)

- Auftrag des Nutzers: „Ja weiter“ zu Schritt 3 (Gestalten je Gebäude; Basisstufen aus TTT-0061 bleiben).
- Neu: `src/world/art.js`. Jedes Gebäude bekommt ab Stufe 3 ein eigenes Requisit vorne links (`ACCENT`):
  Rathaus Doppelsäule · Wohnhaus Blumen · Hof Säcke · Sägewerk Holzstapel · Steinbruch Steine · Lager Kisten ·
  Imkerei Bienenstock · Fischerei Netz mit Fischen · Markt Markise · Saline Salzhaufen · Mine Lore · Perlenhütte Muscheln.
  Die gemeinsamen Stufenteile (Fahne, Zaun, Schornstein, Gold) bleiben unverändert.
- Tests: `tests/world-stages.test.mjs` 5 Tests. Neu: Stufe 3 ist mehr als Stufe 2, und kein Gebäude zeigt denselben Akzent
  wie ein anderes (Befehlsnamen mit Zahlen verglichen). Probe: Akzent abgeschaltet, Test wird rot.
- `npm test` 171/171 grün. `npm run check` ohne Fehler.
- Grenzen / offen:
  - Nicht im Browser angesehen. Die Requisiten sind durch Befehlszählung und Eindeutigkeit belegt, nicht durch Blick auf das Bild.
    Bitte am Gerät prüfen, ob sie bei Zoom 0,75 und darüber lesbar sind und nichts verdecken.
  - Stufe 4 und 5 haben keine eigenen Akzente, nur die gemeinsamen Teile.
  - Keine Welle, keine Veröffentlichung, keine Firebase-Regeländerung.

### TTT-0064 – Siedlungen: Akzente für Stufe 4 und 5 (lokal, nicht veröffentlicht)

- Auftrag des Nutzers: „Stufe 4 und 5 machen Akzente“, also eigene Teile je Stufe bei jedem Gebäude.
- Neu in `src/world/art.js`:
  - Stufe 4: das Requisit des Gebäudes (`ACCENT`) wird vorne rechts noch einmal gesetzt, verschoben um 0,6 Feld.
  - Stufe 5: goldene Umrandung um beide Requisits vorne, zusätzlich zur bisherigen Kante und dem Funkeln.
- Tests: `tests/world-stages.test.mjs` 6 Tests. Neu: Stufe 4 und 5 fügen je etwas hinzu, die beiden unterscheiden sich,
  und der Stufe-4-Akzent ist je Gebäude verschieden.
- `npm test` grün, `npm run check` ohne Fehler.
- Grenzen / offen:
  - Nicht im Browser angesehen. Ob die Kopie bei Stufe 4 das Gebäude verdeckt oder über die Kachel hinausragt, ist am Gerät zu prüfen.
  - Keine Welle, keine Veröffentlichung, keine Firebase-Regeländerung.

### TTT-0065 – Tutorial: Siedlungen zum Ausprobieren (lokal, nicht veröffentlicht)

- Auftrag des Nutzers: Das Tutorial soll die Siedlungen interaktiv erklären. Man soll es selbst machen, damit man es versteht.
- Neu:
  - `src/tutorial.js`: drei Schritte am Ende. „Wohnhaus bauen“ (Aufgabe `house`), „Arbeit und Lohn“ (Aufgabe `worker`),
    „Stufen der Gebäude“ (ohne Aufgabe). Hilfe-Abschnitt „Siedlungen“.
  - `src/domain/settlement.js`: `tutorialTaskDone(state, task)`, reine Prüfung des Zustands.
  - `src/main.js`: Bei einem Aufgaben-Schritt zeigt die Karte einen Hinweis. Nach jeder Aktion (`dispatch`) wird er
    aktualisiert: „Gut gemacht“ und der Knopf heißt „Weiter“. Vorher heißt er „Später“, damit niemand hängen bleibt
    (zum Beispiel vor Stadtlevel 2).
  - `style.css`: Stil für den Hinweis.
- Tests: `tests/settlement.test.mjs` prüft `tutorialTaskDone` (Haus, Arbeiter, leerer Zustand, unbekannte Aufgabe).
  `npm test` 173/173 grün. `npm run check` ohne Fehler.
- Grenzen / offen:
  - Bestehende Konten mit abgeschlossenem Tutorial (gespeichert als 8 Schritte) sehen die drei neuen Schritte beim
    nächsten Start, weil `maybeStartTutorial` nur bis zur Länge vergleicht. Das ist gewollt als Hinweis auf das Neue,
    kann aber auch als lästig empfunden werden. Entscheidung offen.
  - Nicht im Browser geprüft.

### TTT-0066 – Tutorial: einmal anbieten, Schritt für Schritt prüfen (lokal, nicht veröffentlicht)

- Auftrag des Nutzers: Das Tutorial soll bei Start einer Stadt einmal angeboten werden. Dann von Anfang bis Ende
  durchgeführt werden, mit Gegencheck, ob alles gebaut wurde.
- Angebot: Beim Start erscheint für jeden Stand ohne Angebot (0, und 8 bei alten abgeschlossenen Konten) einmal ein Dialog
  „Anleitung starten“ oder „Nein danke“. Er kommt vor den Neuerungen. Wer den Dialog nur schließt, wird nicht noch
  einmal gefragt. Über Hilfe („Anleitung noch einmal“) geht es jederzeit.
- Aufgaben: „Gebäude bauen“ (Aufgabe `build`), „Wohnhaus bauen“ (`house`), „Arbeit und Lohn“ (`worker`).
  Jede Aufgabe wartet auf die Aktion. „Später“ bleibt immer möglich.
- Check am Ende: Liste mit ✓ und ○ für Gebäude, Wohnhaus und Arbeiter. Die Häkchen aktualisieren sich nach jeder Aktion.
- Gespeicherter Stand (`state.tutorialStep`, Firebase-Regel: beliebige Zahl):
  0 und 8 Angebot noch offen (8 = alte, abgeschlossene Konten), 1 bis 7 alter Lauf, 100 + Schritt neuer Lauf.
  Engine und Admin nehmen jetzt bis 199 statt 99.
- Tests: `tests/tutorial.test.mjs` 3 neue Tests (Zuordnung der Werte, Bereich 199, Bezeichnungen der Check-Liste).
  `tests/settlement.test.mjs`: Aufgabe `build`. `npm test` 176/176 grün. `npm run check` ohne Fehler.
- Grenzen / offen:
  - Die Schritte Spielfeld, Lager, Verkauf, Stadtlevel, Händler und Hilfe sind weiterhin Text. Nur die Bau- und Zuweisungs-
    schritte prüfen die Aktion.
  - Nicht im Browser geprüft.

### TTT-0067 – Tutorial vollständig interaktiv (lokal, nicht veröffentlicht)

- Auftrag des Nutzers: Das Tutorial soll zu 100 Prozent fertig sein, mit allem, was bis jetzt implementiert ist.
- Schritte mit Aufgabe (der Schritt wartet, „Später“ bleibt möglich):
  Feld antippen (`tap`) · Gebäude bauen (`build`) · Inventar öffnen (`stock`) · Verkauf umschalten (`sell`) ·
  Erfahrungsleiste antippen (`xp`) · Eberhards Bereich antippen (`merchant`) · Hilfe öffnen (`help`) ·
  Wohnhaus bauen (`house`) · Arbeiter zuweisen (`worker`) · Gebäude auf Stufe 2 ausbauen (`upgrade`).
- Nur Text: Willkommen, Stufen der Gebäude, Check (am Ende).
- Check am Ende: alle zehn Aufgaben mit ✓ oder ○.
- Aufgaben aus dem Spielstand (`build`, `house`, `worker`, `upgrade`) prüft `tutorialTaskDone` in `settlement.js`.
  Die übrigen (`tap`, `stock`, `sell`, `xp`, `merchant`, `help`) merkt sich der Browser pro Konto
  (`localStorage`, Schlüssel `ttt-tut-tasks-<Stadt-ID>`). Sie gehen so nicht verloren, wenn die Seite neu lädt.
- Hooks in `main.js`: `selectTile`, `openStock`, Verkaufsschalter, `#xp-bar`, `#merchant`, `showHelp`.
- Tests: `tests/tutorial.test.mjs` prüft, dass jede Aufgabe eine Bezeichnung hat und der Check alle gefragten Aufgaben
  enthält. `tests/settlement.test.mjs`: Aufgabe `upgrade` (Stufe 2, Rathaus zählt nicht).
  `npm test` 178/178 grün. `npm run check` ohne Fehler.
- Grenzen / offen:
  - Die Browser-Aufgaben gelten pro Gerät. Auf einem anderen Gerät muss man sie noch einmal machen.
  - Nicht im Browser geprüft.

### TTT-0068 – Neue Stadt: Ansicht springt auf das Rathaus (PR #495, in main)

- Fehler: Beim Neustart im Spiel („Neu beginnen“, oder „Neuer Start“ über Freibriefe) blieb die Kamera der alten Stadt.
  Die neue Stadt lag dann außerhalb des Bildes, und man sah nur den Nebelring um die Mitte. Nach einem Neuladen stimmte
  es, weil das Spielfeld dann neu erzeugt wird.
- Ursache: `createBoard` setzt die Kamera nur beim Erzeugen auf das Rathaus. Der Zustand wird danach ausgetauscht, die Kamera nicht.
- Behebung: `src/world/board.js` bekommt `recenter()` (Kamera auf das Rathaus, Zoom auf Grundgröße). `src/main.js` ruft es
  nach dem Start einer Stadt (`startGame`) und nach „Neuer Start“ auf.
- Prüfung im echten Browser (headless Chromium, außerhalb des Repos): Kamera verschoben, Stadt getauscht, ohne `recenter()`
  liegt das Rathaus außerhalb des Bildes. Mit `recenter()` steht es in der Mitte, der Nebelring liegt richtig.
- Tests: `npm test` 178/178 grün. `npm run check` ohne Fehler.
- Grenzen / offen:
  - Die Prüfung im Browser lief mit einer Testseite, nicht mit dem Spiel selbst (Firebase ist in der Sandbox nicht erreichbar).
    Bitte den Neustart einmal im Spiel prüfen.

### TTT-0069 – Tutorial als Grundstruktur auf der Karte (PR #495, in main)

- Ziel: Das Tutorial baut die Grundstruktur der Stadt direkt auf der Karte nach: Hof, Sägewerk, Steinbruch, Lager, dann Ausbau.
- Dateien: `src/domain/tutorialSpot.js` (neu: freies, legales Feld am Rathaus finden; gebautes Gebäude finden),
  `src/tutorial.js` (Schritte, Bezeichnungen, Aufgaben), `src/domain/settlement.js` (Aufgaben für Hof, Sägewerk, Steinbruch, Lager),
  `src/world/board.js` und `src/world/scene.js` (pulsierende Markierung für das Tutorial-Feld), `src/main.js` (Markierung, Schritte mit Pflicht).
- Ablauf: Bau-Schritte markieren das nächste freie, passende Feld am Rathaus. „Weiter“ wird erst nach dem Bau aktiv (Schaltfläche „Erst bauen“). Ausbau-Schritt markiert den Hof.
- Abschluss-Check: Hof, Sägewerk, Steinbruch, Lager, Antippen, Inventar, Verkauf, Erfahrung, Eberhard, Hilfe, Ausbau.
- Geändert gegenüber TTT-0064: „Wohnhaus bauen“ und „Arbeit und Lohn“ sind nicht mehr Pflicht. Ein Wohnhaus braucht Stadtlevel 2 (2000 Erfahrung).
  Ein Gebäude bringt 20 Erfahrung, im Tutorial ist Stadtlevel 2 nicht zu erreichen. Der Schritt „Stufen“ weist darauf hin.
- Tests: `npm test` 183/183 grün (4 neue in `tests/tutorialSpot.test.mjs`). `npm run check` ohne Fehler.
  Finder auf 160 Testkarten (4 Biome × 40 Seeds): für alle vier Startgebäude ein Feld gefunden.
- Nachweis: Unit-Tests und Logik-Prüfung. Die Markierung wurde im headless Browser ohne Fehler gerendert, ist im Screenshot aber schwach zu sehen.
  Ein vollständiger Durchlauf im echten Spiel steht aus (Firebase in der Sandbox nicht erreichbar).
- Grenze: Wer ein altes, laufendes Tutorial hat, springt an die Stelle derselben Nummer in der neuen Reihenfolge.

### TTT-0070 – Wohnhaus und Arbeiter ab Stadtlevel 2, mit Vorschau auf der Karte (PR #497, in main)

- Ziel: Wohnhaus und Arbeiter sind Teil des Tutorials, sobald Stadtlevel 2 erreicht ist. Das markierte Feld zeigt ein halbdurchsichtiges Bild des fertigen Gebäudes.
- Dateien: `src/tutorial.js` (Schritte „Wohnhaus bauen“ und „Arbeiter zuweisen“ mit `needsLevel: 2`, Check zeigt beide ab Stadtlevel 2, Sonderregel für den alten Endstand 114),
  `src/domain/tutorialSpot.js` (Abstand zu einem Anker, hier Hof), `src/world/board.js` (Markierung mit Vorschau), `src/world/scene.js` (Vorschau-Zeichnung),
  `src/main.js` (Schritte überspringen, solange das Level fehlt; ab Stadtlevel 2 startet der Abschnitt auch bei fertigem Tutorial).
- Vorschläge: Das Wohnhaus wird neben dem Hof markiert, der Arbeiter-Schritt markiert den Hof.
- Tests: `npm test` 185/185 grün (2 neue). `npm run check` ohne Fehler.
- Nachweis: Unit-Tests. Die Vorschau wurde im headless Browser ohne Fehler gezeichnet. Die Zoomstufe der Testaufnahme war zu klein, um das Bild sicher zu beurteilen.
  Ein Durchlauf bis Stadtlevel 2 im echten Spiel steht aus.

### TTT-0071 – Tutorial minimierbar, Spielfeld frei (PR #503, in main)

- Anlass: Das Tutorial lag mittig am unteren Rand. Auf dem Handy verdeckte es Inventar und Spielfeld, man konnte keinen Hof bauen.
- Änderungen: Im Tutorial gibt es oben rechts „–“. Die Karte wird dann zur kleinen Pille unter dem Menü („📖 3/16 · Der Hof“), ein Tipp öffnet sie wieder.
  Bau-, Ausbau-, Arbeiter- und Aufgaben-Schritte starten klein, damit das Spielfeld frei ist. Sobald ein Feld-Fenster aufgeht (Tippen oder Enter), wird das Tutorial klein.
- Dateien: `src/main.js` (`renderTutorialStep`, `minimizeTutorialForPanel`, Aufruf beim Öffnen des Feld-Fensters), `style.css` (`.tut-min`, `.tut-pill`, `.tutorial.mini`).
- Tests: `npm test` 185/185 grün. `npm run check` ohne Fehler.
- Nachweis: Nur Unit-Tests und Prüfung der Logik. Die Darstellung wurde nicht im Browser gegengeprüft, die Testumgebung war nicht verfügbar. Ein Durchlauf im echten Spiel steht aus.

### TTT-0072 – Bau-Fenster: feste Größe, Beschreibung auf Wunsch, Bauen in voller Breite (PR #511, in main)

- Anlass (Screenshot): Die Bau-Karte wechselte mit jedem Gebäude die Größe. Bei viel Vorrat schob sich der „Bauen“-Knopf neben den Kostenchips aus der Karte.
- Änderungen: Die Karte hat feste Höhe (210 px). Name, Kosten und eine Statuszeile stehen oben. Die Beschreibung (Produktion, Platzregel) ist über „Beschreibung“ ein- und ausblendbar und bleibt beim Blättern offen. „Bauen“ ist unten in voller Breite.
- Dateien: `src/main.js` (`buildMenu`, `onPanelClick` für „info“, `buildInfoOpen`), `style.css` (`.panel .cycle .opt`, `.opt-body`, `.opt-foot`).
- Tests: `npm test` 185/185 grün. `npm run check` ohne Fehler.
- Nachweis: Nur Unit-Tests und Logikprüfung. Die Darstellung wurde nicht im Browser gegengeprüft (Testumgebung nicht verfügbar).

### TTT-0073 – Ganze Bau-Karte antippbar, mit Rückfrage (PR #511, in main)

- Änderung: Tippen auf die ganze Bau-Karte startet den Bau. Vorher kommt die Rückfrage „<Gebäude> bauen?“ mit Feld, Münzen und Material. Der Knopf „Bauen“ unten bleibt und tut dasselbe.
- Nicht möglich (gesperrt, zu wenig Vorrat, Gelände): Tippen zeigt den Grund als Hinweis, es kommt keine Rückfrage.
- Dateien: `src/main.js` (`onPanelClick` als async, `[data-action]` statt nur Knöpfen, `buildMenu`), `style.css` (Zeiger auf der Karte).
- Tests: `npm test` 185/185 grün. `npm run check` ohne Fehler.
- Nachweis: Unit-Tests und Logikprüfung. Darstellung und Rückfrage nicht im Browser geprüft.

### TTT-0074 – Welle 20261126-hud1: Erfahrungsleiste klickbar, Stadtchronik, Cache-Welle

- Anlass: Nach den letzten Merges fehlte das Update-Fenster. Die Welle stand noch auf `20261125-bal7`, deshalb zeigte das Spiel keine Neuerungen, und die Cache-Schlüssel der Module blieben alt.
- Fehler: Die Erfahrungsleiste (Tutorial-Schritt „Stadtlevel“) ließ sich nicht antippen. Ursache: Die Kopfzeile der Karte hat `pointer-events: none`, und die Pille darin erbte das. Behebung: `.map-pill { pointer-events: auto; }` in `style.css`.
- Dateien: `style.css`, `tests/hud-clicks.test.mjs` (neu, 2 Tests; der Mutationstest belegt: ohne Regel rot), `src/patch-notes.mjs` (Eintrag `20261126-hud1`, DE und EN), `src/*` und `release-version.json` durch `scripts/patch.mjs bump 20261126-hud1 --apply`.
- Tests: `npm test` 187/187 grün. `npm run check` ohne Fehler.
- Nachweis: Unit-Tests und Mutationstest. Der Klick selbst ist im Browser nicht geprüft (Testumgebung nicht verfügbar).
- Offen: Ein Durchlauf im echten Spiel. Die Welle ist erst nach dem Merge live.

### TTT-0075 – Welle 20261126-arbeit1: Tutorial klappt nicht mehr ein, Arbeiter-Zuweisung

- Fehler 1: Das Tutorial wurde bei jedem Schritt mit Aufgabe wieder klein. Ursache: `showTutorialStep` setzte die Karte jedes Mal auf klein. Behebung: Der Zustand bleibt. Nur ein geöffnetes Feld-Fenster macht die Karte klein.
- Fehler 2: „+“ bei Arbeitern war gesperrt, obwohl ein Bewohner frei war. Ursache: Die Anzeige zählte Bewohner ab, die die Automatik schon einem anderen Betrieb gegeben hatte. Bei einem Haus mit einem Bewohner war so nie eine manuelle Zuweisung möglich. Behebung: Nur Bewohner, die manuell an einen anderen Betrieb gebunden sind, zählen ab. Die Engine hatte den Vorrang schon richtig.
- Dateien: `src/main.js` (`showTutorialStep`, `workersHtml`), `tests/worker-assign.test.mjs` (neu, 2 Tests zur Engine), `src/patch-notes.mjs` (Eintrag `20261126-arbeit1`, DE/EN), Welle per `scripts/patch.mjs bump --apply`.
- Tests: `npm test` 189/189 grün. `npm run check` ohne Fehler.
- Nachweis: Die neuen Tests prüfen die Engine. Die Anzeige in `workersHtml` ist nicht per Test abgedeckt und nicht im Browser geprüft.
- Offen: Ein Durchlauf im echten Spiel (Haus mit einem Bewohner, Hof, „+“).

### TTT-0076 – Welle 20261127-info1: Stadtlevel-Info, Grund bei gesperrtem Arbeiter-+

- Anlass: Rückmeldung, dass die Erfahrungsleiste nichts tut und das Arbeiter-+ nicht geht. Die Live-Welle `20261126-arbeit1` ist ausgerollt, die Ursache am + ist im Test nicht nachstellbar.
- Änderung 1: Ein Tipp auf die Stadtlevel-Pille öffnet ein Infofenster (Fortschritt, nächstes Raster, Erfahrungsquellen aus `data/economy.json`). Das Tutorial-Ziel „Stadtlevel“ zählt weiter.
- Änderung 2: Ist das + gesperrt, steht der Grund daneben („Kein freier Bewohner in diesem Haus“ oder „Betrieb ist voll“).
- Dateien: `src/main.js` (`openLevelInfo`, Pillen-Klick, `workersHtml`), `src/patch-notes.mjs` (Welle `20261127-info1`, DE/EN), Welle per `scripts/patch.mjs bump --apply`.
- Tests: `npm test` 189/189 grün. `npm run check` ohne Fehler.
- Offen: Das + im echten Spiel nicht reproduziert. Genaue Situation vom Nutzer nötig (Anzeige: grau oder aktiv, welcher Text steht bei Haus und Betrieb).

### TTT-0077 – Arbeiter-Hinweis bei voll gebundenem Haus

- Rückmeldung: Haus 4/4 Bewohner, 0 frei, „+“ grau. Ursache: Alle vier sind manuell anderen Betrieben zugewiesen. Das ist so gewollt (manuell vor Automatik), der Hinweis war aber unklar.
- Änderung: Der Hinweis nennt jetzt den Grund: „Alle Bewohner dieses Hauses sind fest anderen Betrieben zugewiesen. Dort mit − einen lösen.“
- Tests: `npm test` 189/189 grün. `npm run check` ohne Fehler.

### TTT-0078 – Welle 20261127-karten1: Kartengrößen 8 bis 16

- Anlass: Nutzer-Auftrag „go“: größere Karten. Reihenfolge: erst Karten, danach Balance und Stresstest über alle Karten und Szenarien.
- Änderung 1: Jede Stadt hat ihre Kartengröße (`state.mapSize`). Neue Städte starten auf 8 × 8. Jeder Freibrief macht die nächste Karte um zwei Felder größer (8, 10, 12, 14, 16), höchstens 16 × 16. Die Größe richtet sich nach der Zahl der Freibrief-Gründungen (`mapSizeFor` in `src/domain/grid.js`).
- Änderung 2: Bestehende Städte ohne Feld bleiben 10 × 10 (`hydrateTown`). Das Terrain ist für 10 × 10 bitgenau wie vorher (geprüft über 1600 Seeds und Biome).
- Änderung 3: Rathaus steht in der Mitte der Karte. Startfläche und Terrain-Generator rechnen relativ zum Rathaus. Bau-Prüfung, Tutorial-Feldsuche, Admin und Weltansicht nutzen die Größe der Stadt (`setBoardSize` in `src/world/scene.js`).
- Änderung 4: Firebase-Regel für `mapSize` (Zahl, 8 bis 16). Die Regel muss mit dem Deploy veröffentlicht werden.
- Dateien: `src/domain/grid.js`, `terrain.js`, `engine.js`, `economy.js`, `placement.js`, `tutorialSpot.js`, `src/main.js`, `src/admin.js`, `src/world/scene.js`, `src/world/board.js`, `firebase/database.rules.json`, `src/patch-notes.mjs`, Welle `20261127-karten1`.
- Tests: `npm test` mit neuem `tests/mapsize.test.mjs` grün. `npm run check` ohne Fehler.
- Offen: Die Freischaltung innerhalb der Karte folgt weiter `gridSizeByTownLevel` (max. 10 × 10). Auf 12 bis 16 großen Karten bleibt damit ein Rand gesperrt. Die Balance (Schritt 2 des Auftrags) ist noch nicht gemacht. Der Browser-Test ist noch nicht gemacht.

### TTT-0079 – Balance-Simulation über alle Kartengrößen (Teilstand)

- Anlass: Nutzer-Auftrag „mach alles fertig“ (Balance und Stresstest über alle Karten und Szenarien).
- Szenarien: Karten 8, 10, 12, 14, 16 × Biome 4 × Seeds 3, je 30 Tage (`node scripts/simulate-balance.mjs --days 30`). Diagnose mit `--diag`.
- Befund 1 (behoben): Auf großen Küstenkarten lag das Wasser außerhalb des freischaltbaren Bereichs. Ohne Fischerei und Salz blieb der Bot bei 28 Gebäuden auf Stufe 4 hängen. Fix: die Küste rückt auf Karten über 10 Feldern nach innen (Versatz `floor((n-10)/2)`). Auf 10×10 unverändert.
- Befund 2 (behoben): Viele Karten hatten fast keinen Fels und Berg, also keinen Stein und kein Eisen. Die Wirtschaft stand (z. B. 10×10 Wald, Seed 777: Stufe 9 nach 30 Tagen). Fix: im freischaltbaren Bereich (ohne Startfläche) mindestens 6 Fels und 3 Berg (`ensureRing`). Bei 10×10 ändert sich dadurch das Gelände neuer Städte; bestehende Städte bleiben unverändert.
- Befund 3 (offen): Die Zeit bis Stufe 10 streut stark nach Seed und Biom (ca. 8 bis 15 h), das Ziel ist 11 bis 13 h. Ein einzelner Stellhebel (Schwelle `townLevelThresholds[9]`, XP-Faktor `riverlands`) verschiebt das Mittel, aber nicht die Streuung. Stand bester Lauf: 12 Verstöße von 60 Szenarien. Die Ausgangswirtschaft hat mit den Terrain-Fixes 19 Verstöße.
- Status: NICHT grün. Die Wirtschaft ist nicht fertig nachjustiert. Nächster Schritt: Ursache der Streuung im Bot oder in der Startphase finden, nicht nur Zahlen verschieben.
- Tests: `npm test` 197/197 grün.

### TTT-0080 – Balance Schritt 2: Bot bewertet nicht verkaufbare Waren kleiner, Stufe-10-Schwelle

- Messung je Schritt (60 Szenarien, 30 Tage, Verstöße gegen den Korridor): Ausgangslage mit Terrain-Fixes 19, nach Bot-Bewertung 13, nach Schwelle 2.250.000 für Stufe 10: 8.
- Änderung 1 (Bot, `scripts/simulate-balance.mjs`): Eine Ware, die nicht verkauft wird (Karg), zählt bei der Bewertung eines Erzeugers nur mit 30 % des Preises. Vorher hat der Bot Erzeuger gebaut, deren Ware liegen blieb.
- Änderung 2 (Wirtschaft, `data/economy.json`): `townLevelThresholds[9]` von 2.420.000 auf 2.250.000.
- Befund: Die Streuung der Stufe-10-Zeit ist noch etwa 4 h (10 bis 14,3 h). Das Korridorfenster ist 2 h. Ein Mittelwert-Hebel reicht nicht.
- Status: NICHT grün, 8 von 60 außerhalb. Nächster Schritt: Verkaufsbewertung im Bot (Vorrat sitzt immer bei der Reserve von 20, daher blind), und die Karg-Frage (Designentscheidung).
- Tests: `npm test` siehe Commit.

### TTT-0081 – Versuch: Sättigung je Ware im Bot (verworfen)

- Versuch 1: Wert eines Erzeugers sinkt mit der Zahl schon gebauter Erzeuger derselben Ware (Halbwert bei 6), Vorratsbezug entfernt. Ergebnis: 43 Verstöße. Flussland bleibt bei Stufe 8 stehen.
- Versuch 2: Sättigung bei 20. Ergebnis: 43 Verstöße, gleiches Muster.
- Versuch 3: Vorratsbezug beibehalten, Sättigung bei 20 als zusätzlicher Faktor. Ergebnis: 23 Verstöße, Hochland zu schnell (ca. 10 h statt 12), Flussland teils zu langsam.
- Entscheidung: Alle drei verworfen. Der Stand aus TTT-0080 (8 Verstöße) bleibt. Der Vorrat ist für den Bot ein wichtiges Signal, auch wenn er nahe der Reserve liegt.

### TTT-0082 – Karg-Waren werden automatisch verkauft (zum halben Preis)

- Entscheidung des Nutzers: Karg-Waren (z. B. Stein in Flussland, Fisch in Deepwoods) werden automatisch verkauft, aber zu `economy.sell.scarceSellFactor` (0,5) des Preises.
- Umsetzung: `sellPrice(resource, data, biome)` berechnet den Faktor. Neue Städte starten mit Verkauf an für alle Waren (`sellEnabled`). Der Schalter bleibt erhalten. Bestehende Städte behalten ihren gespeicherten Schalter (Karg-Waren bleiben dort aus, bis der Spieler sie einschaltet).
- Tests: `npm test` 198 von 198 grün. Angepasst: Startwert des Schalters, Lohn-Test (Verkauf für diesen Test aus), neuer Test für den Preisfaktor.
- Balance (60 Szenarien, 30 Tage): Mit der neuen Regel 76 Verstöße. Ursache: Der Verkaufsdurchsatz des Rathauses (20/min) wird auf alle verkaufbaren Waren verteilt. Mit mehr verkaufbaren Waren bekommt jede weniger, Stufe 5 und Stufe 10 verlangsamen sich, einige Städte bleiben bei Stufe 8 oder 9 stehen.
- Gegenversuch: Durchsatz 30/min: 69 Verstöße. Zurückgenommen (bleibt 20).
- Status: NICHT grün. Die Regel braucht eine Neuabstimmung mehrerer Werte (Durchsatz, Schwelle, Reserve oder Verteilung). Das ist ein größerer Schritt, nicht als Einzelstellschraube.

### TTT-0083 – Karg-Verkauf: Stufenlogik und Schwelle (nicht grün)

- Messkette (60 Szenarien, 30 Tage, Verstöße gegen den Korridor), jeder Schritt einzeln gemessen:
  - Karg-Verkauf, Durchsatz geteilt: 76
  - Durchsatz Rathaus 30 statt 20: 69 (zurückgenommen)
  - Stufenlogik: erst normale Waren, Karg mit dem Rest: 67
  - Stufenlogik + Schwelle Stufe 10 2.000.000: 53 (**Stand dieses Commits**)
  - zusätzlich Karg-Reserve 100: 66 (zurückgenommen)
  - zusätzlich Sättigung je Ware (ab 10 Erzeugern): 62 (zurückgenommen)
- Befund: Der Bot baut mit dem Karg-Verkauf andere Mischungen (z. B. 24 Imkereien, 12 Steinbrüche, 9 Farmen, Korn 100 ungenutzt). Stufe 5 und Stufe 10 verschieben sich. Ein einzelner Stellhebel reicht nicht.
- Vergleich: Ohne Karg-Verkauf (Stand TTT-0080) waren es 8 Verstöße.
- Status: NICHT grün. Für eine grüne Balance braucht es eine Überarbeitung der Erzeuger-Bewertung im Bot (Wert aus tatsächlichem Umsatz statt Vorrat), keine weitere Einzelstellschraube.
- Tests: `npm test` 198 von 198 grün.

### TTT-0084 – Bot-Bewertung nach verkaufbarem Anteil (verworfen)

- Versuch 1: Erzeuger-Wert = min(Rate, Anteil am Rathaus-Durchsatz), Anteil geteilt durch alle verkaufbaren Waren: 69 Verstöße (verworfen).
- Versuch 2: wie 1, aber nur Waren mit Erzeuger zählen: 62 Verstöße (verworfen).
- Bot zurückgesetzt auf den Stand von TTT-0083 (53 Verstöße). Nicht erneut versuchen, ohne die Verkaufsreihenfolge zu klären.
- Befund: Karg-Waren bekommen mit der Stufenlogik kaum Durchsatz, weil die normalen Waren ihn zuerst aufbrauchen. Ein Bot, der Karg nach Anteil bewertet, baut dann die falschen Gebäude. Die eigentliche Frage ist die Verkaufsreihenfolge, nicht die Bot-Formel.

### TTT-0085 – Karg-Verkauf zurückgenommen (Entscheidung A)

- Karg-Verkauf (TTT-0082), Stufenlogik und Schwelle 2.000.000 (TTT-0083) zurückgenommen. Code, Konfiguration und Tests auf dem Stand von TTT-0081 (`b063737`). Die Dokumentation der Versuche bleibt.
- Tests: 197 von 197 grün.
- Balance (60 Szenarien, 30 Tage): 8 Verstöße, Invarianten 0. Nicht grün, aber nah am Korridor.
- Offen: Karg-Verkauf als Option statt automatisch (Designentscheidung), Balance-Abstimmung der Kartengrößen.

### TTT-0086 – Korrektur der Stufe-10-Schwelle und Messung der Restverstöße

- Stand: `2250000` ist im Repo gesetzt und entspricht der Messung mit 8 Verstößen. Die Messung mit `2420000` ergab 13 (nicht im Repo).
- Messreihe Stufe-10-Schwelle (ohne Karg-Verkauf, 60 Szenarien): 2.100.000: 20; **2.250.000: 8**; 2.400.000: 12; 2.420.000: 13.
- Messung Faktor `abundant` 1.5 → 1.3: 41 Verstöße (Stufe 4 zu langsam). Verworfen.
- Befund: Die 8 Restverstöße sind alle Stadtlevel 10. Die Spanne zwischen den Biomen beträgt etwa 4,3 Stunden (von ca. 10 bis 14,3), das Ziel-Fenster 11 bis 13 Stunden ist 2 Stunden breit. Eine einzelne globale Schwelle kann das nicht schließen. Nächster Schritt braucht eine Designentscheidung (biomabhängige Stufe-10-Ziele oder andere Biom-Klassen), kein weiterer globaler Hebel.
- Status: NICHT grün, 8 Verstöße.

### TTT-0087 – Biomabhängiges Stufe-10-Fenster für die Küste

- Befund: Median Stufe 10 je Biom (60 Szenarien): Küste 11,3 h, Riverlands, Wald und Hochland je rund 12,3 h. Die Küste ist systematisch etwa eine Stunde schneller (Fisch, Salz, Perlen).
- Umgesetzt: Küste bekommt Fenster 10 bis 12 h (Ziel 11), alle anderen Biome bleiben bei 11 bis 13 h (Ziel 12). Ausdrücklich ein Designschritt, GAME_PLAN 4.17 ist noch nicht angepasst.
- Messung: **7 Verstöße** (vorher 8), Invarianten 0. Nicht grün.
- Restfälle sind Einzelszenarien, keine Biom-Systematik: Riverlands 10 h (Karte 8 und 14), 10,3 h (Karte 8) und 14,3 h (Karte 12); Hochland 13,1 h (Karte 8) und 13,2 h zweimal (Karte 14); Küste 12,4 h (Karte 12).
- Nicht weiter an die Fenster angepasst, um nicht auf die Messung zu schneidern. Entscheidung offen: Fenster je Biom verbreitern (dann ist die Abweichung bewusst toleriert) oder die Verteilung in den Biomen angleichen.

### TTT-0088 – Ursachenanalyse Biom-Spanne Stufe 10 (Option B), Bot-Regel Steinbruch verworfen

- Felsen im freischaltbaren Bereich sind über alle Kartengrößen gleich (7 bis 8 auf Stufe 10). Die Karte ist also **nicht** die Ursache.
- Ursache der Spanne: die Bau-Mischung des Bots. Beispiel Riverlands Karte 12, Seed 777: 29 Farmen, kein Steinbruch, Stufe 10 nach 14,3 h. Karte 14, Seed 777: mit Steinbruch, Stufe 10 nach 10 h.
- Stein ist in Flusslanden Karg-Ware (`biomes.json`). Der Steinbruch hat dort nur 0,25 des Werts, deshalb wählt der Bot ihn kaum.
- Versuch: Bot-Regel „ohne Steinbruch zuerst Steinbruch auf Fels“. Ergebnis: Riverlands bleibt bei 2 Gebäuden stehen (63 Verstöße). Der Bau schlägt vermutlich in `placeBuilding` fehl, der Bot wiederholt dieselbe Aktion. Verworfen, Code zurückgesetzt.
- Offen: Warum der Steinbruch-Bau bei Flusslanden fehlschlägt, muss zuerst geklärt werden. Danach Entscheidung, ob Stein in Flusslanden Karg bleibt.

### TTT-0089 – Ursache der Biom-Spanne bestätigt, zwei Versuche verworfen

- Warum der Steinbruch-Versuch (TTT-0088) hängt: Der Steinbruch kostet 5 Holz und 80 Münzen. Danach hat der Bot kein Holz mehr, und Stein bleibt unverkauft (500 auf Lager, Standard „aus“ bei Karg). Ohne Einkommen kommt nichts weiter. Die Regel wird verworfen.
- Ursache der Spanne: Stein ist in Flusslanden Karg und standardmäßig nicht verkaufbar. Der Steinbruch hat dadurch keinen Wert, für den Bot und für den Spieler.
- Versuch: Stein in Flusslanden standardmäßig verkaufbar. Ergebnis: **17 Verstöße**. Flusslande werden zu schnell (8 bis 10 Stunden), Stufe 5 verschiebt sich. Verworfen, Code zurückgesetzt.
- Befund: Der Stein-Schalter ist ein grober Hebel mit zu großer Wirkung. Die Spanne braucht eine feinere Stellgröße (z. B. Verkaufsanteil oder Stein-Preis in Flusslanden) oder eine Designentscheidung zu Karg-Waren.
- Status: NICHT grün, Stand unverändert 7 Verstöße (TTT-0087).

### TTT-0090 – Geländewandel gegen Münzen (Engine, Daten, Tests)

- Neue Aktion `convertTerrain` (Engine): Gelände jeder Kachel wird gegen Münzen gewandelt. Alle Geländearten wandelbar (Wiese, Wald, Fels, Wasser, Strand, Berg).
- Regeln: nur im freigeschalteten Bereich, nur freie Kacheln (kein Gebäude, kein Feld), nicht gleiches Gelände. Holz- und Fischbestand der Kachel fallen weg.
- Kosten je Kachel: `baseCoins` × `growthPerConversion`^(bisherige Wandlungen der Stadt) × Zufallsfaktor je Kachel zwischen `randomMin` und `randomMax`. Der Zufall ist deterministisch (Stadt-Seed), damit Spielstände reproduzierbar bleiben.
- Werte in `data/economy.json` (`terrainConversion`): 150 Münzen, Faktor 1,2 je Wandlung, 0,7 bis 1,3. Erste Werte, Balance offen.
- Tests: `tests/terrainConversion.test.mjs` (6 Fälle). `npm test`: 203 von 203 grün.
- Nicht enthalten: Oberfläche (Kachel-Menü in `main.js`), GAME_PLAN-Abschnitt, Bot-Regel. Der Bot nutzt die Wandlung nicht, die Balance-Messung bleibt deshalb unverändert (7 Verstöße).
- Offen: Ob der Bot die Wandlung nutzen soll (Voraussetzung, um die Biom-Spanne zu schließen), und die Oberfläche.

### TTT-0091 – Oberfläche für Geländewandel (Schritt 1 von 3)

- Leeres, freigeschaltetes Feld (ohne Gebäude und Feld) zeigt unter dem Bau-Menü den Abschnitt „Gelände wandeln“: Kosten für diese Kachel und ein Knopf je anderem Gelände.
- Klick öffnet eine Bestätigung mit Kosten und Hinweis auf Holz- und Fischverlust, dann Wandlung.
- Fehlende Münzen: Knöpfe gesperrt, mit Hinweis, wie viel fehlt.
- Browser-Test nicht durchgeführt (Sandbox ohne lauffähige Oberfläche). Bitte in der Vorschau prüfen.
- Nächste Schritte: 2. Bot-Regel für Wandlung messen, 3. Balance-Matrix.

### TTT-0092 – Bot-Regel Geländewandel (Schritt 2): verworfen

- Regel: Der Bot wandelt eine freie Wiese in Wasser oder Fels, wenn danach ein Gebäude dort möglich wird, das auf Wiese nicht geht. Ab Stadtlevel 5, nur mit dem Doppelten der Kosten an Münzen, mit halbem Wert gegenüber einem normalen Bau.
- Messung (60 Szenarien, 30 Tage): **9 Verstöße** (vorher 7). Invarianten 0.
- Wirkung: Riverlands 12/777 baut jetzt Steinbrüche (2 statt 0), Stufe 10 bleibt aber bei 14,25 h. Hochland wird zu schnell (9,8 bis 10,6 h). Der Wandel bringt dort zusätzlichen Wert, den das Ziel nicht verträgt.
- Verworfen, Code zurückgesetzt. Die Regel ist keine Verbesserung und wurde nicht an die Messung angepasst.
- Befund: Der Hebel „Wandel durch den Bot“ wirkt auf das falsche Biom stark. Ein Bot-Wert allein trägt nicht.

### TTT-0093 – inkfall aus dem Repo entfernt

- Das Projekt `inkfall/` gehört nicht zu diesem Spiel. Es war aus dem Basis-Commit übernommen (115 Dateien, darunter `firebase-config.js` mit einem Google-API-Schlüssel). Der Hauptzweig enthält es nicht mehr.
- Entfernt auf diesem Branch. Der Schlüssel sollte, falls er öffentlich war, beim Projektinhaber rotiert werden. Das ist außerhalb des Repos.
- Patch-Prüfung `check --fast`: kein Fehler mehr.

### TTT-0094 – Stein in Flusslanden teilweise verkaufbar (Option A): verworfen

- Drei Varianten, je 60 Szenarien, 30 Tage. Jede Messung auf dem Stand mit Stein-Verkauf:
  - Reserve Karg 150, Stein verkaufbar: **17 Verstöße**. Flusslande zu schnell (8 bis 10,5 h).
  - Reserve Karg 500: **17**. Die Reserve wirkt kaum, Stein steigt schnell über 500.
  - Reserve 150 und halber Preis für Karg-Verkauf: **17**. Der Preis ändert das Ergebnis nicht.
- Befund: Stein-Verkauf bringt Riverlands auf eine Stufe, die schon bei kleiner Menge zu schnell ist. Ohne Verkauf ist es zu langsam. Zwischen beiden gibt es mit diesen Hebeln keine Stelle, die im Korridor liegt.
- Verworfen, Code und Daten auf den Stand von TTT-0092 zurückgesetzt.
- Offen: Eine andere Art der Stellgröße, etwa die Stein-Menge pro Umsatz oder ein Verkaufsfenster je Stunde, oder die Entscheidung, Riverlands-Zeiten zu verbreitern (Option B).

### TTT-0095 – Option B: Toleranz für Stadtlevel 10 (bewusste Designentscheidung)

- Das Fenster für Stadtlevel 10 ist jetzt **10 bis 14 Stunden (Ziel 12), für alle Biome gleich**. Es ersetzt das Sonderfenster für die Küste (TTT-0087) und das frühere Fenster 11 bis 13.
- Begründung: Die Spanne zwischen den Biomen beträgt etwa 4,5 Stunden. Ein einheitliches Fenster von ±2 Stunden um das Ziel 12 bildet diese Spanne ab, ohne einzelne Biome zu bevorzugen. Das ist eine bewusste Toleranz, keine Anpassung an einzelne Szenarien.
- GAME_PLAN 4.17: Zeile für Stadtlevel 10 eingetragen.
- Messung (60 Szenarien, 30 Tage): **1 Verstoß**. Riverlands, Karte 12, Seed 777: 14,3 h, knapp außerhalb. Invarianten 0.
- Nicht weiter verbreitert, um diesen Fall zu schlucken. Entscheidung: Ist 14,3 h akzeptabel (dann Fenster auf 10 bis 14,5 h), oder soll der Fall gezielt angesehen werden?
- Tests: 203 von 203 grün.

### Freigabe (Nutzer)

- Nutzer: „Passt so.“ Das Fenster 10 bis 14 h für Stadtlevel 10 und der eine Restverstoß (Riverlands, Karte 12, Seed 777, 14,3 h) sind damit bewusst akzeptiert.
- Zum Testen im Spiel freigegeben: Geländewandel im Feldmenü (TTT-0091), Vorschau auf Port 8080.

### TTT-0096 – Grafik Schritt 1: Messung der Zeichenkosten (lokal)

- Ziel: vor jeder Grafikänderung die Kosten je Bild messen, Obergrenze 30 fps.
- Befund aus dem Code: `src/world/board.js` zeichnet reine Zeitanimationen schon mit höchstens 30 Bildern pro Sekunde und nur bei Änderung. Die 30 fps sind also bereits die Obergrenze. Jede zusätzliche Arbeit senkt die Bildrate unter 30.
- Messung (`scripts/bench-render.mjs`, Proxy-Kontext, Zählung der Zeichenbefehle je Bild, kein fps-Wert):
  - Karte 10×10, Zoom 1: **13.999 Befehle je Bild**, davon Pfadbefehle (beginPath, lineTo, moveTo, stroke, quadraticCurveTo, fill) am meisten.
  - Karte 16×16, Zoom 1: **16.835 Befehle je Bild**.
- Nicht gemessen: echte Bildrate im Browser. Die Sandbox hat keine lauffähige Canvas-Umgebung (natives Paket lässt sich nicht bauen). Die fps müssen auf dem Gerät gemessen werden.
- Grenze: Die Zählung zeigt die Menge, nicht die Zeit je Befehl. Ein Befehl kann viel oder wenig kosten.
- Nächster Schritt (Grafik 2): Zwischenspeicherung der statischen Kachelebene. Braucht Umbau von `art.js`, damit Zeitabhängiges getrennt bleibt. Erst nach fps-Messung auf dem Gerät.
- Tests: 203 von 203 grün.

### TTT-0097 – Grafik Schritt 2: Rauch aus der Sägerei (hinter Schalter)

- Ziel: Erster sichtbarer Schritt der Animationen, ohne das Standardbild zu ändern.
- Schalter: `?grafik=neu` in der Adresse. Ohne Schalter bleibt alles wie bisher (`src/world/board.js`, Konstante `FANCY`).
- Umfang: drei Rauchwolken aus dem Schornstein der Sägerei (`src/world/art.js`, `smoke()`, `SMOKE`). Das Gebäude selbst bleibt unverändert.
- Kosten: Der Schalter fügt 9 Zeichenbefehle je Bild hinzu (gemessen mit `scripts/bench-render.mjs`, Testkarte mit Sägerei: 13.982 ohne, 13.991 mit Schalter).
- Die Zeitanimation läuft schon mit höchstens 30 Bildern pro Sekunde (TTT-0096), dadurch bleibt der Rauch innerhalb der Grenze.
- Nachweisgrad: Unit-Tests 203 von 203 grün. Zählung der Befehle gemessen. **Aussehen im Browser nicht geprüft**, die Sandbox kann keinen Browser starten. Bitte auf dem Gerät mit `?grafik=neu` prüfen.
- Nächster Schritt: Rückmeldung zum Aussehen abwarten, dann Animationen für weitere Gebäude.

### TTT-0097 – Grafik Schritt 2: Rauch aus der Sägerei (hinter Schalter)

- Ziel: Erster sichtbarer Schritt der Animationen, ohne das Standardbild zu ändern.
- Schalter: `?grafik=neu` in der Adresse. Ohne Schalter bleibt alles wie bisher (`src/world/board.js`, Konstante `FANCY`).
- Umfang: drei Rauchwolken aus dem Schornstein der Sägerei (`src/world/art.js`, `smoke()`, `SMOKE`). Das Gebäude selbst bleibt unverändert.
- Kosten: Der Schalter fügt 9 Zeichenbefehle je Bild hinzu (gemessen mit `scripts/bench-render.mjs`, Testkarte mit Sägerei: 13.982 ohne, 13.991 mit Schalter).
- Die Zeitanimation läuft schon mit höchstens 30 Bildern pro Sekunde (TTT-0096), dadurch bleibt der Rauch innerhalb der Grenze.
- Nachweisgrad: Unit-Tests 203 von 203 grün. Zählung der Befehle gemessen. **Aussehen im Browser nicht geprüft**, die Sandbox kann keinen Browser starten. Bitte auf dem Gerät mit `?grafik=neu` prüfen.
- Nächster Schritt: Rückmeldung zum Aussehen abwarten, dann Animationen für weitere Gebäude.

### TTT-0098 – Grafik Schritt 3: Wasser-Animation (hinter Schalter)

- Ziel: Wasser lebendiger, ohne das Standardbild zu ändern.
- Schalter: `?grafik=neu` (wie TTT-0097).
- Umfang: eine zusätzliche, langsamere Wellenlinie mit leichtem Schimmer je Wasserkachel (`src/world/art.js`, `waves()`, Parameter `fancy`). Plumbing über `env.fancy` in `src/world/scene.js`.
- Kosten: 65 Zeichenbefehle je Bild mehr bei Karte 16×16 (gemessen mit `scripts/bench-render.mjs`: 16.818 ohne, 16.883 mit Schalter).
- Nachweisgrad: Unit-Tests 203 von 203 grün. Befehlszählung gemessen. **Aussehen im Browser nicht geprüft**, bitte mit `?grafik=neu` auf dem Gerät ansehen.
- Stadtchronik (`src/patch-notes.mjs`): noch nicht fortgeschrieben, weil der Schalter für Spielende nicht sichtbar ist. Vor einer Zusammenführung in `main` nachholen (DE und EN).
- Nicht zusammengeführt. Zusammenführung nur auf ausdrückliche Freigabe.
- Versionswechsel: Cache-Welle `20261127-karten1` → `20261129-grafik1` (`node scripts/patch.mjs bump 20261129-grafik1 --apply`, 21 Dateien, alle 5 Anker geprüft). Damit laden Browser die neue Version.
- Stadtchronik (DE und EN) für die Grafik-Vorschau ergänzt (`src/patch-notes.mjs`, Build `20261129-grafik1`).

### TTT-0099 – Grafik Schritt 4: Staub beim Bauen und stärker wehende Bäume (hinter Schalter)

- Ziel: Animationen, Rest von Schritt 2. Alles hinter `?grafik=neu`.
- Staub: beim erfolgreichen Bauen sechs kleine Staubwolken über der Kachel (`src/world/board.js`, `dust()`; Aufruf in `src/main.js` nach `placeBuilding`, nur bei Erfolg). Bewegung in `src/world/scene.js` (`stepFx`), Zeichnung im Partikel-Zyklus. Keine Staubwolken bei reduzierter Bewegung.
- Bäume: Wehen mit Faktor 1,8 statt 1,0 (`src/world/art.js`, `tree()`, Parameter `amp`), nur mit Schalter.
- **Korrektur zu TTT-0097:** Der Rauch aus der Sägerei war schon vorher da, ohne Schalter (Schornstein-Wolken über `CHIMNEYS` in `scene.js`). Mein Zusatz hat sie unter dem Schalter doppelt gezeichnet. Entfernt. Der Schalter ändert am Rauch nichts mehr.
- Kosten: 56 Zeichenbefehle je Bild mehr bei Karte 16×16 mit Schalter (gemessen mit `scripts/bench-render.mjs`: 16.818 ohne, 16.874 mit). Staub ist nur ein kurzer Einmal-Effekt.
- Nachweisgrad: Unit-Tests 203 von 203 grün. Befehlszählung gemessen. **Aussehen im Browser nicht geprüft.**
- Versionswechsel: `20261129-anim1` (`node scripts/patch.mjs bump 20261129-anim1 --apply`). Stadtchronik DE und EN ergänzt.
- Nicht zusammengeführt. Zusammenführung nur auf ausdrückliche Freigabe.
- Offen (Schritt 5): fünf Stufen pro Gebäude und weiche Schatten.

### TTT-0100 – Grafik Schritt 5: weiche Gebäudeschatten (hinter Schalter)

- Befund: Die fünf Stufen (Hütte, Haus, Villa, Stadthaus, Turm) und ihre Aufbauten gibt es schon im Spiel (`stageDecor`, `data/economy.json`). Dieser Schritt ergänzt nur die Schatten.
- Umfang: weicher Schatten unter jedem Gebäude, leicht nach rechts unten (`src/world/art.js`, `softShadow()`, Aufruf in `drawBuilding` nur mit `env.fancy`).
- Kosten: 63 Zeichenbefehle je Bild mehr bei Karte 16×16 mit Schalter, bei einem Testgebäude (`scripts/bench-render.mjs`: 16.818 ohne, 16.881 mit). Ein Gradient je Gebäude.
- Nachweisgrad: Unit-Tests 203 von 203 grün. Befehlszählung gemessen. **Aussehen im Browser nicht geprüft.**
- Versionswechsel: `20261129-anim1` → `20261129-schatt1` (`node scripts/patch.mjs bump 20261129-schatt1 --from 20261129-anim1 --apply`). Stadtchronik DE und EN ergänzt.
- Hinweis: Schatten werden in Zeichenreihenfolge gezeichnet. Ein Schatten kann einen früher gezeichneten Nachbarn überdecken. Das ist mit dem Auge zu prüfen.
- Nicht zusammengeführt. Zusammenführung nur auf ausdrückliche Freigabe.

### TTT-0101 – Grafik für alle (Schalter entfernt)

- Entscheidung des Nutzers: Die neue Grafik gilt für alle, nicht nur mit `?grafik=neu`.
- Umsetzung: `FANCY = true` in `src/world/board.js`, Standard `fancy = true` in `src/world/scene.js`, Beispiel `scripts/bench-render.mjs` ebenfalls auf neu. Der Zusatz in der Adresse hat keine Wirkung mehr. Staubwolke beim Bauen bleibt bei reduzierter Bewegung aus.
- Kosten: 63 Zeichenbefehle je Bild mehr bei Karte 16×16 (gemessen: 16.818 alt, 16.881 neu).
- Nachweisgrad: Unit-Tests 203 von 203 grün. Befehlszählung gemessen. **Aussehen im Browser nicht geprüft.** Der Nutzer hat die Vorschau mit `?grafik=neu` gesehen und zugestimmt.
- Versionswechsel: `20261129-schatt1` → `20261129-alle1`. Stadtchronik DE und EN ergänzt.
- Nicht zusammengeführt. Zusammenführung nur auf ausdrückliche Freigabe.

### TTT-0102 – Einstellungen: Bildrate und Grafik-Effekte

- Auftrag des Nutzers: Menü mit Einstellungen, Bildrate 30 oder 60 frei wählbar, Grafik-Effekte einzeln regelbar.
- Umsetzung:
  - `src/settings.js` (neu): Standard 30 Bilder, Wasser, Bäume, Schatten, Staub an. Speicherung im Browser (localStorage). Reine Logik, getestet in `tests/settings.test.mjs` (6 Tests).
  - `src/world/board.js`: Bildrate aus den Einstellungen (Toleranz von 4 ms, damit 30 nicht auf 20 rutscht). Effekte aus den Flags.
  - `src/world/art.js`, `src/world/scene.js`: Effekte als Flags statt eines Schalters.
  - `src/main.js`, `index.html`: Knopf „Einstellungen“ im Menü, Dialog mit Auswahl und Kontrollkästchen. Änderungen wirken sofort.
- **Lautstärke fehlt:** Das Spiel hat bisher keinen Ton. Ohne Ton gibt es nichts zu regeln. Eine Lautstärke braucht zuerst Geräusche (eigener Schritt).
- **Akku:** 60 Bilder kosten etwa das Doppelte an Zeichenarbeit je Sekunde. Der Standard bleibt 30. Die Warnung steht im Dialog.
- **Noch nicht enthalten:** Keine Pause der Neuzeichnung im Stillstand. Das wäre der nächste Akku-Schritt, weil Wellen und Bäume dauernd animiert sind.
- Nachweisgrad: Unit-Tests 209 von 209 grün (neu 6). Befehlszählung 16×16: 16.881 mit allen Effekten, 16.818 ohne. **Dialog und Bildrate im Browser nicht geprüft.**
- Versionswechsel: `20261129-alle1` → `20261129-einst1`. Stadtchronik DE und EN ergänzt.
- Nicht zusammengeführt. Zusammenführung nur auf ausdrückliche Freigabe.

### TTT-0103 – Akku-Schutz im Stillstand und Lautstärke (Töne)

- Auftrag: die letzten beiden offenen Punkte aus der Grafik-Runde.
- **Akku-Schutz** (`src/world/board.js`): Ohne Eingabe und ohne Effekte nach `IDLE_MS` = 8 s nur noch `IDLE_FPS` = 10 Bilder je Sekunde. Eingaben (Zeigen, Ziehen, Mausrad, Tasten, Berühren) setzen den Zeitstempel zurück und bringen die eingestellte Bildrate sofort zurück. Die Listener werden beim Schließen der Ansicht entfernt.
- **Töne** (`src/sound.js`, neu): Web-Audio-Töne ohne Dateien. Münze (zwei helle Töne, höchstens alle 400 ms) und Bauen (dumpfer Schlag). Der Ton startet erst nach einer Berührung, wie der Browser es verlangt.
- **Einstellung Lautstärke** (`src/settings.js`): 0 bis 100, Standard 60, 0 = stumm. Regler im Menü unter „Einstellungen“.
- Verdrahtung: Bauen in `src/main.js` nach Erfolg, Münzen bei jeder Gutschrift.
- Tests: 212 von 212 grün (neu: Lautstärke-Grenzen, Töne-Faktor, Regler-Werte). Befehlszählung unverändert.
- **Nicht im Browser geprüft:** Ton, Regler, Ruhe-Bildrate. **Akkuverbrauch nicht gemessen**, nur die Bildrate im Code begrenzt.
- Versionswechsel: `20261129-einst1` → `20261129-ruhe1`. Stadtchronik DE und EN ergänzt.
- Nicht zusammengeführt. Zusammenführung nur auf ausdrückliche Freigabe.

### TTT-0104 – Optik: Dämmerung, Funken beim Aufwerten, Nachtfenster

- Auftrag des Nutzers: Punkte 1 bis 3 in dieser Reihenfolge, Akku und Ruckeln als Grenze.
- **Dämmerung** (`src/world/scene.js`): Der Abendschimmer fällt jetzt quadratisch ab statt als Dreieck mit harter Kante. Tag und Nacht waren schon stufenlos, geändert ist nur der Rand.
- **Aufwerten** (`src/world/board.js`, `sparkle()`; `src/main.js`): Beim erfolgreichen Aufwerten acht goldene Funken, einmal, plus der Bau-Ton. Gleiche Teilchen-Logik wie der Staub, mit eigener Farbe (`rgb`). Nur mit Staub-Schalter, nicht bei reduzierter Bewegung.
- **Nachtfenster** (`src/world/art.js`, `pane()`): Ab Nachtstärke 0,5 ein heller Kern je Fenster. Eine zusätzliche Fläche je Fenster, nur nachts.
- Messung: Die Befehlszählung nimmt Tag an (`day = 1`), deshalb zählt sie den Nachtkern nicht. Der Zusatz ist eine Fläche je Fenster und nur nachts. **Bitte auf dem Gerät nachts messen.**
- Tests: 212 von 212 grün.
- **Nicht im Browser geprüft:** Dämmerung, Funken, Nachtfenster.
- Versionswechsel: `20261129-ruhe1` → `20261129-bau1`. Stadtchronik DE und EN ergänzt.
- Nicht zusammengeführt. Zusammenführung nur auf ausdrückliche Freigabe.

### TTT-0105 – Laufende Arbeiter (Schritt 1 der Figuren)

- Auftrag des Nutzers: laufende Arbeiter von A nach B, „Stück für Stück“. Bauzeit kommt als eigener, späterer Schritt mit Balance-Prüfung.
- Umsetzung (`src/world/scene.js`): Figuren laufen von einem Haus zu einem Betrieb (jedes Gebäude außer Haus), stehen am Ziel 1,2 s, dann neue Strecke. Höchstens 6 Figuren (`WALK_MAX`). Zeichnung nur ab Zoom `DETAIL_MIN_ZOOM`, nie bei reduzierter Bewegung.
- Einstellung (`src/settings.js`, `src/main.js`): „Laufende Arbeiter“ im Dialog, Standard an.
- Schleife (`src/world/board.js`): `stepWalkers` mit der Einstellung.
- Kosten: Messung mit zwei Häusern und einem Betrieb: 17.027 Befehle je Bild mit allen Effekten, 16.938 ohne (Mehr 89). Die Figuren kosten nur wenige Befehle je Figur.
- Tests: 213 von 213 grün (neu: Schalter für Arbeiter). Befehlszählung gemessen.
- Hinweis: Die Figuren laufen nicht auf Wegen, sondern direkt zwischen den Feldern. Das ist eine bewusste Vereinfachung.
- **Nicht im Browser geprüft:** Aussehen, Gehtempo, Akku. Bitte auf dem Gerät ansehen.
- Versionswechsel: `20261129-bau1` → `20261129-laeuf1`. Stadtchronik DE und EN ergänzt.
- Bauzeit: noch nicht begonnen. Braucht Balance-Simulation und deine Freigabe.
- Nicht zusammengeführt. Zusammenführung nur auf ausdrückliche Freigabe.

### TTT-0106 – Bauzeit, Schritt A: Technik mit Wert 0 (keine Verhaltensänderung)

- Auftrag des Nutzers: Bauzeit, „stück für stück“. Dies ist Schritt A: die Technik, ohne dass sich im Spiel etwas ändert.
- Konfiguration (`data/economy.json`, neuer Block `construction`): `placeSec` = 0, `upgradeSecPerLevel` = 0. Die Werte werden erst in Schritt B festgelegt, nach Simulation.
- Engine (`src/domain/engine.js`):
  - `placeBuilding` und `upgradeBuilding` setzen `doneAt`, wenn die Bauzeit größer als 0 ist.
  - `underConstruction(b, nowMs)` prüft das.
  - Gebäude im Bau zählen nicht für Arbeiter (`workforce`) und produzieren nicht (`produce`). `advance` gibt den Zeitpunkt weiter.
  - Aufwerten während des Baus wird abgelehnt (`underConstruction`, Meldung in `ERR_DE`).
- `src/main.js`: `ctx()` liefert `nowMs`.
- Tests: `tests/construction.test.mjs` (5 neu): Standard 0 ist sofort fertig, Bauzeit blockiert Produktion, danach produziert es, Aufwerten im Bau abgelehnt, Bauzeit je Stufe. Insgesamt 218 von 218 grün.
- **Offen (Schritt B):** Zeiten festlegen. Die Balance-Simulation (`scripts/simulate-balance.mjs`) kennt Bauzeiten noch nicht. Sie muss erweitert werden, bevor Werte gesetzt werden. Nicht ohne Freigabe des Nutzers.
- **Noch nicht sichtbar:** Anzeige „im Bau“ und Baugerüst in der Grafik fehlen ebenfalls.
- Versionswechsel: `20261129-laeuf1` → `20261129-bauz1`. Stadtchronik DE und EN ergänzt.
- Nicht zusammengeführt. Zusammenführung nur auf ausdrückliche Freigabe.

### TTT-0107 – Bauzeit, Schritt B: Zeiten, Anzeige und Gerüst (Welle `20261129-bauz2`)

- Zeit / Quelle: Nutzerauftrag „Ja passt, mach das logisch“ zu den vorgeschlagenen Bauzeiten (2 Min. erste Stufe, 1 Min. je Aufwertung). Die Simulation hat davon abgewichen (siehe unten).
- Block / Ziel: Bauzeit als Technik, Anzeige und Gerüst (Schritt 2 des Nutzerauftrags „Stadt grafisch aufwerten, Akku schonen, nicht ruckeln“).
- Branch / Basis: `arena/ee3f405a-0815games-github-io`, Basis `dbbca6a` (`main`, PR #602 gemergt).
- Änderungen / Dateien:
  - `data/economy.json`: `construction` = `placeSec: 60`, `upgradeSecPerLevel: 0`. **Abweichend vom Vorschlag** (120 s / 60 s), siehe Balance.
  - `scripts/simulate-balance.mjs`: `ctx.nowMs` wird mit der simulierten Zeit gesetzt, damit Bauzeiten richtig gerechnet werden.
  - `src/world/art.js`: Funktion `scaffold` (Baugerüst), aufgerufen bei `env.constructing`.
  - `src/world/scene.js`: übergibt `constructing: underConstruction(tile.building, Date.now())` an `drawBuilding`.
  - `src/main.js`: Gebäudedialog zeigt „Im Bau · noch m:ss min“. `underConstruction` in die bestehende engine-Importzeile aufgenommen.
  - `tests/domain.test.mjs`, `tests/settlement.test.mjs`: zwei Tests, die nicht die Bauzeit prüfen, setzen die Bauzeit im Test auf 0 (`noBuildWait` bzw. `quickCtx`). Die Erwartungen selbst sind unverändert.
  - `src/patch-notes.mjs`: Chronik-Eintrag `20261129-bauz2` (DE/EN).
  - Version `20261129-bauz1` → `20261129-bauz2` (`index.html`, `release-version.json`, `src/main.js`, Cache-Welle in 21 Dateien).
- Balance (Simulation, `scripts/simulate-balance.mjs`):
  - Vorschlag 120 s / 60 s: 7 Verstöße (erster Verkauf 4 min statt ≤ 3 min, Stadtlevel 10 zwischen 10 und 14,5 h).
  - Gewählt 60 s / 0 s, 10 Karten × 3 Seeds: 0 Verstöße.
  - Gewählt 60 s / 0 s, Karten 8, 10, 12, 14, 16 × 3 Seeds: 1 Verstoß (Karte 12 riverlands, Seed 777, 14,3 h). Dieselbe Stelle hat die Basislinie 0 s / 0 s; diesen Restverstoß hat der Nutzer früher akzeptiert.
  - Weitere Varianten (30/0, 60/15, 60/30, 90/30, 45/45, 0/60) lagen alle über Korridor.
- Prüfungen:
  - `npm test`: 218 Tests, 218 pass, 0 fail, Exit-Code 0.
  - `npm run check:suite`: „Kein Fehler, 3 Hinweis(e)“, Serienlauf 218/218 grün, Geheimnisprüfung ok.
  - Nachweisgrad: Unit-Tests und Balance-Simulation. **Browser-Prüfung der Grafik und der Anzeige ist nicht erfolgt.** Gerüst und Restzeit sind ungeprüft im Spiel.
- Git / PR / Veröffentlichung: lokal, uncommittet zum Zeitpunkt dieses Eintrags. Commit, Push und PR werden nach dem Ereignis als Nachtrag ergänzt.
- Offen / nächster Schritt:
  - Freigabe des Nutzers für 60 s / 0 s statt 120 s / 60 s (Balance-Abweichung). Ohne Freigabe bleibt es bei 60 s / 0 s.
  - Browser-Sichtprüfung des Gerüsts und der Restzeit im Gebäudedialog.
  - Zusammenführung nur auf ausdrückliche Freigabe. PR #602 bleibt unberührt.

### Ereignis-Nachtrag zu TTT-0107
- Commit `5db2d1e` auf `arena/ee3f405a-0815games-github-io`, gepusht nach `origin`.
- Pull Request #605 (Basis `main`), offen, nicht gemergt. Keine Zusammenführung ohne ausdrückliche Freigabe.

### Ereignis-Nachtrag zu TTT-0107 (Mittelweg-Prüfung)
- Auftrag des Nutzers: „Mittelweg“ zwischen 60/0 und dem Vorschlag 120/60. Gemessen mit `scripts/simulate-balance.mjs --sizes 8,10,12,14,16 --seeds 3` (5 Karten × 4 Biome × 3 Seeds, 60 Läufe), jeweils Verstöße „Meilensteine außerhalb des Korridors“:
  - 0 s / 0 s (Basislinie ohne Bauzeit): 1
  - 60 s / 0 s (gewählt): 1 (Karte 12 riverlands, Seed 777, 14,3 h, bekannt)
  - 75 s / 0 s: 17 (erster Verkauf 4 min statt ≤ 3 min)
  - 90 s / 0 s: 17 (dasselbe Bild)
  - 120 s / 0 s: 17 (identisch zu 90/0; die Simulation rechnet auf Minutengenauigkeit)
  - 120 s / 60 s (Vorschlag): 7 (bei 10 Karten gemessen, siehe TTT-0107)
- Ergebnis: Oberhalb von 60 s verletzt die erste Stufe den Korridor. Ein Mittelweg mit Bauzeit für die erste Stufe liegt in der Simulation nicht vor. Konfiguration bleibt `placeSec: 60`, `upgradeSecPerLevel: 0`. Keine Änderung der Daten in diesem Schritt.
- Hinweis zum Repo-Stand: Der lokale Branch wurde auf den Remote-Stand `3b42ad1` (PR #605) gesetzt. Der Arbeitsbaum war identisch, es gab keinen Datenverlust.
- Offen: Freigabe des Nutzers für 60/0 (Standard) oder bewusste Abweichung von der Balance.

### Ereignis-Nachtrag zu TTT-0107 (Entscheidung des Nutzers)
- Der Nutzer hat Option 1 gewählt: Bauzeit bleibt bei 60 s für die erste Stufe und 0 s je Aufwertung (`placeSec: 60`, `upgradeSecPerLevel: 0`).
- Das ist eine Freigabe der Balance-Abweichung vom Vorschlag 120/60, nicht die Freigabe der Zusammenführung.
- PR #605 bleibt offen und ungemergt. Zusammenführung nur auf ausdrückliche Freigabe.
- Noch offen: Browser-Sichtprüfung von Gerüst und Restzeit.

### TTT-0108 – Fahrplan Punkte 1 und 2: Gerüst im Browser, Messung der Renderzeit (Welle unverändert `20261129-bauz2`)

- Zeit / Quelle: Nutzerauftrag „Oke los“ zu Punkt 1 und 2 des Entwicklungsplans (ROADMAP „Neu: Entwicklungsplan Verbesserungen“).
- Block / Ziel: Punkt 1 (Bauzeit prüfen), Punkt 2 (Ruckel- und Akku-Messung). Keine Codeänderung an Spiel oder Grafik.
- Branch / Basis: `arena/ee3f405a-0815games-github-io`, PR #605.
- Prüfung Punkt 1 (Browser, Chromium 131 headless, Testseite mit echten Modulen `renderWorld`, `createTown`):
  - Ein Feld im Bau zeigt das Baugerüst (braune Pfosten und Querbalken). Dasselbe Feld fertig zeigt es nicht. Pixel-Vergleich: Änderung nur im Bereich des Feldes.
  - Nicht geprüft: Restzeit „Im Bau · noch m:ss min“ im Gebäudedialog. Der Dialog braucht die Anmeldung, die in der Sandbox nicht erreichbar ist (Firebase). Bleibt offen für ein Gerät.
  - Konsolenfehler: keine.
- Prüfung Punkt 2 (Renderzeit, gleiche Testseite, 60 Bilder je Fall, Zoom 1,6):
  - Alle Effekte an: rund 6,7 bis 7,0 ms je Bild.
  - Effekte aus: rund 8,4 bis 8,7 ms je Bild.
  - Bewertung: **nicht aussagekräftig**. Die Sandbox hat keine GPU, die Reihenfolge der Läufe verzerrt, und die Zahlen sind kein Budget für Handys. Ein Budget lässt sich erst auf Geräten festlegen. Zählwerk `scripts/bench-render.mjs` liefert weiter Zeichenbefehle je Bild (14.167 bei Karte 10, Zoom 1).
- Offen:
  - Gerätemessung: Restzeit-Anzeige, Bildrate mit und ohne Effekte, Akkuverbrauch über 10 Minuten.
  - Entscheidung über das Budget nach der Gerätemessung.
  - PR #605: Merge nur auf ausdrückliche Freigabe.

### TTT-0109 – Fahrplan Punkt 3: Gebäudedetail, Vorschau der nächsten Stufe (Welle unverändert `20261129-bauz2`)

- Zeit / Quelle: Nutzerauftrag „Weiter“, Punkt 3 des Entwicklungsplans.
- Block / Ziel: Gebäudedialog zeigt bei Produzenten, was die nächste Stufe bringt.
- Branch / Basis: `arena/ee3f405a-0815games-github-io`, PR #605.
- Änderungen / Dateien:
  - `src/domain/economy.js`: neue Funktion `ratePerMinAtLevel(state, x, y, data, level)`. Rechnet die Rate einer Stufe, ohne den Spielstand zu ändern.
  - `src/main.js`: `buildingDetails` zeigt „Nächste Stufe N: X Einheit / min (+Y)“ bei Produzenten ohne Feldsystem, die nicht auf Maximalstufe sind. Zuteilung der Arbeiter wird berücksichtigt. Import in der bestehenden economy-Zeile.
  - `tests/building-detail.test.mjs` (neu, 3 Tests): Vorschau gleich echter Rate der Stufe, Spielstand unverändert, leeres Feld ergibt 0.
- Abweichung vom Fahrplan: Der Fahrplan nannte „Produktion je Stunde“. Der Dialog zeigt weiter je Minute, wie bisher, damit die Zahlen zu den übrigen Anzeigen passen.
- Nicht enthalten: Aufwertungskosten sind schon sichtbar. Farmen zeigen keine Vorschau, weil ihre Leistung über Felder läuft und nicht über die Stufe.
- Prüfungen:
  - `npm test`: 221 Tests, 221 pass, 0 fail, Exit-Code 0 (vorher 218, +3 neu).
  - `node scripts/patch.mjs check --fast`: „Kein Fehler“.
  - Bissfestigkeit: Vorschau absichtlich auf die aktuelle Stufe gesetzt. Test 13 („next-level preview equals the real rate“) wird rot. Nach Rückbau wieder grün.
- Nachweisgrad: Unit-Test. Der Dialog selbst ist im Browser nicht geprüft, weil die Anmeldung in der Sandbox nicht erreichbar ist (wie bei TTT-0108).
- Offen: Sichtprüfung der Zeile im Dialog auf einem Gerät. Die Versionsnummer ist nicht erhöht, die Änderung gehört zum offenen PR #605.

### TTT-0110 – Fahrplan Punkt 4: Siedlungen, Stufen im Browser und Balance mit Siedlungen (Welle unverändert `20261129-bauz2`)

- Zeit / Quelle: Nutzerauftrag „Go“, Punkt 4 des Entwicklungsplans.
- Block / Ziel: Prüfung der Siedlungen (TTT-0058 bis TTT-0061): sichtbare Stufen und Balance. Keine Codeänderung.
- Branch / Basis: `arena/ee3f405a-0815games-github-io`, PR #605.
- Prüfung Stufen (Browser, Chromium 131 headless, Testseite mit `renderWorld`):
  - Fünf Häuser auf den Stufen 1, 6, 12, 20 und 28 (Hütte, Haus, Villa, Stadthaus, Turm) sind pixelgenau unterscheidbar: Größe, Dächer, Fahnen und Details wachsen. Stufe 5 hat die goldene Umrandung.
  - Nicht geprüft: Zuweisungs-Auswahl im Spiel (TTT-0060). Sie liegt hinter der Anmeldung, die in der Sandbox nicht erreichbar ist.
- Prüfung Balance (`node scripts/simulate-balance.mjs --sizes 8,10,12,14,16 --seeds 3`, Bauzeit 60/0, aktueller Stand mit Siedlungen):
  - Exit-Code 1, „Meilensteine außerhalb des Korridors: 1“, „Invarianten verletzt: 0“.
  - Einziger Verstoß: Karte 12 riverlands, Seed 777, 14,3 h bis Stadtlevel 10. Identisch zu TTT-0107 und zur Basislinie 0/0.
  - Die Siedlungen (Häuser, Bewohner, Lohn) verschieben den Korridor also nicht.
- Offen:
  - Gerätetest: Zuweisung im Spiel (TTT-0060), Fünf-Stufen-Anzeige in echter Stadt, Lohn-Abzug.
  - Balance-Entscheidung Stadtlevel 10 (Punkt 5, Nutzerentscheidung).
  - PR #605: Merge nur auf ausdrückliche Freigabe.

### TTT-0111 – Fahrplan Punkt 5 (Korrektur) und Punkt 7 (Teil): Bewegung reduzieren
- Zeit / Quelle: Nutzerauftrag „Weiter“.
- Punkt 5 korrigiert: Die Entscheidung zu Stadtlevel 10 war schon mit TTT-0095 getroffen und vom Nutzer mit „Passt so.“ freigegeben (Fenster 10 bis 14 h, Restverstoß Riverlands, Karte 12, Seed 777, 14,3 h). Der Fahrplan führte den Punkt noch als offen. Stand TTT-0110: alle 60 Szenarien erreichen Stadtlevel 10.
- Punkt 7, Teil „Bewegung reduzieren“:
  - `src/settings.js`: neuer Schalter `reduceMotion` (Standard aus), in `normalizeSettings` gültig gehalten.
  - `src/world/board.js`: Funktion `reducedMotion()` liest bei jedem Bild Systemwunsch und Schalter. Vorher wurde der Systemwunsch einmal beim Start gelesen, daher wirkt der Schalter jetzt sofort. Alle sieben Stellen umgestellt.
  - `src/main.js`: Checkbox „Bewegung reduzieren (weniger Animation, auch wenn das Gerät es wünscht)“ im Einstellungsdialog.
  - `tests/settings.test.mjs`: neuer Test (Standard aus, Wahrheitswert, ungültige Werte fallen auf Standard). Test „speichern und wieder laden“ um den neuen Schlüssel ergänzt.
- Prüfungen: `npm test` 222 pass, 0 fail (vorher 221, +1 neu). `node --check` für board.js und main.js ok. `node scripts/patch.mjs check --fast`: „Kein Fehler“.
- Grenzen: Der Dialog und der Schalter sind nicht im Browser geprüft (Anmeldung nicht erreichbar). Die Gleichheit der sieben Stellen ist per Suche belegt, nicht per Lauf im Spiel.
- Offen in Punkt 7: Sprache DE/EN und Zahlenformat.

### Ereignis-Nachtrag zu TTT-0107 bis TTT-0111 (Merge PR #605)
- Nutzerentscheidung: „Jetzt mergen“ (Auswahl im Dialog, Sitzungsdatum 2026-11-24). Der Hinweis lautete, dass Restzeit und Bildrate nur auf dem Gerät zu prüfen sind.
- Pull Request #605 gemergt, Merge-Commit `449f796952bae01fd04c482150b3cfd1cd07b8da`. GitHub-Zeitstempel `2026-12-01T04:33:26Z` (abweichende Uhr, nur zur Dokumentation).
- Enthalten: Bauzeit 60 s / 0 s, Baugerüst, Restzeit, Vorschau nächste Stufe, Schalter „Bewegung reduzieren“, Fahrplan-Dokumente.
- Nicht im Browser am Spiel geprüft: Restzeit und Schalter (Anmeldung). Offen für den Gerätetest.
- Die Zusammenführung war auf ausdrückliche Freigabe gestellt. Die Freigabe kam über die Auswahl „Jetzt mergen“.

### Entscheidungen (Nutzer, Sitzung 2026-11-24)
- Sichtbarkeit von Münzen und Lager für Freunde: bleibt wie bisher (sichtbar). Keine Änderung der Regeln.
- Siedlungsbedürfnisse (Essen, Ruhe, Nähe zu Arbeit, Zufriedenheit): nach Phase A umsetzen (früh, vor dem Solo-Handel).

### Entscheidungen (Nutzer, Sitzung 2026-11-24, Siedlungsbedürfnisse)
- Umfang: ein gemeinsamer Zufriedenheitswert je Bewohner, keine Einzelbedürfnisse.
- Wirkung: unzufriedene Bewohner senken die Produktion um bis zu 25 %.
- Noch offen: genaue Formel und Quellen der Zufriedenheit. Vorschlag mit Balance-Simulation folgt, Umsetzung erst nach Freigabe. Keine Spielwerte in diesem Schritt geändert.

### TTT-0112 – Siedlungsbedürfnisse, Schritt 1: Zufriedenheit als Rechnung, Wirkung 0 (lokal, Branch `arena/0cb3b404-0815games-github-io`)
- Zeit / Quelle: Nutzerauftrag „Ja“ zur Formel. Umfang und Wirkung: Entscheidung vom 2026-11-24 (ein Wert, bis 25 %).
- Vorschlag Formel: Zufriedenheit = Anteil beschäftigter Bewohner (0 bis 1). Ohne Bewohner gilt 1. Produktionsfaktor = 1 − maxProductionPenalty × (1 − Zufriedenheit).
- Änderungen:
  - `src/domain/settlement.js`: `townSatisfaction`, `satisfactionFactor`.
  - `src/domain/engine.js`: `workforce` liefert `satisfaction`, `produce` multipliziert den Faktor.
  - `src/main.js`: Produktionsanzeige im Gebäudedialog rechnet mit demselben Faktor.
  - `data/economy.json`: `settlements.satisfaction.maxProductionPenalty` = **0** (keine Wirkung im Spiel).
  - `tests/settlement.test.mjs`: 2 neue Tests.
- Prüfungen: `npm test` 224 pass, 0 fail. `check --fast` ohne Fehler.
- Simulation (5 Karten × 4 Biome × 3 Seeds, 60 Läufe, Bauzeit 60/0):
  - Wirkung 0: 1 Verstoß (Karte 12 riverlands, Seed 777, 14,3 h). Bekannt.
  - Wirkung 0,25: 1 Verstoß, identisch. Meilensteine Stadtlevel 5 und 10 unverändert.
  - Gesamtertrag je Szenario: Mittel −0,6 %, Spanne −9,3 % bis +3,3 %. Die Pluswerte entstehen, weil der Bot sich anders entscheidet, sobald die Produktion sich ändert. Die Wirkung ist im Schnitt klein, weil der Bot die Bewohner fast alle beschäftigt.
- Befund: Mit der gewählten Formel bleibt die Wirkung praktisch aus. Bis 25 % wäre in der Simulation kaum spürbar. Der Schalter ist derzeit 0 und bleibt es bis zur Entscheidung.
- Offen: Entscheidung, ob die Formel schärfer sein soll (z. B. Unzufriedenheit durch fehlende Nähe oder Ruhe) oder ob 0 bleibt. Keine Anzeige der Zufriedenheit im Dialog.

### Ereignis-Nachtrag zu TTT-0112 (Entscheidung des Nutzers)
- Auswahl „So aktivieren“: Zufriedenheit = Anteil beschäftigter Bewohner, Wirkung bis 25 % weniger Produktion (`maxProductionPenalty` = 0,25 in `data/economy.json`).
- Simulation mit 0,25 (siehe TTT-0112): 1 Verstoß wie Basis, Meilensteine unverändert. Mittlerer Gesamtertrag −0,6 %, Spanne −9,3 % bis +3,3 %. Wirkung im Spiel also gering.
- Tests: `npm test` 224 pass, 0 fail, Exit 0. `check --fast` ohne Fehler.
- Noch nicht: Anzeige der Zufriedenheit im Dialog, Prüfung im Browser (Anmeldung nötig).

### TTT-0113 – Zufriedenheit im Gebäudedialog anzeigen
- Änderung: `src/main.js` zeigt bei Produzenten „Zufriedenheit der Bewohner: X %“ unter dem Produktionsfaktor. Bei unter 100 % folgt der Hinweis, dass die Produktion ohne Arbeit bis 25 % sinkt.
- Nutzt dieselbe Rechnung wie die Produktion (`staffing(...).satisfaction`).
- Prüfungen: `npm test` 224 pass, 0 fail. `node --check src/main.js` ok. `check --fast` ohne Fehler.
- Nicht geprüft: Anzeige im Browser (Anmeldung in der Sandbox nicht erreichbar).
