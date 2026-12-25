/* Live Miniatures visit counter, also used by the Newark map at justinterranova.com/ewr/.
   Anonymous and cookieless: each browser gets a random ID ('lm-vid'); no name or email is sent, and the IP address is
   never sent to or stored by this site. Sends 'view' when a page opens and 'leave' (seconds the page was on screen) when
   it is hidden or closed, to the creator menu (liveminiatures.com/admin/). Nobody can read the counts back except the
   site's admin.
   Approximate place: once per browser tab session, the browser asks GeoJS (get.geojs.io, free IP lookup on MaxMind
   GeoLite data) for the city and the network owner (an internet provider, company or school) of its connection. Only
   those, plus the city's position rounded to about 10 km, are kept; GeoJS's answer also holds the IP, which is dropped
   at once. Skipped for browsers that send Do Not Track or are set to a European time zone (counted, without a place).
   Off for robots, for browsers that send Global Privacy Control, for the admin's own browsers (the admin page sets
   'lm-count' = 'off'; add ?lm-count=off to a page address to switch a browser off), and on any other site. */
(function () {
  var SB = 'https://bbrznvcfsrkdcppsphfi.supabase.co', KEY = 'sb_publishable_VcvK39pFfjGDswffVIMQEw_xuq4jHgh';
  var GEO = 'https://get.geojs.io/v1/ip/geo.json';
  function get(k, s) { try { return (s || localStorage).getItem(k); } catch (e) { return null; } }
  function set(k, v, s) { try { (s || localStorage).setItem(k, v); } catch (e) {} }
  var host = location.hostname.replace(/^www\./, '');
  var site = host === 'liveminiatures.com' ? host
    : host === 'justinterranova.com' && /^\/ewr(\/|\/index\.html)?$/.test(location.pathname) ? host : '';
  if (!site) return;
  if (/^\/(admin|drafts|creator)(\/|$)/.test(location.pathname)) return;
  try { var c = new URLSearchParams(location.search).get('lm-count'); if (c === 'off' || c === 'on') set('lm-count', c); } catch (e) {}
  if (navigator.webdriver || navigator.globalPrivacyControl === true) return;
  if (/bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|embedly|quora link|whatsapp|telegram/i.test(navigator.userAgent || '')) return;
  if (get('lm-count') === 'off') return;
  // Shown inside a Live Miniatures page (the Newark map is): that page counts the visit, so don't count it twice. The
  // browser hides another site's address from a frame, so ask it for the frame's parent, or who opened the frame.
  if (window.top !== window) {
    var parent = '';
    try { parent = location.ancestorOrigins && location.ancestorOrigins[0] || document.referrer; parent = new URL(parent).hostname; } catch (e) {}
    if (/(^|\.)liveminiatures\.com$/.test(parent)) return;
  }

  var vid = get('lm-vid');
  if (!vid || !/^[a-z0-9]{12,32}$/.test(vid)) {
    vid = '';
    var a = new Uint8Array(16); (window.crypto || window.msCrypto).getRandomValues(a);
    for (var i = 0; i < a.length; i++) vid += 'abcdefghijklmnopqrstuvwxyz0123456789'.charAt(a[i] % 36);
    set('lm-vid', vid);
  }
  var q = new URLSearchParams(location.search);
  var ref = '';
  // Where the visitor came from (site name only). Moves inside liveminiatures.com aren't counted as a source; on the
  // Newark map, arriving from the portfolio or from Live Miniatures is kept, since that's worth knowing.
  try {
    var r = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : '';
    if (!(site === 'liveminiatures.com' && /(^|\.)liveminiatures\.com$/.test(r))) ref = r;
  } catch (e) {}
  var first = null;
  try { first = JSON.parse(get('lm-first') || 'null'); } catch (e) {}
  // Tags from a tagged link: plain labels only, so an email address in a link is never kept.
  function tag(v) { v = String(v == null ? '' : v).trim().replace(/\s+/g, '-'); return /^[A-Za-z0-9._-]{1,60}$/.test(v) ? v : null; }
  if (!first || typeof first !== 'object') first = { src: q.get('utm_source'), med: q.get('utm_medium'), camp: q.get('utm_campaign') };
  first = { src: tag(first.src), med: tag(first.med), camp: tag(first.camp) };
  set('lm-first', JSON.stringify(first));
  var dev = innerWidth < 700 ? 'phone' : innerWidth < 1100 && matchMedia('(pointer: coarse)').matches ? 'tablet' : 'desktop';
  var path = ('/' + (location.pathname || '/').replace(/index\.html$/, '').replace(/[^A-Za-z0-9\/._~%-]/g, '').replace(/^\/+/, '')).slice(0, 120);
  // If the database hasn't had the place columns added yet (lm_creator.sql), it refuses the row; send it again without them.
  var NEW = ['site', 'city', 'region', 'country', 'cc', 'org', 'asn', 'lat', 'lon'];
  function send(rows, again) {
    try {
      fetch(SB + '/rest/v1/lm_events', { method: 'POST', keepalive: true,
        headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(rows) }).then(function (res) {
          if (res.status === 400 && !again && site === 'liveminiatures.com') send(rows.map(function (o) {
            var b = {}; for (var k in o) if (NEW.indexOf(k) < 0) b[k] = o[k]; return b;
          }), true);
        }).catch(function () {});
    } catch (e) {}
  }
  function row(name, props, g) {
    var o = { vid: vid, name: name, path: path, ref: ref.slice(0, 80) || null, src: first.src, med: first.med, camp: first.camp,
              dev: dev, props: props || null, site: site };
    if (g) for (var k in g) if (g[k] != null) o[k] = g[k];
    return o;
  }

  // Approximate place, looked up once per tab session. Only these fields are kept; the IP in GeoJS's answer is dropped.
  function str(v, n) { v = v == null ? '' : String(v).trim(); return v && v !== '0' ? v.slice(0, n) : null; }
  function deg(v, lim) { v = parseFloat(v); return isFinite(v) && Math.abs(v) <= lim ? Math.round(v * 10) / 10 : null; }
  function place(j) {
    var cc = str(j.country_code, 2);
    return { city: str(j.city, 80), region: str(j.region, 80), country: str(j.country, 60),
             cc: cc && /^[A-Z]{2}$/.test(cc) ? cc : null, org: str(j.organization_name, 100),
             asn: /^\d{1,10}$/.test(String(j.asn)) ? +j.asn : null, lat: deg(j.latitude, 90), lon: deg(j.longitude, 180) };
  }
  function forget() { try { sessionStorage.removeItem('lm-geo'); } catch (e) {} return Promise.resolve(null); }
  function lookup() {
    if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || !window.fetch) return forget();
    // No place lookup for browsers set to a European time zone (EU and UK rules ask for consent first); still counted.
    try { if (/^(Europe\/|Arctic\/Longyearbyen|Atlantic\/(Azores|Canary|Madeira|Reykjavik|Faroe|Faeroe|Jan_Mayen)|Africa\/Ceuta|Asia\/(Nicosia|Famagusta)|Iceland$|Portugal$|Poland$|Eire$|GB|WET$|CET$|MET$|EET$)/.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '')) return forget(); } catch (e) {}
    var cached = null;
    try { cached = JSON.parse(get('lm-geo', sessionStorage) || 'null'); } catch (e) {}
    if (cached) return Promise.resolve(cached);
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 2500);
    return fetch(GEO, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (j) { clearTimeout(timer); if (!j) return null; var g = place(j); set('lm-geo', JSON.stringify(g), sessionStorage); return g; })
      .catch(function () { clearTimeout(timer); return null; });
  }

  // The view goes out once the place is known, or after 2.5 s without it, or at once if the page is closed first.
  var viewSent = false;
  function sendView(g) { if (viewSent) return; viewSent = true; send([row('view', null, g)]); }
  lookup().then(sendView);

  var shown = document.visibilityState === 'visible' ? Date.now() : 0, total = 0, sent = false;
  function flush() {
    sendView(null);
    if (shown) { total += Date.now() - shown; shown = 0; }
    if (sent || total < 1000) return;
    sent = true;
    send([row('leave', { s: Math.min(3600, Math.round(total / 1000)) })]);
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') flush();
    else if (!shown && !sent) shown = Date.now();
  });
  addEventListener('pagehide', flush);
  // Back to a page the browser kept whole: that is a new view.
  addEventListener('pageshow', function (e) {
    if (!e.persisted || get('lm-count') === 'off') return;
    viewSent = sent = false; total = 0; shown = document.visibilityState === 'visible' ? Date.now() : 0;
    lookup().then(sendView);
  });
})();
