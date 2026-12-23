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
  const launchArgs = [
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-webgl',
    '--ignore-gpu-blocklist'
  ];
  let browser;
  try {
    browser = await chromium.launch({headless: true, args: launchArgs});
  } catch {
    browser = await chromium.launch({headless: true, channel: 'chrome', args: launchArgs});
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

      const offlineBtn = await page.$('#btn-offline, #btn-start-offline, button[onclick*="startOffline"]');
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

    await runWebGL3dSmokeCheck(browser, baseUrl, errors);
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

export async function runWebGL3dSmokeCheck(browser, baseUrl, errors) {
  const context = await browser.newContext({
    viewport: {width: 1280, height: 800},
    deviceScaleFactor: 2
  });
  const page = await context.newPage();
  const pageErrors = [];
  page.on('pageerror', err => pageErrors.push(String(err)));

  try {
    await page.goto(`${baseUrl}/PipBoy3000/index.html`, {waitUntil: 'networkidle'});
    await page.evaluate(() => {
      try {
        localStorage.setItem('pipboy_boot_seen', '1');
        localStorage.setItem('pipboy_settings', JSON.stringify({
          renderMode: '3d',
          quality3d: 'medium',
          autoQuality3d: true
        }));
      } catch {}
    });
    await page.reload({waitUntil: 'networkidle'});
    await page.waitForSelector('#btn-offline', {timeout: 15000});
    await page.click('#btn-offline');
    await page.waitForSelector('#game-screen:not(.hidden)', {timeout: 25000});
    await page.waitForSelector('#world3d-canvas', {timeout: 25000});

    // Kurz mehrere Frames rendern lassen & Event-Loop-Reaktivität (Backpressure) prüfen
    await page.waitForTimeout(450);
    const mapState = await page.evaluate(async () => {
      const t0 = performance.now();
      await new Promise(r => setTimeout(r, 20));
      const loopLagMs = performance.now() - t0;
      const canvas = document.getElementById('world3d-canvas');
      const rect = canvas ? canvas.getBoundingClientRect() : null;
      const eng = window.World3DEngine;
      const stats = window.World3D && typeof window.World3D.getPerfStats === 'function'
        ? window.World3D.getPerfStats()
        : null;
      return {
        supportsWebGL: Boolean(window.World3D && window.World3D.supportsWebGL && window.World3D.supportsWebGL()),
        isActive: Boolean(window.World3D && window.World3D.isActive && window.World3D.isActive()),
        isMounted: Boolean(eng && eng.isMounted && eng.isMounted()),
        floorCastShadow: Boolean(eng && eng.floorMesh && eng.floorMesh.castShadow),
        canvasWidth: rect ? rect.width : 0,
        canvasHeight: rect ? rect.height : 0,
        loopLagMs,
        hasStats: Boolean(stats),
        lastDrawAt: window.Game ? window.Game._lastDrawAt : 0
      };
    });

    if (!mapState.supportsWebGL) errors.push('[webgl-3d] WebGL wird im Chromium-SwiftShader-Kontext nicht unterstützt');
    if (!mapState.isActive || !mapState.isMounted) errors.push('[webgl-3d] Sektor-3D-Bühne nicht gemountet');
    if (mapState.floorCastShadow) errors.push('[webgl-3d] floorMesh.castShadow sollte false sein');
    if (mapState.canvasWidth < 100 || mapState.canvasHeight < 100) errors.push('[webgl-3d] #world3d-canvas hat ungültige Größe');
    if (mapState.loopLagMs > 1200) errors.push(`[webgl-3d] Event-Loop blockiert (${Math.round(mapState.loopLagMs)} ms)`);
    if (!(mapState.lastDrawAt > 0)) errors.push('[webgl-3d] Game._lastDrawAt wurde nicht aktualisiert');

    // 3D-Kameramodus-Pill (#world3d-cam-btn) & Preset-Zyklus (ISO -> FOLGE -> TAKTIK) prüfen
    await page.evaluate(() => {
      if (window.UI && typeof window.UI.closeDialog === 'function') window.UI.closeDialog();
      const ov = document.getElementById('ui-dialog-overlay');
      if (ov) ov.style.display = 'none';
      if (window.Game && window.Game.state) window.Game.state.inDialog = false;
    });
    await page.waitForSelector('#world3d-cam-btn', {timeout: 10000});
    await page.click('#world3d-cam-btn');
    await page.waitForTimeout(120);
    const presetAfter1 = await page.evaluate(() => window.World3D && window.World3D.getCameraPreset && window.World3D.getCameraPreset());
    await page.click('#world3d-cam-btn');
    await page.waitForTimeout(120);
    const presetAfter2 = await page.evaluate(() => window.World3D && window.World3D.getCameraPreset && window.World3D.getCameraPreset());
    if (presetAfter1 !== 'chase' || presetAfter2 !== 'top') {
      errors.push(`[webgl-3d] #world3d-cam-btn Zyklus unerwartet (${presetAfter1} -> ${presetAfter2})`);
    }
    await page.waitForSelector('#world3d-compass-btn', {timeout: 10000});
    await page.click('#world3d-compass-btn');
    await page.waitForTimeout(80);
    const yawAfterCompass = await page.evaluate(() => window.World3DEngine && window.World3DEngine.orbit ? window.World3DEngine.orbit.yaw : -1);
    if (Math.abs(yawAfterCompass) > 0.001) {
      errors.push(`[webgl-3d] #world3d-compass-btn hat Kamerawinkel nicht nach Norden zurückgesetzt (yaw=${yawAfterCompass})`);
    }
    await page.evaluate(() => window.World3D && window.World3D.setCameraPreset && window.World3D.setCameraPreset('iso'));

    // Weltkarte 3D-Hologramm prüfen
    await page.evaluate(() => window.UI && window.UI.switchView('worldmap'));
    await page.waitForSelector('#worldmap-holo-canvas', {timeout: 15000});
    const wmMounted = await page.evaluate(() => Boolean(window.World3DEngine && window.World3DEngine.isWorldMapMounted && window.World3DEngine.isWorldMapMounted()));
    if (!wmMounted) errors.push('[webgl-3d] WorldMap-Hologramm (#worldmap-holo-canvas) nicht gemountet');

    // Zurück zur Sektorkarte & V.A.T.S.-3D-Bühne prüfen
    await page.evaluate(() => window.UI && window.UI.switchView('map'));
    await page.waitForTimeout(250);
    await page.evaluate(() => {
      if (window.Combat && typeof window.Combat.start === 'function') {
        window.Combat.start('radRoach');
      }
    });
    await page.waitForSelector('#vats-3d-canvas', {timeout: 15000});
    const vatsMounted = await page.evaluate(() => Boolean(window.World3DEngine && window.World3DEngine.isVatsMounted && window.World3DEngine.isVatsMounted()));
    if (!vatsMounted) errors.push('[webgl-3d] V.A.T.S.-3D-Bühne (#vats-3d-canvas) nicht gemountet');

    if (pageErrors.length > 0) {
      errors.push(`[webgl-3d] JS-Fehler: ${pageErrors.join(' | ')}`);
    }
    console.log('✓ WebGL-3D-E2E (Sektorkarte, Weltkarte, V.A.T.S. bei DPR 2) geprüft');

    // Mobile-Portrait 3D-Responsive-Prüfung (390x844, DPR 2)
    await page.setViewportSize({width: 390, height: 844});
    await page.evaluate(() => {
      if (window.Combat) {
        window.Combat.enemy = null;
        window.Combat._isAttacking = false;
      }
      if (window.Game && window.Game.state) {
        window.Game.state.enemy = null;
        window.Game.state.inCombat = false;
        window.Game.state.view = 'map';
      }
      if (window.UI && typeof window.UI.switchView === 'function') {
        return window.UI.switchView('map');
      }
    });
    await page.waitForSelector('#world3d-canvas', {timeout: 15000});
    await page.waitForTimeout(250);
    const mobile3d = await page.evaluate(() => {
      const doc = document.documentElement;
      const c = document.getElementById('world3d-canvas');
      const r = c ? c.getBoundingClientRect() : null;
      return {
        overflow: doc.scrollWidth > doc.clientWidth + 2,
        scrollW: doc.scrollWidth,
        clientW: doc.clientWidth,
        canvasW: r ? r.width : 0,
        canvasH: r ? r.height : 0,
        camBtnVisible: Boolean(document.getElementById('world3d-cam-btn'))
      };
    });
    if (mobile3d.overflow) errors.push(`[webgl-3d-mobile] Horizontaler Überlauf: ${mobile3d.scrollW} > ${mobile3d.clientW}`);
    if (mobile3d.canvasW < 100 || mobile3d.canvasH < 100) errors.push('[webgl-3d-mobile] #world3d-canvas auf Mobile ungültig');
    if (!mobile3d.camBtnVisible) errors.push('[webgl-3d-mobile] #world3d-cam-btn auf Mobile unsichtbar');
    console.log('✓ WebGL-3D-Mobile (390x844 DPR 2) geprüft');
  } finally {
    await context.close();
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  runChecks().catch(err => {
    console.error(err);
    process.exit(1);
  });
}
