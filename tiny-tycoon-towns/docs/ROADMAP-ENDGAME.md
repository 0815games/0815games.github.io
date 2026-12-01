# Fahrplan bis zum Endgame: Tiny Tycoon Towns

Stand: 2026-11-24. Ergänzt `docs/ROADMAP.md` (kurzfristige Schritte) und `docs/GAME_PLAN.md` (Designzahlen).

Zuständig: **N** = Nutzer (Entscheidungen, Geräte, Konsole), **A** = Agent (Code, Tests, Doku).

## Was „Endgame“ hier heißt

Das Endgame ist der Zustand, in dem das Spiel veröffentlicht ist, Spieler länger bleiben und das Team es im laufenden Betrieb pflegen kann. Der Designplan (Abschnitt 12, Phase 4) setzt dafür eine Bedingung: **Tag-7-Retention von mindestens 15 %** und Playtests, die Wiederkehr zeigen. Ohne diesen Nachweis beginnt Phase D nicht.

Die Phasen sind nach Abhängigkeit geordnet, nicht nach Datum. Solo-Dauer ist im Designplan geschätzt (P1 ca. 4 Wochen, P2 ca. 3, P3 ca. 3). Diese Schätzungen sind nicht verbindlich.

Kennzeichnung der Herkunft:
- **[Plan]** steht im Designplan `GAME_PLAN.md`.
- **[Vorschlag]** ist neu in diesem Fahrplan und noch nicht entschieden.

---

## Phase A: Kern fertigstellen (jetzt)

Ziel: Das Solo-Spiel fühlt sich rund an, bevor neue Systeme dazukommen.

- **A1 [Plan] Bauzeit abschließen.** Gerätetest der Restzeit, Entscheidung über PR #605. (TTT-0107 bis TTT-0109)
- **A2 [A] Ruckel- und Akku-Budget.** Messung auf Geräten, Budget festlegen, Zwischenspeicherung der statischen Kachelebene (Grafik 2 aus TTT-0096). (A)
- **A3 [Plan] Siedlungen bis zum Gerätetest.** Zuweisung im Spiel, Lohn-Abzug, fünf Stufen. (TTT-0058 bis TTT-0061, TTT-0110)
- **A4 [Plan] Onboarding unter 5 Minuten.** Messung mit zwei Personen, Tutorial anpassen. (N, dann A)
- **A5 [Plan] Lokalisierung DE und EN vollständig.** Der Fahrplan führt die Sprachwahl als offen. Zuerst Bestandsaufnahme aller Texte, dann Übersetzung. (A, Entscheidung N)
- **A6 [A] Einstellungen vervollständigen.** Zahlenformat, Sprache aus A5. „Bewegung reduzieren“ ist erledigt (TTT-0111).
- **A7 [A] Service Worker** für schnelleres Laden, ohne Offline-Spiel. Versions-Gate bleibt.
- **A8 [N] Playtest mit 5 Personen** nach A1 bis A6. Ergebnis fließt in die Balance.
- **A9 [A] Emulator-Tests für die Datenbankregeln**, vorher prüfen, ob die Umgebung Java und `firebase-tools` trägt.
- **A10 [Plan/Entscheidung] Siedlungsbedürfnisse** (Essen, Ruhe, Nähe zu Arbeit, Zufriedenheit wirkt auf Produktion). Entschieden am 2026-11-24: nach Phase A, vor dem Solo-Handel. Entschieden am 2026-11-24 (Nutzer): **ein gemeinsamer Zufriedenheitswert** je Bewohner, keine Einzelbedürfnisse. **Wirkung: bis 25 % weniger Produktion** bei unzufriedenen Bewohnern. Der Designplan enthält dafür keine Vorgabe. Die genaue Formel und die Quellen der Zufriedenheit (Nähe zu Arbeit, Ruhe, Essen als Anzeige) kommen als Vorschlag mit Balance-Simulation, vor der Umsetzung zur Freigabe. Stand TTT-0112: Formel umgesetzt, Wirkung 25 % aktiviert (Entscheidung des Nutzers). Simulation: kaum spürbar (Gesamtertrag im Mittel −0,6 %). Anzeige im Gebäudedialog seit TTT-0113. Offen: Browser-Prüfung.

**Gate A → B:** Playtests bestätigen, dass Onboarding, Siedlungen und Grafik verständlich sind. Regeln sind mit Emulator geprüft.

---

## Phase B: Solo-Handel [Plan, P2]

Ziel: Handel mit anderen Städten wird der Kernspaß, ohne Mitspieler.

- **B1 [Plan] NPC-Städte** (8 Namen, Biom, Entfernung, Porträt, Vorliebe). Daten in `npcs.json` (vorhanden).
- **B2 [Plan] Routen und Konvois.** Export und Import, Konvoi-Dauer, Distanzsteuer, Reziprozitätsbonus, Konvoi-Limit 2. Zustände `travelling`, `arrived`, `settled`, Abrechnung idempotent.
- **B3 [Plan] Kronen und Kosmetik.** Kronen aus Konvois, Dekoration ohne Spielvorteil (Zwerg, Laterne, Brunnen, Statue).
- **B4 [Plan] Eilpost-Perk wirkt** (wartet auf Konvois, TTT-0024).
- **B5 [Plan] Benachrichtigungen** (2 Typen, Opt-in erst nach der 3. Session).
- **B6 [Vorschlag] Wanderhändler-Verlauf:** Liste der letzten Angebote, damit Verpasstes nachvollziehbar ist.

