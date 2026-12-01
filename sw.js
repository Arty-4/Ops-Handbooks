// Cache-first service worker shared by both pages. Bump VERSION whenever you change any file so devices refresh.
const VERSION = "n9-v19";
const FILES = ["./", "./index.html", "./rhodes-island.html", "./cef.html", "./style.css", "./app.js",
  "./manifest-n9.webmanifest", "./manifest-ri.webmanifest", "./manifest-cef.webmanifest",
  "./icon-n9-180.png", "./icon-n9-192.png", "./icon-n9-512.png",
  "./icon-ri-180.png", "./icon-ri-192.png", "./icon-ri-512.png",
  "./icon-cef-180.png", "./icon-cef-192.png", "./icon-cef-512.png", "./img/cef-bg.jpg",
  "./img/rook.png", "./img/n9-patch.png", "./img/cef.png","./img/n9-bg.jpg","./img/ri-bg.jpg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    caches.match(e.request, {ignoreSearch: true}).then(hit => hit || fetch(e.request).then(r => {
      const copy = r.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); return r;
    }).catch(() => caches.match("./index.html")))
  );
});
