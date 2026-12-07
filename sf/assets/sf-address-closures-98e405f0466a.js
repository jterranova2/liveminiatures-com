
/** DataSF SFMTA permitted restrictions, not live road conditions. No address is sent. */
export const closureSource = 'https://data.sf.gov/d/8x25-yybr';
const horizon = 24 * 3600_000, limit = 2000, radius = 250;
                               // lon, lat





const clean = (s         ) => typeof s === 'string' && !/^(undefined|null|unknown|n\/?a)$/i.test(s.trim()) ? s.trim().slice(0,110) : '';
const utc = (s         ) => Date.parse(s ? s + (/[zZ]|[+-]\d\d:\d\d$/.test(s) ? '' : 'Z') : '');
function line(value         )                 {
  if (!Array.isArray(value) || value.length < 2 || !value.every(x => Array.isArray(x) &&
    Number.isFinite(x[0]) && Number.isFinite(x[1]) && Math.abs(x[0]) <= 180 && Math.abs(x[1]) <= 90)) return null;
  return value           ;
}
export function normalizeClosures(rows       )            {
  return rows.flatMap(row => {
    if (!row || typeof row !== 'object') return [];
    const start = utc(row.start_utc), end = utc(row.end_utc);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return [];
    const geom = row.shape?.coordinates;
    const lines = (row.shape?.type === 'MultiLineString' && Array.isArray(geom) ? geom : [geom])
      .map(line).filter((l)               => l !== null);
    if (!lines.length) return [];
    return [{ start, end, street: clean(row.street), from: clean(row.from_st), to: clean(row.to_st),
      impact: clean(row.veh_imp), direction: clean(row.direction), kind: clean(row.type), lines }];
  });
}
export function nearbyClosures(rows           , lat        , lon        , now        , until = now + horizon) {
  const xscale = 111320 * Math.cos(lat * Math.PI / 180), yscale = 110540;
  const matches = new Map                                      ();
  for (const row of rows) {
    if (row.end <= now || row.start >= until) continue;
    let meters = Infinity;
    for (const path of row.lines) for (let i = 1; i < path.length; i++) {
      const a = path[i - 1], b = path[i];
      const ax = (a[0] - lon) * xscale, ay = (a[1] - lat) * yscale;
      const dx = (b[0] - a[0]) * xscale, dy = (b[1] - a[1]) * yscale;
      const k = Math.min(1, Math.max(0, -(ax * dx + ay * dy) / (dx * dx + dy * dy || 1)));
      meters = Math.min(meters, Math.hypot(ax + k * dx, ay + k * dy));
    }
    if (meters > radius) continue;
    const key = [row.street, row.from, row.to, row.start, row.end, row.impact, row.direction,
      row.street ? '' : JSON.stringify(row.lines)].join('|');
    if ((matches.get(key)?.meters ?? Infinity) > meters) matches.set(key, { ...row, meters });
  }
  return [...matches.values()].sort((a,b) => +(a.start > now) - +(b.start > now) || a.meters - b.meters || a.start - b.start);
}
export async function shiftClosures(from       ,to       ){
  const iso=(n       )=>new Date(n).toISOString().slice(0,19);
  const params=new URLSearchParams({
    $select:'street,from_st,to_st,veh_imp,direction,start_utc,end_utc,type,shape',
    $where:`end_utc > '${iso(from)}' AND start_utc < '${iso(to)}'`,
    $order:'start_utc,objectid',$limit:String(limit),
  });
  const response=await fetch('https://data.sf.gov/resource/8x25-yybr.json?'+params,{signal:AbortSignal.timeout(9000),credentials:'omit',referrerPolicy:'no-referrer'});
  if(!response.ok)throw Error('Closure feed unavailable');
  const raw=await response.json();
  if(!Array.isArray(raw))throw Error('Unexpected closure data');
  const rows=normalizeClosures(raw);
  if(raw.length&&!rows.length)throw Error('No usable closure geometry');
  return {rows,partial:raw.length>=limit||rows.length!==raw.length};
}
let cache                  , pending                           , triedAt = 0;
async function cityClosures() {
  const now = Date.now();
  if (cache && now - cache.fetched < 10 * 60_000) return cache;
  if (pending) return pending;
  if (triedAt && now - triedAt < 60_000) throw Error('Retry shortly');
  triedAt = now;
  const iso = (n        ) => new Date(n).toISOString().slice(0,19);
  const params = new URLSearchParams({
    $select: 'street,from_st,to_st,veh_imp,direction,start_utc,end_utc,type,shape',
    $where: `end_utc > '${iso(now)}' AND start_utc <= '${iso(now + horizon)}'`,
    $order: 'start_utc,objectid', $limit: String(limit),
  });
  const abort = new AbortController(), timeout = setTimeout(() => abort.abort(), 9000);
  pending = fetch('https://data.sf.gov/resource/8x25-yybr.json?' + params, {signal:abort.signal, credentials:'omit', referrerPolicy:'no-referrer'})
    .then(r => { if(!r.ok) throw Error('Closure feed unavailable'); return r.json(); })
    .then(rows => {
      if(!Array.isArray(rows))throw Error('Unexpected closure data');
      const normalized = normalizeClosures(rows);
      if (rows.length && !normalized.length) throw Error('No usable closure geometries');
      return cache = { fetched: now, truncated: rows.length >= limit || normalized.length !== rows.length, rows: normalized };
    }).finally(() => {clearTimeout(timeout); pending = undefined;});
  return pending;
}
const time = new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles', month:'short',day:'numeric',hour:'numeric',minute:'2-digit'});
const impactLabels                        = { 'all-lanes-closed':'All lanes closed', 'some-lanes-closed':'Some lanes closed' };
export function installAddressClosures(host             ) {
  const panel = document.createElement('details'); panel.className = 'sf-address-closures'; panel.hidden = true;
  const summary = document.createElement('summary');
  const results = document.createElement('ul'); results.hidden = true;
  const caveat = document.createElement('p');
  const source = document.createElement('a');
  source.href = closureSource; source.target = '_blank'; source.rel = 'noopener noreferrer'; source.textContent = 'DataSF / SFMTA';
  const live = document.createElement('span'); live.className = 'sf-closure-announcer'; live.setAttribute('role','status');
  caveat.append(source, '. Covers SFMTA permits only. No listing does not mean the road is clear.');
  panel.append(summary, results, caveat, live); host.append(panel);
  let request = 0;
  const label = (s        ) => { summary.textContent = s; live.textContent = s; };
  return {
    clear() { ++request; panel.hidden = true; panel.open = false; },
    show(lat        , lon        ) {
      const id = ++request;
      panel.open = false; panel.hidden = false;
      results.replaceChildren(); results.hidden = true;
      label('Nearby closures: checking…');
      void cityClosures().then(data => {
        if(id !== request) return;
        const now = Date.now(), all = nearbyClosures(data.rows, lat, lon, now);
        label(all.length ? `Nearby closures: ${data.truncated ? 'at least ' : ''}${all.length} within 250 m` :
          data.truncated ? 'Nearby closures: incomplete data' : 'No SFMTA closures listed within 250 m');
        results.hidden = !all.length;
        for (const row of all.slice(0,3)) {
          const li = document.createElement('li'), title = document.createElement('strong');
          const desc = document.createElement('span'), hours = document.createElement('span');
          title.textContent = (row.street || 'Unnamed street') + (row.from && row.to ? ` · ${row.from} to ${row.to}` : '');
          const reported = Object.hasOwn(impactLabels,row.impact) ? impactLabels[row.impact] : row.impact.replace(/-/g,' ') || 'Lane impact not specified';
          desc.textContent = `${row.start <= now ? 'Scheduled now' : 'Scheduled'} · ${reported}${row.direction ? ' · ' + row.direction : ''} · ~${Math.round(row.meters/10)*10} m away`;
          hours.textContent = `${time.format(row.start)} to ${time.format(row.end)} PT`;
          li.append(title,desc,hours); results.append(li);
        }
        const extra = all.length > 3 ? ' Showing the three most relevant segments.' : '';
        caveat.replaceChildren(source, '. Now and next 24 hours; checked '+time.format(data.fetched)+' PT.'+extra+' Covers SFMTA permits only. Verify on-site conditions.');
      }).catch(() => {
        if(id !== request) return;
        label('Nearby closures: city feed unavailable');
        caveat.replaceChildren(source,'. Could not check the city list. Verify on-site conditions.');
      });
    },
  };
}
