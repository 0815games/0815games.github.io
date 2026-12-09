// Stein & Stahl — Spieltagebuch (Chronik), Patchnotes, Fehlerbericht und
// Sparmodus. Alles läuft im Browser, ohne Server: Einträge liegen im
// localStorage, damit sie einen Neustart überleben.

const KEY_LOG = 'stein-stahl.log.v1';
const KEY_BUGS = 'stein-stahl.bugs.v1';
const KEY_AFK = 'stein-stahl.afk.v1';
const KEY_SEEN = 'stein-stahl.seen.v1';

export const APP_VERSION = '1.16.0';
export const APP_VERSION_NAME = 'Flacherer Blick';

// -------------------------------------------------- Was ist neu?
// Merkt sich, welche Fassung der Spieler zuletzt gesehen hat. Solange das
// nicht die aktuelle ist, zeigt das Spiel beim Start die Neuerungen — sonst
// ginge jede Änderung still unter.

/** Zuletzt bestätigte Fassung (null = noch nie gesehen). */
export function seenVersion() {
  try { return localStorage.getItem(KEY_SEEN); } catch { return null; }
}

export function markVersionSeen(version = APP_VERSION) {
  try { localStorage.setItem(KEY_SEEN, version); } catch { /* egal */ }
}

/** Gibt es eine Fassung, die der Spieler noch nicht gesehen hat? */
export function hasUnseenVersion() {
  const seen = seenVersion();
  if (!seen) return true;
  return seen !== APP_VERSION;
}

/** Der Changelog-Eintrag zur aktuellen Fassung. */
export function currentRelease() {
  return CHANGELOG.find(v => v.version === APP_VERSION) || CHANGELOG[0] || null;
}

/** Wie viele Fassungen zwischen gesehener und aktueller liegen. */
export function unseenCount() {
  const seen = seenVersion();
  if (!seen) return CHANGELOG.length;
  const idx = CHANGELOG.findIndex(v => v.version === seen);
  if (idx < 0) return CHANGELOG.length;
  return idx;   // alles vor der gesehenen ist neu
}

// ---------------------------------------------------------------- Chronik

/** Eine Zeile ins Tagebuch schreiben. Nicht jede Meldung ist ein Bauwerk –
 *  das Feld `kind` steuert nur die Farbe in der Liste. */
export function addLog(kind, text, extra = {}) {
  const entries = read(KEY_LOG, []);
  entries.push({
    t: extra.time ?? Date.now(),
    game: extra.gameTime ?? null,
    kind,
    text: String(text).slice(0, 240),
  });
  // Nur die letzten 80 Zeilen behalten: ein Tagebuch, kein Archiv.
  const trimmed = entries.slice(-80);
  write(KEY_LOG, trimmed);
  return trimmed;
}

export function readLog() {
  return read(KEY_LOG, []);
}

export function clearLog() {
  write(KEY_LOG, []);
}

// ---------------------------------------------------------------- Patchnotes

