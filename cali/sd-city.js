// San Diego close up: the bay and Mission Bay, Coronado, Point Loma, downtown and the harbour, La Jolla to the border and inland to El Cajon.
// Fetched only when someone zooms in there (ground-socal.js asks for it past zoom 11). Drawn from lines and outlines, not from a picture, in the
// colours of the Los Angeles basin (la-basin.js), so shore, streets and freeways stay crisp at any zoom.
// Real (OpenStreetMap, baked by tools/cali/socal-ground/sd_extract.py and sd_bake.py): the shore, every street, freeway, runway, railway, pier, park and
// lake; the place, size, turn and use of the larger buildings; how much of each 250 m square buildings cover; tree cover from ESA WorldCover.
// Estimated: most building heights (few are mapped here) and all road widths; farther out roads are drawn wider than life so they can be seen.
// Illustrative: the small roofs between the streets close in, the shade from one block to the next, lit windows,
// and the heights as drawn (1.8 times life, the Coronado Bridge about twice). Towers of 22 m and more come from statewide-cities.js.
import * as T from './vendor/three.module.js';
import { sunShift } from './ground.js?v=pass31-dec25';
import { cityLook, flatShadows, put } from './sac-city.js?v=pass31-dec25';
import { due, lines, pack, rest } from './la-city.js?v=pass31-dec25';
import { moonlit } from './surround.js?v=pass31-dec25';
import { buildHills, buildNear } from './sd-near.js?v=pass31-dec25';
import { sdBox, sdShow, sdTall } from './socal-blocks.js?v=pass31-dec25';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const breathe = () => new Promise((r) => setTimeout(r, 0));
// kinds: 0 main street (20 the wider ones), 1 avenue, 2 ramp, 3 freeway, 5 small street, 8 rail, 9 runway, 10 pier; half widths in km
const HALF = { 0: 0.0056, 20: 0.0076, 1: 0.0096, 2: 0.0040, 3: 0.0125, 5: 0.0048, 8: 0.0026, 9: 0.027, 10: 0.0035 };
const LOT = 0.0175, SHOP = 0.032;
const NOISE = `float bh(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float bn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(bh(i), bh(i + vec2(1.0, 0.0)), f.x), mix(bh(i + vec2(0.0, 1.0)), bh(i + 1.0), f.x), f.y); }`;
const EDGE = 'float edgeOf(vec2 xz) { vec2 g = (xz - uSdBox.xy) * uSdBox.zw, e = smoothstep(0.0, 0.05, min(g, 1.0 - g)); e.y = mix(e.y, smoothstep(0.0, 0.05, g.y) * smoothstep(0.0, 0.004, 1.0 - g.y), smoothstep(-1.0, 1.0, xz.x - uLine.x)); return e.x * e.y * smoothstep(0.0, 0.08, dot(xz - uLine.xy, uLine.zw)); }';

// ---- the land painted once, as plain facts: red is water, green parks and lawns, blue paving (works and shops a little, piers fully)
const FACT = { 13: '#000000', 7: '#00002c', 6: '#000058', 12: '#003848', 1: '#00b000', 3: '#009000', 2: '#00e000', 9: '#ff0000', 14: '#0000ff' };
function paint(g, w, h, k, x0, z0, kinds, counts, pts, fact) {
  g.fillStyle = '#ff0000'; g.fillRect(0, 0, w, h);
  for (let i = 0, a = 0; i < kinds.length; i++) { g.fillStyle = fact[kinds[i]]; g.beginPath(); for (let q = 0; q < counts[i]; q++, a += 2) { const x = (pts[a] - x0) * k, y = (pts[a + 1] - z0) * k; if (q) g.lineTo(x, y); else g.moveTo(x, y); } g.closePath(); g.fill(); }
}
async function facts(d, polys, isPhone) {
  const w = isPhone ? 2048 : 3072, k = w / (d.x1 - d.x0), h = Math.round((d.z1 - d.z0) * k), look = { premultiplyAlpha: 'none', colorSpaceConversion: 'none' };
  const job = [w, h, k, d.x0, d.z0, Uint8Array.from(d.polyK), Uint32Array.from(polys, (p) => p.length), Float32Array.from(polys.flat(2)), FACT]; let bmp = null, url = '', worker = null;
  // painted off the page's own thread, so arriving never waits on it; on the page only where a browser cannot
  try {
    url = URL.createObjectURL(new Blob([`${paint}\nonmessage = async (e) => { const [w, h] = e.data, c = new OffscreenCanvas(w, h), g = c.getContext('2d', { alpha: false, willReadFrequently: true }); paint(g, ...e.data); const b = await createImageBitmap(c, ${JSON.stringify(look)}); postMessage(b, [b]); };`], { type: 'text/javascript' }));
    worker = new Worker(url); bmp = await new Promise((ok, no) => { worker.onmessage = (e) => ok(e.data); worker.onerror = no; setTimeout(no, 8000); worker.postMessage(job); });
  } catch { bmp = null; }
  worker?.terminate(); if (url) URL.revokeObjectURL(url);
  if (!bmp) { const c = document.createElement('canvas'); c.width = w; c.height = h; paint(c.getContext('2d', { alpha: false }), ...job); bmp = await createImageBitmap(c, look); }
  const t = new T.Texture(bmp); t.flipY = false; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.colorSpace = T.NoColorSpace; t.needsUpdate = true; return t;
}

// The ground: the sheet's own surface (its very triangles) over the city, wearing the drawn picture. Open sea and the far rim stay the sheet's.
function surface(d, s) {
  const { grid, under } = s, i0 = Math.floor((d.x0 - grid.x0) / grid.sx), i1 = Math.ceil((d.x1 - grid.x0) / grid.sx), j0 = Math.floor((d.z0 - grid.z0) / grid.sz), j1 = Math.min(grid.nz, Math.ceil((d.z1 - grid.z0) / grid.sz)), w = i1 - i0 + 1, h = j1 - j0 + 1;
  const pos = [], uv = [], nor = [], idx = [];
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x = grid.x0 + (i0 + i) * grid.sx, z = grid.z0 + (j0 + j) * grid.sz; pos.push(x, under(x + 1e-5, z + 1e-5), z); uv.push((i0 + i) / grid.nx, (j0 + j) / grid.nz); nor.push(0, 1, 0);
    if (i < w - 1 && j < h - 1) { const a = j * w + i, c = a + w; idx.push(a, c, a + 1, a + 1, c, c + 1); }
  }
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); return geo;
}
// after dark: single windows, porch and street lamps between downtown and the suburbs. Drawn from how built-up the land is, not mapped lamp by lamp. A point keeps about
// one pixel at any distance, and their spacing follows the zoom, one set fading into the next, so they neither clump nor crawl. p: km; k: chance of a lamp; px: km to a pixel
const LAMPS = `vec3 lampSet(vec2 p, float cell, float k, mat2 toPx, float size) { vec2 i = floor(p / cell); vec4 r = vec4(bh(i), bh(i + 17.3), bh(i.yx + 41.7), bh(i + 73.1)); vec2 d = toPx * (p - (i + 0.22 + 0.56 * r.xy) * cell);
  return mix(vec3(1.0, 0.62, 0.28), vec3(1.0, 0.84, 0.60), r.z * r.z) * step(r.w, k) * (0.22 + 1.15 * r.z * r.x * r.x) * exp(-dot(d, d) / (size * size)); }
vec3 lampsOf(vec2 p, float k, float px) { mat2 j = mat2(dFdx(p), dFdy(p)); float det = determinant(j); if (abs(det) < 1e-12) return vec3(0.0); float l = max(log2(px * SPACE / 0.050), 0.0), a = floor(l), f = smoothstep(0.25, 0.75, l - a), size = clamp(0.80 * px / max(length(j[0]), 1e-6), 0.70, 1.7); mat2 t = inverse(j); p = mat2(0.93, 0.36, -0.36, 0.93) * p; t = t * mat2(0.93, -0.36, 0.36, 0.93);
  return lampSet(p, 0.050 * exp2(a), k, t, size) * (1.0 - f) + lampSet(p + 7.0, 0.050 * exp2(a + 1.0), k, t, size) * f; }`;
