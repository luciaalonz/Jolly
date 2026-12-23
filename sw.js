// Guarda la propia app para que abra rápido y sin conexión. Los vídeos usan su propia caché.
const C = "app-v1";
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(clients.claim()));
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(
    fetch(r)
      .then((res) => { const cp = res.clone(); caches.open(C).then((c) => c.put(r, cp)).catch(() => {}); return res; })
      .catch(() => caches.match(r).then((m) => m || caches.match("./index.html")))
  );
});
