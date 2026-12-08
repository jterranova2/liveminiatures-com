/* Live Miniatures drafts (admin only).
   Rough miniatures that aren't ready for the public live in a private storage bucket, lm-drafts, as one folder each:
   <name>/index.html and the rest of the build, <name>/draft.json ({title, blurb, category, sort, thumb}) and a thumbnail.
   One file at the bucket's top, _status.json ({drafts: {<name>: {stage, status, where}}}), holds each draft's progress
   line, so a session can update every status by replacing that one file.
   Only the site's admin account can list or read that bucket, so nothing about a draft (not even its name) is in the
   public site. This file is loaded only after an admin sign-in is found in the browser:
   - in Creator > In progress it lists the signed-in admin's draft names and readiness;
   - on /drafts/ (the loader) it checks the sign-in, hands it to /drafts/sw.js and opens the draft;
   - on /admin/ it lists, adds, replaces and removes drafts. */
(function () {
  'use strict';
  var SB_URL = 'https://bbrznvcfsrkdcppsphfi.supabase.co';
  var SB_KEY = 'sb_publishable_VcvK39pFfjGDswffVIMQEw_xuq4jHgh';
  var BUCKET = 'lm-drafts', CACHE = 'lm-drafts-v1';
  var SLUG = /^[a-z0-9][a-z0-9-]{1,59}$/;
  var TYPES = {
    html: 'text/html', htm: 'text/html', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', json: 'application/json',
    geojson: 'application/geo+json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp',
    avif: 'image/avif', gif: 'image/gif', wasm: 'application/wasm', glb: 'model/gltf-binary', gltf: 'model/gltf+json', txt: 'text/plain',
    csv: 'text/csv', woff: 'font/woff', woff2: 'font/woff2', mp3: 'audio/mpeg', mp4: 'video/mp4', webm: 'video/webm'
  };

  function client() {
    return window.supabase.createClient(SB_URL, SB_KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, flowType: 'pkce', storageKey: 'lm-admin-auth' }
    });
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function statusLine(d) {
    return d.status || d.stage ? '<p class="st">' + (d.stage ? '<b>' + esc(d.stage) + '</b>' : '') + esc(d.status) + '</p>' : '';
  }
  function typeOf(path) { return TYPES[(String(path).split('.').pop() || '').toLowerCase()] || 'application/octet-stream'; }

  // ---------- the sign-in handed to the service worker ----------
  function kv(mode, fn) {
    return new Promise(function (resolve, reject) {
      var open = indexedDB.open('lm-drafts', 1);
      open.onupgradeneeded = function () { open.result.createObjectStore('kv'); };
      open.onerror = function () { reject(open.error); };
      open.onsuccess = function () {
        var tx = open.result.transaction('kv', mode), r = fn(tx.objectStore('kv'));
        tx.oncomplete = function () { resolve(r && r.result); };
        tx.onerror = function () { reject(tx.error); };
      };
    });
  }
  function saveAuth(session) {
    return kv('readwrite', function (s) { return s.put({ t: session.access_token, exp: session.expires_at }, 'auth'); });
  }
  // Called on sign-out: forget the sign-in and every cached draft file in this browser.
  function forget() {
    var a = kv('readwrite', function (s) { return s.delete('auth'); }).catch(function () {});
    var b = window.caches ? caches.delete(CACHE).catch(function () {}) : Promise.resolve();
    try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf('lm-drafts-ver:') === 0) localStorage.removeItem(k); }); } catch (e) {}
    return Promise.all([a, b]);
  }

  // ---------- reading the bucket ----------
  function progress(st) {
    return st.download('_status.json').then(function (d) {
      return d.data ? d.data.text().then(function (t) { try { return (JSON.parse(t) || {}).drafts || {}; } catch (e) { return {}; } }) : {};
    }, function () { return {}; });
  }
  function list(sb, options) {
    var st = sb.storage.from(BUCKET), prog = progress(st);
    return st.list('', { limit: 200, sortBy: { column: 'name', order: 'asc' } }).then(function (r) {
      if (r.error) throw r.error;
      var slugs = (r.data || []).filter(function (x) { return !x.id && SLUG.test(x.name); }).map(function (x) { return x.name; });
      return Promise.all(slugs.map(function (slug) {
        return st.download(slug + '/draft.json').then(function (d) {
          return d.data ? d.data.text().then(function (t) { try { return JSON.parse(t); } catch (e) { return {}; } }) : {};
        }).then(function (j) {
          return prog.then(function (p) {
            var q = p[slug] || {};
            return {
              slug: slug, title: String(j.title || slug), blurb: String(j.blurb || ''), category: String(j.category || 'Draft'),
              sort: isFinite(j.sort) ? +j.sort : 100, thumb: /^[\w.-]+$/.test(j.thumb || '') ? j.thumb : 'thumb.jpg', updated: j.updated || null,
              stage: String(q.stage || j.stage || ''), status: String(q.status || j.status || ''), where: String(q.where || ''), progress: q.progress ?? j.progress,
              hidden: q.hidden === true || j.hidden === true
            };
          });
        });
      }));
    }).then(function (drafts) {
      // A draft marked hidden ("hidden": true in its draft.json or its _status.json entry) stays in private storage but is left out of every list.
      drafts = drafts.filter(function (d) { return !d.hidden; });
      drafts.sort(function (a, b) { return a.sort - b.sort || a.title.localeCompare(b.title); });
      if (!drafts.length || options && options.thumbnails === false) return drafts;
      return st.createSignedUrls(drafts.map(function (d) { return d.slug + '/' + d.thumb; }), 3600).then(function (r) {
        (r.data || []).forEach(function (u, i) { if (u && u.signedUrl && !u.error) drafts[i].thumbUrl = u.signedUrl; });
        return drafts;
      }, function () { return drafts; });
    });
  }
  // Every file under a folder, walking into subfolders.
  function walk(st, prefix) {
    return st.list(prefix, { limit: 1000 }).then(function (r) {
      if (r.error) throw r.error;
      return Promise.all((r.data || []).map(function (x) {
        var p = prefix + '/' + x.name;
        return x.id ? [{ path: p, updated: x.updated_at }] : walk(st, p);
      })).then(function (parts) { return [].concat.apply([], parts); });
    });
  }

  // ---------- Creator > In progress ----------
  function readiness(draft) {
    if (typeof draft.progress === 'number' && Number.isFinite(draft.progress) && draft.progress >= 0 && draft.progress <= 100) {
      return Math.round(draft.progress);
    }
    var review = draft.status.split(/\bvs\b|\bversus\b/i)[0];
    var benchmark = draft.status.match(/Newark(?:['\u2019]s)?\s+(\d+(?:\.\d+)?)/i);
    var comparison = benchmark && Number(benchmark[1]) > 0 ? Number(benchmark[1]) : 10;
    var screen = [...review.matchAll(/(\d+(?:\.\d+)?)\s+(?:desktop|phone|mobile)\b/gi)].map(m => Number(m[1]));
    var score = review.match(/\bscor(?:ed|es?)\s+(\d+(?:\.\d+)?)\s*(?:\/|of|out of)\s*10\b/i);
    if (screen.length || score) {
      var n = screen.length ? Math.min(...screen) : Number(score[1]);
      if (n <= 10) return Math.min(99, Math.round(n / comparison * 100));
    }
    var stage = draft.stage.toLowerCase().trim();
    if (/^ready\s*,?\s*private/.test(stage)) return 55;
    if (/^(final|review|ready)/.test(stage)) return 80;
    if (/^polish/.test(stage)) return 60;
    if (/^(working|prototype|building|in progress)/.test(stage)) return 40;
    if (/^(early|concept)/.test(stage)) return 20;
    return null;
  }
  async function menuList() {
    var sb = client();
    var session = (await sb.auth.getSession()).data?.session;
    if (!session?.user || session.user.is_anonymous) return null;
    var admin = await sb.rpc('am_i_admin');
    if (admin.error) throw admin.error;
    if (admin.data !== true) return null;
    var drafts = await list(sb, { thumbnails: false });
    return drafts.map(d => ({ slug: d.slug, title: d.title, sort: d.sort, readiness: readiness(d) }))
      .sort((a,b) => (b.readiness ?? -1) - (a.readiness ?? -1) || a.sort - b.sort || a.title.localeCompare(b.title));
  }

  // ---------- /drafts/ loader ----------
  function loader() {
    var box = document.getElementById('box');
    var q = new URLSearchParams(location.search), open = q.get('open') || '', next = q.get('next') || '';
    function say(html) { box.innerHTML = html; }
    function signIn(why) {
      say('<span class="lock">Not public</span><h1 style="margin-top:12px">' + (why || 'This is a draft') + '</h1>' +
        '<p>Drafts are miniatures that aren’t ready for the public. Only the site’s admin can open them.</p>' +
        '<button type="button" class="btn primary" id="go">Sign in as admin</button>');
      document.getElementById('go').addEventListener('click', function () {
        try { localStorage.setItem('lm-after', location.pathname + location.search); } catch (e) {}
        location.href = '/admin/';
      });
    }
    if (!('serviceWorker' in navigator) || !window.indexedDB || !window.caches) {
      return say('<h1>Can’t open drafts here</h1><p>This browser (or its private mode) doesn’t allow what drafts need. Try a normal window in Chrome or Safari.</p>');
    }
    var sb = client();
    sb.auth.getSession().then(function (r) {
      var s = r.data && r.data.session;
      if (!s || !s.user || s.user.is_anonymous) return signIn();
      return sb.rpc('am_i_admin').then(function (a) {
        if (a.error) return say('<h1>Couldn’t check your sign-in</h1><p class="err">' + esc(a.error.message) + '</p>');
        if (a.data !== true) return signIn('This account can’t open drafts');
        return saveAuth(s).then(function () {
          return navigator.serviceWorker.register('/drafts/sw.js', { scope: '/drafts/' });
        }).then(function () { return navigator.serviceWorker.ready; }).then(function () {
          if (open && SLUG.test(open)) return go(sb, open, next);
          return index(sb);
        });
      });
    }).catch(function (e) { say('<h1>Couldn’t open drafts</h1><p class="err">' + esc(e && e.message) + '</p>'); });

    function go(sb, slug, next) {
      // If the draft keeps sending us back here, stop rather than loop.
      var b = { n: 0, t: 0 };
      try { b = JSON.parse(sessionStorage.getItem('lm-drafts-bounce') || '{"n":0,"t":0}'); } catch (e) {}
      b = Date.now() - b.t < 30000 ? { n: b.n + 1, t: b.t } : { n: 1, t: Date.now() };
      try { sessionStorage.setItem('lm-drafts-bounce', JSON.stringify(b)); } catch (e) {}
      if (b.n > 3) return say('<h1>Couldn’t open the draft</h1><p>Private storage kept refusing it. Sign out and back in at <a href="/admin/">Admin</a>, then try again.</p>');
      say('<p class="muted">Opening the draft…</p>');
      return sb.storage.from(BUCKET).list(slug, { limit: 1000 }).then(function (r) {
        var files = (r.data || []).filter(function (x) { return x.id; });
        if (r.error || !files.some(function (x) { return x.name === 'index.html'; })) {
          return say('<h1>No draft here</h1><p>There’s no draft called “' + esc(slug) + '”.</p><p><a href="/drafts/">All drafts</a></p>');
        }
        var ver = files.map(function (x) { return x.updated_at || ''; }).sort().pop();
        var vk = 'lm-drafts-ver:' + slug, old = null;
        try { old = localStorage.getItem(vk); } catch (e) {}
        var clear = old === ver ? Promise.resolve() : caches.open(CACHE).then(function (c) {
          return c.keys().then(function (keys) {
            return Promise.all(keys.filter(function (k) { return new URL(k.url).pathname.indexOf('/drafts/' + slug + '/') === 0; }).map(function (k) { return c.delete(k); }));
          });
        }).then(function () { try { localStorage.setItem(vk, ver); } catch (e) {} });
        return clear.then(function () {
          var dest = next.indexOf('/drafts/' + slug + '/') === 0 && !/[\\]|\/\//.test(next) ? next : '/drafts/' + slug + '/';
          location.replace(dest);
        });
      });
    }
    function index(sb) {
      say('<p class="muted">Loading drafts…</p>');
      return list(sb).then(function (drafts) {
        if (!document.getElementById('dl-css')) {
          var css = document.createElement('style'); css.id = 'dl-css';
          css.textContent = '.item.draft .ph{display:grid;place-items:center;aspect-ratio:4/3;border:1px dashed var(--edge);border-radius:8px;margin-bottom:10px;font:500 11px/1 var(--mono);color:var(--dim)}' +
            '.item.draft .row1{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.item.draft .stage{font:500 11px/1 var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--sub);border:1px solid var(--edge);padding:5px 7px;border-radius:6px}' +
            '.item.draft .cat{font:500 12px/1.3 var(--mono);color:var(--dim);margin-top:10px}.item.draft p.st{color:var(--warn)}';
          document.head.appendChild(css);
        }
        say('<p class="eyebrow">Only you can see these</p><h1>Drafts</h1><p>Miniatures that aren’t public yet, ' + drafts.length + ' in all. <a href="/admin/#drafts">Manage drafts</a></p>' +
          (drafts.length ? '<div class="dlist">' + drafts.map(function (d) {
            return '<a class="item draft" href="/drafts/?open=' + encodeURIComponent(d.slug) + '">' +
              (d.thumbUrl ? '<img src="' + esc(d.thumbUrl) + '" alt="" loading="lazy">' : '<span class="ph">No screenshot yet</span>') +
              '<span class="row1"><span class="lock">Not public</span>' + (d.stage ? '<span class="stage">' + esc(d.stage) + '</span>' : '') + '</span>' +
              '<p class="cat">' + esc(d.category) + '</p><h3>' + esc(d.title) + '</h3>' + (d.blurb ? '<p>' + esc(d.blurb) + '</p>' : '') +
              (d.status ? '<p class="st">' + esc(d.status) + '</p>' : '') +
              '<p class="when">' + (d.where ? esc(d.where) : '') + (d.updated ? (d.where ? ' · ' : '') + 'updated ' + esc(String(d.updated).slice(0, 10)) : '') + '</p></a>';
          }).join('') + '</div>' : '<p class="empty">No drafts yet.</p>'));
      });
    }
  }

  // ---------- adding, replacing and removing (admin page) ----------
  // keep: names at the draft's top level to leave in place (used when only the build is replaced).
  function remove(sb, slug, keep) {
    if (!SLUG.test(slug)) return Promise.reject(new Error('Bad draft name'));
    var st = sb.storage.from(BUCKET);
    return walk(st, slug).then(function (files) {
      var paths = files.map(function (f) { return f.path; }).filter(function (p) { return !keep || keep.indexOf(p.slice(slug.length + 1)) < 0; }), chunks = [];
      for (var i = 0; i < paths.length; i += 100) chunks.push(paths.slice(i, i + 100));
      return chunks.reduce(function (p, c) {
        return p.then(function () { return st.remove(c).then(function (r) { if (r.error) throw r.error; }); });
      }, Promise.resolve()).then(function () { return paths.length; });
    });
  }
  function saveMeta(sb, slug, meta) {
    var body = JSON.stringify({
      title: meta.title, blurb: meta.blurb || '', category: meta.category || 'Draft', sort: isFinite(meta.sort) ? +meta.sort : 100,
      thumb: meta.thumb || 'thumb.jpg', updated: new Date().toISOString()
    }, null, 2);
    return sb.storage.from(BUCKET).upload(slug + '/draft.json', new Blob([body], { type: 'application/json' }), { upsert: true, contentType: 'application/json', cacheControl: '0' })
      .then(function (r) { if (r.error) throw r.error; });
  }
  // files: a FileList from <input webkitdirectory>. The top folder's name is dropped, so pick the built folder itself.
  function upload(sb, slug, files, thumbFile, meta, progress) {
    if (!SLUG.test(slug)) return Promise.reject(new Error('The short name can use lowercase letters, numbers and dashes.'));
    var list = Array.prototype.slice.call(files || []).map(function (f) {
      var rel = (f.webkitRelativePath || f.name).split('/');
      if (rel.length > 1) rel.shift();
      return { file: f, rel: rel.join('/') };
    }).filter(function (x) {
      return x.rel && !x.rel.split('/').some(function (p) { return p.charAt(0) === '.' || p === 'node_modules'; });
    });
    if (!list.some(function (x) { return x.rel === 'index.html'; })) {
      return Promise.reject(new Error('That folder has no index.html at its top. Pick the built folder (often called dist).'));
    }
    var big = list.filter(function (x) { return x.file.size > 50 * 1024 * 1024; });
    if (big.length) return Promise.reject(new Error(big[0].rel + ' is over 50 MB, the storage limit for one file.'));
    var st = sb.storage.from(BUCKET), done = 0, total = list.length + 1 + (thumbFile ? 1 : 0);
    var thumbName = thumbFile ? 'thumb.' + ((thumbFile.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg') : (meta.thumb || 'thumb.jpg');
    function put(path, blob) {
      return st.upload(slug + '/' + path, blob, { upsert: true, contentType: typeOf(path), cacheControl: '0' }).then(function (r) {
        if (r.error) throw new Error(path + ': ' + r.error.message);
        done++; if (progress) progress(done, total);
      });
    }
    var keep = thumbFile ? ['draft.json'] : ['draft.json', thumbName];
    return remove(sb, slug, keep).then(function () {
      var i = 0;
      function worker() { var x = list[i++]; return x ? put(x.rel, x.file).then(worker) : Promise.resolve(); }
      return Promise.all([worker(), worker(), worker(), worker()]);
    }).then(function () { return thumbFile ? put(thumbName, thumbFile) : null; })
      .then(function () { meta.thumb = thumbName; return saveMeta(sb, slug, meta); })
      .then(function () { done++; if (progress) progress(done, total); return list.length; });
  }

  window.LMDrafts = { client: client, list: list, menuList: menuList, loader: loader, upload: upload, remove: remove, saveMeta: saveMeta, saveAuth: saveAuth, forget: forget, esc: esc, SLUG: SLUG };
})();
