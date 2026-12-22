/* Bake the recorded ships for the port's small model on the homepage stand.
   Reads port/data/ships.json (the map's own recording: NOAA / US Coast Guard AIS, public domain; never changed here) and
   writes assets/mini-port-ships-<hash>.json: only ships that come inside the model's box, only the stretches near it, and
   only size, kind and track. No names, numbers, call signs or carriers.
     node tools/mini/bake-ships.mjs        then put the new name in data-ships on the port tile in index.html
   The ships are drawn a little larger than life so they read from across the room (WIDE, LONG, BOAT below), so a ship at a
   pier is slid off it by the few metres its drawn hull needs to lie in the water. The end of the run checks that.
   Format: {day, source, kinds, ships: [[kind, drawn length, drawn beam, track, track...]]}; a track is a flat run of
   seconds from midnight UTC, x, y (metres), heading (degrees): the first four as they are, the rest as steps from the
   point before. Points the ship would pass within 5 m and 4 degrees of anyway are left out. */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
const root = new URL('../../', import.meta.url), read = p => JSON.parse(readFileSync(new URL(p, root), 'utf8'));
const rec = read('port/data/ships.json'), mini = read(process.argv[2] || 'assets/mini-port-ff6d3118.json');
const [X0, Y0, X1, Y1] = mini.box, OFF = 5, TURN = 4, LONG = 1.1, WIDE = 1.5, BOAT = [70, 28];
const map = read('port/data/map.json');
const inside = (x, y, r) => { let c = false; for (let i = 0, j = r.length - 2; i < r.length; j = i, i += 2) if (r[i + 1] > y !== r[j + 1] > y && x < (r[j] - r[i]) * (y - r[i + 1]) / (r[j + 1] - r[i + 1]) + r[i]) c = !c; return c; };
const seas = map.water.map(p => p[0]).filter(r => r.length > 40), isles = (map.islands || []).map(r => Array.isArray(r[0]) ? r[0] : r);
/* open water, or off the model, where it doesn't matter */
const wet = (x, y) => x < X0 || x > X1 || y < Y0 || y > Y1 || (seas.some(r => inside(x, y, r)) && !isles.some(r => inside(x, y, r)));
/* how many of 18 points round a drawn hull are on land */
const HULL = [-.5, -.375, -.25, -.125, 0, .125, .25, .36, .46].flatMap(v => [[-.5, v], [.5, v]]);
const aground = (x, y, h, l, w) => { const a = h * Math.PI / 180, s = Math.sin(a), c = Math.cos(a); return HULL.reduce((n, [u, v]) => n + !wet(x + u * w * c + v * l * s, y - u * w * s + v * l * c), 0); };
/* the nearest spot, at most 60 m off, where the drawn hull lies clear of land (or as clear as it gets) */
const spots = []; for (let u = -60; u <= 60; u += 2) for (let v = -60; v <= 60; v += 4) if (Math.hypot(u, v) <= 60) spots.push([u, v, Math.hypot(u, v)]);
spots.sort((a, b) => a[2] - b[2]);
const seen = new Map();
function clear([t, x, y, h], l, w) {
  const key = [x, y, h, l, w].join();
  if (!seen.has(key)) {
    let best = [aground(x, y, h, l, w), x, y, 0];
    if (best[0]) { const a = h * Math.PI / 180, s = Math.sin(a), c = Math.cos(a);
      for (const [u, v, far] of spots) { const X = Math.round(x + u * c + v * s), Y = Math.round(y - u * s + v * c), n = aground(X, Y, h, l, w); if (n < best[0]) best = [n, X, Y, far]; if (!n) break; } }
    seen.set(key, best);
  }
  const b = seen.get(key); return [t, b[1], b[2], h];
}
const kinds = [], kindOf = k => (kinds.includes(k) || kinds.push(k), kinds.indexOf(k));
const turn = (a, b) => ((b - a + 540) % 360) - 180;

/* does the straight run from p to q touch the box, grown by r on every side? */
function near(p, q, r) {
  let a = 0, b = 1;
  for (const [s, d, lo, hi] of [[p[1], q[1] - p[1], X0 - r, X1 + r], [p[2], q[2] - p[2], Y0 - r, Y1 + r]]) {
    if (!d) { if (s < lo || s > hi) return false; continue; }
    const u = (lo - s) / d, v = (hi - s) / d;
    a = Math.max(a, Math.min(u, v)); b = Math.min(b, Math.max(u, v));
  }
  return a <= b;
}
/* leave out points on the way from one kept point to the next, judged where the ship would be at that moment */
function thin(p) {
  const keep = new Set([0, p.length - 1]);
  (function cut(i, j) {
    let far = 1, at = -1;
    for (let n = i + 1; n < j; n++) {
      const k = (p[n][0] - p[i][0]) / (p[j][0] - p[i][0] || 1);
      const off = Math.hypot(p[i][1] + (p[j][1] - p[i][1]) * k - p[n][1], p[i][2] + (p[j][2] - p[i][2]) * k - p[n][2]) / OFF;
      const err = Math.max(off, Math.abs(turn(p[i][3] + turn(p[i][3], p[j][3]) * k, p[n][3])) / TURN);
      if (err > far) { far = err; at = n; }
    }
    if (at > 0) { keep.add(at); cut(i, at); cut(at, j); }
  })(0, p.length - 1);
  return p.filter((_, i) => keep.has(i));
}
/* where the straight run between two cleared points still brushes land, add the spot between them, cleared too */
function round(run, l, w) {
  for (let pass = 0; pass < 5; pass++) {
    const out = [run[0]];
    let more = false;
    for (let i = 1; i < run.length; i++) {
      const p = run[i - 1], q = run[i], dt = q[0] - p[0], n = Math.max(2, Math.ceil(dt / 15));
      let worst = 0, mid = null;
      for (let j = 1; j < n; j++) { const k = j / n, m = [Math.round(p[0] + dt * k), Math.round(p[1] + (q[1] - p[1]) * k), Math.round(p[2] + (q[2] - p[2]) * k), Math.round(p[3] + turn(p[3], q[3]) * k)], a = aground(m[1], m[2], m[3], l, w); if (a > worst) { worst = a; mid = m; } }
      if (mid && dt > 20) { const c = clear(mid, l, w); if (c[1] !== mid[1] || c[2] !== mid[2]) { out.push(c); more = true; } }
      out.push(q);
    }
    run = out;
    if (!more) break;
  }
  return run;
}

