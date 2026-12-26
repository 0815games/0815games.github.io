// Pip-Boy 3003 - Build
//
// GitHub Pages liefert dieses Repository direkt aus dem Branch main/ an der
// Wurzel aus (build_type: legacy). Der fertige Stand muss deshalb *im*
// Spielordner liegen, nicht in einem dist/ daneben. Der Build schreibt:
//
//   PipBoy3000/index.html   Startseite (aus shell/index.html)
//   PipBoy3000/admin.html   Verwaltung  (aus shell/admin.html)
//   PipBoy3000/app.js       ein Bündel statt 26 Einzeldateien
//   PipBoy3000/admin.js     Bündel der Verwaltung
//   PipBoy3000/app.css      gebautes Tailwind statt Play-CDN
//   PipBoy3000/templates/   HTML-Templates (unverändert)
//   PipBoy3000/Version      Versionsstempel
//
// Quellen liegen in src/, shell/ und templates/. Der Build räumt seine eigenen
// Artefakte vorher weg, damit keine veralteten Bündel liegen bleiben.
//
//   node build.mjs           baut
//   node build.mjs --check   prüft nur, schreibt nichts (für Tests und CI)
import {build} from 'esbuild';
import {mkdir, readFile, readdir, rm, stat, writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {dirname, join, relative} from 'node:path';
import {fileURLToPath} from 'node:url';
import {ADMIN_ORDER, BUNDLES, COMBAT_UI_ORDER, LAZY_ORDER, ORDER, SOCIAL_ORDER, TOWN_ORDER, WIKI_ORDER, WORKER_ORDER, WORLD3D_ORDER, files, unapprovedOverrides, unusedOverrides} from './entries.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const CHECK = process.argv.includes('--check');

// App-Icon: Quelle liegt in shell/ (erzeugt von tools/app-icon.mjs), wird wie
// style.css ins Wurzelverzeichnis kopiert. Pages liefert nur diesen Ordner.
const ICON_NAMEN = [
  'icon-192.png', 'icon-512.png', 'icon-512-maskable.png',
  'apple-touch-icon.png', 'favicon.ico', 'icon.svg', 'manifest.webmanifest'];
const FONT_NAMEN = [
  'vt323-latin-400-normal.woff2',
  'vt323-latin-ext-400-normal.woff2'
];
const APP_ICONS = ICON_NAMEN.map(n => `shell/${n}`);
const APP_FONTS = FONT_NAMEN.map(n => `shell/fonts/${n}`);

// Was der Build erzeugt. Genau diese Pfade werden vor dem Schreiben entfernt.
// templates/ ist Quelle und darf hier nicht stehen - es wird mit ausgeliefert,
// aber nicht erzeugt.
const ARTIFACTS = [
  'style.css','index.html', 'admin.html', 'app.js', 'admin.js', 'patch_notes_archive.js', 'wiki.js',
  'views_town.js', 'views_combat.js', 'views_social.js', 'worker_world.js',
  'world3d.js', 'app.css', 'build.json', 'Version', 'sw.js', 'fonts',
  // Die Kopien im Wurzelverzeichnis, NICHT shell/ - dort liegen die Quellen.
  ...ICON_NAMEN];


// Die Reihenfolge in entry.js muss ORDER entsprechen. Zwei Listen, die
// auseinanderlaufen, wären genau der Fehler, den dieser Build verhindern soll.
async function checkEntryOrder(file, order) {
  const source = await readFile(join(ROOT, file), 'utf8');
  const imported = [...source.matchAll(/^import\s+'\.\/(.+?)';/gm)].map(m => m[1]);
  if (imported.join('\n') === order.join('\n')) return;
  fail(
    `${file} und die Ladereihenfolge in entries.mjs stimmen nicht überein.\n` +
      `  nur in ${file}: ${imported.filter(f => !order.includes(f)).join(', ') || '-'}\n` +
      `  nur in der Reihenfolge: ${order.filter(f => !imported.includes(f)).join(', ') || '-'}`
  );
}

function fail(message) {
  const error = new Error(message);
  error.buildFailure = true;
  throw error;
}

// Prüft den Quellstand, bevor gebaut wird. Ein Verstoß bricht den Build ab -
// lieber kein Bündel als ein Bündel mit unbemerkter Überschreibung.
async function preflight() {
  await checkEntryOrder('entry.js', ORDER);
  await checkEntryOrder('entry-admin.js', ADMIN_ORDER);
  await checkEntryOrder('entry-patch-archive.js', LAZY_ORDER);
  await checkEntryOrder('entry-wiki.js', WIKI_ORDER);
  await checkEntryOrder('entry-town.js', TOWN_ORDER);
  await checkEntryOrder('entry-combat-ui.js', COMBAT_UI_ORDER);
  await checkEntryOrder('entry-social-ui.js', SOCIAL_ORDER);
  await checkEntryOrder('entry-worker-world.js', WORKER_ORDER);
  await checkEntryOrder('entry-world3d.js', WORLD3D_ORDER);

  const problems = [];

  // Jedes Bündel wird für sich geprüft. Eine Überschreibung ist nur zulässig,
  // wenn sie in KNOWN_OVERRIDES begründet ist.
  for (const [name, order] of Object.entries(BUNDLES)) {
    const unapproved = unapprovedOverrides(files(order));
    if (unapproved.length > 0) {
      problems.push(
        `Unbestätigte Doppel-Definition(en) im Bündel "${name}":\n` +
          unapproved.map(o => `  ${o.key}: ${o.shadowed} wird von ${o.winner} verdeckt`).join('\n') +
          '\n  Entweder die verdeckte Fassung entfernen oder in entries.mjs unter KNOWN_OVERRIDES begründen.'
      );
    }
  }

  const stale = unusedOverrides();
  if (stale.length > 0) {
    problems.push(`KNOWN_OVERRIDES nennt nicht mehr vorhandene Überschreibungen: ${stale.join(', ')}`);
  }

  const known = new Set([
    ...ORDER, ...ADMIN_ORDER, ...LAZY_ORDER, ...WIKI_ORDER,
    ...TOWN_ORDER, ...COMBAT_UI_ORDER, ...SOCIAL_ORDER, ...WORKER_ORDER,
    ...WORLD3D_ORDER
  ]);
  const orphaned = (await collectSources()).filter(f => !known.has(f));
  if (orphaned.length > 0) {
    problems.push(
      `Datei(en) in src/, die von keiner Ladereihenfolge erreicht werden (toter Code): ${orphaned.join(', ')}`
    );
  }

  // Quelle des App-Icons. Fehlt eine, zeigt der Startbildschirm ein leeres
  // Feld - und das faellt im Browser niemandem als Fehler auf.
  for (const file of [
    ...ORDER, ...ADMIN_ORDER, ...LAZY_ORDER, ...WIKI_ORDER,
    ...TOWN_ORDER, ...COMBAT_UI_ORDER, ...SOCIAL_ORDER, ...WORKER_ORDER,
    ...WORLD3D_ORDER,
    'shell/index.html', 'shell/admin.html', 'shell/style.css', 'shell/pip-dialog.js',
    'shell/sw.js', 'shell/Version', ...APP_ICONS, ...APP_FONTS
  ]) {
    try {
      await stat(join(ROOT, file));
    } catch {
      problems.push(`Fehlende Datei: ${file}`);
    }
  }

  if (problems.length > 0) fail(problems.join('\n\n'));
}

async function collectSources() {
  const found = [];
  async function walk(dir) {
    for (const entry of await readdir(dir, {withFileTypes: true})) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) await walk(full);
      else if (entry.name.endsWith('.js')) found.push(relative(ROOT, full).split('\\').join('/'));
    }
  }
  await walk(join(ROOT, 'src'));
  return found.sort();
}

