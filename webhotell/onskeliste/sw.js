// Ønskeliste – enkel service worker. Den gjør siden installerbar (og «Del til Ønskeliste» mulig
// på Android). Den lagrer ingenting: alt hentes fra nettet som vanlig, med en enkel melding uten nett.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(function () {
    return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Uten nett</title>' +
      '<p style="font-family:sans-serif;padding:2rem">Du er ikke koblet til nettet. Prøv igjen når du har dekning.</p>',
      { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
  }));
});