// a phone gets no homes past the close-up's edge and no small streets: there blocks, yards and roofs are painted on the ground instead (made up, turned the way the real main
// streets of that quarter run, thinner where fewer roofs are mapped), so the city thins out gradually
const BLOCKS = `uniform sampler2D uTurn;
vec3 blocksOf(vec2 xz, vec3 tone, float on, vec3 land) { float px = max(length(dFdx(xz)), length(dFdy(xz))); float built = max(land.r, 0.42 * town); on *= smoothstep(0.10, 0.30, built) * (1.0 - 0.7 * smoothstep(0.35, 0.8, land.g)); if (on < 0.01) return tone; float a = texelFetch(uTurn, ivec2((xz - uSdBox.xy) / 1.5), 0).r * 1.5708;
  vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * (xz + 400.0), B = vec2(0.170, 0.092), i = floor(q / B), f = q - i * B, m = min(f, B - f); float street = 1.0 - clamp((min(m.x, m.y) - 0.0085) / px + 0.5, 0.0, 1.0);
  vec2 L = vec2(0.0218, 0.0375), g = f - 0.0085, n = floor(g / L), c = g - (n + 0.5) * L; float h = bh(i * 9.0 + n + 3.0), v = bh(i * 7.0 + n.yx * 3.0 + 11.0), quarter = bh(i + 29.0); vec2 half_ = vec2(0.0076 + 0.0020 * v, 0.0078 + 0.0034 * h);
  c.y += (n.y > 0.5 ? -1.0 : 1.0) * 0.006; vec2 e = clamp((half_ - abs(c)) / px + 0.5, 0.0, 1.0), s = clamp((half_ - abs(c - vec2(-0.0032, 0.0040))) / px + 0.5, 0.0, 1.0); float here = step(v, 0.45 + 1.0 * built) * (1.0 - street), roof = e.x * e.y * here, shade = s.x * s.y * here;
  vec3 r = h > 0.62 ? vec3(0.520, 0.255, 0.155) : h > 0.34 ? vec3(0.660, 0.605, 0.500) : h > 0.14 ? vec3(0.415, 0.385, 0.340) : vec3(0.800, 0.765, 0.690), yard = mix(vec3(0.345, 0.312, 0.205), vec3(0.195, 0.245, 0.105), clamp(0.25 + land.b + 0.6 * (quarter - 0.4), 0.0, 1.0));
  vec3 o = mix(mix(yard, vec3(0.430, 0.412, 0.360), street), vec3(0.120, 0.110, 0.085), shade * 0.55); o = mix(o, r, roof);
  float fine = 1.0 - smoothstep(0.011, 0.024, px); vec3 flat_ = tone * (1.0 + 0.34 * (quarter - 0.5) + 0.09 * street); return mix(tone, mix(flat_, o, fine * 0.92), on * (1.0 - smoothstep(0.030, 0.070, px))); }`;
