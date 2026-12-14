// Transparente Tuer (WebP + optimiertes PNG) aus dem quadratischen Artwork erzeugen.
import sharp from 'sharp';
import {fileURLToPath} from 'node:url';

const input = fileURLToPath(new URL('../assets/vault-tuer.jpg', import.meta.url));
const outPng = fileURLToPath(new URL('../assets/vault-tuer.png', import.meta.url));
const outWebp = fileURLToPath(new URL('../assets/vault-tuer.webp', import.meta.url));

const {width, height} = await sharp(input).metadata();
if (!width || width !== height) throw new Error('Vault-Tuer muss quadratisch sein');

const size = Math.min(width, 640);
const maske = Buffer.from(`<svg width="${size}" height="${size}"><circle cx="${size/2}" cy="${size/2}" r="${size*0.48}" fill="white"/></svg>`);
const resized = await sharp(input).resize(size, size).ensureAlpha().png().toBuffer();
const cutout = await sharp(resized)
  .composite([{input: maske, blend: 'dest-in'}])
  .png()
  .toBuffer();

await sharp(cutout)
  .png({palette: true, quality: 88, compressionLevel: 9, effort: 8})
  .toFile(outPng);

await sharp(cutout)
  .webp({quality: 84, alphaQuality: 90, effort: 6})
  .toFile(outWebp);

console.log('assets/vault-tuer.png und assets/vault-tuer.webp erzeugt.');
