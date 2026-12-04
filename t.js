/* Live Miniatures visit counter. Anonymous and cookieless: each browser gets a random ID ('lm-vid'); no name, email or
   IP address is sent. Sends 'view' when a page opens and 'leave' (seconds the page was on screen) when it is hidden or
   closed, to the Live Miniatures admin dashboard (liveminiatures.com/admin/). Nobody can read the counts back except the
   site's admin. Off for robots, for browsers that send Global Privacy Control, for the admin's own browsers (the admin
   page sets 'lm-count' = 'off'), and anywhere but liveminiatures.com. */
(function () {
  var SB = 'https://bbrznvcfsrkdcppsphfi.supabase.co', KEY = 'sb_publishable_VcvK39pFfjGDswffVIMQEw_xuq4jHgh';
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  if (!/(^|\.)liveminiatures\.com$/.test(location.hostname)) return;
  if (/^\/(admin|drafts)(\/|$)/.test(location.pathname)) return;
  if (navigator.webdriver || navigator.globalPrivacyControl === true) return;
  if (/bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|embedly|quora link|whatsapp|telegram/i.test(navigator.userAgent || '')) return;
  if (get('lm-count') === 'off') return;
  try { if (window.top !== window && /(^|\.)liveminiatures\.com$/.test(window.top.location.hostname)) return; } catch (e) {}

  var vid = get('lm-vid');
  if (!vid || !/^[a-z0-9]{12,32}$/.test(vid)) {
    vid = '';
    var a = new Uint8Array(16); (window.crypto || window.msCrypto).getRandomValues(a);
    for (var i = 0; i < a.length; i++) vid += 'abcdefghijklmnopqrstuvwxyz0123456789'.charAt(a[i] % 36);
    set('lm-vid', vid);
  }
  var q = new URLSearchParams(location.search);
  var ref = '';
  try { var r = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : ''; if (!/(^|\.)liveminiatures\.com$/.test(r)) ref = r; } catch (e) {}
  var first = null;
  try { first = JSON.parse(get('lm-first') || 'null'); } catch (e) {}
  if (!first) {
    first = { src: (q.get('utm_source') || '').slice(0, 60) || null, med: (q.get('utm_medium') || '').slice(0, 60) || null,
              camp: (q.get('utm_campaign') || '').slice(0, 60) || null };
    set('lm-first', JSON.stringify(first));
  }
  var dev = innerWidth < 700 ? 'phone' : innerWidth < 1100 && matchMedia('(pointer: coarse)').matches ? 'tablet' : 'desktop';
  var path = (location.pathname || '/').slice(0, 120);
  function send(rows) {
    try {
      fetch(SB + '/rest/v1/lm_events', { method: 'POST', keepalive: true,
        headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(rows) }).catch(function () {});
    } catch (e) {}
  }
  function row(name, props) {
    return { vid: vid, name: name, path: path, ref: ref.slice(0, 80) || null, src: first.src, med: first.med, camp: first.camp, dev: dev, props: props || null };
  }
  send([row('view')]);
  var shown = document.visibilityState === 'visible' ? Date.now() : 0, total = 0, sent = false;
  function flush() {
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
})();