// Tailwind ohne Play-CDN: einmal zur Buildzeit über den Quelltext laufen lassen
// und nur die tatsächlich verwendeten Klassen erzeugen.
async function buildCss() {
  const {default: tailwindcss} = await import('tailwindcss');
  const postcss = (await import('postcss')).default;
  const config = {
    content: [
      join(ROOT, 'src/**/*.js'),
      join(ROOT, 'shell/*.html'),
      join(ROOT, 'templates/*.html')
    ],
    // Schrift: das Pip-Boy-Design ist eine Terminal-Schrift, keine System-Sans.
    // Vorher war nur `mono` umgestellt - jede Klasse ohne font-mono (und das
    // sind die meisten) fiel auf Tailwinds Standard-Sans zurueck. Genau das
    // war die "falsche Schrift" im Item-Dialog.
    theme: {extend: {fontFamily: {
      sans: ['VT323', 'ui-monospace', 'monospace'],
      mono: ['VT323', 'ui-monospace', 'monospace']
    }}},
    corePlugins: {preflight: false}
  };
  const input = '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n';
  const result = await postcss([tailwindcss(config)]).process(input, {from: undefined});
  // app.css bleibt reines Tailwind-CSS. shell/style.css ist handgeschrieben,
  // bleibt unangetastet und wird als eigene Datei ausgeliefert (siehe unten).
  return result.css;
}

