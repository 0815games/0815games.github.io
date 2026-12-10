# Sechstes Portal im Dashboard — was zu tun ist

**Status: nicht eingebaut.** Das Spiel läuft unter `/stadt-der-flicker/`, ist aber
noch nicht auf der Startseite verlinkt. Das ist eine bewusste Entscheidung, keine
Vergesslichkeit.

## Warum es nicht „einfach dazu" geht

Das Dashboard (`arcade/`) ist auf **genau fünf** Welten komponiert, und ein Test
hält das fest:

```js
// arcade/tests/portals.test.cjs
assert.equal(games.length, 5, 'es gibt genau fünf Spiele');
assert.deepEqual(games.map(game => game.id), ['pipboy', 'tiny-tycoon-towns', 'ironpath', 'schattengruft', 'stein-und-stahl']);
assert.equal((html.match(/class="world-node world-/g) || []).length, 5, 'alle fünf Spiele sind als Karten vorhanden');
```

Dazu kommen: fünf Icons, fünf Manifest-Shortcuts, eine feste Accordion-Breite
(`flex: 2.8 1 0` für das aktive Feld), Wisch- und Tastaturnavigation mit
Reihenfolge und eigene Art-Directions pro Welt. Eine sechste Säule ohne
Layout-Entscheidung macht die Fläche unlesbar — und den Test rot.

## Entscheidung, die vor dem Einbau nötig ist

Drei Wege, jeder mit Folgen:

| Weg | Was passiert | Aufwand |
|---|---|---|
| **A. Sechste Säule** | Accordion bekommt sechs Felder; auf Mobile wird es eng (schmaler als 48 px pro Titelleiste) | Layout und Test anfassen, Portale-Test auf 6 ziehen |
| **B. Ersetzen** | Ein bestehendes Spiel fliegt raus (z. B. weil Doppelung) | Entscheidung über Inhalt, nicht über Technik |
| **C. Eigener Einstieg** | Flicker bleibt unverlinkt und bekommt einen direkten Link (z. B. aus Notion) | null, aber dauerhaft „versteckt" |

**Empfehlung:** A, aber erst wenn das Spiel zwei Wochen gespielt wurde. Ein
Portal ist ein Versprechen, kein Regalplatz.

## Wenn A: die Checkliste

1. `arcade/games.json` um einen Eintrag ergänzen (`id: "flicker"`, `path`,
   `category: "Reparatur-RPG"`, `image`, `accent: "#c98a4b"`).
2. Artwork: `arcade/art/flicker-artwork.jpg` (1536 × 1024) — warme Werkstatt,
   kein Kampf, kein Held. Dieselbe Bildsprache wie `icon.svg`.
3. `index.html` (Wurzel): sechste `world-node`-Säule mit `data-world="flicker"`,
   `data-accent="#c98a4b"`, Kategorie, Beschreibung, `world-meta`.
4. `arcade/dashboard.css`: Breiten für sechs Felder prüfen (aktiv
   `flex: 2.8 1 0` → bei sechs Feldern reicht das nicht; auf `2.4` testen),
   Mobile-Breakpoints (`max-width: 760px`, Landscape) nachrechnen.
5. `arcade/tests/portals.test.cjs`: alle `5` auf `6` heben, `worldMap` erweitern,
   `manifest.shortcuts`-Anzahl anpassen.
6. `manifest.webmanifest`: sechster Shortcut.
7. `sw.js` (Wurzel): Artwork in `SHELL_FILES` aufnehmen, Cache-Version hochziehen.
8. `arcade/README.md`: Satz zur Anzahl der Welten.

**Abnahme:** Portale-Test grün, sechs Säulen auf Desktop lesbar, auf einem
schmalen Handy kein abgeschnittener Titel, Tastatur (Tab/Pfeile) erreicht alle
sechs, reduzierte Bewegung zeigt keine Einblendung.
