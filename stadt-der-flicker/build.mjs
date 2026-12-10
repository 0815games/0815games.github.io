// Build für GitHub Pages — in-place, kein dist/.
//
// Warum in-place: Pages liefert dieses Repo aus der Wurzel aus (build_type
// legacy). Der fertige Stand muss deshalb IN stadt-der-flicker/ liegen.
//
// Der Build ist dumm und ehrlich: er bündelt, er kopiert, er stempelt die
// Version. Er prüft NICHT die Welt — das machen die Tests. Was er prüft, ist
// die Ladereihenfolge (entries.mjs) gegen die tatsächlichen Importe. Zwei
// Listen, die auseinanderlaufen, sind genau der Fehler, den er verhindern soll.
//
//   node build.mjs           baut
//   node build.mjs --check   prüft nur, schreibt nichts (für CI)
import { build } from 'esbuild';
import { readFile, writeFile, copyFile, mkdir, rm, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ARTIFACTS, BUNDLES, ICONS, ORDER, ADMIN_ORDER } from './entries.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const CHECK = process.argv.includes('--check');
const pkg = JSON.parse(await readFile(join(ROOT, 'package.json'), 'utf8'));
const VERSION = pkg.version;

const log = (...args) => console.log('[build]', ...args);
const fail = message => {
  console.error(`[build] FEHLER: ${message}`);
  process.exit(1);
};

