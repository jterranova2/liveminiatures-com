/* Live Miniatures admin (liveminiatures.com/admin/).
   Sign-in is the Soulflake account (Google), checked against Soulflake's admin list in the database. Everything shown
   here is fetched after sign-in; the database refuses it to anyone who is not on that list, so nothing private is in
   this file or anywhere in the public site. Database setup: lm_admin.sql (tables lm_events, lm_pages, bucket lm-private,
   function lm_control). */
(function () {
  'use strict';
  var SB_URL = 'https://bbrznvcfsrkdcppsphfi.supabase.co';
  var SB_KEY = 'sb_publishable_VcvK39pFfjGDswffVIMQEw_xuq4jHgh';
  var BUCKET = 'lm-private';
  var sb = window.supabase.createClient(SB_URL, SB_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce', storageKey: 'lm-admin-auth' }
  });

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var gate = $('#gate'), view = $('#view'), menu = $('#menu');
  var state = { days: 30, admin: false, user: null };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(n) { return n == null ? '–' : Number(n).toLocaleString('en-US'); }
  function secs(s) {
    if (s == null || isNaN(s)) return '–';
    s = Math.round(s);
    if (s < 60) return s + 's';
    var m = Math.floor(s / 60), r = s % 60;
    return m < 60 ? m + 'm ' + (r < 10 ? '0' : '') + r + 's' : Math.floor(m / 60) + 'h ' + (m % 60) + 'm';
  }
  function when(t) {
    if (!t) return '';
    var d = new Date(t);
    return d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' }) + ' PT';
  }

  // ---------- sign-in gate ----------
  function showGate(html) { view.hidden = true; menu.hidden = true; gate.hidden = false; gate.innerHTML = html; }
  function signInScreen(msg) {
    showGate('<h1>Admin</h1><p>Sign in with the Google account you use for Soulflake. Only the site’s admin can open this area.</p>' +
      '<button type="button" class="btn primary" id="google">Sign in with Google</button>' + (msg ? '<p class="err">' + esc(msg) + '</p>' : ''));
    $('#google').addEventListener('click', function () {
      this.disabled = true; this.textContent = 'Opening Google…';
      sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + '/admin/' } }).then(function (r) {
        if (r.error) signInScreen(r.error.message);
      });
    });
  }
  function notAdmin(email) {
    showGate('<h1>Not an admin</h1><p>' + esc(email || 'This account') + ' isn’t on this site’s admin list, so there’s nothing to show.</p>' +
      '<button type="button" class="btn" id="out2">Sign out</button>');
    $('#out2').addEventListener('click', signOut);
  }
  function signOut() {
    if (window.LMDrafts) window.LMDrafts.forget();
    sb.auth.signOut().finally(function () { state.admin = false; history.replaceState(null, '', '/admin/'); signInScreen(); });
  }
  $('#signout').addEventListener('click', signOut);

  function start() {
    var q = new URLSearchParams(location.search);
    if (q.get('error_description')) { signInScreen(q.get('error_description')); history.replaceState(null, '', '/admin/'); return; }
    sb.auth.getSession().then(function (r) {
      var s = r.data && r.data.session;
      if (location.search) history.replaceState(null, '', '/admin/' + location.hash);
      if (!s || !s.user || s.user.is_anonymous) return signInScreen();
      state.user = s.user;
      return sb.rpc('am_i_admin').then(function (a) {
        if (a.error) return signInScreen('Couldn’t check the admin list: ' + a.error.message);
        if (a.data !== true) { state.admin = false; return notAdmin(s.user.email); }
        state.admin = true;
        try { if (localStorage.getItem('lm-count') == null) localStorage.setItem('lm-count', 'off'); } catch (e) {}
        // Came here from a draft that asked for a sign-in: go back to it.
        var after = null; try { after = localStorage.getItem('lm-after'); localStorage.removeItem('lm-after'); } catch (e) {}
        if (after && /^\/drafts\/(\?open=[a-z0-9-]{2,60}(&next=[^#]*)?)?$/.test(after)) { location.replace(after); return; }
        gate.hidden = true; menu.hidden = false; view.hidden = false;
        route();
      });
    }).catch(function (e) { signInScreen(e && e.message); });
  }
  sb.auth.onAuthStateChange(function (ev) {
    if (ev === 'SIGNED_OUT') { if (window.LMDrafts) window.LMDrafts.forget(); if (state.admin) { state.admin = false; signInScreen(); } }
  });

  // ---------- routing ----------
  function route() {
    if (!state.admin) return;
    var h = (location.hash || '#traffic').slice(1).split('/');
    var tab = h[0] || 'traffic';
    menu.querySelectorAll('a[data-tab]').forEach(function (a) { a.classList.toggle('on', a.dataset.tab === tab); });
    if (tab === 'private') return h[1] === 'new' ? editPage(null) : h[1] && h[2] === 'edit' ? editPage(h[1]) : h[1] ? showPage(h[1]) : listPages();
    if (tab === 'site') return siteTab();
    if (tab === 'drafts') return h[1] === 'new' ? draftForm(null) : h[1] ? draftForm(decodeURIComponent(h[1])) : draftsTab();
    return traffic();
  }
  addEventListener('hashchange', route);

  // ---------- traffic ----------
  function traffic() {
    view.innerHTML = '<div class="head"><div><p class="eyebrow">Control panel</p><h1>Traffic</h1><p>Who’s visiting liveminiatures.com.</p></div>' +
      '<div class="chips" role="group" aria-label="Range">' + [1, 7, 30, 90].map(function (d) {
        return '<button type="button" class="chip' + (d === state.days ? ' on' : '') + '" data-d="' + d + '">' + (d === 1 ? '24h' : d + 'd') + '</button>';
      }).join('') + '</div></div><div id="tr"><p class="muted">Loading…</p></div>';
    view.querySelectorAll('.chip').forEach(function (b) { b.addEventListener('click', function () { state.days = +b.dataset.d; traffic(); }); });
    sb.rpc('lm_control', { p_days: state.days }).then(function (r) {
      var box = $('#tr');
      if (r.error) { box.innerHTML = '<p class="err">Couldn’t load traffic: ' + esc(r.error.message) + '</p>'; return; }
      var t = r.data || {}, tot = t.totals || {};
      var html = '<div class="grid kpis">' +
        kpi(fmt(tot.visitors), 'Visitors') + kpi(fmt(tot.views), 'Page views') + kpi(fmt(tot.new), 'New visitors') +
        kpi(secs(t.time && t.time.median_s), 'Typical time on a page') +
        '<div class="panel kpi"><div class="n live">' + fmt(t.live) + '</div><div class="l">On the site now</div></div></div>';
      html += '<div class="panel chart"><h2>Visitors per day (Pacific time)</h2>' + dailyChart(t.daily || [], state.days) +
        '<div class="legend"><span><i style="background:var(--mint)"></i>Visitors</span><span><i style="background:#3a4649"></i>Page views</span></div></div>';
      html += '<div class="grid two">' +
        table('Top pages', ['Page', 'Views', 'Visitors', 'Time'], (t.pages || []).map(function (p) {
          return [pageLink(p.path), fmt(p.views), fmt(p.visitors), secs(p.median_s)];
        }), (t.pages || []).map(function (p) { return p.views; })) +
        table('Where they came from', ['Site', 'Visitors'], (t.refs || []).map(function (x) {
          return [x.ref ? esc(x.ref) : '<span class="muted">Typed or shared in an app</span>', fmt(x.visitors)];
        }), (t.refs || []).map(function (x) { return x.visitors; })) +
        table('Devices', ['Device', 'Visitors'], Object.keys(t.devices || {}).sort(function (a, b) { return t.devices[b] - t.devices[a]; }).map(function (k) {
          return [esc(k.charAt(0).toUpperCase() + k.slice(1)), fmt(t.devices[k])];
        }), Object.keys(t.devices || {}).map(function (k) { return t.devices[k]; })) +
        table('Campaign links (utm)', ['Campaign', 'Source', 'Visitors'], (t.campaigns || []).map(function (c) {
          return [esc(c.camp || '–'), esc(c.src || '–'), fmt(c.visitors)];
        })) +
        '</div>';
      html += '<div class="grid two"><div class="panel"><h2>Time of day (Pacific)</h2>' + hoursChart(t.hours || {}) + '</div>' +
        '<div class="panel"><h2>Returning</h2>' +
        '<table><tbody><tr><td>Active today</td><td class="r">' + fmt(t.active && t.active.day) + '</td></tr>' +
        '<tr><td>Active this week</td><td class="r">' + fmt(t.active && t.active.week) + '</td></tr>' +
        '<tr><td>Active this month</td><td class="r">' + fmt(t.active && t.active.month) + '</td></tr>' +
        '<tr><td>Visitors since counting began</td><td class="r">' + fmt(tot.all_time) + '</td></tr></tbody></table></div></div>';
      html += '<p class="note">Counting started ' + (tot.first_seen ? esc(when(tot.first_seen)) : 'with this panel') +
        '. Visits are counted anonymously (a random ID per browser, no cookies, names or IP addresses). Robots, browsers that ask not to be tracked, and your own signed-in browsers are left out.</p>';
      box.innerHTML = html;
    });
  }
  function kpi(n, l) { return '<div class="panel kpi"><div class="n">' + n + '</div><div class="l">' + esc(l) + '</div></div>'; }
  function pageLink(p) {
    var path = String(p || '/');
    return '<a href="' + esc(path) + '" target="_blank" rel="noopener">' + esc(path) + '</a>';
  }
  function table(title, heads, rows, weights) {
    var max = Math.max.apply(null, (weights || [1]).concat([1]));
    if (!rows.length) return '<div class="panel"><h2>' + esc(title) + '</h2><p class="empty">Nothing yet.</p></div>';
    return '<div class="panel"><h2>' + esc(title) + '</h2><table><thead><tr>' + heads.map(function (h, i) {
      return '<th' + (i ? ' class="r"' : '') + '>' + esc(h) + '</th>';
    }).join('') + '</tr></thead><tbody>' + rows.map(function (r, j) {
      return '<tr>' + r.map(function (c, i) {
        var bar = i === 0 && weights ? '<div class="barbg"><i style="width:' + Math.round(100 * (weights[j] || 0) / max) + '%"></i></div>' : '';
        return '<td' + (i ? ' class="r"' : '') + '>' + c + bar + '</td>';
      }).join('') + '</tr>';
    }).join('') + '</tbody></table></div>';
  }
  function dailyChart(daily, days) {
    var byDay = {}; daily.forEach(function (d) { byDay[d.d] = d; });
    var n = Math.max(days, 1), out = [];
    var today = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Los_Angeles' }));
    for (var i = n - 1; i >= 0; i--) {
      var d = new Date(today); d.setDate(d.getDate() - i);
      var k = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      out.push({ k: k, v: (byDay[k] || {}).visitors || 0, p: (byDay[k] || {}).views || 0 });
    }
    var W = 960, H = 200, pad = 26, max = Math.max(1, Math.max.apply(null, out.map(function (o) { return o.p; })));
    var bw = (W - pad) / out.length, s = '<svg viewBox="0 0 ' + W + ' ' + (H + 22) + '" role="img" aria-label="Visitors per day">';
    [0, .5, 1].forEach(function (f) {
      var y = H - f * (H - 10);
      s += '<line x1="' + pad + '" x2="' + W + '" y1="' + y + '" y2="' + y + '" stroke="#1f2629"/>' +
        '<text x="0" y="' + (y + 4) + '" fill="#7f8b88" font-size="11" font-family="Geist Mono,monospace">' + Math.round(f * max) + '</text>';
    });
    out.forEach(function (o, i) {
      var x = pad + i * bw + bw * .14, w = Math.max(2, bw * .72);
      var hp = (H - 10) * o.p / max, hv = (H - 10) * o.v / max;
      s += '<rect x="' + x + '" y="' + (H - hp) + '" width="' + w + '" height="' + hp + '" rx="2" fill="#3a4649"><title>' + o.k + ': ' + o.p + ' views</title></rect>';
      s += '<rect x="' + x + '" y="' + (H - hv) + '" width="' + w + '" height="' + hv + '" rx="2" fill="#8ff5cf"><title>' + o.k + ': ' + o.v + ' visitors</title></rect>';
      var every = Math.ceil(out.length / 8);
      if ((i % every === 0 && out.length - 1 - i >= every / 2) || i === out.length - 1) s += '<text x="' + (x + w / 2) + '" y="' + (H + 16) + '" text-anchor="middle" fill="#7f8b88" font-size="11" font-family="Geist Mono,monospace">' + o.k.slice(5).replace('-', '/') + '</text>';
    });
    return s + '</svg>';
  }
  function hoursChart(hours) {
    var W = 480, H = 110, max = 1, h;
    for (h = 0; h < 24; h++) max = Math.max(max, hours[h] || 0);
    var s = '<svg viewBox="0 0 ' + W + ' ' + (H + 20) + '" role="img" aria-label="Page views by hour">', bw = W / 24;
    for (h = 0; h < 24; h++) {
      var v = hours[h] || 0, bh = (H - 6) * v / max;
      s += '<rect x="' + (h * bw + 2) + '" y="' + (H - bh) + '" width="' + (bw - 4) + '" height="' + Math.max(bh, 1) + '" rx="2" fill="' + (v ? '#8ff5cf' : '#1f2629') + '"><title>' + h + ':00 – ' + v + ' views</title></rect>';
      if (h % 6 === 0) s += '<text x="' + (h * bw + bw / 2) + '" y="' + (H + 15) + '" text-anchor="middle" fill="#7f8b88" font-size="11" font-family="Geist Mono,monospace">' + (h === 0 ? '12a' : h === 12 ? '12p' : h > 12 ? (h - 12) + 'p' : h + 'a') + '</text>';
    }
    return s + '</svg>';
  }

  // ---------- private pages ----------
  function listPages() {
    view.innerHTML = '<div class="head"><div><p class="eyebrow">Only you can see these</p><h1>Private pages</h1><p>Records and notes kept off the public site.</p></div>' +
      '<a class="btn small" href="#private/new">New page</a></div><div class="list" id="pl"><p class="muted">Loading…</p></div>';
    sb.from('lm_pages').select('slug,title,summary,updated_at,sort').order('sort').order('updated_at', { ascending: false }).then(function (r) {
      var box = $('#pl');
      if (r.error) { box.innerHTML = '<p class="err">' + esc(r.error.message) + '</p>'; return; }
      if (!r.data.length) { box.innerHTML = '<p class="empty">No private pages yet.</p>'; return; }
      box.innerHTML = r.data.map(function (p) {
        return '<a class="item" href="#private/' + encodeURIComponent(p.slug) + '"><span class="lock">Private</span><h3 style="margin-top:10px">' + esc(p.title) + '</h3>' +
          (p.summary ? '<p>' + esc(p.summary) + '</p>' : '') + '<p class="when">Updated ' + esc(when(p.updated_at)) + '</p></a>';
      }).join('');
    });
  }
  function showPage(slug) {
    slug = decodeURIComponent(slug);
    view.innerHTML = '<p class="muted">Loading…</p>';
    sb.from('lm_pages').select('*').eq('slug', slug).maybeSingle().then(function (r) {
      if (r.error || !r.data) { view.innerHTML = '<p class="err">' + esc(r.error ? r.error.message : 'No such page.') + '</p><p><a href="#private">Back</a></p>'; return; }
      var p = r.data;
      view.innerHTML = '<article class="doc"><p><a href="#private" class="muted">← Private pages</a></p>' +
        '<div class="tools"><span class="lock">Private</span><span class="muted" style="font-size:14px">Updated ' + esc(when(p.updated_at)) + '</span>' +
        '<a class="btn small" href="#private/' + encodeURIComponent(p.slug) + '/edit" style="margin-left:auto">Edit</a></div>' +
        '<div class="prose" id="prose"></div></article>';
      render(p.body, $('#prose'), p.title);
    });
  }

  // Safe Markdown: everything is escaped, then a small set of marks is turned back on.
  function inline(s) {
    s = esc(s);
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, t, u) {
      var url = u.replace(/&amp;/g, '&');
      if (!/^(https?:\/\/|\/|#)/i.test(url)) return t;
      return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + t + '</a>';
    });
    return s;
  }
  function render(md, el, title) {
    var lines = String(md || '').replace(/\r/g, '').split('\n'), html = '', i = 0, pics = [];
    if (title && !/^#\s/.test(lines[0] || '')) html += '<h1>' + esc(title) + '</h1>';
    function para(buf) { if (buf.length) html += '<p>' + inline(buf.join(' ')) + '</p>'; }
    var buf = [];
    while (i < lines.length) {
      var l = lines[i];
      var img = /^!\[([^\]]*)\]\(([^)\s]+)\)\s*$/.exec(l.trim());
      if (!l.trim()) { para(buf); buf = []; i++; continue; }
      if (img) {
        para(buf); buf = [];
        var id = 'pic' + pics.length; pics.push({ id: id, src: img[2] });
        html += '<figure><img id="' + id + '" alt="' + esc(img[1]) + '" loading="lazy">' + (img[1] ? '<figcaption>' + inline(img[1]) + '</figcaption>' : '') + '</figure>';
        i++; continue;
      }
      var h = /^(#{1,3})\s+(.*)$/.exec(l);
      if (h) { para(buf); buf = []; html += '<h' + h[1].length + '>' + inline(h[2]) + '</h' + h[1].length + '>'; i++; continue; }
      if (/^(-{3,}|\*{3,})\s*$/.test(l)) { para(buf); buf = []; html += '<hr>'; i++; continue; }
      if (/^>\s?/.test(l)) {
        para(buf); buf = []; var q = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) { q.push(lines[i].replace(/^>\s?/, '')); i++; }
        html += '<blockquote>' + q.map(inline).join('<br>') + '</blockquote>'; continue;
      }
      if (/^\s*([-*]|\d+\.)\s+/.test(l)) {
        para(buf); buf = []; var ordered = /^\s*\d+\./.test(l), items = [];
        while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*([-*]|\d+\.)\s+/, '')); i++; }
        html += (ordered ? '<ol>' : '<ul>') + items.map(function (t) { return '<li>' + inline(t) + '</li>'; }).join('') + (ordered ? '</ol>' : '</ul>'); continue;
      }
      buf.push(l.trim()); i++;
    }
    para(buf);
    el.innerHTML = html;
    var priv = pics.filter(function (p) { return /^lm:/.test(p.src); });
    pics.forEach(function (p) { if (/^https:\/\//i.test(p.src)) $('#' + p.id, el).src = p.src; });
    if (priv.length) sb.storage.from(BUCKET).createSignedUrls(priv.map(function (p) { return p.src.slice(3); }), 3600).then(function (r) {
      (r.data || []).forEach(function (u, k) { var im = $('#' + priv[k].id, el); if (im && u && u.signedUrl) im.src = u.signedUrl; });
    });
  }

  function editPage(slug) {
    slug = slug ? decodeURIComponent(slug) : null;
    view.innerHTML = '<p class="muted">Loading…</p>';
    var load = slug ? sb.from('lm_pages').select('*').eq('slug', slug).maybeSingle() : Promise.resolve({ data: { slug: '', title: '', summary: '', body: '', sort: 100 } });
    load.then(function (r) {
      if (r.error || !r.data) { view.innerHTML = '<p class="err">' + esc(r.error ? r.error.message : 'No such page.') + '</p>'; return; }
      var p = r.data;
      view.innerHTML = '<div class="head"><div><p class="eyebrow"><a href="' + (slug ? '#private/' + encodeURIComponent(slug) : '#private') + '" class="muted">← Back</a></p><h1>' + (slug ? 'Edit page' : 'New private page') + '</h1></div></div>' +
        '<form class="form" id="ef"><label>Title<input type="text" name="title" required maxlength="160" value="' + esc(p.title) + '"></label>' +
        '<label>Short address (letters, numbers, dashes)<input type="text" name="slug" required pattern="[a-z0-9][a-z0-9-]{1,59}" value="' + esc(p.slug) + '"' + (slug ? ' readonly' : '') + '></label>' +
        '<label>One-line summary<input type="text" name="summary" maxlength="400" value="' + esc(p.summary || '') + '"></label>' +
        '<label>Text (Markdown: # heading, **bold**, - list, &gt; quote, ![caption](picture))<textarea name="body" id="body">' + esc(p.body) + '</textarea></label>' +
        '<div class="row"><label class="btn small" style="display:inline-flex">Add pictures<input type="file" id="pics" accept="image/*" multiple hidden></label>' +
        '<span class="status" id="st"></span></div>' +
        '<div class="row"><button class="btn primary" type="submit">Save</button>' + (slug ? '<button class="btn danger" type="button" id="del">Delete page</button>' : '') + '</div></form>';
      var f = $('#ef'), st = $('#st'), body = $('#body');
      $('#pics').addEventListener('change', function () {
        var key = (f.slug.value || 'misc').replace(/[^a-z0-9-]/g, '') || 'misc';
        var files = Array.prototype.slice.call(this.files || []);
        st.textContent = 'Uploading ' + files.length + '…';
        Promise.all(files.map(function (file) {
          var name = key + '/' + Date.now() + '-' + file.name.toLowerCase().replace(/[^a-z0-9.]+/g, '-').slice(-60);
          return sb.storage.from(BUCKET).upload(name, file, { contentType: file.type, upsert: false }).then(function (u) {
            if (u.error) throw u.error;
            return '![' + file.name.replace(/\.[a-z0-9]+$/i, '').replace(/[\[\]]/g, '') + '](lm:' + name + ')';
          });
        })).then(function (md) {
          var at = body.selectionStart || body.value.length;
          body.value = body.value.slice(0, at) + '\n\n' + md.join('\n\n') + '\n\n' + body.value.slice(at);
          st.textContent = 'Added. Save to keep them in the page.';
        }).catch(function (e) { st.textContent = 'Upload failed: ' + (e && e.message); });
      });
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var row = { slug: f.slug.value.trim(), title: f.title.value.trim(), summary: f.summary.value.trim() || null, body: body.value, updated_at: new Date().toISOString() };
        st.textContent = 'Saving…';
        var q = slug ? sb.from('lm_pages').update(row).eq('slug', slug) : sb.from('lm_pages').insert(row);
        q.then(function (r) {
          if (r.error) { st.textContent = 'Not saved: ' + r.error.message; return; }
          location.hash = '#private/' + encodeURIComponent(row.slug);
        });
      });
      if (slug) $('#del').addEventListener('click', function () {
        if (!confirm('Delete “' + p.title + '”? Its pictures stay in storage.')) return;
        sb.from('lm_pages').delete().eq('slug', slug).then(function (r) {
          if (r.error) { st.textContent = r.error.message; return; }
          location.hash = '#private';
        });
      });
    });
  }

  // ---------- drafts (rough miniatures only the admin can see) ----------
  function draftsTab() {
    view.innerHTML = '<div class="head"><div><p class="eyebrow">Only you can see these</p><h1>Drafts</h1>' +
      '<p>Rough miniatures that aren’t public. When you’re signed in they show greyed out on the homepage, and only you can open them.</p></div>' +
      '<a class="btn small" href="#drafts/new">Add a draft</a></div><div class="list" id="dl"><p class="muted">Loading…</p></div>' +
      '<p class="note">Each draft is a built miniature folder (with index.html at its top) kept in private storage. Nothing about it is in the public site. To make one public, ask Claude to move it onto the site.</p>';
    LMDrafts.list(sb).then(function (drafts) {
      var box = $('#dl');
      if (!drafts.length) { box.innerHTML = '<p class="empty">No drafts yet.</p>'; return; }
      box.innerHTML = drafts.map(function (d) {
        return '<div class="item drow">' + (d.thumbUrl ? '<img src="' + esc(d.thumbUrl) + '" alt="">' : '') +
          '<div class="grow"><span class="lock">Not public</span> <span class="muted" style="font-size:13px">' + esc(d.category) + '</span>' +
          '<h3 style="margin-top:8px">' + esc(d.title) + '</h3>' + (d.blurb ? '<p>' + esc(d.blurb) + '</p>' : '') +
          '<p class="when">' + esc('/drafts/' + d.slug + '/') + (d.updated ? ' · updated ' + esc(when(d.updated)) : '') + '</p></div>' +
          '<div class="acts"><a class="btn small" href="/drafts/?open=' + encodeURIComponent(d.slug) + '" target="_blank" rel="noopener">Open</a>' +
          '<a class="btn small" href="#drafts/' + encodeURIComponent(d.slug) + '">Edit</a></div></div>';
      }).join('');
    }).catch(function (e) { $('#dl').innerHTML = '<p class="err">Couldn’t load drafts: ' + esc(e && e.message) + '</p>'; });
  }
  function draftForm(slug) {
    view.innerHTML = '<p class="muted">Loading…</p>';
    var load = slug ? LMDrafts.list(sb).then(function (all) { return all.filter(function (d) { return d.slug === slug; })[0] || null; })
      : Promise.resolve({ slug: '', title: '', blurb: '', category: '', sort: 100 });
    load.then(function (d) {
      if (!d) { view.innerHTML = '<p class="err">No draft called ' + esc(slug) + '.</p><p><a href="#drafts">Back</a></p>'; return; }
      view.innerHTML = '<div class="head"><div><p class="eyebrow"><a href="#drafts" class="muted">← Drafts</a></p><h1>' + (slug ? 'Edit draft' : 'Add a draft') + '</h1></div></div>' +
        '<form class="form" id="df"><label>Title<input type="text" name="title" required maxlength="120" value="' + esc(d.title) + '"></label>' +
        '<label>Short name, used in its address (lowercase letters, numbers, dashes)<input type="text" name="slug" required pattern="[a-z0-9][a-z0-9-]{1,59}" value="' + esc(d.slug) + '"' + (slug ? ' readonly' : '') + '></label>' +
        '<label>Kind (for example Manufacturing, or Energy · WA)<input type="text" name="category" maxlength="60" value="' + esc(d.category === 'Draft' && !slug ? '' : d.category) + '"></label>' +
        '<label>One line about it<input type="text" name="blurb" maxlength="200" value="' + esc(d.blurb) + '"></label>' +
        '<label>Order (lower comes first)<input type="number" name="sort" value="' + esc(d.sort) + '"></label>' +
        '<label>' + (slug ? 'Replace the build (optional): pick the built folder' : 'The built folder (the one with index.html at its top, often dist)') +
        '<input type="file" name="build" webkitdirectory directory multiple' + (slug ? '' : ' required') + '></label>' +
        '<label>Thumbnail picture (optional)<input type="file" name="thumb" accept="image/*"></label>' +
        '<div class="row"><button class="btn primary" type="submit">' + (slug ? 'Save' : 'Add draft') + '</button>' +
        (slug ? '<button class="btn danger" type="button" id="ddel">Remove draft</button>' : '') + '<span class="status" id="dst"></span></div></form>';
      var f = $('#df'), st = $('#dst');
      f.addEventListener('submit', function (e) {
        e.preventDefault();
        var key = f.slug.value.trim(), meta = { title: f.title.value.trim(), blurb: f.blurb.value.trim(), category: f.category.value.trim() || 'Draft', sort: +f.sort.value || 100, thumb: d.thumb };
        var build = f.build.files, thumb = f.thumb.files[0] || null;
        f.querySelector('button[type=submit]').disabled = true;
        var job;
        if (build && build.length) {
          job = LMDrafts.upload(sb, key, build, thumb, meta, function (n, t) { st.textContent = 'Uploading ' + n + ' of ' + t + '…'; });
        } else {
          var ext = thumb ? ((thumb.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '') || 'jpg') : null;
          st.textContent = 'Saving…';
          job = (thumb ? sb.storage.from('lm-drafts').upload(key + '/thumb.' + ext, thumb, { upsert: true, contentType: thumb.type, cacheControl: '0' })
            .then(function (r) { if (r.error) throw r.error; meta.thumb = 'thumb.' + ext; }) : Promise.resolve())
            .then(function () { return LMDrafts.saveMeta(sb, key, meta); });
        }
        job.then(function () { location.hash = '#drafts'; }).catch(function (err) {
          st.textContent = 'Not saved: ' + (err && err.message);
          f.querySelector('button[type=submit]').disabled = false;
        });
      });
      if (slug) $('#ddel').addEventListener('click', function () {
        if (!confirm('Remove the draft “' + d.title + '” and all its files from private storage? This can’t be undone.')) return;
        st.textContent = 'Removing…';
        LMDrafts.remove(sb, slug).then(function () { location.hash = '#drafts'; }).catch(function (err) { st.textContent = err && err.message; });
      });
    });
  }

  // ---------- site ----------
  function siteTab() {
    var counted = true; try { counted = localStorage.getItem('lm-count') !== 'off'; } catch (e) {}
    var pages = [['Home', '/'], ['California Grid', '/cali/'], ['The Port', '/port/'], ['San José airport', '/sjc/'], ['San Francisco', '/sf/'],
      ['Progress', '/lab/'], ['Drafts (only you)', '/drafts/'], ['About', '/about/'], ['Newark airport', 'https://www.justinterranova.com/ewr/']];
    view.innerHTML = '<div class="head"><div><p class="eyebrow">Shortcuts</p><h1>Site</h1><p>Signed in as ' + esc(state.user && state.user.email) + '.</p></div></div>' +
      '<div class="links">' + pages.map(function (p) { return '<a class="item" href="' + esc(p[1]) + '" target="_blank" rel="noopener"><h3>' + esc(p[0]) + '</h3><p class="when">' + esc(p[1].replace(/^https:\/\//, '')) + '</p></a>'; }).join('') + '</div>' +
      '<div class="panel" style="margin-top:22px;max-width:640px"><h2>This browser</h2><label class="switch"><input type="checkbox" id="cnt"' + (counted ? ' checked' : '') + '> Count my own visits from this browser</label>' +
      '<p class="note" style="margin-top:10px">Off by default once you sign in here, so your own checking doesn’t inflate the numbers. Each browser and phone is set separately.</p></div>';
    $('#cnt').addEventListener('change', function () { try { localStorage.setItem('lm-count', this.checked ? 'on' : 'off'); } catch (e) {} });
  }

  start();
})();
