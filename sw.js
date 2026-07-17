// Offline shell for the app files and Leaflet assets: serve from cache,
// refresh the cache in the background so updates arrive on the next open.
const CACHE = "reels-maps-v2";
const SHELL = ["./", "./index.html", "./manifest.webmanifest",
               "./icon-180.png", "./icon-192.png", "./icon-512.png",
               "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css",
               "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
  ).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  const cacheable = e.request.method === "GET" &&
    (url.origin === location.origin || url.hostname === "unpkg.com");
  if (!cacheable) return; // API calls (tiktok, jina, nominatim, tiles) go to network
  e.respondWith(
    caches.match(e.request).then(hit => {
      const refetch = fetch(e.request)
        .then(resp => {
          if (resp.ok) caches.open(CACHE).then(c => c.put(e.request, resp.clone()));
          return resp;
        })
        .catch(() => hit || new Response("Offline and not cached.",
          {status: 503, statusText: "Service Unavailable",
           headers: {"Content-Type": "text/plain"}}));
      return hit || refetch;
    })
  );
});
