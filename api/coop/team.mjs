// Vercel Serverless Function für `/api/coop/team`.
// Erwartet `FIREBASE_SERVICE_ACCOUNT_JSON` (und optional `FIREBASE_DATABASE_URL`,
// `COOP_ALLOWED_ORIGINS`) ausschließlich in Vercel-Umgebungsvariablen.
import {initializeApp, getApps, cert} from 'firebase-admin/app';
import {getAuth} from 'firebase-admin/auth';
import {getDatabase} from 'firebase-admin/database';
import {createCoopTeamBackend} from '../../PipBoy3000/firebase/coop-team-backend.mjs';
import {createCoopHttpHandler} from '../../PipBoy3000/firebase/coop-http-handler.mjs';

const DEFAULT_DB_URL = 'https://pipboy-rpg-default-rtdb.europe-west1.firebasedatabase.app';

let cachedHandler = null;

function getHandler() {
    if (cachedHandler) return cachedHandler;
    const rawCreds = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
    if (!rawCreds) {
        throw new Error('FIREBASE_SERVICE_ACCOUNT_JSON fehlt.');
    }
    const serviceAccount = JSON.parse(rawCreds);
    const databaseURL = process.env.FIREBASE_DATABASE_URL || DEFAULT_DB_URL;
    const app = getApps().length
        ? getApps()[0]
        : initializeApp({credential: cert(serviceAccount), databaseURL});
    const auth = getAuth(app);
    const db = getDatabase(app);
    const allowedOrigins = process.env.COOP_ALLOWED_ORIGINS
        ? process.env.COOP_ALLOWED_ORIGINS.split(',').map(s => s.trim()).filter(Boolean)
        : undefined;
    const backend = createCoopTeamBackend({db, auth, snapshotMode: 'json-v1'});
    cachedHandler = createCoopHttpHandler({
        backend,
        allowedOrigins,
        allowSameOrigin: true,
        endpointPath: null, // Vercel routet bereits nach `/api/coop/team`
    });
    return cachedHandler;
}

export default async function handler(req, res) {
    try {
        const fn = getHandler();
        return await fn(req, res);
    } catch {
        if (!res.headersSent && !res.destroyed) {
            res.writeHead(503, {
                'content-type': 'application/json; charset=utf-8',
                'cache-control': 'no-store',
                'x-content-type-options': 'nosniff',
            });
            res.end(JSON.stringify({error: 'BACKEND_NOT_CONFIGURED'}));
        }
    }
}
