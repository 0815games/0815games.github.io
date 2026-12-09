// Layout-Prüfung im ECHTEN Browser.
//
// Die Sandbox des Agenten hat keinen Browser, deshalb läuft dieser Test in
// GitHub Actions (ubuntu-latest, dort ist Chromium vorhanden). Er lädt das
// Spiel in sechs Bildschirmgrößen, startet eine Partie, macht Bildschirmfotos
// und misst, ob Elemente aus dem Bild ragen oder sich überdecken.
//
// Aufruf:  node stein-und-stahl/tools/layout-check.mjs [--shots verzeichnis]

import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile, writeFile } from 'node:fs/promises';
import { mkdirSync } from 'node:fs';
import { extname, join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..', '..');
const shotDir = process.argv.includes('--shots')
  ? process.argv[process.argv.indexOf('--shots') + 1]
  : null;
if (shotDir) mkdirSync(shotDir, { recursive: true });

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json' };

// Winziger Dateiserver: kein Zusatzpaket nötig.
const server = createServer(async (req, res) => {
  try {
    const url = decodeURIComponent(req.url.split('?')[0]);
    const file = join(root, url === '/' ? '/index.html' : url);
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end('nicht da');
  }
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;


// Fehler sichtbar machen: ohne Annotation ist ein Absturz in der CI nur ein
// nacktes „Exit code 1“ — die Rohlogs sind je nach Umgebung nicht abrufbar.
function note(msg) {
  console.log(`✗ ${msg}`);
  if (process.env.GITHUB_ACTIONS) console.log(`::error title=Abbruch::${msg}`);
}
process.on('unhandledRejection', err => {
  note(`unerwarteter Fehler: ${err && err.stack ? err.stack.split('\n').slice(0, 3).join(' | ') : err}`);
  process.exit(1);
});

let puppeteer;
try {
  puppeteer = (await import('puppeteer')).default;
} catch {
  console.error('puppeteer fehlt — npm i -D puppeteer');
  process.exit(2);
}

const SIZES = [
  { name: 'handy-klein', w: 360, h: 640, mobile: true },
  { name: 'handy', w: 390, h: 844, mobile: true },
  // Genau das Format des gemeldeten Fotos: 1320 × 2868 Gerätepunkte bei DPR 3.
  { name: 'handy-gross', w: 440, h: 956, mobile: true },
  { name: 'handy-quer', w: 844, h: 390, mobile: true },
  { name: 'tablet', w: 768, h: 1024, mobile: true },
  { name: 'laptop', w: 1280, h: 800, mobile: false },
  { name: 'desktop', w: 1920, h: 1080, mobile: false },
];

const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] });
let failures = 0;
const report = [];

