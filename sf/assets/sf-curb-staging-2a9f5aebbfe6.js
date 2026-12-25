import { fetchSigns, signBlocks, signDay, signSource, signText, signViewAge, signViewFailed, signViewText, signWindow,                               } from './sf-temp-signs-64e7c126cdcf.js';

const source = 'https://www.sfmta.com/digital-curb';
const primary = 'https://data.sf.gov/d/atn5-adnf';
const policies = 'https://data.sf.gov/d/wntw-x37e';
const categories = ['Commercial Loading', 'General/Passenger Loading', 'No Parking']         ;






const svgNS = 'http://www.w3.org/2000/svg';
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const rowLimit = 600;
const signAge = 30 * 6e4, signOld = 35 * 6e4, signRetry = 10 * 6e4;
const getText = (row           , key        ) => typeof row[key] === 'string' ? row[key].trim() : '';
const present = (s        ) => s && !/^(none|null|n\/a)$/i.test(s) ? s : '';

async function rows(dataset        , query        , abort             )                       {
  const params = new URLSearchParams({$query: query});
  const res = await fetch('https://data.sf.gov/resource/' + dataset + '.json?' + params, {
    credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.any([abort, AbortSignal.timeout(12000)]),
  });
  if (!res.ok) throw Error('Curb data unavailable');
  const payload = await res.json();
  if (!Array.isArray(payload) || payload.some(row => !row || typeof row !== 'object')) throw Error('Invalid curb feed');
  return payload;
}

function zoneFrom(row           )                   {
  const id = getText(row, 'curb_zone_id'), category = getText(row, 'cz_primary_curb_policy')            ;
  if (!uuid.test(id) || !categories.includes(category)) return;
  const shape = row.shape                                          ;
  const raw = shape?.type === 'LineString' ? [shape.coordinates] : shape?.type === 'MultiLineString' ? shape.coordinates : undefined;
  if (!Array.isArray(raw)) return;
  const lines = raw.filter((line)                  => Array.isArray(line) && line.length >= 2 &&
    line.every(pair => Array.isArray(pair) && pair.length === 2 &&
      Number.isFinite(pair[0]) && Number.isFinite(pair[1]) && pair[0] >= -123 && pair[0] <= -122 && pair[1] >= 37 && pair[1] <= 38));
  if (!lines.length) return;
  const street = getText(row, 'street_name') || 'Mapped curb';
  const side = getText(row, 'side_of_street'), start = getText(row, 'cross_street_start_name'), end = getText(row, 'cross_street_end_name');
  const block = start && end ? ' · ' + start + ' to ' + end : '';
  return {id, category, name: street + (side ? ' · ' + side + ' side' : '') + block, updated: getText(row, 'data_as_of'), lines};
}

function zoneQuery([west, south, east, north]        ) {
  const polygon = [[west,south],[east,south],[east,north],[west,north],[west,south]].map(point => point.join(' ')).join(',');
  return "select curb_zone_id,cz_primary_curb_policy,street_name,side_of_street,cross_street_start_name,cross_street_end_name,data_as_of,shape where intersects(shape,'POLYGON ((" +
    polygon + "))') and cz_primary_curb_policy in (" + categories.map(s => "'" + s + "'").join(',') + ") order by curb_zone_id limit " + rowLimit;
}

function policyText(row           ) {
  const label = getText(row, 'label').replace(/\s+/g, ' ');
  const days = getText(row, 'days_of_week'), from = getText(row, 'time_of_day_start'), to = getText(row, 'time_of_day_end');
  const timing = [days, from && to ? from + '–' + to : ''].filter(Boolean).join(' · ');
  const description = label || [getText(row, 'policy_category') || 'Curb rule', timing || 'Days or hours not provided'].join(' · ');
  const restriction = [
    present(getText(row, 'vehicle_type')) && 'Vehicle class: ' + getText(row, 'vehicle_type'),
    present(getText(row, 'vehicle_type_except')) && 'Except vehicle class: ' + getText(row, 'vehicle_type_except'),
    present(getText(row, 'designated_period')) && 'See source for designated period: ' + getText(row, 'designated_period'),
  ].filter(Boolean);
  return [description, ...restriction].join(' · ');
}

