// Kill-switch service worker. Unregisters any previously-installed worker
// and clears caches so returning visitors always get fresh content.
function isAppCache(name) {
  return /(^|-)precache-v\d+-|(^|-)runtime-|workbox|vite-pwa/.test(name);
}
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) =>
  event.waitUntil(
    (async () => {
      try {
        const names = await caches.keys();
        await Promise.allSettled(
          names.filter(isAppCache).map((n) => caches.delete(n)),
        );
        await self.clients.claim();
        const clients = await self.clients.matchAll({ type: "window" });
        await Promise.allSettled(clients.map((c) => c.navigate(c.url)));
      } finally {
        await self.registration.unregister();
      }
    })(),
  ),
);
self.addEventListener("fetch", () => {});
