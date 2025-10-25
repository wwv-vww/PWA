const CACHE_NAME = 'pwa-example-v1';
const urlsToCache = [
  './',      
  './index.html',
  './install.html',
  './style.css',
  './install.css',
  './app.js',
  './install.js',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Кешування файлів...');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) return response;
        // fallback для fetch
        return fetch(event.request).catch(err => {
          console.warn('Не вдалося завантажити:', event.request.url);
        });
      })
  );
});