function ground(d, s, u, dusk, moon) {
  const geo = surface(d, s);
  const mat = new T.MeshStandardMaterial({ map: s.wide, roughness: 0.93, metalness: 0, transparent: true, normalMap: s.bump, normalMapType: T.ObjectSpaceNormalMap, emissive: new T.Color('#ffffff'), emissiveIntensity: 1, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2, depthWrite: false });
  mat.onBeforeCompile = (q) => {
    Object.assign(q.uniforms, u);
    q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vXz;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvXz = position.xz;');
    q.fragmentShader = q.fragmentShader.replace('#include <common>', `#include <common>
varying vec2 vXz; uniform float uShow, uDusk, uFarLook, uFine, uCity, uReach, uPx; uniform vec4 uSdBox, uLine, uOldBox; uniform sampler2D uFacts, uCover, uOld, uOldN; uniform vec2 uCore; float town, water, park, field; vec3 land;
${NOISE}
${LAMPS}
${s.isPhone ? BLOCKS : ''}
${EDGE}`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(mix(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), 0.55 * town));')
      .replace('#include <map_fragment>', `
{ vec2 g = (vXz - uSdBox.xy) * uSdBox.zw, o = (vXz - uOldBox.xy) * uOldBox.zw; vec3 f = texture2D(uFacts, g).rgb, own = texture2D(uOld, o).rgb, low = textureLod(uOld, o, LOD).rgb;
  land = texture2D(uCover, g).rgb; water = f.r; park = clamp(f.g * 1.15, 0.0, 1.0);
  town = max(smoothstep(0.06, 0.24, land.r), smoothstep(1.16, 1.36, low.r / max(low.g, 0.01)) * (1.0 - smoothstep(0.9, 1.05, low.b / max(low.r, 0.01)))) * (1.0 - water);
  // illustrative: districts and blocks are never quite one colour
  float patch_ = bn(vXz * 1.3 + 90.0) - 0.5, plot = bn(vXz * vec2(5.3, 4.1) + 40.0) - 0.5, yard = bn(vXz * 17.0) - 0.5;
  vec3 tone = mix(vec3(0.468, 0.414, 0.322), vec3(0.545, 0.428, 0.296), uFarLook);
  tone *= mix(1.10, 0.80, smoothstep(0.12, 0.50, land.r)) * (1.0 + 0.26 * plot + 0.18 * yard); tone *= 1.0 + patch_ * vec3(0.24, 0.08, -0.16);
  // illustrative: quarters of clay roofs, of pale concrete and of older gray-brown streets, each a few kilometres wide, with blocks of their own inside
  // real: the densest streets are the grayest, loosely built ones the warmest
  float w = max(fwidth(vXz.x), fwidth(vXz.y)), full = smoothstep(0.06, 0.26, land.r), plots = 0.5 + 0.5 * (1.0 - smoothstep(0.045, 0.13, w)); vec2 lots = vXz + 400.0; float a2 = bh(floor(lots / vec2(0.135, 0.105)) + 3.0);
  { float q1 = smoothstep(0.54, 0.66, bn(vXz * 0.62 + 17.0)), q2 = smoothstep(0.50, 0.64, bn(vXz * 0.55 + 61.0)), dense = smoothstep(0.30, 0.62, land.r), block = bh(floor(mat2(0.94, 0.34, -0.34, 0.94) * vXz / vec2(0.62, 0.44)) + 5.0);
    tone = mix(tone, vec3(0.402, 0.384, 0.346) * (1.0 + 0.24 * plot), max(0.62 * dense, 0.78 * q2 * (1.0 - q1))); tone *= mix(vec3(1.0), vec3(1.08, 0.84, 0.66), q1 * (1.0 - 0.6 * dense) * 0.62); tone *= 1.0 + 0.22 * (block - 0.5) * full * (1.0 - smoothstep(0.10, 0.30, w));
    float a1 = bh(floor(lots / vec2(0.046, 0.038))); vec3 m1 = a1 > 0.70 ? vec3(1.30, 1.28, 1.22) : a1 > 0.36 ? vec3(0.96, 0.92, 0.86) : vec3(0.62, 0.70, 0.56);
    tone *= mix(vec3(1.0), m1, 0.62 * full * (1.0 - smoothstep(0.016, 0.046, w))); tone *= 1.0 + (a2 - 0.5) * 0.42 * full * (1.0 - smoothstep(0.045, 0.13, w));
    // gardens and street trees gather in patches
    tone = mix(tone, vec3(0.205, 0.268, 0.112) * (0.8 + 0.5 * a2), full * (1.0 - land.g) * 0.85 * smoothstep(0.43, 0.60, bn(vXz * 2.6 + 70.0) * 0.68 + bn(vXz * 8.0) * 0.32) * smoothstep(-0.05, 0.22, land.b)); }
  // downtown stands on darker paving, so its pale towers read from farther out
  { vec2 q = vXz - uCore; tone = mix(tone, vec3(0.300, 0.280, 0.250) * (1.0 + 0.3 * plot), 0.72 * exp(-dot(q, q) / 1.3)); }
  tone = mix(tone, mix(vec3(0.262, 0.292, 0.158), vec3(0.330, 0.322, 0.170), uFarLook), smoothstep(0.06, 0.48, land.b) * 0.86);
  // close in, yards and gardens between the homes; works and shops stand on cool gray paving at every distance
  { vec2 q = vXz - uCore; tone = mix(tone, mix(vec3(0.350, 0.318, 0.215), vec3(0.232, 0.262, 0.122), smoothstep(0.04, 0.50, land.b) * 0.7 + 0.5 * yard + 0.15) * (1.0 + 0.2 * plot), 0.80 * uCity * (1.0 - 0.85 * exp(-dot(q, q) / 1.6))); }
  // real land use: works and warehouses on cool blue-gray ground with paler sheds among them, shops on pale paving
  { float shops = clamp(f.b * 2.5, 0.0, 1.0), works = max(smoothstep(0.35, 0.75, land.g) * smoothstep(0.03, 0.16, land.r), shops * step(WORKS - 0.02, f.b) * step(f.b, WORKS + 0.02)), shed = step(0.58, a2) * plots;
    tone = mix(tone, vec3(0.415, 0.418, 0.412) * (1.0 + 0.22 * plot), shops * 0.86); tone = mix(tone, mix(vec3(0.262, 0.298, 0.332), vec3(0.450, 0.484, 0.508), 0.12 + 0.72 * shed) * (1.0 + 0.30 * plot), works * 0.90); }
${s.isPhone ? '  tone = blocksOf(vXz, tone, 1.0 - uCity * (1.0 - smoothstep(uReach - 2.4, uReach - 0.4, distance(vXz, uCore))), land);' : ''}
  // canyons and open hills keep the satellite's green and tan, without the soft wide roads of the old picture, broken up by dry brush
  float brush = smoothstep(0.34, 0.66, 0.6 * bn(vXz * 4.3) + 0.4 * bn(vXz.yx * 13.0 + 7.0)); vec3 hill = min(own, low * 1.10 + 0.01); if (hill.b > hill.r) hill = vec3(0.30, 0.29, 0.17);
  hill = mix(hill, dot(hill, vec3(0.30, 0.59, 0.11)) * mix(vec3(0.92, 0.98, 0.56), vec3(1.42, 1.20, 0.80), brush), 0.62);
  vec3 c = mix(hill, tone, town);
  c = mix(c, mix(vec3(0.190, 0.262, 0.086), vec3(0.262, 0.330, 0.112), clamp(0.5 + yard + 0.7 * plot, 0.0, 1.0)) * (f.g > 0.8 ? vec3(1.05, 1.18, 1.0) : vec3(1.0)), park * 0.86);
  c = mix(c, vec3(0.45, 0.43, 0.39), smoothstep(0.75, 1.0, f.b));
  // airfields: mown dry grass, so the runways stand on clean ground instead of the old picture's soft ones
  field = 1.0 - smoothstep(0.035, 0.075, length(f.gb - vec2(0.2196, 0.2824))); c = mix(c, vec3(0.392, 0.372, 0.236) * (1.0 + 0.16 * plot + 0.10 * yard), 0.94 * field);
  // the bay: the sheet's own water where it has some; a crisp edge of the same blue where its soft shore spilled over
  float sea = smoothstep(0.08, 0.24, own.b - own.r); vec3 blue = mix(vec3(0.058, 0.210, 0.295), own, sea);
  c = mix(c, blue, water);
  c *= mix(vec3(1.0), mix(vec3(0.27, 0.26, 0.275), vec3(1.9, 1.75, 1.75), water), uDusk * max(town, water));
  diffuseColor.rgb *= c; diffuseColor.a *= uShow * edgeOf(vXz) * (1.0 - water * sea); }`)
      // after dark all built land keeps one soft, even glow of windows and porch lights (from how built-up it is, not mapped lamp by lamp), as in
      // la-basin.js; streets are only the thin lines drawn over it, never a halo, and downtown is the brightest place
      .replace('#include <emissivemap_fragment>', `{ vec2 q = vXz - uCore, p = vXz + 400.0; float core = exp(-dot(q, q) / 1.5), w = max(fwidth(vXz.x), fwidth(vXz.y)), r = max(land.r, max(land.g * 0.22, 0.16 * town));
  float grain = mix(0.35 + 1.3 * bh(floor(p / vec2(0.062, 0.048))), 1.0, smoothstep(0.018, 0.045, w)) * mix(0.70 + 0.6 * bh(floor(p / vec2(0.21, 0.17)) + 7.0), 1.0, smoothstep(0.06, 0.14, w));
  vec3 lamps = mix(vec3(1.0, 0.70, 0.40), vec3(1.0, 0.76, 0.48), uFarLook) * mix(0.024, 0.036, uFarLook) * smoothstep(0.02, 0.24, r) * (0.75 + 0.45 * r) * grain * town * (1.0 - 0.75 * park) + vec3(0.34, 0.215, 0.105) * core * (1.0 - water) * (0.55 + 0.45 * grain);
  float some = town * (1.0 - water) * (1.0 - 0.94 * park) * (1.0 - field); if (uDusk > 0.0 && some > 0.02) lamps += lampsOf(p, some * (0.20 + 0.72 * smoothstep(0.02, 0.45, r)), uPx) * mix(0.42, 0.52, uFarLook) * (1.0 - 0.6 * core) * (1.0 - 0.45 * uCity * (1.0 - smoothstep(uReach - 1.0, uReach, distance(vXz, uCore))));
  totalEmissiveRadiance = lamps * uDusk; }`);
    for (const [k, v] of [['LOD', s.isPhone ? '3.2' : '4.2'], ['SPACE', s.isPhone ? '4.0' : '4.6'], ['WORKS', (parseInt(FACT[6].slice(5), 16) / 255).toFixed(4)]]) q.fragmentShader = q.fragmentShader.replaceAll(k, v);
  };
  mat.customProgramCacheKey = () => `sdground4${!!s.isPhone}`; moonlit(mat, dusk, moon);
  const m = new T.Mesh(geo, mat); m.name = 'sd-ground'; m.renderOrder = 2.45; return m;
}

