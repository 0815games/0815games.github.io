# Architektur — Stadt der Flicker

Geschrieben für die Person, die in sechs Monaten etwas ändern will, ohne alles
zu lesen. Pro Abschnitt: **was** es gibt, **warum** es so ist, **wo** man
anfängt.

## Die drei Schichten

```
shell/      Schale: HTML, CSS, Einstiegspunkte. Wird ausgeliefert.
src/        Logik: Spiel, Netz, Oberfläche, Verwaltung.
templates/  HTML-Bausteine, die beim Bauen in die Schale eingerichtet werden.
```

Dazu `tools/` (Prüfen, Versionieren), `tests/`, `firebase/`, `build.mjs`,
`entries.mjs`.

**Warum diese Trennung?** Weil GitHub Pages nur statische Dateien ausliefert und
der Build in den Ordner schreiben muss, der auch ausgeliefert wird. Ein
`dist/`-Ordner wäre eine zweite Wahrheit. Deshalb: Quellen und Ergebnis liegen
nebeneinander, `build.mjs` kopiert und bündelt an Ort und Stelle.

## Der Lebenslauf einer Änderung

```
Quelle ändern → node build.mjs → tests → tools/patch.mjs check → commit
```

`build.mjs` erzeugt: `app.js`, `admin.js`, `app.css`, `index.html`, `admin.html`,
`sw.js`, `manifest.webmanifest`, `Version`, `build.json`, Icons.

**Regeln, die der Build erzwingt** (`build.mjs --check`, schreibt nichts):

- `entries.mjs` ist die **einzige** Ladereihenfolge. Importiert eine Datei etwas,
  das früher geladen werden müsste, bricht der Build — statt im Browser mit
  `undefined` zu sterben.
- Keine Datei in `src/` darf von niemandem importiert werden (Leichen).
- Templates werden eingerichtet, nicht zur Laufzeit geladen: kein Nachladen,
  kein Flackern, kein Netzweg für Text.
- Keine Schlüssel im Quelltext.

## Wo was liegt

| Ordner | Inhalt | Anfassen, wenn … |
|---|---|---|
| `src/game/` | reine Zustandsübergänge: Stadt, Werkstatt, Spielstand, Migration | Spielregeln, Reparaturarten, Zeit |
| `src/ui/` | DOM-Helfer, Dialoge, Ansichten, Boot, App-Verdrahtung | Aussehen, Abläufe, Tastatur |
| `src/network/` | Firebase, Sync, Offline-Puffer | Anmeldung, Speichern, Aushänge |
| `src/multiplayer/` | gemeinsame Werkstatt | Koop-Verhalten |
| `src/admin/` | Verwaltung, lesend | Auswertungen, Fehlerberichte |
| `src/data/` | JSON: Orte, Materialien, Texte | Inhalte, Zahlen, Formulierungen |
| `shell/style.css` | das ganze Aussehen | Farben, Abstände, Bewegung |
| `templates/` | HTML-Bausteine | Struktur einer Ansicht |
| `firebase/` | Config (öffentlich) und Rules (die Wahrheit) | Rechte, Zugriffswege |

## Die vier Entscheidungen, die alles andere prägen

**1. Zustand ist Daten, keine Objekte.** `src/game/` kennt kein DOM und kein
Netz. `validateRepair()` sagt „das geht nicht, weil …" und ändert nichts. Wer
etwas ändern will, ruft es auf und bekommt ein Ergebnis. Das ist der Grund, warum
71 Tests ohne Browser laufen.

**2. Die Datenbank ist die Wahrheit, nicht die Config.** Wer Verwaltung ist,
steht in `meta/adminUid` — die Rules lesen es von dort. `firebase/config.json`
enthält nur eine Abschrift für die Anzeige; weicht sie ab, sagt die Verwaltung das
und zeigt keine Daten (`docs/FIREBASE-SETUP.md` §6b).

**3. Zwei Speicher, zwei Bedeutungen.** `saves/<uid>/…` ist privat (nur die eigene
UID), `notice/<slot>/<spot>` ist öffentlich und eng begrenzt (feste Listen, keine
Uhrzeit, kein Freitext). Ein Aushang ist ein öffentlicher Zettel, kein Spielstand.

**4. Fehler dürfen nicht verschwinden.** Boot hat einen Notausstieg nach 15 s,
ein Ringpuffer hält die letzten 50 Zeilen, jeder Fehlerbericht landet auf dem
ersten erreichbaren Weg (Board → Datenbank → lokal) — und der Text sagt, welcher
es war. Ein stiller Fehler ist ein zweiter Fehler.

## Bewegung

Vier Dauern, mehr nicht (`shell/style.css`, Abschnitt „Bewegung"):

| Token | Wert | Wofür |
|---|---|---|
| `--antwort` | 120 ms | Knopf, Haken, Zähler |
| `--wechsel` | 220 ms | Ansicht wechseln, Dialog |
| `--szene` | 560 ms | Ort betreten, Tag wechseln |
| `--kapitel` | 820 ms | Jahreszeit, Kapitel — nur hier cineastisch |

`prefers-reduced-motion` **und** `html[data-motion="reduced"]` schalten alles
ab. Nichts ist dauerhaft in Bewegung; die Grenze liegt bei 900 ms.

## Abstände

4-Pixel-Raster. Ausnahmen, die der Test erlaubt: `0 1 2 3 6` px, `9999` (Skip-Link
außerhalb des Bildes) und die Stufen `4 8 12 16 20 24 28 32 40 48 56 64 76 92 120`.
Schriftgrößen liegen **nicht** auf dem Raster — Lesbarkeit schlägt Geometrie.

## Prüfen

```bash
cd stadt-der-flicker
npm run verify            # check + Tests + Build-Probe (schreibt nichts)
node tools/patch.mjs check --suite   # inkl. Testsuite als Bereich
```

`tests/boot-smoke.test.mjs` startet das **gebaute** Spiel in jsdom und klickt
einen echten Weg: Boot → Anmeldung → Plätze → Name → Stadt → Reparatur → Tag →
Kittbuch → Einstellungen → Fehlerbericht. Das ist der einzige Test, der
Zusammenspiel prüft. Er hat zwei Fehler gefunden, die kein Unit-Test sehen konnte
(`finish is not defined`, fehlendes `structuredClone`).

**Grenze:** jsdom ist kein Gerät. Kein Layout, kein Ton, kein echter
Firebase-Login, kein Bildschirmleser. Was dort grün ist, ist nicht „abgenommen".

## Version und Auslieferung

`node tools/patch.mjs bump 0.1.4 --apply`, dann `node build.mjs`, dann
`docs/change.log` ergänzen. `check` bricht ab, wenn die Version an einer der
sechs Stellen nicht übereinstimmt oder der Change-Log-Eintrag fehlt.

Auslieferung: Push auf `main` → GitHub Pages (Branch-Build aus der Wurzel).
`sw.js` im Spielordner cacht die Schale; die Version darin kommt aus dem Build.
Portal: siehe `docs/PORTAL.md`.
