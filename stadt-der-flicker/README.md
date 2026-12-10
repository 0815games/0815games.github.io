# Stadt der Flicker

Reparatur-RPG im Browser. Der Krieg ist vorbei, die Stadt ist kaputt, und du
kommst zu spät. Niemand braucht einen Helden. Fünf Orte brauchen Handwerk.

Kein Kampf. Keine Zahlen auf dem Bildschirm. Zeit ist die einzige Grenze.

- **Spiel:** [`index.html`](index.html) · **Verwaltung:** [`admin.html`](admin.html)
- **Firebase einrichten:** [`docs/FIREBASE-SETUP.md`](docs/FIREBASE-SETUP.md)
- **Änderungen:** [`docs/change.log`](docs/change.log)

---

## Was das Spiel ist

| | |
|---|---|
| **Genre** | Reparatur-RPG, ruhig, ohne Kampf |
| **Kern-Loop** | Ort wählen → Reparaturart wählen → Material und Zeit ausgeben → Welt verändert sich → Tag beenden |
| **Drei Reparaturarten** | Provisorium (schnell, hält kurz) · Instandsetzung (hält) · Instandbesetzung (du übergibst, jemand bleibt) |
| **Ressourcen** | Holz, Eisen, Stoff, Kitt, Scherbe · Zeit (Stunden pro Tag) |
| **Charakterbogen** | Das **Kittbuch**: was du repariert hast, in welcher Art, an welchem Tag |
| **Koop** | Gemeinsame Werkstatt: Aushänge an Orten, Übergaben, keine Live-Session, kein Freitext |
| **Speichern** | Fünf Plätze lokal; mit Konto zusätzlich in Firebase (lokal ist die Wahrheit) |

## Warum es so gebaut ist

Drei Regeln tragen das Spiel, und alle drei sind im Code prüfbar:

1. **Reparieren ist ein Zustandsübergang, kein Zahlenvergleich.** `applyRepair`
   gibt ein Rezept zurück, das Kittbuch zeigt es, die Tests prüfen es.
2. **Bewegung ist Antwort, nicht Dekoration.** Vier Dauern (120/220/560/820 ms),
   nichts Längeres, im Ruhezustand bewegt sich nichts
   (`tests/style-rules.test.mjs`).
3. **Das Spiel ist ohne Netz vollständig.** Firebase ist Zusatz, kein Eingang.
   Fehlt die Config, startet alles außer der gemeinsamen Werkstatt
   (`tests/network.test.mjs`).

## Dokumentation

| Datei | Inhalt |
|---|---|
| `docs/ARCHITEKTUR.md` | Schichten, Lebenslauf einer Änderung, warum was wo liegt |
| `docs/FIREBASE-SETUP.md` | Projekt, Rules, Verwaltung freischalten, Prüfschritte |
| `docs/PORTAL.md` | sechste Säule im Dashboard — was eingebaut wurde und was nicht |
| `docs/change.log` | jede Version mit Ziel, Umsetzung, Prüfung und Grenzen |

## Befehle

```bash
npm install          # einmalig (esbuild, firebase)
npm run build        # schreibt in diesen Ordner (kein dist/)
npm run build:check  # prüft nur: Ladereihenfolge, Importe, Secrets
npm test             # 66 Logik- und Stil-Tests, ohne Browser, ohne Firebase
npm run check        # Version, Struktur, Secrets, Rules-Listen, Doku
npm run verify       # build:check + test + check
```

## Aufbau

```
shell/          Quellen der Hüllseiten + style.css + main.mjs (Einstieg)
src/data/       JSON-Daten (Orte, Materialien, Texte) + Lese-Modul
src/game/       city.mjs (Stand), workshop.mjs (Reparatur), state.mjs (Fassade)
src/network/    firebase-sdk (Bündelgrenze), network (Pfade), sync (lokal zuerst)
src/multiplayer/Aushang, Übergaben — die geteilte Werkstatt
src/ui/         dom, dialog, boot, views, app, motion/sound/afk
templates/      HTML-Fragmente, die der Build einsetzt
tools/          patch.mjs: check & bump
tests/          Node-Tests, kein Browser nötig
firebase/       config.json (Platzhalter) + database.rules.json
```

**Ausgeliefert wird nur, was in `ARTIFACTS` steht** (`entries.mjs`). Quellcode
bleibt Quellcode; `tools/patch.mjs check` meckert, wenn ein `.mjs` in der Wurzel
liegt, das dort nicht hingehört.

## Erste Schritte nach dem Klonen

1. `npm install && npm run build`
2. `npm test` — muss grün sein, bevor irgendetwas anderes passiert.
3. Ohne Konto spielen: `index.html` öffnen, „Ohne Konto spielen".
4. Für die gemeinsame Werkstatt: `docs/FIREBASE-SETUP.md`.

## Was bewusst fehlt

- Kein Kampf, keine Gegner, keine HP — das ist der Punkt, nicht eine Lücke.
- Kein Freitext zwischen Spieler:innen (Moderation als Design).
- Keine globalen Ranglisten (Fortschritt ist privat).
- Kein „Aufräumen" verfallener Orte — gesperrt statt halb gebaut (siehe `docs/change.log`).
