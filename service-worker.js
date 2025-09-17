self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open('pso-cache').then(function(cache) {
      return cache.addAll([
        '/',
        '/index.html',
        '/about.html',
        '/services.html',
        '/contact.html',
        '/style.css',
        '/app.js',
        '/app.jpg'
      ]);
    })
  );
});
self.addEventListener('fetch', function(e) {
  e.respondWith(
    caches.match(e.request).then(function(response) {
      return response || fetch(e.request);
    })
  );
});