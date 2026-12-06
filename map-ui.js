/* Live Miniatures: shared map controls (Justin, Dec 6).
   Loaded by every map page: /sf/ and /port/ here, and justinterranova.com/ewr/ and /sjc/ (from this file).
   1. Zoom in and out buttons, stacked just above the map's own corner button (Full screen on Newark, San Jose and
      the Port, Reset view on San Francisco), in that button's own look. A press sends the map a short run of small
      scroll-wheel steps at its centre, the same input the map already zooms on, so it glides rather than jumps and
      keeps each map's own zoom limits.
   2. The menu card opens on arrival (on phones too), so people know it is there. The map's own header button
      opens it, and closing it again is up to the visitor. */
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
    const open = () => { const bar = $('bar'); if (!hands && bar && bar.getAttribute('aria-expanded') === 'false') bar.click(); };
    let n = 0;
    (function first() {
      const bar = $('bar');
      if (bar) { open(); mo = new MutationObserver(() => setTimeout(open, 0)); mo.observe(bar, {attributes: true, attributeFilter: ['aria-expanded']}); return; }
      if (++n < 40) setTimeout(first, 250);
    })();
  }

  let tries = 0;
  (function wait() {
    const a = find();
    if (a) { buttons(a); return; }
    if (++tries < 80) setTimeout(wait, 150);
  })();
  setTimeout(openCard, 600);
})();
