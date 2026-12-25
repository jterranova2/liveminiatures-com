// Central Los Angeles close up: downtown, Hollywood and Griffith Park, Koreatown and Wilshire, Century City, USC and Exposition Park.
// Fetched only when someone zooms in there (ground-socal.js asks for it). Built with the Sacramento close-up's own parts (sac-city.js).
// Real (OpenStreetMap, whose building heights here come mostly from the County's survey): every outline, footprint, height, street, park,
// rail line and parking lot; finer hills from AWS Terrain Tiles; tree cover from ESA WorldCover.
// Drawn for the view: heights (low buildings about 1.8 times life as in Sacramento, towers about 2.3, and more
// while the wide view's tall blocks and towers are still settling), wall and roof colours, gabled roofs, where exactly a tree stands inside a
// tree-covered patch, a yard or street tree beside about every second house, lamp spacing and lit windows. Buildings without a mapped height get one from their use and size (close_bake.py).
// The ground is painted here from those same lines instead of being downloaded as a picture. Its broad colour is the existing sheet's.
import * as T from './vendor/three.module.js';
<<<<<<< HEAD
import { castShadows } from './ground.js?v=pass34-dec25';
import { buildWays, cityLook, crownShape, flatShadows, houseShape, put } from './sac-city.js?v=pass34-dec25';
import { skyline, tallOf } from './ground-socal.js?v=pass34-dec25';
import { landmarks } from './la-landmarks.js?v=pass34-dec25';
=======
import { castShadows } from './ground.js?v=pass34-dec25';
import { buildWays, cityLook, crownShape, flatShadows, houseShape, put } from './sac-city.js?v=pass34-dec25';
import { tight } from './la-pack.js?v=pass34-dec25';
import { skyline, tallOf } from './ground-socal.js?v=pass34-dec25';
import { landmarks } from './la-landmarks.js?v=pass34-dec25';
>>>>>>> d643cb6

const V = '?v=pass34-dec25', DIR = './ground-socal/';
const breathe = () => new Promise((r) => setTimeout(r, 0));
// Long loops hand the page back every few milliseconds, so arriving never holds a frame: `if (due()) await rest();`
let since = 0;
export const due = () => performance.now() - since > 7;
export const rest = async () => { await (globalThis.scheduler?.yield ? scheduler.yield() : breathe()); since = performance.now(); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// One rule for every mapped height, which keeps their real order: middling towers are held back and the very tallest stretched, so downtown climbs to its
// peak in the Financial District, at Wilshire Grand and the U.S. Bank Tower, and steps down to the south.
// (tallOf in ground-socal.js, shared with the wide view's towers)
const makeRng = (s) => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// One gzip file: a JSON directory, then its arrays (the layout is described in tools/cali/socal-ground/close_bake.py).
export async function pack(name) {
  const r = await fetch(`${DIR}${name}.bin.gz${V}`); if (!r.ok) throw new Error(`${name}: ${r.status}`);
  const b = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), n = new DataView(b).getUint32(0, true);
  const dir = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))), base = 4 + n, out = { ...dir.meta };
  for (const [k, [type, count, at]] of Object.entries(dir.arrays)) {
    const lo = new Uint8Array(b, base + at, count); if (type === 'u8') { out[k] = lo; continue; }
    const hi = new Uint8Array(b, base + at + count, count), a = out[k] = type === 'u16' ? new Uint16Array(count) : new Int16Array(count);
    for (let i = 0; i < count; i++) { const v = lo[i] | hi[i] << 8; a[i] = type === 'u16' ? v : (v >>> 1) ^ -(v & 1); if ((i & 8191) === 8191 && due()) await rest(); }
    if (due()) await rest();
  }
  return out;
}
// lines and outlines are stored as steps from point to point, wrapping at 65536
export async function lines(count, dx, dz, box, unit) {
  const out = []; let x = 0, z = 0, k = 0;
  for (const n of count) { const p = new Array(n); for (let i = 0; i < n; i++, k++) { x = (x + dx[k]) & 65535; z = (z + dz[k]) & 65535; p[i] = [box.x0 + x * unit, box.z0 + z * unit]; } out.push(p); if ((out.length & 255) === 0 && due()) await rest(); }
  return out;
}

// the same, one line at a time into points that are used again, so tens of thousands of streets leave nothing to clear away
export async function eachLine(count, dx, dz, box, unit, use) {
  const p = [], spare = []; let x = 0, z = 0, k = 0;
  for (let q = 0; q < count.length; q++) {
    const n = count[q]; while (p.length > n) spare.push(p.pop()); while (p.length < n) p.push(spare.pop() || [0, 0]);
    for (let i = 0; i < n; i++, k++) { x = (x + dx[k]) & 65535; z = (z + dz[k]) & 65535; p[i][0] = box.x0 + x * unit; p[i][1] = box.z0 + z * unit; }
    use(p, q); if ((q & 15) === 0 && due()) await rest();
  }
}
// rows of numbers end to end in one growing buffer
export class Rows {
  constructor(wide, room = 4096) { this.wide = wide; this.a = new Float32Array(wide * room); this.n = 0; }
  add(...v) { const w = this.wide, at = this.n++ * w; if (at + w > this.a.length) { const b = new Float32Array(this.a.length * 2); b.set(this.a); this.a = b; } for (let i = 0; i < w; i++) this.a[at + i] = v[i]; }
  get all() { return this.a.subarray(0, this.n * this.wide); }
}
// graphics programs are made one material at a time, with the page free in between
export async function warmEach(group, maps, warm) {
  const seen = new Set(), own = []; group.traverse((m) => { if (m.isMesh && !seen.has(m.material)) { seen.add(m.material); own.push(m); } });
  for (const m of own) { const was = m.visible; await warm(m, []); m.visible = was; await rest(); }
  const none = new T.Group(); await warm(none, maps);
}
// tiles of flat shadows, all with one material
export const shadeTiles = (geo, opacity, dress) => { let first = null; return (n) => { if (!first) { first = flatShadows(geo, 1, opacity); dress(first.material); } const m = new T.InstancedMesh(first.geometry, first.material, n); m.renderOrder = first.renderOrder; m.frustumCulled = true; return m; }; };

// The land under the close-up: 90 m heights, easing onto the painted sheet's own surface around the rim so there is no step.
async function makeFloor(d, k0, under, lower) {
  const { x0, x1, z0, z1, hw, hh } = d, dx = (x1 - x0) / (hw - 1), dz = (z1 - z0) / (hh - 1), y = new Float32Array(hw * hh);
  for (let j = 0; j < hh; j++) { if (due()) await rest(); for (let i = 0, s = 0; i < hw; i++) {
    s += d.dem[j * hw + i]; const x = x0 + i * dx, z = z0 + j * dz, rim = rimKm(d, x, z), b = under(x, z);
    y[j * hw + i] = b + (lower(Math.max(0, s / 2 * k0), x, z) - b) * ease(0.3, 1.5, rim) + 0.03;
  } }
  const at = (x, z) => {
    const u = clamp((x - x0) / dx, 0, hw - 1.0001), v = clamp((z - z0) / dz, 0, hh - 1.0001), i = u | 0, j = v | 0, s = u - i, t = v - j, k = j * hw + i, b = y[k + 1], c = y[k + hw];
    return s + t <= 1 ? y[k] + (b - y[k]) * s + (c - y[k]) * t : y[k + hw + 1] + (c - y[k + hw + 1]) * (1 - s) + (b - y[k + hw + 1]) * (1 - t);
  };
  return { y, at, dx, dz };
}

// how far in from the rim, in km: a rectangle with round corners, so the close-up has no square outline
const RIM = `float rimKm(vec2 p) { vec2 h = (uRim.zw - uRim.xy) * 0.5, q = abs(p - uRim.xy - h) - h + 4.0; return 4.0 - length(max(q, 0.0)) - min(max(q.x, q.y), 0.0); }`;
const rimKm = (d, x, z) => { const hx = (d.x1 - d.x0) / 2, hz = (d.z1 - d.z0) / 2, a = Math.abs(x - d.x0 - hx) - hx + 4, b = Math.abs(z - d.z0 - hz) - hz + 4; return 4 - Math.hypot(Math.max(a, 0), Math.max(b, 0)) - Math.min(Math.max(a, b), 0); };

