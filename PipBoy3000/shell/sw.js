// Pip-Boy 3003 Service Worker — App-Shell-Caching für Offline-Spielbetrieb.
// Quelle: shell/sw.js (Build ersetzt __PIPBOY_VERSION__ und liefert als sw.js aus).

const CACHE_NAME = 'pipboy3000-__PIPBOY_VERSION__';
const CACHE_3D_NAME = 'pipboy3000-3d-__PIPBOY_VERSION__';
const APP_SHELL = [
    './',
    './index.html',
    './app.js',
    './views_town.js',
    './views_combat.js',
    './views_social.js',
    './worker_world.js',
    './patch_notes_archive.js',
    './wiki.js',
    './app.css',
    './style.css',
    './fonts/vt323-latin-400-normal.woff2',
    './fonts/vt323-latin-ext-400-normal.woff2',
    './manifest.webmanifest',
    './icon-192.png',
    './icon-512.png',
    './Version',
    './templates/camp.html',
    './templates/char.html',
    './templates/city.html',
    './templates/clinic.html',
    './templates/combat.html',
    './templates/crafting.html',
    './templates/friends.html',
    './templates/inventory.html',
    './templates/quests.html',
    './templates/shop.html',
    './templates/wiki.html',
    './templates/worldmap.html',
    './docs/README.md',
    './docs/change.log'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        Promise.all([
            caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)),
            caches.open(CACHE_3D_NAME).then((cache) => cache.add('./world3d.js').catch(() => {}))
        ]).then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then((keys) => Promise.all(
                keys.filter((k) =>
                    (k.startsWith('pipboy3000-3d-') && k !== CACHE_3D_NAME) ||
                    (k.startsWith('pipboy3000-') && !k.startsWith('pipboy3000-3d-') && k !== CACHE_NAME)
                ).map((k) => caches.delete(k))
            ))
            .then(() => self.clients.claim())
    );
});

self.addEventListener('message', (event) => {
    const data = event && event.data;
    if (!data) return;
    if (data.type === 'SKIP_WAITING') {
        self.skipWaiting();
    } else if (data.type === 'PRECACHE_3D') {
        const target = typeof data.url === 'string' && data.url ? data.url : './world3d.js';
        event.waitUntil(
            caches.open(CACHE_3D_NAME)
                .then((c) => c.add(target))
                .catch(() => {})
        );
    } else if (data.type === 'CLEAR_3D_CACHE') {
        event.waitUntil(
            caches.keys()
                .then((keys) => Promise.all(
                    keys.filter((k) => k.startsWith('pipboy3000-3d-')).map((k) => caches.delete(k))
                ))
                .catch(() => {})
        );
    }
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (!req || req.method !== 'GET') return;

    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;
    if (url.pathname.endsWith('/build.json')) return;
    if (url.pathname.endsWith('/admin.html') || url.pathname.endsWith('/admin.js')) return;

    const matchWithIgnoreSearch = () => caches.match(req)
        .then((hit) => hit || caches.match(req, { ignoreSearch: true }));

    // 3D-Engine (world3d.js?v=...): Cache-First im dedizierten 3D-Browser-Cache für sofortiges, ruckelfreies Laden.
    if (url.pathname.endsWith('/world3d.js')) {
        event.respondWith(
            caches.open(CACHE_3D_NAME).then((cache3d) =>
                cache3d.match(req).then((hit) => hit || cache3d.match(req, { ignoreSearch: true }))
                    .then((cached) => {
                        if (cached) return cached;
                        return fetch(req).then((res) => {
                            if (res && res.ok) {
                                cache3d.put(req, res.clone()).catch(() => {});
                            }
                            return res;
                        }).catch(() => matchWithIgnoreSearch().then((fallback) => fallback || Response.error()));
                    })
            )
        );
        return;
    }

    const isCore = req.mode === 'navigate'
        || url.pathname.endsWith('/index.html')
        || url.pathname.endsWith('/manifest.webmanifest')
        || url.pathname.endsWith('/app.js')
        || url.pathname.endsWith('/views_town.js')
        || url.pathname.endsWith('/views_combat.js')
        || url.pathname.endsWith('/views_social.js')
        || url.pathname.endsWith('/worker_world.js')
        || url.pathname.endsWith('/wiki.js')
        || url.pathname.endsWith('/patch_notes_archive.js')
        || url.pathname.endsWith('/app.css')
        || url.pathname.endsWith('/style.css')
        || url.pathname.endsWith('/Version');

    if (isCore) {
        // Network-First: Updates greifen sofort, offline dient die gecachte App-Shell.
        event.respondWith(
            fetch(req)
                .then((res) => {
                    if (res && res.ok) {
                        const clone = res.clone();
                        caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
                        return res;
                    }
                    return matchWithIgnoreSearch().then((hit) => hit || res);
                })
                .catch(() => matchWithIgnoreSearch().then((hit) => {
                    if (hit) return hit;
                    return req.mode === 'navigate' ? caches.match('./index.html') : Response.error();
                }))
        );
        return;
    }

    // Cache-First für Bilder, Templates & statische Icons.
    event.respondWith(
        matchWithIgnoreSearch().then((cached) => {
            if (cached) return cached;
            return fetch(req).then((res) => {
                if (res && res.ok) {
                    const clone = res.clone();
                    caches.open(CACHE_NAME).then((c) => c.put(req, clone)).catch(() => {});
                }
                return res;
            });
        })
    );
});
