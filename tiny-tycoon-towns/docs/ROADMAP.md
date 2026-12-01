# Fahrplan: Tiny Tycoon Towns

Stand: 2026-11-24, nach PR #424 (TTT-0024). Dieser Fahrplan ist die Datei, an der wir uns entlanghangeln.

## So wird diese Datei benutzt

- **Jetzt** ist die Reihenfolge der nächsten Schritte. Oben steht, was als Nächstes dran ist.
- **Offen** ist alles, was noch nicht fertig ist, nach Phasen gegliedert.
- **Entscheidungen** hält fest, was schon geklärt ist. Änderungen nur mit einer Zeile Begründung.
- **Erledigt** ist die Ablage. Ein Punkt wandert dorthin, sobald er fertig ist, mit TTT-Nummer. Ist er im Spiel veröffentlicht, steht er zusätzlich in `src/patch-notes.mjs`, damit die Stadtchronik ihn zeigt.
- Der Designplan mit allen Zahlen bleibt `docs/GAME_PLAN.md`.
- Der Weg bis zum Endgame steht in `docs/ROADMAP-ENDGAME.md` (Phasen A bis E, Neuerungen). Dessen Abschnitt 12 (Technikstack TypeScript, Pixi, Firestore) ist überholt und wird nicht mehr abgehakt. Gebaut wird in Vanilla-JS mit Realtime Database und `node --test`.
- Einwände des Nutzers kommen direkt in **Offen** oder **Entscheidungen**, mit Datum.
- Die Ereignisse selbst (Commit, PR, Veröffentlichung) gehören ins Patch-Log, nicht hierher.

Zuständig: **N** = Nutzer (Geräte, Konsole, Entscheidungen), **A** = Agent (Code, Tests, Doku).

---

## Jetzt (in dieser Reihenfolge)

1. **[N]** Regeln `charters/$uid` aus `tiny-tycoon-towns/firebase/database.rules.json` veröffentlichen. Ohne das speichern Freibriefe nicht. (TTT-0024)
2. **[N]** Gerätetest Freunde auf zwei Geräten: Anfrage, Annahme, Besuch, Name und Code. (TTT-0018, TTT-0019)
3. **[N]** Gerätetest Freibriefe, Münzpille und Symbolkosten beim Bauen. (TTT-0024)
4. **[A]** Balance: Stadtlevel 5 auf 4 bis 8 h aktive Spielzeit. Entschieden am 2026-11-24. Die Werte fehlen noch (siehe Punkt 5).
5. **[N]** Balance-Kurve: Freibrief erst ab Stadtlevel 10, Stadtlevel 10 nach 12 aktiven Stunden, Stadtlevel 5 nach 4 bis 8 h. Die Simulation erreicht Stadtlevel 5 (mit Faktor 22 auf die Schwellen 2 bis 5), aber Stadtlevel 10 nicht: Der Bot bleibt ab Stadtlevel 9 stehen, weil das Gitter voll ist und Ausbauten zu teuer werden. Entscheidung nötig, siehe TTT-0028.
6. **[A]** Service Worker für schnelleres Laden, ohne Offline-Spiel (Entscheidung vom 2026-11-24, siehe Entscheidungen). Das Versions-Gate bleibt unverändert.
7. **[A]** Einstellungen: Sprache DE und EN, Ton, Bewegung reduzieren, Zahlenformat. (B4)
8. **[A]** Emulator-Tests für die Regeln einrichten. Braucht Java und `firebase-tools`. Vorher prüfen, ob die Umgebung das kann. (B2)
9. **[N]** Standort entscheiden: RTDB liegt in `europe-west1`, ADR-005 nannte Frankfurt. (B2)
10. **[N]** Autorisierte Domains in Firebase Auth prüfen. (B2)

## Offen

### Phase 1: Solo-Kern