// ---- the painted ground, day and night
const PAINT = {      // park, golf, cemetery, pitch, parking, works and rail yards, shops, campus, lake, river, wild hillside
  1: '#7f9455', 2: '#86a458', 3: '#829a60', 4: '#6f9a58', 5: '#a5a39d', 6: '#b3b0a9', 7: '#bdb4a3', 8: '#bfb7a6', 9: '#4f7f8d', 10: '#5d8285', 11: '#6f8049' };
// a works area laced with track is a rail yard
const inside = (p, x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, b] = p[i], [e, f] = p[j]; if ((b > z) !== (f > z) && x < (e - a) * (z - b) / (f - b) + a) c = !c; } return c; };
const isYard = (p, rail, size) => { const s = size(p); if (s < 0.1) return false; let L = 0; for (const r of rail) for (let i = 1; i < r.length; i++) { const [a, b] = r[i - 1], [u, v] = r[i]; if (inside(p, (a + u) / 2, (b + v) / 2)) L += Math.hypot(u - a, v - b); } return L > 8 * Math.sqrt(s); };
const sizeOf = (p) => { let a = 0; p.forEach(([x, z], i) => { const [u, v] = p[(i + 1) % p.length]; a += x * v - u * z; }); return Math.abs(a / 2); };
async function paint(d, polys, main, mini, rail, old, isPhone, yards) {
  const W = isPhone ? 1536 : 3072, k = W / (d.x1 - d.x0), H = Math.round((d.z1 - d.z0) * k), px = ([x, z]) => [(x - d.x0) * k, (z - d.z0) * k];
  const sheet = (w) => { const c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * H / W); return [c, c.getContext('2d', { alpha: false })]; };
  const from = (img, box) => {              // the existing sheet's broad colour, without its soft streets
    const [s, g] = sheet(48), iw = img.width, ih = img.height, [m, h] = sheet(480);
    g.imageSmoothingQuality = 'high'; h.imageSmoothingQuality = 'low';      // a coarse sample first: shrinking the great picture finely in one go held the page for a tenth of a second
    h.drawImage(img, (d.x0 - box.x) * box.z * iw, (d.z0 - box.y) * box.w * ih, (d.x1 - d.x0) * box.z * iw, (d.z1 - d.z0) * box.w * ih, 0, 0, m.width, m.height);
    g.drawImage(m, 0, 0, s.width, s.height); return s;
  };
  const trace = (g, p, s, shut) => { g.moveTo(...px(p[0]).map((v) => v * s)); for (let i = 1; i < p.length; i++) { const [a, b] = px(p[i]); g.lineTo(a * s, b * s); } if (shut) g.closePath(); };
  const road = async (g, list, s, style, km, floor = 0) => { g.strokeStyle = style; g.lineWidth = Math.max(floor, km * k * s); g.beginPath(); let i = 0; for (const p of list) { trace(g, p, s); if ((++i & 31) === 0 && due()) { g.stroke(); await rest(); g.beginPath(); } } g.stroke(); if (due()) await rest(); };
  const byKind = (q) => main.filter((w) => w.kind === q).map((w) => w.p);

  const [day, g] = sheet(W); g.lineJoin = g.lineCap = 'round'; g.imageSmoothingQuality = 'high';
  g.drawImage(from(old.day.image, old.box), 0, 0, W, H);
  // hills wear dry chaparral, brush and grass; the flat city is a cool light paving grey, so streets and roofs read against it
  { const e = document.createElement('canvas'), v = e.getContext('2d'), im = v.createImageData(d.cw, d.ch), c = d.cover, mx = d.mid[0], mz = d.mid[1];
    // downtown is paved; away from it the lots between the buildings are mostly grass and gardens (how green is made up)
    const paved = (i) => { const f = ease(1.0, 3.2, Math.hypot(d.x0 + (i % d.cw + 0.5) / d.cw * (d.x1 - d.x0) - mx, d.z0 + (Math.floor(i / d.cw) + 0.5) / d.ch * (d.z1 - d.z0) - mz)); return [176 - 30 * f, 163 - 13 * f, 136 - 40 * f, 215]; }; e.width = d.cw; e.height = d.ch;
    for (let i = 0; i < c.length; i++) { const t = c[i], q = t === 1 ? [98, 106, 66, 185] : t === 2 ? [166, 152, 106, 175] : t === 3 ? [139, 130, 88, 185] : yards[i] > 0 ? [106, 131, 68, 165 + Math.min(70, yards[i] * 18)] : paved(i); im.data.set(q, i * 4); }
    v.putImageData(im, 0, 0); g.drawImage(e, 0, 0, W, H); }
  const size = sizeOf;
  // a park of more than 1.2 square kilometres is wild hillside, not lawn: the brush shows through
  for (const { kind, p } of polys) { const wild = (kind === 1 || kind === 11) && size(p) > 1.2; g.fillStyle = wild ? '#8f8658' : PAINT[kind]; g.globalAlpha = wild ? 0.22 : kind === 9 || kind === 10 ? 1 : kind === 5 || kind === 7 || kind === 8 ? 0.55 : 0.78; g.beginPath(); trace(g, p, 1, true); g.fill(); if (due()) await rest(); }
  g.globalAlpha = 1;
  for (const { kind, p } of polys) if (kind === 10) { g.save(); g.beginPath(); trace(g, p, 1, true); g.clip(); await road(g, [[...p, p[0]]], 1, '#b7b3a6', 0.074); g.restore(); }      // the river: a concrete channel with a stream down its middle
  // cars parked in rows, along each lot's longest side, or in rings about the ball park in its middle; how full a lot is and which car stands where is made up
  for (const p of d.yards) { g.fillStyle = '#bab6ab'; g.globalAlpha = 0.75; g.beginPath(); trace(g, p, 1, true); g.fill(); g.globalAlpha = 1; }
  for (const { kind, p } of polys) if (kind === 5 && size(p) > 0.010) {
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity, far = 0, turn = 0; p.forEach(([x, z], i) => { const [u, v] = p[(i + 1) % p.length], L = Math.hypot(u - x, v - z); if (L > far) { far = L; turn = Math.atan2(v - z, u - x); } x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); });
    const ball = d.lots && x0 < d.lots[0] && x1 > d.lots[0] && z0 < d.lots[1] && z1 > d.lots[1], [ox, oz] = px(ball ? d.lots : [(x0 + x1) / 2, (z0 + z1) / 2]), R = Math.hypot(x1 - x0, z1 - z0) * k * (ball ? 0.8 : 0.5), gap = (isPhone ? 0.030 : 0.021) * k;
    g.save(); g.beginPath(); trace(g, p, 1, true); g.clip(); g.fillStyle = '#86847f'; g.globalAlpha = 0.75; g.fillRect(...px([x0, z0]), (x1 - x0) * k, (z1 - z0) * k); g.globalAlpha = 1; g.lineCap = 'butt'; g.translate(ox, oz); g.rotate(turn); g.lineWidth = gap * 0.46;
    for (const [tone, dash, off] of [['#c9c7c1', [3.2, 1.1, 5.5, 1.4, 1.8, 2.6], 0], ['#55585e', [1.2, 6.1, 1.6, 9.3], 3], ['#a4553f', [1.1, 23, 1.1, 31], 9]]) {
      g.strokeStyle = tone; g.setLineDash(dash); let n = 0;
      for (let r = ball ? gap * 4 : -R; r < R; r += gap) { g.lineDashOffset = off + (++n * 7.3) % 29; g.beginPath(); if (ball) g.arc(0, 0, r, 0, 6.283); else { g.moveTo(-R, r); g.lineTo(R, r); } g.stroke(); }
    }
    if (ball) { g.setLineDash([]); g.strokeStyle = '#86847f'; g.lineWidth = gap * 0.8; g.beginPath(); for (let q = 0; q < 18; q++) { g.moveTo(0, 0); g.lineTo(Math.cos(q * 0.349) * R, Math.sin(q * 0.349) * R); } g.stroke(); }      // the aisles that run out from the park
    g.restore(); if (due()) await rest();
  }
  // a phone gets only part of the homes, so roofs and back gardens are painted along both sides of its small streets
  // (illustrative: the streets are real, which roof stands where is made up)
  if (isPhone) {
    const sides = (far) => { const r = []; for (const p of mini) for (let i = 1; i < p.length; i++) { const [a, b] = p[i - 1], [u, v] = p[i], L = Math.hypot(u - a, v - b); if (L < 0.03 || Math.hypot((a + u) / 2 - d.mid[0], (b + v) / 2 - d.mid[1]) < 1.7) continue;
      const c = d.cover[Math.min(d.ch - 1, Math.max(0, Math.floor((b + v) / 2 * d.ch / (d.z1 - d.z0) - d.z0 * d.ch / (d.z1 - d.z0)))) * d.cw + Math.min(d.cw - 1, Math.max(0, Math.floor(((a + u) / 2 - d.x0) * d.cw / (d.x1 - d.x0))))]; if (c === 2) continue;
      const e = Math.min(0.014, L * 0.2) / L, nx = (b - v) / L * far, nz = (u - a) / L * far; for (const s of [1, -1]) r.push([[a + (u - a) * e + nx * s, b + (v - b) * e + nz * s], [u - (u - a) * e + nx * s, v - (v - b) * e + nz * s]]); } return r; };
    const front = sides(0.0205), back = sides(0.036); await rest(); g.lineCap = 'butt'; const m = k / 1000;      // m: one metre
    const row = async (list, tone, km, dash, off) => { g.setLineDash(dash.map((v) => v * m)); g.lineDashOffset = off * m; await road(g, list, 1, tone, km); };
    await row(back, 'rgba(74,98,46,0.80)', 0.012, [16, 13, 27, 21, 12, 34], 0);
    await row(front, 'rgba(66,62,44,0.60)', 0.019, [15, 5], 1.5);
    for (const [tone, dash, off] of [['#d3cab8', [14, 46, 14, 26, 14, 66], 0], ['#a89d8a', [14, 66, 14, 86], 20], ['#b57d5e', [14, 86, 14, 66], 40]]) await row(front, tone, 0.0145, dash, off);
    g.setLineDash([]); g.lineCap = 'round';
  }
  await road(g, rail, 1, 'rgba(120,110,94,0.62)', 0.005, 0.7);
  await road(g, mini, 1, 'rgba(150,156,108,0.30)', 0.015); await road(g, mini, 1, isPhone ? 'rgba(140,138,108,0.60)' : '#8d8a74', 0.0085, 0.9);      // small streets stay close to the ground, so the avenues lead
  for (const [q, km, tone] of [[0, 0.026, '#8f9168'], [1, 0.034, '#83865f']]) await road(g, byKind(q), 1, tone, km);
  for (const [q, km, tone] of [[0, 0.018, '#aaa38f'], [1, 0.025, '#c2b9a4'], [2, 0.011, '#64625c'], [3, 0.032, '#4c4a46']]) await road(g, byKind(q), 1, tone, km, 1.4);

  // night: the old sheet's glow very softly, then the lamps of every street
  const N = isPhone ? 768 : 1536, s = N / W, [night, n] = sheet(N); n.lineJoin = n.lineCap = 'round'; n.imageSmoothingQuality = 'high';
  n.fillStyle = '#0a0704'; n.fillRect(0, 0, night.width, night.height);
  if (old.night.image?.width > 1) { n.globalAlpha = 0.26; n.drawImage(from(old.night.image, old.box), 0, 0, night.width, night.height); n.globalAlpha = 1;
    n.globalCompositeOperation = 'color'; n.fillStyle = '#c9a26b'; n.fillRect(0, 0, night.width, night.height); }      // one lamplight everywhere: the old picture is orange from Hollywood west
  n.globalCompositeOperation = 'lighter';
  for (const { kind, p } of polys) if (kind === 5 || kind === 7 || kind === 8) { n.fillStyle = kind === 7 ? '#1c1107' : '#120c07'; n.beginPath(); trace(n, p, s, true); n.fill(); }
  for (const { kind, p } of polys) if ((kind === 5 && size(p) > 0.03) || d.yards.includes(p)) {      // lamps in rows over the great car parks, each with its pool (where each one stands is made up)
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity; for (const [x, z] of p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
    n.save(); n.beginPath(); trace(n, p, s, true); n.clip();
    const step = kind === 5 ? 0.060 : 0.105;      // a yard has fewer, taller masts
    for (const [r, tone] of [[0.030, '#2c2013'], [0.018, '#5e4a2e'], [0.009, '#e8c48c']]) { n.fillStyle = tone; n.beginPath(); for (let z = z0 + 0.03; z < z1; z += step) for (let x = x0 + 0.03; x < x1; x += step) { const [a, b] = px([x, z]), q = Math.max(0.7, r * k * s); n.moveTo(a * s + q, b * s); n.arc(a * s, b * s, q, 0, 6.3); } n.fill(); }
    n.restore(); if (due()) await rest();
  }
  await road(n, mini, s, '#140c05', 0.012, 0.9);
  for (const [q, wide, tone, core, hot] of [[0, 0.038, '#120c06', 0.013, '#34261a'], [1, 0.045, '#150e07', 0.016, '#543c24'], [2, 0.030, '#110c07', 0.010, '#352718'], [3, 0.070, '#22180e', 0.024, '#94704a']]) { await road(n, byKind(q), s, tone, wide); await road(n, byKind(q), s, hot, core, 1); }
  return { day, night };
}

