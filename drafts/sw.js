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

// Admin-only draft pages (/drafts/<slug>/) get the same site header bar as /sf/: the drafts service worker answers a
// top-level page load with this wrapper, which shows the bar and loads the draft itself in a frame underneath it.
// The draft's own files in private storage are not changed. The frame's request (destination "iframe") gets the draft.
function draftShell() {
  var html = "<!doctype html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n<meta name=\"robots\" content=\"noindex, nofollow, noarchive\">\n<meta name=\"referrer\" content=\"no-referrer\">\n<meta name=\"color-scheme\" content=\"dark\">\n<title>Draft \u00b7 Live Miniatures</title>\n<link rel=\"icon\" href=\"/favicon.ico\" sizes=\"48x48\">\n<link rel=\"icon\" href=\"/favicon.svg\" type=\"image/svg+xml\">\n<style>\n@font-face{font-family:\"Geist\";src:url(/fonts/geist-sans-latin-500-normal.woff2) format(\"woff2\");font-weight:500;font-display:swap}\nhtml,body{margin:0;height:100%;overflow:hidden;background:#0a0c0d;color:#eef2f1}\n.lm-bar{position:fixed;top:0;left:0;right:0;z-index:60;display:flex;align-items:center;justify-content:space-between;gap:12px;height:40px;box-sizing:border-box;margin:0;padding:0 max(12px,env(safe-area-inset-right)) 0 max(12px,env(safe-area-inset-left));background:#0a0c0d;border-bottom:1px solid #1f2629;color:#eef2f1;font:500 13px/1 \"Geist\",ui-sans-serif,system-ui,-apple-system,\"Segoe UI\",sans-serif}\niframe.lm-embedded-map{position:fixed;top:40px;left:0;right:0;bottom:0;display:block;width:100%;height:calc(100vh - 40px);height:calc(100dvh - 40px);border:0;background:#0a0c0d}\n</style>\n<link rel=\"stylesheet\" href=\"/assets/map-cycle-944c0d5bd388.css\">\n<link rel=\"stylesheet\" href=\"/assets/gallery-header-85bab047f611.css\">\n<script defer src=\"/assets/gallery-header-721359215a36.js\"></script>\n<link rel=\"stylesheet\" href=\"/assets/creator-menu-468fdc5ce7b0.css\">\n<script src=\"/assets/creator-menu-ba548a45aa02.js\" defer></script>\n</head>\n<body>\n<nav class=\"lm-bar lm-cycle-header\" aria-label=\"Live Miniatures site\"><a class=\"lm-cycle-home\" href=\"/\" aria-label=\"Live Miniatures home\" title=\"Home\"><svg class=\"lm-stand\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m3 9 9-4 9 4-9 4-9-4Zm0 0v3l9 4 9-4V9M12 16v4m-4 1h8\"/><path d=\"m7.5 8.8 4.5-2 4.5 2-4.5 2z\" fill=\"#e7bc7d33\" stroke-width=\".8\"/></svg><span class=\"lm-cycle-brand\" aria-hidden=\"true\">Live Miniatures</span><span class=\"lm-cycle-split\" aria-hidden=\"true\"></span><svg class=\"lm-home-glyph\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"m3.5 11 8.5-7 8.5 7M6.3 9.3v10h11.4v-10M10 19.3v-5h4v5\"/></svg></a><div class=\"lm-cycle-middle\"><a class=\"lm-cycle-step\" href=\"/port/\" aria-label=\"Previous miniature: New York Harbor\" title=\"Previous: New York Harbor\"><svg width=\"17\" height=\"17\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M11 4 6 8l5 4\"/></svg></a><p class=\"lm-cycle-title\" aria-current=\"page\" aria-label=\"Draft\"><span class=\"lm-cycle-long\" aria-hidden=\"true\">Draft</span><span class=\"lm-cycle-short\" aria-hidden=\"true\">Draft</span></p><a class=\"lm-cycle-step\" href=\"/ewr/\" aria-label=\"Next miniature: Newark Airport\" title=\"Next: Newark Airport\"><svg width=\"17\" height=\"17\" viewBox=\"0 0 16 16\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m6 4 5 4-5 4\"/></svg></a></div><div class=\"lm-cycle-actions\"><details class=\"lm-creator-menu\"><summary class=\"lm-header-creator\" aria-label=\"Creator menu\" title=\"Creator menu\"><svg class=\"lm-creator-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M4 18h16M6 14v-3m4 3V6m4 8V9m4 5V4\"/></svg><span class=\"lm-action-text\">Creator</span><span class=\"lm-creator-caret\" aria-hidden=\"true\"></span></summary><div class=\"lm-creator-panel\"><a href=\"/creator/#traffic\" rel=\"nofollow\">Traffic</a><details class=\"lm-in-progress\"><summary>In progress</summary><div class=\"lm-progress-results\" aria-live=\"polite\"></div></details></div></details><button class=\"lm-fs lm-cycle-full\" type=\"button\" aria-label=\"Full screen\" aria-pressed=\"false\" title=\"Full screen\" hidden><svg class=\"lm-expand-icon\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.55\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path class=\"lm-enter\" d=\"M9 5H5v4m10-4h4v4M5 15v4h4m10-4v4h-4\"/><path class=\"lm-exit\" d=\"M5 9h4V5m10 4h-4V5M5 15h4v4m10-4h-4v4\"/></svg><span class=\"lm-action-text\">Full screen</span></button></div></nav>\n<iframe class=\"lm-embedded-map\" id=\"lm-draft-frame\" title=\"Draft miniature\"></iframe>\n<script>\n(function () {\n  var f = document.getElementById('lm-draft-frame');\n  f.addEventListener('load', function () {\n    try {\n      var t = (f.contentDocument && f.contentDocument.title || '').replace(/\\s*[\\u00b7|\\u2013-]\\s*Live Miniatures\\s*$/i, '').trim();\n      if (!t || /^drafts?\\b/i.test(t) && t.length < 7) return;\n      var el = document.querySelector('nav.lm-cycle-header .lm-cycle-title');\n      if (!el) return;\n      el.setAttribute('aria-label', t);\n      var parts = el.querySelectorAll('.lm-cycle-long,.lm-cycle-short');\n      for (var i = 0; i < parts.length; i++) parts[i].textContent = t;\n    } catch (e) { /* cross-origin or unreadable: keep \"Draft\" */ }\n  });\n  f.src = location.pathname + location.search + location.hash;\n})();\n</script>\n</body>\n</html>\n";
  return new Response(html, { status: 200, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex' } });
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
  // Top-level loads of a draft's own page show it under the site header bar (see draftShell).
  var shell = req.method === 'GET' && req.destination === 'document' && rest === 'index.html';
  e.respondWith(shell ? serveShell(req, m[1], rest, u) : serve(req, m[1], rest, u));
});

function serveShell(req, slug, rest, u) {
  return serve(req, slug, rest, u).then(function (res) {
    if (res.status !== 200) return res;
    var type = res.headers.get('content-type') || '';
    return /text\/html/i.test(type) ? draftShell() : res;
  });
}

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
