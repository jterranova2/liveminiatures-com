/* Live Miniatures admin (liveminiatures.com/admin/).
   Sign-in is the Soulflake account (Google), checked against Soulflake's admin list in the database. Everything shown
   here is fetched after sign-in; the database refuses it to anyone who is not on that list, so nothing private is in
   this file or anywhere in the public site. Database setup: lm_admin.sql (tables lm_events, lm_pages, bucket lm-private,
   function lm_control) and lm_creator.sql (place and network columns, function lm_creator for the Traffic tab). */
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
  var state = { days: 30, site: 'liveminiatures.com', mapView: 'world', admin: false, user: null };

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
  function showGate(html) { view.hidden = true; view.replaceChildren(); menu.hidden = true; gate.hidden = false; gate.innerHTML = html; }
  function signInScreen(msg) {
    showGate('<h1>Creator menu</h1><p>Sign in with the Google account you use for Soulflake. Only the site’s admin can open this area.</p>' +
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
    var tab = ['private', 'drafts', 'site'].indexOf(h[0]) >= 0 ? h[0] : 'traffic';
    menu.querySelectorAll('a[data-tab]').forEach(function (a) {
      var on = a.dataset.tab === tab;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    if (tab === 'private') return h[1] === 'new' ? editPage(null) : h[1] && h[2] === 'edit' ? editPage(h[1]) : h[1] ? showPage(h[1]) : listPages();
    if (tab === 'site') return siteTab();
    if (tab === 'drafts') return h[1] === 'new' ? draftForm(null) : h[1] ? draftForm(decodeURIComponent(h[1])) : draftsTab();
    return creator();
  }
  addEventListener('hashchange', route);

  // ---------- visitors (the creator menu) ----------
  // Data comes from the database function lm_creator (lm_creator.sql). If that function isn't installed yet, the older
  // lm_control report is shown instead, so this page keeps working before and after the database step.
  var SITES = [['liveminiatures.com', 'Live Miniatures'], ['justinterranova.com', 'Standalone Newark'], [null, 'All']];
  function rangeName() { return state.days === 1 ? 'Last 24 hours' : 'Last ' + state.days + ' days'; }
  function scopeName() { return state.site === null ? 'Live Miniatures + standalone Newark' : SITES.find(function (s) { return s[0] === state.site; })[1]; }
  function trafficScope(label) {
    return '<p class="traffic-scope"><strong>' + esc(label) + ' · ' + esc(rangeName()) + '</strong> <span>Visitors are estimated from browsers, not people.</span></p>';
  }
  var MAPS = {
    'liveminiatures.com /': 'Live Miniatures home', 'liveminiatures.com /sjc/': 'San José airport', 'liveminiatures.com /sf/': 'San Francisco',
    'liveminiatures.com /port/': 'Port Newark and Elizabeth', 'liveminiatures.com /about/': 'About', 'liveminiatures.com /lab/': 'Workshop',
    'liveminiatures.com /ewr/': 'Newark (Live Miniatures page)', 'justinterranova.com /ewr/': 'Newark airport'
  };
  function mapName(site, path) {
    var k = (site || 'liveminiatures.com') + ' ' + (path || '/');
    return MAPS[k] || (site === 'justinterranova.com' ? 'justinterranova.com' : '') + (path || '/');
  }
  // A path comes from visitors, so it becomes a link only when it is a plain path on the site (never javascript: or //elsewhere).
  function safePath(p) { return /^\/(?![\/\\])[A-Za-z0-9\/._~%-]{0,119}$/.test(String(p || '/')); }
  function mapUrl(site, path) { return (site === 'justinterranova.com' ? 'https://www.justinterranova.com' : '') + (path || '/'); }
  function mapLink(site, path) {
    var name = esc(mapName(site, path));
    return safePath(path || '/') ? '<a href="' + esc(mapUrl(site, path)) + '" target="_blank" rel="noopener">' + name + '</a>' : name;
  }

  // Who owns the visitor's network. Only a network's owner is known, never the person.
  var NETS = {
    isp: [7922, 7015, 7016, 33287, 33489, 33490, 33491, 33650, 33651, 33652, 33657, 33659, 33660, 33661, 33662, 33667, 33668, 7018, 7132, 701, 702,
      20115, 11351, 11426, 11427, 10796, 12271, 20001, 33363, 22773, 5650, 209, 3356, 3549, 46375, 6128, 19108, 30036, 12083, 16591, 14593, 6079,
      11404, 20055, 7029, 4181, 6621, 7155, 5089, 5607, 2856, 812, 577, 852, 6327, 3320, 3209, 24560, 55836, 9829, 1221, 4804, 3215, 12322, 15557,
      4713, 2516, 17676, 3352, 1136, 8151, 28573, 7738, 6799, 9121, 1299, 174, 6939, 2914, 5769, 1273],
    mobile: [21928, 6167, 22394, 20057, 6430, 393283, 26599, 3651, 55410, 45609, 9808, 10507, 26615],
    cloud: [16509, 14618, 8987, 15169, 396982, 19527, 8075, 13335, 209242, 36183, 20940, 16625, 54113, 14061, 63949, 16276, 24940, 31898, 53813, 62044,
      55256, 9009, 60068, 147049, 20473, 60781, 132203, 45102, 37963, 714, 6185, 32934, 14413, 212238, 136787, 51167, 197540, 202425, 213230]
  };
  var NICE = { 7922: 'Comcast (Xfinity)', 7018: 'AT&T', 20057: 'AT&T phone network', 701: 'Verizon Fios', 6167: 'Verizon phone network', 22394: 'Verizon phone network',
    21928: 'T-Mobile', 20115: 'Spectrum', 11351: 'Spectrum', 11426: 'Spectrum', 11427: 'Spectrum', 10796: 'Spectrum', 12271: 'Spectrum', 22773: 'Cox',
    46375: 'Sonic', 5650: 'Frontier', 209: 'CenturyLink', 3356: 'Lumen', 6128: 'Optimum', 14593: 'Starlink', 16591: 'Google Fiber', 16509: 'Amazon cloud',
    14618: 'Amazon cloud', 15169: 'Google', 396982: 'Google Cloud', 8075: 'Microsoft', 13335: 'Cloudflare', 36183: 'Akamai', 20940: 'Akamai', 54113: 'Fastly',
    53813: 'Zscaler', 62044: 'Zscaler', 55256: 'Netskope', 714: 'Apple', 6185: 'Apple', 14413: 'LinkedIn', 32934: 'Meta' };
  var SETS = {}; Object.keys(NETS).forEach(function (k) { SETS[k] = {}; NETS[k].forEach(function (a) { SETS[k][a] = 1; }); });
  var CLOUD_RE = /amazon|aws|google|microsoft|azure|cloudflare|akamai|fastly|digitalocean|linode|ovh|hetzner|oracle|zscaler|netskope|vpn|proxy|hosting|data ?cent(er|re)|m247|datacamp|vultr|choopa|leaseweb|private relay|apple inc|tencent|alibaba|contabo|scaleway|hostinger|colocrossing|server/i;
  var MOBILE_RE = /wireless|mobile|mobility|cellular|cellco|t-mobile/i;
  var ISP_RE = /comcast|at&t|verizon|charter|spectrum|cox comm|frontier|centurylink|lumen|level 3|sonic|optimum|altice|cablevision|mediacom|starlink|space exploration|google fiber|wideopenwest|\brcn\b|astound|ziply|windstream|hughes|viasat|telecom|telekom|telecommunication|broadband|cable|internet service|\bisp\b|telstra|vodafone|orange|british telecom|rogers|bell canada|telus|shaw|airtel|reliance jio|virgin media|sky uk|kddi|\bntt\b|softbank|telefonica|telia|cogent|hurricane electric|zayo/i;
  var SCHOOL_RE = /universit|college|school|academy|institute of technology|polytechnic|\bedu\b|district/i;
  function netKind(org, asn) {
    if (!org && !asn) return 'none';
    if (SETS.cloud[asn] || CLOUD_RE.test(org || '')) return 'cloud';
    if (SETS.mobile[asn] || MOBILE_RE.test(org || '')) return 'mobile';
    if (SETS.isp[asn] || ISP_RE.test(org || '')) return 'isp';
    return SCHOOL_RE.test(org || '') ? 'school' : 'org';
  }
  var KIND = {
    org: ['Company or organization', 'building'], school: ['School or university', 'school'], isp: ['Home or office internet', 'house'],
    mobile: ['Phone network', 'phone'], cloud: ['Cloud, VPN or work security network', 'cloud'], none: ['Network not known', 'dot']
  };
  function netName(org, asn) {
    if (NICE[asn]) return NICE[asn];
    return String(org || '').replace(/,?\s+(inc\.?|llc|l\.l\.c\.|ltd\.?|limited|corp\.?|corporation|co\.|plc|gmbh|s\.a\.|ag)$/i, '').trim() || 'Unknown network';
  }
  var ICONS = {
    building: '<path d="M5 21V4h9v17M14 9h5v12M8 8h3M8 12h3M8 16h3M3 21h18"/>',
    school: '<path d="M3 9l9-5 9 5-9 5-9-5zM7 11.5V16c0 1.5 2.5 3 5 3s5-1.5 5-3v-4.5"/>',
    house: '<path d="M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-5h4v5"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 17h2"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 .5-7.97A6 6 0 0 0 6.1 9.6 4.2 4.2 0 0 0 7 18z"/>',
    dot: '<circle cx="12" cy="12" r="4"/>'
  };
  function icon(kind) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + ICONS[KIND[kind][1]] + '</svg>';
  }

  // Where a visit came from, grouped the way people talk about it.
  function refGroup(ref, src) {
    var r = String(ref || '').toLowerCase(), s = String(src || '').toLowerCase();
    if (/linkedin|lnkd\.in/.test(r) || s === 'linkedin') return 'LinkedIn';
    if (/(^|\.)google\.|com\.google/.test(r) || s === 'google') return 'Google';
    if (/bing\.|duckduckgo|yahoo\.|ecosia|brave\.com|search\.app/.test(r)) return 'Other search engines';
    if (/justinterranova\.com/.test(r)) return 'Your portfolio site';
    if (/liveminiatures\.com/.test(r)) return 'Live Miniatures';
    if (/ycombinator/.test(r)) return 'Hacker News';
    if (/reddit/.test(r)) return 'Reddit';
    if (/^t\.co$|twitter|(^|\.)x\.com/.test(r)) return 'X (Twitter)';
    if (/facebook|fb\.|instagram|threads\.net/.test(r)) return 'Facebook or Instagram';
    if (/github/.test(r)) return 'GitHub';
    if (/chatgpt|openai|claude\.ai|perplexity|gemini/.test(r)) return 'AI assistants';
    if (!r && !s) return 'Direct';
    return r || s;
  }

  function ago(t) {
    if (!t) return '';
    var d = new Date(t), m = Math.round((Date.now() - d) / 60000);
    if (m < 2) return 'just now';
    if (m < 60) return m + ' min ago';
    if (m < 60 * 6) return Math.round(m / 60) + ' h ago';
    var o = { hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' };
    var day = function (x) { return x.toLocaleDateString('en-US', { timeZone: 'America/Los_Angeles' }); };
    var y = new Date(Date.now() - 864e5);
    if (day(d) === day(new Date())) return 'Today ' + d.toLocaleTimeString('en-US', o);
    if (day(d) === day(y)) return 'Yesterday ' + d.toLocaleTimeString('en-US', o);
    return d.toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' });
  }
  function placeOf(x) {
    if (!x.city && !x.country) return '';
    if (x.cc === 'US') return [x.city, x.region].filter(Boolean).join(', ');
    return [x.city, x.country].filter(Boolean).join(', ');
  }
  function devName(d) { return d ? d.charAt(0).toUpperCase() + d.slice(1) : ''; }

  function creator() {
    var siteChips = SITES.map(function (s) {
      return '<button type="button" class="chip' + (s[0] === state.site ? ' on' : '') + '" data-s="' + (s[0] || '') + '">' + esc(s[1]) + '</button>';
    }).join('');
    var dayChips = [1, 7, 30, 90].map(function (d) {
      return '<button type="button" class="chip' + (d === state.days ? ' on' : '') + '" data-d="' + d + '">' + (d === 1 ? '24h' : d + 'd') + '</button>';
    }).join('');
    view.innerHTML = '<div class="head"><div><p class="eyebrow">Creator menu · only you can see this</p><h1>Traffic</h1>' +
      '<p>See how many browsers visited, what they opened, and how they found the site.</p></div>' +
      '<div class="filters"><div class="chips" role="group" aria-label="Site">' + siteChips + '</div>' +
      '<div class="chips" role="group" aria-label="Range">' + dayChips + '</div></div></div><div id="tr"><p class="muted">Loading…</p></div>';
    view.querySelectorAll('.chip[data-d]').forEach(function (b) { b.addEventListener('click', function () { state.days = +b.dataset.d; creator(); }); });
    view.querySelectorAll('.chip[data-s]').forEach(function (b) { b.addEventListener('click', function () { state.site = b.dataset.s || null; creator(); }); });
    var ask = { p_days: state.days, p_site: state.site }, box = $('#tr');
    sb.rpc('lm_creator', ask).then(function (r) {
      if (!state.admin || !box || box !== $('#tr')) return;
      if (r.error && (r.error.code === 'PGRST202' || r.error.code === '42883')) return traffic(true);
      if (r.error) { box.innerHTML = '<p class="err">Couldn’t load visitors: ' + esc(r.error.message) + '</p>'; return; }
      box.innerHTML = creatorHtml(r.data || {});
      wireCreator(r.data || {});
    });
  }

  function creatorHtml(t) {
    var tot = t.totals || {}, nets = t.networks || [];
    var html = trafficScope(scopeName()) + '<div class="grid kpis">' +
      kpi(fmt(tot.visitors), 'Visitors', true) + kpi(fmt(tot.visits), 'Visits') + kpi(fmt(tot.views), 'Map and page views') +
      kpi(secs(t.time && t.time.median_s), 'Typical time on a page') +
      '<div class="panel kpi"><div class="n live">' + fmt(t.live) + '</div><div class="l">Here right now</div></div></div>';

    html += '<div class="panel chart"><h2>Visitors per day (Pacific time)</h2>' + dailyChart(t.daily || [], state.days) +
      '<div class="legend"><span><i style="background:var(--mint)"></i>Visitors</span><span><i style="background:#3a4649"></i>Page views</span></div></div>';

    // Who's looking (newest visits) and the organizations behind them
    var orgs = nets.filter(function (n) { var k = netKind(n.org, n.asn); return k === 'org' || k === 'school'; });
    html += '<div class="grid wide2"><div class="panel"><h2>Latest visits</h2><ol class="feed" id="feed">' + feedHtml(t.recent || [], false) + '</ol>' +
      ((t.recent || []).length > 10 ? '<button type="button" class="btn small more" id="more">Show all ' + t.recent.length + '</button>' : '') + '</div>' +
      '<div class="panel"><h2>Companies and schools</h2>' + (orgs.length ? '<ul class="orgs">' + orgs.slice(0, 12).map(function (n) {
        var k = netKind(n.org, n.asn), maps = (n.pages || []).map(function (p) { return mapName(p.site, p.path); });
        return '<li><span class="ico k-' + k + '">' + icon(k) + '</span><div class="grow"><b>' + esc(netName(n.org, n.asn)) + '</b>' +
          '<span class="m">' + esc((n.cities || []).slice(0, 3).join(', ')) + ' · ' + fmt(n.visitors) + (n.visitors === 1 ? ' visitor' : ' visitors') +
          ', ' + fmt(n.visits) + (n.visits === 1 ? ' visit' : ' visits') + '</span><span class="m">Looked at ' + esc(maps.slice(0, 4).join(', ')) +
          (maps.length > 4 ? ' and more' : '') + '</span></div><time>' + esc(ago(n.last)) + '</time></li>';
      }).join('') + '</ul>' : '<p class="empty">None yet. Most people browse from home Wi-Fi or a phone, which shows only a city.</p>') +
      '<p class="note">A company or school shows up when someone visits from its own network, usually at the office or on campus. It names the network, never the person, and a visitor counts once per browser. Network names come from public records and could in theory be faked.</p></div></div>';

    // Map and places
    html += '<div class="panel mapbox"><div class="maphead"><h2>Where they are</h2><div class="chips" role="group" aria-label="Map area">' +
      '<button type="button" class="chip' + (state.mapView === 'world' ? ' on' : '') + '" data-m="world">World</button>' +
      '<button type="button" class="chip' + (state.mapView === 'us' ? ' on' : '') + '" data-m="us">US</button></div></div>' +
      '<div id="dotmap">' + dotMap(t.dots || [], state.mapView) + '</div>' +
      '<p class="note">' + fmt(tot.located) + ' of ' + fmt(tot.visitors) + ' visitors have a place. Places are the city of the visitor’s internet connection, and can be 50 km or more off, especially on phones.</p></div>';

    var kinds = {}, kindOrder = ['org', 'school', 'isp', 'mobile', 'cloud'];
    nets.forEach(function (n) { var k = netKind(n.org, n.asn); kinds[k] = (kinds[k] || 0) + (n.visitors || 0); });
    var unknown = Math.max(0, (tot.visitors || 0) - (tot.located || 0));
    html += '<div class="grid two">' +
      table('Places', ['Place', 'Visitors', 'Last'], (t.places || []).slice(0, 15).map(function (p) {
        return [esc(placeOf(p)) + (p.cc && p.cc !== 'US' ? ' <span class="cc">' + esc(p.cc) + '</span>' : ''), fmt(p.visitors), esc(ago(p.last))];
      }), (t.places || []).slice(0, 15).map(function (p) { return p.visitors; })) +
      table('Networks they came from', ['Kind', 'Visitors'], kindOrder.filter(function (k) { return kinds[k]; }).map(function (k) {
        return ['<span class="ico sm k-' + k + '">' + icon(k) + '</span>' + esc(KIND[k][0]), fmt(kinds[k])];
      }).concat(unknown ? [['<span class="ico sm k-none">' + icon('none') + '</span>Not known (privacy settings or older visits)', fmt(unknown)]] : []),
      kindOrder.filter(function (k) { return kinds[k]; }).map(function (k) { return kinds[k]; }).concat(unknown ? [unknown] : [])) + '</div>';

    // What they looked at and where they came from
    var groups = {}, gorder = [];
    (t.refs || []).forEach(function (x) { var g = refGroup(x.ref, x.src); if (!(g in groups)) { groups[g] = 0; gorder.push(g); } groups[g] += x.visitors || 0; });
    gorder.sort(function (a, b) { return groups[b] - groups[a]; });
    html += '<div class="grid two">' +
      table('Maps and pages', ['Page', 'Visitors', 'Typical time'], (t.pages || []).map(function (p) {
        return [mapLink(p.site, p.path), fmt(p.visitors), secs(p.median_s)];
      }), (t.pages || []).map(function (p) { return p.visitors; })) +
      table('Where they came from', ['Source', 'Visitors'], gorder.map(function (g) {
        return [g === 'Direct' ? 'Direct <span class="muted">(typed, bookmarked or opened from an app)</span>' : esc(g), fmt(groups[g])];
      }), gorder.map(function (g) { return groups[g]; })) + '</div>';


    html += '<div class="grid two"><div class="panel"><h2>Time of day (Pacific)</h2>' + hoursChart(t.hours || {}) + '</div>' +
      table('Devices', ['Device', 'Visitors'], Object.keys(t.devices || {}).sort(function (a, b) { return t.devices[b] - t.devices[a]; }).map(function (k) {
        return [esc(devName(k)), fmt(t.devices[k])];
      }), Object.keys(t.devices || {}).map(function (k) { return t.devices[k]; })) + '</div>';
    html += '<div class="grid two">' + table('Campaign links (utm)', ['Campaign', 'Source', 'Visitors'], (t.campaigns || []).map(function (c) {
        return [esc(c.camp || '–'), esc(c.src || '–'), fmt(c.visitors)];
      })) +
      '<div class="panel"><h2>Coming back</h2><table><tbody><tr><td>Active today</td><td class="r">' + fmt(t.active && t.active.day) + '</td></tr>' +
      '<tr><td>Active this week</td><td class="r">' + fmt(t.active && t.active.week) + '</td></tr>' +
      '<tr><td>Active this month</td><td class="r">' + fmt(t.active && t.active.month) + '</td></tr>' +
      '<tr><td>Visitors since counting began</td><td class="r">' + fmt(tot.all_time) + '</td></tr></tbody></table></div></div>';
    html += '<p class="note">Tip: when you share a link, add <code>?utm_source=linkedin</code> (or the name of the place you post it). LinkedIn’s phone app often hides where a visit came from, and the tag keeps it.</p>' +
      '<p class="note">Counting started ' + (tot.first_seen ? esc(when(tot.first_seen)) : 'with this panel') + '. Each browser gets a random ID, with no cookies, names or emails. ' +
      'Place and network come from a free lookup of the visitor’s connection that runs in their browser; the IP address itself is never saved. ' +
      'Robots, browsers that send Global Privacy Control, and your own browsers (see Site) are left out. Browsers that send Do Not Track, or that are set to a European time zone, are counted without a place.</p>';
    return html;
  }

  function feedHtml(recent, all) {
    if (!recent.length) return '<li class="empty">No visits in this range yet.</li>';
    return recent.slice(0, all ? recent.length : 10).map(function (v) {
      var k = netKind(v.org, v.asn), place = placeOf(v), name = netName(v.org, v.asn);
      var who = k === 'org' || k === 'school' ? 'Someone on the ' + name + ' network' : place ? 'Someone in ' + place : 'A visitor';
      var meta = [];
      if ((k === 'org' || k === 'school') && place) meta.push(place);
      if (k === 'isp') meta.push(name + ' · home or office internet');
      if (k === 'mobile') meta.push(/phone network/.test(name) ? name : name + ' · phone network');
      if (k === 'cloud') meta.push('via ' + name + ' (cloud, VPN or work security network)');
      var from = refGroup(v.ref, v.src);
      meta.push(from === 'Direct' ? 'came direct' : 'from ' + (from === 'Your portfolio site' ? 'your portfolio site' : from));
      if (v.dev) meta.push(devName(v.dev));
      var seen = {}, maps = [];
      (v.pages || []).forEach(function (p) {
        var key = p.site + p.path; if (seen[key]) return; seen[key] = 1;
        maps.push(mapLink(p.site, p.path));
      });
      return '<li><span class="ico k-' + k + '">' + icon(k) + '</span><div class="grow"><span><b>' + esc(who) + '</b>' +
        (v.returning ? ' <span class="back">Came back</span>' : '') + '</span><span class="m">' + esc(meta.join(' · ')) + '</span>' +
        '<span class="m">Looked at ' + maps.join(', ') + (v.secs ? ' · ' + secs(v.secs) : '') + '</span></div><time>' + esc(ago(v.start)) + '</time></li>';
    }).join('');
  }

  function wireCreator(t) {
    var more = $('#more');
    if (more) more.addEventListener('click', function () { $('#feed').innerHTML = feedHtml(t.recent || [], true); more.remove(); });
    view.querySelectorAll('.chip[data-m]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.mapView = b.dataset.m;
        view.querySelectorAll('.chip[data-m]').forEach(function (c) { c.classList.toggle('on', c === b); });
        $('#dotmap').innerHTML = dotMap(t.dots || [], state.mapView);
      });
    });
  }

  var AREAS = { world: [-180, 84, 180, -56], us: [-126, 50, -65, 23] };
  function dotMap(dots, area) {
    var w = window.LMWorld;
    if (!w) return '<p class="empty">Map unavailable.</p>';
    var a = AREAS[area] || AREAS.world, x0 = w.x(a[0]), y0 = w.y(a[1]), vw = w.x(a[2]) - x0, vh = w.y(a[3]) - y0;
    var s = vw / 1000, max = 1;
    dots.forEach(function (d) { max = Math.max(max, d.visitors || 0); });
    var svg = '<svg class="dots" viewBox="' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' ' + vw.toFixed(1) + ' ' + vh.toFixed(1) + '" role="img" aria-label="Map of visitor places">' +
      '<path d="' + w.d + '" fill="#1a2225"/>' +
      (w.b ? '<path d="' + w.b + '" fill="none" stroke="#2e393c" stroke-width="' + (0.6 * s).toFixed(3) + '" stroke-linejoin="round"/>' : '');
    dots.slice().sort(function (p, q) { return q.visitors - p.visitors; }).forEach(function (d) {
      var r = (area === 'us' ? 5 : 3.2) * s * (0.8 + 1.6 * Math.sqrt((d.visitors || 0) / max));
      svg += '<circle cx="' + w.x(+d.lon).toFixed(2) + '" cy="' + w.y(+d.lat).toFixed(2) + '" r="' + r.toFixed(3) + '" fill="#8ff5cf" fill-opacity=".72" stroke="#0a0c0d" stroke-width="' + (0.6 * s).toFixed(3) + '">' +
        '<title>' + esc(d.city || 'Unknown city') + ': ' + d.visitors + (d.visitors === 1 ? ' visitor' : ' visitors') + '</title></circle>';
    });
    return svg + '</svg>';
  }

  // ---------- basic traffic report (used until lm_creator.sql has been run) ----------
  function traffic(fallback) {
    view.innerHTML = '<div class="head"><div><p class="eyebrow">Creator menu</p><h1>Traffic</h1><p>Who’s visiting liveminiatures.com.' +
      (fallback ? ' This is the basic report: places, networks and the Newark map appear once the creator database step has been run.' : '') + '</p></div>' +
      '<div class="chips" role="group" aria-label="Range">' + [1, 7, 30, 90].map(function (d) {
        return '<button type="button" class="chip' + (d === state.days ? ' on' : '') + '" data-d="' + d + '">' + (d === 1 ? '24h' : d + 'd') + '</button>';
      }).join('') + '</div></div><div id="tr"><p class="muted">Loading…</p></div>';
    view.querySelectorAll('.chip').forEach(function (b) { b.addEventListener('click', function () { state.days = +b.dataset.d; traffic(fallback); }); });
    var box = $('#tr');
    sb.rpc('lm_control', { p_days: state.days }).then(function (r) {
      if (!state.admin || !box || box !== $('#tr')) return;
      if (r.error) { box.innerHTML = '<p class="err">Couldn’t load traffic: ' + esc(r.error.message) + '</p>'; return; }
      var t = r.data || {}, tot = t.totals || {};
      var html = trafficScope('Basic traffic report · site filters unavailable') + '<div class="grid kpis">' +
        kpi(fmt(tot.visitors), 'Visitors', true) + kpi(fmt(tot.views), 'Page views') + kpi(fmt(tot.new), 'New visitors') +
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
        '. Visits are counted with a random ID per browser (no cookies, names or IP addresses). Robots, browsers that send Global Privacy Control, and your own signed-in browsers are left out.</p>';
      box.innerHTML = html;
    });
  }
  function kpi(n, l, primary) { return '<div class="panel kpi' + (primary ? ' kpi-primary' : '') + '"><div class="n">' + n + '</div><div class="l">' + esc(l) + '</div></div>'; }
  function pageLink(p) {
    var path = String(p || '/');
    return safePath(path) ? '<a href="' + esc(path) + '" target="_blank" rel="noopener">' + esc(path) + '</a>' : esc(path);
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
    var pages = [['Home', '/'], ['San José airport', '/sjc/'], ['San Francisco', '/sf/'], ['Port Newark and Elizabeth', '/port/'],
      ['Progress', '/lab/'], ['Drafts (only you)', '/drafts/'], ['About', '/about/'], ['Newark airport', 'https://www.justinterranova.com/ewr/']];
    view.innerHTML = '<div class="head"><div><p class="eyebrow">Shortcuts</p><h1>Site</h1><p>Signed in as ' + esc(state.user && state.user.email) + '.</p></div></div>' +
      '<div class="links">' + pages.map(function (p) { return '<a class="item" href="' + esc(p[1]) + '" target="_blank" rel="noopener"><h3>' + esc(p[0]) + '</h3><p class="when">' + esc(p[1].replace(/^https:\/\//, '')) + '</p></a>'; }).join('') + '</div>' +
      '<div class="panel" style="margin-top:22px;max-width:640px"><h2>This browser</h2><label class="switch"><input type="checkbox" id="cnt"' + (counted ? ' checked' : '') + '> Count my own visits from this browser</label>' +
      '<p class="note" style="margin-top:10px">Off by default once you sign in here, so your own checking doesn’t inflate the numbers. Each browser and phone is set separately.</p>' +
      '<p class="note">The Newark map lives on justinterranova.com, which keeps its own setting. Open <a href="https://www.justinterranova.com/ewr/?lm-count=off" target="_blank" rel="noopener">the Newark map with counting off</a> once in each browser you use, and your own visits there are left out too.</p></div>';
    $('#cnt').addEventListener('change', function () { try { localStorage.setItem('lm-count', this.checked ? 'on' : 'off'); } catch (e) {} });
  }

  start();
})();
