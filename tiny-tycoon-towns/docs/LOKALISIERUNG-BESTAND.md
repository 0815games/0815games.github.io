# Lokalisierung: Bestandsaufnahme (Stand 2026-11-24)

Zweck: Grundlage für Punkt A5 in `docs/ROADMAP-ENDGAME.md`. Diese Datei misst nur, sie ändert keine Texte. Die Zahlen sind grobe Zählungen (Muster-Suche), keine genauen Werte.

## Ergebnis

- Das Spiel hat **keinen Sprachschalter**. Die Oberfläche ist fest auf Deutsch (`index.html` setzt `lang="de"`). Die Einstellungen enthalten keine Sprachwahl.
- Zweisprachig sind bisher nur die **Daten** und die **Stadtchronik**.
- Die Oberfläche hat geschätzt rund 285 deutsche Textzeilen ohne englische Fassung (ohne Chronik und Kommentare).

## Stand je Bereich

| Bereich | Datei | Stand | Grobe Zahl |
| --- | --- | --- | --- |
| Gebäude, Biome, Ressourcen | `data/buildings.json`, `biomes.json`, `resources.json` | zweisprachig (de/en) | je 14, 4, 8 Namen |
| Wirtschaft, Siedlungs-Stufen | `data/economy.json` | zweisprachig (de/en) bei Stufennamen | 5 |
| Wanderhändler, NPC-Städte | `data/merchant.json`, `data/npcs.json` | ohne Sprachfelder (Zahlen und Städte-Namen) | — |
| Stadtchronik | `src/patch-notes.mjs` | zweisprachig je Eintrag | 104 Treffer, alle mit `en` |
| Fehlermeldungen | `src/main.js` (`ERR_DE`) | nur Deutsch | mehrere Dutzend Schlüssel |
| Haupt-Oberfläche | `src/main.js` | nur Deutsch | ca. 150 Zeilen |
| Tutorial | `src/tutorial.js` | nur Deutsch | ca. 49 Zeilen |
| Freunde, Handel, Freibriefe | `src/friends-ui.js`, `src/trade-ui.js`, `src/domain/charters.js` | nur Deutsch | ca. 17, 6, 7 Zeilen |
| Betreiber-Bereich | `src/admin.js` | nur Deutsch (Betreiber-Werkzeug) | ca. 21 Zeilen |
| Anmeldung, Cloud, Versions-Hinweis | `src/cloud.js`, `src/version-ui.mjs` | nur Deutsch | ca. 13, 9 Zeilen |

## Vorschlag für A5 (Reihenfolge)

1. **Entscheidung (Nutzer):** Ist Englisch für den Start Pflicht, oder reicht eine spätere Version? Der Designplan nennt DE und EN, Abschnitt 14 hat die Frist „vor der Beta“.
2. **Technik:** Ein Schlüssel-Wörterbuch `src/i18n/de.js` und `src/i18n/en.js`, eine Funktion `t(key)`. Die Auswahl steht in den Einstellungen, Standard bleibt Deutsch.
3. **Reihenfolge der Übersetzung:** zuerst Tutorial und Hauptoberfläche (Spieler sehen sie zuerst), dann Fehlermeldungen, dann Freunde und Handel, zuletzt Betreiber-Bereich (nicht öffentlich).
4. **Prüfung:** Ein Test, der jeden Schlüssel in beiden Sprachen verlangt (wie `tests/patch-notes.test.mjs` für die Chronik).

## Grenzen

- Die Zählung erfasst Textzeilen grob. Sie übersieht Texte, die über Variablen zusammengesetzt werden, und zählt manche Codezeilen mit.
- Die Übersetzung selbst ist nicht geschrieben. Englische Texte brauchen eine Gegenprüfung durch eine muttersprachliche Person, bevor sie veröffentlicht werden.
