const lmShortLandscape = '(orientation: landscape) and (max-height: 500px) and (pointer: coarse)';
const lmPhoneLayout = '(max-width: 600px), ' + lmShortLandscape;

/* Live Miniatures: shared map controls (Justin, Dec 6).
   Loaded by every map page: /sf/, /port/ and /ewr/map/ here, and justinterranova.com/sjc/ (from this file).
   1. Zoom in and out buttons, stacked just above the map's own corner button (Full screen on Newark, San Jose and
      the Port, Reset view on San Francisco), in that button's own look. A press sends the map a short run of small
      scroll-wheel steps at its centre, the same input the map already zooms on, so it glides rather than jumps and
      keeps each map's own zoom limits.
   2. The existing desktop menu opens on arrival. Phones use a collapsed map menu. */
(() => {
  if (window.__lmMapUi) return; window.__lmMapUi = true;
  const $ = id => document.getElementById(id);
  const shown = e => e && e.getBoundingClientRect().width > 0 && getComputedStyle(e).visibility !== 'hidden';
  const find = () => ['full', 'home', 'compass'].map($).find(shown);
  const mapAt = () => {
    const c = document.querySelector('canvas#scene') || [...document.querySelectorAll('canvas')].sort((a, b) => b.width * b.height - a.width * a.height)[0];
    if (!c) return null;
    const r = c.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    return {x, y, el: document.elementFromPoint(x, y) || c};
  };
  let running = 0;
  function zoom(dir) {
    const m = mapAt(); if (!m) return;
    const id = ++running, N = 10; let i = 0;
    (function step() {
      if (id !== running || i++ >= N) return;
      m.el.dispatchEvent(new WheelEvent('wheel', {deltaY: -dir * 40, deltaMode: 0, clientX: m.x, clientY: m.y, bubbles: true, cancelable: true}));
      requestAnimationFrame(step);
    })();
  }

  function buttons(anchor) {   // anchor can change: the Port hides Full screen on phones
    const s = getComputedStyle(anchor), pill = anchor.getBoundingClientRect().width > anchor.getBoundingClientRect().height * 1.4;
    const size = pill ? 40 : Math.round(anchor.getBoundingClientRect().height) || 44;
    const css = document.createElement('style');
    css.textContent = `.lm-zoom{position:fixed;z-index:30;display:flex;flex-direction:column;gap:0;pointer-events:none;border-radius:${size / 2}px;overflow:hidden;
  background:${s.backgroundColor};box-shadow:${s.boxShadow};${s.backdropFilter && s.backdropFilter !== 'none' ? `backdrop-filter:${s.backdropFilter};-webkit-backdrop-filter:${s.backdropFilter};` : ''}${s.borderStyle !== 'none' && parseFloat(s.borderWidth) ? `border:${s.borderWidth} ${s.borderStyle} ${s.borderColor};` : ''}}
.lm-zoom button{pointer-events:auto;width:${size}px;height:${size}px;display:grid;place-items:center;border:0;margin:0;padding:0;background:none;color:${s.color};cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
.lm-zoom button+button{border-top:1px solid rgba(255,255,255,.12)}
.lm-zoom button:hover{background:rgba(255,255,255,.08)}
.lm-zoom button:active{background:rgba(255,255,255,.14)}
.lm-zoom button:focus-visible{outline:2px solid #d2ac68;outline-offset:-3px}
@media ${lmShortLandscape} {
  .lm-zoom { flex-direction: row; }
  .lm-zoom button { width: 44px; height: 44px; }
  .lm-zoom button+button { border-top: 0; border-left: 1px solid rgba(255,255,255,.12); }
}
.lm-zoom svg{width:${Math.round(size * .4)}px;height:${Math.round(size * .4)}px;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;fill:none}`;
    document.head.appendChild(css);
    const g = document.createElement('div'); g.className = 'lm-zoom'; g.setAttribute('role', 'group'); g.setAttribute('aria-label', 'Zoom');
    g.innerHTML = '<button type="button" aria-label="Zoom in" title="Zoom in"><svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10"/></svg></button>'
      + '<button type="button" aria-label="Zoom out" title="Zoom out"><svg viewBox="0 0 16 16"><path d="M3 8h10"/></svg></button>';
    const [inB, outB] = g.querySelectorAll('button');
    inB.onclick = () => zoom(1); outB.onclick = () => zoom(-1);
    document.body.appendChild(g);
    const place = () => {
      const a = find() || anchor; if (a !== anchor) anchor = a;
      const r = anchor.getBoundingClientRect(), hidden = !shown(anchor);
      g.style.display = hidden ? 'none' : 'flex';
      if (matchMedia(lmShortLandscape).matches && r.left >= 116) {
        g.style.right = Math.round(innerWidth - r.left + 8) + 'px';
        g.style.top = Math.round(r.top + (r.height - 44) / 2) + 'px';
        return;
      }
      g.style.right = Math.round(innerWidth - r.right + (r.width - size) / 2 * (pill ? 0 : 1)) + 'px';
      g.style.top = Math.round(r.top - 10 - size * 2) + 'px';
    };
    place(); addEventListener('resize', place); addEventListener('orientationchange', place);
    document.addEventListener('fullscreenchange', () => setTimeout(place, 60));
    new ResizeObserver(place).observe(anchor); setInterval(place, 1500);
  }

  /* the airport maps fold their card on their own a few seconds in (on phones), so watch it and open it again
     whenever the app folds it; once the visitor touches or types anywhere, leave it as they have it */
  function openCard() {
    let hands = false, mo = null;
    const stop = () => { hands = true; if (mo) mo.disconnect(); };
    addEventListener('pointerdown', stop, {capture: true, once: true});
    addEventListener('keydown', stop, {capture: true, once: true});
    addEventListener('wheel', e => { if (e.isTrusted) stop(); }, {capture: true, passive: true});
    const open = () => { if (matchMedia(lmPhoneLayout).matches) return; const bar = $('bar'); if (!hands && bar && bar.getAttribute('aria-expanded') === 'false') bar.click(); };
    let n = 0;
    (function first() {
      const bar = $('bar');
      if (bar) { open(); mo = new MutationObserver(() => setTimeout(open, 0)); mo.observe(bar, {attributes: true, attributeFilter: ['aria-expanded']}); return; }
      if (++n < 40) setTimeout(first, 250);
    })();
  }

  let tries = 0;
  if (!document.body.matches(".lm-bay-page, .lm-sac-page, .lm-cali-page") && !document.querySelector(".caption.lm-toolbar")) (function wait() {
    const a = find();
    if (a) { buttons(a); return; }
    if (++tries < 80) setTimeout(wait, 150);
  })();
  if (!matchMedia(lmPhoneLayout).matches) setTimeout(openCard, 600);
})();

