// Sprite-Blatt im ECHTEN Browser: Häuser, Figuren und Bäume aus dem Spiel als
// PNG-Blatt, damit sich die Formen ansehen lassen (die Sandbox hat kein Bild-
// programm und keinen Browser).
//
// Aufruf:  node stein-und-stahl/tools/sprite-sheet.mjs [zielordner]
// Läuft in GitHub Actions (.github/workflows/stein-und-stahl-layout.yml).
import { createServer } from 'node:http';
import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..', '..');
const out = process.argv[2] || 'sprite-shots';
await mkdir(out, { recursive: true });

const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
};
const server = createServer(async (req, res) => {
  try {
    const file = join(root, decodeURIComponent(req.url.split('?')[0]));
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(await readFile(file));
  } catch { res.writeHead(404).end(); }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

let puppeteer;
try { puppeteer = (await import('puppeteer')).default; }
catch { console.error('puppeteer fehlt'); process.exit(2); }

const browser = await puppeteer.launch({ args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1400, height: 1000 });
const errors = [];
page.on('pageerror', e => errors.push(e.message));

await page.goto(`${base}/stein-und-stahl/index.html`, { waitUntil: 'networkidle2' });
await new Promise(r => setTimeout(r, 800));

// Das Blatt wird im Browser gezeichnet: dieselbe Zeichenroutine wie im Spiel.
const shots = await page.evaluate(async () => {
  const S = await import('./src/sprites.js');
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const grass = (c) => {
    const x = c.getContext('2d');
    x.fillStyle = '#5c8a3c'; x.fillRect(0, 0, c.width, c.height);
    for (let i = 0; i < 8000; i++) {
      x.fillStyle = i % 3 ? 'rgba(70,110,45,.22)' : 'rgba(120,160,80,.18)';
      x.fillRect(Math.random() * c.width, Math.random() * c.height, 2, 2);
    }
    return x;
  };
  const team = { main: '#4a7c3f', dark: '#2b4d24', light: '#8cb37a' };

  // 1) Gebäude
  const bt = ['townCenter', 'house', 'farm', 'lumberCamp', 'miningCamp', 'barracks', 'tower', 'blacksmith', 'siegeWorkshop', 'stable', 'wonder'];
  const b = mk(1400, 900);
  const bx = grass(b);
  bx.font = '15px sans-serif';
  for (const [i, t] of bt.entries()) {
    const col = i % 4, row = Math.floor(i / 4);
    const x = 60 + col * 340, y = 170 + row * 240;
    bx.fillStyle = '#20300f'; bx.fillText(t, x - 40, y - 130);
    const f = mk(320, 260); const fc = f.getContext('2d');
    fc.translate(160, 200);
    S.drawBuildingIso(fc, t, team, 1, { spanX: 112, spanY: 86 });
    bx.drawImage(f, x - 160, y - 170);
  }

  // 2) Figuren gross
  const u = mk(1400, 400);
  const ux = grass(u);
  ux.font = '15px sans-serif';
  const units = [['villager', 'Dorfbewohner'], ['spearman', 'Speer'], ['archer', 'Bogen'],
    ['swordsman', 'Schwert'], ['knight', 'Ritter'], ['horseman', 'Reiter'], ['ram', 'Rammbock']];
  units.forEach(([type, label], i) => {
    const x = 100 + i * 190;
    ux.fillStyle = '#20300f'; ux.fillText(label, x - 30, 30);
    ux.save(); ux.translate(x, 260); ux.scale(2.4, 2.4);
    S.drawUnit(ux, { type, state: 'idle', facing: 1 }, { color: '#5aa9e6' }, 1, 1, { sx: 1, sy: 0.82 });
    ux.restore();
  });

  // 3) Bäume und Vorkommen
  const s = mk(1200, 320);
  const sx = grass(s);
  sx.font = '15px sans-serif';
  const kinds = [['tree', 0, 'Nadel'], ['tree', 1, 'Laub'], ['tree', 2, 'Birke'],
    ['berry', 0, 'Beeren'], ['gold', 0, 'Gold'], ['stone', 0, 'Stein']];
  kinds.forEach(([kind, variant, label], i) => {
    const x = 90 + i * 190;
    sx.fillStyle = '#20300f'; sx.fillText(label, x - 20, 30);
    if (kind === 'tree') {
      sx.save(); sx.translate(x, 250); sx.scale(1.5, 1.5);
      S.drawResource(sx, 'tree', variant, 96, 1);
      sx.restore();
    } else {
      sx.save(); sx.translate(x, 250); sx.scale(1.8, 1.8);
      S.drawResource(sx, kind, variant, 64, 1);
      sx.restore();
    }
  });

  return [b, u, s].map(c => c.toDataURL('image/png'));
});

for (const [i, data] of shots.entries()) {
  const name = ['gebaeude', 'figuren', 'natur'][i];
  await writeFile(join(out, `${name}.png`), Buffer.from(data.split(',')[1], 'base64'));
}
if (errors.length) console.log(`::warning title=Sprite-Blatt::${errors[0]}`);
await browser.close();
server.close();
console.log(`Sprite-Blatt: ${shots.length} Bilder in ${out}`);
