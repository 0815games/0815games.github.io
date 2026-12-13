import {test} from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_DATA_SOURCE_ID,
  createRateLimiter,
  handleBugReportRequest,
  isAllowedOrigin,
  normalizeBugPayload,
  parseScreenshotDataUrl,
  sanitizeText,
} from '../lib/notion-bug-report.mjs';

const VALID_PNG_BASE64 = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  Buffer.from('0000000d49484452000000010000000108060000001f15c489', 'hex'),
]).toString('base64');
const VALID_PNG_DATA_URL = `data:image/png;base64,${VALID_PNG_BASE64}`;

test('isAllowedOrigin erlaubt GitHub Pages, Vercel und localhost, lehnt Fremd-Origins ab', () => {
  assert.equal(isAllowedOrigin('https://0815games.github.io'), true);
  assert.equal(isAllowedOrigin('https://pipboy3003-abc123.vercel.app'), true);
  assert.equal(isAllowedOrigin('http://localhost:3000'), true);
  assert.equal(isAllowedOrigin('https://evil.example.com'), false);
  assert.equal(isAllowedOrigin('javascript:alert(1)'), false);
});

test('sanitizeText entfernt E-Mails, Tokens und Passwortfelder', () => {
  const cleaned = sanitizeText(
    'User alice@example.com failed with Bearer abc123xyz and password=mysecret and ntn_1234567890ab',
    500,
  );
  assert.ok(!cleaned.includes('alice@example.com'));
  assert.ok(!cleaned.includes('abc123xyz'));
  assert.ok(!cleaned.includes('mysecret'));
  assert.ok(!cleaned.includes('ntn_1234567890ab'));
  assert.ok(cleaned.includes('[email-redacted]'));
  assert.ok(cleaned.includes('[redacted]'));
});

test('parseScreenshotDataUrl prüft Bildformat und Magic Bytes', () => {
  const parsed = parseScreenshotDataUrl(VALID_PNG_DATA_URL);
  assert.equal(parsed.contentType, 'image/png');
  assert.equal(parsed.extension, 'png');
  assert.ok(parsed.buffer.length > 12);

  assert.throws(
    () => parseScreenshotDataUrl(`data:image/png;base64,${Buffer.from('not-a-png-at-all').toString('base64')}`),
    /Bildformat/,
  );
  assert.throws(
    () => parseScreenshotDataUrl('data:text/html;base64,PGgxPmhpPC9oMT4='),
    /PNG, JPEG oder WebP/,
  );
});

test('normalizeBugPayload verlangt Einverständnis und baut Titel mit Version & Ansicht', () => {
  assert.throws(
    () => normalizeBugPayload({consent: false, description: 'Test'}),
    /Einverständnis/,
  );
  const normalized = normalizeBugPayload({
    consent: true,
    trigger: 'xp-hold',
    description: 'Freunde-HUD ragt raus\nzweite Zeile',
    screenshotDataUrl: VALID_PNG_DATA_URL,
    diagnostics: {
      version: '14.0.74',
      view: 'friends',
      sector: '1,2',
      playerName: 'VaultDweller',
      logs: ['[12:00] login alice@example.com'],
    },
  });
  assert.equal(normalized.title, '[v14.0.74 · friends] Freunde-HUD ragt raus');
  assert.equal(normalized.diagnostics.logs[0], '[12:00] login [email-redacted]');
  assert.ok(normalized.screenshot);
});

test('handleBugReportRequest antwortet sauber bei fehlendem Token (503) und GET Healthcheck', async () => {
  const getRes = await handleBugReportRequest({
    method: 'GET',
    origin: 'https://0815games.github.io',
    env: {},
  });
  assert.equal(getRes.status, 200);
  assert.equal(getRes.headers['access-control-allow-origin'], 'https://0815games.github.io');
  assert.deepEqual(JSON.parse(getRes.body), {
    ok: true,
    configured: false,
    databaseId: '42f1a3df-19d0-81a9-9ea4-c06db58c8916',
  });

  const postRes = await handleBugReportRequest({
    method: 'POST',
    origin: 'https://0815games.github.io',
    rawBody: JSON.stringify({consent: true, description: 'Test'}),
    env: {},
  });
  assert.equal(postRes.status, 503);
  assert.equal(JSON.parse(postRes.body).status, 'unconfigured');
});

