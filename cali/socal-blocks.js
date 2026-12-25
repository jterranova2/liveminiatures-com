// Southern California's cities as solid city blocks: the land between the real main streets and freeways, cut out and raised, with parks,
// airfields and runways as flat, quiet ground between them. Baked by tools/cali/socal-ground/buildings.py and blocks.py.
// Real (OpenStreetMap): every outline, what a block mostly holds (homes, denser streets, offices, works), and the order of the heights,
// which follows the measured building volume on each block. Drawn for the view: the heights themselves, far taller than life; the colours,
// one cream family that pales and warms with density and is blended between neighbours; and at night the soft window glow of the dense blocks.
// Measured heights cover most of Los Angeles, Lancaster and Palmdale. In San Diego and the Coachella Valley few buildings have one: the
// rest are estimated from footprint and use, and where few buildings are mapped the satellite's built-up land stands in (blocks.py).
// Everything is one mesh and one shadow. On the way in the blocks settle into the painted streets and are gone by zoom 24.
// The Bay Area's blocks use the same code with a look of their own (bay-blocks.js).
import * as T from './vendor/three.module.js';
import { sunShift, windowNight } from './ground.js?v=pass31-dec25';

// the Los Angeles basin with Riverside and Temecula, San Diego County, the Coachella Valley, Lancaster and Palmdale
const AREAS = ['la', 'sd', 'cv', 'av'], URL_ = (area) => `./ground-socal/${area}-blocks.bin.gz?v=pass31-dec25`;
const KX = 111.32 * Math.cos(37.2 * Math.PI / 180), X0 = 0.4 * KX, Z0 = (37.2 - 34.42) * 110.57, CELL = 0.05, STEP = 1 / 80;
// homes, denser streets, offices, works, park, airfield, runway, loose leafy suburb
const TONES = ['#e0cda9', '#ecdabb', '#fffaf0', '#c6c1b5', '#7f9f58', '#98a47c', '#e0ded4', '#dcd0ae'], LEAVES = '#b3bb8c';
const built = (kind) => kind < 4 || kind > 6;
// A stored height is bent once more, without changing the order: suburbs lie low, and downtown Los Angeles, Hollywood, Wilshire,
// Century City, Long Beach and downtown San Diego stand clear of them. Parks and airfields stay flat.
const LOW = 0.13, stand = (km) => LOW + 0.80 * ease(0.36, 0.78, km) + 1.35 * ease(0.65, 1.6, km);
const ease = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
let pieces = null;

// Southern California's painted towns are salmon clay with gold freeways. By day, in the nearer views, this turns them to the cream of the raised
// blocks, so the blocks sink into ground of their own colour and the drawn Los Angeles basin (la-basin.js, from zoom 19 to 28) takes over without
// a change of tone. The freeways go evenly from soft gold to the basin's grey. Hills, parks, water and the grey of works keep their paint; so
// does the desert, whose rust-red rock is close to the clay. Used by the ground sheet (ground-socal.js) and by the blocks' own copy of it.
export const townTone = {
  uniforms: { uTown: { value: new T.Vector2(0, 0) } },      // how much, and how far along the way in
  set(zoom, night) { townTone.uniforms.uTown.value.set(ease(4, 6.5, zoom) * (1 - night), ease(11, 28, zoom)); },
  head: `
uniform vec2 uTown;
vec3 townCream(vec3 c, vec2 at) {
  float k = uTown.x * (1.0 - smoothstep(${((-117.0 + 119.4) * KX).toFixed(1)}, ${((-116.7 + 119.4) * KX).toFixed(1)}, at.x)) * smoothstep(${((37.2 - 34.52) * 110.57).toFixed(1)}, ${((37.2 - 34.42) * 110.57).toFixed(1)}, at.y);
  if (k <= 0.0) return c;
  float l = dot(c, vec3(0.30, 0.59, 0.11)), rg = c.r / max(c.g, 0.001), blue = smoothstep(0.17, 0.26, c.b / max(c.r, 0.001));
  float clay = smoothstep(1.12, 1.26, rg) * blue, gold = smoothstep(1.30, 1.50, rg) * (1.0 - blue) * smoothstep(0.08, 0.20, l);
  c = mix(c, vec3(1.21, 0.963, 0.63) * max(0.578 + (l - 0.53) * mix(0.62, 0.50, uTown.y), 0.05), clay * k);
  return mix(c, mix(vec3(0.70, 0.55, 0.33), vec3(0.42, 0.375, 0.285), uTown.y) * clamp(l / 0.55, 0.55, 1.0), gold * k * mix(0.60, 0.92, uTown.y));
}`,
};

