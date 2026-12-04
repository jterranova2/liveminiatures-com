/* Live Miniatures drafts: service worker for liveminiatures.com/drafts/.
   Drafts are rough miniatures that aren't public. None of their files are on this site: they sit in a private storage
   bucket (lm-drafts) that only the site's admin account can read. When the admin opens /drafts/<name>/, this worker
   fetches each file from that bucket with the admin's sign-in, which /drafts/ (the loader) stores in this browser.
   With no sign-in, or for anyone who isn't the admin, the bucket refuses and nothing is shown. */
'use strict';
var SB = 'https://bbrznvcfsrkdcppsphfi.supabase.co';
var KEY = 'sb_publishable_VcvK39pFfjGDswffVIMQEw_xuq4jHgh';
var BUCKET = 'lm-drafts';
var CACHE = 'lm-drafts-v1';
var SLUG = /^[a-z0-9][a-z0-9-]{1,59}$/;
var TYPES = {
  html: 'text/html; charset=utf-8', htm: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8',
  css: 'text/css; charset=utf-8', json: 'application/json', geojson: 'application/geo+json', map: 'application/json', txt: 'text/plain; charset=utf-8',
  csv: 'text/csv; charset=utf-8', xml: 'application/xml', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg',
  webp: 'image/webp', avif: 'image/avif', gif: 'image/gif', ico: 'image/x-icon', wasm: 'application/wasm', glb: 'model/gltf-binary',
  gltf: 'model/gltf+json', bin: 'application/octet-stream', ktx2: 'image/ktx2', hdr: 'application/octet-stream', woff: 'font/woff',
  woff2: 'font/woff2', ttf: 'font/ttf', otf: 'font/otf', mp3: 'audio/mpeg', ogg: 'audio/ogg', wav: 'audio/wav', mp4: 'video/mp4', webm: 'video/webm',
  pbf: 'application/x-protobuf', mvt: 'application/vnd.mapbox-vector-tile'
};

self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });

// The sign-in the loader saved: { t: access token, exp: seconds since 1970 }.
function readAuth() {
  return new Promise(function (resolve) {
    var open;
    try { open = indexedDB.open('lm-drafts', 1); } catch (e) { return resolve(null); }
    open.onupgradeneeded = function () { open.result.createObjectStore('kv'); };
    open.onerror = function () { resolve(null); };
    open.onsuccess = function () {
      try {
        var get = open.result.transaction('kv', 'readonly').objectStore('kv').get('auth');
        get.onsuccess = function () { resolve(get.result || null); };
        get.onerror = function () { resolve(null); };
      } catch (e) { resolve(null); }
    };
  });
}
function fresh(a) { return a && a.t && a.exp && a.exp * 1000 > Date.now() + 20000; }

function page(status, title, text) {
  var html = '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta name="robots" content="noindex"><title>' + title + '</title><body style="margin:0;background:#0a0c0d;color:#eef2f1;' +
    'font:16px/1.5 system-ui,sans-serif;display:grid;place-items:center;min-height:100vh"><div style="max-width:420px;padding:24px">' +
    '<h1 style="font-size:22px;margin:0 0 8px">' + title + '</h1><p style="color:#b3bdba;margin:0 0 16px">' + text + '</p>' +
    '<a href="/" style="color:#8ff5cf">Live Miniatures</a></div>';
  return new Response(html, { status: status, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' && req.method !== 'HEAD') return;
  var u = new URL(req.url);
  if (u.origin !== self.location.origin) return;
  var m = /^\/drafts\/([^/]+)(\/.*)?$/.exec(u.pathname);
  if (!m || !SLUG.test(m[1])) return;            // /drafts/ itself and its own files (sw.js, drafts.js) come from the site
  if (m[2] === undefined) {                        // /drafts/name -> /drafts/name/
    if (req.mode === 'navigate') e.respondWith(Response.redirect(u.origin + '/drafts/' + m[1] + '/' + u.search, 302));
    return;
  }
  var rest = m[2].slice(1);
  if (rest === '' || rest.slice(-1) === '/') rest += 'index.html';
  e.respondWith(serve(req, m[1], rest, u));
});

function serve(req, slug, rest, u) {
  var nav = req.mode === 'navigate';
  var key = u.origin + '/drafts/' + slug + '/' + rest;
  var parts = rest.split('/');
  try { parts = parts.map(function (p) { return decodeURIComponent(p); }); } catch (err) { return Promise.resolve(page(400, 'Bad address', 'That address can’t be read.')); }
  if (parts.some(function (p) { return p === '..' || p === '.' || p === ''; })) return Promise.resolve(page(400, 'Bad address', 'That address can’t be read.'));
  var toLoader = function () {
    return Response.redirect(u.origin + '/drafts/?open=' + slug + '&next=' + encodeURIComponent(u.pathname + u.search), 302);
  };
  return readAuth().then(function (a) {
    var ok = fresh(a);
    if (nav && !ok) return toLoader();          // every page load needs a current admin sign-in
    return caches.open(CACHE).then(function (cache) {
      return cache.match(key).then(function (hit) {
        if (hit && (ok || !nav)) return hit;
        if (!ok) return new Response('Sign in again', { status: 401, headers: { 'cache-control': 'no-store' } });
        var url = SB + '/storage/v1/object/authenticated/' + BUCKET + '/' + slug + '/' + parts.map(encodeURIComponent).join('/');
        return fetch(url, { headers: { Authorization: 'Bearer ' + a.t, apikey: KEY }, cache: 'no-store' }).then(function (res) {
          if (res.ok) {
            var ext = (rest.split('.').pop() || '').toLowerCase();
            var type = TYPES[ext] || res.headers.get('content-type') || 'application/octet-stream';
            return res.arrayBuffer().then(function (body) {
              var out = new Response(body, { status: 200, headers: { 'content-type': type, 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
              return cache.put(key, out.clone()).catch(function () {}).then(function () { return out; });
            });
          }
          return res.text().then(function (t) {
            var expired = res.status === 401 || res.status === 403 || /jwt|token|expired|unauthori[sz]ed|signature/i.test(t);
            if (expired && nav) return toLoader();
            if (expired) return new Response('Sign in again', { status: 401, headers: { 'cache-control': 'no-store' } });
            if (nav) return page(404, 'Not in your drafts', 'There’s no draft at this address, or this account can’t open it.');
            return new Response('Not found', { status: 404, headers: { 'cache-control': 'no-store' } });
          });
        }, function () {
          return nav ? page(503, 'Couldn’t load the draft', 'The connection dropped. Reload to try again.') : new Response('', { status: 503 });
        });
      });
    });
  });
}
