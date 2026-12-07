# Stein & Stahl

Echtzeit-Strategie im Browser – Aufbau, Wirtschaft, Zeitalter, Armee. Ein eigenständiges
Spiel im 0815-Games-Atlas, gebaut mit Canvas 2D und ohne Bibliotheken.

![Schlüsselbild](assets/key-art.jpg)

## Was drin ist

- **Karte:** 72 × 72 Kacheln, prozedural erzeugt (deterministisch über einen Seed) mit
  gespiegelten Startpositionen, Wäldern, Beeren, Gold- und Steinvorkommen, Seen und Fels.
  Beide Basen sind verbunden und haben alle vier Rohstoffe in Reichweite.
- **Wirtschaft:** Dorfbewohner sammeln Holz, Nahrung, Gold und Stein, tragen zum
  Dorfzentrum oder den Lagern, bestellen Äcker. Lagerhäuser und Holzfäller-/Bergwerkslager
  verkürzen die Wege.
- **Bauen:** 11 Gebäudetypen – Dorfzentrum, Haus, Acker, Holzfäller- und Bergwerkslager,
  Kaserne, Stall, Schmiede, Wachturm, Belagerungswerkstatt, Weltwunder. Bauplätze werden
  geprüft (Gelände, Belegung, Erreichbarkeit), Bau abbrechen erstattet 75 %.
- **Armee:** Dorfbewohner, Speerkämpfer, Bogenschütze, Reiter und Rammbock (nur gegen
  Gebäude). Kampf mit Rüstung, Reichweite, Projektilen und Turmbeschuss.
- **Zeitalter:** Stämme → Bronze → Eisen. Bronze öffnet Bogenschützen und Schmiede,
  Eisen Reiter und Weltwunder (Voraussetzung Schmiede).
- **Forschung:** Schubkarre, Schmiedekunst, Bogenkunst, Schuppenpanzer.
- **Gegner-KI:** wirtschaftet, baut, rüstet auf, steigt in Zeitalter auf, greift in Wellen an
  und rückt am Ende zum Auslöschen vor. Drei Schwierigkeiten mit eigener Wirtschaftsrate,
  Armeegröße und Angriffszeitpunkt.
- **Oberfläche:** Rohstoffleiste, Bevölkerungslimit, Zeitalter, Uhr, Auswahl per Klick oder
  Rahmen, Befehle per Rechtsklick, Baumenü mit Hotkey, Gebäudefenster (Ausbildung, Forschung,
  Zeitalter, Sammelpunkt), Minimap mit Sichtfenster, Tastaturkürzel, Touch-Steuerung,
  automatisches Speichern im Browser, generierte Soundkulisse (abschaltbar).
- **Grafik:** vollständig prozedural gezeichnet – keine Bilddateien nötig.
  - **Perspektive:** halbe Draufsicht, Licht von links oben. Gebäude haben Steinsockel,
    sichtbare Dachflächen mit Schindelstruktur, leuchtende Fenster, Rauch und Fahnen in
    Spielerfarbe; Böden bekommen weiche, gezeichnete Schatten.
  - **Gelände:** eine zusammenhängende, vorgerenderte Karte (keine Kachelnähte), mit
    weichen Übergängen zwischen Wiese, Erde, Wasser und Fels, Gischt am Ufer,
    Geröll am Felsrand, verstreutem Gras, Blumen, Büschen, Kieseln und Baumstämmen
    sowie langsam ziehenden Wolkenschatten.
  - **Figuren:** gezeichnete Silhouetten mit Kopf, Nase, Augen, Helm mit Krempe,
    Tunika mit Falten, konischen Beinen und Stiefeln; Lauf-, Arbeits- und
    Angriffsanimationen.
  - **Oberfläche:** gemalte Icons für alle Gebäude, Einheiten, Rohstoffe und Befehle
    statt Emojis, dazu eine gezeichnete Abendkulisse hinter dem Startmenü.

## Starten

Das Spiel ist reines ES-Modul-JavaScript. Über einen Webserver öffnen, nicht per Doppelklick:

```bash
cd stein-und-stahl
python3 -m http.server 8080
# dann http://localhost:8080
```

Im Atlas ist es direkt über [`index.html`](index.html) verlinkt.

## Steuerung