- **[A]** Effekte, Animationen, SFX, Tagesfilter. (B4, GAME_PLAN 5.5)
- **[A]** Audio: Biom-Musik, Effekte. (GAME_PLAN 5.8)
- **[A]** Stadtlevel-Feinschliff. (B3)
- **[?]** Google-Verknüpfung, Export und Import als JSON. Im Plan für Woche 3 vorgesehen. Bisher nicht geprüft, ob das gebaut ist.
- **[A]** Ende-zu-Ende-Test für die Anmeldung bis zum Anmeldezustand (Browser). Mehr geht in der Sandbox nicht.
- **[A]** Balance-Simulation steht (`npm run simulate`, TTT-0026). Offen: Werte anpassen (Jetzt 4 und 5), Playtests. (GAME_PLAN 8.2, 8.3)
- **[N]** Playtests mit 5 Personen. (GAME_PLAN 8.3)
- **[N]** Onboarding messen: unter 5 Minuten. Das Tutorial mit Schritten existiert (`src/tutorial.js`), die Zeit wurde nie gemessen.
- **[A]** Ungenutzte Variable `RESOURCE_ORDER` in `src/admin.js` entfernen oder nutzen.
- **[?]** Im Plan steht „11 Gebäude“, im Spiel sind es 11 (`data/buildings.json`). Plan-Text anpassen oder nicht.

### Neu: Entwicklungsplan Verbesserungen (2026-11-24)

Reihenfolge: 1 und 2 zuerst (sichtbare Grafik mit Messung), dann 3 und 4. Die Punkte 5 bis 10 sind unabhängig voneinander.

1. **[N/A]** Bauzeit abschließen (Grafik, Schritt 2). Gerüst im Browser geprüft (TTT-0108). Offen: Restzeit im Gebäudedialog braucht Anmeldung, also Gerätetest. Danach Entscheidung zum Merge von PR #605. Balance steht auf 60 s / 0 s (TTT-0107).
2. **[A]** Ruckel- und Akku-Messung. Stand TTT-0108: Messung im Browser ohne GPU nicht aussagekräftig (rund 7 ms mit Effekten, 8,5 ms ohne, Reihenfolge verzerrt). Budget erst nach Gerätemessung. `scripts/bench-render.mjs` um Bilder pro Sekunde und Zeit je Bild erweitern, bei jeder Grafikänderung laufen lassen. Budget festlegen (Vorschlag: unter 8 ms je Bild auf einem Mittelklasse-Handy). Ohne Zahlen keine Aussage zu „nicht ruckeln“.
3. **[A]** Gebäudedetail (Grafik, Schritt 3). Erledigt in TTT-0109: Vorschau der nächsten Stufe bei Produzenten (Unit-Test, Dialog nicht im Browser geprüft). Stufe, Arbeiter, Bauzeit und Aufwertungskosten waren schon sichtbar. Produktion bleibt je Minute, wie in den übrigen Anzeigen.
4. **[A]** Siedlungen im Browser prüfen (TTT-0058 bis TTT-0061). Stand TTT-0110: fünf Stufen im Browser unterscheidbar, Balance mit Siedlungen unverändert (ein Verstoß wie Basislinie). Offen: Zuweisung im Spiel und Gerätetest.
5. **[N]** Stadtlevel 10: erledigt. Die Entscheidung ist mit TTT-0095 getroffen (Fenster 10 bis 14 h, Restverstoß Riverlands, Karte 12, Seed 777, 14,3 h, vom Nutzer mit „Passt so.“ akzeptiert). Stand TTT-0110: alle 60 Szenarien erreichen Stadtlevel 10. Der frühere Stillstand bei Stufe 9 ist nicht mehr offen.
6. **[N]** Onboarding messen. Ziel „unter 5 Minuten“ mit Stoppuhr auf zwei Geräten prüfen. Tutorial kürzen, wo es hakt.
7. **[A]** Einstellungen erweitern. Stand TTT-0111: „Bewegung reduzieren“ erledigt (Schalter, sofort wirksam, zusätzlich zum Systemwunsch). Offen: Sprache DE/EN und Zahlenformat (siehe Jetzt 7).
8. **[A]** Ladezeit: Service Worker ohne Offline-Spiel. Versions-Gate bleibt wie in ADR-update-gate (siehe Jetzt 6).
9. **[N]** Playtest-Protokoll mit 5 Personen, je 30 Minuten, ohne Erhebung von Nutzerdaten. Ergebnis: die drei häufigsten Stolpersteine in Balance oder Tutorial.
10. **[A]** Emulator-Tests für die Datenbankregeln (Freunde, Besuch, Freibriefe). Vorher prüfen, ob Java und `firebase-tools` in der Umgebung laufen (siehe Jetzt 8).