// The San Diego close-up (sd-city.js, loaded only when someone zooms in there): how far it has taken over, 0 to 1, and where it lies.
// sdTall: 1 while the city is still seen from the middle distance, where downtown keeps a little of its wide-view height, so it reads as a cluster
export const sdShow = { value: 0 }, sdTall = { value: 1 }, sdBox = { value: new T.Vector4((-117.300 + 119.4) * KX, (37.2 - 32.915) * 110.57, 1 / (0.395 * KX), 1 / (0.380 * 110.57)) };
const SD_AT = 'float sdAt(vec2 xz) { vec2 g = (xz - uSdBox.xy) * uSdBox.zw, e = smoothstep(0.0, 0.05, min(g, 1.0 - g)); return uSd * e.x * e.y; }';
// inside it the enlarged towers of the wide view come down to nearly their mapped breadth and the close-up's own scale; foot: where a box stands
export function sdSettle(mat, foot) {
  const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey();
  mat.onBeforeCompile = (s, r) => {
    prev.call(mat, s, r); s.uniforms.uSd = sdShow; s.uniforms.uSdBox = sdBox; s.uniforms.uSdTall = sdTall;
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nuniform float uSd, uSdTall; uniform vec4 uSdBox; varying float vSdHere; ${SD_AT}`).replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
{ float k = sdAt(instanceMatrix[3].xz); vSdHere = k; transformed.xz *= 1.0 - mix(0.24, 0.04, uSdTall) * k; transformed.y = (transformed.y - (${foot})) * (1.0 - mix(0.30, -0.25, uSdTall) * k) + (${foot}); }
#else
vSdHere = sdAt((modelMatrix * vec4(transformed, 1.0)).xz);
#endif`);
    // after dark San Diego's towers trade the warm glow all towers share for a neutral one of the same strength, so their walls are gray, not brown
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vSdHere;').replace('#include <lights_physical_fragment>', 'if (vSdHere > 0.0) { totalEmissiveRadiance += (emissive.r * vec3(0.54, 0.49, 0.47) - emissive) * vSdHere; diffuseColor.rgb = mix(diffuseColor.rgb, dot(diffuseColor.rgb, vec3(0.30, 0.59, 0.11)) * vec3(1.05, 1.0, 0.95), 0.6 * vSdHere * min(1.0, emissive.r * 12.0)); }\n#include <lights_physical_fragment>');
  };
  mat.customProgramCacheKey = () => `${key}sd3${foot}`;
}

const holds = ([xs, zs], x, z) => {
  let odd = false;
  for (let i = 0, j = xs.length - 1; i < xs.length; j = i++) if ((zs[i] > z) !== (zs[j] > z) && x < (xs[j] - xs[i]) * (z - zs[i]) / (zs[j] - zs[i]) + xs[i]) odd = !odd;
  return odd;
};
// how high the blocks stand at a place in the wide view, so the enlarged towers can stand on them
export function blockTop(x, z, list = pieces) {
  let top = 0;
  for (const p of list || []) if (p.top > top && x > p.x0 && x < p.x1 && z > p.z0 && z < p.z1 && p.rings.reduce((o, r) => o !== holds(r, x, z), false)) top = p.top;
  return top;
}

// the same for an enlarged tower, which is a few hundred metres broad: over a street it stands on the blocks either side
export function towerFoot(x, z) {
  let top = blockTop(x, z);
  for (let i = 0; i < 8 && !top; i++) top = blockTop(x + 0.26 * Math.cos(i * Math.PI / 4), z + 0.26 * Math.sin(i * Math.PI / 4));
  return top;
}

