const C = 'acls-for-you-v1';
const A = ['./', 'index.html', 'manifest.json',
  'assets/acls-for-you-logo.jpg', 'assets/icon-192.png',
  'assets/icon-512.png', 'assets/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(C).then(c => c.addAll(A)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k))))
    .then(() => clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.status === 200 && !e.request.url.endsWith('.mp4')) {
      const x = r.clone();
      caches.open(C).then(c => c.put(e.request, x)).catch(() => {});
    }
    return r;
  }).catch(() => caches.match(e.request)));
});
