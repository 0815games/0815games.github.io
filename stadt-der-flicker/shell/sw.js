// Service Worker — nur die Hülle, nie der Spielstand.
//
// Regel: Der Cache ist ein Vorschlag, kein Gefängnis. Neue Versionen gewinnen
// immer (`skipWaiting` + `clients.claim`), alte Caches werden entfernt. Was
// nicht in der Hüllenliste steht (Spielstände, Config, Aushänge), wird nie
// zwischengespeichert.
'use strict';

const VERSION = '{{VERSION}}';
const PREFIX = 'flicker-';
const CACHE = `${PREFIX}${VERSION}`;

const SHELL = [
  './',
  './index.html',
  './app.css?v={{CSS_HASH}}',
  './app.js?v={{APP_HASH}}',
  './manifest.webmanifest',
  './icon.svg',
  './Version',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(SHELL.map(path => new Request(new URL(path, self.registration.scope).href, { cache: 'reload' }))))
      .catch(() => undefined)
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Niemals cachen: Config (kann sich ändern), alles unter /firebase/, und was
  // als Spielstand aussieht.
  if (url.pathname.includes('/firebase/') || url.pathname.endsWith('config.json')) return;

  // Netz zuerst, Cache als Rückfall — nicht umgekehrt. Ein veraltetes app.js
  // ist genau der Fehler, den ein „cache-first" einführt.
  event.respondWith(
    fetch(request)
      .then(response => {
        if (response.ok && SHELL.some(path => url.href.endsWith(path.replace('./', '')))) {
          const copy = response.clone();
          caches.open(CACHE).then(cache => cache.put(request, copy)).catch(() => undefined);
        }
        return response;
      })
      .catch(() => caches.match(request).then(hit => hit ?? caches.match(new URL('./index.html', self.registration.scope).href))),
  );
});