export async function loadBlocks() {
  const got = await Promise.all(AREAS.map((a) => loadPieces(URL_(a)).catch(() => null))), all = got.flatMap((q) => q || []);      // an area without its file stays painted
  return pieces = all.length ? all : null;
}
export async function loadPieces(url, tall = stand) {
  const r = await fetch(url);
  if (!r.ok) return null;
  const b = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const n = new Uint16Array(b, 0, 1)[0]; let at = 2;
  const u8 = () => { const a = new Uint8Array(b, at, n); at += n; return a; };
  const kind = u8(), tone = u8(), top = u8(), base = u8(), count = u8(), nr = count.reduce((a, v) => a + v, 0);
  const len = new Uint16Array(b.slice(at, at + nr * 2)); at += nr * 2;
  const np = len.reduce((a, v) => a + v, 0), dx = new Int16Array(b.slice(at, at + np * 2)), dz = new Int16Array(b.slice(at + np * 2, at + np * 4));
  const out = []; let x = 0, z = 0, p = 0, q = 0;
  for (let i = 0; i < n; i++) {
    const rings = [];
    for (let k = 0; k < count[i]; k++) {
      const xs = [], zs = [];
      for (let e = p + len[q]; p < e; p++) { x += dx[p]; z += dz[p]; xs.push(X0 + (x + 0.5) * CELL); zs.push(Z0 + (z + 0.5) * CELL); }
      rings.push([xs, zs]); q++;
    }
    const on = built(kind[i]);
    out.push({ kind: kind[i], leaf: tone[i] / 248, top: on ? tall(top[i] * STEP) : kind[i] === 6 ? 0.10 : 0.08, base: base[i] ? tall(base[i] * STEP) : 0, rings,
      x0: Math.min(...rings[0][0]), x1: Math.max(...rings[0][0]), z0: Math.min(...rings[0][1]), z1: Math.max(...rings[0][1]) });
  }
  return out;
}

// The slow drift of colour from one part of a city to the next is drawn, not measured.
const vary = (c, x, z) => {
  const warm = 0.5 * (Math.sin(x * 0.55 + z * 0.21) + Math.sin(z * 0.47 - x * 0.33 + 1.7)), light = 1 + 0.045 * Math.sin(x * 0.38 - z * 0.62 + 0.6);
  c.r *= light * (1 + 0.025 * warm); c.g *= light; c.b *= light * (1 - 0.08 * warm);
};
// The colour of each block's surroundings: every block is laid on a coarse grid by its size and spread softly over some 6 km, so one
// district runs into the next and a single odd block does not stand out.
function districts(list, [OX, OZ] = [X0 - 20, Z0 - 60], office = TONES[2]) {
  const G = 2, NX = 160, NZ = 140, c = new T.Color(); let g = new Float32Array(NX * NZ * 4);
  for (const p of list) if (built(p.kind)) {
    const i = ((p.x0 + p.x1) / 2 - OX) / G | 0, j = ((p.z0 + p.z1) / 2 - OZ) / G | 0, w = Math.min(4, (p.x1 - p.x0) * (p.z1 - p.z0)), k = (j * NX + i) * 4;
    if (i < 0 || j < 0 || i >= NX || j >= NZ) continue;
    c.set(p.kind === 2 ? office : TONES[p.kind]); g[k] += c.r * w; g[k + 1] += c.g * w; g[k + 2] += c.b * w; g[k + 3] += w;
  }
  for (const step of [4, NX * 4]) { const o = new Float32Array(g.length); for (let k = step; k < g.length - step; k++) o[k] = g[k - step] + 2 * g[k] + g[k + step]; g = o; }
  return (x, z, out) => {
    const fx = (x - OX) / G - 0.5, fz = (z - OZ) / G - 0.5, i = Math.floor(fx), j = Math.floor(fz), q = [0, 0, 0, 0];
    if (i < 0 || j < 0 || i > NX - 2 || j > NZ - 2) return false;
    for (let b = 0; b < 2; b++) for (let a = 0; a < 2; a++) { const w = (a ? fx - i : 1 - fx + i) * (b ? fz - j : 1 - fz + j), k = ((j + b) * NX + i + a) * 4; for (let e = 0; e < 4; e++) q[e] += g[k + e] * w; }
    if (q[3] <= 0) return false;
    out.setRGB(q[0] / q[3], q[1] / q[3], q[2] / q[3]); return true;
  };
}