// South of the border: calm land, one low town tone and a few real main roads, kept quieter than San Diego by day and dimmer after dark.
// Real: relief, how built-up it is, water and roads (tools/cali/socal-ground/sd_south.py). The land lies flat, on the sheet surround.js draws.
const SOUTH_Y = -0.742;
async function south(u, maxAnisotropy) {
  const [d, tex] = await Promise.all([pack('sd-south'), new T.TextureLoader().loadAsync('./ground-socal/sd-south.webp?v=pass31-dec25')]);
  tex.flipY = false; tex.colorSpace = T.NoColorSpace; tex.anisotropy = maxAnisotropy; const W = d.x1 - d.x0, H = d.z1 - d.z0;
  const uniforms = { ...u, uSouth: { value: tex }, uSoBox: { value: new T.Vector4(d.x0, d.z0, 1 / W, 1 / H) } };
  const HEAD = `varying vec2 vXz; uniform float uShow, uDusk, uFarLook; uniform vec4 uLine, uSoBox; uniform sampler2D uSouth;
float rimOf(vec2 xz) { vec2 g = (xz - uSoBox.xy) * uSoBox.zw; return uShow * smoothstep(0.0, 0.10, g.x) * smoothstep(0.0, 0.22, 1.0 - g.x) * smoothstep(0.0, 0.26, 1.0 - g.y) * (1.0 - smoothstep(1.4, 2.4, dot(xz - uLine.xy, uLine.zw))); }`;
  const mat = new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 vXz; void main() { vXz = (modelMatrix * vec4(position, 1.0)).xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: `${HEAD}
${NOISE}
void main() {
  float a = rimOf(vXz); if (a < 0.003) discard; vec3 f = texture2D(uSouth, (vXz - uSoBox.xy) * uSoBox.zw).rgb; float town = smoothstep(0.18, 0.62, f.r), plot = bn(vXz * vec2(5.3, 4.1) + 40.0) - 0.5, brush = bn(vXz * 1.9) - 0.5, wet = clamp((f.b - 0.5) / max(fwidth(f.b), 0.02) + 0.5, 0.0, 1.0);
  float relief = 1.0 + 1.15 * (f.g - 0.5) * (1.0 - 0.55 * town);
  vec3 c = mix(mix(vec3(0.315, 0.280, 0.150), vec3(0.235, 0.232, 0.110), 0.5 + brush), vec3(0.385, 0.328, 0.218) * (1.0 + 0.16 * plot), town * 0.88) * relief;
  vec3 night = mix(c * vec3(0.085, 0.092, 0.100), vec3(0.036, 0.027, 0.018) * (1.0 + 0.5 * plot), town);
  c = mix(c, night, uDusk); a *= 1.0 - wet;
  gl_FragColor = linearToOutputTexel(vec4(c, a)); }` });
  const plane = new T.Mesh(new T.PlaneGeometry(W, H).rotateX(-Math.PI / 2), mat); plane.position.set(d.x0 + W / 2, SOUTH_Y, d.z0 + H / 2); plane.renderOrder = 0.95; plane.name = 'sd-south';
  const list = []; for (const [i, p] of (await lines(d.wayN, d.wayX, d.wayZ, d, 0.01)).entries()) for (let q = 1; q < p.length; q++) list.push(p[q - 1][0], SOUTH_Y, p[q - 1][1], p[q][0], SOUTH_Y, p[q][1], [0.006, 0.008, 0, 0.012][d.wayK[i]], d.wayK[i], 0, 0);
  const road = new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, depthTest: true, toneMapped: false, side: T.DoubleSide, vertexShader: `attribute vec3 aA, aB; attribute vec4 aI; uniform float uPx, uDusk; varying vec2 vXz; varying vec4 vS; varying float vKind;
void main() { vec2 dir = aB.xz - aA.xz; float len = length(dir), hw = max(aI.x, uPx * (aI.y == 3.0 ? 0.72 : aI.y == 1.0 ? 0.55 : 0.42) * mix(1.0, 0.75, uDusk)), e = hw + uPx; dir /= max(len, 1e-6);
  float along = position.x * (len + 2.0 * e) - e, x = position.z * e; vXz = aA.xz + dir * along + vec2(-dir.y, dir.x) * x; vS = vec4(along, x, len, hw); vKind = aI.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(vXz.x, aA.y + 0.002, vXz.y, 1.0); }`, fragmentShader: `${HEAD}
varying vec4 vS; varying float vKind;
void main() { float d = length(vec2(max(0.0, max(-vS.x, vS.x - vS.z)), vS.y)), aa = clamp((vS.w - d) / max(length(vec2(dFdx(d), dFdy(d))), 1e-6) + 0.5, 0.0, 1.0), big = step(2.5, vKind);
  vec3 day = mix(vec3(0.520, 0.440, 0.320), vec3(0.245, 0.225, 0.195), big), night = vec3(1.0, 0.58, 0.25) * mix(0.080, 0.150, big);
  gl_FragColor = linearToOutputTexel(vec4(mix(day, night, uDusk), aa * rimOf(vXz) * mix(0.62, 0.85, big))); }` });
  const ways = new T.Mesh(strips(list), road); ways.renderOrder = 0.96; ways.name = 'sd-south'; ways.frustumCulled = false; return [plane, ways, tex];
}

