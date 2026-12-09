# Sturm über dem Tal

Echtzeit-Strategie im Browser – Aufbau, Wirtschaft, Zeitalter, Armee. Ein eigenständiges
Spiel im 0815-Games-Atlas, gebaut mit Canvas 2D und ohne Bibliotheken.

Das Spiel hieß bis Fassung 1.12 „Stein & Stahl"; der Ordner und die Speicherstände
behalten den alten Namen, damit nichts verloren geht.

![Schlüsselbild](assets/key-art.jpg)

![Vorschau 1.16: flacherer Blickwinkel, Boden ohne Kachelraster, Gebäude mit eigenen Formen](assets/preview-1.16.png)

## Was drin ist

- **Karte:** vier Kartentypen (112×112 bis 144×144 Kacheln), prozedural erzeugt (deterministisch über einen Seed) mit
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
- **Logo:** eigene Wortmarke „STEIN & STAHL" aus gemalten Steinlettern mit Amboss-Siegel,
  Hammerschlag, Funken, Glutschein und Glanzsweep — gezeichnet in `src/logo.js`, ohne
  Schriftdatei. Dasselbe Siegel ist das App-Symbol (`assets/icon.svg`).
- **Einstieg:** Startbildschirm mit gemaltem Titelbild, animierter Wortmarke, Fassungsnummer
  und Ladeleiste; beim Start einer neuen Partie läuft der **Vorspann**: erst der Logo-Clip
  (Amboss, Hammerschlag, Buchstaben fallen ein), dann vier gemalte Zwischenbilder
  (Ankunft im Tal, erster Baum, Rauch am Horizont, erstes Banner) mit Ken-Burns-Zoom.
  Fortschrittsbalken, Bildpunkte und Tastatur (Esc, ←/→, Leertaste); jederzeit überspringbar
  und dauerhaft abschaltbar; danach fliegt die Kamera ins Dorf.
- **Einstellungen:** eigene Seite — Lautstärke für Geräusche und Musik, Grafikstufe,
  Tageslicht, Wolkenschatten, Kleintiere, Schwierigkeit, Speicherintervall, Sparmodus-Deckel,
  Vorspann und Kameraflug, Doppeltipp-Zeit, Wisch-Empfindlichkeit. Alles sofort wirksam
  und im Browser gespeichert; ein Knopf setzt alles zurück.
- **Musik:** ruhiger, synthetischer Klangteppich (WebAudio) mit Tonleitern für Morgen,
  Mittag, Abend und Nacht — er wechselt mit der Tageszeit. Keine Audiodateien.
- **Lesbarkeit auf der Karte:** Dorfbewohner tragen sichtbar Holz, Beeren, Gold oder Steine;
  unter dem Zeiger steht die Restmenge eines Vorkommens; jeder Befehl bestätigt sich mit
  einem Ring am Boden. **F1/?** öffnet die Tastenhilfe, **Tab** blendet alles außer der
  Karte aus.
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
| `Alt` + `1…9` | Trupp abrufen, `Alt`+`Shift`+Zahl merkt sich die aktuelle Auswahl |
| `Leertaste` | Pause |
| `+` / `-` | Spieltempo |
| `Esc` | Abbrechen / Auswahl aufheben / Menü |
| `J` | Tagebuch (Chronik, Patchnotes, Fehler, Sparmodus) |
| `N` | Was ist neu? — Neuerungen der laufenden Fassung |

Ziel: alle Gebäude des Gegners zerstören – oder das Weltwunder fertigstellen.
Wer keine Gebäude mehr hat, verliert.

### Am Handy

| Geste | Wirkung |
| --- | --- |
| Ziehen mit einem Finger | Karte verschieben (immer, auch über Einheiten) |
| Tippen | Einheit oder Gebäude wählen |
| Doppeltipp | Alle eigenen Einheiten im Umkreis wählen |
| Lange drücken, dann ziehen | Auswahlrahmen aufziehen wie unter Windows |
| Zwei Finger | Zoomen um den Punkt zwischen den Fingern |
| Ziehen auf der Minimap | Karte springt mit, wie ein Kartenausschnitt |
| Tagebuch-Knopf in der Kopfzeile | Chronik, Patchnotes, Fehlerbericht, Einstellungen, Sparmodus |

Die Minimap sitzt jetzt **oben rechts**, das Auswahlfenster ist auf schmalen
Bildschirmen ein **Blatt am unteren Rand**. Damit bleibt die Mitte der Karte frei
und man sieht seine Dorfbewohner, auch wenn ein Fenster offen ist.

## Ist die neue Fassung da?

Nach jedem Update erscheint beim Spielstart **einmal** die Karte „Neu in dieser
Fassung“ mit den wichtigsten Änderungen. Wegklicken heißt: gesehen.

