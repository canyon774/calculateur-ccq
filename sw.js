const CACHE_NAME = 'ccq-app-v1';
const FICHIERS_A_CACHER = [
  '/',
  '/index.html',
  '/manifest.json'
  // Si tu ajoutes des fichiers .css ou .js séparés plus tard, tu les listeras ici
];

// 1. Installation : on télécharge les fichiers dans la mémoire du téléphone
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(FICHIERS_A_CACHER))
  );
});

// 2. Interception : quand le téléphone demande la page, on vérifie le cache en premier (Mode Hors-Ligne)
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => response || fetch(event.request))
  );
});
