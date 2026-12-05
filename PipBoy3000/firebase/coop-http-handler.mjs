// Produktiver HTTP-Adapter für `/api/coop/team` (kompatibel mit Node `http` UND Vercel Serverless).
// Authentifizierung ausschließlich über kurzlebige Firebase-ID-Tokens im Bearer-Header.
// Keine Cookies/Wildcard-CORS; Fehlerantworten geben keine internen Details preis.
const HEX_ID = /^[a-f0-9]{32}$/;
const SESSION_RE = /^[A-Za-z0-9_-]{1,128}$/;
const isHex = x => typeof x === 'string' && HEX_ID.test(x);
const isObj = x => x !== null && typeof x === 'object' && !Array.isArray(x);
const hasKeys = (x, k) => isObj(x) && Object.keys(x).sort().join(',') === k.split(',').sort().join(',');

function normalizeAllowedOrigins(allowedOrigins) {
    if (!allowedOrigins) return null;
    const list = Array.isArray(allowedOrigins) ? allowedOrigins : [...allowedOrigins];
    const set = new Set();
    for (const item of list) {
        if (typeof item !== 'string' || !item) continue;
        try { set.add(new URL(item).origin); } catch { /* ignore invalid */ }
    }
    return set;
}

function originAllowed(req, allowedSet, allowSameOrigin) {
    const originHeader = req.headers?.origin;
    if (!originHeader) return true; // Nicht-Browser / Same-Origin-Fetch ohne Origin
    let parsedOrigin;
    try { parsedOrigin = new URL(originHeader).origin; } catch { return false; }
    if (allowedSet && allowedSet.has(parsedOrigin)) return true;
    if (!allowSameOrigin) return false;
    const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
    if (!rawHost || /[\s\\/@]/.test(rawHost)) return false;
    const proto = String(req.headers['x-forwarded-proto'] || '').split(',')[0].trim().toLowerCase();
    if (proto === 'https' && parsedOrigin === `https://${rawHost}`) return true;
    if (proto === 'http' && parsedOrigin === `http://${rawHost}`) return true;
    if (!proto && (parsedOrigin === `https://${rawHost}` || parsedOrigin === `http://${rawHost}`)) return true;
    return false;
}

async function readJsonBody(req, limitBytes) {
    // Vercel Node-Runtime kann `req.body` bereits vorab als Objekt geparst haben;
    // falls nicht, direkt aus dem Request-Stream mit Byte-Limit lesen.
    if (req.body !== undefined && req.body !== null && !req.readable) {
        const serialized = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
        const bytes = Buffer.byteLength(serialized, 'utf8');
        if (bytes > limitBytes) return {errorStatus: 413, errorCode: 'SIZE'};
        if (isObj(req.body)) return {data: req.body, size: bytes};
        try { return {data: JSON.parse(serialized), size: bytes}; }
        catch { return {errorStatus: 400, errorCode: 'BODY'}; }
    }
    const chunks = [];
    let size = 0;
    try {
        for await (const chunk of req) {
            const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
            size += buf.length;
            if (size > limitBytes) return {errorStatus: 413, errorCode: 'SIZE'};
            chunks.push(buf);
        }
    } catch {
        return {errorStatus: 400, errorCode: 'BODY'};
    }
    let data;
    try {
        data = JSON.parse(new TextDecoder('utf-8', {fatal: true}).decode(Buffer.concat(chunks)));
    } catch {
        return {errorStatus: 400, errorCode: 'BODY'};
    }
    return {data, size};
}