Danach bleibt der Knopf **Neu** unten rechts (Taste `N`) — er öffnet die
Neuerungen jederzeit, auch mitten in der Partie. Solange eine Fassung
ungelesen ist, pulsiert dort ein Abzeichen mit der Zahl neuer Fassungen.
Jede eingespielte Fassung schreibt zusätzlich eine Zeile in die Chronik.

Der Gelesen-Status liegt in `localStorage` (`stein-stahl.seen.v1`); beim
Vergleich mit `APP_VERSION` in `src/journal.js` entscheidet sich, ob die Karte
kommt. Wer beim Entwickeln alle Fassungen sehen will:

```js
localStorage.removeItem('stein-stahl.seen.v1');
```

## Tagebuch, Patchnotes, Fehler und Sparmodus

Ein eigenes Fenster (`J` oder der Notizblock in der Kopfzeile) bündelt alles,
was man während einer Partie nachlesen will:

| Reiter | Inhalt |
| --- | --- |
| **Chronik** | Jedes Spielereignis (Bau, Forschung, Zeitalter, Angriff, Verlust) mit Spielzeit. Bleibt im Browser gespeichert, auch über einen Neustart hinweg. |
| **Patchnotes** | Was sich in welcher Fassung geändert hat. Die laufende Fassung ist markiert, und die Seite sagt, wie viele Fassungen seit dem letzten Besuch dazugekommen sind. |
| **Fehler** | Sammelt Laufzeitfehler (`window.onerror`, unbehandelte Zusagen) mit Datei und Zeile, zählt Wiederholungen und erlaubt eigene Berichte. Einträge lassen sich als erledigt markieren. |
| **Sparmodus** | Läuft der Reiter im Hintergrund oder schläft das Gerät, wird die Zeit gemessen und beim Zurückkommen in wenigen großen Schritten nachgerechnet — gedeckelt auf zehn Minuten Spielzeit, damit eine Siedlung nicht über Nacht verfällt. Speichert beim Verlassen des Tabs. |
| **Einstellungen** | Dieselben Schalter wie im Startbildschirm — auch mitten in der Partie. Ein Knopf setzt alles auf Standard, ein anderer zeigt den Vorspann noch einmal. |
| **Über** | Fassung, Bildrate, Steuerung, Speicherstand, Knopf zum sofortigen Speichern. |

Alles davon ist lokal: Chronik und Fehler liegen im `localStorage`, es gibt
keinen Server und keine Übertragung.

## Logo und Vorspann

Die Wortmarke wird komplett aus Flächen gebaut (`src/logo.js`): Jeder Buchstabe ist eine
Liste aus Rechtecken, Vielecken und Ringen, die mit drei Durchgängen gefüllt wird —
weicher Schatten, dunkle Kante, Goldverlauf. Dazu kommen ein Amboss als „&", ein Hammer,
der um sein Gelenk schwingt, Funken mit Schweif und ein Blitz im Moment des Schlags.
`drawLogo` kennt zwei Anordnungen: `stack` (Siegel über der Schrift) und `row` (Siegel
neben der Schrift) — je nach Feld wird automatisch die passende gewählt.

Die Zeitachse des Clips (`LOGO_DURATION`, 3 s): Amboss erscheint bei 0 ms, der Hammer
holt bis 720 ms aus, schlägt bei 780 ms zu (Funken, Rütteln, kurzer Blitz), ab 880 ms
fallen die Buchstaben im 56-ms-Takt ein, ein Glanz läuft darüber, ab 1880 ms steht
„0815 GAMES" darunter. Der Hammerschlag ist auch zu hören (`sfx.anvil`).

Beim Start einer neuen Partie erzählen danach vier Zwischenbilder die Vorgeschichte. Sie
werden nicht geladen, sondern beim Anzeigen gezeichnet (`src/intro.js`): Himmel mit
Sonnenstand je Bild, Hügel, Wald, Fluss, Karren mit Ochsen, Baumstumpf mit Axt,
Lagerfeuer und schließlich Dorfplatz mit Banner. Alles bewegt sich: Feuer flackert,
Funken steigen, Rauch zieht, Gras weht, das Banner flattert, die Kamera zoomt langsam
hinein. Das Häkchen **„Vorspann nicht mehr zeigen"** schaltet ihn dauerhaft ab; im
Tagebuch lässt er sich erneut starten.

## Vorspann, Einstellungen, Musik

Beim Start einer neuen Partie erzählen vier Zwischenbilder die Vorgeschichte. Sie
werden nicht geladen, sondern beim Anzeigen gezeichnet (`src/intro.js`): Himmel mit
Sonnenstand je Bild, Hügel, Wald, Fluss, Karren mit Ochsen, Baumstumpf mit Axt,
Lagerfeuer und schließlich Dorfplatz mit Banner. Das Häkchen **„Vorspann nicht mehr
zeigen“** schaltet ihn dauerhaft ab; im Tagebuch lässt er sich erneut starten.

