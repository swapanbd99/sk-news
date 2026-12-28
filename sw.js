// Intentionally does no caching, to avoid ever serving a stale version of the app.
self.addEventListener("install", function(){ self.skipWaiting(); });
self.addEventListener("activate", function(event){
  event.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});