// look.corner: the north-west corner of the area. look.edge: roofs and walls longer than this follow the ground between their corners, for a
// city on hills. look.lean: how far the roofs lean with the hill for the light. look.pale: how much paler a tall, dense block is.
// look.grain: how far neighbours differ. look.shade: how dark the shared shadow is. look.leaf: how green a wooded suburb gets.
function shape(list, ground, look) {
  const pos = [], up = [], side = [], col = [], idx = [], c = new T.Color(), near = new T.Color(), green = new T.Color(LEAVES), around = districts(list, look.corner, look.office);
  let nth = 0;
  for (const { kind, leaf, top, base, rings, x0, x1, z0, z1 } of list) {
    c.set(kind === 2 && look.office || TONES[kind]);
    if (built(kind)) { if (around((x0 + x1) / 2, (z0 + z1) / 2, near)) c.lerp(near, kind === 3 ? 0.15 : 0.35); if (kind !== 3) c.lerp(green, look.leaf * leaf * (1 - ease(0.3, 0.8, top))); c.multiplyScalar(((++nth * 0.618) % 1 - 0.5) * look.grain + look.pale(top, kind)); vary(c, (x0 + x1) / 2, (z0 + z1) / 2); }
    const dense = built(kind) ? 255 * (kind === 3 ? 0.4 : 1) * (0.12 + 0.88 * ease(0.15, 1.2, top)) : 0;      // how brightly its windows show after dark; works are mostly dark
    const add = (x, z, h, sx, sz, foot) => { pos.push(x, ground(x, z) - foot, z); up.push(h); side.push(sx * 127, sz * 127); col.push(Math.min(255, c.r * 255), Math.min(255, c.g * 255), Math.min(255, c.b * 255), dense); return up.length - 1; };
    const halve = (r) => r.flatMap((v, i) => { const w = r[(i + 1) % r.length], n = 2 ** Math.max(0, Math.ceil(Math.log2(v.distanceTo(w) / look.edge))); return Array.from({ length: n }, (_, k) => v.clone().lerp(w, k / n)); });
    const flat = rings.map(([xs, zs]) => xs.map((x, i) => new T.Vector2(x, zs[i]))).map((r) => (look.edge ? halve(r) : r));
    flat.forEach((r, k) => { if (T.ShapeUtils.isClockWise(r) !== (k > 0)) r.reverse(); });
    const first = up.length;
    for (const r of flat) for (const v of r) add(v.x, v.y, top, 0, 0, 0);
    const all = look.edge && flat.flat(), mid = new Map();
    const lay = (a, b, d) => {      // halves the longest side until none is too long; two triangles that share a side always halve it alike
      const s = look.edge ? [all[a].distanceTo(all[b]), all[b].distanceTo(all[d]), all[d].distanceTo(all[a])] : null, k = s ? s.indexOf(Math.max(...s)) : 0;
      if (!s || s[k] <= look.edge) return idx.push(first + a, first + d, first + b);
      const [p, q, o] = k === 0 ? [a, b, d] : k === 1 ? [b, d, a] : [d, a, b], key = Math.min(p, q) * 65536 + Math.max(p, q);
      if (!mid.has(key)) { const m = all[p].clone().lerp(all[q], 0.5); mid.set(key, all.push(m) - 1); add(m.x, m.y, top, 0, 0, 0); }
      const m = mid.get(key); lay(p, m, o); lay(m, q, o);
    };
    for (const [a, b, d] of T.ShapeUtils.triangulateShape(flat[0], flat.slice(1))) lay(a, b, d);
    for (const r of flat) r.forEach((v, i) => {
      const w = r[(i + 1) % r.length], l = Math.hypot(w.x - v.x, w.y - v.y) || 1, sx = (w.y - v.y) / l, sz = -(w.x - v.x) / l;
      const a = add(v.x, v.y, base, sx, sz, 0.3), b = add(w.x, w.y, base, sx, sz, 0.3), d = add(v.x, v.y, top, sx, sz, 0), e = add(w.x, w.y, top, sx, sz, 0);
      idx.push(a, d, b, b, d, e);
    });
  }
  const g = new T.BufferGeometry(), nor = new Int8Array(up.length * 3);
  for (let i = 1; i < nor.length; i += 3) nor[i] = 127;      // lit like the level ground they stand on; the walls get their own shade below
  if (look.lean) for (let i = 0; i < up.length; i++) {
    const x = pos[i * 3], z = pos[i * 3 + 2], dx = (ground(x - 0.2, z) - ground(x + 0.2, z)) / 0.4 * look.lean, dz = (ground(x, z - 0.2) - ground(x, z + 0.2)) / 0.4 * look.lean, l = 127 / Math.hypot(dx, 1, dz);
    nor[i * 3] = dx * l; nor[i * 3 + 1] = l; nor[i * 3 + 2] = dz * l;
  }
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3, true));
  g.setAttribute('aUp', new T.Float32BufferAttribute(up, 1)); g.setAttribute('aSide', new T.BufferAttribute(new Int8Array(side), 2, true));
  g.setAttribute('aTone', new T.BufferAttribute(new Uint8Array(col), 4, true)); g.setIndex(idx);
  return g;
}