### Neu: Siedlungen (in Planung, 2026-11-25)

- **[A]** Lohn: Jeder zugewiesene Arbeiter kostet Münzen je Tag, automatisch abgezogen. Die Höhe legt die Balance-Simulation fest.
- **[A]** Wohnhaus (Siedlung), ab Stadtlevel 2. Bevölkerung startet mit 1 bis 2 Bewohnern und wächst bis zur Kapazität. Die Kapazität steigt mit der Stufe.
- **[A]** Zuweisung der Bewohner zu Produktionsgebäuden: automatisch, dort wo es sinnvoll ist (nicht einfach das nächste Gebäude). Manuelle Zuweisung ist möglich.
- **[A]** Fünf sichtbare Stufen je Gebäude-Upgrade mit eigener Gestalt. Heute wächst ein Gebäude nur um etwa 1,2 % je Stufe.
- **[A]** Erste Version nur mit Arbeitszuweisung. Keine Bedürfnisse, keine Zufriedenheit. Das kommt später.
- **[A]** Regeln und Tests zuerst (`src/domain`): erledigt lokal in TTT-0058 (`src/domain/settlement.js`, 9 Tests). Noch nicht im Spiel. Anbindung an den Spielstand lokal in TTT-0059 (Gebäude `house`, Zuweisung, Lohn, Wachstum). Zuweisungs-Auswahl im Spiel in TTT-0060 (lokal, Anzeige nicht im Browser geprüft). Fünf sichtbare Stufen in TTT-0061 (lokal, nicht im Browser geprüft). Als Nächstes: Balance-Simulation mit Siedlungen, Entscheidung zum Betrieb ohne Arbeiter, Gerätetest.

### Phase 3: Multiplayer (teilweise gebaut)

- **[N]** Freunde auf Geräten prüfen (siehe Jetzt 2).
- **[A]** Spieler-Handel, Konvois zwischen Spielern, serverseitige Validierung, Routenanfragen. (W9, W10)
- **[A]** Feature-Flag `mp_enabled` für stufenweises Ausrollen. (W10)
- **[N]** Sichtbarkeit von Münzen und Lager für Freunde: aktuell sichtbar, siehe Entscheidungen.

### Phase 2: Solo-Handel (später)

- NPC-Städte, Routen, Konvois, Kronen, Kosmetik, Push-Nachrichten. (GAME_PLAN Phase 2)
- Eilpost-Perk wirkt erst mit Konvois. (TTT-0024)

### Phase 4: Ausbau (später)

- Ligen, Saisonfest, Geisterstädte, App-Store-Builds, Monetarisierung, vollständige Englisch-Lokalisierung.

### Ohne Termin

- Name und Marke „Tiny Tycoon Towns“: Markenprüfung nötig, vor P1-W4. (GAME_PLAN 14)
- Werbung, native Strategie, Web-Zahlungen, Studio und Impressum: vor P4. (GAME_PLAN 14)

## Entscheidungen