async function groundMesh(d, floor, old, pics, show, near, rim, dusk, maxAnisotropy, isPhone) {
  const { hw, hh } = d, n = hw * hh, pos = new Float32Array(n * 3), uv = new Float32Array(n * 2), nor = new Float32Array(n * 3), idx = new Uint32Array((hw - 1) * (hh - 1) * 6), bump = new Uint8Array(n * 4), y = floor.y;
  for (let j = 0, q = 0; j < hh; j++) { if (due()) await rest(); for (let i = 0; i < hw; i++) {
    const k = j * hw + i; pos[k * 3] = d.x0 + i * floor.dx; pos[k * 3 + 1] = y[k]; pos[k * 3 + 2] = d.z0 + j * floor.dz; uv[k * 2] = i / (hw - 1); uv[k * 2 + 1] = j / (hh - 1); nor[k * 3 + 1] = 1;
    const l = y[i ? k - 1 : k], r = y[i < hw - 1 ? k + 1 : k], t = y[j ? k - hw : k], b = y[j < hh - 1 ? k + hw : k], gx = (l - r) / (2 * floor.dx) * 0.86, gz = (t - b) / (2 * floor.dz) * 0.86, m = 127.5 / Math.hypot(gx, 1, gz);
    bump[k * 4] = 127.5 + gx * m; bump[k * 4 + 1] = 127.5 + m; bump[k * 4 + 2] = 127.5 + gz * m; bump[k * 4 + 3] = 255;
    if (i < hw - 1 && j < hh - 1) { idx[q++] = k; idx[q++] = k + hw; idx[q++] = k + 1; idx[q++] = k + 1; idx[q++] = k + hw; idx[q++] = k + hw + 1; }
  } }
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(nor, 3)); geo.setAttribute('uv', new T.BufferAttribute(uv, 2)); geo.setIndex(new T.BufferAttribute(idx, 1));
  const ntex = new T.DataTexture(bump, hw, hh); ntex.magFilter = T.LinearFilter; ntex.minFilter = T.LinearMipmapLinearFilter; ntex.generateMipmaps = true; ntex.needsUpdate = true;
  const tex = (c) => { const t = new T.CanvasTexture(c); t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.anisotropy = maxAnisotropy; return t; };
  const map = tex(pics.day), lamps = tex(pics.night);
  const mat = new T.MeshStandardMaterial({ map, roughness: 0.93, metalness: 0, transparent: true, normalMap: ntex, normalMapType: T.ObjectSpaceNormalMap, emissive: new T.Color('#ffffff'), emissiveMap: lamps, emissiveIntensity: 0,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uDusk: dusk, uShow: show, uNear: near, uRim: rim, uOld: { value: old.day }, uOldN: old.nightNow, uOldBox: { value: old.box } }, old.basin.uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vXz;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvXz = position.xz;');
    // from further out, and toward the rim, it wears the wide sheet's own picture, so the two meet without an outline
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vXz; uniform float uDusk, uShow, uNear; uniform vec4 uRim, uOldBox; uniform sampler2D uOld, uOldN; float mine, level; ${RIM}
${old.basin.glsl}`)
      .replace('#include <emissivemap_fragment>', '{ vec2 o = (vXz - uOldBox.xy) * uOldBox.zw; totalEmissiveRadiance *= mix(basinNight(vXz, uOldN, o), texture2D(emissiveMap, vEmissiveMapUv).rgb * mix(0.22, 0.52, coreGlow(vXz)) * vec3(0.74, 0.94, 1.22) + lightCarpet(vXz) * vec3(0.80, 0.82, 0.88), mine); if (diffuseColor.b > diffuseColor.r * 1.6) totalEmissiveRadiance = vec3(0.007, 0.016, 0.027) * uDusk; totalEmissiveRadiance += ridgeMoon(inverseTransformDirection(normal, viewMatrix)) * uDusk; }').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(mix(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), level) + (viewMatrix * vec4(basTilt * 1.9, 0.0)).xyz);').replace('#include <map_fragment>', `
{ basNy = texture2D(normalMap, vNormalMapUv).y * 2.0 - 1.0; basSlope = 1.0 - smoothstep(0.850, 0.945, texture2D(normalMap, vNormalMapUv).y * 2.0 - 1.0); float rim = rimKm(vXz); mine = uNear * smoothstep(0.2, 1.5, rim);
  vec2 o = (vXz - uOldBox.xy) * uOldBox.zw; vec3 own = texture2D(map, vMapUv).rgb; float slope = smoothstep(0.025, 0.12, 2.0 - 2.0 * texture2D(normalMap, vNormalMapUv).y), brush = brushOf(vXz);
  // open hillside: dark brush in the folds, pale dry grass between, broken up so it does not look moulded (drawn, not mapped)
  float open = slope * smoothstep(0.96, 1.04, own.g / max(own.r * 0.90, 0.01)) * (1.0 - smoothstep(0.9, 1.1, own.b / max(own.r, 0.01)));
  own = mix(own, mix(own * vec3(0.52, 0.56, 0.52), own * vec3(1.36, 1.24, 1.10), brush), open * 0.68);
  vec3 wide = basinDay(vXz, uOld, o, texture2D(uOld, o).rgb, 1.0), lean = basTilt; float moor = basHill; basTilt = vec3(0.0); own = dryHill(own, vXz, 1.0, open); basTilt = mix(lean, basTilt, mine); basHill = mix(moor, basHill, mine);
  vec4 px = vec4(mix(wide, own, mine), 1.0);
  // level ground is lit level: the easing between the two surfaces, and ditches in the heights, only made soft smudges
  level = smoothstep(0.970, 0.991, texture2D(normalMap, vNormalMapUv).y * 2.0 - 1.0); level = max(level * 0.95, (1.0 - smoothstep(1.2, 2.4, rim)) * 0.9 * basinBuilt(o, textureLod(uOld, o, ${isPhone ? '3.2' : '4.2'}).rgb)) * basinAt(vXz);
  float pale = smoothstep(0.32, 0.62, px.b) * smoothstep(-0.02, 0.03, px.r - px.b);
  px.rgb *= mix(vec3(1.0), vec3(0.42, 0.37, 0.34), pale * uDusk); px.rgb *= mix(vec3(1.0), mix(vec3(0.30, 0.27, 0.27), vec3(0.62, 0.50, 0.40), coreGlow(vXz) * (1.0 - mine)), uDusk * basinAt(vXz) * (1.0 - pale));
  diffuseColor.rgb *= px.rgb; diffuseColor.a *= uShow * smoothstep(0.0, 0.20, rim); }`);
  };
  mat.customProgramCacheKey = () => 'laclose16';
  const mesh = new T.Mesh(geo, mat); mesh.name = 'la-close-ground'; mesh.renderOrder = 2.5;
  return { mesh, mat, maps: [map, lamps, ntex] };
}

// Road, deck or water on an 8 m grid: 1 a small street, 2 a main street, 3 freeway, ramp or water.
async function keepOff(d, main, mini, polys) {
  const C = 0.008, w = Math.ceil((d.x1 - d.x0) / C), h = Math.ceil((d.z1 - d.z0) / C), g = new Uint8Array(w * h);
  const lay = (p, r, v) => {
    for (let i = 1; i < p.length; i++) {
      const [x0, z0] = p[i - 1], [x1, z1] = p[i], n = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 0.006);
      for (let q = 0; q <= n; q++) {
        const cx = (x0 + (x1 - x0) * q / n - d.x0) / C, cz = (z0 + (z1 - z0) * q / n - d.z0) / C, e = r / C;
        for (let b = Math.max(0, Math.round(cz - e)); b <= Math.min(h - 1, cz + e - 0.5); b++) for (let a = Math.max(0, Math.round(cx - e)); a <= Math.min(w - 1, cx + e - 0.5); a++) if (g[b * w + a] < v) g[b * w + a] = v;
      }
    }
  };
  for (const p of mini) { lay(p, 0.007, 1); if (due()) await rest(); }
  for (const { kind, p } of main) { if (due()) await rest(); lay(p, kind > 1 ? p[0][2] * 1.1 + 0.006 : p[0][2] * 1.1, kind > 1 ? 3 : 2); }
  for (const { kind, p } of polys) if (kind === 9 || kind === 10) lay([...p, p[0]], 0.008, 3);
  return (x, z) => { const i = Math.floor((x - d.x0) / C), j = Math.floor((z - d.z0) / C); return i < 0 || j < 0 || i >= w || j >= h ? 3 : g[j * w + i]; };
}

// everything that stands up rises out of the ground with one of these
function rising(mat, rise, own = null) {      // own: towers, each from its own foot, the middling ones a little higher from farther out (skyline.extra)
  const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey();
  mat.onBeforeCompile = (s, r) => {
    prev.call(mat, s, r); s.uniforms.uRise = rise; if (own) s.uniforms.uEven = own;
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform float uRise;${own ? ' uniform float uEven; attribute float aGain;' : ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${own ? 'transformed.y = aInfo.y + (transformed.y - aInfo.y) * uRise * (1.0 + aGain * uEven);' : 'transformed.y *= uRise;'}`);
  };
  mat.customProgramCacheKey = () => `${key}rise${own ? 2 : 0}`; return mat;
}
// from farther out a building is only a pixel or two, and sunny walls beside shaded ones turn to speckle: there they move toward one quiet tone
function calmer(mat, calm, tone = new T.Vector3(0.46, 0.415, 0.285), tree = null) {      // tree: how much larger the crowns are drawn from farther out, where they would be under a pixel (illustrative)
  const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey();
  mat.onBeforeCompile = (s, r) => { prev.call(mat, s, r); s.uniforms.uCalm = calm; s.uniforms.uCalmTone = { value: tone }; if (tree) { s.uniforms.uBig = tree; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uBig;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed *= uBig;'); }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCalm; uniform vec3 uCalmTone;')
    .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, uCalmTone * (1.0 - 0.6 * uWinN), ${tree ? '0.55' : '0.80'} * uCalm);`)
    .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(mix(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), 0.6 * uCalm));')
    .replace('#include <lights_physical_fragment>', `${tree ? 'totalEmissiveRadiance += vec3(0.010, 0.015, 0.015) * uWinN;' : 'totalEmissiveRadiance += (vec3(0.052, 0.034, 0.018) + vec3(0.075, 0.058, 0.040) * vCore) * uWinN * uCalm;      // downtown glows as one from farther out'}\n// trees take a little moonlight, so they are no black dots on the hills\n#include <lights_physical_fragment>`); };
  mat.customProgramCacheKey = () => `${key}calm5${!!tree}`; return mat;
}
// the towers keep the wide view's brightness after dark until the camera is near, so downtown never dips on the way in
function glowing(mat, calm, wide) {
  const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey();
  mat.onBeforeCompile = (s, r) => { prev.call(mat, s, r); s.uniforms.uCalm = calm; s.uniforms.uWiden = wide;
    // from farther out a tower is drawn stouter about its own middle, and slims to its true outline on the way in, so the skyline only gains detail
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aMid; uniform float uWiden; varying float vBig;').replace('#include <project_vertex>', 'vBig = aMid.z; transformed.xz = aMid.xy + (transformed.xz - aMid.xy) * (1.0 + uWiden * aMid.z);\n#include <project_vertex>');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCalm; varying float vBig;')
    // by day, from farther out, walls keep a deeper shade than roofs, so the towers stand off the town around them
    .replace('#include <lights_physical_fragment>', 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.46, 0.415, 0.33), 0.65 * uCalm * (1.0 - vBig) * (1.0 - uWinN)); diffuseColor.rgb *= 1.0 - mix(0.12, 0.42, vBig) * uCalm * (1.0 - uWinN) * (1.0 - abs(inverseTransformDirection(normal, viewMatrix).y));\ntotalEmissiveRadiance = totalEmissiveRadiance * mix(vec3(1.0), vec3(1.05, 0.80, 0.54), uCalm) + diffuseColor.rgb * vec3(0.215, 0.156, 0.098) * uWinN * uCalm * vCore;      // the same cream as the wide view\n\n#include <lights_physical_fragment>'); };
  mat.customProgramCacheKey = () => `${key}glow6`; return mat;
}
// the same for flat shadows, whose reach follows the height
function shortening(mat, rise) {
  const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey();
  mat.onBeforeCompile = (s, r) => { prev.call(mat, s, r); s.uniforms.uRise = rise; s.vertexShader = s.vertexShader.replace('uniform vec2 uSun;', 'uniform vec2 uSun; uniform float uRise;').replace('uSun * length(instanceMatrix[1].xyz)', 'uSun * uRise * length(instanceMatrix[1].xyz)').replace('transformed.y * length(instanceMatrix[1].xyz)', 'uRise * transformed.y * length(instanceMatrix[1].xyz)'); };
  mat.customProgramCacheKey = () => `${key}short`; return mat;
}

