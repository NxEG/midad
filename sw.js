/* مِداد — service worker. كاش مستقل باسم midad- */
var CACHE = 'midad-v16';
var ASSETS = ['./', './index.html', './styles.css?v=e0d31dcd', './app.js?v=7583a487', './css/editormd.min.css?v=ecb3de1f', './editormd.min.js?v=bd15c08e',
  './lib/jquery.min.js?v=86346f3e', './languages/ar.js?v=a5866443', './manifest.webmanifest', './icon.svg', './privacy.html', './licenses.html'];
self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('midad-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { console.error(err); return; }
  if (url.origin !== self.location.origin) return;
  var isStatic = /\.(png|jpe?g|svg|webp|ico|woff2?|ttf|otf|eot)$/i.test(url.pathname);
  if (isStatic) {
    e.respondWith(caches.match(req).then(function (hit) {
      return hit || fetch(req).then(function (res) {
        if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function (err) { console.error(err); }); }
        return res;
      });
    }));
    return;
  }
  e.respondWith(fetch(req).then(function (res) {
    if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }).catch(function (err) { console.error(err); }); }
    return res;
  }).catch(function (err) {
    console.error(err);
    return caches.match(req).then(function (hit) {
      if (hit) return hit;
      if (req.mode === 'navigate') return caches.match('./index.html');
      return Response.error();
    });
  }));
});