- Stadtlevel 5: 4 bis 8 h aktive Spielzeit. Freibrief erst ab Stadtlevel 10, Stadtlevel 10 nach 12 aktiven Stunden. (2026-11-24, Nutzerentscheidung. Die Werte sind noch nicht angepasst.)
- Offline-Start: Nein. Das Spiel startet nur mit Bestätigung vom Server (Netz nötig). Das Versions-Gate bleibt wie in ADR-update-gate. (2026-11-24, Nutzerentscheidung)
- Dialoge schließen beim Klick daneben. Ausnahmen: Sitzungsübernahme und Stadtgründung (erzwungene Entscheidungen).
- Keine browsernativen Popups. Alle Meldungen, Rückfragen und Scrollbars sind im Spiel. (TTT-0016)
- Freundescode: 6 Zeichen, Großbuchstaben und Ziffern, ohne 0, O, 1, I. Zufällig, bei Kollision neu. (TTT-0018)
- Stadtnamen sind eindeutig. (TTT-0018)
- Einladungen brauchen die Zustimmung des Empfängers. (TTT-0018)
- Besuch fremder Städte ist nur lesend. Die Zeit wird lokal fortgeschrieben, nichts wird zurückgeschrieben. (TTT-0019)
- Münzen und Lager sind für Freunde beim Besuch sichtbar. Die Regeln geben heute die ganze Stadt frei. Eine Änderung wäre eine neue Entscheidung. (Stand 2026-11-24)
- Doppelte Stadtnamen: Die ältere Stadt bekommt eine Nummer, nur nach Rückfrage. Nur umsetzen, wenn ein Duplikat entsteht. (TTT-0022)
- Admin-Änderung an einer gerade gespielten Stadt: Hinweis mit Neuladen-Knopf, nicht automatisch. (TTT-0013)
- Freibrief-Perks: Ertrag, Lagerhaus, Warenkenner, Gedächtnis und Startkapital wirken. Eilpost folgt mit P2. (TTT-0024)
- Freibrief-Gründung: Stadtlevel 8 und 100.000 Münzen Gesamtertrag in dieser Stadt. Die Stadt startet neu, Name und Freunde bleiben. (TTT-0023)
- Intro-Logo fliegt auf Größe und Position des Kartenlogos und bleibt dort. (TTT-0019, TTT-0020)
- Fremde Städte sind für andere nur lesbar. Schreiben nur Besitzer und Admin. (TTT-0017)
- Admin-Regeln sind live und vom Nutzer bestätigt. Nicht erneut fragen.
- Der Name im Menü ist „Stadtchronik“ (vorher „Feldnotizen“). (TTT-0025)

- Merge PR #605 (Sitzung 2026-11-24, Nutzerentscheidung): gemergt als `449f796`. Restzeit und Bildrate bleiben auf dem Gerät zu prüfen.
- Sichtbarkeit von Münzen und Lager für Freunde (2026-11-24, Nutzerentscheidung): bleibt sichtbar. Keine Regeländerung.
- Siedlungsbedürfnisse (2026-11-24, Nutzerentscheidung): nach Phase A umsetzen, vor dem Solo-Handel.
- Siedlungsbedürfnisse Umfang und Formel (2026-11-24, Nutzerentscheidung): ein gemeinsamer Zufriedenheitswert = Anteil beschäftigter Bewohner. Wirkung bis 25 % weniger Produktion, aktiviert (TTT-0112). Simulation: kaum spürbar (Mittel −0,6 %).
- Siedlungen (2026-11-25, Nutzerentscheidung): Zuweisung automatisch, dort wo es sinnvoll ist. Manuell ist möglich. Fünf sichtbare Stufen. Erste Version nur Arbeitszuweisung, ohne Bedürfnisse.
- Lohn für Arbeiter (2026-11-25, Nutzerentscheidung): Münzen je Arbeiter und Tag, automatisch. Kein Lohn wurde verworfen.

## Erledigt

- **P1 Kern, Spielfeld und Ablauf:** Raster, 4 Biome, 11 Gebäude, 8 Ressourcen, Verkauf, Händler, Stadtlevel, Offline-Fortschritt, Tutorial. (TTT-0001, TTT-0006)
- **Konto und Cloud-Speicher:** Anmeldung mit E-Mail, Speicher in der Realtime Database, Sitzungssperre: nur ein Gerät gleichzeitig. (TTT-0002, TTT-0007)
- **Patch-Werkzeug:** `check`, `bump`, Patch-Log, Patch-Notes. (TTT-0003)
- **Ladeproblem behoben:** „Stadt wird geladen“ hängt nicht mehr. (TTT-0005)
- **Oberfläche:** Logo, Intro, Vollbild-Karte, Feld-Popup, Lager-Dialog, Menü oben rechts, keine Browser-Dialoge. (TTT-0009 bis TTT-0016)
- **Betreiber-Bereich:** Admin-Panel, Hinweis mit Neuladen. (TTT-0013, TTT-0017)
- **Freunde und Besuch:** Freundescode, Einladungen, Besuch nur lesend, eindeutige Stadtnamen. (TTT-0018, TTT-0019)
- **Freibriefe:** Rechenregeln (TTT-0023), Gründung, Perk-Baum und Perk-Wirkung (TTT-0024).
- **Anzeige:** Münzpille auf der Karte, Baukosten als Symbole mit Vorrat. (TTT-0024)
- **Stadtchronik:** Umbenennung von „Feldnotizen“. (TTT-0025)
