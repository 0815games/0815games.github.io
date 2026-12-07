import {createHash} from 'node:crypto';
import {mkdir, rm, writeFile} from 'node:fs/promises';
import {join} from 'node:path';
import {pathToFileURL} from 'node:url';

export const DEFAULT_DATABASE_IDS = Object.freeze([
  '42f1a3df-19d0-81a9-9ea4-c06db58c8916', // 📱 Bugs — Schnell-Liste
  '42f1a3df-19d0-81e7-a7e4-efbe87e743c3', // 🐛 Bug-Tracker — 0815 Games
]);

const NOTION_API = 'https://api.notion.com/v1';
const NOTION_VERSION = '2022-06-28';

export function isDoneStatus(statusName) {
  const normalized = String(statusName || '').trim().toLowerCase();
  return normalized === 'behoben' || normalized === 'erledigt' || normalized === 'done';
}

export function safeFileName(rawName, fallback = 'screenshot') {
  const base = String(rawName || fallback)
    .toLowerCase()
    .replace(/[^a-z0-9._-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return base || fallback;
}

export function inferImageExtension(contentType = '', fileName = '', url = '') {
  const ct = String(contentType).toLowerCase();
  if (ct.includes('image/png')) return 'png';
  if (ct.includes('image/jpeg') || ct.includes('image/jpg')) return 'jpg';
  if (ct.includes('image/webp')) return 'webp';
  if (ct.includes('image/gif')) return 'gif';
  for (const candidate of [fileName, url.split('?')[0]]) {
    const match = /\.(png|jpe?g|webp|gif)$/i.exec(String(candidate || ''));
    if (match) return match[1].toLowerCase() === 'jpeg' ? 'jpg' : match[1].toLowerCase();
  }
  return 'png';
}

export function extractBugSummary(page, databaseId = '') {
  const props = page?.properties || {};
  let title = '';
  let status = 'Offen';
  const files = [];

  for (const [propName, prop] of Object.entries(props)) {
    if (!prop || typeof prop !== 'object') continue;
    if (prop.type === 'title' && Array.isArray(prop.title)) {
      title = prop.title.map(item => item.plain_text || '').join('').trim();
    } else if (
      propName.toLowerCase() === 'status' &&
      ((prop.type === 'select' && prop.select?.name) || (prop.type === 'status' && prop.status?.name))
    ) {
      status = prop.select?.name || prop.status?.name;
    } else if (prop.type === 'files' && Array.isArray(prop.files)) {
      for (const entry of prop.files) {
        const url = entry?.file?.url || entry?.external?.url || '';
        if (url) {
          files.push({
            source: 'property',
            name: entry.name || 'image.png',
            url,
          });
        }
      }
    }
  }

  return {
    id: page.id,
    databaseId,
    title,
    status,
    url: page.url || '',
    createdTime: page.created_time || '',
    lastEditedTime: page.last_edited_time || '',
    files,
  };
}

export function extractImageSourcesFromBlocks(blocks = []) {
  const images = [];
  for (const block of blocks) {
    if (block?.type !== 'image' || !block.image) continue;
    const url = block.image.file?.url || block.image.external?.url || '';
    if (!url) continue;
    const caption = Array.isArray(block.image.caption)
      ? block.image.caption.map(c => c.plain_text || '').join('').trim()
      : '';
    images.push({
      source: 'block',
      name: caption || `block-${block.id || images.length + 1}.png`,
      url,
    });
  }
  return images;
}

async function notionRequest(token, path, options = {}, fetchImpl = fetch) {
  const res = await fetchImpl(`${NOTION_API}${path}`, {
    method: options.method || 'GET',
    headers: {
      Authorization: `Bearer ${token}`,
      'Notion-Version': NOTION_VERSION,
      'Content-Type': 'application/json',
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Notion API ${res.status} on ${path}: ${text.slice(0, 300)}`);
  }
  return res.json();
}

async function queryAllDatabasePages(token, databaseId, fetchImpl = fetch) {
  const results = [];
  let startCursor;
  do {
    const body = {page_size: 100};
    if (startCursor) body.start_cursor = startCursor;
    const data = await notionRequest(
      token,
      `/databases/${databaseId}/query`,
      {method: 'POST', body},
      fetchImpl,
    );
    if (Array.isArray(data.results)) results.push(...data.results);
    startCursor = data.has_more ? data.next_cursor : null;
  } while (startCursor);
  return results;
}

async function fetchBlockImages(token, pageId, fetchImpl = fetch) {
  const images = [];
  let startCursor;
  do {
    const qs = startCursor ? `?page_size=100&start_cursor=${encodeURIComponent(startCursor)}` : '?page_size=100';
    const data = await notionRequest(token, `/blocks/${pageId}/children${qs}`, {}, fetchImpl);
    images.push(...extractImageSourcesFromBlocks(data.results || []));
    startCursor = data.has_more ? data.next_cursor : null;
  } while (startCursor);
  return images;
}

export async function syncNotionBugs({
  token,
  outDir,
  databaseIds = DEFAULT_DATABASE_IDS,
  fetchImpl = fetch,
}) {
  if (!token) throw new Error('NOTION_TOKEN fehlt.');
  if (!outDir) throw new Error('Ausgabeordner fehlt.');

  const screenshotsDir = join(outDir, 'screenshots');
  await rm(screenshotsDir, {recursive: true, force: true});
  await mkdir(screenshotsDir, {recursive: true});

  const bugs = [];
  const dbErrors = [];
  let queriedCount = 0;

  for (const databaseId of databaseIds) {
    let pages;
    try {
      pages = await queryAllDatabasePages(token, databaseId, fetchImpl);
      queriedCount += 1;
    } catch (err) {
      dbErrors.push(`${databaseId}: ${err.message}`);
      console.warn(`Datenbank ${databaseId} übersprungen: ${err.message}`);
      continue;
    }

    for (const page of pages) {
      if (page.archived || page.in_trash) continue;
      const summary = extractBugSummary(page, databaseId);
      if (isDoneStatus(summary.status)) continue;

      const blockImages = await fetchBlockImages(token, page.id, fetchImpl);
      const allImages = [...summary.files, ...blockImages];
      if (!summary.title && allImages.length === 0) continue;

      const savedFiles = [];
      if (allImages.length > 0) {
        const pageDir = join(screenshotsDir, page.id);
        await mkdir(pageDir, {recursive: true});

        for (let i = 0; i < allImages.length; i++) {
          const item = allImages[i];
          const res = await fetchImpl(item.url);
          if (!res.ok) {
            console.warn(`Bild-Download fehlgeschlagen (${res.status}) für ${page.id}`);
            continue;
          }
          const bytes = Buffer.from(await res.arrayBuffer());
          const contentType = res.headers?.get?.('content-type') || '';
          const ext = inferImageExtension(contentType, item.name, item.url);
          const stem = safeFileName(item.name.replace(/\.[^.]+$/, ''), 'image');
          const fileName = `${String(i + 1).padStart(2, '0')}-${stem}.${ext}`;
          const relPath = `screenshots/${page.id}/${fileName}`;
          await writeFile(join(outDir, relPath), bytes);
          savedFiles.push({
            path: relPath,
            source: item.source,
            sha256: createHash('sha256').update(bytes).digest('hex').slice(0, 16),
            bytes: bytes.length,
          });
        }
      }

      bugs.push({
        id: summary.id,
        databaseId: summary.databaseId,
        title: summary.title || '(ohne Titel)',
        status: summary.status,
        url: summary.url,
        createdTime: summary.createdTime,
        lastEditedTime: summary.lastEditedTime,
        files: savedFiles,
      });
    }
  }

  if (queriedCount === 0 && dbErrors.length > 0) {
    throw new Error(
      `Keine Notion-Datenbank abrufbar (prüfe unter Notion -> '0815 Games' -> '...' -> Connections, ob die Integration verbunden ist): ${dbErrors.join(' | ')}`,
    );
  }

  bugs.sort((a, b) => a.createdTime.localeCompare(b.createdTime) || a.id.localeCompare(b.id));
  await writeFile(join(outDir, 'index.json'), `${JSON.stringify({bugs}, null, 2)}\n`, 'utf8');
  return {bugs};
}

async function main() {
  const token = process.env.NOTION_TOKEN || '';
  const outDir = process.argv[2] || '/tmp/bug-assets';
  const databaseIds = process.env.NOTION_DATABASE_IDS
    ? process.env.NOTION_DATABASE_IDS.split(',').map(s => s.trim()).filter(Boolean)
    : DEFAULT_DATABASE_IDS;

  const {bugs} = await syncNotionBugs({token, outDir, databaseIds});
  const totalImages = bugs.reduce((sum, b) => sum + b.files.length, 0);
  console.log(`Notion-Sync fertig: ${bugs.length} offene Bugs, ${totalImages} Screenshots nach ${outDir}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(err => {
    console.error(err);
    process.exitCode = 1;
  });
}