for (const s of SIZES) {
  const page = await browser.newPage();
  await page.setViewport({ width: s.w, height: s.h, isMobile: s.mobile, hasTouch: s.mobile, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

  await page.goto(`${base}/stein-und-stahl/index.html`, { waitUntil: 'domcontentloaded' });
  await new Promise(r => setTimeout(r, 1400));
  if (shotDir) await page.screenshot({ path: join(shotDir, `${s.name}-menu.png`) });

  await page.evaluate(() => {
    localStorage.clear();
    document.getElementById('intro')?.remove();
    window.__steinUndStahl?.startNewGame('normal');
  });
  await new Promise(r => setTimeout(r, 1600));
  await page.evaluate(() => document.querySelector('[data-wn-ok]')?.click());
  await new Promise(r => setTimeout(r, 400));
  // Feindanzeige und Trupp-Leiste sind im Normalspiel versteckt — genau die
  // Elemente, die am Handy über den Rand rutschen. Deshalb einmal einblenden.
  await page.evaluate(() => {
    const e = document.getElementById('enemy-stat');
    if (e) e.hidden = false;
    document.getElementById('enemy-text').textContent = '12';
    // Ein Dorfbewohner auswählen, damit die Bauleiste wirklich erscheint —
    // sonst prüft die Messung eine blinde Stelle.
    const g = window.__steinUndStahl?.ui?.game;
    const v = g?.units?.find(u => u.type === 'villager' && !u.dead);
    if (v) window.__steinUndStahl.ui.selection = [v];
    window.__steinUndStahl?.updateBuildBar?.();
    const s = document.getElementById('squads');
    if (s) {
      s.hidden = false;
      s.innerHTML = [1, 2, 3].map(i => `<button type="button" class="squad-btn"><span>${i}</span><b>${9 + i}</b></button>`).join('');
    }
    window.__steinUndStahl?.updateTopbarMetrics?.();
    window.__steinUndStahl?.ui && document.getElementById('app')?.style.setProperty('--squad-h', `${Math.round(document.getElementById('squads').getBoundingClientRect().height)}px`);
  });
  await new Promise(r => setTimeout(r, 250));
  if (shotDir) await page.screenshot({ path: join(shotDir, `${s.name}-game.png`) });

  // Steht das eigene Dorf ganz im Bild? Bei Zoom 1 ragte das Dorfzentrum im
  // Hochformat über den Rand („Haus abgeschnitten"). Gemessen werden die vier
  // Ecken des Gebäudes, nicht nur sein Mittelpunkt.
  await page.evaluate(() => window.__steinUndStahl?.focusHomeVillage?.(true));
  await new Promise(r => setTimeout(r, 200));
  const dorf = await page.evaluate(() => {
    const S = window.__steinUndStahl;
    const tc = S.ui.game.townCenter(0);
    if (!tc) return { fehler: 'kein Dorfzentrum' };
    // Grundfläche in Kachelkoordinaten; worldToScreen projiziert echte Ecken.
    const pt = (x, y) => S.worldToScreen(x, y);
    const ecken = [pt(tc.tx, tc.ty), pt(tc.tx + tc.w, tc.ty), pt(tc.tx, tc.ty + tc.h), pt(tc.tx + tc.w, tc.ty + tc.h)];
    const xs = ecken.map(p => p.x), ys = ecken.map(p => p.y);
    return {
      zoom: Math.round(S.ui.camera.zoom * 100) / 100,
      breite: Math.round(Math.max(...xs) - Math.min(...xs)),
      bild: innerWidth,
      links: Math.round(Math.min(...xs)), rechts: Math.round(Math.max(...xs)),
      oben: Math.round(Math.min(...ys)), unten: Math.round(Math.max(...ys)),
      hoehe: innerHeight,
    };
  });
  if (dorf.fehler) {
    failures++;
    console.log(`✗ ${s.name}: ${dorf.fehler}`);
  } else if (dorf.links < -1 || dorf.rechts > dorf.bild + 1 || dorf.oben < -1 || dorf.unten > dorf.hoehe + 1) {
    failures++;
    const msg = `Dorf ragt aus dem Bild [${dorf.links}…${dorf.rechts} × ${dorf.oben}…${dorf.unten}]`
      + ` bei ${dorf.bild}×${dorf.hoehe}, Zoom ${dorf.zoom}`;
    console.log(`::error title=${s.name} Dorfblick::${msg}`);
    console.log(`✗ ${s.name}: ${msg}`);
    report.push(`- **${s.name} ${s.w}×${s.h}**: ${msg}`);
  } else {
    console.log(`  Dorf ganz im Bild: ${dorf.breite}/${dorf.bild} px breit, Zoom ${dorf.zoom}`);
    if (shotDir) await page.screenshot({ path: join(shotDir, `${s.name}-dorf.png`) });
  }

  // Dieselbe Messung für geöffnete Fenster: Tagebuch und Neuerungs-Karte sind
  // eigene Dialoge und können unabhängig vom HUD überlaufen.
  const panes = [];
  for (const [pname, open] of [
    ['tagebuch', () => window.__steinUndStahl?.openJournal?.(document.getElementById('btn-journal'))],
    ['neuigkeiten', () => document.getElementById('news-btn')?.click()],
  ]) {
    try {
      await page.evaluate(open);
    } catch (e) {
      panes.push(`${pname}: ließ sich nicht öffnen (${e.message})`);
      continue;
    }
    await new Promise(r => setTimeout(r, 500));
    const pr = await page.evaluate(() => {
      const sel = ['#journal', '.journal-head', '.journal-body', '#journal-close', '.whatsnew', '.wn-card', '.wn-list', '.wn-actions'];
      const res = [];
      for (const q of sel) {
        const el = document.querySelector(q);
        if (!el) continue;
        const b = el.getBoundingClientRect();
        if (b.width < 3 || b.height < 3) continue;
        if (b.left < -1 || b.top < -1 || b.right > innerWidth + 1 || b.bottom > innerHeight + 1) {
          res.push(`${q} ragt heraus [${Math.round(b.left)},${Math.round(b.top)} ${Math.round(b.width)}×${Math.round(b.height)}]`);
        }
      }
      return res;
    });
    if (shotDir) await page.screenshot({ path: join(shotDir, `${s.name}-${pname}.png`) });
    for (const m of pr) panes.push(`${pname}: ${m}`);
    await page.keyboard.press('Escape');
    await new Promise(r => setTimeout(r, 250));
  }

  const r = await page.evaluate(() => {
    const vw = innerWidth, vh = innerHeight;
    const out = [];
    const visible = el => {
      const cs = getComputedStyle(el);
      if (cs.visibility === 'hidden' || cs.display === 'none' || Number(cs.opacity) === 0) return false;
      if (el.closest('[hidden]')) return false;
      const b = el.getBoundingClientRect();
      return b.width > 2 && b.height > 2;
    };
    // Inhalte in einem scrollenden Kasten (Startkarte, Tagebuch, Seite) dürfen
    // über den Rand hinausreichen — man kommt ja heran. Gemeldet wird dann der
    // Kasten selbst, wenn er nicht auf den Bildschirm passt.
    const scroller = el => {
      for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
        const cs = getComputedStyle(p);
        if (/(auto|scroll)/.test(cs.overflowY) || /(auto|scroll)/.test(cs.overflowX)) return p;
      }
      return null;
    };
    // 1) Ragt etwas aus dem Bild?
    for (const el of document.querySelectorAll('#app *')) {
      if (!visible(el)) continue;
      if (scroller(el)) continue;
      const b = el.getBoundingClientRect();
      if (b.right > vw + 1 || b.bottom > vh + 1 || b.left < -1 || b.top < -1) {
        const nth = [...(el.parentElement?.children || [])].indexOf(el);
        const name = `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : el.className ? '.' + String(el.className).split(' ')[0] : ''}`;
        out.push(`ragt heraus: ${name}(#${nth} in ${el.parentElement?.className || el.parentElement?.tagName})`
          + ` [${Math.round(b.left)},${Math.round(b.top)} ${Math.round(b.width)}×${Math.round(b.height)}] bei ${vw}×${vh}`);
      }
    }
    // 2) Überdecken sich Bedienelemente, die man antippen muss?
    const sel = ['#res-bar', '#btn-journal', '#btn-menu', '#minimap-wrap', '#news-btn', '#squads', '#info-panel', '#build-bar', '#idle-count'];
    const boxes = [];
    for (const q of sel) {
      const el = document.querySelector(q);
      if (!el || !visible(el)) continue;
      const b = el.getBoundingClientRect();
      boxes.push({ q, b });
    }
    const overlap = (a, c) => Math.max(0, Math.min(a.right, c.right) - Math.max(a.left, c.left))
      * Math.max(0, Math.min(a.bottom, c.bottom) - Math.max(a.top, c.top));
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const area = overlap(boxes[i].b, boxes[j].b);
        const smaller = Math.min(boxes[i].b.width * boxes[i].b.height, boxes[j].b.width * boxes[j].b.height);
        if (smaller > 0 && area / smaller > 0.22) {
          out.push(`überdeckt: ${boxes[i].q} und ${boxes[j].q} (${Math.round(area / smaller * 100)}%)`);
        }
      }
    }
    // Maße mitliefern: ohne Zahlen ist die Meldung nicht nachvollziehbar.
    const rects = boxes.map(({ q, b }) => `${q} [${Math.round(b.left)},${Math.round(b.top)} ${Math.round(b.width)}×${Math.round(b.height)}]`);
    rects.push(`topbar-h=${getComputedStyle(document.getElementById('app')).getPropertyValue('--topbar-h').trim()}`);
    rects.push(`topbar echt=${Math.round(document.querySelector('.topbar').getBoundingClientRect().height)}`);
    return { out: [...new Set(out)], rects, sw: document.documentElement.scrollWidth, sh: document.documentElement.scrollHeight, vw, vh, fps: window.__steinUndStahl?.ui?.fps };
  });

  const label = `${s.name} ${s.w}×${s.h}`;
  const problems = [...r.out, ...panes];
  if (r.sw > r.vw + 1 || r.sh > r.vh + 1) problems.push(`Seite scrollt (${r.sw}×${r.sh})`);
  if (errors.length) problems.push(`${errors.length} Konsolenfehler: ${errors[0]}`);
  if (problems.length) {
    failures++;
    console.log(`✗ ${label}`);
    for (const [n, p] of problems.slice(0, 8).entries()) {
      console.log(`    ${p}`);
      report.push(`- **${label}**: ${p}`);
      if (n === 0) report.push(`  - Maße: ${r.rects.join(' · ')}`);
      // In GitHub Actions wird daraus eine Annotation — die ist auch dann
      // lesbar, wenn die Rohlogs nicht abrufbar sind.
      if (process.env.GITHUB_ACTIONS) console.log(`::error title=${label}::${p}${n === 0 ? ' || ' + r.rects.join(' · ') : ''}`);
    }
  } else {
    console.log(`✓ ${label}  (${Math.round(r.fps || 0)} fps)`);
  }
  await page.close();
}

await browser.close();
server.close();
if (process.env.GITHUB_STEP_SUMMARY && report.length) {
  await writeFile(process.env.GITHUB_STEP_SUMMARY, `## Layout-Befunde\n\n${report.join('\n')}\n`);
}
if (failures) {
  console.log(`\n${failures} von ${SIZES.length} Größen haben Probleme.`);
  process.exit(1);
}
console.log(`\nAlle ${SIZES.length} Größen in Ordnung.`);
