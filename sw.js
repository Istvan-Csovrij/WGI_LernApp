const CACHE_NAME = 'wgi-lern-coach-v15';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/icon.svg',
  './css/style.css?v=20261130_v15',
  './js/storage.js?v=20261130_v15',
  './js/cloud.js?v=20261130_v15',
  './js/speech.js?v=20261130_v15',
  './js/engine.js?v=20261130_v15',
  './js/exam-engine.js?v=20261130_v15',
  './js/app.js?v=20261130_v15',
  './data/subjects.js?v=20261130_v15',
  './data/wgi.js?v=20261130_v15',
  './data/mathe.js?v=20261130_v15',
  './data/pvm.js?v=20261130_v15',
  './data/it.js?v=20261130_v15',
  './data/bio.js?v=20261130_v15',
  './data/exams-pvm.js?v=20261130_v15',
  './data/exams-mathe.js?v=20261130_v15',
  './data/exams-core.js?v=20261130_v15'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Network-First: Always load newest GitHub Pages updates immediately; fall back to cache only when offline
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
