// The land across the border from San Diego, and the Coronado Islands: fetched with the San Diego close-up (sd-city.js).
// The relief runs on over the line at the same height, colour and light as California's sheet, then sinks into the plain land of surround.js within 30 km.
// Real: heights (AWS Terrain Tiles), land cover and how built-up it is (ESA WorldCover), water, the main roads (OpenStreetMap); baked by
// tools/cali/socal-ground/sd_border.py and sd_south.py. Illustrative: Tijuana's small streets, blocks and roofs (painted on the ground, turned the way the real main roads of each
// quarter run) and the low blocks that stand along those roads, taller in the centre (sd_tijuana.py); none of them is mapped, the finest gullies, and the lamps after dark.
import * as T from './vendor/three.module.js';
import { due, lines, pack, rest } from './la-city.js?v=pass34-dec25';
import { moonlit } from './surround.js?v=pass34-dec25';

const DIR = './ground-socal/', V = '?v=pass34-dec25', B = { x0: 198, x1: 360, d0: -1, d1: 30, w: 649, h: 125 }, I = { x0: 183, x1: 197, z0: 522, z1: 537, w: 113, h: 121 }, FOOT = -0.742;
const ease = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); }, breathe = () => new Promise((r) => setTimeout(r, 0));
const picture = async (name, aniso) => { const t = await new T.TextureLoader().loadAsync(`${DIR}${name}.webp${V}`); t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.anisotropy = aniso; return t; };

// Tijuana from close by: made-up quarters about a kilometre wide, each with its grid turned like the real main roads there (uWay), of small tightly packed
// roofs, here and there a yard, and works with long sheds in some. Meant to read as a dense town, not to show single real buildings.
const TOWN = `uniform sampler2D uWay;
vec3 townOf(vec2 xz, vec3 tone, float built, float px) { float on = smoothstep(0.24, 0.52, built) * (1.0 - smoothstep(0.034, 0.075, px)); if (on < 0.01) return tone;
  vec2 b = floor(xz / 1.1), best = vec2(0.0); float d1 = 9.0, d2 = 9.0; for (int j = -1; j < 2; j++) for (int i = -1; i < 2; i++) { vec2 c = b + vec2(i, j), p = (c + 0.15 + 0.7 * vec2(bh(c), bh(c + 31.7))) * 1.1; float d = distance(p, xz); if (d < d1) { d2 = d1; d1 = d; best = p; } else d2 = min(d2, d); }
  ivec2 sz = textureSize(uWay, 0); float a = texelFetch(uWay, clamp(ivec2((best - uSoBox.xy) / 1.5), ivec2(0), sz - 1), 0).r * 1.5708, kind = bh(best * 3.1);
  vec2 q = mat2(cos(a), -sin(a), sin(a), cos(a)) * (xz - best) + 40.0, B = vec2(0.135 + 0.060 * bh(best + 5.0), 0.0830), i = floor(q / B), f = q - i * B, m = min(f, B - f), L = vec2(0.0168, 0.0328), g = f - 0.0087;
  float street = max(1.0 - clamp((min(m.x, m.y) - 0.0080) / px + 0.5, 0.0, 1.0), 1.0 - clamp(((d2 - d1) * 0.5 - 0.012) / px + 0.5, 0.0, 1.0)), quarter = bh(i + 29.0), cluster = bh(i * 5.0 + floor(g / (L * vec2(3.0, 1.0))) + 71.0);
  vec2 n = floor(g / L), c = g - (n + 0.5) * L; float h = bh(i * 9.0 + n + 3.0), v = bh(i * 7.0 + n.yx * 3.0 + 11.0), works = step(0.86, kind) * step(0.66, quarter); vec2 half_ = vec2(0.0064 + 0.0018 * v, 0.0088 + 0.0060 * h);
  if (works > 0.5) { c = f - B * 0.5; half_ = B * vec2(0.36 + 0.10 * cluster, 0.34); h = quarter; v = 0.0; }
  vec2 e = clamp((half_ - abs(c)) / px + 0.5, 0.0, 1.0), s = clamp((half_ - abs(c - vec2(-0.0024, 0.0032))) / px + 0.5, 0.0, 1.0); float here = step(v, 0.50 + 0.75 * built) * (1.0 - street), roof = e.x * e.y * here, shade = s.x * s.y * here;
  vec3 r = works > 0.5 ? mix(vec3(0.560, 0.545, 0.505), vec3(0.420, 0.435, 0.440), step(0.83, quarter)) : h > 0.70 ? vec3(0.500, 0.480, 0.445) : h > 0.46 ? vec3(0.640, 0.600, 0.530) : h > 0.30 ? vec3(0.480, 0.290, 0.200) : h > 0.12 ? vec3(0.370, 0.350, 0.320) : h > 0.05 ? vec3(0.760, 0.735, 0.680) : vec3(0.330, 0.420, 0.440);
  vec3 lane = mix(vec3(0.500, 0.450, 0.365), vec3(0.405, 0.388, 0.350), step(0.45, kind)), far_ = mix(tone * (1.0 + 0.30 * (quarter - 0.5)) * (1.0 + 0.46 * (cluster - 0.5) * (1.0 - smoothstep(0.018, 0.034, px))), mix(tone * 1.22, lane * 1.25, 0.5), street * 0.62); if (works > 0.5) far_ = mix(far_, r * 0.95, roof);
  vec3 o = mix(mix(vec3(0.335, 0.290, 0.205), vec3(0.205, 0.240, 0.115), step(0.86, h) * 0.8), lane, street); o = mix(mix(o, vec3(0.110, 0.100, 0.085), shade * 0.55), r, roof); float fine = 1.0 - smoothstep(0.011, 0.024, px); return mix(tone, mix(far_, o * vec3(1.16, 1.05, 0.92), fine * 0.92), on); }`;

