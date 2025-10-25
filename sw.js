// Simple service worker to map /favicon.ico to logo.png
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (event) => {
  try {
    const url = new URL(event.request.url);
    if (url.pathname === '/favicon.ico') {
      event.respondWith(fetch('/logo.png', { cache: 'reload' }));
      return;
    }
  } catch (_) {
    // no-op
  }
});


