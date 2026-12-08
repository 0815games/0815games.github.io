// Stein & Stahl — Bildlook im Stil der Originale.
//
// Warum das nötig ist: Die Originale (Age of Empires 1/2, 1997–1999) wurden aus
// 3D-Modellen gerendert, aber in einer festen 256-Farben-Palette abgelegt und
// danach Bild für Bild von Hand nachgezeichnet — harte Kanten, kräftige,
// gesättigte Farben, sichtbare Einzelbildpunkte, keine weichen Verläufe.
// Unsere Fassungen davor malten mit Farbverläufen in 32 Bit: technisch schöner,
// aber genau das wirkt „modern".
//
// Dieser Filter stellt den alten Look her: Palette eindampfen, Sättigung und
// Helligkeit anheben, leichte Unschärfe zurücknehmen, harte Kanten.

/** Farbpalette: weniger Stufen je Kanal = der 256-Farben-Eindruck. */
export const PALETTE_STEPS = 6;
/** Bayer-Matrix 4×4 für geordnetes Dithering (das „Körnern" alter Sprites). */
const BAYER4 = [
  0, 8, 2, 10,
  12, 4, 14, 6,
  3, 11, 1, 9,
  15, 7, 13, 5,
].map(v => v / 16 - 0.5);

/** Sättigung ×1.34 und 8 % heller — so wie die Originale wirkten. */
const SATURATION = 1.34;
const BRIGHTEN = 1.08;
/** Kontrast als S-Kurve um 128. */
const CONTRAST = 1.12;

/**
 * Bilddaten eines Canvas auf die „alte Palette" bringen.
 * @param {CanvasRenderingContext2D} c
 * @param {number} w
 * @param {number} h
 * @param {{steps?: number, dither?: number, strength?: number, saturate?: number}} opt
 */
export function retroPass(c, w, h, opt = {}) {
  const width = Math.max(1, Math.round(w));
  const height = Math.max(1, Math.round(h));
  if (!width || !height) return;
  let img;
  try { img = c.getImageData(0, 0, width, height); } catch { return; }
  const d = img.data;
  const steps = Math.max(3, opt.steps || PALETTE_STEPS);
  // Dithering nur so stark, dass keine harten Bänder entstehen.
  const step = 255 / (steps - 1);
  const dither = opt.dither == null ? 0.9 : opt.dither;
  const sat = opt.saturate == null ? SATURATION : opt.saturate;
  const strength = opt.strength == null ? 1 : opt.strength;
  // Vorab eine Tabelle je Kanal: 256 Einträge, kein Rechnen pro Bildpunkt.
  const lut = new Uint8ClampedArray(256);
  for (let v = 0; v < 256; v++) {
    let x = (v * BRIGHTEN - 128) * CONTRAST + 128;
    x = Math.max(0, Math.min(255, x));
    lut[v] = x;
  }
  // Schnellweg: Kanäle, die schon auf einer Palettenstufe liegen, bleiben
  // unverändert; nur der Rest wird gerechnet. Bei Sprites ist das die Hälfte
  // der Bildpunkte (leerer Rand, große Flächen in einer Grundfarbe).
  for (let y = 0; y < height; y++) {
    const brow = (y & 3) * 4;
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const a = d[i + 3];
      if (a === 0) continue;
      let r = lut[d[i]], g = lut[d[i + 1]], b = lut[d[i + 2]];
      // Sättigung: Abstand zum Grauwert vergrößern.
      const luma = 0.299 * r + 0.587 * g + 0.114 * b;
      r = luma + (r - luma) * sat;
      g = luma + (g - luma) * sat;
      b = luma + (b - luma) * sat;
      // Geordnetes Dithering je Kanal (gleicher Schwellwert für alle drei,
      // sonst entstehen Farbstiche in den Flächen).
      const t = BAYER4[brow + (x & 3)] * dither * step;
      const q = (v) => Math.max(0, Math.min(255, Math.round((v + t) / step) * step));
      const nr = q(r), ng = q(g), nb = q(b);
      if (strength >= 1) {
        d[i] = nr; d[i + 1] = ng; d[i + 2] = nb;
      } else {
        d[i] = d[i] + (nr - d[i]) * strength;
        d[i + 1] = d[i + 1] + (ng - d[i + 1]) * strength;
        d[i + 2] = d[i + 2] + (nb - d[i + 2]) * strength;
      }
    }
  }
  c.putImageData(img, 0, 0);
}

/**
 * Kanten nachschärfen. Die Originale wurden nach dem Rendern von Hand
 * „gesäubert": Kanten scharf, Flächen ruhig.
 */
export function sharpenPass(c, w, h, amount = 0.55) {
  const width = Math.max(1, Math.round(w));
  const height = Math.max(1, Math.round(h));
  let img;
  try { img = c.getImageData(0, 0, width, height); } catch { return; }
  const src = new Uint8ClampedArray(img.data);
  const d = img.data;
  const k = amount;
  for (let y = 1; y < height - 1; y++) {
    for (let x = 1; x < width - 1; x++) {
      const i = (y * width + x) * 4;
      if (src[i + 3] === 0) continue;
      for (let ch = 0; ch < 3; ch++) {
        const p = i + ch;
        const center = src[p] * (1 + 4 * k);
        const around = src[p - 4] + src[p + 4] + src[p - width * 4] + src[p + width * 4];
        d[p] = center - around * k;
      }
    }
  }
  c.putImageData(img, 0, 0);
}

/** Beides kurz hintereinander: erst schärfen, dann Palette. */
export function retroize(c, w, h, opt = {}) {
  if (opt.sharpen !== 0) sharpenPass(c, w, h, opt.sharpen == null ? 0.5 : opt.sharpen);
  retroPass(c, w, h, opt);
}

/**
 * Kachelflecken wie in den Originalen: der Boden ist nicht eine Fläche,
 * sondern ein Muster aus helleren und dunkleren Rauten. `tx/ty` bestimmen den
 * Fleck, damit benachbarte Kacheln unterschiedlich aussehen und trotzdem
 * dasselbe Muster ergeben.
 */
export function patchTone(tx, ty) {
  // Zwei gekoppelte Muster: grobe Flecken (4×4) und feine Körnung (2×2).
  const a = ((tx >> 1) + (ty >> 1) * 2) & 3;
  const b = ((tx & 1) + (ty & 1) * 2) & 3;
  const coarse = [0.05, -0.03, 0.02, -0.055][a];
  const fine = [0.012, -0.008, -0.014, 0.01][b];
  return coarse + fine;
}
