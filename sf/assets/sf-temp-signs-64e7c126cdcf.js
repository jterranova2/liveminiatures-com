/** Temporary parking signs listed with SF Public Works street space permits (DataSF sftu-nd43).
 *  A listing is not proof that a sign is up. The point is the middle of the block, not the sign. */
export const signSource = 'https://data.sf.gov/d/sftu-nd43';
const signDays = 14, signRadius = 150;
const rowLimit = 500, cityLimit = 2000;
// Listings longer than this are counted, not shown.
const longestDays = 366;








const text = (x         ) => typeof x === 'string' ? x.replace(/\s+/g, ' ').trim().slice(0, 200) : '';
const dayMs = 864e5;
const parts = new Intl.DateTimeFormat('en-CA', {timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit'});
/** The date in San Francisco. */
export const signDay = (ms        ) => {
  const p = Object.fromEntries(parts.formatToParts(ms).map(i => [i.type, i.value]));
  return p.year + '-' + p.month + '-' + p.day;
};
/** Today in San Francisco and the last day shown. */
export const signWindow = (now        ) => ({from: signDay(now), to: addDays(signDay(now), signDays)});
const addDays = (d        , n        ) => new Date(Date.parse(d + 'T00:00:00Z') + n * dayMs).toISOString().slice(0, 10);
const dayName = new Intl.DateTimeFormat('en-US', {timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric'});
const nice = (d        ) => dayName.format(Date.parse(d));
const dates = (s      ) => s.start === s.end ? nice(s.start) : nice(s.start) + ' to ' + nice(s.end);

/** The list writes dates as text, 12/28/2026. Returns 2026-12-28, or '' if that is not a real day. */
export function listedDay(value         ) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text(value));
  if (!m) return '';
  const iso = m[3] + '-' + m[1] + '-' + m[2], ms = Date.parse(iso + 'T00:00:00Z');
  return Number.isFinite(ms) && new Date(ms).toISOString().slice(0, 10) === iso ? iso : '';
}
const stamp = (value         ) => {
  const d = /^\d{4}-\d{2}-\d{2}/.exec(text(value))?.[0] ?? '';
  return Number.isFinite(Date.parse(d)) ? d : '';
};
const minutes = (value         ) => {
  const m = /^(\d{1,2}):(\d{2})$/.exec(text(value));
  return m && +m[1] < 24 && +m[2] < 60 ? +m[1] * 60 + +m[2] : NaN;
};
const clock = (min        ) => (Math.floor(min / 60) % 12 || 12) + (min % 60 ? ':' + String(min % 60).padStart(2, '0') : '') + (min < 720 ? ' AM' : ' PM');

/** "7AM - 4PM - Mon - Sat" as "7 AM to 4 PM, Mon to Sat". Other shapes read as not listed. */
export function listedHours(row     ) {
  const note = text(row.notes);
  const m = /^(?:(ANYTIME)|(\d{1,2}(?::\d{2})?) ?([AP]M) - (\d{1,2}(?::\d{2})?) ?([AP]M)) - (.+)$/i.exec(note);
  const from = minutes(row.starttime), to = minutes(row.endtime);
  const time = m ? m[1] ? 'Any time' : m[2] + ' ' + m[3].toUpperCase() + ' to ' + m[4] + ' ' + m[5].toUpperCase() :
    Number.isFinite(from) && Number.isFinite(to) ? clock(from) + ' to ' + clock(to) : '';
  const d = '(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)', raw = m?.[6] ?? '';
  const range = new RegExp('^(' + d + ') - (' + d + ')$').exec(raw), open = new RegExp('^(' + d + ') -$').exec(raw);
  const only = new RegExp('^(' + d + ') Only$', 'i').exec(raw), list = new RegExp('^' + d + '(?:,' + d + ')*$').test(raw);
  const days = range ? range[1] === range[2] ? range[1] : range[1] === 'Mon' && range[2] === 'Sun' ? 'every day' : range[1] + ' to ' + range[2] :
    open ? 'from ' + open[1] + ', last day not listed' : only ? only[1] + ' only' :
    list ? new Set(raw.split(',')).size === 7 ? 'every day' : raw.split(',').join(', ') : 'days not listed';
  return time ? time + ', ' + days : 'hours not listed';
}

/** One spelling for a street in both city lists: 03RD ST and 3rd St. */
const streetKey = (s        ) => text(s).toUpperCase().replace(/\./g, '').replace(/\b0+(\d+(?:ST|ND|RD|TH)\b)/g, '$1');
// 03RD ST as 3rd St, MCALLISTER as McAllister.
const streetName = (s        ) => s.replace(/\b0(\d(?:ST|ND|RD|TH)\b)/gi, '$1').toLowerCase()
  .replace(/(^|[\s/])([a-z])/g, (_, gap        , c        ) => gap + c.toUpperCase())
  .replace(/\bMc([a-z])/g, (_, c        ) => 'Mc' + c.toUpperCase());
// Permit numbers in the shapes the city uses: 1689962, 26TOC-01234, TC# 1686834.
const isPermit = (s        ) => /^[A-Z0-9# -]{1,20}$/i.test(s) && !/[A-Z]{4}/i.test(s) &&
  s.replace(/\D/g, '').length > 3 && ![10, 11].includes(s.replace(/\D/g, '').length);
const inCity = (lat        , lon        ) => lat > 37.70 && lat < 37.84 && lon > -122.53 && lon < -122.35;

function signFrom(row     )                   {
  if (!row || typeof row !== 'object') return;
  const id = text(row.signid), lat = Number(row.latitude), lon = Number(row.longitude);
  const start = listedDay(row.startdate), end = listedDay(row.enddate);
  if (!/^\d{1,10}$/.test(id) || !inCity(lat, lon) || !start || !end || end < start) return;
  // "CAPP ST: 26TH ST to CESAR CHAVEZ ST \ MISSION ST (1100 - 1199) -- WEST --"
  const place = /^([^:]+): (.+?)(?: \((\d+) - (\d+)\))?(?: -- [A-Z]+ --)?$/.exec(text(row.location_1));
  const street = place ? streetName(place[1]) : '';
  const cross = place ? streetName(place[2].replace(/ \\ /g, ' / ')).replace(/ To /, ' to ') : '';
  const count = Number(row.numberofsigns), feet = Number(row.streetfrontagefeet);
  const permit = text(row.permitnumber).replace(/[,\s]+$/, '');
  const from = minutes(row.starttime), to = minutes(row.endtime);
  return {id, lat, lon, street, block: cross + (place?.[3] ? (cross ? ' ' : '') + '(' + place[3] + ' to ' + place[4] + ')' : ''), start, end,
    // Overnight hours run into the morning after the last listed date.
    until: to <= from ? addDays(end, 1) : end,
    hours: listedHours(row), way: place ? streetKey(place[1]) : '', low: Number(place?.[3] ?? NaN), high: Number(place?.[4] ?? NaN), side: ({E: 'east', S: 'south', W: 'west'}                          )[text(row.sideofstreet)] ?? '',
    signs: Number.isInteger(count) && count > 0 ? count : 0, feet: feet > 0 ? feet : 0,
    posted: stamp(row.datetimeposted), updated: stamp(row.updatedon),
    permit: isPermit(permit) ? permit : '',
    doubtful: Date.parse(end) - Date.parse(start) > longestDays * dayMs};
}

/** One entry for each sign on each block. The city list repeats some rows. */
export function signsFrom(rows       , limit = Infinity)           {
  const seen = new Map              ();
  let unusable = 0;
  for (const row of rows) {
    const sign = signFrom(row);
    if (sign) seen.set([sign.id, signPlace(sign), sign.lat, sign.lon, sign.start, sign.end, sign.hours].join('|'), sign); else unusable++;
  }
  return {signs: [...seen.values()], cut: rows.length >= limit, unusable};
}

const signPlace = (s      ) => (s.street || 'Street not listed') + (s.block ? ', ' + s.block : '');
/** Signs share one point for each block, so a block is one mark. Now and then two blocks have the same point: that is one mark with
 *  both names, or with `apart` two entries. Very long listings are counted, not drawn. */
export function signBlocks(signs        , from        , to        , apart = false)                                          {
  const blocks = new Map                   ();
  let doubtful = 0;
  for (const s of signs) {
    if (s.start > to || s.until < from) continue;
    if (s.doubtful) { doubtful++; continue; }
    const name = signPlace(s), key = s.lat + ',' + s.lon + (apart ? ',' + name : '');
    let block = blocks.get(key);
    if (!block) blocks.set(key, block = {key, lat: s.lat, lon: s.lon, now: false, name, signs: []});
    if (block.signs.every(o => signPlace(o) !== name) && block.signs.length) block.name += ' and ' + name;
    block.signs.push(s);
    block.now ||= s.start <= from;
  }
  for (const b of blocks.values()) b.signs.sort((a, c) => a.start < c.start ? -1 : a.start > c.start ? 1 : +a.id - +c.id);
  return {blocks: [...blocks.values()], doubtful};
}

const fields = 'signid,startdate,enddate,starttime,endtime,notes,location_1,sideofstreet,numberofsigns,' +
  'streetfrontagefeet,datetimeposted,updatedon,permitnumber,latitude,longitude';
/** Dates are text in this list, so the page sorts out which days apply. Newest first, so a cut drops the oldest. */
export function signQuery(bounds         ) {
  const [w, s, e, n] = (bounds ?? []).map(x => x.toFixed(3));
  return 'select ' + fields + (bounds ? ` where latitude between ${s} and ${n} and longitude between ${w} and ${e}` : '') +
    ' order by signid desc limit ' + (bounds ? rowLimit : cityLimit);
}
/** With bounds, the area on screen. Without, the whole city, so a stop's location is never sent. */
export async function fetchSigns(bounds         , abort              )                    {
  const timeout = AbortSignal.timeout(12000);
  const res = await fetch('https://data.sf.gov/resource/sftu-nd43.json?' + new URLSearchParams({$query: signQuery(bounds)}), {
    credentials: 'omit', referrerPolicy: 'no-referrer', signal: abort ? AbortSignal.any([abort, timeout]) : timeout,
  });
  if (!res.ok) throw Error('Sign list unavailable');
  const raw = await res.json();
  if (!Array.isArray(raw)) throw Error('Unexpected sign list');
  const list = signsFrom(raw, bounds ? rowLimit : cityLimit);
  if (raw.length && !list.signs.length) throw Error('No usable sign records');
  return list;
}

const plural = (n        , one        , many        ) => n + ' ' + (n === 1 ? one : many);
const leftOut = (doubtful        , unusable        ) =>
  (doubtful ? ' ' + plural(doubtful, 'listing has unusually long dates, so it is', 'listings have unusually long dates, so they are') + ' not shown.' : '') +
  (unusable ? ' ' + plural(unusable, 'listing', 'listings') + ' could not be read.' : '');
/** Added under the curb status when the list on screen is not a recent one. */
export const signViewAge = (fetched        ) => ' This list was fetched ' + new Date(fetched).toLocaleString('en-US', {timeZone: 'America/Los_Angeles',
  month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit'}) + ' PT, so newer listings are not shown.';
/** The line under the curb status. */
export function signViewText(list          , blocks        , doubtful        , to        ) {
  return (list.cut ? 'The sign list is cut off here, so some are missing. Zoom in. ' : '') +
    (blocks ? 'Temporary signs listed on ' + plural(blocks, 'block', 'blocks') + ' in this view through ' + nice(to) + '. Tap a round mark.' :
      'No temporary signs listed in this view through ' + nice(to) + '. Check posted signs.') + leftOut(doubtful, list.unusable);
}
export const signViewFailed = 'Temporary sign list unavailable, so none were checked. Move the map or toggle the layer to retry.';

/** One listing in the open details, named when its mark stands for more than one block. */
export function signText(s      , block            ) {
  return [block && block.name !== signPlace(s) ? signPlace(s) : '', dates(s), s.hours, s.signs ? plural(s.signs, 'sign', 'signs') + (s.feet ? ' for ' + s.feet + ' ft' : '') : s.feet ? s.feet + ' ft' : '',
    s.side ? s.side + ' side' : '',
    s.posted ? 'posting date listed: ' + nice(s.posted) : 'no posting date listed',
    s.permit ? 'permit ' + s.permit : '', s.updated ? 'listing updated ' + nice(s.updated) : ''].filter(Boolean).join(' · ');
}


/** Listings whose dates include this day, on the stop's own block or with the middle of the block within 150 m.
 *  Own block: the address has the listing's street name and a house number in its range. All of it is worked out here. */
export function nearbySigns(signs        , lat        , lon        , day        , address = '')              {
  const [, house, way] = /^(\d+)[A-Z]? ([^,#]+)/.exec(text(address).toUpperCase()) ?? [], key = streetKey(way ?? '');
  const own = (s      ) => !!key && s.way === key && +house >= s.low && +house <= s.high;
  const meters = (p                            ) => Math.hypot((p.lat - lat) * 110540, (p.lon - lon) * 111320 * Math.cos(lat * Math.PI / 180));
  const {blocks, doubtful} = signBlocks(signs.filter(s => own(s) || meters(s) <= signRadius), day, day, true);
  return {blocks: blocks.map(b => ({...b, meters: meters(b), own: b.signs.some(own)})).sort((a, b) => +b.own - +a.own || a.meters - b.meters), doubtful};
}
/** The sign line for one stop in Check Stops. No list means the feed failed. */
export function signStopText(list                 , near             ) {
  if (!list) return 'Temporary signs: list unavailable, not checked. Check posted signs.';
  const missing = list.cut ? ' The city list was cut off, so some are missing.' : '';
  const b = near.blocks[0];
  if (!b) return 'Temporary signs: no listing for this day matched this address, or a block with its middle within ' + signRadius + ' m. Signs farther along may be missed.' + leftOut(near.doubtful, 0) + missing + ' Check posted signs.';
  const s = b.signs[0], more = b.signs.length - 1;
  return 'Temporary signs listed on ' + plural(near.blocks.length, 'block', 'blocks') + ' nearby. ' + (b.own ? 'This stop\'s block: ' : 'Nearest: ') + b.name + ' · ~' +
    Math.round(b.meters / 10) * 10 + ' m to mid-block · ' + dates(s) + ' · ' + s.hours + '.' +
    (more ? ' ' + plural(more, 'more listing', 'more listings') + ' on that block.' : '') + leftOut(near.doubtful, 0) + missing + ' Check posted signs.';
}
