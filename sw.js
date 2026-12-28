/* Máquina limpia: sin caché de red; la app vive en el navegador y en el disco. */
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
