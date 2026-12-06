const CACHE = 'turkey-carpet-v51';
const FILES = ['./', 'index.html', 'app.js?v=51', 'logo.png', 'logo-wide.png', 'hero.jpg', 'icon-192.png', 'icon-512.png', 'manifest.webmanifest'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k.startsWith('turkey-carpet-')).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
// Network first, so updates show straight away; cache when offline.
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: e.request.mode === 'navigate' ? 'no-store' : 'no-cache' }).then((res) => {
      if (res.ok && new URL(e.request.url).origin === location.origin) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