export async function buildBorder({ u, sheet, strips, isPhone, maxAnisotropy, moon, NOISE, LAMPS, turns }) {
  const [r, paint, isle, facts, d, tj] = await Promise.all([fetch(`${DIR}sd-border.bin.gz${V}`), picture('sd-border', maxAnisotropy), picture('sd-islands', maxAnisotropy), picture('sd-south', maxAnisotropy), pack('sd-south'), fetch(`${DIR}tj-blocks.bin.gz${V}`).then(async (q) => new Uint8Array(await new Response(q.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())).catch(() => null)]);
  if (!r.ok) throw new Error(String(r.status)); facts.colorSpace = T.NoColorSpace;
  const raw = new Int8Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()), k = sheet.k;
  const grid = (at, w, h, step) => { const o = new Float32Array(w * h); for (let j = 0; j < h; j++) { let s = 0; for (let i = 0; i < w; i++) { s += raw[at + j * w + i]; o[j * w + i] = s * step * k; } } return o; };
  const high = grid(0, B.w, B.h, 8), isles = grid(B.w * B.h, I.w, I.h, 2), read = (g, w, h, a, b) => { a = Math.max(0, Math.min(w - 1.001, a)); b = Math.max(0, Math.min(h - 1.001, b)); const i = a | 0, j = b | 0, s = a - i, t = b - j, q = j * w + i; return (g[q] * (1 - s) + g[q + 1] * s) * (1 - t) + (g[q + w] * (1 - s) + g[q + w + 1] * s) * t; };
  // gentler than life drawn at California's scale: whatever stands above the land round it (about 3 km) keeps a good half of that, the lone hill in the city less, the islands under half
  { const { w, h } = B, low = Float32Array.from(high), t = new Float32Array(w * h), R = 9; for (let n = 0; n < 2; n++) {
    for (let j = 0; j < h; j++) { let s = 0; for (let i = -R; i < w; i++) { s += low[j * w + Math.min(w - 1, i + R)] - (i > 0 ? low[j * w + Math.max(0, i - R - 1)] : i === 0 ? low[j * w] : 0); if (i < 0) continue; t[j * w + i] = s / (2 * R + 1); } if (due()) await rest(); }
    for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) { let s = 0; for (let q = -R; q <= R; q++) s += t[Math.max(0, Math.min(h - 1, j + q)) * w + i]; low[j * w + i] = s / (2 * R + 1); }
    await breathe(); }
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const q = j * w + i, x = B.x0 + (B.x1 - B.x0) * i / (w - 1), a = B.d0 + (B.d1 - B.d0) * j / (h - 1), city = ease(203, 206, x) * (1 - ease(226, 232, x)) * (1 - ease(13, 18, a)); if (high[q] > 0) high[q] = Math.max(0.002, high[q] + (low[q] - high[q]) * ease(0.3, 3.5, a) * (0.42 + 0.38 * city)); } }
  for (let q = 0; q < isles.length; q++) isles[q] *= 0.42;
  // the line itself (ground-socal.js), and how far south of it a place lies
  const L = sheet.line, line = (x) => L.y - (x - L.x) * L.z / L.w, cx = (B.x1 - B.x0) / (B.w - 1), cd = (B.d1 - B.d0) / (B.h - 1);
  const land = (x, d) => read(high, B.w, B.h, (x - B.x0) / cx, (d - B.d0) / cd), left = (x, d) => (1 - ease(9, 27, d)) * (1 - ease(320, 356, x));
  const step = new Map(), seam = (x) => { const q = Math.round((x - B.x0) / cx * 2); let v = step.get(q); if (v === undefined) { const X = B.x0 + q * cx / 2, z = line(X); v = sheet.under(X, z) - land(X, 0); step.set(q, v); } return v; };      // the two grids never agree to the metre: the difference is eased out within 3 km
  const top = (x, d) => land(x, d) * left(x, d) + seam(x) * (1 - ease(0, 3, d)) + FOOT * Math.max(ease(6, 19, d), ease(320, 356, x));      // sinks only as fast as the sheet's own sea off the coast fades (ground-socal.js), or that sea would lie over this land

  // ---- the land
  const nx = isPhone ? 324 : 648, nd = isPhone ? 60 : 120, pos = new Float32Array((nx + 1) * (nd + 1) * 3), nor = new Float32Array(pos.length), uv = new Float32Array((nx + 1) * (nd + 1) * 2), idx = new Uint32Array(nx * nd * 6);
  for (let j = 0, q = 0, f = 0; j <= nd; j++) { if (due()) await rest(); for (let i = 0; i <= nx; i++, q++) {
    const x = B.x0 + (B.x1 - B.x0) * i / nx, a = j === 0 ? -0.12 : B.d1 * j / nd; pos[q * 3] = x; pos[q * 3 + 1] = top(x, Math.max(0, a)) - (j === 0 ? 0.004 : 0); pos[q * 3 + 2] = line(x) + a; nor[q * 3 + 1] = 1; uv[q * 2] = i / nx; uv[q * 2 + 1] = a;
    if (i < nx && j < nd) { const c = q + nx + 1; idx[f++] = q; idx[f++] = c; idx[f++] = q + 1; idx[f++] = q + 1; idx[f++] = c; idx[f++] = c + 1; }
  } }
  const slopes = async (g, w, h, sx, sz, lean, fall) => { const o = new Uint8Array(w * h * 4); for (let j = 0; j < h; j++) { if (due()) await rest(); for (let i = 0; i < w; i++) {
    const q = j * w + i, a = i ? 1 : 0, b = i < w - 1 ? 1 : 0, c = j ? w : 0, e = j < h - 1 ? w : 0, m = fall(i, j), dz = (g[q - c] - g[q + e]) / (2 * sz) * 1.0 * m, dx = (g[q - a] - g[q + b]) / (2 * sx) * 1.0 * m - lean * dz, n = 127.5 / Math.hypot(dx, 1, dz); o[q * 4] = 127.5 + dx * n; o[q * 4 + 1] = 127.5 + n; o[q * 4 + 2] = 127.5 + dz * n; o[q * 4 + 3] = 255; } }
    const t = new T.DataTexture(o, w, h); t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t; };
  const bump = await slopes(high, B.w, B.h, cx, cd, -L.z / L.w, (i, j) => left(B.x0 + i * cx, B.d0 + j * cd));
  // how far off the shore a place at sea lies, up to 6 km
  const off = new Float32Array(B.w * B.h), offPx = new Uint8Array(B.w * B.h); for (let q = 0; q < off.length; q++) off[q] = high[q] > 0 ? 0 : 99;
  for (const s of [1, -1]) for (let n = 0; n < off.length; n++) { const q = s > 0 ? n : off.length - 1 - n, i = q % B.w, j = (q / B.w) | 0, a = i - s, b = j - s; let v = off[q]; if (a >= 0 && a < B.w) v = Math.min(v, off[q - s] + cx); if (b >= 0 && b < B.h) { v = Math.min(v, off[q - s * B.w] + cd); if (a >= 0 && a < B.w) v = Math.min(v, off[q - s * B.w - s] + 0.354); if (i + s >= 0 && i + s < B.w) v = Math.min(v, off[q - s * B.w + s] + 0.354); } off[q] = v; }
  for (let q = 0; q < off.length; q++) offPx[q] = Math.min(255, off[q] / 6 * 255); const offTex = new T.DataTexture(offPx, B.w, B.h, T.RedFormat); offTex.unpackAlignment = 1; offTex.magFilter = offTex.minFilter = T.LinearFilter; offTex.needsUpdate = true; await breathe();
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(nor, 3)); geo.setAttribute('uv', new T.BufferAttribute(uv, 2)); geo.setIndex(new T.BufferAttribute(idx, 1)); await breathe();
  const way = await lines(d.wayN, d.wayX, d.wayZ, d, 0.01), own = { ...u, uWay: { value: turns(d, way, () => true) }, uFacts2: { value: facts }, uSoBox: { value: new T.Vector4(d.x0, d.z0, 1 / (d.x1 - d.x0), 1 / (d.z1 - d.z0)) } };
  const mat = new T.MeshStandardMaterial({ map: paint, normalMap: bump, normalMapType: T.ObjectSpaceNormalMap, roughness: 0.93, metalness: 0, transparent: true });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, own); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vAt; varying vec2 vPut;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvPut = position.xz; vAt = vec3(uv, 0.0);')
      .replace('#include <uv_vertex>', `#include <uv_vertex>\nvMapUv = vec2(uv.x, (max(uv.y, 0.35) - ${B.d0.toFixed(1)}) / ${(B.d1 - B.d0).toFixed(1)}); vNormalMapUv = vec2(uv.x, (uv.y - ${B.d0.toFixed(1)}) / ${(B.d1 - B.d0).toFixed(1)});`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vAt; varying vec2 vPut; uniform float uShow, uDusk, uFarLook, uPx; uniform vec4 uSoBox; uniform sampler2D uFacts2; float town = 0.0, built = 0.0;
${NOISE}
${LAMPS}
${TOWN}`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(mix(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), 0.55 * town));')
      .replace('#include <map_fragment>', `
{ vec4 px = texture2D(map, vMapUv); vec2 g = (vPut - uSoBox.xy) * uSoBox.zw, e = smoothstep(vec2(0.0), vec2(0.08), min(g, 1.0 - g)); built = texture2D(uFacts2, g).r * e.x * (1.0 - step(1.0, g.y)); town = smoothstep(0.18, 0.62, built);
  float plot = bn(vPut * vec2(5.3, 4.1) + 40.0) - 0.5, brush = smoothstep(0.34, 0.66, 0.6 * bn(vPut * 4.3) + 0.4 * bn(vPut.yx * 13.0 + 7.0)), part = bn(vPut * 0.62 + 17.0), l = dot(px.rgb, vec3(0.30, 0.59, 0.11)), wet = smoothstep(0.0, 0.07, px.b - px.r);
  vec3 hill = mix(px.rgb, l * mix(vec3(0.92, 0.98, 0.56), vec3(1.36, 1.18, 0.74), brush), 0.38 * (1.0 - smoothstep(238.0, 254.0, vPut.x)));
  float dry = smoothstep(246.0, 282.0, vPut.x); hill *= mix(mix(vec3(0.80, 0.86, 0.74), vec3(1.0), smoothstep(0.34, 0.62, l)) * 0.94, vec3(1.13, 1.08, 1.06), dry);      // as deep in the folds as California's hills beside it
  // the towns take San Diego's tones, a touch quieter
  vec3 tone = mix(vec3(0.480, 0.415, 0.305), vec3(0.560, 0.448, 0.300), uFarLook) * mix(1.08, 0.92, smoothstep(0.2, 0.9, built)) * (1.0 + 0.24 * plot); tone = mix(tone, vec3(0.470, 0.425, 0.325) * (1.0 + 0.22 * plot), 0.55 * smoothstep(0.42, 0.70, part)); tone = mix(tone, vec3(0.285, 0.305, 0.150), 0.45 * smoothstep(0.56, 0.72, bn(vPut * 1.7 + 70.0)) * (1.0 - smoothstep(0.6, 0.95, built)));
  float w = max(length(dFdx(vPut)), length(dFdy(vPut))); if (town > 0.0) { vec2 p = vPut + 400.0; float a = bh(floor(p / vec2(0.135, 0.105)) + 3.0); tone *= 1.0 + (a - 0.5) * 0.42 * smoothstep(0.034, 0.075, w) * (1.0 - smoothstep(0.045, 0.13, w)); tone = townOf(vPut, tone, built, w); }
  vec3 c = mix(mix(hill, tone, town * 0.90), vec3(0.058, 0.210, 0.295), wet); c *= mix(vec3(1.0), mix(vec3(0.27, 0.26, 0.275), vec3(1.9, 1.75, 1.75), wet), uDusk * max(town, wet));
  diffuseColor.rgb *= c * mix(mix(0.92, 1.0, dry), 1.0, smoothstep(0.0, 6.0, vAt.y)); float shore = clamp((px.a - 0.5) / max(fwidth(px.a), 0.02) + 0.5, 0.0, 1.0);
  diffuseColor.a *= uShow * shore * (1.0 - smoothstep(14.0, 28.0, vAt.y)) * (1.0 - smoothstep(325.0, 358.0, vPut.x)); if (diffuseColor.a < 0.004) discard; }`)
      .replace('#include <emissivemap_fragment>', '{ vec2 p = vPut + 400.0; totalEmissiveRadiance = vec3(1.0, 0.74, 0.45) * 0.020 * town * uDusk; if (uDusk > 0.0 && town > 0.02) totalEmissiveRadiance += uDusk * lampsOf(p, town * (0.16 + 0.55 * built), uPx) * 0.34; }');
  };
  mat.customProgramCacheKey = () => 'sdborder3'; moonlit(mat, u.uDusk, moon);
  const ground = new T.Mesh(geo, mat); ground.renderOrder = 1.6;

  // ---- its main roads, laid on that land
  const list = [], add = (p, q, half, kind) => { const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.3), at = (t) => { const x = p[0] + (q[0] - p[0]) * t, z = p[1] + (q[1] - p[1]) * t, a = z - line(x); return [x, top(x, Math.max(0, a)) + 0.012, z, a]; }; let a = at(0); for (let i = 1; i <= n; i++) { const b = at(i / n); if (a[3] > 0 && b[3] > 0 && a[3] < 27) list.push(a[0], a[1], a[2], b[0], b[1], b[2], half, kind, 0, 0); a = b; } };
  for (const [i, p] of way.entries()) { if (due()) await rest(); for (let q = 1; q < p.length; q++) add(p[q - 1], p[q], [0.006, 0.008, 0, 0.012][d.wayK[i]], d.wayK[i]); }
  const road = new T.ShaderMaterial({ uniforms: { ...own, uLean: { value: new T.Vector3(L.x, L.y, -L.z / L.w) } }, transparent: true, depthWrite: false, toneMapped: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -8, vertexShader: `attribute vec3 aA, aB; attribute vec4 aI; uniform float uPx, uDusk; varying vec2 vXz; varying vec4 vS; varying float vKind;
void main() { vec2 dir = aB.xz - aA.xz; float len = length(dir), hw = max(aI.x, uPx * (aI.y == 3.0 ? 0.72 : aI.y == 1.0 ? 0.55 : 0.42) * mix(1.0, 0.75, uDusk)), e = hw + uPx; dir /= max(len, 1e-6);
  float along = position.x * (len + 2.0 * e) - e, x = position.z * e; vXz = aA.xz + dir * along + vec2(-dir.y, dir.x) * x; vS = vec4(along, x, len, hw); vKind = aI.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(vXz.x, mix(aA.y, aB.y, clamp(along / max(len, 1e-6), 0.0, 1.0)), vXz.y, 1.0); }`, fragmentShader: `varying vec2 vXz; varying vec4 vS; varying float vKind; uniform float uShow, uDusk; uniform vec3 uLean;
void main() { float d = length(vec2(max(0.0, max(-vS.x, vS.x - vS.z)), vS.y)), aa = clamp((vS.w - d) / max(length(vec2(dFdx(d), dFdy(d))), 1e-6) + 0.5, 0.0, 1.0), big = step(2.5, vKind), a = vXz.y - uLean.y - (vXz.x - uLean.x) * uLean.z;
  vec3 day = mix(vec3(0.600, 0.545, 0.430), vec3(0.270, 0.260, 0.240), big), night = vec3(1.0, 0.60, 0.27) * mix(0.085, 0.170, big);
  gl_FragColor = linearToOutputTexel(vec4(mix(day, night, uDusk), aa * uShow * smoothstep(0.0, 0.05, a) * mix(1.0, smoothstep(0.5, 1.4, a), smoothstep(222.0, 224.0, vXz.x)) * (1.0 - smoothstep(13.0, 25.0, a)) * mix(0.50, 0.90, big))); }` });
  const ways = new T.Mesh(strips(list), road); ways.renderOrder = 1.7; ways.frustumCulled = false; await breathe();

  // ---- the Coronado Islands, one sharp shape each, standing in the wide sea
  const ip = [], iu = [], ii = [], iw = I.w, ih = I.h; for (let j = 0; j < ih; j++) for (let i = 0; i < iw; i++) { ip.push(I.x0 + (I.x1 - I.x0) * i / (iw - 1), FOOT + 0.01 + isles[j * iw + i], I.z0 + (I.z1 - I.z0) * j / (ih - 1)); iu.push(i / (iw - 1), j / (ih - 1)); if (i < iw - 1 && j < ih - 1) { const a = j * iw + i, c = a + iw; if (isles[a] + isles[a + 1] + isles[c] + isles[c + 1] > 0) ii.push(a, c, a + 1, a + 1, c, c + 1); } }
  const ig = new T.BufferGeometry(); ig.setAttribute('position', new T.Float32BufferAttribute(ip, 3)); ig.setAttribute('uv', new T.Float32BufferAttribute(iu, 2)); ig.setAttribute('normal', new T.Float32BufferAttribute(ip.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3)); ig.setIndex(ii);
  const ibump = await slopes(isles, iw, ih, (I.x1 - I.x0) / (iw - 1), (I.z1 - I.z0) / (ih - 1), 0, () => 1), im = new T.MeshStandardMaterial({ map: isle, normalMap: ibump, normalMapType: T.ObjectSpaceNormalMap, roughness: 0.93, metalness: 0, transparent: true });
  im.onBeforeCompile = (s) => { s.uniforms.uShow = u.uShow; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uShow;').replace('#include <map_fragment>', '{ vec4 px = texture2D(map, vMapUv); float l = dot(px.rgb, vec3(0.30, 0.59, 0.11)); diffuseColor.rgb *= mix(px.rgb, l * vec3(1.02, 1.02, 0.60), 0.6) * 0.86; diffuseColor.a *= uShow * clamp((px.a - 0.45) / max(fwidth(px.a), 0.02) + 0.5, 0.0, 1.0); if (diffuseColor.a < 0.004) discard; }'); };
  im.customProgramCacheKey = () => 'sdisles1'; moonlit(im, u.uDusk, moon); const islands = new T.Mesh(ig, im); islands.renderOrder = 1.65;      // before California's sheet, whose clear corner would hide them
   islands.frustumCulled = false;
  // the land once more, carried on flat to 62 km south, for the fine relief of its hills (sd-near.js), which comes on zooming in
  const cols = Math.ceil((268 - B.x0) / (B.x1 - B.x0) * nx) + 1, rowsOf = nd + 1, hp = new Float32Array(cols * (rowsOf + 1) * 3), hi = [];
  for (let j = 0; j <= rowsOf; j++) { const from = Math.min(j, nd) * (nx + 1) * 3; hp.set(pos.subarray(from, from + cols * 3), j * cols * 3); if (j < rowsOf) for (let i = 0; i < cols - 1; i++) { const a = j * cols + i, c = a + cols; hi.push(a, c, a + 1, a + 1, c, c + 1); } }
  for (let i = 0; i < cols; i++) hp[(rowsOf * cols + i) * 3 + 2] += 62 - B.d1; const hg = new T.BufferGeometry(); hg.setAttribute('position', new T.BufferAttribute(hp, 3)); hg.setIndex(hi);
  // ---- the sea off this coast: a clean edge at the shore over the soft one of the wide pictures, easing into their own water farther out
  const deep = new T.ShaderMaterial({ uniforms: { ...own, uOff: { value: offTex } }, transparent: true, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 vPut, vAt; void main() { vPut = position.xz; vAt = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 vPut, vAt; uniform sampler2D uOff; uniform float uShow, uDusk;
void main() { vec2 g = vec2(vAt.x, (vAt.y - ${B.d0.toFixed(1)}) / ${(B.d1 - B.d0).toFixed(1)}); float off = texture2D(uOff, g).r * 6.0, a = uShow * (1.0 - smoothstep(0.7, 3.2, off)) * smoothstep(0.0, 1.2, vAt.y) * (1.0 - smoothstep(11.0, 17.0, vAt.y)) * step(0.002, off); if (a < 0.004) discard;
  vec3 c = mix(vec3(0.0135, 0.120, 0.205), vec3(0.0210, 0.158, 0.232), exp(-off * 1.6)); gl_FragColor = linearToOutputTexel(vec4(c * mix(vec3(1.0), vec3(0.25, 0.24, 0.33), uDusk), a)); }` });
  const water = new T.Mesh(geo, deep); water.renderOrder = 1.58;
  // ---- the blocks: place, size, turn, height; a phone gets the first half, which still covers the whole city
  const blocks = []; if (tj) { const n = new DataView(tj.buffer).getUint32(0, true), a16 = (o, i) => tj[4 + o * n + i] | tj[4 + (o + 1) * n + i] << 8, a8 = (o, i) => tj[4 + o * n + i]; for (let i = 0; i < (isPhone ? n * 0.55 : n); i++) { const x = 200 + a16(0, i) * 0.001, z = 511 + a16(2, i) * 0.001; blocks.push([x, z, a8(4, i) * 0.001, a8(5, i) * 0.001, a8(6, i) / 255 * Math.PI, a8(7, i) * 0.001, 0, i]); } }
  const meshes = [water, ground, ways, islands]; for (const m of meshes) m.name = 'sd-border'; return { meshes, blocks, floor: (x, z) => top(x, Math.max(0, z - line(x))), maps: [paint, isle, facts, bump, ibump, offTex, own.uWay.value], hills: { geo: hg, town: own.uFacts2, box: own.uSoBox } };
}
