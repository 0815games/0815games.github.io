// Hält docs/README.md mit den echten Spieldaten und der aktuellen Version synchron.
// Aufruf (aus PipBoy3000/):
//   node tools/wiki-docs.mjs --write
//   node tools/wiki-docs.mjs --check
import {existsSync, readFileSync, writeFileSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {JSDOM} from 'jsdom';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const README_PATH = join(ROOT, 'docs', 'README.md');
const START_MARKER = '<!-- AUTO-WIKI-CATALOG:START -->';
const END_MARKER = '<!-- AUTO-WIKI-CATALOG:END -->';

function loadGameCatalog() {
  const dom = new JSDOM('<!DOCTYPE html><body></body>', {runScripts: 'outside-only', url: 'https://e.test/'});
  const w = dom.window;
  w.console = {log() {}, warn() {}, error() {}};
  w.fetch = () => Promise.resolve({ok: true, text: async () => '1'});
  w.eval(readFileSync(join(ROOT, 'app.js'), 'utf8'));
  const wikiPath = join(ROOT, 'wiki.js');
  if (existsSync(wikiPath)) w.eval(readFileSync(wikiPath, 'utf8'));
  const stats = w.WikiRegistry && typeof w.WikiRegistry.getStats === 'function'
    ? w.WikiRegistry.getStats()
    : null;
  const ver = readFileSync(join(ROOT, 'shell', 'Version'), 'utf8').trim();
  const monsters = Object.entries(w.Game?.monsters || {});
  const bosses = Object.entries(w.DungeonBosses?.configs || {});
  const apex = Array.isArray(w.WastelandApex?.BOSSES) ? w.WastelandApex.BOSSES : [];
  const items = Object.values(w.Game?.items || {});
  const ammoNames = items.filter(i => i && i.type === 'ammo').map(i => i.name).join(', ');
  const biomeMeta = [
    'Ödland', 'Verstrahlter Wald', 'Todes-Sümpfe', 'Die Glühende See',
    'Verglaste Krater-Zone', 'Überflutetes Industrie-Tal', 'Felsengebirge',
    'Zerfallene Stadt', 'Überwucherter Dschungel'
  ];
  dom.window.close();
  return {ver, stats, monstersCount: monsters.length, bosses, apex, ammoNames, biomeMeta};
}

export function buildCatalogBlock(data) {
  const {ver, stats, monstersCount, bosses, apex, ammoNames, biomeMeta} = data;
  const bossList = bosses.map(([k, b]) => `${b.name} (${k.toUpperCase()})`).join(' · ');
  const apexList = apex.map(a => `${a.name} (${a.badge || `LVL ${a.minLvl}+`})`).join(' · ');

  return [
    START_MARKER,
    '',
    `## 📋 11. Aktueller Live-Katalog (Auto-Sync · v${ver})`,
    `- **Ausrüstung & Items (${stats ? stats.itemsTotal : '—'}):** **${stats ? stats.weaponsCount : '—'} Waffen**, **${stats ? stats.armorCount : '—'} Rüstungsteile & Rucksäcke**, **${stats ? stats.modsCount : '—'} Waffen-/Rüstungs-Mods**, **${stats ? stats.consumablesCount : '—'} Verbrauchsgüter** und **6 Munitionsarten** (${ammoNames}).`,
    `- **Baupläne & Küche (${stats ? stats.recipesTotal : '—'}):** **${stats ? stats.workbenchRecipes : '—'} Werkbank-Rezepte** + **${stats ? stats.cookingRecipes : '—'} Lagerfeuer-Gerichte** (direkt mit Inventar-Vorratscheck unter \`WIKI → BAUPLÄNE\`).`,
    `- **Bestiarium (${monstersCount} Kreaturen · ${bosses.length} Ebene-3-Bosse · ${apex.length} Apex-Bosse):**`,
    `  - **Ebene-3-Bosse:** ${bossList}`,
    `  - **Apex-Weltbosse:** ${apexList}`,
    `- **Welt & Progression:** **10×10 Sektoren**, **${biomeMeta.length || 7} Biome** (${biomeMeta.join(', ')}), **${stats ? stats.perksCount : '—'} Perks**, **${stats ? stats.questsTotal : '—'} Quests** und **${stats ? stats.locsTotal : '—'} eingetragene Landmarken**.`,
    '',
    END_MARKER
  ].join('\n');
}

export function applySyncToMarkdown(markdown, data) {
  let out = markdown.replace(
    /^# 📖 ÖDLAND-ÜBERLEBENSHANDBUCH \(Ausgabe 3003 · v[^)]+\)/m,
    `# 📖 ÖDLAND-ÜBERLEBENSHANDBUCH (Ausgabe 3003 · v${data.ver})`
  );
  const block = buildCatalogBlock(data);
  if (out.includes(START_MARKER) && out.includes(END_MARKER)) {
    out = out.replace(new RegExp(`${START_MARKER}[\\s\\S]*?${END_MARKER}`), block);
  } else {
    out = `${out.trimEnd()}\n\n---\n\n${block}\n`;
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const modeWrite = process.argv.includes('--write');
  const modeCheck = process.argv.includes('--check');
  const current = readFileSync(README_PATH, 'utf8');
  const data = loadGameCatalog();
  const next = applySyncToMarkdown(current, data);

  if (modeWrite) {
    writeFileSync(README_PATH, next);
    console.log(`docs/README.md aktualisiert (v${data.ver}, ${data.stats?.itemsTotal} Items, ${data.stats?.questsTotal} Quests).`);
  } else if (modeCheck) {
    if (current !== next) {
      console.error('docs/README.md ist nicht synchron mit app.js/shell/Version. Bitte `node tools/wiki-docs.mjs --write` ausführen.');
      process.exit(1);
    }
    console.log(`docs/README.md synchron (v${data.ver}).`);
  } else {
    console.log(buildCatalogBlock(data));
  }
}
