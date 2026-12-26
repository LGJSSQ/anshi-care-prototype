/* 安时智护 · 可交互原型 service worker
   更新代码后请把 CACHE 的版本号 +1（例如 v1 → v2），避免手机继续用旧缓存。 */
const CACHE = 'anshi-care-v1';
const ASSETS = [
  './', './index.html', './favicon.svg', './manifest.webmanifest',
  './screens.css', './app.css', './icons.js',
  './app-core.js', './views-onboarding.js', './views-plan.js', './views-daily.js',
  './views-family.js', './views-safety.js', './app-boot.js',
  './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'
];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).then(resp => {
      const copy = resp.clone(); caches.open(CACHE).then(cache => cache.put('./index.html', copy));
      return resp;
    }).catch(() => caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(event.request).then(cached => {
    if (cached) return cached;
    return fetch(event.request).then(resp => {
      if (resp && resp.ok) { const copy = resp.clone(); caches.open(CACHE).then(cache => cache.put(event.request, copy)); }
      return resp;
    }).catch(() => caches.match('./index.html'));
  }));
});
