self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  const ok = u.origin === location.origin || /gstatic|jsdelivr|fonts\.googleapis|unsplash/.test(u.host);
  if (r.method !== 'GET' || !ok) return;
  e.respondWith(
    fetch(r).then(res => {
      if (res.ok || res.type === 'opaque') {
        const copy = res.clone();
        caches.open('hb1').then(c => c.put(r, copy));
      }
      return res;
    }).catch(() => caches.match(r, { ignoreSearch: r.mode === 'navigate' }))
  );
});