/* Phone disclosures preserve the map's own controls and their event handlers. */
(() => {
  const phone = matchMedia(lmPhoneLayout);
  const panel = document.querySelector('.ewr-details-bar') || document.querySelector('#caption.sf-map-menu, #caption.lm-toolbar, #card');
  if (!panel) return;
  const row = panel.querySelector('header') || panel;
  if (!row.querySelector('h1, .ewr-details-name')) return;
  if (!panel.id) panel.id = 'lm-ewr-tools';

  const css = document.createElement('style');
  css.textContent = `
    .lm-phone-menu-button[hidden] { display: none !important; }
    @media ${lmPhoneLayout} {
      .lm-phone-menu-button {
        display: inline-flex; align-items: center; justify-content: center;
        margin-inline-start: auto; min-width: 56px; min-height: 44px;
        flex: none; padding-inline: 10px; font: 600 13px system-ui;
        color: #f0e9d8; background: #202a2b; border: 1px solid #ffffff40;
        border-radius: 8px; touch-action: manipulation;
      }
      .ewr-details-bar.lm-phone-closed {
        align-items: center; flex-wrap: nowrap;
      }
      .ewr-details-bar.lm-phone-closed .ewr-details-status span { max-width: none; }
      .ewr-details-bar.lm-phone-closed > :is(select,.ewr-details-search) {
        display: none !important;
      }
      #caption.lm-phone-closed :is(.sf-use-case,.sf-layer-menu,.map-layer-picker,
        .sf-location-tools,#more,#step,.sac-use-case,#sac-layer-host,.lm-break,#details) {
        display: none !important;
      }
      #caption.lm-phone-closed :is(.sf-toolbar-row,.sf-view-tools) {
        display: block !important;
      }
      #caption.lm-phone-closed .bar { display: flex !important; align-items: center; }
      #card.port-toolbar.lm-phone-closed { grid-template-columns: minmax(0, 1fr) !important; }
      #card.port-toolbar.lm-phone-closed header { flex-wrap: nowrap !important; }
      #card.port-toolbar.lm-phone-closed header #credit { display: none !important; }
      #card.lm-phone-closed > :not(header),
      #card.lm-phone-closed header :is(#find,#ops,#pin,#back,#bar) {
        display: none !important;
      }
      #card header .lm-phone-menu-button, #caption .lm-phone-menu-button {
        min-height: 44px; padding-inline: 10px;
      }
    }
    @media ${lmShortLandscape} {
      #caption:is(.sf-map-menu,.lm-toolbar) {
        max-height: min(47dvh, 205px);
        overflow: auto;
        overscroll-behavior: contain;
      }
      .port-toolbar-page #card.port-toolbar:is(.fold,:not(.fold)) {
        max-height: min(46dvh, 190px);
        grid-template-columns: minmax(0, 1fr);
      }
      .port-toolbar-page #card.port-toolbar:is(.fold,:not(.fold)) nav#menu {
        grid-column: 1; grid-row: auto;
      }
      .port-toolbar-page #alert.now:not([hidden]) {
        left: max(10px, env(safe-area-inset-left));
        max-width: min(380px, calc(100vw - 184px));
        bottom: calc(27px + env(safe-area-inset-bottom));
        padding: 3px 6px 3px 8px;
        font-size: 11px;
        zoom: 1;
      }
      .port-toolbar-page #alert.now button { min-width: 44px; min-height: 44px; }
      .port-toolbar-page #alert.now small { font-size: 10px; }
    }`;
  document.head.append(css);
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'lm-phone-menu-button';
  button.setAttribute('aria-controls', panel.id);
  row.append(button);

  function setOpen(open) {
    button.hidden = !phone.matches;
    panel.classList.toggle('lm-phone-closed', phone.matches && !open);
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Close' : 'Menu';
  }
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') === 'false';
    setOpen(open);
    const nativeToggle = panel.querySelector('#bar[aria-expanded="false"]');
    if (open && nativeToggle?.getClientRects().length) nativeToggle.click();
  });
  panel.addEventListener('keydown', event => {
    if (event.key === 'Escape' && phone.matches && !panel.classList.contains('lm-phone-closed')) {
      setOpen(false);
      button.focus();
    }
  });
  phone.addEventListener('change', () => setOpen(false));
  setOpen(false);
})();

