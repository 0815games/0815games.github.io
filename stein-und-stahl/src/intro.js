// Sturm über dem Tal — Vorspann als Bildfolge.
//
// Vorher malte der Vorspann seine Bilder bei jedem Takt neu mit Canvas-Pfaden
// (rund 14 Bilder je Sekunde, jedes Bild mehrere tausend Zeichenbefehle). Das
// ruckelte auf schwachen Geräten und sah nach Strichzeichnung aus, nicht nach
// Artwork.
//
// Jetzt liegen vier gemalte Bilder als Dateien vor. Der Abspieler legt sie
// einmal in ein <img>, blendet weich über und schiebt sie langsam (Ken Burns
// per CSS-Transform, also auf der Grafikkarte statt im Hauptfaden). Es gibt
// keinen Zeichentakt mehr — nur vier Zeitgeber.

export const INTRO_SCENES = [
  {
    id: 'arrival',
    art: 'assets/art/intro-1-arrival.jpg',
    title: 'Das Tal',
    text: 'Ein Karren, zwei Ochsen und zwölf Familien. Sie halten am Fluss, weil das Gras hier hoch steht und der Wind nach Regen riecht.',
    hint: 'Hier beginnt deine Siedlung.',
  },
  {
    id: 'felling',
    art: 'assets/art/intro-2-felling.jpg',
    title: 'Der erste Baum',
    text: 'Vor Sonnenaufgang fällt die erste Eiche. Holz für ein Dach, Steine für einen Sockel — und die Gewissheit, dass dieser Winter zu schaffen ist.',
    hint: 'Holz und Stein sind der Anfang von allem.',
  },
  {
    id: 'smoke',
    art: 'assets/art/intro-3-smoke.jpg',
    title: 'Rauch am Horizont',
    text: 'Am dritten Tag steht Rauch über dem Ostwald. Lagerfeuer. Viele. Jemand hat dasselbe Tal gesehen wie du — und ist zuerst da gewesen.',
    hint: 'Der Feind baut ebenfalls. Sei schneller.',
  },
  {
    id: 'banner',
    art: 'assets/art/intro-4-banner.jpg',
    title: 'Das erste Banner',
    text: 'Ein rotes Tuch über dem Tor, ein Hammer an der Wand, ein Platz in der Mitte für den Brunnen. Aus einem Lager wird ein Dorf.',
    hint: 'Baue das Dorfzentrum aus und sichere deine Wege.',
  },
];

/** Bilder vorladen, damit beim Umschalten nichts leer aufblitzt. */
export function preloadIntroArt() {
  return Promise.all(INTRO_SCENES.map(s => new Promise(res => {
    const img = new Image();
    img.onload = () => res(true);
    img.onerror = () => res(false);
    img.src = new URL(s.art, document.baseURI).href;
  })));
}