export const CHANGELOG = [
  {
    version: '1.16.0',
    name: 'Flacherer Blick',
    date: '2026-12-15',
    entries: [
      ['besser', 'Die Karte war genau 2:1 gestaucht, also ein sehr steiler Blick von oben. Beim Spielen wirkte das Feld dadurch wie eine schräge Fläche, auf der die Figuren verrutschen. Die Raute ist jetzt flacher (etwa 1:0,42 wie in den Originalen), und alles rechnet weiter mit derselben Projektion — Ziehen, Tasten, Klicks und Zoom bleiben unverändert.'],
      ['besser', 'Figuren und Bäume waren für den steilen Blick zusätzlich gestaucht; auf der flacheren Karte stehen sie jetzt aufrechter und wirken nicht mehr wie Zwerge.'],
      ['fix', 'Die Wolkenschatten waren bis zu zwölf Kacheln groß. Ihre gerade Kante lief als heller/dunkler Keil über ein Drittel des Bildes und machte den schiefen Eindruck schlimmer. Jetzt vier kleinere Wolken mit ausgefranstem Rand.'],
      ['neu', 'Zwei Tests sichern das: die Rautenstauchung muss im spielbaren Bereich liegen, und keine Wolke darf größer als sechs Kacheln sein.'],
    ],
  },
  {
    version: '1.15.0',
    name: 'Der Boden',
    date: '2026-12-14',
    entries: [
      ['fix', 'Der Boden lag in großen Quadraten: jede der vier Kachelvarianten hatte einen eigenen Grundton, und weil die Kacheln sich abwechseln, war über der ganzen Karte ein Schachbrett aus hellen und dunklen Feldern zu sehen. Alle Varianten haben jetzt denselben Ton.'],
      ['besser', 'Gras hat Struktur: echte Halme in Büscheln, helle und dunkle, dazu einzelne Striche und Sandkörner. Vorher war es ein feiner Sprenkelteppich, der aus der Spielhöhe wie glatter Rasen aussah.'],
      ['fix', 'Alles, was über den Kachelrand ragt, wird jetzt auch umgebrochen gezeichnet. Vorher häuften sich Halme und Steine am Rand, und die Kachelkanten blieben als Gitter sichtbar.'],
      ['fix', 'Erde und Fels hatten Linien, die von Rand zu Rand liefen — auf der Karte zogen sich daraus lange Bänder. Jetzt sind es kurze Rillen und Risse; Fels besteht aus kantigen Platten und Geröll statt aus Farbtupfern im Verlauf.'],
      ['fix', 'Wasser war ein Tarnmuster aus kantigen Flecken in mehreren Blautönen. Jetzt ein ruhiger Grundton, zwei kaum abgesetzte Bahnen, kurze Wellenstriche.'],
      ['fix', 'Die großflächige Farbflecken-Schicht über der Karte lag auch über Wegen und Seen und zog braune Erde ins Grünliche sowie Wolken über das Wasser. Sie ist jetzt fast neutral und wird nur noch halb so kräftig aufgetragen.'],
      ['neu', 'Drei neue Tests sichern das: gemeinsamer Grundton ohne Verlauf, kurze statt durchlaufende Linien in Erde und Fels, neutrale Makro-Flecken.'],
    ],
  },
  {
    version: '1.14.0',
    name: 'Häuser und Leute',
    date: '2026-12-13',
    entries: [
      ['besser', 'Gebäude sind jetzt an ihrer Form zu erkennen, nicht an der Dachfarbe. Kaserne, Schmiede und Belagerungswerkstatt sind Steinbauten mit Satteldach und sichtbarem Giebel; der Stall ist eine langgestreckte Scheune mit Heu davor; das Wohnhaus behält sein Walmdach und bekommt einen Holzstoß in den Hof.'],
      ['besser', 'Der Acker ist ein bestelltes Feld: Furchen, Getreidebüschel und ein Feldrand aus Steinen. Vorher stand dort ein winziges Wohnhaus auf einer Ackerfläche.'],
      ['fix', 'Figuren: Der Haaransatz lief als dunkler Bogen quer durchs Gesicht und sah wie eine Augenbinde aus. Kopf und Tunika haben jetzt harte Farbstufen statt weicher Verläufe und eine dunkle Umrisslinie — ohne die verschwanden die Leute auf dem Gras.'],
      ['fix', 'Birken hatten einen cremeweißen Stamm, der auf der Karte wie ein weißer Pfosten ohne Baum aussah. Jetzt ist die Rinde hellgrau mit dunklen Ringen.'],
      ['besser', 'Bäume hatten auf der Karte lange helle Stiele, die Krone schwebte darüber. Stämme sind jetzt kurz und dunkel, die Krone sitzt auf. Sie ist außerdem eine geschlossene Masse statt einer Wolke aus schattierten Kugeln: Laub und Birke teilen sich jetzt dieselbe Kronenform, die Lichtseite folgt dem Laubrand. Die Nadelbäume bleiben gestapelte Ringe.'],
      ['besser', 'Bergwerkslager: statt einer grauen Kuppe auf einem Schacht steht dort ein Felsplateau mit zwei sichtbaren Wänden, in die ein gemauerter Stollen mit Holzrahmen geschlagen ist. Das Holzfällerlager hat ein richtig schiefes Pultdach, das auf vier Pfosten an den Ecken liegt (vorher hing ein flaches Brett in der Luft).'],
      ['neu', 'Damit die Formen nicht wieder zusammenrutschen, prüfen sechs neue Tests: dass Kaserne, Schmiede, Werkstatt und Stall ein Satteldach haben, dass der Acker kein Haus zeichnet und dass der Haaransatz über den Augen liegt; außerdem, dass die Krone eine zusammenhängende Masse ist, das Bergwerk einen Stollen hat und das Unterdach auf seinen Pfosten liegt.'],
    ],
  },
  {
    version: '1.13.0',
    name: 'Sturm über dem Tal',
    date: '2026-12-12',
    entries: [
      ['neu', 'Das Spiel heißt jetzt <b>Sturm über dem Tal</b>. Neuer Name, neue Wortmarke: gemeißelte Blocklettern, zweizeilig gesetzt, gold auf dunklem Grund — im Vorspann, im Menü und auf dem Titelbild dieselbe Schrift.'],
      ['neu', 'Gemaltes Artwork statt gezeichneter Flächen: Marktplatz-Kulisse hinter dem Menü, ein Wappen aus Holz und Messing, vier Vorspannbilder (Ankunft, erster Baum, Rauch am Horizont, Siegesbanner) und ein Bild für Sieg und Niederlage. Der Vorspann ist ein Bildwechsler mit langsamer Fahrt (Ken Burns) — kein Zeichentakt mehr, der auf schwachen Geräten hängen blieb.'],
      ['neu', 'Vier Kartentypen mit eigener Form und Größe: <b>Das Tal</b> (112×112, zwei Völker), <b>Flussdelta</b> (128×128, drei), <b>Inselkette</b> (128×128, drei), <b>Hochland</b> (144×144, vier). Die Wahl steht im Menü unter „Karte" und wird gespeichert.'],
      ['fix', 'Hochformat: Auf dem Handy war das eigene Dorfzentrum angeschnitten — der Startzoom war fest 1, das Bild aber nur vier Kacheln breit. Jetzt richtet sich der Zoom nach der Bildbreite (das Dorf füllt höchstens 70 %), und „H" springt mit demselben Blick zum Dorf. Ein Test misst im echten Browser nach, ob das Gebäude ganz im Bild liegt.'],
      ['fix', 'Das D fehlte in der Wortmarke („STURM ÜBER EM TAL"), das M sah wie ein Λ aus. Beide Zeichen sind neu gezeichnet; ein Rastertest prüft jetzt, dass das D ein Loch und das M ein offenes Tal hat.'],
      ['fix', 'Menü: Die Wortmarke wurde gestaucht, weil die Zeichenfläche höher war als das Feld; das Wappen stand als kleiner schwarzer Kasten in der Ecke, die Mitte blieb leer und auf dem Handy lief die Karte unten heraus. Alles neu gesetzt: Titel zweizeilig, großes Wappen über einem Bild aus dem Vorspann, rechte Spalte über die volle Höhe.'],
      ['besser', 'Lesbarkeit geprüft: 14 Farbpaare der Oberfläche (Tagebuch, Knöpfe, HUD, Vorspann, gedämpfte Töne) erreichen mindestens 4,5:1 Kontrast; ein Test hält das fest.'],
      ['besser', 'Große Karten laufen flüssiger: Die Geländekacheln werden je nach Kartengröße kleiner vorgerendert (32 statt 64 Punkte bei 144×144), statt über 300 MB Speicher zu belegen. Streudetails kommen aus dem Bildspeicher.'],
    ],
  },
  {
    version: '1.12.0',
    name: 'Look der Originale',
    date: '2026-12-11',
    entries: [
      ['neu', 'Grafik auf die Anmutung der Originale umgestellt: feste kleine Farbpalette mit sichtbarer Körnung statt weicher Farbverläufe, kräftigere und hellere Farben, harte Kanten. Vorher malte das Spiel in 32 Bit mit Glanzkanten und Schatten, die es um 1999 noch nicht gab — genau das wirkte „modern“.'], 
      ['neu', 'Gotische Schrift in der ganzen Oberfläche (Grenze Gotisch, freie Lizenz). Die serifenlose Systemschrift war einer der größten Unterschiede zu den alten Titeln.'],
      ['neu', 'Oberfläche aus Holz, Messing und Pergament statt Glas: harte Rahmen, Maserung als Streifen, Knöpfe mit Messingkante, Fenster auf Pergament. Weichgezeichnete Flächen hinter Tafeln und Knöpfen sind entfernt.'],
      ['besser', 'Gebäude: Mauerwerk mit versetzten Steinen und Fugen, Dachschindeln als harte Reihen, zwei Tonstufen statt Verlauf; Fenster in sattem Gelb statt fast weiß, Wände in gedeckten Erd- und Steintönen statt Zitronengelb.'],
      ['besser', 'Boden: Grasnarbe aus kurzen harten Strichen und Pixelpunkten statt weicher Sprenkel; vier nahtlose Varianten je Kachelart, damit der Boden nicht mehr in diagonalen Bändern oder Kachelquadraten verläuft.'],
      ['besser', 'Wolkenschatten sind keine weichen Lichtkegel mehr, sondern abgegrenzte Flächen mit einer Stufe; die Sonne im Menü ist eine Scheibe mit Ringen statt eines Glutkegels, der Himmel in Streifen statt im Verlauf.'],
      ['neu', 'Die Menükulisse bekommt denselben Palettenfilter wie die Karte, die Wortmarke eine harte dunkle Kontur statt eines Metallic-Verlaufs.'],
      ['besser', 'Neuer Testschutz: Die Prüfungen achten darauf, dass Figuren, Bauten und Menü den Palettenfilter behalten, dass keine weichen Gebäudeverläufe zurückkehren und dass der Boden in Varianten gekachelt wird.'],
    ],
  },
  {
    version: '1.11.0',
    name: 'Titelszene und Kameraführung',
    date: '2026-12-10',
    entries: [
      ['neu', 'Ein richtiges Hauptmenü: links eine senkrechte Leiste mit ausgeschlagenen Holztafeln (Neue Partie, Fortsetzen, Einstellungen, Steuerung, Tagebuch), rechts eine Tafel mit der Schwierigkeit, dazwischen Wortmarke und Wappen — wie die Titelszene klassischer Aufbauspiele. Bisher war es eine einzelne Karte in der Bildschirmmitte.'],
      ['neu', 'Hinter dem Menü liegt eine gemalte Gasse: Fachwerkhaus mit offener Werkstatt und Rüstungen rechts, Marktstände mit Markisen, Kisten und Fässern links, Wimpelkette darüber, Kopfsteinpflaster. Alles gezeichnet, keine Bilddatei.'],
      ['fix', 'Kameraführung neu: ein einziger Weg rechnet Bildschirmbewegung in Kartenbewegung um. Ziehen, Tasten und Zoomen laufen darüber, die Karte klebt jetzt unter Maus und Finger. Vorher rechnete das Ziehen jede Bewegung einzeln neu und lief gegen den Zeiger.'],
      ['fix', 'Die Kartengrenze war falsch gerechnet (halbe Kantenlänge statt der wirklichen Bildecken). Dadurch ließ sich die Kamera in die leeren Ecken neben dem Feld schieben — das war der schiefe Eindruck. Jetzt füllt die Karte das Bild, höchstens ein kleiner Saum ragt hinaus.'],
      ['neu', 'Rechte Maustaste: kurz klicken gibt den Befehl, ziehen schiebt die Karte — wie gewohnt. Die Pfeiltasten laufen in Bildschirmrichtung, nicht mehr schräg über die Karte.'],
      ['fix', 'Der Auswahlrahmen war in Weltkoordinaten aufgespannt und erschien deshalb gedreht und schief. Er liegt jetzt auf dem Bildschirm, genau wie gezogen; getroffen wird, was sichtbar im Rahmen steht.'],
      ['fix', 'Der Hinweis oben in der Bildmitte fing Maus und Finger ab: Ziehen und Klicken liefen dort ins Leere. Der Hinweis ist jetzt reine Anzeige.'],
      ['fix', 'Nach „Neue Partie“ blieb das Startmenü offen und die Partie stand auf Pause (Uhr 00:00). Beides ist behoben, und die Kamera steht beim Start auf dem eigenen Dorf statt in der leeren Kartenmitte.'],
    ],
    date: '2026-12-09',
    entries: [
      ['neu', 'Jede Gebäudeart hat jetzt ihre eigene Gestalt statt einer gemeinsamen Hausform. Am Umriss ist zu erkennen, was der Bau tut: das Dorfzentrum trägt einen hohen Steinturm mit roter Haube, der Turm steht frei als Rundturm mit Zinnen, die Schmiede hat einen rauchenden Essen-Schornstein und glühende Glut am Amboss, der Stall eine Koppel mit Zaun, Pferden und Heuballen.'],
      ['neu', 'Holzfällerlager und Mine sind keine Häuser mehr: das Lager ist ein offener Unterstand auf Pfosten mit Schrägdach und Holzstapel, die Mine ein Felshügel mit gemauertem Stollen und Lore auf Schienen. Der Acker ist ein bestelltes Feld mit Furchen und kleinem Schuppen.'],
      ['neu', 'Kaserne mit Waffenständer und Schild, Belagerungswerkstatt mit halbfertigem Rammbock, Weltwunder als Stufenbau mit Goldkugel — jede Form erzählt ihre Aufgabe.'],
      ['besser', 'Figuren und Bäume stehen jetzt in der Perspektive: sie sind schmaler und eine Spur gedrungener, weil die Kamera schräg von oben blickt. Vorher standen sie frontal in der Schrägansicht.'],
      ['besser', 'Gebäude sind höher: Wände und Dächer wurden gestreckt, breite Bauten wirken nicht mehr wie flache Bretter. Der Bodenschatten liegt exakt in der Grundrissraute statt als Oval darunter.'],
      ['fix', 'Der Acker zeichnete auf den falschen Zeichenkontext und warf beim Laden einen Fehler; die Knopf- und Menüsymbole aller Gebäude bauen jetzt fehlerfrei.'],
    ],
    date: '2026-12-08',
    entries: [
      ['neu', 'Die Karte ist jetzt wirklich isometrisch: jede Kachel ist eine 2:1-Raute, 128 × 64 Bildpunkte, die Kamera blickt schräg von oben — wie in Age of Empires. Vorher war es eine flache Draufsicht mit quadratischen Kacheln; das war der größte offene Punkt seit Runde 6.'],
      ['neu', 'Gebäude stehen als Körper in der Welt: zwei sichtbare Wandseiten mit Fenstern und Tür, darüber ein Walmdach mit First, Traufe und Schindelreihen. Sie werden weiterhin als fertiges Bild zwischengespeichert, kosten also kein Bildbudget.'],
      ['besser', 'Gelände liegt in Rautenblöcken von 8×8 Kacheln statt in quadratischen Blöcken; Kanten zwischen Wasser, Erde, Fels und Wiese folgen jetzt den Rautenkanten.'],
      ['fix', 'Die Umrechnung Bildschirm → Kachel war nicht die Umkehrung der Projektion. Dadurch saß die Kamera falsch, das eigene Dorf hing am Bildrand und Klicks trafen daneben. Beide Richtungen sind jetzt geprüft: Hin- und Rückweg ergeben wieder dieselbe Kachel.'],
      ['besser', 'Die Kamera darf ein Stück über die Kartenkante blicken, damit ein Dorf in der Ecke mittig im Bild steht statt am Rand zu kleben.'],
    ],
  },
  {
    version: '1.8.2',
    name: 'Auf beiden Ansichten',
    date: '2026-12-07',
    entries: [
      ['fix', 'Oben und unten lagen Bedienelemente aufeinander: Trupp-Leiste und „Neu“-Knopf standen beide unten rechts, die Minimap schob sich über Menü und Tagebuch, am Tablet ragten die Knöpfe aus dem Bild. Maßgeblich sind jetzt gemessene Maße statt geratener Pixel — die Kopfzeile meldet ihre Höhe, die Trupp-Leiste die ihre.'],
      ['besser', 'Am Handy und am Tablet bricht die Kopfzeile um, statt Knöpfe aus dem Bild zu schieben; die Rohstoffe stehen dann in einer eigenen Reihe. „Neu“ zeigt dort nur noch das Symbol.'],
      ['fix', 'Das Startmenü war höher als der Bildschirm — am Laptop und am Handy ragten Schwierigkeitswahl und Fußzeile unten heraus. Es schrumpft jetzt bei niedrigen Fenstern und ist in Querlage scrollbar statt abgeschnitten.'],
      ['fix', 'Der Schließen-Knopf im Tagebuch scrollte mit der Reiterleiste weg und war am Tablet halb aus dem Bild. Er sitzt jetzt fest am rechten Rand.'],
      ['neu', 'Eine Layout-Prüfung im echten Browser misst sechs Bildschirmgrößen (360×640 bis 1920×1080) in Menü, Partie, Tagebuch und Neuerungen: ragt etwas aus dem Bild, überdecken sich Bedienelemente, scrollt die Seite, gibt es Konsolenfehler. Sie läuft bei jeder Änderung in der CI.'],
    ],
  },
  {
    version: '1.8.1',
    name: 'Klartext',
    date: '2026-12-07',
    entries: [
      ['fix', 'Die Karte „Neu in dieser Fassung“ hatte keine eigene Fläche: Titel, Liste und Knöpfe lagen lose über dem Spiel, am Handy über den ganzen Bildschirm verteilt. Sie ist jetzt eine richtige Karte mit festem Rahmen, scrollbarer Liste und Knopfleiste am unteren Rand.'],
      ['besser', 'Am Handy ist die Karte kompakter: kleinere Schrift, engere Abstände, volle Breite statt über den Rand hinaus.'],
      ['fix', 'Das Abzeichen am „Neu“-Knopf zeigte beim allerersten Besuch die Zahl aller Fassungen (9). Jetzt steht dort 1 — gemeint ist „eine ungelesene Fassung“, nicht die Zahl seit Anbeginn.'],
    ],
  },
  {
    version: '1.8.0',
    name: 'Klartext',
    date: '2026-12-07',
    entries: [
      ['neu', 'Nach jedem Update erscheint beim Spielstart einmal die Karte „Neu in dieser Fassung“ — mit den wichtigsten Änderungen und einem Knopf zu den vollständigen Patchnotes.'],
      ['neu', 'Neuer Knopf „Neu“ unten rechts im Spiel und im Startmenü: öffnet die Neuerungen jederzeit, auch mitten in der Partie. Tastenkürzel: N.'],
      ['neu', 'Am Knopf hängt ein Abzeichen mit der Zahl ungelesener Fassungen, solange du eine Änderung noch nicht weggeklickt hast.'],
      ['neu', 'Die Patchnotes-Seite markiert die laufende Fassung und sagt dir, wie viele Fassungen seit deinem letzten Besuch dazugekommen sind.'],
      ['besser', 'Jede eingespielte Fassung landet zusätzlich in der Chronik — auch Wochen später nachlesbar, wann was kam.'],
      ['fix', 'Das Spiel hat sich nach dem Start weiter für „im Menü“ gehalten; das konnte Hinweise verschlucken.'],
    ],
  },
  {
    version: '1.7.0',
    name: 'Flotte Bilder',
    date: '2026-12-07',
    entries: [
      ['besser', 'Deutlich flüssiger: statt 17–42 ms pro Bild braucht ein Bild jetzt 1–3 ms. Gemessen mit 69 Einheiten und über 300 Bäumen bei jedem Zoom.'],
      ['besser', 'Bäume, Büsche und Figuren werden einmal gezeichnet und dann nur noch kopiert, statt in jedem Bild neu aufgebaut.'],
      ['besser', 'Das Gelände liegt in Blöcken statt in einer Riesentextur — das allein kostete vorher 50 ms pro Bild.'],
      ['besser', 'Der Start ruckelt nicht mehr: das Gelände wird im Leerlauf nachgebacken, ein Bild bleibt dabei unter 4 ms.'],
      ['neu', 'Figuren und Bäume haben einen dunklen Umriss — sie stehen sichtbar vor der Wiese statt mit ihr zu verschwimmen.'],
      ['neu', 'Gebäude bekommen Licht und Schatten: Nordwestseite kühl, Südostseite warm, dazu ein dunkler Saum am Boden.'],
      ['besser', 'Wiese ist grüner und dichter bewachsen: mehr Grasbüschel, Kraftstellen und Blumen.'],
    ],
  },
  {
    version: '1.6.0',
    name: 'Kampfgetümmel',
    date: '2026-12-07',
    entries: [
      ['neu', 'Treffer werden angesagt: über jeder getroffenen Figur steigt eine Zahl auf, rot für eigene Verluste, gelb für feindliche.'],
      ['neu', 'Anzeige „Feind in Sicht“ im Kopf: zeigt Anzahl und Richtung der Gegner in der Nähe eigener Sachen. Ein Tipp darauf springt zur Stelle.'],
      ['neu', 'Trupps: mit Alt+Zahl merken, mit Alt+Shift+Zahl speichern. Unten links erscheint eine Leiste — Trupps überleben einen Neustart.'],
      ['neu', 'Trupps laufen aufgefächert zu einem Befehl hin, statt sich auf einer Kachel zu stapeln.'],
      ['besser', 'Lebensbalken sitzt jetzt über dem Kopf der Figur statt mitten im Körper — auch bei Rammbock und Reiter.'],
    ],
  },
  {
    version: '1.5.0',
    name: 'Blick ins Tal',
    date: '2026-12-07',
    entries: [
      ['neu', 'Tastenhilfe auf F1 oder ?: alle Kürzel auf einen Blick, Esc schließt sie wieder.'],
      ['neu', 'Taste Tab blendet alle Bedienelemente aus — nur die Karte, für ruhige Bilder.'],
      ['neu', 'Dorfbewohner tragen sichtbar, was sie gerade sammeln: Holzbündel, Korb, Goldklumpen oder Steine auf dem Rücken.'],
      ['neu', 'Unter dem Zeiger zeigt ein kleines Schild, wie viel in einem angeknabberten Baum, Busch oder Steinbruch noch steckt.'],
      ['neu', 'Jeder Befehl bestätigt sich mit einem Ring am Boden — rechtsklicken fühlt sich jetzt unmittelbar an.'],
      ['neu', 'Minimap unterscheidet Dorfbewohner (Punkt) und Kämpfer (Spitze); feindliche Truppen pulsieren.'],
      ['besser', 'Gelände wird in voller Kachelauflösung gebacken: die Karte ist scharf statt leicht weichgezeichnet.'],
      ['besser', 'Beim Partiebeginn ist die ganze sichtbare Karte sofort da — kein leerer Streifen am unteren Rand mehr.'],
      ['besser', 'Der Geländeausschnitt wird exakt übertragen; vorher saß die Textur 1,33× zu klein und leicht versetzt.'],
    ],
  },
  {
    version: '1.4.0',
    name: 'Schmiede & Siegel',
    date: '2026-12-07',
    entries: [
      ['neu', 'Eigenes Logo: Wortmarke aus gemalten Steinlettern, Amboss-Siegel mit Hammerschlag, Funken und Glutschein — ganz ohne Schriftdatei.'],
      ['neu', 'Der Vorspann beginnt jetzt mit dem Logo-Clip: Amboss erscheint, Hammer holt aus, Schlag mit Funken und Rütteln, dann fallen die Buchstaben ein. Dazu ein Hammerschlag zu hören.'],
      ['neu', 'Neues App-Symbol und Favicon: Amboss mit Hammer vor Glutschein.'],
      ['neu', 'Rohstoffe im Kopf zeigen kurz, was dazukommt oder ausgegeben wird; die Anzeige blinkt beim Zuwachs.'],
      ['neu', 'Zähler am Ø-Knopf: wie viele Dorfbewohner gerade nichts tun.'],
      ['neu', 'Einschläge sind zu spüren: bei Angriffen und Verlusten rüttelt das Bild kurz, die Ränder liegen in weichem Schatten.'],
      ['besser', 'Tageszeit wechselt mit einem kurzen Aufleuchten statt hartem Umspringen.'],
      ['besser', 'Vorspann hat Fortschrittsbalken, Bildpunkte zum Anspringen und Tastatursteuerung (Esc, ←/→, Leertaste).'],
    ],
  },
  {
    version: '1.3.0',
    name: 'Vorspann & Schalter',
    date: '2026-12-07',
    entries: [
      ['neu', 'Vorspann mit vier gemalten Zwischenbildern: Ankunft, erster Baum, Rauch am Horizont, erstes Banner. Überspringbar, mit „nicht mehr zeigen“.'],
      ['neu', 'Einstellungen für Ton, Grafik, Spiel, Einstieg und Bedienung — im Startbildschirm und als eigener Reiter im Tagebuch.'],
      ['neu', 'Titelbild im Startbildschirm, Sieg- und Niederlage-Bild, jeweils bei Bedarf mit Kameraflug ins Dorf.'],
      ['neu', 'Musik als ruhiger, synthetischer Klangteppich, der mit der Tageszeit die Tonlage wechselt.'],
      ['neu', 'Lautstärke getrennt für Geräusche und Musik; Kleintiere, Wolkenschatten und Tageslicht lassen sich abschalten.'],
      ['besser', 'Kurze Hinweise am Partiebeginn, abschaltbar.'],
    ],
  },
  {
    version: '1.2.0',
    name: 'Ufer & Wege',
    date: '2026-12-07',
    entries: [
      ['neu', 'Uferlinie als echte Kurve: Sandufer, Flachwasser und Gischt statt Treppenkanten.'],
      ['neu', 'Wege mit Radspuren, Kieseln und Holzbrücken zwischen den Gebäuden.'],
      ['neu', 'Waldboden aus Laub und Moos, blühende Wiesen, Schmetterlinge und Vögel.'],
      ['neu', 'Tageszeit mit Morgen, Mittag, Abend und Nacht; Fenster leuchten im Dunkeln.'],
      ['neu', 'Höfe mit Garten, Wäscheleine, Hühnern und Zäunen; Marktstand und Brunnen.'],
    ],
  },
  {
    version: '1.1.0',
    name: 'Volle Hütte',
    date: '2026-12-07',
    entries: [
      ['neu', 'Durchgehende Geländekarte ohne Kachelnähte.'],
      ['neu', 'Gemalte Symbole für alle Gebäude, Einheiten und Befehle.'],
      ['besser', 'Startbildschirm mit Abenddorf und neues Schlüsselbild.'],
    ],
  },
  {
    version: '1.0.0',
    name: 'Grundstein',
    date: '2026-12-06',
    entries: [
      ['neu', 'Echtzeit-Strategie mit drei Zeitaltern, vier Rohstoffen und Weltwunder.'],
      ['neu', 'Dorfaufbau, Forschung, Belagerung und drei Schwierigkeitsstufen.'],
    ],
  },
];