async function bundle(entry, name) {
  const result = await build({
    entryPoints: [join(ROOT, entry)],
    bundle: true,
    minify: true,
    format: 'iife',
    target: ['es2020'],
    charset: 'utf8',
    legalComments: 'none',
    outfile: join(ROOT, name),
    write: false,
    logLevel: 'silent'
  });
  return result.outputFiles[0].text;
}

export async function run({check = CHECK} = {}) {
  await preflight();

  const version = (await readFile(join(ROOT, 'shell', 'Version'), 'utf8')).trim();
  const js = await bundle('entry.js', 'app.js');
  const adminJs = await bundle('entry-admin.js', 'admin.js');
  const patchArchiveJs = await bundle('entry-patch-archive.js', 'patch_notes_archive.js');
  const wikiJs = await bundle('entry-wiki.js', 'wiki.js');
  const townJs = await bundle('entry-town.js', 'views_town.js');
  const combatUiJs = await bundle('entry-combat-ui.js', 'views_combat.js');
  const socialUiJs = await bundle('entry-social-ui.js', 'views_social.js');
  const workerWorldJs = await bundle('entry-worker-world.js', 'worker_world.js');
  const world3dJs = await bundle('entry-world3d.js', 'world3d.js');
  const css = await buildCss();
  const styleCss = await readFile(join(ROOT, 'shell', 'style.css'));
  const swJs = (await readFile(join(ROOT, 'shell', 'sw.js'), 'utf8')).replace(/__PIPBOY_VERSION__/g, version);
  const indexHtml = await renderShell('index.html', version, {game: true});
  const adminHtml = await renderShell('admin.html', version, {game: false});
  const manifest = {
    version,
    scripts: ORDER.length,
    bytes: {
      js: Buffer.byteLength(js),
      admin: Buffer.byteLength(adminJs),
      patchArchive: Buffer.byteLength(patchArchiveJs),
      wiki: Buffer.byteLength(wikiJs),
      viewsTown: Buffer.byteLength(townJs),
      viewsCombat: Buffer.byteLength(combatUiJs),
      viewsSocial: Buffer.byteLength(socialUiJs),
      workerWorld: Buffer.byteLength(workerWorldJs),
      world3d: Buffer.byteLength(world3dJs),
      css: Buffer.byteLength(css),
      styleCss: styleCss.length,
      html: Buffer.byteLength(indexHtml)
    },
    sha256: {
      js: createHash('sha256').update(js).digest('hex').slice(0, 16),
      patchArchive: createHash('sha256').update(patchArchiveJs).digest('hex').slice(0, 16),
      wiki: createHash('sha256').update(wikiJs).digest('hex').slice(0, 16),
      viewsTown: createHash('sha256').update(townJs).digest('hex').slice(0, 16),
      viewsCombat: createHash('sha256').update(combatUiJs).digest('hex').slice(0, 16),
      viewsSocial: createHash('sha256').update(socialUiJs).digest('hex').slice(0, 16),
      workerWorld: createHash('sha256').update(workerWorldJs).digest('hex').slice(0, 16),
      world3d: createHash('sha256').update(world3dJs).digest('hex').slice(0, 16),
      css: createHash('sha256').update(css).digest('hex').slice(0, 16),
      styleCss: createHash('sha256').update(styleCss).digest('hex').slice(0, 16)
    }
  };

  if (!check) {
    for (const artifact of ARTIFACTS) {
      await rm(join(ROOT, artifact), {recursive: true, force: true});
    }
    await writeFile(join(ROOT, 'index.html'), indexHtml);
    await writeFile(join(ROOT, 'admin.html'), adminHtml);
    await writeFile(join(ROOT, 'app.js'), js);
    await writeFile(join(ROOT, 'admin.js'), adminJs);
    await writeFile(join(ROOT, 'patch_notes_archive.js'), patchArchiveJs);
    await writeFile(join(ROOT, 'wiki.js'), wikiJs);
    await writeFile(join(ROOT, 'views_town.js'), townJs);
    await writeFile(join(ROOT, 'views_combat.js'), combatUiJs);
    await writeFile(join(ROOT, 'views_social.js'), socialUiJs);
    await writeFile(join(ROOT, 'worker_world.js'), workerWorldJs);
    await writeFile(join(ROOT, 'world3d.js'), world3dJs);
    await writeFile(join(ROOT, 'app.css'), css);
    // shell/style.css bleibt die Quelle, wird aber mit ausgeliefert: die
    // Hüllseite verlinkt style.css, und Pages liefert nur diesen Ordner.
    await writeFile(join(ROOT, 'style.css'), styleCss);
    await writeFile(join(ROOT, 'sw.js'), swJs);
    // App-Icon mit ausliefern - shell/ ist Quelle, das Wurzelverzeichnis ist
    // das, was Pages und Vercel tatsaechlich zeigen.
    for (const name of ICON_NAMEN) {
      await writeFile(join(ROOT, name), await readFile(join(ROOT, 'shell', name)));
    }
    await mkdir(join(ROOT, 'fonts'), {recursive: true});
    for (const name of FONT_NAMEN) {
      await writeFile(join(ROOT, 'fonts', name), await readFile(join(ROOT, 'shell', 'fonts', name)));
    }
    await writeFile(join(ROOT, 'build.json'), JSON.stringify(manifest, null, 2) + '\n');
    await writeFile(join(ROOT, 'Version'), `${version}\n`);
  }

  return manifest;
}

