const cacheName = 'sattrack-v1';
const assets = [
  './',
  './index.html',
  './manifest.json',
  'https://unpkg.com',
  'https://unpkg.com'
];

// Instala o Service Worker e guarda os arquivos essenciais no cachê
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(cacheName).then(cache => {
      console.log('SatTrack: Arquivos de monitoramento salvos para uso offline!');
      return cache.addAll(assets);
    })
  );
});

// Responde com o cachê se estiver offline
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(res => {
      return res || fetch(e.request);
    })
  );
});
