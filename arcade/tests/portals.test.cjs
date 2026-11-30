'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'arcade/dashboard.css'), 'utf8');
const source = fs.readFileSync(path.join(root, 'arcade/dashboard.js'), 'utf8');
const games = JSON.parse(fs.readFileSync(path.join(root, 'arcade/games.json'), 'utf8'));
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
const serviceWorker = fs.readFileSync(path.join(root, 'sw.js'), 'utf8');

assert.equal(games.length, 4, 'der Atlas enthält genau vier Spielwelten');
assert.deepEqual(games.map(game => game.id), ['pipboy', 'tiny-tycoon-towns', 'ironpath', 'schattengruft']);
assert.equal((html.match(/class="world-node world-/g) || []).length, 4, 'alle vier Atlas-Orte sind direkt auswählbar');
assert.ok(!/<iframe\b/i.test(html), 'Spiele werden direkt geöffnet und nicht eingebettet');
assert.ok(!fs.existsSync(path.join(root, '2')), 'die frühere Testversion /2 ist entfernt');
assert.ok(!html.includes('/2/'), 'die Startseite verweist nicht mehr auf eine separate Testversion');
assert.match(html, /data-dashboard-version="6\.1\.0"/);
assert.match(html, /<title>0815 Games — Spielwelten-Atlas<\/title>/);
assert.match(html, /rel="manifest" href="manifest\.webmanifest\?v=6\.1\.0"/);
assert.match(html, /arcade\/dashboard\.css\?v=6\.1\.0/);
assert.match(html, /arcade\/dashboard\.js\?v=6\.1\.0/);
assert.match(html, /data-atlas-theme="atlas"/);
assert.equal((html.match(/data-atlas-theme-choice=/g) || []).length, 5, 'oben rechts stehen fünf Designvarianten zum Umschalten');
for (const theme of ['atlas', 'arcade', 'dossier', 'terminal', 'cinema']) assert.ok(html.includes(`data-atlas-theme-choice="${theme}"`), `Designvariante ${theme} ist auswählbar`);
assert.ok(!html.includes('mobile-fullscreen.css'));
assert.ok(!html.includes('href=""'), 'keine leeren Stylesheet-Links');
assert.match(html, /id="atlas-board"/);
assert.match(html, /class="atlas-routes"/);
assert.match(html, /class="atlas-hub"/);
assert.equal((html.match(/data-world-select=/g) || []).length, 4, 'Launcher-Steuerung kann alle vier Welten wählen');
assert.match(html, /id="theme-help"/);
assert.match(html, /data-open-theme-help/);
assert.match(html, /name="apple-mobile-web-app-capable" content="yes"/);
assert.match(html, /rel="apple-touch-icon" sizes="180x180"/);

const worlds = ['pipboy', 'towns', 'iron', 'crypt'];
for (const world of worlds) {
  assert.ok(html.includes(`data-world="${world}"`), `${world} ist als Atlas-Ziel markiert`);
  assert.ok(html.includes(`class="route route-${world}"`), `${world} hat eine eigene SVG-Route`);
}
for (const game of games) {
  assert.ok(fs.existsSync(path.join(root, game.path)), `Spiel vorhanden: ${game.path}`);
  assert.ok(fs.existsSync(path.join(root, game.image)), `Artwork vorhanden: ${game.image}`);
  assert.ok(html.includes(`href="${game.path}"`), `Spiel ist direkt verlinkt: ${game.path}`);
  assert.ok(html.includes(`src="${game.image}"`), `Artwork ist im Atlas eingebunden: ${game.image}`);
}

assert.match(css, /grid-template-columns:repeat\(4,minmax\(0,1fr\)\)/);
assert.match(css, /grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
assert.match(css, /orientation:landscape/);
assert.match(css, /pointer:coarse/);
assert.match(css, /html,body\{width:100%;height:100%;overflow:hidden;overscroll-behavior:none\}/, 'mobile dashboard remains fixed without page panning');
assert.match(css, /\.atlas-theme-switch button\{width:44px;height:44px;font-size:10px;touch-action:manipulation\}/, 'mobile theme controls have reliable touch targets');
assert.match(css, /prefers-reduced-motion:reduce/);
assert.match(css, /grid-template-columns:repeat\(4,minmax\(0,1fr\).*grid-template-rows:1fr/,
  'Arcade uses a cabinet wall of four upright marquees');
assert.match(css, /body\[data-atlas-theme="dossier"\] \.atlas-board\{[^}]*grid-template-columns:1fr;grid-template-rows:repeat\(4,minmax\(0,1fr\)\)/,
  'Dossier is an editorial four-row paper file list');
assert.match(css, /@keyframes terminal-scan/);
assert.match(css, /body\[data-atlas-theme="cinema"\] \.world-pipboy\{grid-column:1;grid-row:1\/4\}/,
  'Cinema uses one feature poster and a three-item side programme');
assert.match(source, /themeNames\.get\(theme\)/, 'theme picker identifies the selected art direction');
assert.match(source, /data-world-step/);
assert.match(source, /data-world-select/);
assert.match(source, /pointerup/);
assert.match(source, /document\.body\.dataset\.atlasTheme === 'atlas' \|\| !event\.isPrimary/, 'all single-world launchers accept horizontal swipes');
assert.match(css, /body\[data-atlas-theme="arcade"\] \.atlas-board,body\[data-atlas-theme="dossier"\] \.atlas-board,body\[data-atlas-theme="terminal"\] \.atlas-board,body\[data-atlas-theme="cinema"\] \.atlas-board\{touch-action:pan-y\}/);
assert.match(css, /body\[data-atlas-theme="dossier"\] \.launcher-controls,body\[data-atlas-theme="terminal"\] \.launcher-controls,body\[data-atlas-theme="cinema"\] \.launcher-controls\{display:grid/);
assert.match(source, /localStorage\.setItem\(`0815-launcher-help-\$\{theme\}`/);
assert.match(css, /body\[data-atlas-theme="arcade"\] \.world-node:not\(\.is-active\)/);
assert.match(css, /body\[data-atlas-theme="dossier"\] \.world-node:not\(\.is-active\)/);
assert.match(css, /body\[data-atlas-theme="cinema"\] \.world-node:not\(\.is-active\)/);
assert.match(css, /@keyframes arcade-insert/);
assert.match(css, /@keyframes dossier-open/);
assert.match(css, /@keyframes terminal-type-in/);
assert.match(css, /@keyframes cinema-cut-in/);
assert.match(css, /\.theme-help-card/);
assert.match(css, /\.world-node:hover/);
assert.match(css, /\.atlas-board\.is-launching/);
for (const theme of ['arcade', 'dossier', 'terminal', 'cinema']) {
  assert.match(css, new RegExp(`body\\[data-atlas-theme="${theme}"\\]`), `${theme} besitzt eigene Layoutregeln`);
}
assert.match(css, /data-focus="towns"/);
assert.match(css, /grid-template-rows:repeat\(4,minmax\(0,1fr\)\)/, 'Terminal zeigt eine vierzeilige Listenansicht');
assert.match(css, /\.world-pipboy\{grid-column:1;grid-row:1\/4\}/, 'Cinema zeigt eine große Feature-Kachel mit Nebenangeboten');
assert.match(css, /route-arrive/);
assert.match(css, /url\('\.\.\/IronPath\/assets\/fonts\/black-ops-one\.woff2'\)/);
assert.ok(fs.existsSync(path.join(root, 'IronPath/assets/fonts/black-ops-one.woff2')));
assert.match(source, /route-\$\{world\.dataset\.world\}/);
assert.match(source, /window\.location\.assign/);
assert.match(source, /data-atlas-theme-choice/);
assert.match(source, /localStorage\.setItem\('0815-atlas-theme'/);
assert.match(source, /prefers-reduced-motion/);
assert.match(source, /navigator\.serviceWorker\.register\('\.\/sw\.js'/);

assert.equal(manifest.name, '0815 Games');
assert.equal(manifest.display, 'standalone');
assert.equal(manifest.start_url, './');
assert.equal(manifest.scope, './');
assert.equal(manifest.icons.length, 3, 'Manifest enthält 192px-, 512px- und Maskable-Icons');
assert.equal(manifest.shortcuts.length, 4, 'Manifest-Kurzbefehle verlinken alle Spiele');
assert.deepEqual(manifest.shortcuts.map(shortcut => shortcut.url), games.map(game => game.path));
for (const icon of manifest.icons) {
  const file = path.join(root, icon.src);
  assert.ok(fs.existsSync(file), `PWA-Icon vorhanden: ${icon.src}`);
  const png = fs.readFileSync(file);
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${icon.src} ist ein PNG`);
  const [width, height] = icon.sizes.split('x').map(Number);
  assert.equal(png.readUInt32BE(16), width, `${icon.src} hat die deklarierte Breite`);
  assert.equal(png.readUInt32BE(20), height, `${icon.src} hat die deklarierte Höhe`);
}
for (const iconPath of ['arcade/icons/apple-touch-icon.png', 'arcade/icons/favicon.ico', 'arcade/icons/favicon-16.png', 'arcade/icons/favicon-32.png', 'arcade/safari-pinned-tab.svg']) {
  assert.ok(fs.existsSync(path.join(root, iconPath)), `iOS-/Browser-Icon vorhanden: ${iconPath}`);
}

assert.match(serviceWorker, /const CACHE_NAME = `\$\{CACHE_PREFIX\}6\.1\.0`/);
assert.match(serviceWorker, /\.\/arcade\/dashboard\.css\?v=6\.1\.0/);
assert.match(serviceWorker, /\.\/arcade\/dashboard\.js\?v=6\.1\.0/);
assert.ok(!serviceWorker.includes('mobile-fullscreen.css'));
assert.match(serviceWorker, /\.\/IronPath\/assets\/fonts\/black-ops-one\.woff2/);
assert.match(serviceWorker, /\.\/arcade\/art\/schattengruft-artwork\.jpg/);
assert.match(serviceWorker, /caches\.open\(CACHE_NAME\)/);
console.log('Dashboard-Tests bestanden: vier Spielwelten, fünf Layouts, responsive Ansicht und PWA-Shell.');