// ---------------------------------------------------------------- Fehlerbericht

export function readBugs() {
  return read(KEY_BUGS, []);
}

/** Fehler sammeln statt nur in der Konsole zu landen. Doppelte Meldungen
 *  werden gezählt, damit ein Dauerfehler die Liste nicht flutet. */
export function reportBug(text, detail = '') {
  const bugs = readBugs();
  const clean = String(text).slice(0, 240);
  const same = bugs.find(b => b.text === clean);
  if (same) {
    same.count = (same.count || 1) + 1;
    same.last = Date.now();
  } else {
    bugs.push({
      id: `bug-${Date.now().toString(36)}`,
      text: clean,
      detail: String(detail).slice(0, 600),
      count: 1,
      first: Date.now(),
      last: Date.now(),
      version: APP_VERSION,
      open: true,
    });
  }
  write(KEY_BUGS, bugs.slice(-40));
  return bugs;
}

export function closeBug(id) {
  const bugs = readBugs().map(b => (b.id === id ? { ...b, open: false } : b));
  write(KEY_BUGS, bugs);
  return bugs;
}

export function clearBugs() {
  write(KEY_BUGS, []);
}

/** Sammelt Laufzeitfehler des Spiels ein, ohne den Ablauf zu stören. */
export function installBugCatcher(win = window) {
  if (win.__steinBugCatcher) return;
  win.__steinBugCatcher = true;
  win.addEventListener('error', ev => {
    try {
      const where = ev.filename ? `${ev.filename.split('/').pop()}:${ev.lineno}` : 'unbekannt';
      reportBug(ev.message || 'Unbekannter Fehler', where);
    } catch {}
  });
  win.addEventListener('unhandledrejection', ev => {
    try {
      reportBug(`Unbehandelte Zusage: ${ev.reason?.message || ev.reason}`, 'Promise');
    } catch {}
  });
}

// ---------------------------------------------------------------- Sparmodus
// Läuft der Reiter im Hintergrund oder schläft das Gerät, sammelt der Sparmodus
// die verstrichene Zeit und lässt die Siedlung beim Zurückkommen in wenigen
// großen Schritten nachrechnen — gedeckelt, damit nichts unkontrolliert wächst.

export function loadAfk() {
  return read(KEY_AFK, { lastSeen: Date.now(), totalAway: 0, sessions: 0 });
}

export function saveAfk(state) {
  write(KEY_AFK, state);
}

/** Wie viel Zeit ist seit dem letzten Besuch vergangen (in Sekunden Spielzeit,
 *  mit Deckel)? Rechnet auch die Zeit mit, in der der Reiter nur inaktiv war. */
export function awaySeconds(state, now = Date.now(), cap = 3600 * 6) {
  const away = Math.max(0, (now - (state.lastSeen || now)) / 1000);
  return Math.min(cap, away * 2);
}

// ---------------------------------------------------------------- Speicher

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const value = JSON.parse(raw);
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}
