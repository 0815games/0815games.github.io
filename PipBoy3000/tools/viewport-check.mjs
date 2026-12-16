// Playwright-Viewport-Prüfung für Root-Arcade und Pip-Boy 3003
// Prüft Desktop (1280x800), Mobile Portrait (390x844) und Mobile Landscape (844x390)
// auf JS-Laufzeitfehler, horizontale Überläufe und sichtbare Hauptelemente.
//
// Aufruf: node tools/viewport-check.mjs
import http from 'node:http';
import {readFile, stat} from 'node:fs/promises';
import {dirname, extname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const TOOLS_DIR = dirname(fileURLToPath(import.meta.url));
const PIPBOY_ROOT = resolve(TOOLS_DIR, '..');
const REPO_ROOT = resolve(PIPBOY_ROOT, '..');

export const VIEWPORTS = Object.freeze([
  {name: 'desktop', width: 1280, height: 800},
  {name: 'mobile-portrait', width: 390, height: 844},
  {name: 'mobile-landscape', width: 844, height: 390}
]);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.md': 'text/markdown; charset=utf-8',
  '.log': 'text/plain; charset=utf-8'
};

function createStaticServer(rootDir) {
  return http.createServer(async (req, res) => {
    try {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
      let relPath = decodeURIComponent(reqUrl.pathname).replace(/^\/+/, '');
      if (!relPath || relPath.endsWith('/')) relPath += 'index.html';
      const target = resolve(rootDir, relPath);
      if (!target.startsWith(rootDir)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      const st = await stat(target).catch(() => null);
      const filePath = (st && st.isDirectory()) ? join(target, 'index.html') : target;
      const data = await readFile(filePath);
      const ext = extname(filePath).toLowerCase();
      res.writeHead(200, {'Content-Type': MIME[ext] || 'application/octet-stream'});
      res.end(data);
    } catch {
      res.writeHead(404);
      res.end('Not found');
    }
  });
}

async function runChecks() {
  let playwrightMod;
  try {
    playwrightMod = await import(process.env.PLAYWRIGHT_PATH || 'playwright');
  } catch {
    console.error('Playwright ist nicht installiert. Für den lokalen Lauf: npm install --no-save playwright && npx playwright install chromium');
    process.exit(1);
  }
  const {chromium} = playwrightMod;
  const server = createStaticServer(REPO_ROOT);
  await new Promise(resolveListen => server.listen(0, '127.0.0.1', resolveListen));
  const {port} = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  let browser;
  try {
    browser = await chromium.launch({headless: true});
  } catch {
    browser = await chromium.launch({headless: true, channel: 'chrome'});
  }
  const errors = [];

  try {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({viewport: {width: vp.width, height: vp.height}});
      const page = await context.newPage();
      const pageErrors = [];
      page.on('pageerror', err => pageErrors.push(String(err)));

      // 1. Root-Arcade-Launcher
      await page.goto(`${baseUrl}/index.html`, {waitUntil: 'domcontentloaded'});
      await page.evaluate(() => { try { localStorage.setItem('0815-launcher-welcome-accordion-v1', 'seen'); } catch {} });
      await page.reload({waitUntil: 'networkidle'});
      const arcadeCheck = await page.evaluate(() => {
        const doc = document.documentElement;
        const board = document.getElementById('atlas-board');
        const cards = [...document.querySelectorAll('.world-node')];
        return {
          overflow: doc.scrollWidth > doc.clientWidth + 2,
          scrollW: doc.scrollWidth,
          clientW: doc.clientWidth,
          cardsCount: cards.length,
          boardWidth: board ? board.getBoundingClientRect().width : 0
        };
      });
      if (arcadeCheck.overflow) errors.push(`[${vp.name}] Root-Arcade horizontaler Überlauf: ${arcadeCheck.scrollW} > ${arcadeCheck.clientW}`);
      if (arcadeCheck.cardsCount !== 5) errors.push(`[${vp.name}] Root-Arcade erwartet 5 Spielkarten, gefunden: ${arcadeCheck.cardsCount}`);
      if (arcadeCheck.boardWidth <= 100) errors.push(`[${vp.name}] Root-Arcade #atlas-board nicht sichtbar`);

      // 2. Pip-Boy 3003 Login + Offline-Start
      await page.goto(`${baseUrl}/PipBoy3000/index.html`, {waitUntil: 'networkidle'});
      await page.waitForSelector('#login-screen:not(.hidden), #new-char-modal:not(.hidden), #game-screen:not(.hidden)', {timeout: 10000});
      const loginCheck = await page.evaluate(() => {
        const doc = document.documentElement;
        const box = document.getElementById('login-box');
        const rect = box ? box.getBoundingClientRect() : null;
        return {
          overflow: doc.scrollWidth > doc.clientWidth + 2,
          scrollW: doc.scrollWidth,
          clientW: doc.clientWidth,
          hasGame: typeof window.Game === 'object' && typeof window.UI === 'object',
          loginRectOk: !rect || (rect.width > 120 && rect.height > 100)
        };
      });
      if (loginCheck.overflow) errors.push(`[${vp.name}] Pip-Boy Login horizontaler Überlauf: ${loginCheck.scrollW} > ${loginCheck.clientW}`);
      if (!loginCheck.hasGame) errors.push(`[${vp.name}] Pip-Boy window.Game/window.UI nicht geladen`);
      if (!loginCheck.loginRectOk) errors.push(`[${vp.name}] Pip-Boy #login-box BoundingBox ungültig`);

      const offlineBtn = await page.$('#btn-start-offline, button[onclick*="startOffline"]');
      if (offlineBtn) {
        await offlineBtn.click();
        await page.waitForTimeout(350);
        const postStartOverflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2);
        if (postStartOverflow) errors.push(`[${vp.name}] Pip-Boy nach Offline-Start horizontaler Überlauf`);
      }

      if (pageErrors.length > 0) {
        errors.push(`[${vp.name}] JS-Fehler: ${pageErrors.join(' | ')}`);
      }
      await context.close();
      console.log(`✓ Viewport ${vp.name} (${vp.width}x${vp.height}) geprüft`);
    }
  } finally {
    await browser.close();
    server.close();
  }

  if (errors.length > 0) {
    console.error('Viewport-Prüfung fehlgeschlagen:\n- ' + errors.join('\n- '));
    process.exit(1);
  }
  console.log('Alle Playwright-Viewport-Checks bestanden.');
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runChecks().catch(err => {
    console.error(err);
    process.exit(1);
  });
}
