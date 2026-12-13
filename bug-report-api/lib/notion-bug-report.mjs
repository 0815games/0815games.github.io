export const DEFAULT_DATABASE_ID = '42f1a3df-19d0-81a9-9ea4-c06db58c8916';
export const DEFAULT_DATA_SOURCE_ID = '42f1a3df-19d0-815e-98dc-000b25400c59';

const NOTION_API = 'https://api.notion.com/v1';
const NOTION_VERSION = '2025-09-03';

export const MAX_REQUEST_BYTES = 4 * 1024 * 1024;
export const MAX_IMAGE_BYTES = 2.5 * 1024 * 1024;
const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000;
const RATE_LIMIT_MAX_PER_IP = 12;

const DEFAULT_ALLOWED_ORIGINS = [
  'https://0815games.github.io',
  'https://pipboy3003-github-io.vercel.app',
  'https://pipboy3003.vercel.app',
];

export function isAllowedOrigin(origin, env = process.env) {
  if (!origin || typeof origin !== 'string') return false;
  let parsed;
  try {
    parsed = new URL(origin);
  } catch {
    return false;
  }
  const normalized = parsed.origin;
  const extra = String(env.BUG_REPORT_ALLOWED_ORIGINS || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
  if (DEFAULT_ALLOWED_ORIGINS.includes(normalized) || extra.includes(normalized)) {
    return true;
  }
  if (parsed.protocol === 'https:' && (parsed.hostname.endsWith('.vercel.app') || parsed.hostname.endsWith('.e2b.app'))) {
    return true;
  }
  if (parsed.protocol === 'http:' && (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')) {
    return true;
  }
  return false;
}

export function buildCorsHeaders(origin, env = process.env) {
  const headers = {
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff',
    'access-control-allow-methods': 'GET, POST, OPTIONS',
    'access-control-allow-headers': 'Content-Type',
    'access-control-max-age': '86400',
    'vary': 'Origin',
  };
  if (isAllowedOrigin(origin, env)) {
    headers['access-control-allow-origin'] = origin;
  }
  return headers;
}

export function sanitizeText(value, maxLength = 500) {
  if (value === null || value === undefined) return '';
  let text = String(value).replace(/\r\n?/g, '\n');
  text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[email-redacted]');
  text = text.replace(/\bBearer\s+[A-Za-z0-9._~+/=-]+/gi, 'Bearer [redacted]');
  text = text.replace(/\b(?:ntn|secret|ghp|gho|ghu|ghs|ghr|npm)_[A-Za-z0-9_-]{8,}/gi, '[token-redacted]');
  text = text.replace(/(password|passwort|passwd|token|secret|api[_-]?key)\s*([:=])\s*["']?[^\s"',}]{2,}/gi, '$1$2[redacted]');
  text = text.trim();
  if (text.length > maxLength) {
    text = `${text.slice(0, Math.max(0, maxLength - 1))}…`;
  }
  return text;
}

function hasValidImageSignature(buffer, contentType) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 12) return false;
  if (contentType === 'image/png') {
    return buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47;
  }
  if (contentType === 'image/jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (contentType === 'image/webp') {
    return buffer.subarray(0, 4).toString('ascii') === 'RIFF' &&
      buffer.subarray(8, 12).toString('ascii') === 'WEBP';
  }
  return false;
}

export function parseScreenshotDataUrl(dataUrl) {
  if (!dataUrl) return null;
  if (typeof dataUrl !== 'string') {
    throw Object.assign(new Error('Ungültiges Screenshot-Format.'), {statusCode: 400});
  }
  const match = /^data:(image\/(?:png|jpeg|jpg|webp));base64,([A-Za-z0-9+/=\s]+)$/i.exec(dataUrl.trim());
  if (!match) {
    throw Object.assign(new Error('Screenshot muss PNG, JPEG oder WebP sein.'), {statusCode: 400});
  }
  const rawType = match[1].toLowerCase();
  const contentType = rawType === 'image/jpg' ? 'image/jpeg' : rawType;
  const base64 = match[2].replace(/\s+/g, '');
  const estimatedBytes = Math.floor((base64.length * 3) / 4);
  if (estimatedBytes > MAX_IMAGE_BYTES) {
    throw Object.assign(new Error('Screenshot ist größer als 2,5 MB.'), {statusCode: 413});
  }
  const buffer = Buffer.from(base64, 'base64');
  if (buffer.length === 0 || buffer.length > MAX_IMAGE_BYTES) {
    throw Object.assign(new Error('Screenshot-Größe ungültig.'), {statusCode: 400});
  }
  if (!hasValidImageSignature(buffer, contentType)) {
    throw Object.assign(new Error('Screenshot-Dateiinhalt passt nicht zum Bildformat.'), {statusCode: 400});
  }
  const extension = contentType === 'image/png' ? 'png' : (contentType === 'image/webp' ? 'webp' : 'jpg');
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  return {
    buffer,
    contentType,
    extension,
    filename: `bug-${stamp}.${extension}`,
  };
}

function truncateAtWord(text, maxLength = 120) {
  const clean = String(text || '').trim();
  if (clean.length <= maxLength) return clean;
  const slice = clean.slice(0, Math.max(1, maxLength - 1));
  const lastSpace = slice.lastIndexOf(' ');
  const cut = lastSpace >= Math.floor(maxLength * 0.55) ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[,\s;:.-]+$/, '').trim()}…`;
}

export function normalizeBugPayload(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw Object.assign(new Error('Ungültige Anfrage.'), {statusCode: 400});
  }
  if (raw.consent !== true) {
    throw Object.assign(new Error('Upload-Einverständnis fehlt.'), {statusCode: 400});
  }

  const diag = raw.diagnostics && typeof raw.diagnostics === 'object' ? raw.diagnostics : {};
  const trigger = sanitizeText(raw.trigger || diag.trigger || 'manual', 32) || 'manual';
  const game = sanitizeText(diag.game || 'Pip-Boy 3003', 48) || 'Pip-Boy 3003';
  const version = sanitizeText(diag.version || '', 32);
  const view = sanitizeText(diag.view || '', 40);
  const sector = sanitizeText(diag.sector || '', 32);
  const playerName = sanitizeText(diag.playerName || '', 48);
  const error = sanitizeText(raw.error || diag.error || '', 1200);
  const description = sanitizeText(raw.description || '', 1500);
  const lastAction = sanitizeText(diag.lastAction || '', 200);
  const screen = sanitizeText(diag.screen || '', 40);
  const userAgent = sanitizeText(diag.userAgent || '', 280);
  const online = typeof diag.online === 'boolean' ? diag.online : true;
  const devicePixelRatio = Number.isFinite(Number(diag.devicePixelRatio)) ? Number(diag.devicePixelRatio) : 1;

  const logs = Array.isArray(diag.logs)
    ? diag.logs.slice(-40).map(line => sanitizeText(line, 260)).filter(Boolean)
    : [];

  const screenshot = parseScreenshotDataUrl(raw.screenshotDataUrl || null);

  if (!description && !error && !screenshot) {
    throw Object.assign(new Error('Bitte Beschreibung oder Screenshot angeben.'), {statusCode: 400});
  }

  const explicitTitle = sanitizeText(raw.title || '', 140);
  const summarySource = explicitTitle || description || error || `Screenshot (${trigger})`;
  const firstLine = summarySource.split('\n')[0].trim();
  const shortSummary = truncateAtWord(firstLine, 120);
  const tagParts = [];
  if (version) tagParts.push(`v${version}`);
  if (view) tagParts.push(view);
  const prefix = tagParts.length ? `[${tagParts.join(' · ')}] ` : '';
  const title = sanitizeText(`${prefix}${shortSummary}`, 180);

  return {
    title,
    description,
    trigger,
    screenshot,
    diagnostics: {
      game,
      version,
      view,
      sector,
      playerName,
      error,
      lastAction,
      screen,
      devicePixelRatio,
      online,
      userAgent,
      logs,
    },
  };
}

function notionHeaders(token, {json = true} = {}) {
  const headers = {
    Authorization: `Bearer ${token}`,
    'Notion-Version': NOTION_VERSION,
  };
  if (json) headers['Content-Type'] = 'application/json';
  return headers;
}

export async function uploadScreenshotToNotion({token, screenshot, fetchImpl = fetch}) {
  if (!screenshot) return null;

  const createRes = await fetchImpl(`${NOTION_API}/file_uploads`, {
    method: 'POST',
    headers: notionHeaders(token),
    body: JSON.stringify({
      mode: 'single_part',
      filename: screenshot.filename,
      content_type: screenshot.contentType,
    }),
  });
  if (!createRes.ok) {
    const body = await createRes.text().catch(() => '');
    throw Object.assign(new Error(`Notion file_upload create ${createRes.status}: ${body.slice(0, 200)}`), {statusCode: 502});
  }
  const created = await createRes.json();
  if (!created?.id) {
    throw Object.assign(new Error('Notion file_upload lieferte keine ID.'), {statusCode: 502});
  }

  const form = new FormData();
  form.append('file', new Blob([screenshot.buffer], {type: screenshot.contentType}), screenshot.filename);

  const sendRes = await fetchImpl(`${NOTION_API}/file_uploads/${encodeURIComponent(created.id)}/send`, {
    method: 'POST',
    headers: notionHeaders(token, {json: false}),
    body: form,
  });
  if (!sendRes.ok) {
    const body = await sendRes.text().catch(() => '');
    throw Object.assign(new Error(`Notion file_upload send ${sendRes.status}: ${body.slice(0, 200)}`), {statusCode: 502});
  }

  return {
    id: created.id,
    filename: screenshot.filename,
  };
}

function chunkString(text, size = 1800) {
  const chunks = [];
  for (let i = 0; i < text.length; i += size) {
    chunks.push(text.slice(i, i + size));
  }
  return chunks.length ? chunks : [''];
}

export async function createNotionBugPage({
  token,
  dataSourceId = DEFAULT_DATA_SOURCE_ID,
  databaseId = DEFAULT_DATABASE_ID,
  payload,
  uploadedFile = null,
  fetchImpl = fetch,
}) {
  const d = payload.diagnostics;
  const parent = dataSourceId
    ? {type: 'data_source_id', data_source_id: dataSourceId}
    : {database_id: databaseId};

  const properties = {
    Bug: {
      title: [{type: 'text', text: {content: payload.title}}],
    },
    Status: {
      select: {name: 'Offen'},
    },
  };

  if (uploadedFile) {
    properties.Bild = {
      files: [{
        type: 'file_upload',
        file_upload: {id: uploadedFile.id},
        name: uploadedFile.filename,
      }],
    };
  }

  const errorFirstLine = d.error ? d.error.split('\n')[0].trim().slice(0, 240) : '';
  const hasDetailedError = Boolean(d.error && (d.error.includes('\n') || d.error.length > 240));

  const metaLines = [
    `Spiel: ${d.game}`,
    d.version ? `Version: ${d.version}` : null,
    `Trigger: ${payload.trigger}`,
    d.view ? `Ansicht: ${d.view}` : null,
    d.sector ? `Sektor: ${d.sector}` : null,
    d.playerName ? `Spieler: ${d.playerName}` : null,
    d.screen ? `Bildschirm: ${d.screen} (DPR ${d.devicePixelRatio})` : null,
    `Online: ${d.online ? 'ja' : 'nein'}`,
    d.lastAction ? `Letzte Aktion: ${d.lastAction}` : null,
    errorFirstLine ? `Fehler: ${errorFirstLine}` : null,
    d.userAgent ? `Gerät: ${d.userAgent}` : null,
  ].filter(Boolean);

  const children = [];

  if (payload.description) {
    for (const chunk of chunkString(payload.description, 1800)) {
      children.push({
        object: 'block',
        type: 'paragraph',
        paragraph: {
          rich_text: [{type: 'text', text: {content: chunk}}],
        },
      });
    }
  }

  if (uploadedFile) {
    children.push({
      object: 'block',
      type: 'image',
      image: {
        type: 'file_upload',
        file_upload: {id: uploadedFile.id},
      },
    });
  }

  children.push({
    object: 'block',
    type: 'callout',
    callout: {
      icon: {type: 'emoji', emoji: '🕹️'},
      rich_text: [{type: 'text', text: {content: metaLines.join('\n').slice(0, 1900)}}],
    },
  });

  if (hasDetailedError) {
    for (const chunk of chunkString(d.error, 1800).slice(0, 2)) {
      children.push({
        object: 'block',
        type: 'code',
        code: {
          language: 'plain text',
          rich_text: [{type: 'text', text: {content: chunk}}],
        },
      });
    }
  }

  if (d.logs.length > 0) {
    const logText = d.logs.join('\n');
    for (const chunk of chunkString(logText, 1800).slice(0, 3)) {
      children.push({
        object: 'block',
        type: 'code',
        code: {
          language: 'plain text',
          rich_text: [{type: 'text', text: {content: chunk}}],
        },
      });
    }
  }

  const res = await fetchImpl(`${NOTION_API}/pages`, {
    method: 'POST',
    headers: notionHeaders(token),
    body: JSON.stringify({parent, properties, children}),
  });
  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw Object.assign(new Error(`Notion create page ${res.status}: ${body.slice(0, 240)}`), {statusCode: 502});
  }
  return res.json();
}

export function createRateLimiter({windowMs = RATE_LIMIT_WINDOW_MS, max = RATE_LIMIT_MAX_PER_IP} = {}) {
  const hits = new Map();
  return function allow(ip, now = Date.now()) {
    const key = ip || 'unknown';
    const recent = (hits.get(key) || []).filter(ts => now - ts < windowMs);
    if (recent.length >= max) {
      hits.set(key, recent);
      return false;
    }
    recent.push(now);
    hits.set(key, recent);
    if (hits.size > 500) {
      for (const [k, list] of hits.entries()) {
        if (!list.some(ts => now - ts < windowMs)) hits.delete(k);
      }
    }
    return true;
  };
}

export async function handleBugReportRequest({
  method,
  origin,
  clientIp,
  rawBody,
  env = process.env,
  fetchImpl = fetch,
  allowIp = null,
}) {
  const corsHeaders = buildCorsHeaders(origin, env);
  const jsonHeaders = {...corsHeaders, 'content-type': 'application/json; charset=utf-8'};

  if (method === 'OPTIONS') {
    return {status: 204, headers: corsHeaders, body: ''};
  }

  const token = String(env.NOTION_TOKEN || env.NOTION_API_KEY || '').trim();
  const dataSourceId = String(env.NOTION_BUG_DATA_SOURCE_ID || DEFAULT_DATA_SOURCE_ID).trim();
  const databaseId = String(env.NOTION_BUG_DATABASE_ID || DEFAULT_DATABASE_ID).trim();

  if (method === 'GET') {
    return {
      status: 200,
      headers: jsonHeaders,
      body: JSON.stringify({
        ok: true,
        configured: Boolean(token),
        databaseId,
      }),
    };
  }

  if (method !== 'POST') {
    return {
      status: 405,
      headers: jsonHeaders,
      body: JSON.stringify({ok: false, error: 'Method not allowed'}),
    };
  }

  if (!token) {
    return {
      status: 503,
      headers: jsonHeaders,
      body: JSON.stringify({
        ok: false,
        status: 'unconfigured',
        error: 'NOTION_TOKEN ist auf dem Server noch nicht gesetzt.',
      }),
    };
  }

  if (allowIp && !allowIp(clientIp)) {
    return {
      status: 429,
      headers: jsonHeaders,
      body: JSON.stringify({ok: false, error: 'Zu viele Meldungen in kurzer Zeit. Bitte kurz warten.'}),
    };
  }

  let parsed;
  try {
    parsed = typeof rawBody === 'string' ? JSON.parse(rawBody) : rawBody;
  } catch {
    return {
      status: 400,
      headers: jsonHeaders,
      body: JSON.stringify({ok: false, error: 'Ungültiges JSON.'}),
    };
  }

  try {
    const payload = normalizeBugPayload(parsed);
    const uploadedFile = await uploadScreenshotToNotion({
      token,
      screenshot: payload.screenshot,
      fetchImpl,
    });
    const page = await createNotionBugPage({
      token,
      dataSourceId,
      databaseId,
      payload,
      uploadedFile,
      fetchImpl,
    });
    return {
      status: 201,
      headers: jsonHeaders,
      body: JSON.stringify({
        ok: true,
        pageId: page?.id || null,
        hasScreenshot: Boolean(uploadedFile),
      }),
    };
  } catch (err) {
    const status = err?.statusCode || 500;
    const publicError = status >= 500 && status !== 502
      ? 'Interner Serverfehler beim Bug-Upload.'
      : err.message;
    return {
      status,
      headers: jsonHeaders,
      body: JSON.stringify({ok: false, error: publicError}),
    };
  }
}