// Buildings are stored in 128 m squares, row by row: how many, then for each its place in the square, size, turn and height.
function* houses(b) {
  let k = 0;
  for (let c = 0; c < b.per.length; c++) {
    const X = b.x0 + (c % b.nw) * 0.128, Z = b.z0 + Math.floor(c / b.nw) * 0.128; let z = 0;
    for (let i = b.per[c]; i > 0; i--, k++) { z += b.z[k]; yield [X + (b.x[k] + 0.5) * 0.001, Z + (z + 0.5) * 0.001, b.w[k] / 1000, b.d[k] / 1000, b.r[k] / 64 * Math.PI, b.h[k] / 2, b.use[k]]; }
  }
}
// split into squares of the map, so what is off the screen costs nothing
function tiles(list, d, n) {
  const out = Array.from({ length: n * n }, () => []);
  for (const q of list) out[Math.min(n - 1, Math.floor((q[1] - d.z0) / (d.z1 - d.z0) * n)) * n + Math.min(n - 1, Math.floor((q[0] - d.x0) / (d.x1 - d.x0) * n))].push(q);
  return out.filter((q) => q.length);
}

// a clump of trees here, open ground there
const grove = (x, z) => 0.5 + 0.28 * Math.sin(x * 21 + 2.2 * Math.sin(z * 9)) + 0.28 * Math.sin(z * 26 + 2.6 * Math.sin(x * 11 + 1));
const HIGH = ['#d9d2c4', '#8ea2ae', '#cdbfa6', '#9fb0b8', '#c9c2b4', '#7f929e', '#e2ddd0'], STONE = ['#eee6d8'], BLUE = ['#86a3b4'], MID = ['#e0d4bd', '#d4c3a6', '#cfc9bd', '#c4a58a', '#e6dfce', '#c9b89c'];
const FLAT = [['#e6dfd0', '#d8c7aa', '#cbc4b4', '#c29a80', '#f0ece2', '#b5ac9c', '#dcc4a8', '#c0b19c'], ['#d9d3c6', '#c7c1b4', '#eae4d6', '#b6b0a4', '#d3c9b8', '#a9a296']];      // homes and shops; works and warehouses

