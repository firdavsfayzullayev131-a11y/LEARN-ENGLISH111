// Yangilanish chiqarganda CACHE nomidagi raqamni oshiring (v1 -> v2)
const CACHE = 'vocab-master-v19';
const ASSETS = [
  './',
  './index.html',
  './design.js',
  './art-ben.jpg',
  './art-books.jpg',
  './art-cap.jpg',
  './art-listen.jpg',
  './art-mic.jpg',
  './art-trophy.jpg',
  './words.js',
  './spk-extra.js',
  './speaking.html',
  './studio.js',
  './dictation.js',
  './dictation-data.js',
  './essay.js',
  './profile.js',
  './pron.js',
  './pron-data.js',
  './essay-data.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './library.js',
  './book-data.js',
  './movies.js',
  './manager.js',
  './admin.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (new URL(req.url).origin !== location.origin) return;

  // Sahifa: avval internet (yangi versiya), bo'lmasa keshdan
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit || caches.match('./index.html')))
    );
    return;
  }

  // Qolgan fayllar ham: avval internet, bo'lmasa keshdan
  e.respondWith(
    fetch(req).then((res) => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req))
  );
});