Der **Startbildschirm** zeigt ein gemaltes Titelbild (`paintKeyArt`), die Fassungsnummer
und eine kurze Ladeleiste. Von dort geht es in Weiterspielen, Neue Partie, Fortsetzen,
Einstellungen, Steuerung und Tagebuch. Sieg und Niederlage bekommen dasselbe Bild in
anderer Stimmung — mit Siegerfahnen bzw. einer rauchenden Ruine.

Die **Einstellungen** liegen in `src/settings.js` (Standardwerte, Gruppen, Prüfung) und
`src/settingsui.js` (Oberfläche). Ein einziger Speicherort: `stein-stahl.settings.v2`;
die alte Fassung `v1` wird beim ersten Laden übernommen. Jede Änderung geht sofort an
die Stelle, an der sie wirkt:

| Schalter | Wirkung |
| --- | --- |
| Geräusche, Lautstärke | `sfx.setEnabled`, `sfx.setVolume` — alle Töne werden damit leiser |
| Musik, Lautstärke | `music.start/stop/setVolume`, Tonlage folgt der Tageszeit |
| Effekte (Voll/Sparsam/Minimal) | Partikel, Wolkenschatten und Licht sparen Rechenzeit |
| Tageslicht, Wolkenschatten, Kleintiere | Schmetterlinge und Vögel verschwinden, wenn man sie nicht will |
| Autosave, Sparmodus-Deckel | Speicherintervall und nachgerechnete Zeit |
| Doppeltipp, Wisch-Empfindlichkeit, Tippen hebt Auswahl auf | Eingabe am Handy |
| Vorspann, Kameraflug | Einstieg beim Partiebeginn |

Die **Musik** (`src/music.js`) ist ein Klangteppich aus zwei weichen Dreiecksflächen und
gelegentlichen Glockentönen über eine pentatonische Tonleiter. Jede Tageszeit hat ihre
eigene Tonhöhe; ein Tiefpass nimmt der Sache die Schärfe. Auch hier gilt: keine
Audiodateien, alles wird erzeugt.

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
src/glyphs.js       gemalte Symbole für Kopfzeile und Tagebuch (Sonne, Mond, Schild, Notizen …)
src/journal.js      Chronik, Patchnotes, Fehlerbericht und Sparmodus
src/daycycle.js     Tageszeit (Morgen, Mittag, Abend, Nacht) für Licht und Anzeige
src/settings.js     Einstellungen: Standardwerte, Gruppen, Laden/Speichern, Prüfung
src/settingsui.js   Einstellungs-Oberfläche (Schalter, Regler, Auswahl) für Start und Tagebuch
src/logo.js         Wortmarke, Amboss-Siegel, Hammer, Funken — gemalt, inkl. Animation
src/intro.js        gemalte Zwischenbilder des Vorspanns und Titelbilder (Start, Sieg, Niederlage)
src/introplayer.js  Ablauf des Vorspanns: Blättern, Überspringen, Timer, Tastatur
src/music.js        synthetischer Klangteppich, Tonlage nach Tageszeit
src/sfx.js          WebAudio-Töne (Klick, Bau, Angriff, Sieg …) mit Lautstärke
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
- Einstellungen: alle Gruppen und Schlüssel vorhanden, Migration von `v1`, jeder Schalter
  kommt im Renderer oder in der Eingabe an, Zurücksetzen funktioniert
- Vorspann: vier Bilder, überspringbar, „nicht mehr zeigen“ wird gespeichert, keine Bilddateien
- Logo: Buchstaben aus Flächen statt Schriftart, Siegel mit Amboss und Hammer, Zeitachse
- Oberflächen-Politur: Rohstoff-Zuwachs, Idle-Zähler, Rütteln und Vignette
- Karte: Tragegut, Vorkommens-Restmenge, Befehlsringe, Tastenhilfe, Fokus-Modus
- Gelände: Texturausschnitt exakt übertragen, volle Kachelauflösung
- Icon: gemaltes SVG mit Amboss, Hammer und Glutschein, keine externen Bilder
- Musik: Tonleitern für alle Tageszeiten, Lautstärke getrennt, keine Audiodateien
- Startbildschirm: Artwork, Fassungsnummer, Ladeleiste und alle Wege ins Spiel
- Kampf-Feedback: Trefferzahlen als Effekt, Lebensbalken über dem Kopf, Feind-Anzeige mit Richtung
- Trupps: speichern, abrufen, Leiste im HUD, Überleben im `localStorage`, aufgefächerte Bewegung
- Flüssigkeit: Zwischenspeicher für Sprites und Geländeblöcke, keine Riesentextur mehr

### Layout in echten Browsern

