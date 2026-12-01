
const CACHE = 'luz-ai-v1';
const ARCHIVOS = [
  './',
  'index.html',
  'manifest.json',
  'ELEMENTOS.html',
  'SERVICIOS.html',
  'configuracion.html',
  'grupo1.html',
  'grupo2.html',
  'grupo3.html',
  'grupos.html'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)));
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});