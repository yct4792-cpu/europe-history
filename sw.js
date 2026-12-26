// 离线缓存：本站文件先用缓存打开，同时在后台取新版本更新缓存
const C = 'europe-history-v1';
const CORE = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "app.js", "data-china.js", "data-core.js", "data-en-events.js", "data-en-misc.js", "data-en-people.js", "data-en-pol.js", "data-en-rul-a.js", "data-en-rul-b.js", "data-en-rul-c.js", "data-en-rul-d.js", "data-en-rul-e.js", "data-en-rul-f.js", "data-events.js", "data-laws.js", "data-mapnames.js", "data-people.js", "data-places.js", "data-relations.js", "data-rul-a.js", "data-rul-b.js", "data-rul-c.js", "data-rul-d.js", "data-rul-e.js", "data-rul-f.js", "data-stories-a.js", "data-stories-b.js", "data-stories-c.js", "data-videos.js", "data-world.js", "lib/echarts.min.js"];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(C).then(c => c.match(e.request, {ignoreSearch: true}).then(hit => {
    const net = fetch(e.request).then(r => { if (r && r.ok) c.put(e.request, r.clone()); return r; }).catch(() => hit);
    return hit || net;
  })));
});
