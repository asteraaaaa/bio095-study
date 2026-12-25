// Replaces the old offline copy, so people see the "we moved" page. Saved progress is not touched.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.map(x => caches.delete(x)))).then(() => self.registration.unregister()).then(() => self.clients.matchAll()).then(l => l.forEach(c => c.navigate(c.url)))));