test('handleBugReportRequest lädt Screenshot per Notion File Upload API hoch und erstellt Seite', async () => {
  const calls = [];
  const fetchImpl = async (url, init) => {
    calls.push({url, method: init.method, headers: init.headers, body: init.body});
    if (url.endsWith('/v1/file_uploads')) {
      return new Response(JSON.stringify({id: 'upload-123', status: 'pending'}), {status: 200});
    }
    if (url.endsWith('/v1/file_uploads/upload-123/send')) {
      return new Response(JSON.stringify({id: 'upload-123', status: 'uploaded'}), {status: 200});
    }
    if (url.endsWith('/v1/pages')) {
      return new Response(JSON.stringify({id: 'page-999'}), {status: 200});
    }
    return new Response('unexpected', {status: 500});
  };

  const res = await handleBugReportRequest({
    method: 'POST',
    origin: 'https://0815games.github.io',
    clientIp: '1.2.3.4',
    allowIp: createRateLimiter(),
    env: {NOTION_TOKEN: 'secret_test_token'},
    fetchImpl,
    rawBody: JSON.stringify({
      consent: true,
      trigger: 'xp-hold',
      description: 'Inventar-Button abgeschnitten',
      screenshotDataUrl: VALID_PNG_DATA_URL,
      diagnostics: {
        game: 'Pip-Boy 3003',
        version: '14.0.74',
        view: 'inventory',
        sector: '0,0',
        playerName: 'TESTUSER',
        lastAction: 'Klick: INVENTAR',
        screen: '390x844',
        devicePixelRatio: 3,
        online: true,
        logs: ['[10:00:01] [LOG] Inventar geöffnet'],
      },
    }),
  });

  assert.equal(res.status, 201);
  assert.deepEqual(JSON.parse(res.body), {
    ok: true,
    pageId: 'page-999',
    hasScreenshot: true,
  });
  assert.equal(calls.length, 3);
  assert.equal(calls[0].url, 'https://api.notion.com/v1/file_uploads');
  assert.equal(calls[1].url, 'https://api.notion.com/v1/file_uploads/upload-123/send');
  assert.ok(calls[1].body instanceof FormData);
  assert.equal(calls[2].url, 'https://api.notion.com/v1/pages');

  const pageBody = JSON.parse(calls[2].body);
  assert.equal(pageBody.parent.type, 'data_source_id');
  assert.equal(pageBody.parent.data_source_id, DEFAULT_DATA_SOURCE_ID);
  assert.equal(pageBody.properties.Status.select.name, 'Offen');
  assert.equal(pageBody.properties.Bild.files[0].file_upload.id, 'upload-123');
  assert.ok(pageBody.children.some(b => b.type === 'image' && b.image.file_upload.id === 'upload-123'));
  assert.ok(pageBody.children.some(b => b.type === 'code'));
});

test('Rate-Limiter drosselt übermäßige Anfragen pro IP', async () => {
  const allowIp = createRateLimiter({windowMs: 60_000, max: 1});
  const fetchImpl = async () => new Response(JSON.stringify({id: 'page-1'}), {status: 200});
  const first = await handleBugReportRequest({
    method: 'POST',
    origin: 'https://0815games.github.io',
    clientIp: '9.9.9.9',
    allowIp,
    env: {NOTION_TOKEN: 'secret_test'},
    fetchImpl,
    rawBody: JSON.stringify({consent: true, description: 'Erster Bug'}),
  });
  assert.equal(first.status, 201);

  const second = await handleBugReportRequest({
    method: 'POST',
    origin: 'https://0815games.github.io',
    clientIp: '9.9.9.9',
    allowIp,
    env: {NOTION_TOKEN: 'secret_test'},
    fetchImpl,
    rawBody: JSON.stringify({consent: true, description: 'Zweiter Bug'}),
  });
  assert.equal(second.status, 429);
});

test('Mehrzeilige Crash-Diagnose bleibt bis 1200 Zeichen erhalten und wird als Code-Block angehängt', async () => {
  let capturedPage = null;
  const fetchImpl = async (url, init) => {
    if (url.endsWith('/v1/pages')) {
      capturedPage = JSON.parse(init.body);
      return new Response(JSON.stringify({id: 'page-crash'}), {status: 200});
    }
    return new Response('unexpected', {status: 500});
  };
  const crashSummary = [
    "RUNTIME_ERROR: ReferenceError: Can't find variable: px",
    'LOCATION: https://0815games.github.io/PipBoy3000/app.js : 4201:12',
    'STACK:\ndrawTile@https://0815games.github.io/PipBoy3000/app.js:4201:12\ndraw@https://0815games.github.io/PipBoy3000/app.js:3950:9',
  ].join('\n');

  const res = await handleBugReportRequest({
    method: 'POST',
    origin: 'https://0815games.github.io',
    env: {NOTION_TOKEN: 'secret_test'},
    fetchImpl,
    rawBody: JSON.stringify({
      consent: true,
      trigger: 'crash',
      error: crashSummary,
      diagnostics: {
        version: '14.0.96',
        view: 'map',
        sector: '2,3',
        playerName: 'HUGO',
        error: crashSummary,
        logs: ['[8:02:55 PM] [PHASE] UI.init fertig'],
      },
    }),
  });

  assert.equal(res.status, 201);
  assert.ok(capturedPage);
  const callout = capturedPage.children.find(b => b.type === 'callout');
  assert.ok(callout);
  assert.match(callout.callout.rich_text[0].text.content, /Fehler: RUNTIME_ERROR: ReferenceError: Can't find variable: px/);
  const codeBlocks = capturedPage.children.filter(b => b.type === 'code');
  assert.equal(codeBlocks.length, 2);
  assert.match(codeBlocks[0].code.rich_text[0].text.content, /LOCATION: https:\/\/0815games\.github\.io\/PipBoy3000\/app\.js : 4201:12/);
  assert.match(codeBlocks[0].code.rich_text[0].text.content, /drawTile@/);
});

test('Langer Beschreibungstext wird für den Tabellentitel sauber an Wortgrenzen gekürzt und komplett im Seitenkörper gespeichert', () => {
  const longDesc = 'Das Fenster vom Pip Boy ist fest in einer Größe. Wäre schön das auf Laptops und Desktops dynamisch anzuzeigen und rechts noch ein Dock zu haben.';
  const norm = normalizeBugPayload({
    consent: true,
    trigger: 'manual',
    description: longDesc,
    diagnostics: {version: '14.0.97', view: 'map', sector: '2,3', playerName: 'HUGO'},
  });
  assert.equal(norm.description, longDesc);
  assert.ok(norm.title.startsWith('[v14.0.97 · map] '));
  assert.ok(norm.title.endsWith('…'), 'gekürzter Titel endet mit …');
  assert.ok(!norm.title.endsWith('anzu…'), 'darf nicht mitten im Wort abschneiden');
  assert.ok(norm.title.length <= 180);
});


