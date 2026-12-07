import {
  MAX_REQUEST_BYTES,
  createRateLimiter,
  handleBugReportRequest,
} from '../lib/notion-bug-report.mjs';

const allowIp = createRateLimiter();

function readRawBody(req, limitBytes = MAX_REQUEST_BYTES) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let total = 0;
    let settled = false;
    req.on('data', chunk => {
      if (settled) return;
      total += chunk.length;
      if (total > limitBytes) {
        settled = true;
        reject(Object.assign(new Error('Anfrage zu groß.'), {statusCode: 413}));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (settled) return;
      settled = true;
      resolve(Buffer.concat(chunks).toString('utf8'));
    });
    req.on('error', err => {
      if (settled) return;
      settled = true;
      reject(err);
    });
  });
}

export default async function handler(req, res) {
  const origin = req.headers?.origin || '';
  const forwarded = String(req.headers?.['x-forwarded-for'] || '');
  const clientIp = forwarded.split(',')[0].trim() || req.socket?.remoteAddress || 'unknown';

  let rawBody = '';
  if (req.method === 'POST') {
    if (req.body && typeof req.body === 'object') {
      rawBody = req.body;
    } else if (typeof req.body === 'string') {
      rawBody = req.body;
    } else {
      try {
        rawBody = await readRawBody(req);
      } catch (err) {
        const status = err?.statusCode || 400;
        const result = await handleBugReportRequest({
          method: 'OPTIONS',
          origin,
        });
        res.writeHead(status, {...result.headers, 'content-type': 'application/json; charset=utf-8'});
        res.end(JSON.stringify({ok: false, error: err?.message || 'Anfrage fehlerhaft.'}));
        return;
      }
    }
  }

  const result = await handleBugReportRequest({
    method: req.method || 'GET',
    origin,
    clientIp,
    rawBody,
    allowIp,
  });

  res.writeHead(result.status, result.headers);
  res.end(result.body);
}
