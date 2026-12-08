// Zwischenspeicher für alles, was sich nicht jeden Frame ändert.
//
// Der Renderer hat bisher jeden Baum, jeden Busch und jede Einheit in jedem
// Bild komplett neu aufgebaut — mit Verläufen, Pfaden und Schatten. Bei 70
// Einheiten und 330 Vorkommen sind das mehrere tausend Zeichenbefehle pro
// Bild, und genau daran hängt das Ruckeln.
//
// Hier wird jede Variante einmal in ein kleines Offscreen-Canvas gemalt und
// danach nur noch kopiert. Das kostet beim ersten Auftreten ein paar
// Millisekunden und danach fast nichts.

const sprites = new Map();
let spriteBytes = 0;
const MAX_SPRITE_BYTES = 96 * 1024 * 1024;

/** Schlüssel → zwischengespeichertes Canvas (beim ersten Aufruf gemalt). */
export function cachedSprite(key, w, h, paint) {
  const hit = sprites.get(key);
  if (hit) return hit;
  const cv = document.createElement('canvas');
  cv.width = Math.max(1, Math.ceil(w));
  cv.height = Math.max(1, Math.ceil(h));
  const c = cv.getContext('2d');
  if (c) paint(c, cv.width, cv.height);
  spriteBytes += cv.width * cv.height * 4;
  if (spriteBytes > MAX_SPRITE_BYTES) {
    sprites.clear();
    spriteBytes = cv.width * cv.height * 4;
  }
  sprites.set(key, cv);
  return cv;
}

export function spriteStats() {
  return { count: sprites.size, megabytes: Math.round(spriteBytes / 1048576) };
}

export function clearSpriteCache() {
  sprites.clear();
  spriteBytes = 0;
}