export function installCurbStaging(
  stage             ,
  view                   ,
  project                                     ,
  redraw            ,
) {
  const overlay = document.createElementNS(svgNS, 'svg');
  overlay.classList.add('sf-curb-geometry');
  overlay.setAttribute('hidden', '');
  stage.append(overlay);
  const panel = document.createElement('section');
  panel.className = 'sf-curb-panel';
  panel.setAttribute('aria-label', 'Curb & Staging');
  panel.hidden = true;
  panel.innerHTML = '<header><strong>Curb &amp; Staging</strong><button type="button" hidden aria-label="Close curb details">×</button></header>' +
    '<p class="sf-curb-key"><span>Loading rules</span><span>No-parking rules</span><span class="sf-sign-key">Temporary signs, by block (dark: starts later)</span></p>' +
    '<p role="status" class="sf-curb-status"></p><p role="status" class="sf-sign-status"></p><div class="sf-curb-detail" hidden></div>' +
    '<p class="sf-curb-note">Typical-week rules. Verify posted signs and staging permissions. Occupancy and temporary changes are unverified. Other restrictions may apply. Temporary signs come from Public Works street space permits, not every temporary sign. A listing does not prove a sign is up.</p>' +
    '<p class="sf-curb-sources"><a>Digital Curb</a> · <a>Zones</a> · <a>All policies</a> · <a>Temporary signs</a></p>';
  panel.querySelectorAll('a').forEach((a, i) => {
    a.href = [source,primary,policies,signSource][i]; a.target = '_blank'; a.rel = 'noopener noreferrer';
  });
  document.body.append(panel);
  const status = panel.querySelector             ('.sf-curb-status') ;
  const signStatus = panel.querySelector             ('.sf-sign-status') ;
  const detail = panel.querySelector             ('.sf-curb-detail') ;
  const close = panel.querySelector('button') ;
  let enabled = false, activeKey = '', revision = '', timer = 0, selected                                ;
  let returnTo                         ; // the keyboard ring, when a segment was opened from it
  let nearBox                         ; // in open sign details, the curbs beside the mark
  let areaRequest                             , ruleRequest                             ;
  let features                                                                                = [];
  let signs                                                                              = [];
  const cache = new Map                                            ();
  const signCache = new Map                                                     ();
  // The sign list on screen, when it was fetched, and the San Francisco date its marks were drawn for.
  let shown                                                       , signTried = 0, signLate = false, pulse = 0;

  function closeDetail(returnFocus = false) {
    ruleRequest?.abort();
    if (returnFocus) (returnTo ?? selected)?.focus();
    returnTo = undefined;
    selected?.parentElement?.classList.remove('sf-curb-selected');
    selected = nearBox = undefined;
    detail.hidden = close.hidden = true;
    detail.replaceChildren();
  }
  close.onclick = () => closeDetail(true);
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') closeDetail(true); });

  function openDetail(name        , hit                    ) {
    closeDetail();
    selected = hit;
    hit.parentElement?.classList.add('sf-curb-selected');
    detail.hidden = close.hidden = false;
    const title = document.createElement('h2');
    title.textContent = name;
    detail.append(title);
  }

  function selectSigns(block           , hit                  ) {
    openDetail(block.name, hit);
    const name = document.createElement('p'), list = document.createElement('ul'), where = document.createElement('p');
    name.textContent = 'Temporary parking signs listed';
    list.append(...block.signs.map(sign => { const li = document.createElement('li'); li.textContent = signText(sign, block); return li; }));
    where.textContent = 'The mark is the middle of the block, not a sign location. Check posted signs.';
    nearBox = document.createElement('div');
    nearBox.className = 'sf-curb-near';
    detail.append(name, list, where, nearBox);
    listCurbs(block);
    return block.name + '. ' + [...list.children].map(li => li.textContent).join('. ') + '. ' + where.textContent;
  }

  // A mark can cover a short curb, and phones give a tap between the two to the mark, so its details offer those curbs as well.
  function listCurbs(block           ) {
    const [x,y] = project(block.lon, block.lat), reach = globalThis.matchMedia?.('(pointer:coarse)').matches ? 26 : 18;
    const beside = features.filter(({zone}) => zone.lines.some(line => line.slice(1).some((b, i) => {
      const [ax,ay] = project(...line[i]), [bx,by] = project(...b), dx = bx - ax, dy = by - ay;
      const t = Math.max(0, Math.min(1, ((x-ax)*dx + (y-ay)*dy) / (dx*dx + dy*dy || 1)));
      return Math.hypot(ax + t*dx - x, ay + t*dy - y) <= reach;
    })));
    if (!beside.length) { nearBox .replaceChildren(); return; }
    const title = document.createElement('p'), names = beside.map(({zone}) => zone.category + ' · ' + zone.name);
    title.textContent = 'Curb rules beside this mark';
    nearBox .replaceChildren(title, ...beside.map(({zone,hit}, i) => {
      const button = document.createElement('button'), same = names.filter(n => n === names[i]).length;
      button.type = 'button';
      button.textContent = names[i] + (same > 1 ? ' (' + names.slice(0, i + 1).filter(n => n === names[i]).length + ' of ' + same + ')' : '');
      button.onclick = () => { const back = returnTo; void select(zone, hit); returnTo = back; close.focus(); };
      return button;
    }));
  }

  // Touch, mouse and Enter open the same details. A drag of the map does not.
  function openWith(hit                    , open            ) {
    hit.classList.add('sf-curb-hit');
    hit.setAttribute('role', 'button');
    // Tab reaches the layer once (sf-mark-keys), not every mark. Touch screen readers still find each one.
    hit.setAttribute('tabindex', '-1');
    let down                   ;
    hit.addEventListener('pointerdown', e => { down = [e.clientX,e.clientY]; });
    hit.addEventListener('click', e => {
      e.stopPropagation();
      if (!down || Math.hypot(e.clientX-down[0],e.clientY-down[1]) <= 10) open();
      down = undefined;
    });
    hit.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeDetail();
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  }

  async function select(zone      , hit                ) {
    openDetail(zone.name, hit);
    const name = document.createElement('p');
    const stamp = /^\d{4}-\d{2}-\d{2}/.exec(zone.updated)?.[0];
    name.textContent = zone.category + (stamp ? ' · Zone record updated ' + new Intl.DateTimeFormat('en-US', {timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric'}).format(Date.parse(stamp)) : '');
    const rules = document.createElement('div');
    rules.setAttribute('aria-live', 'polite');
    rules.textContent = 'Loading published days and hours…';
    detail.append(name, rules);
    const request = new AbortController();
    ruleRequest = request;
    try {
      const records = await rows('wntw-x37e', 'select label,policy_category,days_of_week,time_of_day_start,time_of_day_end,vehicle_type,vehicle_type_except,designated_period where curb_zone_id=' +
        "'" + zone.id + "' order by curb_policy_priority,objectid limit 40", request.signal);
      if (request.signal.aborted) return;
      const unique = [...new Set(records.map(policyText))];
      if (!unique.length) { rules.textContent = 'Rule hours and days were not returned for this curb.'; return; }
      const list = document.createElement('ul');
      list.append(...unique.map(text => { const li = document.createElement('li'); li.textContent = text; return li; }));
      rules.replaceChildren(list);
      if (records.length === 40) rules.append(' Additional policy rows may exist. See All policies.');
    } catch {
      if (!request.signal.aborted) rules.textContent = 'Detailed rules unavailable. Check posted signs and the city source.';
    }
  }

  function render(data             ) {
    // A list that arrives later must not close details opened from the other one.
    if (features.some(({hit}) => hit === selected)) closeDetail();
    features.forEach(({group}) => group.remove());
    const seen = new Set        ();
    features = [];
    for (const row of data) {
      const zone = zoneFrom(row);
      if (!zone || seen.has(zone.id)) continue;
      seen.add(zone.id);
      const group = document.createElementNS(svgNS, 'g');
      group.setAttribute('class', zone.category === 'No Parking' ? 'sf-curb-restriction' : 'sf-curb-loading');
      const line = document.createElementNS(svgNS, 'path'), hit = document.createElementNS(svgNS, 'path');
      hit.setAttribute('aria-label', zone.category + ' · ' + zone.name);
      openWith(hit, () => { void select(zone, hit); });
      group.append(line, hit); overlay.insertBefore(group, signs[0]?.group ?? null); features.push({zone,group,line,hit});
    }
    status.textContent = !features.length ? 'No curb rules listed in this view. Check posted signs.' : data.length >= rowLimit ?
      'Some segments are omitted. Zoom in for more detail.' : 'Tap a segment for published days and hours.';
    const open = signs.find(({hit}) => hit === selected);
    if (open) listCurbs(open.block);
    revision = '';
    redraw();
  }

  function clearSigns() {
    if (signs.some(({hit}) => hit === selected)) closeDetail();
    signs.forEach(({group}) => group.remove());
    signs = [];
  }

  function signLine(text        ) { if (signStatus.textContent !== text) signStatus.textContent = text; }

  function renderSigns(list          , at        ) {
    // Details that are open stay open if their block is still listed.
    const open = signs.find(({hit}) => hit === selected), back = returnTo, focused = !!open && document.activeElement === open.hit;
    signs.forEach(({group}) => group.remove());
    signs = [];
    shown = {list, at, day: signDay(Date.now())};
    const {from, to} = signWindow(Date.now());
    const {blocks, doubtful} = signBlocks(list.signs, from, to);
    for (const block of blocks) {
      const group = document.createElementNS(svgNS, 'g');
      group.setAttribute('class', block.now ? 'sf-sign-mark' : 'sf-sign-mark sf-sign-later');
      const disc = document.createElementNS(svgNS, 'circle'), slash = document.createElementNS(svgNS, 'path'), hit = document.createElementNS(svgNS, 'circle');
      disc.setAttribute('r', '7'); slash.setAttribute('d', 'M-4 -4L4 4'); hit.setAttribute('r', '14');
      hit.setAttribute('aria-label', signName(block));
      openWith(hit, () => { selectSigns(block, hit); });
      group.append(disc, slash, hit); overlay.append(group); signs.push({block, group, hit});
    }
    signLine(signViewText(list, blocks.length, doubtful, to) + (signLate || Date.now() - at > signOld ? signViewAge(at) : ''));
    if (open) {
      const again = signs.find(({block}) => block.key === open.block.key);
      if (again) { selectSigns(again.block, again.hit); returnTo = back; if (focused) again.hit.focus(); } else closeDetail();
    }
    revision = '';
    redraw();
  }
  const signName = (block           ) => 'Temporary signs listed, ' + block.name + (block.now ? '' : ', starting later');

  function resetArea() {
    clearTimeout(timer);
    areaRequest?.abort();
    activeKey = revision = '';
    features = [];
    signs = [];
    shown = undefined;
    overlay.replaceChildren();
    closeDetail();
    signStatus.textContent = '';
  }

  // The menu bar grows and shrinks without the map moving, so follow its size too.
  const toolbar = document.getElementById('caption');
  function placePanel() {
    panel.style.top = Math.ceil((toolbar?.getBoundingClientRect().bottom ?? 90) + 8) + 'px';
  }
  if (toolbar) new ResizeObserver(() => { if (enabled) placePanel(); }).observe(toolbar);

  function position(current      ) {
    if (current.revision === revision) return;
    revision = current.revision;
    placePanel();
    for (const {zone,group,line,hit} of features) {
      const segments = zone.lines.map(points => points.map(([lon,lat]) => project(lon,lat)));
      const projected = segments.flat();
      const visible = !(projected.every(([x]) => x < -5) || projected.every(([x]) => x > innerWidth+5) ||
        projected.every(([,y]) => y < -5) || projected.every(([,y]) => y > innerHeight+5));
      group.style.display = visible ? '' : 'none';
      if (!visible) continue;
      const path = segments.map(points => points.map(([x,y],i) => (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)).join('')).join('');
      line.setAttribute('d', path); hit.setAttribute('d', path);
    }
    for (const sign of signs) {
      const [x,y] = project(sign.block.lon, sign.block.lat);
      const visible = x >= 0 && x <= innerWidth && y >= 0 && y <= innerHeight;
      sign.at = visible ? [x,y] : undefined;
      sign.group.style.display = visible ? '' : 'none';
      if (visible) sign.group.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')');
    }
  }

  // Loaded apart from the curbs, so one list failing never hides the other.
  async function loadSigns(key        , bounds        , abort             ) {
    signTried = Date.now();
    try {
      const list = await fetchSigns(bounds, abort);
      if (abort.aborted || key !== activeKey) return;
      signLate = false;
      signCache.set(key, {until: Date.now() + 120000, list, at: Date.now()});
      if (signCache.size > 12) signCache.delete(signCache.keys().next().value );
      renderSigns(list, Date.now());
    } catch {
      if (abort.aborted || key !== activeKey) return;
      // A list already on screen stays, with the time it was fetched.
      if (shown) { signLate = true; renderSigns(shown.list, shown.at); return; }
      clearSigns();
      signStatus.textContent = signViewFailed;
      redraw();
    }
  }

  // A new San Francisco date redraws the marks at once and asks for the list again. Otherwise it is asked for after half an
  // hour, and after a failure no sooner than ten minutes later.
  function refreshSigns() {
    if (!enabled || !shown || document.hidden) return;
    const now = Date.now(), today = signDay(now);
    if (shown.day !== today || (now - shown.at > signOld && !signStatus.textContent .endsWith(signViewAge(shown.at)))) renderSigns(shown.list, shown.at);
    if (signDay(signTried) === today && (now - shown.at < signAge || now - signTried < signRetry)) return;
    if (!areaRequest || areaRequest.signal.aborted) areaRequest = new AbortController();
    void loadSigns(activeKey, activeKey.split(',').map(Number)          , areaRequest.signal);
  }
  function beat() { pulse = window.setTimeout(() => { refreshSigns(); beat(); }, 60000); }

  // The point on screen nearest the middle of a segment, so a long curb that runs off screen can still be reached.
  function markAt(zone      )                    {
    const points = zone.lines.flatMap(line => line.slice(1).flatMap((b, i) => {
      const [ax,ay] = project(...line[i]), [bx,by] = project(...b);
      const steps = Math.min(40, Math.max(1, Math.ceil(Math.hypot(bx-ax,by-ay) / 24)));
      return Array.from({length: steps + 1}, (_, n)        => [ax + (bx-ax)*n/steps, ay + (by-ay)*n/steps]);
    }));
    const middle = points[points.length >> 1];
    return points.filter(([x,y]) => x >= 0 && x <= innerWidth && y >= 0 && y <= innerHeight)
      .sort((a, b) => Math.hypot(a[0]-middle[0],a[1]-middle[1]) - Math.hypot(b[0]-middle[0],b[1]-middle[1]))[0];
  }
  const markKeys = {
    on: () => enabled && !overlay.hasAttribute('hidden'),
    label: () => 'Curb rules and temporary signs',
    empty: () => [status.textContent, signStatus.textContent].filter(Boolean).join(' ') || 'No curb segments on screen.',
    marks: () => [...features.flatMap(({zone,group,hit}) => {
      const at = group.style.display === 'none' ? undefined : markAt(zone);
      return at ? [{key: zone.id, x: at[0], y: at[1], name: zone.category + ', ' + zone.name + '.', open: () => {
        void select(zone, hit);
        const ring = document.activeElement;
        returnTo = ring instanceof HTMLElement ? ring : undefined;
        return zone.category + ', ' + zone.name + '. Details open.';
      }}] : [];
    }), ...signs.flatMap(({block,hit,at}) => at ? [{key: 'sign ' + block.key, x: at[0], y: at[1], name: signName(block) + '.', open: () => {
      const said = selectSigns(block, hit), ring = document.activeElement;
      returnTo = ring instanceof HTMLElement ? ring : undefined;
      return said;
    }}] : [])],
    close: () => { const open = !detail.hidden; closeDetail(); return open; },
  };

  return {
    markKeys,
    set(on         ) {
      if (enabled === on) return;
      enabled = on;
      panel.hidden = !on;
      clearTimeout(pulse);
      if (on) beat(); else { overlay.setAttribute('hidden',''); resetArea(); }
      redraw();
    },
    draw() {
      if (!enabled) return;
      const current = view();
      if (!current) {
        if (activeKey) resetArea();
        overlay.setAttribute('hidden','');
        placePanel();
        status.textContent = 'Choose Top-down and zoom to a few blocks.';
        return;
      }
      overlay.removeAttribute('hidden');
      position(current);
      const key = current.bounds.join(',');
      if (key === activeKey) { refreshSigns(); return; }
      shown = undefined; signLate = false; signTried = Date.now();
      clearTimeout(timer); areaRequest?.abort();
      activeKey = key;
      const saved = cache.get(key);
      const savedSigns = signCache.get(key), curbsReady = saved && saved.until > Date.now(), signsReady = savedSigns && savedSigns.until > Date.now();
      if (curbsReady) render(saved.data); else status.textContent = 'Loading mapped curb segments…';
      if (signsReady) renderSigns(savedSigns.list, savedSigns.at); else signLine('Loading temporary signs…');
      if (curbsReady && signsReady) return;
      timer = window.setTimeout(async () => {
        const request = new AbortController();
        areaRequest = request;
        if (!signsReady) void loadSigns(key, current.bounds, request.signal);
        if (curbsReady) return;
        try {
          const data = await rows('atn5-adnf', zoneQuery(current.bounds), request.signal);
          if (request.signal.aborted || key !== activeKey) return;
          cache.set(key, {until: Date.now() + 120000, data});
          if (cache.size > 12) cache.delete(cache.keys().next().value );
          render(data);
        } catch {
          if (request.signal.aborted || key !== activeKey) return;
          render([]);
          status.textContent = 'Curb records unavailable. Move the map or toggle the layer to retry.';
        }
      }, 340);
    },
  };
}