// Every stretch of road is one flat strip, given its width by the graphics card.
const STRIP = (() => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, -1, 1, 0, -1, 0, 0, 1, 1, 0, 1], 3)); g.setIndex([0, 2, 1, 1, 2, 3]); return g; })();
function strips(list) {      // list: ax, ay, az, bx, by, bz, half width, kind, km along the street, street number
  const g = new T.InstancedBufferGeometry(), a = new Float32Array(list), b = new T.InstancedInterleavedBuffer(a, 10); g.index = STRIP.index; g.setAttribute('position', STRIP.attributes.position); g.instanceCount = a.length / 10;
  g.setAttribute('aA', new T.InterleavedBufferAttribute(b, 3, 0)); g.setAttribute('aB', new T.InterleavedBufferAttribute(b, 3, 3)); g.setAttribute('aI', new T.InterleavedBufferAttribute(b, 4, 6));
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (let i = 0; i < a.length; i += 10) { x0 = Math.min(x0, a[i], a[i + 3]); x1 = Math.max(x1, a[i], a[i + 3]); z0 = Math.min(z0, a[i + 2], a[i + 5]); z1 = Math.max(z1, a[i + 2], a[i + 5]); }
  g.boundingSphere = new T.Sphere(new T.Vector3((x0 + x1) / 2, 0.1, (z0 + z1) / 2), Math.hypot(x1 - x0, z1 - z0) / 2 + 0.6); return g;
}
const HASH = `uint mixUp(uint n) { n = (n ^ (n >> 16)) * 0x45d9f3bu; n = (n ^ (n >> 16)) * 0x45d9f3bu; return n ^ (n >> 16); }
vec4 lotHash(float k, float side, float seed) { uint h = mixUp(uint(k) * 15838u + (side > 0.0 ? 7919u : 0u) + uint(seed) * 104729u); return vec4(uvec4(h, h >> 8, h >> 16, h >> 24) & 255u) / 255.0; }`;
function streets(u, roof) {
  // forceSinglePass: without it three.js draws a see-through two-sided material twice and looks its program up anew, twice a frame for every piece
  const mat = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.94, metalness: 0, transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, polygonOffset: true, polygonOffsetFactor: -2.6, polygonOffsetUnits: -10 });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aA, aB; attribute vec4 aI; uniform float uPx, uGold, uDusk; varying vec4 vS, vK; varying vec2 vXz, vDir;')
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 1.0, 0.0);')
      .replace('#include <begin_vertex>', `
vec2 dir = aB.xz - aA.xz; float len = length(dir); dir /= max(len, 1e-6);
float kd = floor(aI.y + 0.5), hw = aI.x;
{ float least = kd == 3.0 ? 0.85 + 0.45 * uGold : kd == 1.0 ? 0.70 : kd == 0.0 ? 0.52 : kd == 2.0 ? 0.50 : kd == 5.0 ? 0.34 : kd == 9.0 ? 0.8 : 0.40; hw = max(hw, least * uPx * mix(1.0, 0.66, uDusk)); }
float ext = ${roof ? '(kd == 5.0 ? 0.036 : 0.048)' : 'hw + uPx'}, along = position.x * (len + 2.0 * ext) - ext, across = position.z * ext;
vec3 transformed = vec3(aA.xz + dir * along + vec2(-dir.y, dir.x) * across, 0.0).xzy;
transformed.y = mix(aA.y, aB.y, clamp(along / max(len, 1e-6), 0.0, 1.0)) + 0.004;
vS = vec4(along, across, len, hw); vK = vec4(kd, aI.x, aI.z + along, aI.w); vXz = transformed.xz; vDir = dir;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec4 vS, vK; varying vec2 vXz, vDir; uniform float uShow, uDusk, uFarLook, uGold, uFine, uCity, uReach, uPx; uniform vec4 uSdBox, uLine; uniform vec2 uSun, uCore; uniform sampler2D uCover;
${EDGE}
${HASH}
float mark(float d, float w) { float px = max(fwidth(d), 1e-6); return clamp((w * 0.5 + px * 0.5 - abs(d)) / px, 0.0, 1.0) * min(1.0, w / px); }
float slab(vec2 p, vec2 h, float w) { vec2 q = clamp((h - abs(p)) / w + 0.5, 0.0, 1.0); return q.x * q.y; }`)
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);')
      .replace('#include <color_fragment>', `#include <color_fragment>
float kind = floor(vK.x + 0.5), hw = vS.w, x = vS.y, seen = uShow * edgeOf(vXz); if (seen < 0.003) discard;
${roof ? `
{ float w = max(fwidth(vS.y), fwidth(vS.x)) * 0.9, small = step(4.5, kind), lot = small > 0.5 ? ${LOT} : ${SHOP}, v = abs(x), side = x > 0.0 ? 1.0 : -1.0; if (vS.x < 0.0 || vS.x > vS.z || vK.z < 0.0) discard;
  float k = floor(vK.z / lot), f = vK.z - (k + 0.5) * lot; vec4 r = lotHash(k, side, vK.w); vec3 land = texture2D(uCover, (vXz - uSdBox.xy) * uSdBox.zw).rgb; float here = step(r.x, land.r * mix(1.55, 1.9, small)) * (1.0 - 0.9 * step(0.5, land.g) * small);
  vec2 half_ = small > 0.5 ? vec2(lot * (0.29 + 0.13 * r.y), 0.0050 + 0.0028 * r.z) : vec2(lot * (0.34 + 0.14 * r.y), 0.008 + 0.006 * r.z), p = vec2(f, v - (small > 0.5 ? 0.0125 : 0.0135) - half_.y);
  vec2 sun = vec2(dot(uSun, vDir), dot(uSun, vec2(-vDir.y, vDir.x)) * side) * (small > 0.5 ? 0.009 : 0.013); float roof = slab(p, half_, w) * here, shade = slab(p - sun, half_, w) * here * (1.0 - uDusk) * 0.5;
  vec3 warm = r.w > 0.55 ? vec3(0.500, 0.235, 0.140) : r.w > 0.28 ? vec3(0.610, 0.539, 0.423) : vec3(0.290, 0.275, 0.250), flat_ = r.w > 0.6 ? vec3(0.760, 0.672, 0.515) : r.w > 0.3 ? vec3(0.624, 0.578, 0.497) : vec3(0.584, 0.440, 0.320);
  vec3 c = mix(flat_, mix(warm, vec3(0.50, 0.46, 0.39), 0.15 + 0.40 * r.y), small) * (0.9 + 0.2 * r.z), o = mix(vec3(0.30, 0.30, 0.15), vec3(0.165, 0.215, 0.090), land.b);
  float a = small * smoothstep(0.05, 0.3, land.r) * (1.0 - smoothstep(0.030, 0.036, v)) * 0.30 * (1.0 + land.b); o = mix(o, vec3(0.085, 0.075, 0.060), shade / max(a + shade * (1.0 - a), 1e-3)); a += shade * (1.0 - a); o = mix(o, c, roof); a = max(a, roof);
  // too small to tell apart, roofs, yards and shade come to one quiet tone, so a block still reads as a block
  float far = smoothstep(0.006, 0.013, w), full = smoothstep(0.04, 0.34, land.r) * (1.0 - smoothstep(0.028, small > 0.5 ? 0.036 : 0.046, v)) * 0.50;
  diffuseColor.rgb = mix(o, mix(mix(vec3(0.300, 0.282, 0.205), vec3(0.200, 0.222, 0.120), land.b), vec3(0.40, 0.385, 0.345), 1.0 - small), far) * mix(1.0, 0.40, uDusk); diffuseColor.a = mix(a, full * (1.0 - 0.7 * uDusk), far) * seen * uFine * (1.0 - uCity * (1.0 - smoothstep(uReach - 0.5, uReach, distance(vXz, uCore)))); }`
    : `
{ float d = length(vec2(max(0.0, max(-vS.x, vS.x - vS.z)), x)), w = max(length(vec2(dFdx(d), dFdy(d))), 1e-6), aa = clamp((hw - d) / w + 0.5, 0.0, 1.0);
  vec3 c = kind == 3.0 ? vec3(0.255, 0.250, 0.238) : kind == 2.0 ? vec3(0.300, 0.293, 0.275) : kind == 1.0 ? vec3(0.430, 0.415, 0.375) : kind == 5.0 ? vec3(0.350, 0.330, 0.290) : kind == 0.0 ? vec3(0.500, 0.478, 0.425) : kind == 8.0 ? vec3(0.27, 0.24, 0.20) : kind == 10.0 ? vec3(0.62, 0.59, 0.52) : vec3(0.150, 0.152, 0.160);
  // from farther out cream streets and gray freeways; the wide picture's gold (uGold) is gone by zoom 30
  vec3 wide = kind == 3.0 ? mix(vec3(0.300, 0.292, 0.272), vec3(0.66, 0.45, 0.19), uGold) : kind == 2.0 ? mix(vec3(0.34, 0.33, 0.31), vec3(0.64, 0.48, 0.26), uGold) : kind == 5.0 ? vec3(0.64, 0.565, 0.44) : vec3(0.70, 0.625, 0.49);
  if (kind < 5.5) c = mix(c, wide, uFarLook);
  if (kind == 3.0) { float inner = hw - 0.0022, near = 1.0 - uFarLook, lane = mark(mod(x + inner, 0.0041) - 0.00205, 0.0007) * step(abs(x), inner - 0.002); c = mix(c, vec3(0.86, 0.84, 0.76), max(mark(abs(x) - inner, 0.0009), lane * 0.55) * near); }
  else if (kind == 9.0) c = mix(c, vec3(0.80), max(max(mark(x, 0.0024) * step(0.45, fract(vK.z / 0.075)), mark(abs(x) - hw + 0.0035, 0.0022)), step(0.02, min(vS.x, vS.z - vS.x)) * step(min(vS.x, vS.z - vS.x), 0.075) * step(0.5, fract(x / 0.0075)) * step(abs(x), hw - 0.006) * step(0.4, vS.z)) * 0.85);
  diffuseColor.rgb = c * mix(1.0, kind == 9.0 ? 0.62 : kind > 5.5 ? 0.30 : 0.16, uDusk);
  // a street thinner than its line on the screen is drawn fainter instead
  float thin = kind == 5.0 ? mix(0.42, 1.0, smoothstep(0.12, 1.0, vK.y / hw)) : kind == 8.0 ? 0.5 : kind == 3.0 || kind == 9.0 ? 1.0 : mix(0.62, 1.0, smoothstep(0.2, 1.0, vK.y / hw));
  if (kind == 5.0 || kind == 0.0) thin *= 1.0 - 0.45 * uDusk * uFarLook;
  diffuseColor.a = aa * seen * thin * (kind == 5.0 ? 1.0 - 0.4 * uDusk : 1.0); }`}`)
      .replace('#include <emissivemap_fragment>', roof ? '#include <emissivemap_fragment>' : `#include <emissivemap_fragment>
if (kind < 5.5 && uDusk > 0.0) {      // close in single lamps; from farther out the whole road glows
  float gap = kind == 3.0 ? 0.105 : kind == 1.0 ? 0.062 : 0.078, k = vK.z / gap, far = smoothstep(0.22, 0.60, fwidth(k)); vec2 p = vec2((fract(k) - 0.5) * gap, x - (mod(floor(k), 2.0) * 2.0 - 1.0) * hw * 0.55), q = vXz - uCore; float d = dot(p, p);
  float lit = mix(1.05 * exp(-d / 0.000030) + 0.17 * exp(-d / 0.00085), 0.14, far), glow = kind == 3.0 ? 0.25 : kind == 1.0 ? 0.150 : kind == 2.0 ? 0.10 : kind == 5.0 ? 0.075 : 0.110;
  totalEmissiveRadiance += uDusk * mix(vec3(1.0, 0.64, 0.32) * (lit + 0.085) * 0.62, vec3(1.0, 0.60, 0.27) * glow, uFarLook) * (1.0 + 0.8 * exp(-dot(q, q) / 1.5)); }
if (kind == 9.0 && uDusk > 0.0) {      // runways: quiet white lights along both edges (about 60 m apart, fewer from farther out), green where a landing starts; illustrative
  float gap = 0.060 * exp2(max(ceil(log2(uPx * 5.0 / 0.060)), 0.0)), wide_ = hw - 0.0030, near = smoothstep(1.2, 2.6, wide_ / uPx), size = max(0.0030, 0.62 * uPx); vec2 e = vec2((fract(vS.x / gap) - 0.5) * gap, mix(x, abs(x) - wide_, near)), t = vec2(min(vS.x, vS.z - vS.x) - size, (fract(x / 0.012) - 0.5) * 0.012);
  float on = step(0.0, vS.x) * step(vS.x, vS.z); totalEmissiveRadiance += uDusk * on * (vec3(1.0, 0.90, 0.72) * 0.46 * exp(-dot(e, e) / (size * size)) + vec3(0.18, 0.80, 0.45) * 0.30 * exp(-t.x * t.x / (size * size)) * near * step(0.4, vS.z)); }`);
  };
  mat.customProgramCacheKey = () => `sdstreets3${roof}`; return mat;
}

