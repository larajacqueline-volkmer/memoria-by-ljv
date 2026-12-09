// sw.js
// Service Worker for Memoria
// Caches core assets for offline use and updates cache when version changes.

const CACHE_NAME = 'memoria-cache-v2';

const CORE_ASSETS = [
  './',
  './index.html',
  './learn.html',
  './decks.html',
  './quests.html',
  './stats.html',
  './pdf.html',
  './settings.html',
  './style.css',
  './main.js',
  './vendor/pdfjs/pdf.min.js',
  './vendor/pdfjs/pdf.worker.min.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
  
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key.startsWith('memoria-cache-') && key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(CACHE_NAME).then(cache => cache.match(req)).then((cachedRes) => {
      if (cachedRes) return cachedRes;

      return fetch(req)
        .then((networkRes) => {
          if (
            req.method === 'GET' &&
            networkRes.status === 200 &&
            networkRes.type === 'basic'
          ) {
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(req, networkRes.clone());
            });
          }
          return networkRes;
        })
        .catch(() => {
          if (
            req.mode === 'navigate' ||
            ((req.headers.get('accept') || '').includes('text/html'))
          ) {
            return caches.open(CACHE_NAME).then(cache => cache.match('./index.html'));
          }
          return Response.error();
        });
    })
  );
});