// ground: page heights. sheet: the ground sheet's own uniforms, so roofs carry the same streets and the same lights: the sharp picture of
// the cities (day, night, box) and, past its edge in the desert, the wide one (wide, wideNight, wideBox).
// look: how the blocks come and go with the zoom, and what the sheet itself does to its own colours (paint: code and uniforms).
const SOCAL = {
  name: 'la-blocks', key: 'lablocks', office: '#ead6b4', grain: 0.10,      // offices a shade off the houses, never white: from the opening whole districts of white read as frost
  shade: 0.20, leaf: 0.45, pale: (top, kind) => (kind === 3 ? 0.94 : 1.0 + 0.07 * ease(0.16, 0.9, top)), paint: { head: townTone.head, body: '\n  px = townCream(px, vXz);', uniforms: townTone.uniforms },
  // they come up as the view nears Southern California, and go down with the enlarged towers (8.5 to 24, statewide-cities.js)
  rise: (zoom) => ease(3.8, 5.6, zoom) * (1 - ease(8.5, 24, zoom)),
  thin: (rise) => ease(0.12, 0.6, rise),      // their shadow goes with them, before the see-through blocks can show it as a dark patch
  // by day the districts' own colours last longer; after dark the painted lamps come through as before
  melt: (zoom) => Math.max(0.14, ease(9, 15, zoom) * windowNight.value + ease(9.5, 21, zoom) * (1 - windowNight.value), 1 - ease(3.8, 5.2, zoom)),
};
export function buildBlocks(list, ground, sheet, look = SOCAL) {
  sunShift.value ||= new T.Vector2();
  const geo = shape(list, ground, look), uRise = { value: 0 }, uMelt = { value: 0 };
  const basin = sheet.basin || { show: { value: 0 }, box: { value: new T.Vector4(0, 0, 1, 1) } };      // only Los Angeles has a drawn basin that takes over
  const mat = new T.MeshStandardMaterial({ roughness: 0.93, metalness: 0, emissive: new T.Color('#ffffff'), emissiveIntensity: 0, side: T.DoubleSide, forceSinglePass: true, transparent: true });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uRise, uMelt, uSun: sunShift, uDusk: windowNight, uCore: sheet.day, uCoreN: sheet.night, uCBox: sheet.box, uWide: sheet.wide, uWideN: sheet.wideNight, uWBox: sheet.wideBox, uBas: basin.show, uBasBox: basin.box, uSd: sdShow, uSdBox: sdBox }, look.paint.uniforms);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aUp; attribute vec2 aSide; attribute vec4 aTone; uniform float uRise; varying vec2 vXz, vSide; varying vec4 vTone;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y += aUp * uRise; vXz = position.xz; vSide = aSide; vTone = aTone;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vXz, vSide; varying vec4 vTone; uniform float uMelt, uDusk, uBas; uniform vec4 uBasBox; uniform vec2 uSun; uniform vec4 uCBox, uWBox; uniform sampler2D uCore, uCoreN, uWide, uWideN; float wall, sharp; uniform float uSd; uniform vec4 uSdBox;' + SD_AT + look.paint.head)
      // both sides are drawn, but the light is always the level ground's
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
      .replace('#include <map_fragment>', `
{ vec2 uv = (vXz - uCBox.xy) * uCBox.zw; vec2 ce = smoothstep(0.0, 0.07, vec2(min(uv.x, 1.0 - uv.x), uv.y)); sharp = ce.x * ce.y;      // the same hand-over between the two pictures as the sheet's
  vec3 px = mix(texture2D(uWide, (vXz - uWBox.xy) * uWBox.zw).rgb, texture2D(uCore, uv).rgb, sharp);${look.paint.body}
  float pale = smoothstep(0.32, 0.62, px.b) * smoothstep(-0.02, 0.03, px.r - px.b);
  px *= mix(vec3(1.0), vec3(0.46, 0.38, 0.30), pale * uDusk);
  if (uBas > 0.0) { vec2 g = (vXz - uBasBox.xy) * uBasBox.zw, e = smoothstep(0.0, 0.045, min(g, 1.0 - g)); diffuseColor.a *= 1.0 - smoothstep(0.0, 0.35, uBas) * e.x * e.y; }      // the drawn streets of la-basin.js take over
  diffuseColor.a *= 1.0 - smoothstep(0.05, 0.75, sdAt(vXz));
  wall = step(0.5, length(vSide));
  float lit = 0.5 - 0.5 * dot(vSide, uSun / max(1e-4, length(uSun)));      // walls toward the sun are lit, the others stand in shade
  vec3 c = vTone.rgb * mix(vec3(1.0), vec3(0.40, 0.34, 0.31), uDusk);
  c = mix(c, px, uMelt);
  diffuseColor.rgb = c * mix(1.0, mix(mix(0.80, 0.48, vTone.a), mix(0.94, 0.82, vTone.a), lit), wall * (1.0 - 0.6 * smoothstep(0.7, 1.0, uMelt)) * mix(mix(0.40, 1.0, smoothstep(0.14, 0.55, vTone.a)), 1.0, uDusk)); }      // by day a low suburb's edges are soft: only the centres have dark sides`)
      .replace('#include <emissivemap_fragment>', `
{ vec3 lamps = mix(texture2D(uWideN, (vXz - uWBox.xy) * uWBox.zw).rgb, texture2D(uCoreN, (vXz - uCBox.xy) * uCBox.zw).rgb, sharp);
  // the painted lamps have a deep orange pool from Westwood to Hollywood; on the pale blocks it is drawn back to the lamplight of the rest
  float l = dot(lamps, vec3(0.30, 0.59, 0.11)), windows = vTone.a * (1.0 - 0.8 * uMelt) * (0.5 + 0.7 * smoothstep(0.0, 0.25, l));
  lamps = mix(lamps, l * vec3(1.20, 0.97, 0.64), 0.70);
  totalEmissiveRadiance *= lamps * (1.0 - 0.45 * wall) + windows * vec3(0.064, 0.042, 0.022) * (1.0 + 0.5 * wall); }`);
  };
  mat.customProgramCacheKey = () => `${look.key}6`;
  const mesh = new T.Mesh(geo, mat); mesh.name = look.name; mesh.renderOrder = 2.8; mesh.frustumCulled = false; mesh.visible = false;
  // one flat shadow for all of them, laid on the ground; the stencil keeps overlaps from doubling up (as castShadows in ground.js)
  const dark = new T.MeshBasicMaterial({ color: '#2b2018', transparent: true, opacity: look.shade, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, polygonOffset: true, polygonOffsetFactor: -2.6, polygonOffsetUnits: -8,
    stencilWrite: true, stencilRef: 0, stencilFunc: T.EqualStencilFunc, stencilZPass: T.IncrementStencilOp });
  dark.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uRise, uSun: sunShift, uDusk: windowNight, uSd: sdShow, uSdBox: sdBox });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aUp; uniform float uRise; uniform vec2 uSun; varying vec2 vDxz;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.xz += uSun * aUp * uRise; transformed.y += 0.04; vDxz = position.xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nuniform float uDusk, uSd; uniform vec4 uSdBox; varying vec2 vDxz; ${SD_AT}`).replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.a *= (1.0 - uDusk) * (1.0 - smoothstep(0.0, 0.5, sdAt(vDxz)));');
  };
  dark.customProgramCacheKey = () => 'lablocksshade2';
  const shade = new T.Mesh(geo, dark); shade.name = `${look.name}-shade`; shade.renderOrder = 2.7; shade.frustumCulled = false; shade.visible = false;
  let ready = false;
  return {
    mesh, shade, show() { ready = true; }, rise: () => uRise.value,
    update(zoom, color, glow) {
      const rise = look.rise(zoom);
      dark.opacity = look.shade * (look.thin ? look.thin(rise) : 1);
      uRise.value = rise; uMelt.value = look.melt(zoom);
      mesh.visible = ready && rise > 0.02; shade.visible = mesh.visible && windowNight.value < 0.98;
      mat.color.copy(color); mat.emissiveIntensity = glow;
    },
  };
}