/* Two nearby, stationary touch taps on the same map surface zoom toward the tap. */
(() => {
  const pointers = new Set();
  let start = null;
  let first = null;
  const maximumTapDuration = 250;
  const maximumTapGap = 320;
  const distance = (e, point) => Math.hypot(e.clientX - point.x, e.clientY - point.y);
  function reset() { start = null; first = null; }

  addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch') return;
    pointers.add(event.pointerId);
    if (pointers.size !== 1 || !event.target.matches?.('canvas, #stage > .labels')) {
      reset();
      return;
    }
    start = {id: event.pointerId, surface: event.target, x: event.clientX, y: event.clientY, time: event.timeStamp};
  }, {capture: true, passive: true});

  addEventListener('pointermove', event => {
    if (start?.id === event.pointerId && distance(event, start) > 12) reset();
  }, {capture: true, passive: true});

  addEventListener('pointerup', event => {
    if (!pointers.delete(event.pointerId) || start?.id !== event.pointerId) return;
    const tap = start;
    start = null;
    if (event.timeStamp - tap.time > maximumTapDuration || distance(event, tap) > 12) {
      first = null;
      return;
    }
    if (first?.surface !== tap.surface || event.timeStamp - first.time > maximumTapGap || distance(event, first) > 26) {
      first = {surface: tap.surface, x: event.clientX, y: event.clientY, time: event.timeStamp};
      return;
    }
    first = null;
    // Let the map finish its existing pointerup handling before sending the wheel input.
    const detail = {clientX: event.clientX, clientY: event.clientY, deltaY: -360};
    requestAnimationFrame(() => {
      if (!tap.surface.isConnected) return;
      if (tap.surface.dispatchEvent(new CustomEvent('lm:touchzoom', {detail, cancelable: true}))) {
        tap.surface.dispatchEvent(new WheelEvent('wheel', {...detail, bubbles: true, cancelable: true}));
      }
    });
  }, {capture: true, passive: true});

  addEventListener('pointercancel', event => { if (pointers.delete(event.pointerId)) reset(); }, {capture: true, passive: true});
  addEventListener('resize', reset, {passive: true});
  addEventListener('blur', () => { pointers.clear(); reset(); });
})();
