// Service Worker for Alumni Association Platform
const CACHE_NAME = 'alumni-app-v1';
const urlsToCache = [
  '/',
  '/login-screen.html',
  '/alumni_register.html',
  '/alumni_login.html',
  '/student_register.html',
  '/student_login.html',
  '/faculty_register.html',
  '/faculty_login.html',
  '/homepage.html',
  '/announcements.html',
  '/updates.html',
  '/assets/images/kl logo_white 1.svg',
  'https://fonts.googleapis.com/css2?family=Jomhuria:wght@400&display=swap',
  'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
];

// Install event
self.addEventListener('install', function(event) {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(function(cache) {
        return cache.addAll(urlsToCache);
      })
  );
});

// Fetch event
self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        // Return cached version or fetch from network
        return response || fetch(event.request);
      }
    )
  );
});

// Activate event
self.addEventListener('activate', function(event) {
  event.waitUntil(
    caches.keys().then(function(cacheNames) {
      return Promise.all(
        cacheNames.map(function(cacheName) {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});