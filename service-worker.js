self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("pwa-crud-cache").then((cache) => {
      return cache.addAll([
        "/",
        "/index.html",
        "/script.js",
        "/manifest.json",
        "https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css"
      ]);
    })
  );
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});