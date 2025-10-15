const CACHE_VERSION = "v0";
self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  // Network-first for HTML, otherwise cache-first fallback to network
  if (request.headers.get("accept")?.includes("text/html")) {
    event.respondWith((async () => {
      try {
        const networkResponse = await fetch(request);
        return networkResponse;
      } catch {
        const cache = await caches.open(CACHE_VERSION);
        const cached = await cache.match("/");
        return cached || Response.error();
      }
    })());
  }
});