**Gate B → C:** Solo-Handel läuft ohne Fehler. Balance-Simulation mit Konvois ist im Korridor.

---

## Phase C: Mehrspieler als Zusatz [Plan, P3, teilweise gebaut]

Ziel: Freunde und Besuch bereichern das Spiel, ohne es zu bestimmen. Hinter Feature-Flag `mp_enabled`.

- **C1 [Plan] Freunde auf Geräten prüfen** (TTT-0018, TTT-0019, N).
- **C2 [Plan] Spieler-Routen und Routenanfragen**, serverseitige Validierung (W9, W10).
- **C3 [N] Sichtbarkeit von Münzen und Lager für Freunde.** Heute sichtbar, Entscheidung nötig (siehe ROADMAP „Entscheidungen“).
- **C4 [Vorschlag] Freundes-Geschenke:** einmal am Tag eine kleine Menge Material an einen Freund schicken. Kein Handel, nur Fürsorge. Braucht eine Missbrauchsgrenze.

**Gate C → D:** Feature-Flag stufenweise ausgerollt, keine offenen Sicherheitslücken in den Regeln.

---

## Phase D: Ausbau [Plan, P4]

Ziel: Das Spiel bekommt Dauerinhalte und die Reichweite für den Start.

**Dauerinhalte**
- **D1 [Plan] Ligen:** Wochenranking je Stadtstufe.
- **D2 [Plan] Saisonfest** mit Themenwaren, alle paar Monate.
- **D3 [Plan] Geisterstadt „Oma Marta“:** inaktive Städte von Freunden produzieren zu 20 %.
- **D4 [Plan] Biom-Musik und weitere Biome.**
- **D5 [Vorschlag] Wetter und Jahreszeiten:** Frühling, Sommer, Herbst, Winter wirken auf Biome und Ernte. Baut auf dem Tagesfilter auf.
- **D6 [Vorschlag] Stadtereignisse:** zufällige, seltene Ereignisse mit kleiner Entscheidung (Sturm, Fest, Besuch eines Händlers). Immer ohne Zeitdruck.

**Große Neuerungen**
- **D7 → A10:** Siedlungsbedürfnisse sind nach Phase A verschoben (Entscheidung 2026-11-24).
- **D8 [Vorschlag] Forschung:** ein kleiner Baum mit Freischaltungen (neue Gebäude, Effizienz). Wird aus Stadtlevel und Freibriefen gespeist, nicht aus Zeit.
- **D9 [Vorschlag] Verkehr und Straßen:** Straßen verbinden Gebäude und verkürzen Wege der Arbeiter. Braucht eine Entscheidung, ob das Raster und die Nachbarschaftsregeln dadurch zu sehr ändern.

**Plattform und Betrieb**
- **D10 [Plan] Capacitor-Builds** für iOS und Android, Store-Einträge (N für Konten und Stores).
- **D11 [Plan] Monetarisierung** nach Abschnitt 10: Supporter-Pass, Deko-Pakete, freiwillige Werbung. Kein Vorteil, der Fortschritt kauft.
- **D12 [Plan] Vollständige englische Lokalisierung**, optional weitere Sprachen.
- **D13 [N] Rechtliches vor Beta:** Studio, Impressum, Datenschutz, Markenprüfung „Tiny Tycoon Towns“ (Designplan, Abschnitt 11 und 14).

**Gate D → E:** Tag-7-Retention ≥ 15 %, Store-Builds freigegeben, Rechtliches geklärt.

---

## Phase E: Endgame und Betrieb

Ziel: Das Spiel bleibt gesund, auch wenn das Team klein ist.

- **E1 [A] Balance-Pflege** über die Simulation (`npm run simulate`) bei jeder Änderung an Zahlen. Jede Änderung braucht eine Nutzerfreigabe, wie in TTT-0095.
- **E2 [A] Patch-Ablauf** wie in `docs/PATCH-ABLAUF.md`, mit Stadtchronik DE und EN.
- **E3 [Vorschlag] Abschluss-Ziele für Langzeitspieler:** eine Liste von Meilensteinen über Monate, z. B. alle Biome voll ausgebaut, alle 28 Perk-Punkte. Nachgewiesen über Designplan-Zielwerte (Abschnitt 4.17).
- **E4 [Vorschlag] Spielstand-Export und Import als JSON.** Im Plan für Woche 3, bisher nicht geprüft (ROADMAP „Offen“).
- **E5 [N] Support-Weg** für Spieler (Kontakt, Fehlermeldung, Ablauf), vor der Beta.

---

## Entscheidungen, die vor den Phasen fallen

| Frage | Betrifft | Wann |
| --- | --- | --- |
| Sichtbarkeit von Münzen und Lager für Freunde | C3 | entschieden 2026-11-24: bleibt sichtbar |
| Sprachen DE/EN als Pflicht zum Start | A5, D12 | vor Phase A-Ende |
| Verkehr und Straßen ja oder nein | D9 | vor Phase D |
| Werbung im Web: Netzwerk oder keines | D11 | vor Phase D |
| Native Strategie: Capacitor oder reine PWA | D10 | vor Phase D |
| Monetarisierung: Umfang und Preise | D11 | vor Phase D |
| Name und Marke | D13 | vor Beta |

## Was nicht zum Endgame gehört

Native Chats, Gilden, Leaderboards und ein Marktplatz zwischen Spielern (Designplan, Abschnitt 2). Keine Echtgeld-Ressourcen, keine Wartezeit-Mechanik (Designplan, Abschnitt 1).
