/* Offline cache for the installed app. The page itself is fetched fresh when online (falls back to the cache offline);
   the 3D library and fonts are cached on first use. Bump VERSION when the page changes to drop old copies. */
const VERSION = 'mar-2026-12-30b';
const CDN = /(^|\.)(cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com)$/;
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(VERSION).then(c => c.addAll([new Request('./', { cache: 'no-cache' }), new Request('./index.html', { cache: 'no-cache' }), './manifest.webmanifest']).catch(() => {}))); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url), own = u.origin === self.location.origin, cdn = CDN.test(u.hostname);
  if (!own && !cdn) return;                                   /* YouTube and everything else go straight to the network */
  if (own && (req.mode === 'navigate' || /\.html$|\/$/.test(u.pathname))) {
    e.respondWith(fetch(req, { cache: 'no-cache' }).then(r => { if (r.ok) caches.open(VERSION).then(c => c.put(req, r.clone())); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match('./index.html'))));
    return;
  }
  if (own && /\.mp3$/.test(u.pathname)) { e.respondWith(media(req)); return; }   /* the voice pack: whole file cached once, ranges served from it */
  e.respondWith(caches.match(req).then(r => r || fetch(req).then(n => { if (n && (n.ok || n.type === 'opaque')) caches.open(VERSION).then(c => c.put(req, n.clone())); return n; })));
});
async function media(req) {
  const c = await caches.open(VERSION);
  let r = await c.match(req.url);
  if (!r) { r = await fetch(req.url); if (!r.ok) return r; await c.put(req.url, r.clone()); }
  const range = req.headers.get('range');
  if (!range) return r;
  const buf = await r.arrayBuffer(), m = /bytes=(\d+)-(\d*)/.exec(range), start = +m[1], end = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), { status: 206, headers: { 'Content-Type': 'audio/mpeg', 'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`, 'Accept-Ranges': 'bytes', 'Content-Length': String(end - start + 1) } });
}
