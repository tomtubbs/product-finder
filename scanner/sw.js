// Keeps a copy of the scanner page on the phone so it still opens with no signal.
// It always tries the network first, so a new version shows up as soon as there is a connection.
const CACHE = 'reserve-scanner-1';
const SCOPE = new URL('./', self.location).pathname;

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'icon-180.png'])).catch(() => {}));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(SCOPE)) return;
  const key = req.mode === 'navigate' ? './' : req;
  const fresh = fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
    return res;
  });
  const slow = new Promise(done => setTimeout(done, 4000)).then(() => caches.match(key));
  e.respondWith(Promise.race([fresh.catch(() => null), slow]).then(res => res || caches.match(key)).then(res => res || fresh));
});