const FLAT = ['#e6dfd0', '#d8c7aa', '#cfcac0', '#c9a890', '#f0ece2', '#b9b4aa', '#dcc4a8'], SHED = ['#dad9d4', '#c4c8c9', '#eae7df', '#aeb5b8', '#c9c2b4'];
const mixUp = (n) => { n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };

// sheet: what ground-socal.js lends (its surface, pictures and relief)
export async function buildSdCity({ sheet, dusk, moon, latLonToWorld, isPhone, maxAnisotropy, warm, onDirty }) {
  const d = await pack('sd-city'), group = new T.Group(); group.name = 'sd-city'; group.visible = false;
  const { under } = sheet, core = latLonToWorld(32.7160, -117.1625), floor = (x, z) => Math.max(0.012, under(x, z));
  const polys = await lines(d.polyN, d.polyX, d.polyZ, d, 0.005), tex = await facts(d, polys, isPhone); tex.anisotropy = maxAnisotropy; await breathe();
  const cells = new Uint8Array(d.gw * d.gh * 4);
  for (let j = 0; j < d.gh; j++) { if (due()) await rest(); for (let i = 0; i < d.gw; i++) {      // built, works, leafy; leafiness comes on squares twice as wide
    const k = j * d.gw + i, u = clamp((i - 0.5) / 2, 0, d.lw - 1.001), v = clamp((j - 0.5) / 2, 0, d.lh - 1.001), a = u | 0, b = v | 0, s = u - a, t = v - b, q = b * d.lw + a;
    cells[k * 4] = d.cov[k] * 10.2; cells[k * 4 + 1] = d.work[k] * 85; cells[k * 4 + 2] = 17 * ((d.leaf[q] * (1 - s) + d.leaf[q + 1] * s) * (1 - t) + (d.leaf[q + d.lw] * (1 - s) + d.leaf[q + d.lw + 1] * s) * t); cells[k * 4 + 3] = 255;
  } }
  const cover = new T.DataTexture(cells, d.gw, d.gh); cover.magFilter = cover.minFilter = T.LinearFilter; cover.needsUpdate = true;
  const rise = { value: 0 }, u = { uShow: sdShow, uSdBox: sdBox, uLine: { value: sheet.line }, uDusk: dusk, uPx: { value: 0.03 }, uFarLook: { value: 1 }, uGold: { value: 1 }, uFine: { value: 0 }, uCity: { value: 0 }, uReach: { value: isPhone ? 4.8 : 8 }, uTurn: { value: null }, uSun: (sunShift.value ||= new T.Vector2(), sunShift),
    uCover: { value: cover }, uFacts: { value: tex }, uOld: { value: sheet.day }, uOldN: sheet.night, uOldBox: { value: sheet.box }, uCore: { value: new T.Vector2(...core) } };
  group.add(ground(d, { ...sheet, isPhone }, u, dusk, moon)); await breathe();

  // ---- streets into strips; on hills they are cut short enough to lie on the land
  const N = isPhone ? 1 : 4, tiles = Array.from({ length: N * N }, () => []), big = [], rows = []; let street = 0, tick = 0;
  const lay = async (p, kind, half) => {
    street++; let along = 0, a = p[0], ya = floor(a[0], a[1]);
    for (let i = 1; i < p.length; i++) {
      if ((++tick & 31) === 0 && due()) await rest();
      const b = p[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1e-5) continue;
      const m = Math.ceil(L / 0.13), y = [ya]; for (let q = 1; q <= m; q++) y.push(floor(a[0] + (b[0] - a[0]) * q / m, a[1] + (b[1] - a[1]) * q / m));
      for (let q = 0; q < m;) {      // as far as a straight strip stays within 3 m of the ground
        let e = q + 1; for (let t = q + 2; t <= m; t++) { let ok = true; for (let c = q + 1; c < t && ok; c++) ok = Math.abs(y[q] + (y[t] - y[q]) * (c - q) / (t - q) - y[c]) < 0.003; if (!ok) break; e = t; }
        const x0 = a[0] + (b[0] - a[0]) * q / m, z0 = a[1] + (b[1] - a[1]) * q / m, x1 = a[0] + (b[0] - a[0]) * e / m, z1 = a[1] + (b[1] - a[1]) * e / m, s = [x0, y[q], z0, x1, y[e], z1, half, kind, along + L * q / m, street];
        if (kind === 5) tiles[clamp(Math.floor((z0 - d.z0) / (d.z1 - d.z0) * N), 0, N - 1) * N + clamp(Math.floor((x0 - d.x0) / (d.x1 - d.x0) * N), 0, N - 1)].push(...s); else { big.push(...s); if (kind < 2 && !isPhone) rows.push(...s); }
        q = e;
      }
      along += L; a = b; ya = y[m];
    }
  };
  const [bx0, bz1] = latLonToWorld(32.6868, -117.1625), [bx1, bz0] = latLonToWorld(32.6985, -117.1440), crossing = [], onBridge = ([x, z]) => x > bx0 && x < bx1 && z > bz0 && z < bz1;
  const way = await lines(d.wayN, d.wayX, d.wayZ, d, 0.005), order = [8, 9, 10, 0, 20, 1, 2, 3];
  if (isPhone) {      // which way the main streets of each 1.5 km square run, for the painted blocks
    const w = Math.ceil((d.x1 - d.x0) / 1.5), h = Math.ceil((d.z1 - d.z0) / 1.5), c = new Float32Array(w * h), s = new Float32Array(w * h), out = new Uint8Array(w * h);
    for (let i = 0; i < way.length; i++) if (d.wayK[i] < 2 || d.wayK[i] === 20) for (let q = 1; q < way[i].length; q++) { const [ax, az] = way[i][q - 1], [bx, bz] = way[i][q], L = Math.hypot(bx - ax, bz - az), t = 4 * Math.atan2(bz - az, bx - ax), k = clamp(Math.floor(((az + bz) / 2 - d.z0) / 1.5), 0, h - 1) * w + clamp(Math.floor(((ax + bx) / 2 - d.x0) / 1.5), 0, w - 1); c[k] += L * Math.cos(t); s[k] += L * Math.sin(t); }
    for (let k = 0; k < w * h; k++) { let a = 0, b = 0; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) { const x = k % w + i, y = Math.floor(k / w) + j; if (x >= 0 && y >= 0 && x < w && y < h) { const f = i || j ? 0.25 : 1; a += c[y * w + x] * f; b += s[y * w + x] * f; } } out[k] = Math.round((Math.atan2(b, a) / (2 * Math.PI) + 1) % 1 * 255); }
    const t = new T.DataTexture(out, w, h, T.RedFormat); t.unpackAlignment = 1; t.needsUpdate = true; u.uTurn.value = t;
  }
  for (const kind of order) for (let i = 0; i < way.length; i++) if (d.wayK[i] === kind) {
    let p = way[i]; if (kind === 3 && p.some(onBridge)) { const k = p.map(onBridge), s = k.indexOf(true), e = k.lastIndexOf(true); if (e - s > 3) { crossing.push(p.slice(Math.max(0, s - 1), e + 2)); if (s > 1) await lay(p.slice(0, s), 3, HALF[3]); if (e < p.length - 2) await lay(p.slice(e + 1), 3, HALF[3]); continue; } }
    await lay(p, kind === 20 ? 0 : kind, HALF[kind]);
  }
  const road = streets(u, false), roofs = streets(u, true), fine = [], lanes = [], add = (geo, mat, order, into) => { const m = new T.Mesh(geo, mat); m.renderOrder = order; m.name = 'sd-streets'; into?.push(m); group.add(m); return m; };
  add(strips(big), road, 2.59); await breathe(); if (rows.length) add(strips(rows), roofs, 2.53, fine); await breathe();

  // ---- the Coronado Bridge on its real line, drawn about twice as high as life; piers under it
  if (crossing.length) {
    const p = crossing.sort((a, b) => b.length - a.length)[0], cum = [0]; for (let i = 1; i < p.length; i++) cum.push(cum[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]));
    const L = cum.at(-1), at = (s) => { let i = 1; while (i < p.length - 1 && cum[i] < s) i++; const t = clamp((s - cum[i - 1]) / Math.max(1e-6, cum[i] - cum[i - 1]), 0, 1); return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t]; };
    const n = 60, parts = [], pos = [], idx = [], along = [], W = 0.030, high = (s) => 0.024 + 0.150 * ease(0, 0.5, s / L) * ease(0, 0.40, 1 - s / L), wall = 0.016;
    for (let i = 0; i <= n; i++) { const s = L * i / n, [x, z] = at(s), [a, b] = at(Math.max(0, s - 0.02)), [c, e] = at(Math.min(L, s + 0.02)), l = Math.hypot(c - a, e - b), nx = -(e - b) / l * W, nz = (c - a) / l * W, y = high(s) + (i === 0 || i === n ? floor(x, z) - 0.018 : 0);
      pos.push(x + nx, y, z + nz, x - nx, y, z - nz, x + nx, y - wall, z + nz, x - nx, y - wall, z - nz); along.push(s, 1, 0, s, -1, 0, s, 1, 1, s, -1, 1); if (i % 3 === 1) parts.push([x, z, y, Math.atan2(nx, nz)]);
      if (i) { const q = (i - 1) * 4, r = i * 4; idx.push(q, r, q + 1, q + 1, r, r + 1, q + 2, q, r + 2, r + 2, q, r, q + 1, q + 3, r + 1, r + 1, q + 3, r + 3); } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('aAt', new T.Float32BufferAttribute(along, 3)); g.setIndex(idx); g.computeVertexNormals();
    const mat = new T.MeshStandardMaterial({ color: '#c4dcea', roughness: 0.8, side: T.DoubleSide, transparent: true, forceSinglePass: true }), deck = new T.Mesh(g, mat); deck.renderOrder = 2.95; deck.name = 'sd-bridge';
    // after dark: a dim deck with a row of lamps along each side, each with its small pool of light (illustrative, about 60 m apart)
    mat.onBeforeCompile = (q) => { q.uniforms.uDusk = dusk; q.uniforms.uPx = u.uPx; q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aAt; varying vec3 vAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = aAt;');
      q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; uniform float uDusk, uPx;').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb *= mix(vec3(1.0), vec3(0.20, 0.20, 0.22), uDusk);').replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ float gap = 0.060 * exp2(max(ceil(log2(uPx * 4.5 / 0.060)), 0.0)), two = smoothstep(1.6, 3.2, 0.030 / uPx), y = vAt.y * 0.030, size = max(0.0034, 0.66 * uPx), k = vAt.x / gap + 0.5 * step(0.0, vAt.y) * two; vec2 p = vec2((fract(k) - 0.5) * gap, mix(y, abs(y) - 0.0235, two)); float d = dot(p, p);
  totalEmissiveRadiance += uDusk * (1.0 - vAt.z) * (vec3(1.0, 0.68, 0.36) * 0.85 * exp(-d / (size * size)) + vec3(1.0, 0.62, 0.30) * 0.16 * exp(-d / 0.00042)); }`); }; mat.customProgramCacheKey = () => 'sdbridge1';
    const legs = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), new T.MeshStandardMaterial({ color: '#d3dadb', roughness: 0.9, transparent: true }), parts.length); legs.renderOrder = 2.94; legs.name = 'sd-bridge';
    parts.forEach(([x, z, y, r], i) => put(legs.instanceMatrix.array, i, x, -0.01, z, 0.013, y - 0.008, 0.050, r)); group.add(legs, deck); deck.onBeforeRender = () => { mat.opacity = legs.material.opacity = clamp(sdShow.value * 2 - 1, 0, 1); };
  }

  // ---- the larger buildings, each in its mapped place, size and turn
  const mat = cityLook(new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, metalness: 0 }), 'blocks', core, 'sd'), lift = (m, shadow) => {
    const prev = m.onBeforeCompile, key = m.customProgramCacheKey(); m.onBeforeCompile = (s, r) => { prev.call(m, s, r); s.uniforms.uRise = rise; s.uniforms.uTall = sdTall; s.uniforms.uTallAt = u.uCore; s.vertexShader = shadow ? s.vertexShader.replace('uniform vec2 uSun;', 'uniform vec2 uSun; uniform float uRise;').replace('uSun * length', 'uSun * uRise * length') : s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uRise, uTall; uniform vec2 uTallAt;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y *= uRise * (1.0 + 1.1 * uTall * exp(-dot(instanceMatrix[3].xz - uTallAt, instanceMatrix[3].xz - uTallAt) / 1.6));');
      // street light on the walls and roofs, so an unlit block is never a black speck on the lit ground
      if (!shadow) { s.uniforms.uSdDusk = dusk; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uSdDusk;').replace('#include <opaque_fragment>', 'outgoingLight += diffuseColor.rgb * vec3(0.40, 0.27, 0.15) * uSdDusk;\n#include <opaque_fragment>'); } }; m.customProgramCacheKey = () => `${key}sdrise2`; return m; };
  lift(mat, false); const parts = new Map(), stand = [], S = isPhone ? 20 : 12; let bx = 0, bz = 0;
  for (let i = 0; i < d.bW.length; i++) {
    if ((i & 127) === 0 && due()) await rest(); bx = (bx + d.bX[i]) & 65535; bz = (bz + d.bZ[i]) & 65535; const x = d.x0 + bx * 0.005, z = d.z0 + bz * 0.005, w = d.bW[i] * 0.002, e = d.bD[i] * 0.002, far = Math.hypot(x - core[0], z - core[1]);
    if (isPhone && w * e < (far < 3 ? 0.0004 : 0.0016)) continue; if ((x - sheet.line.x) * sheet.line.z + (z - sheet.line.y) * sheet.line.w < 0.5) continue;      // none past the border's soft edge
    const k = Math.floor((x - d.x0) / S) * 16 + Math.floor((z - d.z0) / S), q = [x, z, w, e, d.bR[i] / 64 * Math.PI, d.bH[i] * 0.0018, d.bU[i], i]; parts.get(k)?.push(q) ?? parts.set(k, [q]);
  }
  const cube = new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), roofline = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), col = new T.Color();
  for (const list of parts.values()) {
    const m = new T.InstancedMesh(cube, mat, list.length), sh = flatShadows(roofline, list.length, 0.34); lift(sh.material, true); m.name = sh.name = 'sd-buildings'; sh.frustumCulled = true;
    for (let i = 0; i < list.length; i++) { if ((i & 63) === 0 && due()) await rest(); const [x, z, w, e, r, h, use, n] = list[i], y = floor(x, z); put(m.instanceMatrix.array, i, x, y - 0.004, z, w, h + 0.004, e, -r); put(sh.instanceMatrix.array, i, x, y + 0.004, z, w, h, e, -r); const pal = use === 1 ? SHED : FLAT; m.setColorAt(i, col.set(pal[Math.floor(mixUp(n * 7 + 1) * pal.length)]).multiplyScalar(0.90 + 0.14 * mixUp(n * 7 + 2))); }
    m.computeBoundingSphere(); sh.boundingSphere = m.boundingSphere; stand.push(m, sh); group.add(sh, m); await breathe();
  }

  await breathe();

  // ---- the small streets come last; a phone is not sent them, and shows the main ones over the same varied ground
  if (!isPhone) try {
    const q = await pack('sd-city-more'), l = await lines(q.miniN, q.miniX, q.miniZ, d, 0.005); await breathe(); for (const p of l) await lay(p, 5, HALF[5]);
    for (const t of tiles) if (t.length) { const g = strips(t); add(g, roofs, 2.54, fine); add(g, road, 2.57, lanes); await breathe(); }
  } catch { /* the main streets stand on their own */ }

  let below = null; try { const [a, b, t] = await south(u, maxAnisotropy); group.add(a, b); below = t; } catch { /* the older picture of Baja stays */ }

  await warm(group, below ? [tex, cover, below] : [tex, cover]);
  const all = [...group.children]; let shown = 0; for (const m of all) m.visible = false;
  // ---- fetched on zooming in: sharper hills first, then the homes, trees and airfields round downtown
  let hills = null, close = null, askedHills = false, askedClose = false, came = 0;
  const askHills = async () => { askedHills = true; try { const h = await buildHills({ surface: (b) => surface(b, sheet), u, isPhone }); group.add(h.mesh); await warm(group, [h.tex]); hills = h; onDirty(); } catch (e) { console.warn('[sd-near] the hills stay as they were', e); } };
  const askClose = async () => { askedClose = true; try { const n = await buildNear({ u, floor, big, small: tiles.flat(), stand: [...parts.values()].flat(), core, isPhone }); group.add(n.group); await warm(n.group, []); close = n; n.start(onDirty, () => { came = performance.now(); globalThis.__sdNearIn = n.counts; onDirty(); }); } catch (e) { console.warn('[sd-near] the city stays as it was', e); } };
  const apply = () => { all.forEach((m, i) => { m.visible = i < shown && (!fine.includes(m) || u.uFine.value > 0.01) && (!stand.includes(m) || rise.value > 0.02) && (m.name !== 'sd-bridge' || sdShow.value > 0.5); }); };
  return {
    group, counts: { strips: (big.length + tiles.reduce((s, t) => s + t.length, 0)) / 10, buildings: stand.reduce((s, m) => s + m.count, 0) },
    // one piece a frame, and only then does it fade in
    start(done) { const next = () => { shown++; apply(); onDirty(); if (shown < all.length) requestAnimationFrame(next); else done(); }; group.visible = true; requestAnimationFrame(next); },
    update(zoom, near, kmPerPx, x, z) {
      const off = Math.hypot(x - core[0], z - core[1]); if (!askedHills && near > 20 && sdShow.value > 0.99) void askHills(); if (!askedClose && near > 46 && off < 11 && sdShow.value > 0.99) void askClose();
      hills?.set(ease(22, 36, near) * sdShow.value); if (close) { const t = came ? ease(0, 900, performance.now() - came) : 0; u.uCity.value = ease(58, 92, near) * t; close.set(u.uCity.value); if (came && t < 1) onDirty(); }
      u.uPx.value = kmPerPx; u.uGold.value = 1 - ease(16, 30, zoom); u.uFarLook.value = 1 - ease(70, 170, near); u.uFine.value = ease(20, 42, near); rise.value = ease(17, 27, zoom); sdTall.value = 1 - ease(38, 72, zoom); group.visible = shown < all.length || sdShow.value > 0.002; apply(); },
  };
}