| Eingabe | Wirkung |
| --- | --- |
| Linksklick | Einheit/Gebäude wählen, Klick auf gleiche Einheitengruppe wählt alle in der Nähe |
| Ziehen mit Linksklick | Rahmenauswahl (Soldaten bevorzugt) |
| Rechtsklick | Bewegen, Sammeln, Bauen, Reparieren oder Angreifen |
| WASD / Pfeiltasten | Kamera |
| Mausrad, Zwei-Finger | Zoom |
| `H` | Zum Dorfzentrum springen |
| `B` | Baumenü (nur mit Dorfbewohnern) |
| `.` | Nächster müßiger Dorfbewohner |
| `A` + Klick | Angriff auf Position (im Truppenfenster) |
| `Alt` + `1…9` | Gruppe speichern, `Alt`+Zahl erneut abrufen |
| `Leertaste` | Pause |
| `+` / `-` | Spieltempo |
| `Esc` | Abbrechen / Auswahl aufheben / Menü |

Ziel: alle Gebäude des Gegners zerstören – oder das Weltwunder fertigstellen.
Wer keine Gebäude mehr hat, verliert.

## Struktur

```
index.html          Bühne und HUD
style.css           Oberfläche
src/config.js       alle Spielwerte: Einheiten, Gebäude, Technologien, Zeitalter, KI-Stufen
src/mapgen.js       Kartengenerator (Gelände, Rohstoffe, Startpositionen)
src/rng.js          deterministischer Zufall und Geometriehelfer
src/pathfinding.js  A*-Pfadfindung auf dem Kachelgitter mit Sichtlinien-Glättung
src/engine.js       Simulation: Wirtschaft, Bau, Kampf, KI, Siegbedingungen (ohne DOM)
src/sprites.js      prozedurale Grafik für Gelände, Rohstoffe, Einheiten, Gebäude
src/sfx.js          WebAudio-Töne (Klick, Bau, Angriff, Sieg …)
src/main.js         Renderer, Kamera, Eingabe, Panels, Menü, Speichern
tests/              Unit-Tests der Simulation und der Karten
```

## Tests

```bash
node --test stein-und-stahl/tests/*.test.mjs
```

Die Tests laufen ohne DOM und prüfen unter anderem:

- Karte deterministisch, gespiegelt, Startzonen mit allen Rohstoffen und verbunden
- Sammeln, Äcker, Bevölkerungslimit, Baukosten und Erstattung
- Ausbildung, Zeitalteraufstieg, Forschung, Voraussetzungen
- Kampf, Gebäudeverlust, Sieg über Zerstörung und über das Weltwunder
- Pfadfindung um Gebäude herum, kein Weg durch Wasser
- KI wirtschaftet auf allen drei Stufen, greift an und gewinnt gegen ein tatenloses Dorf
- Simulation bleibt schnell (10 Minuten Spielzeit deutlich unter einer Sekunde)
- Oberflächen-Verdrahtung: alle Dateiverweise existieren, HUD-Elemente und Modulimporte
  sind vorhanden, Stylesheet deckt Mobil-Layouts ab

## Grafik im Detail

Alles wird zur Laufzeit mit Canvas 2D gezeichnet (`src/sprites.js`). Die Datei ist in
Bausteine gegliedert, die auch einzeln nützlich sind:

| Baustein | Zweck |
| --- | --- |
| `createGroundTiles`, `createMacroCanvas` | nahtlose Wiesentextur plus großflächige Farbvariation |
| `drawDirtTile`, `drawWaterTile`, `drawRockTile` | Erd-, Wasser- und Felsflächen |
| `drawResource`, `drawScenery` | Bäume, Beeren, Gold, Stein sowie Gras, Blumen, Büsche, Kiesel, Baumstämme |
| `drawUnit` | Dorfbewohner, Speer, Bogen, Reiter, Rammbock mit Animationen |
| `drawBuilding` | 11 Gebäude mit Sockel, Dach, Fenstern, Rauch und Fahne |
| `drawBlueprint` | Bauvorschau mit laufendem Markierungsrahmen |

Das Gelände wird **einmal** als durchgehende Karte in `ui.terrain` gebacken (72 × 48 px
je Kachel, in Zeilen über mehrere Frames verteilt) und danach nur noch als Ausschnitt
skaliert – dadurch gibt es keine Kachelnähte und der Start bleibt schnell.

## Bekannte Grenzen

- Die KI ist ein solider Gegner, aber kein Turniergegner: Sie baut keine Mauern und
  nutzt keine Gruppenformationen.
- Kein Mehrspieler, kein Cloud-Spielstand. Gespeichert wird lokal im Browser.
- Grafik ist bewusst reduziert und prozedural; es gibt keine Spritesheets oder Animationen
  mit Einzelbildern.
