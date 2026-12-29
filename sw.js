// Service worker Scan văn bản — phiên bản 2.32. Đổi CACHE khi phát hành bản mới.
const CACHE = 'scanvb-v2.32';
const OCRC = 'scanvb-ocr';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
// 2.32: dọn thêm tệp của mục Quét tài liệu đã gỡ khỏi bộ nhớ đệm bộ đọc chữ
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k !== OCRC).map(k => caches.delete(k)))).then(() => caches.open(OCRC)).then(c => c.keys().then(rs => Promise.all(rs.filter(r => /\/(pdfjs|so|tudien)\//.test(new URL(r.url).pathname)).map(r => c.delete(r))))).then(() => self.clients.claim())); });
// Ưu tiên bản trong bộ nhớ đệm (chạy offline), đồng thời tải bản mới ngầm cho lần mở sau.
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  if (/\/ocr\//.test(new URL(r.url).pathname)) { e.respondWith(caches.open(OCRC).then(async c => { const hit = await c.match(r); if (hit) return hit; const res = await fetch(r); if (res && res.ok && res.status === 200) c.put(r, res.clone()); return res; })); return; }
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(r, { ignoreSearch: true });
    const net = fetch(r).then(res => { if (res && res.ok) c.put(r, res.clone()); return res; }).catch(() => null);
    return hit || (await net) || new Response('Ngoại tuyến', { status: 503 });
  }));
});
