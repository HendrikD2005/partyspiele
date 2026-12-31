// Netz zuerst (max. 2,5 s), sonst Cache: aktuell bei gutem, spielbar bei schlechtem Empfang.
const CACHE = 'party-v11';
const SHELL = ['./', 'index.html', 'style.css', 'app.js', 'core.js', 'art.js', 'content.js', 'own.js', 'manifest.webmanifest', 'img/icon-192.png',
  'games/imposter.js', 'games/bomb.js', 'games/forehead.js', 'games/cards.js', 'games/dart.js', 'games/dart-logic.js',
  'https://cdn.jsdelivr.net/npm/@fontsource/lilita-one@5.2.8/files/lilita-one-latin-400-normal.woff2'];
// Bilder und Töne kommen nach dem Start im Hintergrund dazu. Neue Dateien: CACHE hochzählen.
const SNDS = ['tick', 'tock', 'fuse', 'boom', 'ding', 'nope', 'throw', 'card', 'thunk', 'alarm', 'reveal', 'applaus'].map(n => `snd/${n}.mp3`);
const IMGS = ['imposter', 'bombe', 'stirnraten', 'karten', 'dart', 'bombe_solo', 'pfeil', 'scheibe', ...[...Array(24).keys()].flatMap(i => ['a', 'b', 'c'].map(m => `f${i}${m}`))].map(n => `img/${n}.webp`);
const CDN = ['cdn.jsdelivr.net', 'storage.googleapis.com'];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)));
});
async function loadImages() {
  const c = await caches.open(CACHE);
  for (const i of [...SNDS, ...IMGS]) if (!(await c.match(i))) await c.add(i).catch(() => {});
}
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
// Die Seite stößt das an, damit die Aktivierung nicht auf alle Bilder wartet.
self.addEventListener('message', e => { if (e.data === 'bilder') e.waitUntil(loadImages()); });

// Nur im eigenen Cache suchen: Ein alter kann nach einem Update noch veraltete Töne und Bilder enthalten.
const find = async (req, opt) => (await caches.open(CACHE)).match(req, opt);
async function store(req, res) {
  if (res.ok || res.type === 'opaque') (await caches.open(CACHE)).put(req, res.clone());
  return res;
}
async function shell(req) {
  const cached = await find(req, { ignoreSearch: true });
  const net = fetch(req).then(r => store(req, r));
  if (!cached) return net;
  net.catch(() => {});
  return Promise.race([net.catch(() => cached), new Promise(r => setTimeout(() => r(cached), 2500))]);
}
async function cdn(req) {
  return (await find(req)) || store(req, await fetch(req));
}
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.origin === location.origin) e.respondWith(/\/(img|snd)\//.test(u.pathname) ? cdn(e.request) : shell(e.request));
  else if (CDN.includes(u.hostname)) e.respondWith(cdn(e.request));
});