/** Die Importe in shell/main.mjs müssen ORDER entsprechen — in Reihenfolge. */
async function checkEntryOrder(shellFile, order) {
  const file = join(ROOT, shellFile);
  if (!existsSync(file)) fail(`${shellFile} fehlt`);
  const source = await readFile(file, 'utf8');
  // Nur relative Importe zählen. `../src/x.mjs` und `src/x.mjs` sind derselbe
  // Pfad aus Sicht des Spiel-Roots — deshalb wird normalisiert, nicht gemeckert.
  const imported = [...source.matchAll(/^import\s+['"](.+?)['"];/gm)]
    .map(m => m[1])
    .filter(path => path.startsWith('.'))
    .map(path => path.replace(/^\.\.?\//, ''));
  if (imported.join('\n') === order.join('\n')) return;

  const only = imported.filter(f => !order.includes(f));
  const missing = order.filter(f => !imported.includes(f));
  fail(
    `${shellFile} und entries.mjs stimmen nicht überein.\n` +
      `  nur in ${shellFile}: ${only.join(', ') || '-'}\n` +
      `  nur in entries.mjs: ${missing.join(', ') || '-'}`,
  );
}

async function filesIn(dir) {
  const out = [];
  for (const entry of await readdir(join(ROOT, dir), { withFileTypes: true })) {
    const rel = `${dir}/${entry.name}`;
    if (entry.isDirectory()) out.push(...(await filesIn(rel)));
    else out.push(rel);
  }
  return out;
}

/** Templates einsetzen: {{TEMPLATE:name}} -> templates/name.html */
async function injectTemplates(html) {
  const names = [...html.matchAll(/\{\{TEMPLATE:([a-z0-9-]+)\}\}/g)].map(m => m[1]);
  let out = html;
  for (const name of new Set(names)) {
    const file = join(ROOT, 'templates', `${name}.html`);
    if (!existsSync(file)) fail(`templates/${name}.html fehlt (in index.html referenziert)`);
    const fragment = await readFile(file, 'utf8');
    out = out.replaceAll(`{{TEMPLATE:${name}}}`, fragment.trim());
  }
  return out;
}

/**
 * Icons ohne Fremdbibliothek: ein 8-Bit-RGBA-PNG, deflate über zlib.
 * Kein npm-Paket, keine Binärdateien im Repo, die niemand nachvollziehen kann.
 * Das Motiv: warme Fläche, drei Rostnägel, ein Riss mit Kitt.
 */
async function writeIcon(size, file) {
  const { deflateSync } = await import('node:zlib');
  const px = Buffer.alloc(size * size * 4);
  const put = (x, y, r, g, b, a = 255) => {
    if (x < 0 || y < 0 || x >= size || y >= size) return;
    const i = (y * size + x) * 4;
    px[i] = r; px[i + 1] = g; px[i + 2] = b; px[i + 3] = a;
  };

  // Ein 64er-Raster, auf jede Zielgröße skaliert. Dadurch ist das Motiv bei
  // 180, 192 und 512 px identisch — nur feiner.
  const G = 64;
  const P = v => Math.round((v * size) / G);
  const S = v => Math.max(1, Math.round((v * size) / G));
  const rect = (x, y, w, h, rgb) => {
    for (let py = P(y); py < P(y + h); py++) {
      for (let px = P(x); px < P(x + w); px++) put(px, py, rgb[0], rgb[1], rgb[2]);
    }
  };
  const dot = (cx, cy, r, rgb) => {
    const R = S(r);
    for (let dy = -R; dy <= R; dy++) {
      for (let dx = -R; dx <= R; dx++) {
        if (dx * dx + dy * dy > R * R) continue;
        put(P(cx) + dx, P(cy) + dy, rgb[0], rgb[1], rgb[2]);
      }
    }
  };
  const stroke = (points, width, rgb) => {
    const W = S(width);
    for (let p = 0; p < points.length - 1; p++) {
      const [x0, y0] = points[p];
      const [x1, y1] = points[p + 1];
      const steps = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) * 4));
      for (let t = 0; t <= steps; t++) {
        const cx = P(x0 + (x1 - x0) * (t / steps));
        const cy = P(y0 + (y1 - y0) * (t / steps));
        for (let dy = 0; dy < W; dy++) {
          for (let dx = 0; dx < W; dx++) put(cx + dx - (W >> 1), cy + dy - (W >> 1), rgb[0], rgb[1], rgb[2]);
        }
      }
    }
  };

  // Hintergrund: warmes Dunkel
  rect(0, 0, G, G, [22, 17, 14]);

  // Fliese: Terrakotta, abgeschnittene Ecke oben rechts, harte Kante
  rect(10, 12, 44, 40, [122, 88, 62]);
  rect(10, 12, 44, 1, [166, 122, 84]);
  rect(10, 12, 1, 40, [166, 122, 84]);
  rect(10, 51, 44, 1, [58, 42, 30]);
  rect(53, 12, 1, 40, [58, 42, 30]);
  rect(50, 12, 4, 4, [22, 17, 14]);   // abgeschnittene Ecke

  // Fuge: ein dünner dunkler Riss
  const crack = [[18, 14], [28, 23], [23, 30], [35, 38], [30, 46], [40, 50]];
  stroke(crack, 2, [58, 42, 30]);

  // Kittband darüber — schmaler als der Riss, damit der Kitt die Fuge *füllt*
  const seam = [[18, 14], [28, 23], [23, 30], [35, 38], [30, 46], [40, 50]];
  stroke(seam, 1, [214, 141, 79]);

  // Drei Kittwulste: klein, sitzen auf der Naht
  dot(18, 14, 2.2, [232, 168, 106]);
  dot(26, 31, 2.2, [232, 168, 106]);
  dot(40, 50, 2.2, [232, 168, 106]);

  // Außenrahmen: 1 Rastereinheit
  rect(0, 0, G, 1, [70, 55, 43]);
  rect(0, G - 1, G, 1, [70, 55, 43]);
  rect(0, 0, 1, G, [70, 55, 43]);
  rect(G - 1, 0, 1, G, [70, 55, 43]);

  // PNG schreiben (Filter 0 je Zeile)
  const raw = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    px.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  const chunk = (type, data) => {
    const length = Buffer.alloc(4);
    length.writeUInt32BE(data.length);
    const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
    const crc = Buffer.alloc(4);
    crc.writeUInt32BE(crc32(body) >>> 0);
    return Buffer.concat([length, body, crc]);
  };
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const png = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
  await writeFile(join(ROOT, file), png);
  return png;
}

let crcTable = null;
function crc32(buffer) {
  if (!crcTable) {
    crcTable = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      crcTable[n] = c >>> 0;
    }
  }
  let crc = 0xffffffff;
  for (const byte of buffer) crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  return crc ^ 0xffffffff;
}


async function checkSecrets() {
  const suspicious = /(apiKey\s*:\s*["']AIza[0-9A-Za-z_-]{30,})/;
  for (const file of await filesIn('src')) {
    const text = await readFile(join(ROOT, file), 'utf8');
    // Ein echter Firebase-Web-Key ist öffentlich und kein Geheimnis; geprüft
    // wird, dass er NICHT im Quelltext steht, sondern in der Config-Datei
    // bzw. im Dashboard eingetragen wird.
    if (suspicious.test(text) && !file.includes('firebase-config')) {
      fail(`${file} enthält einen eingebetteten Firebase-Key. Bitte in firebase/config.json pflegen.`);
    }
  }
}

const hash = value => createHash('sha256').update(value).digest('hex').slice(0, 12);

async function main() {
  if (CHECK) log(`prüfe nur (Version ${VERSION})`);
  else log(`baue Version ${VERSION}`);

  await checkEntryOrder('shell/main.mjs', ORDER);
  await checkEntryOrder('shell/admin-main.mjs', ADMIN_ORDER);
  await checkSecrets();

  for (const file of ['shell/index.html', 'shell/admin.html', 'shell/style.css']) {
    if (!existsSync(join(ROOT, file))) fail(`${file} fehlt`);
  }

  // 1) Alte Artefakte weg, bevor gebaut wird. (Vorher stand das Aufräumen
  //    NACH dem Bündeln — dadurch hat der Build seine eigenen app.js und
  //    admin.js wieder gelöscht. Genau der Fehler, den ein Test gefunden hat.)
  if (!CHECK) {
    for (const name of ARTIFACTS) await rm(join(ROOT, name), { force: true });
  }

  // 2) Bündel
  const results = {};
  for (const [shellFile, config] of Object.entries(BUNDLES)) {
    const result = await build({
      entryPoints: [join(ROOT, config.entry)],
      bundle: true,
      format: 'iife',
      target: ['es2022'],
      platform: 'browser',
      minify: !CHECK,
      legalComments: 'none',
      outfile: join(ROOT, config.out),
      write: !CHECK,
      metafile: true,
      logLevel: 'silent',
    });
    results[config.out] = {
      bytes: Object.values(result.metafile.outputs)[0]?.bytes ?? 0,
      inputs: Object.keys(result.metafile.inputs).length,
    };
    log(`${config.out}: ${results[config.out].inputs} Module, ${(results[config.out].bytes / 1024).toFixed(1)} KB`);
  }

  // 3) CSS: eine Datei, keine Utility-Abhängigkeit, kein CDN.
  const css = await readFile(join(ROOT, 'shell/style.css'), 'utf8');

  // 4) HTML aus der Shell rendern
  const template = {
    version: VERSION,
    cssHash: hash(css),
    appHash: hash(String(results['app.js']?.bytes ?? VERSION)),
  };
  const render = source =>
    source
      .replaceAll('{{VERSION}}', template.version)
      .replaceAll('{{CSS_HASH}}', template.cssHash)
      .replaceAll('{{APP_HASH}}', template.appHash);

  const index = render(await injectTemplates(await readFile(join(ROOT, 'shell/index.html'), 'utf8')));
  const admin = render(await readFile(join(ROOT, 'shell/admin.html'), 'utf8'));
  const swTemplate = await readFile(join(ROOT, 'shell/sw.js'), 'utf8');
  const sw = render(swTemplate);

  // 5) Manifest
  const manifest = JSON.parse(await readFile(join(ROOT, 'shell/manifest.webmanifest'), 'utf8'));
  manifest.start_url = './index.html';
  manifest.scope = './';

  if (!CHECK) {
    await writeFile(join(ROOT, 'app.css'), css);
    await writeFile(join(ROOT, 'index.html'), index);
    await writeFile(join(ROOT, 'admin.html'), admin);
    await writeFile(join(ROOT, 'sw.js'), sw);
    await writeFile(join(ROOT, 'manifest.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');
    await writeFile(join(ROOT, 'Version'), VERSION + '\n');
    await writeFile(
      join(ROOT, 'build.json'),
      JSON.stringify({ version: VERSION, built: new Date().toISOString(), bundles: results }, null, 2) + '\n',
    );

    for (const icon of ICONS) {
      const source = join(ROOT, 'shell', icon);
      if (existsSync(source)) {
        await copyFile(source, join(ROOT, icon));
      } else if (icon.endsWith('.png')) {
        const size = icon.includes('192') ? 192 : icon.includes('512') ? 512 : 180;
        await writeIcon(size, icon);
        log(`Icon erzeugt: ${icon} (${size}px)`);
      }
    }
    // icon.svg ist Text und wird mitgeschrieben (nicht kopiert), damit es immer
    // zur Palette passt.
    await writeFile(join(ROOT, 'icon.svg'), ICON_SVG);
    // favicon.ico: viele Browser akzeptieren SVG nicht überall — das PNG reicht.
    await copyFile(join(ROOT, 'icon-192.png'), join(ROOT, 'favicon.ico')).catch(() => {});

    log('geschrieben: index.html, admin.html, app.js, admin.js, app.css, sw.js, Version, build.json, Icons');
  } else {
    log('OK — Ladenreihenfolge, Importe, Templates und Secrets sind sauber');
  }
}

const ICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="Stadt der Flicker">
  <rect width="64" height="64" fill="#181310"/>
  <rect x="2" y="2" width="60" height="60" fill="none" stroke="#54443b" stroke-width="3"/>
  <path d="M14 12 L20 20 L16 26 L24 31 L20 38 L27 44 L23 51" fill="none" stroke="#c98a4b" stroke-width="4" stroke-linejoin="miter"/>
  <circle cx="40" cy="40" r="5" fill="#e3a86a"/>
  <circle cx="47" cy="24" r="4" fill="#e3a86a"/>
  <circle cx="35" cy="52" r="4" fill="#e3a86a"/>
</svg>
`;

main().catch(error => fail(error?.message ?? String(error)));
