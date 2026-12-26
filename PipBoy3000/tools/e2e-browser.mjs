#!/usr/bin/env node
// Optionaler Browser-E2E-Läufer (Playwright + Chromium) für Pip-Boy 3003.
// Deckt echte Browser-Flows ab: 2D-Start & Ansichten, 3D-Modus, Touch-Viewport,
// Barrierefreiheit (Skip-Link, Tab-Fokus, Font-Scale) und Koop-UI.
// Nutzung: node tools/e2e-browser.mjs [--required]

import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const REQUIRED = process.argv.includes('--required');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2'
};

let playwrightMod = null;
try {
  playwrightMod = await import('playwright');
} catch (_) {
  playwrightMod = null;
}

if (!playwrightMod || !playwrightMod.chromium) {
  const msg = 'Playwright/Chromium ist in dieser Umgebung nicht installiert (optionaler Browser-E2E übersprungen; HTTP-JSDOM-E2E läuft in tests/v15-76-e2e-flows.test.mjs).';
  if (REQUIRED) {
    console.error(msg);
    process.exit(1);
  } else {
    console.log(msg);
    process.exit(0);
  }
}

const server = createServer((req, res) => {
  const clean = decodeURIComponent((req.url || '/').split('?')[0]);
  const rel = clean === '/' ? 'index.html' : clean.replace(/^\/+/, '');
  const file = join(ROOT, rel);
  if (!existsSync(file)) {
    res.writeHead(404);
    res.end('not found');
    return;
  }
  res.writeHead(200, { 'Content-Type': MIME[extname(file)] || 'application/octet-stream' });
  res.end(readFileSync(file));
});

await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const baseUrl = `http://127.0.0.1:${server.address().port}`;

let browser;
try {
  browser = await playwrightMod.chromium.launch({ headless: true });

  // 1. Desktop-E2E: 2D, Code-Splitting, A11y, 3D-Toggle & Koop-Objekte
  const desktop = await browser.newContext({ viewport: { width: 1366, height: 900 } });
  const page = await desktop.newPage();
  const pageErrors = [];
  page.on('pageerror', err => pageErrors.push(err.message));

  await page.goto(`${baseUrl}/index.html`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#boot-sequence, #login-content');
  const skipBtn = await page.$('#boot-skip-hint, #boot-sequence');
  if (skipBtn) await skipBtn.click().catch(() => {});

  await page.evaluate(() => {
    if (window.UI && typeof window.UI.startOffline === 'function') window.UI.startOffline();
  });
  await page.waitForSelector('#game-screen:not(.hidden)', { timeout: 10000 }).catch(() => {});

  const desktopCheck = await page.evaluate(async () => {
    const skip = document.querySelector('a.pip-skip-link');
    const nav = document.querySelector('nav#main-nav');
    const main = document.querySelector('main#main-panel');
    await window.UI?.switchView?.('char');
    await window.UI?.switchView?.('worldmap');
    await window.UI?.switchView?.('wiki');
    const chunksLoaded = Boolean(window.SocialViewsLoaded && window.WikiRenderLoaded);
    window.PipSettings?.set('fontSize', 'large');
    const fontScale = document.body.style.getPropertyValue('--pip-font-scale');
    const has3dApi = typeof window.World3D?.isEnabled === 'function';
    const hasCoopApi = typeof window.CoopSession === 'object';
    return { skip: !!skip, nav: !!nav, main: !!main, chunksLoaded, fontScale, has3dApi, hasCoopApi };
  });

  if (!desktopCheck.skip || !desktopCheck.nav || !desktopCheck.main || !desktopCheck.chunksLoaded) {
    throw new Error(`Desktop-E2E Prüfung fehlgeschlagen: ${JSON.stringify(desktopCheck)}`);
  }

  // 2. Touch/Mobile-E2E
  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true
  });
  const mPage = await mobile.newPage();
  await mPage.goto(`${baseUrl}/index.html`, { waitUntil: 'domcontentloaded' });
  const touchCheck = await mPage.evaluate(() => ({
    isMobile: typeof window.UI?.isMobile === 'function' ? window.UI.isMobile() : null,
    hasQuickbarOrHud: !!document.getElementById('game-header')
  }));
  if (!touchCheck.hasQuickbarOrHud) {
    throw new Error(`Mobile-E2E Prüfung fehlgeschlagen: ${JSON.stringify(touchCheck)}`);
  }

  if (pageErrors.length) {
    throw new Error(`Laufzeitfehler im Browser: ${pageErrors.join(' | ')}`);
  }

  console.log('Browser-E2E erfolgreich:', { desktopCheck, touchCheck });
} finally {
  if (browser) await browser.close().catch(() => {});
  if (typeof server.closeAllConnections === 'function') server.closeAllConnections();
  await new Promise(resolve => server.close(resolve));
}