Die Tests oben laufen ohne Browser — sie können deshalb nicht sagen, ob ein
Knopf aus dem Bild ragt oder zwei Bedienelemente aufeinander liegen. Genau das
prüft `tools/layout-check.mjs` in Chromium:

```bash
npm install --no-save puppeteer
node stein-und-stahl/tools/layout-check.mjs --shots layout-shots
```

Sechs Größen von 360×640 bis 1920×1080, jeweils Menü und laufende Partie. Gemessen
wird, ob ein sichtbares Element aus dem Bild ragt, ob sich Bedienelemente um mehr
als ein Fünftel überdecken, ob die Seite scrollt und ob die Konsole Fehler meldet.
`--shots` legt Bildschirmfotos ab.

In GitHub Actions läuft dieselbe Prüfung bei jeder Änderung
(`.github/workflows/stein-und-stahl-layout.yml`) und legt die Fotos als
Artefakt ab — die Entwicklungsumgebung des Agenten hat keinen Browser.

## Zeichenleistung

Der Renderer zeichnet nichts doppelt, was sich nicht ändert:

- **Sprites**: Bäume, Büsche, Steine, Figuren und Gebäude werden einmal in ein
  Offscreen-Canvas gerastert (`src/spritecache.js`) und danach nur kopiert.
  Vorher entstanden pro Bild mehrere tausend Zeichenbefehle neu.
- **Geländeblöcke**: Die Karte liegt in Blöcken von 4×4 Kacheln statt in einer
  Riesentextur. Ein 1280×800-Ausschnitt aus einem 4608²-Bild kostete allein
  rund 50 ms pro Bild.
- **Leerlaufbacken**: Fehlende Blöcke entstehen in `requestIdleCallback`, ein
  Bild bleibt dabei unter 4 ms.

Gemessen mit 69 Einheiten und über 300 Vorkommen, jeweils im eingeschwungenen Zustand:

| Zoom | vorher | jetzt |
| --- | --- | --- |
| 1,3 (normal) | 42 ms | 2,0 ms |
| 1,0 | 20 ms | 1,2 ms |
| 0,75 (Übersicht) | 20 ms | 1,2 ms |
| 2,4 (nah) | 16 ms | 0,9 ms |

## Grafik im Detail

Alles wird zur Laufzeit mit Canvas 2D gezeichnet (`src/sprites.js`). Die Datei ist in
Bausteine gegliedert, die auch einzeln nützlich sind:

| Baustein | Zweck |
| --- | --- |
| `createGroundTiles`, `createMacroCanvas` | nahtlose Wiesentextur plus großflächige Farbvariation |
| `drawDirtTile`, `drawWaterTile`, `drawRockTile` | Erd-, Wasser- und Felsflächen |
| `drawResource`, `drawScenery` | Bäume, Beeren, Gold, Stein sowie Gras, Blumen, Büsche, Kiesel, Baumstämme |
| `drawCarried` (in `main.js`) | Tragegut auf dem Rücken: Holzbündel, Korb, Goldklumpen, Steine |
| `nearestNode`, `drawNodeBadge` | Restmenge eines Vorkommens unter dem Zeiger |
| `drawUnit` | Dorfbewohner, Speer, Bogen, Reiter, Rammbock mit Animationen |
| `drawBuilding` | 11 Gebäude mit Sockel, Dach, Fenstern, Rauch und Fahne |
| `drawBlueprint` | Bauvorschau mit laufendem Markierungsrahmen |

Das Gelände wird **einmal** als durchgehende Karte in `ui.terrain` gebacken (volle
Kachelauflösung, auf schmalen Bildschirmen 40 px je Kachel, in Zeilen über mehrere Frames
verteilt) und danach 1:1 als Ausschnitt übertragen – dadurch gibt es keine Kachelnähte,
nichts wird weichgezeichnet und der Start bleibt schnell. Beim Partiebeginn wird das
sichtbare Feld in einem Rutsch gebacken, damit unten kein leerer Streifen steht.

## Bekannte Grenzen

- Die KI ist ein solider Gegner, aber kein Turniergegner: Sie baut keine Mauern und
  nutzt keine Gruppenformationen.
- Kein Mehrspieler, kein Cloud-Spielstand. Gespeichert wird lokal im Browser.
- Grafik ist bewusst reduziert und prozedural; es gibt keine Spritesheets oder Animationen
  mit Einzelbildern.
- Der Vorspann ist gemalt und animiert, aber kein Video: Logo-Clip (3 s) plus vier Bilder
  zu je 6,2 Sekunden, dazwischen weiche Überblendungen. Wer es schneller mag, blättert
  mit ←/→ oder überspringt mit Esc.
- Musik und Geräusche brauchen eine Nutzergeste, bevor der Browser sie startet — beim
  ersten Tippen oder Klicken geht es los.