// base: { x, z height of the painted sheet, k0 its scale, day, night, box its pictures }, show: shared 0 to 1, warm: compiles before anything is shown
export async function buildLaCity({ under, lower, k0, old, show, tall: tallShow, dusk, latLonToWorld, isPhone, maxAnisotropy, warm, onDirty }) {
  const [d, near, more] = await Promise.all([tight('la-close'), tight('la-homes'), isPhone ? null : tight('la-homes-more').catch(() => null)]), rng = makeRng(90012);
  const core = latLonToWorld(34.0500, -118.2560), box = d, group = new T.Group(); group.name = 'la-close'; group.visible = false;
  const near1 = { value: 0 }, calm = { value: 0 }, big = { value: 1 }, rim = { value: new T.Vector4(d.x0, d.z0, d.x1, d.z1) }, low = { value: 0 }, high = { value: 0 }, small = { value: 0 }, floor = await makeFloor(d, k0, under, lower), ground = floor.at;
  await breathe();
  const mini = await lines(d.miniN, d.miniX, d.miniZ, box, 0.002), rail = await lines(d.railN, d.railX, d.railZ, box, 0.002), polys = (await lines(d.polyN, d.polyX, d.polyZ, box, 0.002)).map((p, i) => ({ kind: d.polyK[i], p }));
  const wp = await lines(d.wayN, d.wayX, d.wayZ, box, 0.001); let w = 0;
  const main = wp.map((p, i) => ({ kind: d.wayK[i], p: p.map(([x, z]) => { const q = [x, z, d.wayW[w] / 8000, d.wayH[w] / 5000]; w++; return q; }) }));
  const homes = [], boxes = [], yards = new Uint8Array(d.cw * d.ch);
  for (const b of [near, more]) if (b) for (const q of houses({ ...b, x0: d.x0, z0: d.z0 })) {
    if (due()) await rest();
    if (q[6] === 0 && q[5] < 9) { homes.push(q); yards[Math.min(d.ch - 1, Math.floor((q[1] - d.z0) / (d.z1 - d.z0) * d.ch)) * d.cw + Math.min(d.cw - 1, Math.floor((q[0] - d.x0) / (d.x1 - d.x0) * d.cw))]++; } else boxes.push(q);
  }
  await breathe();
  d.mid = latLonToWorld(34.0450, -118.2510);
  d.lots = latLonToWorld(34.0738, -118.2400);      // Dodger Stadium
  d.yards = []; for (const { kind, p } of polys) if (kind === 6 && sizeOf(p) > 0.1) { if (isYard(p, rail, sizeOf)) d.yards.push(p); if (due()) await rest(); }
  const pics = await paint(d, polys, main, mini, rail, old, isPhone, yards); await breathe();
  const land = await groundMesh(d, floor, old, pics, show, near1, rim, dusk, maxAnisotropy, isPhone); group.add(land.mesh); await breathe();
  const off = await keepOff(d, main, mini, polys); await breathe();

  // ---- streets: small ones first, so every main street and deck lies over them
  const fading = (mat) => {          // a street gives way to the painted one before the rim
    const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey();
    mat.onBeforeCompile = (s, r) => { prev.call(mat, s, r); s.uniforms.uRim = rim; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vRxz;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvRxz = position.xz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vRxz; uniform vec4 uRim; ${RIM}`).replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.a *= smoothstep(0.35, 1.5, rimKm(vRxz));'); };
    mat.customProgramCacheKey = () => `${key}rim`;
  };
  const streets = [], add = (list, tag, into) => { for (const m of buildWays(list, ground, core, () => false, 'la')) { m.name = tag; m.material.userData.full = m.material.opacity; fading(m.material); into.push(m); group.add(m); } };
  const lanes = []; { const step = Math.ceil(mini.length / 5); for (let i = 0; i < mini.length; i += step) { add(mini.slice(i, i + step).map((p) => ({ kind: 0, p: p.map(([x, z]) => [x, z, 0.0042, 0]) })), 'la-streets', lanes); await breathe(); } }
  for (const m of lanes) m.renderOrder -= 0.01;
  // the great roads in three goes, so no one step holds the page: level streets, level freeways, then everything with a bridge in it, which lies over both
  { const up = (w) => w.p.some((q) => q[3] > 0.0015), level = main.filter((w) => !up(w)); for (const part of [level.filter((w) => w.kind < 2), level.filter((w) => w.kind > 1), main.filter(up)]) if (part.length) { add(part, 'la-roads', streets); await breathe(); } }

  // ---- large and tall buildings on their real outlines, with their mapped parts
  const stout = { value: 0 }, even = { value: 0 }, G = [], M = [], mid = [0, 0, 0, 0], tones = new Map(), sites = new Map(); const P = [], N = [], C = [], I = [], casts = [], col = new T.Color(), beacons = [];
  let litTop = 0; const face = (a, b, c, n, t, id, y0) => {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    if ((e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2] < 0) [b, c] = [c, b];
    for (const p of [a, b, c]) { P.push(p[0], p[1], p[2]); N.push(n[0], n[1], n[2]); C.push(t.r, t.g, t.b); I.push(id, y0, litTop); M.push(mid[0], mid[1], mid[2]); G.push(mid[3]); } };
  const prism = (ring, lo, hi, wall, roof, id, y0, top = ring) => {      // top: the same outline drawn in or out, for a taper
    for (let i = 0; i < ring.length; i++) {
      const j = (i + 1) % ring.length, [ax, az] = ring[i], [bx, bz] = ring[j], [cx, cz] = top[j], [ex, ez] = top[i], L = Math.hypot(bx - ax, bz - az); if (L < 1e-6) continue;
      const n = [-(bz - az) / L, 0, (bx - ax) / L], a = [ax, lo, az], b = [bx, lo, bz], c = [cx, hi, cz], e = [ex, hi, ez];
      face(a, b, c, n, wall, id, y0); face(a, c, e, n, wall, id, y0);
    }
    for (const [i, j, k] of T.ShapeUtils.triangulateShape(top.map(([x, z]) => new T.Vector2(x, -z)), [])) face([top[i][0], hi, top[i][1]], [top[j][0], hi, top[j][1]], [top[k][0], hi, top[k][1]], [0, 1, 0], roof, id, y0);
  };
  const about = (ring) => { let a = 0; ring.forEach(([x, z], i) => { const [u, v] = ring[(i + 1) % ring.length]; a += x * v - u * z; }); return a / 2; };
  const tall = await lines(d.tallN, d.tallX, d.tallZ, box, 0.001), roofOf = (t, k) => new T.Color(t).lerp(col.set('#d6d0c4'), k).clone();
  for (let i = 0; i < tall.length; i++) {      // the middle of each building, all its parts together
    const q = sites.get(d.tallG[i]) || sites.set(d.tallG[i], [0, 0, 0, 0]).get(d.tallG[i]); for (const [x, z] of tall[i]) { q[0] += x; q[1] += z; q[2]++; } q[3] = Math.max(q[3], d.tallH[i] / 4);
  }
  for (let i = 0; i < tall.length; i++) {
    const site = sites.get(d.tallG[i]); mid[0] = site[0] / site[2]; mid[1] = site[1] / site[2]; mid[2] = ease(45, 130, site[3]); mid[3] = skyline.extra(site[3]);
    // a tower the wide view already shows keeps its colour here
    if (!tones.has(d.tallG[i])) { let best = null, far = 1; if (site[3] >= 50) for (const q of skyline.towers) { const L = Math.hypot(q.x - mid[0], q.z - mid[1]) / q.reach; if (L < far) { far = L; best = q; } } tones.set(d.tallG[i], best && best.color); }
    const tone = tones.get(d.tallG[i]);
    const ring = tall[i]; if (due()) await rest();
    const m = d.tallH[i] / 4, foot = d.tallB[i] / 4, use = d.tallU[i]; if (about(ring) > 0) ring.reverse();
    const cx = ring.reduce((s, p) => s + p[0], 0) / ring.length, cz = ring.reduce((s, p) => s + p[1], 0) / ring.length, area = Math.abs(about(ring));
    let y0 = Infinity, y1 = -Infinity; for (const [x, z] of ring) { const g = ground(x, z); y0 = Math.min(y0, g); y1 = Math.max(y1, g); }
    // a part of a larger building shares its colour and stands on the same ground
    const seed = makeRng(d.tallG[i] * 7919 + 13), id = seed(), pal = use === 3 ? STONE : use === 4 ? BLUE : use === 2 ? FLAT[1] : m >= 45 || foot > 0 ? HIGH : MID, wall = new T.Color(pal[Math.floor(seed() * pal.length)]), kept = tone && wall.copy(tone), roof = roofOf(wall, m >= 45 ? 0.35 : 0.6);
    const lo = foot ? y1 + tallOf(foot) : y0 - 0.02, hi = y1 + tallOf(m), grow = (k) => ring.map(([x, z]) => [cx + (x - cx) * k, cz + (z - cz) * k]);
    litTop = m > 235 ? hi : 0;      // the three tallest wear a lit crown after dark
    if (d.tallP[i] === 2) prism(ring, lo, hi, wall, roof, id, y1, grow(0.12));      // a pointed roof
    else if (m >= 60 && !foot && !d.tallP[i]) { prism(ring, lo, y1 + tallOf(m) * 0.95, wall, roof, id, y1); prism(grow(0.66), y1 + tallOf(m) * 0.95, hi, wall, roof, id, y1); } else prism(ring, lo, hi, wall, roof, id, y1);
    let ux = 1, uz = 0, best = 0; ring.forEach(([x, z], q) => { const [u, v] = ring[(q + 1) % ring.length], L = Math.hypot(u - x, v - z); if (L > best) { best = L; ux = (u - x) / L; uz = (v - z) / L; } });
    let a0 = 9, a1 = -9, b0 = 9, b1 = -9; for (const [x, z] of ring) { const a = (x - cx) * ux + (z - cz) * uz, b = -(x - cx) * uz + (z - cz) * ux; a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b); }
    const am = (a0 + a1) / 2, bm = (b0 + b1) / 2, fill = Math.min(1, Math.sqrt(area / Math.max(1e-6, (a1 - a0) * (b1 - b0)))), h = hi - y1;
    if (!foot) casts.push({ wx: cx + am * ux - bm * uz, wz: cz + am * uz + bm * ux, w: (a1 - a0) * fill, d: (b1 - b0) * fill, h: h > 0.14 ? 0.14 + (h - 0.14) * 0.6 : h, rot: -Math.atan2(uz, ux), g: y1 });
    if (m > 150) beacons.push([cx, hi + 0.012, cz]);
  }
  await breathe();
  const lifts = landmarks({ T, group, ground, latLonToWorld, tallOf, casts, beacons, data: d });
  const tg = new T.BufferGeometry();
  while (M.length < P.length) { M.push(0, 0, 0); G.push(0); }
  tg.setAttribute('aGain', new T.Float32BufferAttribute(G, 1));
  for (const [k, list] of [['aMid', M], ['position', P], ['normal', N], ['color', C], ['aInfo', I]]) { tg.setAttribute(k, new T.Float32BufferAttribute(list, 3)); if (due()) await rest(); }
  tg.computeBoundingSphere();
  // a landmark's name pins to the top of what stands here, not to a guess above it
  const pinFoot = (x, z) => {
    const p = PINS.find((q) => Math.hypot(q.at[0] - x, q.at[1] - z) < 0.05); if (!p) return ground(x, z);
    let top = p.sign ? lifts.sign : -Infinity; if (!p.sign) for (let i = 0; i < P.length; i += 3) if (P[i + 1] > top && Math.hypot(P[i] - x, P[i + 2] - z) < 0.07) top = P[i + 1];
    return (top > ground(x, z) ? top : ground(x, z)) - p.lift;
  }, PINS = [[34.0537, -118.243, 0.33], [34.05106, -118.25444, 0.72], [34.05015, -118.25955, 0.78], [34.13412, -118.32167, 0.45, true]].map(([la, lo, lift, sign]) => ({ at: latLonToWorld(la, lo), lift, sign }));      // City Hall, U.S. Bank Tower, Wilshire Grand and the Hollywood Sign, with the lift the page adds (PLACES in model.js)
  const tm = new T.Mesh(tg, glowing(rising(cityLook(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0.03 }), 'towers', core, 'la'), high, even), calm, stout)); tm.name = 'la-tall'; group.add(tm);
  await breathe();

  // ---- every other footprint: houses with a gabled roof, flat-roofed blocks for shops, flats and works
  // on a slope the foot goes down to the lowest corner
  const seat = (x, z, r) => Math.min(ground(x - r, z - r), ground(x + r, z - r), ground(x - r, z + r), ground(x + r, z + r));
  const cube = new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), flatMat = calmer(rising(cityLook(new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, metalness: 0 }), 'blocks', core, 'la'), low), calm);
  for (const part of tiles(boxes, d, isPhone ? 2 : 3)) {
    const m = new T.InstancedMesh(cube, flatMat, part.length); m.name = 'la-blocks-close';
    for (let i = 0; i < part.length; i++) {
      const [x, z, w, dd, rot, hM, use] = part[i]; if ((i & 63) === 0 && due()) await rest();
      const g = ground(x, z), s = seat(x, z, Math.min(w, dd) * 0.5), h = tallOf(hM), pal = FLAT[use === 2 ? 1 : 0];
      put(m.instanceMatrix.array, i, x, s - 0.003, z, w, h + g - s, dd, rot); m.setColorAt(i, col.set(pal[Math.floor(rng() * pal.length)]).multiplyScalar(0.90 + rng() * 0.13));
      casts.push({ wx: x, wz: z, w, d: dd, h, rot, g });
    }
    group.add(m); await breathe();
  }
  // ---- strings of rail cars on the real tracks of the yard (which track is full is made up)
  { const cars = [], PALE_ = new T.Color('#c9c2b2'), TONES = ['#8a4a35', '#6f7478', '#b08a4e', '#4c6275', '#a9a59b', '#5d5148'];
    for (const p of d.yards) for (const r of rail) { let run = 0, on = rng() < 0.6, left = 0.15 + rng() * 0.5; for (let i = 1; i < r.length; i++) {
      const [a, b] = r[i - 1], [u, v] = r[i], L = Math.hypot(u - a, v - b), t = -Math.atan2(v - b, u - a);
      for (; run < L; run += 0.0195) { if ((left -= 0.0195) < 0) { on = !on; left = 0.10 + rng() * (on ? 0.5 : 0.35); } const f = run / L, x = a + (u - a) * f, z = b + (v - b) * f; if (on && inside(p, x, z)) cars.push([x, z, t]); } run -= L; } if (due()) await rest(); }
    // the open pavement between the tracks: trailers and containers waiting in rows along the yard (all made up)
    for (const p of d.yards) {
      const used = new Set(), at = (x, z) => Math.round(x / 0.02) * 65536 + Math.round(z / 0.02); let best = 0, t = 0, x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
      for (const [x, z] of p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); }
      for (const list of [rail, mini, main.map((q) => q.p)]) { for (const r of list) for (let i = 1; i < r.length; i++) { const [a, b] = r[i - 1], [u, v] = r[i]; if (Math.max(a, u) < x0 || Math.min(a, u) > x1 || Math.max(b, v) < z0 || Math.min(b, v) > z1) continue; const L = Math.hypot(u - a, v - b); if (list === rail && L > best) { best = L; t = Math.atan2(v - b, u - a); } for (let s = 0; s <= L; s += 0.01) for (const [e, f] of [[0, 0], [0.012, 0], [-0.012, 0], [0, 0.012], [0, -0.012]]) used.add(at(a + (u - a) * s / L + e, b + (v - b) * s / L + f)); } if (due()) await rest(); }
      const c = Math.cos(t), s = Math.sin(t), R = Math.hypot(x1 - x0, z1 - z0) / 2, mx = (x0 + x1) / 2, mz = (z0 + z1) / 2;
      for (let r = -R, row = 0; r < R; r += row++ % 2 ? 0.036 : 0.014) { if (due()) await rest(); let on = true, left = 0.1; for (let q = -R; q < R; q += 0.0195) { if ((left -= 0.0195) < 0) { on = !on; left = on ? 0.08 + rng() * 0.35 : 0.02 + rng() * 0.14; } const x = mx + q * c - r * s, z = mz + q * s + r * c; if (on && !used.has(at(x, z)) && inside(p, x, z) && !off(x, z)) cars.push([x, z, -t]); } }
    }
    if (cars.length) { const m = new T.InstancedMesh(cube, flatMat, cars.length); m.name = 'la-rail-cars'; let tone = 0; for (let i = 0; i < cars.length; i++) { const [x, z, t] = cars[i], g = ground(x, z); if (rng() < 0.3) tone = Math.floor(rng() * 6); put(m.instanceMatrix.array, i, x, g, z, 0.0175, 0.0065, 0.0042, t); m.setColorAt(i, col.set(TONES[tone]).lerp(PALE_, 0.30)); } group.add(m); await breathe(); } }
  const one = castShadows(T, casts.slice(0, 1)), cs = new T.InstancedMesh(one.geometry, one.material, casts.length); cs.renderOrder = one.renderOrder; cs.frustumCulled = false;
  for (let i = 0; i < casts.length; i++) { const b = casts[i]; put(cs.instanceMatrix.array, i, b.wx, b.g + 0.001, b.wz, b.w, b.h, b.d, b.rot); if ((i & 63) === 0 && due()) await rest(); }
  shortening(cs.material, high); cs.name = 'la-shade'; group.add(cs); await breathe();

  const house = houseShape(), homeMat = calmer(rising(cityLook(new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.92, metalness: 0 }), 'homes', core, 'la'), small), calm), quad = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const wave = (x, z) => 0.5 + 0.25 * Math.sin(x * 1.7 + z * 0.8) + 0.25 * Math.sin(z * 2.1 - x * 1.2 + 1), GREY = new T.Color('#a39a88'), TILE = new T.Color('#c0785a'), PALE = new T.Color('#d6d0c3'), ROOFS = ['#dcd4c4', '#8b857b', '#b3ab9b', '#b98f6e', '#9c907f'].map((q) => new T.Color(q)), fine = [];
  const homeShade = shadeTiles(quad, isPhone ? 0.22 : 0.30, (m) => shortening(m, small));
  for (const part of tiles(homes, d, 4)) {
    const m = new T.InstancedMesh(house, homeMat, part.length), sh = homeShade(part.length); m.name = 'la-homes';
    for (let i = 0; i < part.length; i++) {
      if ((i & 63) === 0 && due()) await rest();
      const [x, z, w, dd, a, hM] = part[i], long = w >= dd, g = ground(x, z), s = seat(x, z, Math.min(w, dd) * 0.5), h = tallOf(hM) + Math.min(0.004, w * 0.1), t = a + (long ? 0 : Math.PI / 2);
      put(m.instanceMatrix.array, i, x, s - 0.003, z, long ? w : dd, h + g - s, long ? dd : w, t); put(sh.instanceMatrix.array, i, x, g + 0.001, z, long ? w : dd, h * 0.9, long ? dd : w, t);
      const k = wave(x, z); m.setColorAt(i, col.copy(k > 0.50 ? TILE : k > 0.34 ? PALE : GREY).lerp(rng() > 0.62 ? ROOFS[Math.floor(rng() * 5)] : rng() > 0.5 ? PALE : GREY, 0.15 + rng() * 0.65).multiplyScalar(0.92 + rng() * 0.2));
    }
    fine.push(sh, m); group.add(sh, m); await breathe();
  }

  // ---- trees: mapped single trees, then a few to each patch the satellite sees as tree cover
  const trees = []; { let x = 0, z = 0; for (let i = 0; i < d.treeX.length; i++) { if ((i & 1023) === 0 && due()) await rest(); x = (x + d.treeX[i]) & 65535; z = (z + d.treeZ[i]) & 65535; trees.push([d.x0 + x * 0.002, d.z0 + z * 0.002, 0.0065 + rng() * 0.003]); } }
  const cx = (d.x1 - d.x0) / d.cw, cz = (d.z1 - d.z0) / d.ch, some = isPhone ? 0.62 : 1, plump = isPhone ? 1.45 : 1.15;      // a phone draws fewer trees, each a little larger
 
  let nth = 0; for (const [x, z, w, dd, a] of homes) { if ((++nth & 1023) === 0 && due()) await rest(); if (rng() >= 0.5) continue;      // illustrative: at the front or back of the lot
    const s = rng() > 0.5 ? 1 : -1, r = 0.004 + Math.max(w, dd) / 2, t = a + (w >= dd ? Math.PI / 2 : 0), tx = x + Math.cos(t) * r * s, tz = z - Math.sin(t) * r * s; if (!off(tx, tz)) trees.push([tx, tz, 0.0055 + rng() * 0.0035]);
  }
  for (let j = 0; j < d.ch; j++) { if (due()) await rest(); for (let i = 0; i < d.cw; i++) {
    const v = d.cover[j * d.cw + i]; const thick = grove(d.x0 + i * cx, d.z0 + j * cz) > 0.5; let q = v === 1 ? (yards[j * d.cw + i] ? 1 + (rng() < 0.35) : thick ? 2 + (rng() < 0.4) : rng() < 0.3 ? 1 : 0) : v === 3 && rng() < (thick ? 0.8 : 0.1) ? 1 : 0; if (rng() > some) q = 0;
    for (; q > 0; q--) { const x = d.x0 + (i + rng()) * cx, z = d.z0 + (j + rng()) * cz; if (!off(x, z)) trees.push([x, z, v === 1 ? 0.008 + rng() * 0.0055 : 0.005 + rng() * 0.004]); }
  } }
  for (let i = trees.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)), t = trees[i]; trees[i] = trees[j]; trees[j] = t; if ((i & 4095) === 0 && due()) await rest(); }      // any cut falls evenly
  await breathe();
  const crown = crownShape(), treeMat = calmer(rising(cityLook(new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95 }), 'trees', core, 'la'), small), calm, new T.Vector3(0.150, 0.245, 0.085), big), GREENS = ['#4f8040', '#437237', '#64904a', '#3c6a34', '#76894c'], disc = new T.CircleGeometry(1, 7).rotateX(-Math.PI / 2);
  const treeShade = shadeTiles(disc, 0.38, (m) => shortening(m, small));
  const kept = [], most = isPhone ? 42000 : 100000; for (let i = 0; i < trees.length; i++) { if ((i & 2047) === 0 && due()) await rest(); if (rimKm(d, trees[i][0], trees[i][1]) > 0.4 + rng() * 1.1 && kept.length < most) kept.push(trees[i]); }
  await breathe();
  for (const part of tiles(kept, d, 3)) {
    const m = new T.InstancedMesh(crown, treeMat, part.length), sh = treeShade(part.length); m.name = 'la-trees';
    for (let i = 0; i < part.length; i++) { if ((i & 63) === 0 && due()) await rest(); const x = part[i][0], z = part[i][1], r = part[i][2] * plump, g = ground(x, z), a = i % 7; put(m.instanceMatrix.array, i, x, g, z, r, r * 1.15, r, a); put(sh.instanceMatrix.array, i, x, g + 0.001, z, r, r * 1.3, r, a); m.setColorAt(i, col.set(GREENS[Math.floor(rng() * 5)]).multiplyScalar(0.9 + rng() * 0.25)); }
    fine.push(sh, m); group.add(sh, m); await breathe();
  }

  const red = new T.InstancedMesh(new T.SphereGeometry(0.006, 6, 4), new T.MeshBasicMaterial({ color: '#ff5640', transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, toneMapped: false }), Math.max(1, beacons.length)), o = new T.Object3D();
  beacons.forEach((p, i) => { o.position.set(...p); o.updateMatrix(); red.setMatrixAt(i, o.matrix); }); red.name = 'la-beacons'; group.add(red);

  await warmEach(group, land.maps, warm);
  // one part a frame: everything at once would hold the page
  const parts = group.children.slice(1); for (const m of parts) m.visible = false;
  // houses and trees go to the graphics card one part a frame too, the first time someone comes near enough to see them
  let zoomNow = 0, shown = 0, upTo = 0, coming = false; const next = () => { upTo++; apply(); onDirty(); if (upTo < fine.length) requestAnimationFrame(next); }; const live = () => { shown++; apply(); onDirty(); if (shown < parts.length) requestAnimationFrame(live); };
  const apply = () => {
    const k = show.value, fineOn = small.value > 0.01, laneOn = ease(75, 125, zoomNow) * k;
    if (fineOn && !coming) { coming = true; requestAnimationFrame(next); }
    parts.forEach((m, i) => { m.visible = i < shown && (!fine.includes(m) || (fineOn && fine.indexOf(m) < upTo)) && (!lanes.includes(m) || laneOn > 0.01); });
    for (const m of lanes) m.material.opacity = m.material.userData.full * laneOn * (isPhone ? 0.55 : 0.8);
    for (const m of streets) m.material.opacity = m.material.userData.full * k * ease(60, 125, zoomNow);
    red.material.opacity = dusk.value * 0.95 * k;
  };
  return {
    // what la-basin.js, which draws the surroundings, shares with the close-up
    group, box, ground, pinFoot, main, mini, homes, near: near1, rimBox: rim, rim: (x, z) => rimKm(d, x, z), kit: { house, cube, crown, homeMat, flatMat, treeMat, shedMat: calmer(rising(cityLook(new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, metalness: 0 }), 'blocks', core, 'la'), low), calm, new T.Vector3(0.50, 0.485, 0.45)), small, shorten: (m) => shortening(m, small) },
    start() { requestAnimationFrame(live); },
    // the wide view's blocks are tall for their size; the low buildings that take over from them start tall too and settle on the way in
    update(zoom, color, glow) {
      zoomNow = zoom; const k = show.value; group.visible = k > 0.002;
      // the towers come up inside the wide view's, which then dissolve
      near1.value = ease(60, 140, zoom); big.value = 1 + (isPhone ? 0.85 : 0.30) * (1 - ease(110, 280, zoom)); calm.value = isPhone ? 1 - ease(130, 300, zoom) : 1 - ease(85, 190, zoom); stout.value = skyline.wide(zoom, isPhone); even.value = skyline.far(zoom); low.value = k * ease(30, 72, zoom) * (1 + 0.5 * (1 - ease(50, 120, zoom))); high.value = Math.min(1, tallShow.value * 6) * skyline.rise(zoom); small.value = k * (isPhone ? ease(62, 105, zoom) : ease(75, 135, zoom)); cs.material.opacity = (isPhone ? 0.32 : 0.44) * k * ease(50, 130, zoom);
      for (const g of lifts) g.scale.y = Math.max(0.001, tallShow.value * (1 + 0.75 * (1 - ease(52, 130, zoom))));
      land.mat.color.copy(color); land.mat.emissiveIntensity = glow; apply();
    },
  };
}
