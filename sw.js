// Works offline: fetch fresh files when there is a connection, fall back to the last copy when there isn't.
const CACHE = 'endless-combo';
const FILES = ['./', 'engine.js', 'manifest.webmanifest', 'icon.svg', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); });
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url), font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (e.request.method !== 'GET' || (url.origin !== location.origin && !font)) return;
  const fresh = () => fetch(e.request).then(res => { if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); } return res; });
  e.respondWith(font ? caches.match(e.request).then(hit => hit || fresh()) : fresh().catch(() => caches.match(e.request, { ignoreSearch: true })));
});