const ships = [];
let was = 0, now = 0;
for (const s of rec.ships) {
  const boat = s.kind === 'tug' && s.len < 100, [l, w] = boat ? BOAT : [s.len * LONG, (s.w || s.len / 7) * WIDE].map(Math.round);
  const r = l / 2 + 20, tracks = [];
  for (const g of s.tracks) {
    const p = []; for (let i = 0; i < g.length; i += 4) p.push(g.slice(i, i + 4));
    let run = [];
    const done = () => { if (run.length > 1) { was += run.length; run = round(thin(run).map(q => clear(q, l, w)), l, w); now += run.length; tracks.push(run.flatMap((q, i) => i ? q.map((v, k) => v - run[i - 1][k]) : q)); } run = []; };
    for (let i = 1; i < p.length; i++) { if (near(p[i - 1], p[i], r)) { if (!run.length) run.push(p[i - 1]); run.push(p[i]); } else done(); }
    done();
  }
  if (tracks.length) ships.push([kindOf(s.kind), l, w, ...tracks]);
}
const out = JSON.stringify({ day: rec.day, source: rec.source, kinds, ships }), name = `mini-port-ships-${createHash('md5').update(out).digest('hex').slice(0, 8)}.json`;
writeFileSync(new URL('assets/' + name, root), out);
console.log(`${name}: ${ships.length} ships, ${now} of ${was} points, ${(out.length / 1024).toFixed(1)} KB`);

/* the check: every ship, every 20 seconds of the day, drawn hull against land, and against the map's own recording */
const at = (g, t) => { let i = 4; while (i < g.length - 4 && g[i] < t) i += 4; const k = (t - g[i - 4]) / (g[i] - g[i - 4] || 1); return [g[i - 3] + (g[i + 1] - g[i - 3]) * k, g[i - 2] + (g[i + 2] - g[i - 2]) * k, g[i - 1] + turn(g[i - 1], g[i + 3]) * k]; };
let looks = 0, bad = {}, off = 0, rush = 0, n = 0;
const offs = {};
for (const s of rec.ships) {
  if (!s.tracks.some(g => { for (let i = 4; i < g.length; i += 4) if (near(g.slice(i - 4, i), g.slice(i, i + 4), (s.kind === 'tug' && s.len < 100 ? BOAT[0] : Math.round(s.len * LONG)) / 2 + 20)) return true; })) continue;
  const [k, l, w, ...packed] = ships[n++];
  for (const q of packed) {
    const g = q.slice(); for (let i = 4; i < g.length; i++) g[i] += g[i - 4];
    for (let t = g[0]; t <= g[g.length - 4]; t += 20) {
      const [x, y, h] = at(g, t); if (x < X0 || x > X1 || y < Y0 || y > Y1) continue;
      looks++; const dry = aground(x, y, h, l, w); if (dry) { const key = `${kinds[k]} ${s.len} m`; bad[key] = [Math.max(dry, bad[key]?.[0] || 0), (bad[key]?.[1] || 0) + 20, Math.round(x), Math.round(y), Math.round(t)]; }
      const o = s.tracks.find(o => t >= o[0] && t <= o[o.length - 4]); if (o) { const [X, Y] = at(o, t); const e = Math.hypot(X - x, Y - y), a = at(g, t + 5), b = at(o, t + 5); off = Math.max(off, e); offs[`${kinds[k]} ${s.len}`] = Math.max(offs[`${kinds[k]} ${s.len}`] || 0, Math.round(e)); rush = Math.max(rush, (Math.hypot(a[0] - x, a[1] - y) - Math.hypot(b[0] - X, b[1] - Y)) / 5); }
    }
  }
}
console.log(`${looks} looks; farthest from the map's own position ${off.toFixed(0)} m; fastest extra sideways pace ${rush.toFixed(1)} m/s`);
if (process.env.OFFS) console.log(offs);
console.log('on land (points of 18, seconds, last place):', Object.keys(bad).length ? bad : 'none');
