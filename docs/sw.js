// Red primero y caché de respaldo: siempre la última versión con cobertura, y funciona sin ella.
const CACHE = 'iniciativa-v2';
const FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png',
  'fonts/alegreya-sans-latin-400-normal.woff2',
  'fonts/alegreya-sans-latin-500-normal.woff2',
  'fonts/alegreya-sans-latin-700-normal.woff2',
  'fonts/alegreya-sans-latin-800-normal.woff2',
  'fonts/grenze-gotisch-latin-600-normal.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('iniciativa-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok || r.type === 'opaque') { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: e.request.mode === 'navigate' }).then(r => r || Response.error())));
});
