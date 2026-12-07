import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp, readFile, rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {
  extractBugSummary,
  extractImageSourcesFromBlocks,
  inferImageExtension,
  isDoneStatus,
  syncNotionBugs,
} from './sync-notion-bugs.mjs';

test('extractBugSummary liest Titel, Status und Datei-Spalten aus Notion-Seiten', () => {
  const summary = extractBugSummary({
    id: 'page-1',
    url: 'https://app.notion.com/p/page-1',
    created_time: '2026-12-07T07:00:00.000Z',
    last_edited_time: '2026-12-07T07:01:00.000Z',
    properties: {
      Bug: {type: 'title', title: [{plain_text: 'Freunde Fenster verrutscht'}]},
      Status: {type: 'select', select: {name: 'Offen'}},
      Bild: {
        type: 'files',
        files: [{name: 'screen.png', file: {url: 'https://example.test/screen.png'}}],
      },
    },
  }, 'db-1');

  assert.equal(summary.title, 'Freunde Fenster verrutscht');
  assert.equal(summary.status, 'Offen');
  assert.equal(summary.files.length, 1);
  assert.equal(summary.files[0].url, 'https://example.test/screen.png');
});

test('extractImageSourcesFromBlocks findet eingefügte Bildblöcke auf Bug-Seiten', () => {
  const imgs = extractImageSourcesFromBlocks([
    {type: 'paragraph', paragraph: {}},
    {type: 'image', id: 'blk-1', image: {file: {url: 'https://example.test/pasted.jpg'}, caption: []}},
  ]);
  assert.equal(imgs.length, 1);
  assert.equal(imgs[0].source, 'block');
  assert.equal(imgs[0].url, 'https://example.test/pasted.jpg');
});

test('isDoneStatus und inferImageExtension erkennen Status und Dateitypen sauber', () => {
  assert.equal(isDoneStatus('Behoben'), true);
  assert.equal(isDoneStatus('Erledigt'), true);
  assert.equal(isDoneStatus('Offen'), false);
  assert.equal(inferImageExtension('image/jpeg', 'foto', 'https://x.test/a'), 'jpg');
  assert.equal(inferImageExtension('', 'bild.webp', 'https://x.test/bild.webp?sig=1'), 'webp');
});

test('syncNotionBugs lädt Bilder offener Bugs herunter und überspringt behobene Bugs', async () => {
  const outDir = await mkdtemp(join(tmpdir(), 'notion-sync-test-'));
  const pngBytes = Buffer.from('89504e470d0a1a0a0000000d49484452', 'hex');

  const mockFetch = async (url) => {
    if (url.endsWith('/databases/db-test/query')) {
      return {
        ok: true,
        json: async () => ({
          has_more: false,
          results: [
            {
              id: 'bug-open',
              url: 'https://app.notion.com/p/bug-open',
              created_time: '2026-12-07T07:00:00.000Z',
              last_edited_time: '2026-12-07T07:00:00.000Z',
              properties: {
                Bug: {type: 'title', title: [{plain_text: 'Trupp-Button abgeschnitten'}]},
                Status: {type: 'select', select: {name: 'Offen'}},
                Bild: {type: 'files', files: [{name: 'ui.png', file: {url: 'https://cdn.test/ui.png'}}]},
              },
            },
            {
              id: 'bug-done',
              url: 'https://app.notion.com/p/bug-done',
              created_time: '2026-12-07T06:00:00.000Z',
              last_edited_time: '2026-12-07T06:00:00.000Z',
              properties: {
                Bug: {type: 'title', title: [{plain_text: 'Alter Bug'}]},
                Status: {type: 'select', select: {name: 'Behoben'}},
                Bild: {type: 'files', files: [{name: 'old.png', file: {url: 'https://cdn.test/old.png'}}]},
              },
            },
          ],
        }),
      };
    }
    if (url.includes('/blocks/bug-open/children')) {
      return {
        ok: true,
        json: async () => ({
          has_more: false,
          results: [
            {type: 'image', id: 'img-2', image: {external: {url: 'https://cdn.test/detail.png'}, caption: []}},
          ],
        }),
      };
    }
    if (url === 'https://cdn.test/ui.png' || url === 'https://cdn.test/detail.png') {
      return {
        ok: true,
        headers: {get: () => 'image/png'},
        arrayBuffer: async () => pngBytes,
      };
    }
    throw new Error(`Unerwartete URL im Mock: ${url}`);
  };

  try {
    const result = await syncNotionBugs({
      token: 'secret_test',
      outDir,
      databaseIds: ['db-test'],
      fetchImpl: mockFetch,
    });
    assert.equal(result.bugs.length, 1);
    assert.equal(result.bugs[0].id, 'bug-open');
    assert.equal(result.bugs[0].files.length, 2);

    const indexJson = JSON.parse(await readFile(join(outDir, 'index.json'), 'utf8'));
    assert.equal(indexJson.bugs[0].files[0].path, 'screenshots/bug-open/01-ui.png');
    assert.equal(indexJson.bugs[0].files[1].path, 'screenshots/bug-open/02-block-img-2.png');

    const saved = await readFile(join(outDir, 'screenshots/bug-open/01-ui.png'));
    assert.deepEqual(saved, pngBytes);
  } finally {
    await rm(outDir, {recursive: true, force: true});
  }
});

test('syncNotionBugs wirft Fehler statt leeres index.json zu schreiben wenn alle Datenbanken 404 liefern', async () => {
  const outDir = await mkdtemp(join(tmpdir(), 'notion-sync-fail-'));
  const mockFetch = async () => ({
    ok: false,
    status: 404,
    text: async () => JSON.stringify({object: 'error', code: 'object_not_found'}),
  });

  try {
    await assert.rejects(
      syncNotionBugs({
        token: 'secret_test',
        outDir,
        databaseIds: ['db-missing'],
        fetchImpl: mockFetch,
      }),
      /Keine Notion-Datenbank abrufbar/,
    );
  } finally {
    await rm(outDir, {recursive: true, force: true});
  }
});
