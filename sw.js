// Service worker: app werkt ook offline. Verhoog VERSIE na elke update.
const VERSIE = "fenaco-v1.9.0";
const BESTANDEN = ["./", "index.html", "app.js", "firebase-config.js", "version.js", "manifest.json", "icons/icon-192.png", "icons/apple-touch-icon.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSIE).then(c => c.addAll(BESTANDEN)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSIE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.hostname === "www.gstatic.com") {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const c = res.clone(); caches.open(VERSIE).then(x => x.put(e.request, c)); return res; })));
    return;
  }
  if (url.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: "no-cache" }).then(res => { const c = res.clone(); caches.open(VERSIE).then(x => x.put(e.request, c)); return res; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
