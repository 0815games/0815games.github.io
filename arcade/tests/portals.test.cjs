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

assert.equal(games.length, 5, 'es gibt genau fünf Spiele');
assert.deepEqual(games.map(game => game.id), ['pipboy', 'tiny-tycoon-towns', 'ironpath', 'schattengruft', 'stein-und-stahl']);
assert.equal((html.match(/class="world-node world-/g) || []).length, 5, 'alle fünf Spiele sind als Karten vorhanden');
assert.ok(!/<iframe\b/i.test(html), 'Spiele werden direkt geöffnet und nicht eingebettet');
assert.match(html, /data-dashboard-version="7\.4\.0"/);
assert.match(html, /<title>0815 Games — Game Library<\/title>/);
assert.match(html, /rel="manifest" href="manifest\.webmanifest\?v=7\.4\.0"/);
assert.match(html, /arcade\/dashboard\.css\?v=7\.4\.0/);
assert.match(html, /arcade\/dashboard\.js\?v=7\.4\.0/);
assert.match(html, /<nav class="atlas-board" id="atlas-board"/);
assert.equal((html.match(/class="world-node world-[^"]* is-active/g) || []).length, 1, 'exactly one game is expanded by default');
assert.ok(!/data-atlas-theme|data-atlas-theme-choice|atlas-theme-switch/i.test(html), 'there is no design picker or theme selection');
assert.ok(!/world-action|launcher-launch|launcher-step|data-world-step|launcher-world-picker/i.test(html), 'no Play buttons or bottom game navigation remain');
assert.match(html, /zweites Mal auf das Artwork/i, 'welcome help explains the second-tap launch');
assert.match(html, /arcade\/icons\/icon-192\.png\?v=4\.0\.0/, 'provided 0815 icon is used in launcher branding');
assert.match(html, /arcade\/favicon\.svg\?v=4\.0\.0/);
assert.equal((html.match(/data-world=/g) || []).length, 5, 'all games can be selected directly');
assert.match(html, /id="theme-help"/);
assert.match(html, /data-open-theme-help/);
assert.match(html, /data-close-theme-help/);
assert.match(html, /name="apple-mobile-web-app-capable" content="yes"/);
assert.match(html, /rel="apple-touch-icon" sizes="180x180"/);

const worldMap = new Map([
  ['pipboy', 'pipboy'], ['towns', 'tiny-tycoon-towns'], ['iron', 'ironpath'], ['crypt', 'schattengruft'], ['steel', 'stein-und-stahl'],
]);
for (const [worldId, gameId] of worldMap) {
  const game = games.find(item => item.id === gameId);
  assert.ok(game, `Metadaten vorhanden: ${gameId}`);
  assert.ok(html.includes(`data-world="${worldId}"`), `${game.title} is marked as a game card`);
  assert.ok(html.includes(`href="${game.path}"`), `${game.title} is directly linked`);
  assert.ok(html.includes(`src="${game.image}"`), `${game.title} uses its real artwork`);
  assert.ok(html.includes(game.description.replace(/&/g, '&amp;')), `${game.title} uses its game description`);
  assert.ok(fs.existsSync(path.join(root, game.path)), `Spiel vorhanden: ${game.path}`);
  assert.ok(fs.existsSync(path.join(root, game.image)), `Artwork vorhanden: ${game.image}`);
}

assert.match(css, /\.atlas-board\s*\{[^}]*display:\s*flex/s, 'the single launcher is a horizontal accordion');
assert.match(css, /\.world-node\.is-active\s*\{[^}]*flex:\s*2\.8 1 0/s, 'Accordion unfolds the selected game');
assert.match(css, /writing-mode:\s*vertical-rl/, 'collapsed cards remain readable as vertical spines');
assert.match(css, /world-node:not\(\.is-active\)/, 'unselected games remain compact');
assert.doesNotMatch(css, /data-atlas-theme|bento|cinematic|editorial|atlas-theme-switch|launcher-world-picker/i, 'obsolete design systems and controls are removed');
assert.match(css, /prefers-reduced-motion:\s*reduce/);
assert.match(css, /html, body\s*\{[^}]*overflow:\s*hidden/s, 'dashboard fits in the viewport without unnecessary scrolling');
assert.match(css, /@media \(max-width: 760px\)/, 'accordion has a mobile layout');
assert.match(css, /@media \(max-width: 760px\) and \(orientation: landscape\)/, 'landscape mobile devices are supported');

assert.match(source, /pointerup/);
assert.match(source, /Math\.abs\(deltaX\) < 42/, 'swiping changes the selected game');
assert.match(source, /window\.location\.assign/);
assert.match(source, /if \(index !== activeIndex\) \{\s*updateWorldSelection\(index\);\s*return;\s*\}\s*launchWorld\(world\);/, 'first tap selects; a second tap on the expanded artwork launches');
assert.match(source, /0815-launcher-welcome-accordion-v1/, 'first-entry help is shown once and remembered');
assert.match(source, /localStorage\.getItem\(welcomeKey\)/, 'welcome help is not repeated after dismissal');
assert.match(source, /localStorage\.setItem\(welcomeKey, 'seen'\)/, 'dismissal and close are remembered');
assert.doesNotMatch(source, /0815-atlas-theme|data-atlas-theme-choice|themeChoices|setTheme/, 'there is no theme selection or persistence');
assert.doesNotMatch(source, /world\.addEventListener\('pointerenter'/, 'selection does not change on hover; first tap selects');
assert.match(source, /navigator\.serviceWorker\.register\('\.\/sw\.js'/);

assert.equal(manifest.name, '0815 Games');
assert.equal(manifest.display, 'standalone');
assert.equal(manifest.start_url, './');
assert.equal(manifest.scope, './');
assert.equal(manifest.theme_color, '#09090b');
assert.equal(manifest.background_color, '#09090b');
assert.equal(manifest.icons.length, 3);
assert.equal(manifest.shortcuts.length, 5);
assert.deepEqual(manifest.shortcuts.map(shortcut => shortcut.url), games.map(game => game.path));
for (const icon of manifest.icons) {
  const file = path.join(root, icon.src);
  assert.ok(fs.existsSync(file), `PWA-Icon vorhanden: ${icon.src}`);
  const png = fs.readFileSync(file);
  assert.equal(png.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `${icon.src} ist ein PNG`);
  const [width, height] = icon.sizes.split('x').map(Number);
  assert.equal(png.readUInt32BE(16), width);
  assert.equal(png.readUInt32BE(20), height);
}
const appleIcon = fs.readFileSync(path.join(root, 'arcade/icons/apple-touch-icon.png'));
assert.equal(appleIcon.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
assert.equal(appleIcon.readUInt32BE(16), 180);
assert.equal(appleIcon.readUInt32BE(20), 180);
for (const iconPath of ['arcade/icons/apple-touch-icon.png', 'arcade/icons/favicon.ico', 'arcade/icons/favicon-16.png', 'arcade/icons/favicon-32.png', 'arcade/safari-pinned-tab.svg']) {
  assert.ok(fs.existsSync(path.join(root, iconPath)), `Browser-Icon vorhanden: ${iconPath}`);
}
assert.match(serviceWorker, /const CACHE_NAME = `\$\{CACHE_PREFIX\}7\.4\.0`/);
assert.match(serviceWorker, /\.\/arcade\/dashboard\.css\?v=7\.4\.0/);
assert.match(serviceWorker, /\.\/arcade\/dashboard\.js\?v=7\.4\.0/);
assert.match(serviceWorker, /caches\.open\(CACHE_NAME\)/);
const pipboyVersion = fs.readFileSync(path.join(root, 'PipBoy3000/shell/Version'), 'utf8').trim();
const pipboyMeta = games.find(game => game.id === 'pipboy');
assert.equal(pipboyMeta && pipboyMeta.version, pipboyVersion, 'arcade/games.json ist mit PipBoy3000/shell/Version synchron');
assert.ok(html.includes(`V${pipboyVersion}`), `Pip-Boy-Karte zeigt aktuelle Version V${pipboyVersion}`);
assert.match(source, /pipboy_save/);
assert.match(source, /ttt\.save\.v1\./);
assert.match(source, /stein-stahl\.save\.v1/);
assert.match(source, /PipBoy3000\/Version/);
assert.match(html, /Stein &amp; Stahl/, 'Stein & Stahl ist im Launcher verlinkt');
assert.ok(fs.existsSync(path.join(root, 'stein-und-stahl/assets/key-art.jpg')), 'Key-Art für Stein & Stahl vorhanden');
console.log('Dashboard-Tests bestanden: einziges Accordion-Design, fünf Spiele, Zwei-Tipp-Steuerung und PWA-Shell.');
