// Service worker: menyimpan tampilan aplikasi di HP supaya tetap bisa dibuka tanpa sinyal.
// Data kasus TIDAK disimpan di sini (tetap lewat server Apps Script, dengan cadangan di localStorage).
// Naikkan VERSI setiap kali index.html diubah agar HP mengambil versi baru.
const VERSI = 'kt-survei-v2';
const INTI = ['./', './index.html', './manifest.json', './ikon-192.png', './ikon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSI).then(c => c.addAll(INTI)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSI).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return; // panggilan ke server (POST) tidak disimpan
  const url = new URL(req.url);
  const font = /fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !font) return;
  if (req.mode === 'navigate') {
    // halaman: coba jaringan dulu (versi terbaru), kalau tanpa sinyal pakai simpanan
    e.respondWith(fetch(req).then(r => { const c = r.clone(); caches.open(VERSI).then(x => x.put('./index.html', c)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  e.respondWith(caches.match(req).then(ada => ada || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(VERSI).then(x => x.put(req, c)); }
    return r;
  })));
});
