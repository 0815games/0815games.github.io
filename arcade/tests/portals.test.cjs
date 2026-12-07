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

assert.equal(games.length, 4, 'es gibt genau vier Spiele');
assert.deepEqual(games.map(game => game.id), ['pipboy', 'tiny-tycoon-towns', 'ironpath', 'schattengruft']);
assert.equal((html.match(/class="world-node world-/g) || []).length, 4, 'alle vier Spiele sind als Karten vorhanden');
assert.ok(!/<iframe\b/i.test(html), 'Spiele werden direkt geöffnet und nicht eingebettet');
assert.match(html, /data-dashboard-version="7\.2\.0"/);
assert.match(html, /<title>0815 Games — Game Library<\/title>/);
assert.match(html, /rel="manifest" href="manifest\.webmanifest\?v=7\.2\.0"/);
assert.match(html, /arcade\/dashboard\.css\?v=7\.2\.0/);
assert.match(html, /arcade\/dashboard\.js\?v=7\.2\.0/);
assert.match(html, /data-atlas-theme="accordion"/);
assert.ok(!html.includes('world-action'), 'no visible per-card Play buttons; artwork is the launch surface');
assert.ok(!html.includes('launcher-launch'), 'no duplicate global Play button remains');
assert.ok(!html.includes('launcher-step') && !html.includes('data-world-step'), 'bottom arrow controls are removed');
assert.match(html, /zweites Mal auf das Artwork/i, 'welcome help explains the second-tap launch');
assert.match(html, /arcade\/icons\/icon-192\.png\?v=4\.0\.0/, 'bereitgestelltes 0815-Icon erscheint im Launcher-Branding');
assert.match(html, /arcade\/favicon\.svg\?v=4\.0\.0/);
assert.equal((html.match(/data-atlas-theme-choice=/g) || []).length, 4, 'nur die vier angefragten Blueprint-Layouts sind auswählbar');
for (const theme of ['bento', 'cinematic', 'accordion', 'editorial']) {
  assert.ok(html.includes(`data-atlas-theme-choice="${theme}"`), `${theme} ist auswählbar`);
  assert.ok(css.includes(`body[data-atlas-theme=${theme}]`), `${theme} besitzt ein eigenes Layout`);
  assert.ok(source.includes(`['${theme}'`), `${theme} besitzt Interaktions- und Hilfetext`);
}
assert.match(html, /id="atlas-board"/);
assert.equal((html.match(/data-world-select=/g) || []).length, 4, 'Spielauswahl kann jedes Spiel direkt anwählen');
assert.match(html, /id="theme-help"/);
assert.match(html, /data-open-theme-help/);
assert.match(html, /name="apple-mobile-web-app-capable" content="yes"/);
assert.match(html, /rel="apple-touch-icon" sizes="180x180"/);

const worldMap = new Map([
  ['pipboy', 'pipboy'], ['towns', 'tiny-tycoon-towns'], ['iron', 'ironpath'], ['crypt', 'schattengruft'],
]);
for (const [worldId, gameId] of worldMap) {
  const game = games.find(item => item.id === gameId);
  assert.ok(game, `Metadaten vorhanden: ${gameId}`);
  assert.ok(html.includes(`data-world="${worldId}"`), `${game.title} ist als Karte markiert`);
  assert.ok(html.includes(`href="${game.path}"`), `${game.title} ist direkt verlinkt`);
  assert.ok(html.includes(`src="${game.image}"`), `${game.title} nutzt sein echtes Artwork`);
  assert.ok(html.includes(game.description), `${game.title} nutzt die Spielbeschreibung`);
  assert.ok(fs.existsSync(path.join(root, game.path)), `Spiel vorhanden: ${game.path}`);
  assert.ok(fs.existsSync(path.join(root, game.image)), `Artwork vorhanden: ${game.image}`);
}

assert.match(css, /grid-template-columns:3fr 1fr 1fr/ , 'Bento nutzt asymmetrisches 3-Slot-Grid');
assert.match(css, /data-slot=hero/);
assert.match(css, /data-slot=wide/);
assert.match(css, /data-slot=small-a/);
assert.match(css, /\.launcher-world-picker\{flex:1;justify-content:stretch;gap:12px\}/, 'cinematic dock displays all four titles in a single row');
assert.match(css, /body\[data-atlas-theme=bento\] \.launcher-controls,body\[data-atlas-theme=accordion\] \.launcher-controls\{display:none\}/, 'card-based designs do not show redundant bottom controls');
assert.match(css, /body\[data-atlas-theme=cinematic\] \.launcher-controls\{display:flex;right:9px;bottom:max\(8px,env\(safe-area-inset-bottom\)\);left:9px;min-height:48px/, 'cinematic keeps only its game selector dock');
assert.match(css, /flex:2\.8 1 0/ , 'Accordion entfaltet das aktive Spiel deutlich');
assert.match(css, /writing-mode:vertical-rl/);
assert.match(css, /grid-template-columns:minmax\(320px,45%\) 1fr/ , 'Editorial zeigt Index und Artwork als Split');
assert.match(css, /filter:grayscale\(1\)/);
assert.match(css, /@keyframes cinema-fade/);
assert.match(css, /@keyframes editorial-reveal/);
assert.match(css, /prefers-reduced-motion:reduce/);
assert.match(css, /html,body\{width:100%;height:100%;min-width:320px;margin:0;overflow:hidden;overscroll-behavior:none/, 'Dashboard bleibt ohne unnötiges Scrollen im Viewport');
assert.match(css, /\.launcher-world-picker button\{[^}]*touch-action:manipulation/);
assert.match(css, /\.atlas-theme-switch button\{width:44px;height:44px;font-size:8px\}/, 'Mobile-Layoutschalter trifft sich zuverlässig per Touch');
assert.match(css, /\.launcher-world-picker button\{min-width:0;height:44px/, 'Spielauswahl bleibt auf Mobilgeräten gut antippbar');
assert.match(css, /@media\(max-width:760px\)/, 'Layouts haben mobile Varianten');
assert.match(css, /@media\(max-width:760px\) and \(orientation:landscape\)/, 'Landscape-Mobilgeräte werden unterstützt');
assert.match(source, /data-world-select/);
assert.match(source, /pointerup/);
assert.match(source, /Math\.abs\(deltaX\) < 42/, 'Wischen wechselt das Spiel');
assert.match(source, /window\.location\.assign/);
assert.match(source, /if \(index !== activeIndex\) \{\s*updateWorldSelection\(index\);\s*return;\s*\}\s*launchWorld\(world\);/, 'first card click selects; clicking the expanded card launches the game');
assert.match(source, /localStorage\.setItem\('0815-atlas-theme-v8'/, 'Layoutwahl wird gespeichert');
assert.match(source, /localStorage\.getItem\('0815-atlas-theme-v8'/, 'Layoutwahl wird beim nächsten Besuch wiederhergestellt');
assert.match(source, /0815-launcher-welcome-v8/, 'first-entry help is shown once and then remembered');
assert.doesNotMatch(source, /world\.addEventListener\('pointerenter'/, 'accordion selection does not auto-change on hover; first click selects');
assert.match(source, /navigator\.serviceWorker\.register\('\.\/sw\.js'/);

assert.equal(manifest.name, '0815 Games');
assert.equal(manifest.display, 'standalone');
assert.equal(manifest.start_url, './');
assert.equal(manifest.scope, './');
assert.equal(manifest.theme_color, '#09090b');
assert.equal(manifest.background_color, '#09090b');
assert.equal(manifest.icons.length, 3);
assert.equal(manifest.shortcuts.length, 4);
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
assert.match(serviceWorker, /const CACHE_NAME = `\$\{CACHE_PREFIX\}7\.2\.0`/);
assert.match(serviceWorker, /\.\/arcade\/dashboard\.css\?v=7\.2\.0/);
assert.match(serviceWorker, /\.\/arcade\/dashboard\.js\?v=7\.2\.0/);
assert.match(serviceWorker, /caches\.open\(CACHE_NAME\)/);
assert.match(html, /<span>V14\.0\.70<\/span>/, 'Pip-Boy-Karte zeigt aktuelle Version');
console.log('Dashboard-Tests bestanden: vier Blueprint-Layouts, vier Spiele, Touch-Steuerung und PWA-Shell.');