// Ersetzt in den Hüllseiten genau die Stellen, die mit dem Ladesystem zu tun
// haben. Alles andere bleibt unangetastet.
async function renderShell(file, version, {game}) {
  let html = await readFile(join(ROOT, 'shell', file), 'utf8');
  if (!html.includes('<!-- PIP-DIALOG -->')) fail(`${file}: PIP-DIALOG-Marker fehlt.`);
  html = html.replace('<!-- PIP-DIALOG -->', `<script>\n${await readFile(join(ROOT, 'shell', 'pip-dialog.js'), 'utf8')}\n</script>`);

  html = html.replace(/[ \t]*<script src="https:\/\/cdn\.tailwindcss\.com"><\/script>\n/, '');
  html = html.replace(
    /[ \t]*(?:<script>document\.write\('<link rel="stylesheet" href="style\.css\?v=' \+ Date\.now\(\) \+ '">'\);<\/script>|<link rel="stylesheet" href="style\.css">)\n/,
    `    <link rel="stylesheet" href="app.css?v=${version}">\n    <link rel="stylesheet" href="style.css?v=${version}">\n`
  );

  // Der Build-Stempel in der Seite. Ohne ihn weiss das laufende Spiel nicht,
  // welche Fassung es selbst ist - die Update-Pruefung (src/ui/ui_update.js)
  // vergleicht genau diesen Wert mit build.json auf dem Server. Die Quelle
  // traegt einen Platzhalter, hier wird die echte Version eingesetzt.
  if (game) {
    if (!/<meta name="pipboy-build" content="[^"]*">/.test(html)) {
      fail('shell/index.html: <meta name="pipboy-build"> fehlt.');
    }
    html = html.replace(/(<meta name="pipboy-build" content=")[^"]*(")/, `$1${version}$2`);
  }

  if (game) {
    // Die Hüllseite enthält nur noch Marker, keinen dynamischen Ladeteil. Damit
    // kann der Build nichts mitten in einem Block abschneiden - genau das war
    // beim ersten Versuch passiert und ergab ein Syntaxfehler-HTML.
    const marker = /[ \t]*\/\/ BUILD:LOADER-START[\s\S]*?\/\/ BUILD:LOADER-ENDE\n/;
    if (!marker.test(html)) {
      fail('shell/index.html: die BUILD:LOADER-Marker wurden nicht gefunden.');
    }
    // UI.init() in try/catch und mit Phasenprotokoll: ein Fehler in der
    // Oberflaeche liess bisher die Login-Seite unsichtbar (Boot-Sequenz wartet
    // auf scriptsLoaded) und wurde auf dem iPhone zu "Script error." ohne
    // jede Spur. Jetzt steht die Phase im Puffer, und der Boot laeuft weiter.
    html = html.replace(
      marker,
      `                if (window._bootGestartet) {\n` +
        `                    window.captureLog('WARNUNG', 'onload lief ein zweites Mal - ignoriert');\n` +
        `                } else {\n` +
        `                window._bootGestartet = true;\n` +
        `                window.captureLog('PHASE', 'app.js ausgewertet, UI.init folgt');\n` +
        `                try {\n` +
        `                    if (typeof UI !== 'undefined') UI.init();\n` +
        `                } catch (fehler) {\n` +
        `                    window.captureLog('FEHLER', 'UI.init: ' + (fehler && fehler.message));\n` +
        `                    if (fehler && fehler.stack) window.captureLog('STACK', fehler.stack);\n` +
        `                }\n` +
        `                window.captureLog('PHASE', 'UI.init fertig, Boot wird freigegeben');\n` +
        `                scriptsLoaded = true;\n` +
        `                }\n`
    );

    // Das Bündel wird am Ende eingebunden - vorher, damit die Prüfungen unten
    // die fertige Seite sehen und nicht die halbe.
    html = html.replace('</body>', `    <script src="app.js?v=${version}"></script>\n</body>`);

    // Prüfungen am Ergebnis: die Seite muss ausliefern, was der Build erwartet.
    if (/loadScript\(/.test(html)) fail('shell/index.html enthält nach dem Umbau noch "loadScript(".');
    if (!html.includes('scriptsLoaded = true;')) fail('shell/index.html setzt scriptsLoaded nicht - Boot bliebe hängen.');
    if (!html.includes('src="app.js')) fail('shell/index.html lädt app.js nicht.');

    // Ein Syntaxfehler in der Hüllseite ist im Browser ein weißer Bildschirm.
    // Deshalb wird das Inline-Skript vor dem Schreiben geprüft.
    const inline = html.match(/<script>\s*\n\s*let scriptsLoaded[\s\S]*?<\/script>/);
    if (!inline) fail('shell/index.html: Inline-Skript nicht gefunden.');
    try {
      new Function(inline[0].replace(/^<script>/, '').replace(/<\/script>$/, ''));
    } catch (error) {
      fail(`shell/index.html: Inline-Skript ist kein gültiges JavaScript (${error.message}).`);
    }
  } else {
    const boot = /<script>\s*\n\s*\/\/ INITIALIZATION SCRIPT[\s\S]*?<\/script>/;
    if (!boot.test(html)) fail('shell/admin.html: das Initialisierungsskript wurde nicht gefunden.');
    // Die dort gesetzten Attrappen bleiben nötig: admin.js prüft sie, bevor die
    // echten Datenmodule greifen.
    html = html.replace(
      boot,
      '<script>\n    window.Game = { items: {}, recipes: [] };\n    window.GameData = { items: {}, recipes: [], monsters: {} };\n</script>'
    );
    html = html.replace(
      '</body>',
      `    <script src="admin.js?v=${version}"></script>\n</body>`
    );
    if (/load\('(data|network|admin)/.test(html)) fail('shell/admin.html lädt nach dem Umbau noch Einzeldateien.');
  }

  return html;
}

if (process.argv[1] && relative(ROOT, process.argv[1]) === 'build.mjs') {
  run()
    .then(manifest => {
      const kb = n => `${(n / 1024).toFixed(1)} kB`;
      console.log(
        `Pip-Boy ${manifest.version}: ${manifest.scripts} Module gebündelt -> ` +
          `app.js ${kb(manifest.bytes.js)}, admin.js ${kb(manifest.bytes.admin)}, app.css ${kb(manifest.bytes.css)}` +
          (CHECK ? ' (nur geprüft)' : '')
      );
    })
    .catch(error => {
      console.error(error.buildFailure ? error.message : error);
      process.exit(1);
    });
}
