const source = 'https://www.sfmta.com/digital-curb';
const primary = 'https://data.sf.gov/d/atn5-adnf';
const policies = 'https://data.sf.gov/d/wntw-x37e';
const categories = ['Commercial Loading', 'General/Passenger Loading', 'No Parking']         ;






const svgNS = 'http://www.w3.org/2000/svg';
const uuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i;
const rowLimit = 600;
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
    '<p class="sf-curb-key"><span>Loading rules</span><span>No-parking rules</span></p>' +
    '<p role="status" class="sf-curb-status"></p><div class="sf-curb-detail" hidden></div>' +
    '<p class="sf-curb-note">Typical-week rules. Verify posted signs and staging permissions. Occupancy and temporary changes are unverified. Other restrictions may apply.</p>' +
    '<p class="sf-curb-sources"><a>Digital Curb</a> · <a>Zones</a> · <a>All policies</a></p>';
  panel.querySelectorAll('a').forEach((a, i) => {
    a.href = [source,primary,policies][i]; a.target = '_blank'; a.rel = 'noopener noreferrer';
  });
  document.body.append(panel);
  const status = panel.querySelector             ('.sf-curb-status') ;
  const detail = panel.querySelector             ('.sf-curb-detail') ;
  const close = panel.querySelector('button') ;
  let enabled = false, activeKey = '', revision = '', timer = 0, selected                            ;
  let returnTo                         ; // the keyboard ring, when a segment was opened from it
  let areaRequest                             , ruleRequest                             ;
  let features                                                                                = [];
  const cache = new Map                                            ();

  function closeDetail(returnFocus = false) {
    ruleRequest?.abort();
    if (returnFocus) (returnTo ?? selected)?.focus();
    returnTo = undefined;
    selected?.parentElement?.classList.remove('sf-curb-selected');
    selected = undefined;
    detail.hidden = close.hidden = true;
    detail.replaceChildren();
  }
  close.onclick = () => closeDetail(true);
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') closeDetail(true); });

  async function select(zone      , hit                ) {
    closeDetail();
    selected = hit;
    hit.parentElement?.classList.add('sf-curb-selected');
    detail.hidden = close.hidden = false;
    const title = document.createElement('h2');
    title.textContent = zone.name;
    const name = document.createElement('p');
    const stamp = /^\d{4}-\d{2}-\d{2}/.exec(zone.updated)?.[0];
    name.textContent = zone.category + (stamp ? ' · Zone record updated ' + new Intl.DateTimeFormat('en-US', {timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric'}).format(Date.parse(stamp)) : '');
    const rules = document.createElement('div');
    rules.setAttribute('aria-live', 'polite');
    rules.textContent = 'Loading published days and hours…';
    detail.append(title, name, rules);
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
    overlay.replaceChildren();
    closeDetail();
    const seen = new Set        ();
    features = [];
    for (const row of data) {
      const zone = zoneFrom(row);
      if (!zone || seen.has(zone.id)) continue;
      seen.add(zone.id);
      const group = document.createElementNS(svgNS, 'g');
      group.setAttribute('class', zone.category === 'No Parking' ? 'sf-curb-restriction' : 'sf-curb-loading');
      const line = document.createElementNS(svgNS, 'path'), hit = document.createElementNS(svgNS, 'path');
      hit.classList.add('sf-curb-hit');
      hit.setAttribute('role', 'button');
      hit.setAttribute('aria-label', zone.category + ' · ' + zone.name);
      // Tab reaches the layer once (sf-mark-keys), not every segment. Touch screen readers still find each one.
      hit.setAttribute('tabindex', '-1');
      let down                   ;
      hit.addEventListener('pointerdown', e => { down = [e.clientX,e.clientY]; });
      hit.addEventListener('click', e => {
        e.stopPropagation();
        if (!down || Math.hypot(e.clientX-down[0],e.clientY-down[1]) <= 10) void select(zone,hit);
        down = undefined;
      });
      hit.addEventListener('keydown', e => {
        if (e.key === 'Escape') closeDetail();
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); void select(zone,hit); }
      });
      group.append(line, hit); overlay.append(group); features.push({zone,group,line,hit});
    }
    status.textContent = !features.length ? 'No curb rules listed in this view. Check posted signs.' : data.length >= rowLimit ?
      'Some segments are omitted. Zoom in for more detail.' : 'Tap a segment for published days and hours.';
    revision = '';
    redraw();
  }

  function resetArea() {
    clearTimeout(timer);
    areaRequest?.abort();
    activeKey = revision = '';
    features = [];
    overlay.replaceChildren();
    closeDetail();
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
  }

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
    label: () => 'Curb rule segments',
    empty: () => status.textContent || 'No curb segments on screen.',
    marks: () => features.flatMap(({zone,group,hit}) => {
      const at = group.style.display === 'none' ? undefined : markAt(zone);
      return at ? [{key: zone.id, x: at[0], y: at[1], name: zone.category + ', ' + zone.name + '.', open: () => {
        void select(zone, hit);
        const ring = document.activeElement;
        returnTo = ring instanceof HTMLElement ? ring : undefined;
        return zone.category + ', ' + zone.name + '. Details open.';
      }}] : [];
    }),
    close: () => { const open = !detail.hidden; closeDetail(); return open; },
  };

  return {
    markKeys,
    set(on         ) {
      if (enabled === on) return;
      enabled = on;
      panel.hidden = !on;
      if (!on) { overlay.setAttribute('hidden',''); resetArea(); }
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
      if (key === activeKey) return;
      clearTimeout(timer); areaRequest?.abort();
      activeKey = key;
      const saved = cache.get(key);
      if (saved && saved.until > Date.now()) { render(saved.data); return; }
      status.textContent = 'Loading mapped curb segments…';
      timer = window.setTimeout(async () => {
        const request = new AbortController();
        areaRequest = request;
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