export function createCoopHttpHandler({
    backend,
    allowedOrigins,
    allowSameOrigin = true,
    endpointPath = '/api/coop/team',
    maxBytes = 8192,
    slotMaxBytes = 1024 * 1024 + 8192,
} = {}) {
    if (!backend || ['create', 'join', 'leave', 'recoverOutcome', 'resolveOutcome', 'readActive'].some(k => typeof backend[k] !== 'function')) {
        throw new Error('Coop-HTTP-Handler: Backend unvollständig.');
    }
    if (!Number.isInteger(maxBytes) || maxBytes < 512 || maxBytes > 65536 ||
        !Number.isInteger(slotMaxBytes) || slotMaxBytes < maxBytes || slotMaxBytes > 2 * 1024 * 1024) {
        throw new Error('Coop-HTTP-Handler: Größenlimit ungültig.');
    }
    const allowedSet = normalizeAllowedOrigins(allowedOrigins);

    return async function handle(req, res) {
        const reply = (status, body) => {
            if (res.headersSent || res.destroyed) return;
            res.writeHead(status, {
                'content-type': 'application/json; charset=utf-8',
                'cache-control': 'no-store',
                'x-content-type-options': 'nosniff',
            });
            res.end(JSON.stringify(body));
        };

        const rawPath = String(req.url || '').split('?')[0];
        if (req.method !== 'POST' || (endpointPath && rawPath !== endpointPath)) {
            return reply(404, {error: 'NOT_FOUND'});
        }
        if (!originAllowed(req, allowedSet, allowSameOrigin)) {
            return reply(403, {error: 'ORIGIN'});
        }
        if (!/^application\/json\s*(?:;\s*charset=utf-8\s*)?$/i.test(req.headers['content-type'] || '')) {
            return reply(415, {error: 'CONTENT_TYPE'});
        }
        const authMatch = /^Bearer ([^\s]{1,16384})$/.exec(req.headers.authorization || '');
        if (!authMatch) {
            return reply(401, {error: 'AUTH'});
        }
        const token = authMatch[1];

        const parsed = await readJsonBody(req, slotMaxBytes);
        if (parsed.errorStatus) {
            return reply(parsed.errorStatus, {error: parsed.errorCode});
        }
        const {data, size} = parsed;
        if (size > maxBytes && !(backend.slots && typeof data?.kind === 'string' && data.kind.startsWith('slot-'))) {
            return reply(413, {error: 'SIZE'});
        }
        if (!isObj(data) || typeof data.session !== 'string' || !SESSION_RE.test(data.session)) {
            return reply(400, {error: 'BODY'});
        }

        const session = data.session;
        let operation = null;

        if (data.kind === 'my-team' && hasKeys(data, 'kind,session') && typeof backend.findMyTeam === 'function') {
            operation = () => backend.findMyTeam({token, session});
        } else if (data.kind === 'status' && hasKeys(data, 'kind,session,id') && isHex(data.id)) {
            operation = () => backend.readActive({token, session}, data.id);
        } else if (backend.position && ['position-reserve', 'position-read'].includes(data.kind) && hasKeys(data, 'kind,session,id') && isHex(data.id)) {
            const reqCtx = {token, session};
            operation = data.kind === 'position-reserve'
                ? async () => ({sequence: await backend.position.reserveSequence(reqCtx, data.id)})
                : async () => ({position: await backend.position.readOther(reqCtx, data.id)});
        } else if (backend.position && data.kind === 'position-publish' && hasKeys(data, 'kind,session,input') && isObj(data.input)) {
            operation = () => backend.position.publish({token, session}, data.input);
        } else if (backend.sector && data.kind === 'sector-read' && hasKeys(data, 'kind,session,id') && isHex(data.id)) {
            operation = async () => ({sector: await backend.sector.read({token, session}, data.id)});
        } else if (backend.sector && data.kind === 'sector-publish' && hasKeys(data, 'kind,session,input') && isObj(data.input)) {
            operation = () => backend.sector.publish({token, session}, data.input);
        } else if (backend.combatReward && ['combat-settle', 'combat-settle-outcome'].includes(data.kind) && hasKeys(data, 'kind,session,input') && isObj(data.input)) {
            const method = data.kind === 'combat-settle' ? 'settle' : 'settleOutcome';
            operation = () => backend.combatReward[method]({token, session}, data.input);
        } else if (backend.combat && data.kind === 'combat-read' && hasKeys(data, 'kind,session,id') && isHex(data.id)) {
            operation = () => backend.combat.read({token, session}, data.id);
        } else if (backend.combat && data.kind === 'combat-resolve' && hasKeys(data, 'kind,session,operationId,commandKind,input') &&
            isHex(data.operationId) && ['start', 'act'].includes(data.commandKind) && isObj(data.input)) {
            operation = () => backend.combat.resolve({token, session, operationId: data.operationId}, data.commandKind, data.input);
        } else if (backend.combat && ['combat-start', 'combat-act'].includes(data.kind) &&
            hasKeys(data, 'kind,session,operationId,input') && isHex(data.operationId) && isObj(data.input)) {
            operation = () => backend.combat[data.kind.slice(7)]({token, session, operationId: data.operationId}, data.input);
        } else if (backend.slots && typeof backend.slots.resolvePromote === 'function' && data.kind === 'slot-promote-resolve' &&
            hasKeys(data, 'kind,session,operationId,input') && isHex(data.operationId) && isObj(data.input)) {
            operation = () => backend.slots.resolvePromote({token, session, operationId: data.operationId}, data.input);
        } else if (backend.slots && typeof backend.slots.promote === 'function' && data.kind === 'slot-promote' &&
            hasKeys(data, 'kind,session,operationId,input') && isHex(data.operationId) && isObj(data.input)) {
            operation = () => backend.slots.promote({token, session, operationId: data.operationId}, data.input);
        } else if (backend.slots && typeof backend.slots.commit === 'function' && data.kind === 'slot-commit' &&
            hasKeys(data, 'kind,session,operationId,input') && isHex(data.operationId) && isObj(data.input)) {
            operation = () => backend.slots.commit({token, session, operationId: data.operationId}, data.input);
        } else if (backend.slots && data.kind === 'slot-read' && hasKeys(data, 'kind,session,input') && isObj(data.input)) {
            operation = () => backend.slots.read({token, session}, data.input);
        } else if (backend.slots && ['slot-acquire', 'slot-write', 'slot-resolve', 'slot-release', 'slot-adopt', 'slot-boundary'].includes(data.kind) &&
            hasKeys(data, 'kind,session,operationId,input') && isHex(data.operationId) && isObj(data.input)) {
            const method = data.kind === 'slot-boundary' ? 'recoverBoundary' : data.kind.slice(5);
            operation = () => backend.slots[method]({token, session, operationId: data.operationId}, data.input);
        } else if (['command', 'inspect', 'resolve'].includes(data.kind) && hasKeys(data, 'kind,session,operationId,action,input') &&
            isHex(data.operationId) && ['create', 'join', 'leave'].includes(data.action) && isObj(data.input)) {
            const reqCtx = {token, session, operationId: data.operationId};
            operation = data.kind === 'command'
                ? () => backend[data.action](reqCtx, data.input)
                : data.kind === 'inspect'
                    ? () => backend.recoverOutcome(reqCtx, data.action, data.input)
                    : () => backend.resolveOutcome(reqCtx, data.action, data.input);
        }

        if (!operation) {
            return reply(400, {error: 'BODY'});
        }

        try {
            const result = await operation();
            return reply(200, result);
        } catch {
            return reply(409, {error: 'UNCONFIRMED'});
        }
    };
}
