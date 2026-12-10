/* Fire Zone service worker: caches first-party app shell only.
   Network-first for the app shell, so updates reach phones
   automatically on the next visit (no cache-busting links needed).
   Offline: falls back to the cached copy.
   Never touches Supabase, or any API/CDN request. */
var CACHE_NAME = "fire-zone-v4";
var CORE = ["./", "index.html", "manifest.webmanifest", "icon.svg"];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return cache.addAll(CORE);
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  if (event.request.method !== "GET") return;
  var url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return; // ignore CDNs/APIs (Supabase, jsdelivr, ...)
  var coreUrls = CORE.map(function (p) { return new URL(p, self.registration.scope).href; });
  if (coreUrls.indexOf(url.href) === -1) return; // not part of the app shell: let the network handle it
  event.respondWith(
    fetch(event.request).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE_NAME).then(function (cache) { cache.put(event.request, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(event.request); // offline: use the cached copy
    })
  );
});
