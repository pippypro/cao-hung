/* Giữ trang chạy được khi mất mạng: vỏ trang lấy từ bộ nhớ đệm rồi cập nhật ngầm, ảnh và phông lưu lại sau lần xem đầu. */
var SHELL = 'theo-doi-shell-v25', IMG = 'theo-doi-img-v1', FONT = 'theo-doi-font-v1';
var FILES = ['./', 'data.js', 'lich.js', 'media.js', 'info.js', 'manifest.webmanifest', 'icon-192.png'];
var BASE = new URL('./', location.href).pathname;
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(SHELL).then(function (c) { return c.addAll(FILES.map(function (f) { return new Request(f, { cache: 'reload' }); })); /* bỏ qua bộ nhớ đệm HTTP 10 phút của GitHub Pages */ }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return /^theo-doi-/.test(k) && [SHELL, IMG, FONT].indexOf(k) < 0; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function cacheFirst(name, req) {
  return caches.open(name).then(function (c) {
    return c.match(req.url).then(function (hit) {
      return hit || fetch(req).then(function (res) { if (res.ok || res.type === 'opaque') c.put(req.url, res.clone()); return res; });
    });
  });
}
function staleWhileRevalidate(req) {
  var key = req.url.split('?')[0].split('#')[0].replace(/index\.html$/, '');
  return caches.open(SHELL).then(function (c) {
    return c.match(key).then(function (hit) {
      var net = fetch(req.url, { cache: 'no-cache' }).then(function (res) { if (res.ok) c.put(key, res.clone()); return res; });
      if (hit) { net.catch(function () {}); return hit; }
      return net;
    });
  });
}
self.addEventListener('fetch', function (e) {
  var req = e.request, u = new URL(req.url);
  if (req.method !== 'GET') return;
  if (u.origin === location.origin) {
    if (/\/img\/[^/]+\.jpg$/.test(u.pathname)) e.respondWith(cacheFirst(IMG, req));
    else if (u.pathname.indexOf(BASE) === 0) e.respondWith(staleWhileRevalidate(req));
  } else if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(cacheFirst(FONT, req));
});
