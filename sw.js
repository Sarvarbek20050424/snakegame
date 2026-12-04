/* Retro o'yinlar - service worker: butun to'plamni internetsiz ishlatish uchun.
   Fayllar o'zgarganda CACHE nomidagi raqamni oshiring. */
const CACHE = 'retro-v7';
const SHELL = [
  './', './index.html', './manifest.json',
  './iloncha/', './iloncha/index.html',
  './devor/', './devor/index.html',
  './koptok/', './koptok/index.html',
  './kema/', './kema/index.html',
  './mina/', './mina/index.html',
  './music.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png'
];

// O'rnatish: barcha o'yin sahifalarini oldindan keshlash
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

// Faollashish: eski versiya keshlarini o'chirish
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Sahifalar: avval tarmoq (yangi versiya uchun), internet bo'lmasa - shu sahifaning keshdagi nusxasi
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return res; })
        .catch(async () => (await caches.match(req, { ignoreSearch: true }))
          || (await caches.match(url.pathname.endsWith('/') ? url.pathname + 'index.html' : url.pathname + '/'))
          || caches.match('./index.html'))
    );
    return;
  }

  // Google Fonts (VT323): keshdan, fonda yangilanadi
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(
      caches.open(CACHE).then(async c => {
        const hit = await c.match(req);
        const net = fetch(req).then(res => { if (res.ok || res.type === 'opaque') c.put(req, res.clone()); return res; }).catch(() => hit);
        return hit || net;
      })
    );
    return;
  }

  // Boshqa o'z fayllarimiz: avval kesh
  if (url.origin === location.origin) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
  }
});
