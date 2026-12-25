// San Diego from close by: fetched only on zooming in (sd-city.js asks for it), so the wider views stay light.
// Real: every small building's place, size and turn, taxiways, aprons and parking lots (OpenStreetMap), and where trees stand (ESA WorldCover).
// Stand-ins: where hardly a home is mapped but the land is built up (National City, parts of Ocean Beach), homes along the real streets.
// Estimated: these buildings' heights (one or two floors; none are mapped). Illustrative: roof colours, each tree's exact spot, and a tree beside some homes.
import * as T from './vendor/three.module.js';
import { windowNight } from './ground.js?v=pass34-dec25';
import { cityLook, crownShape, flatShadows, houseShape, put } from './sac-city.js?v=pass34-dec25';
import { due, lines, pack, rest, Rows } from './la-city.js?v=pass34-dec25';

const ease = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const breathe = () => new Promise((r) => setTimeout(r, 0));

// ---- hills: light and shade finer than the wide picture has, laid over whatever is there (gray changes nothing), and small gullies running downhill
// (real slopes, made-up gullies). geo is the land's own surface. south: the same for the hills of Baja, on the land of sd-border.js
const HILLS = { x0: 186, x1: 254, z0: 458, z1: 516 }, SOUTH = { x0: 192, x1: 268, z0: 503, z1: 560 };
export async function buildHills({ surface, u, isPhone, south = null }) {
  const tex = await new T.TextureLoader().loadAsync(`./ground-socal/sd-hills${south ? '-south' : ''}.webp?v=pass34-dec25`); tex.flipY = false; tex.colorSpace = T.NoColorSpace; tex.anisotropy = 4;
  const show = { value: 0 }, b = south ? SOUTH : HILLS, mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1.2, polygonOffsetUnits: -3,
    blending: T.CustomBlending, blendSrc: T.DstColorFactor, blendDst: T.SrcColorFactor, blendSrcAlpha: T.ZeroFactor, blendDstAlpha: T.OneFactor,
    uniforms: { uHills: { value: tex }, uHBox: { value: new T.Vector4(b.x0, b.z0, 1 / (b.x1 - b.x0), 1 / (b.z1 - b.z0)) }, uOn: show, uDusk: u.uDusk, uLine: u.uLine, uCover: south ? south.town : u.uCover, uSdBox: south ? south.box : u.uSdBox },
    vertexShader: 'varying vec2 vXz; void main() { vXz = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 vXz; uniform sampler2D uHills, uCover; uniform vec4 uHBox, uLine, uSdBox; uniform float uOn, uDusk;
vec2 h2(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.xx + q.yz) * q.zy); }
vec2 gully(vec2 p, vec2 across) { vec2 i = floor(p), f = p - i, s = vec2(0.0); float n = 0.0; for (int a = -1; a < 2; a++) for (int b = -1; b < 2; b++) { vec2 o = vec2(a, b), r = f - o - h2(i + o); float w = exp(-dot(r, r) * 2.2), t = dot(r, across) * 6.6; s += w * vec2(cos(t), sin(t)); n += w; } return s / n; }
void main() {
  vec2 g = (vXz - uHBox.xy) * uHBox.zw, e = smoothstep(0.0, 0.09, min(g, 1.0 - g)); vec3 t = texture2D(uHills, g).rgb; vec2 fall = (t.gb - 0.502) / 0.9; float steep = length(fall), px = max(fwidth(vXz.x), fwidth(vXz.y));
  vec2 across = vec2(-fall.y, fall.x) / max(steep, 1e-3), c = (vXz - uSdBox.xy) * uSdBox.zw; float town = c.x > 0.0 && c.y > 0.0 && c.x < 1.0 && c.y < 1.0 ? smoothstep(0.08, 0.30, texture2D(uCover, c).r) : 0.0;
  float hill = smoothstep(0.035, 0.20, steep), side = dot(across, vec2(-0.86, 0.50)), d = (t.r - 0.502) * 1.25;
  float near = 1.0 - smoothstep(0.012, 0.030, px); d *= 1.0 - 0.45 * near;      // the mapped relief is about 64 m: closer in, finer gullies take over from it
  vec2 k = gully(vXz / 0.42, across) * (1.0 - smoothstep(0.07, 0.16, px)) * (1.0 - 0.65 * near); d += hill * (k.y * side * 0.20 + k.x * 0.10);
  ${isPhone ? '' : 'k = gully(vXz / 0.17 + 40.0, across) * (1.0 - smoothstep(0.028, 0.065, px)); d += hill * (k.y * side * 0.15 + k.x * 0.08);\n  if (near > 0.0) { k = gully(vXz / 0.075 + 9.0, across) * near; d += hill * (k.y * side * 0.17 + k.x * 0.10); }'}
  d *= uOn * e.x * e.y * (1.0 - 0.62 * town) * (1.0 - 0.35 * uDusk) * smoothstep(0.0, 0.6, ${south ? '-' : ''}dot(vXz - uLine.xy, uLine.zw));
  gl_FragColor = vec4(clamp(0.5 + d * (d > 0.0 ? vec3(0.40, 0.38, 0.32) : vec3(0.78, 0.66, 0.62)), 0.0, 1.0), 1.0); }` });
  const m = new T.Mesh(south ? south.geo : surface(b), mat); m.name = 'sd-hills'; m.renderOrder = south ? 1.62 : 2.47; m.visible = false; return { mesh: m, tex, set(v) { show.value = v; m.visible = v > 0.004; } };
}

const ROOFS = ['#b9674a', '#c58a68', '#ddd5c5', '#efeae0', '#a79f94', '#77736e', '#cdbda4'].map((c) => new T.Color(c)), GREENS = ['#4c7a3e', '#40703a', '#648a48', '#39653a', '#7b8a4c'].map((c) => new T.Color(c));
// big: the main roads as strips, ten numbers each; stand: the larger buildings, which nothing may grow through
export async function buildNear({ u, floor, big, small, stand, core, isPhone }) {
  const [d, far] = await Promise.all([pack('sd-near'), isPhone ? null : pack('sd-near-more').catch(() => null)]), group = new T.Group(), up = { value: 0 }, show = { value: 0 }; group.name = 'sd-near'; group.visible = false;
  let seed = 7; const rng = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const size = d.n * d.cell, R = isPhone ? 4.8 : 8, S = size / 3, tile = (x, z) => Math.min(2, Math.max(0, ((z - d.z0) / S) | 0)) * 3 + Math.min(2, Math.max(0, ((x - d.x0) / S) | 0));

  // ---- where nothing may grow: roads, runways and buildings, on 8 m squares
  const Q = 0.008, q = Math.ceil(size / Q), shut = new Uint8Array(q * q), mark = (x, z) => { const i = ((x - d.x0) / Q) | 0, j = ((z - d.z0) / Q) | 0; if (i >= 0 && j >= 0 && i < q && j < q) shut[j * q + i] = 1; }, off = (x, z) => shut[(((z - d.z0) / Q) | 0) * q + (((x - d.x0) / Q) | 0)] === 1;
  for (let i = 0; i < big.length; i += 10) {
    if ((i & 1023) === 0 && due()) await rest(); const x0 = big[i], z0 = big[i + 2], x1 = big[i + 3], z1 = big[i + 5], half = big[i + 6] + 0.004, L = Math.hypot(x1 - x0, z1 - z0) || 1, ux = (x1 - x0) / L, uz = (z1 - z0) / L; if (Math.hypot(x0 - core[0], z0 - core[1]) > R + 1) continue;
    for (let s = 0; s <= L; s += Q * 0.8) for (let a = -half; a <= half; a += Q * 0.8) mark(x0 + ux * s - uz * a, z0 + uz * s + ux * a);
  }
  const block = (x, z, w, e, r) => { const c = Math.cos(r), s = Math.sin(r); for (let a = -w / 2; a <= w / 2; a += Q * 0.8) for (let b = -e / 2; b <= e / 2; b += Q * 0.8) mark(x + c * a - s * b, z + s * a + c * b); };
  for (const [x, z, w, e, r] of stand) if (Math.hypot(x - core[0], z - core[1]) < R + 1) block(x, z, w, e, r); await breathe();

  // ---- airfields and parking lots: flat paving, then the taxiways with their yellow line
  const air = await lines(d.airN, d.airX, d.airZ, d, 0.004), pos = [], col = [], paint = { 4: [0.300, 0.294, 0.280], 3: [0.500, 0.492, 0.465], 2: [0.330, 0.328, 0.318], 1: [0.62, 0.47, 0.12] };
  const strip = (p, w, c) => { for (let i = 1; i < p.length; i++) { const [x0, z0] = p[i - 1], [x1, z1] = p[i], L = Math.hypot(x1 - x0, z1 - z0) || 1, ex = (x1 - x0) / L * w * 0.6, ez = (z1 - z0) / L * w * 0.6, nx = -(z1 - z0) / L * w, nz = (x1 - x0) / L * w, y0 = floor(x0, z0) + 0.003, y1 = floor(x1, z1) + 0.003;
    const A = [x0 - ex + nx, y0, z0 - ez + nz], B = [x0 - ex - nx, y0, z0 - ez - nz], C = [x1 + ex + nx, y1, z1 + ez + nz], D = [x1 + ex - nx, y1, z1 + ez - nz]; pos.push(...A, ...C, ...B, ...B, ...C, ...D); for (let k = 0; k < 6; k++) col.push(...c); } };
  for (const [i, p] of air.entries()) if (d.airK[i] > 2) { if (due()) await rest(); const v = p.map(([x, z]) => new T.Vector2(x, z)); if (T.ShapeUtils.isClockWise(v)) v.reverse(); for (const f of T.ShapeUtils.triangulateShape(v, [])) for (const k of f) { pos.push(v[k].x, floor(v[k].x, v[k].y) + 0.003, v[k].y); col.push(...paint[d.airK[i]]); } }
  for (const [i, p] of air.entries()) if (d.airK[i] === 2) strip(p, 0.0115, paint[2]); for (const [i, p] of air.entries()) if (d.airK[i] === 2) strip(p, 0.0011, paint[1]);
  const flat = new T.BufferGeometry(); flat.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); flat.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  const paved = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6 }), pave = new T.Mesh(flat, paved); pave.name = 'sd-paving'; pave.renderOrder = 2.56; pave.frustumCulled = false; group.add(pave); await breathe();

  // ---- everything that stands rises together, and after dark keeps a little street light
  const rising = (m, shadow, key) => { const prev = m.onBeforeCompile; m.onBeforeCompile = (s, r) => { prev.call(m, s, r); s.uniforms.uUp = up; s.uniforms.uSdDusk = windowNight;
    if (shadow) { s.vertexShader = s.vertexShader.replace('uniform vec2 uSun;', 'uniform vec2 uSun; uniform float uUp;').replace('uSun * length', 'uSun * uUp * length'); s.fragmentShader = s.fragmentShader.replace('uniform float uDusk;', 'uniform float uDusk, uUp;').replace('gl_FragColor.a *=', 'gl_FragColor.a *= uUp *'); }
    else { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uUp;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y *= uUp;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uSdDusk;')
      // after dark a clay roof is as dark and gray as its neighbours, and the glow on the walls is paler, so homes never read as brown
      .replace('vec3(0.26, 0.15, 0.07)', 'vec3(0.150, 0.128, 0.105)').replace('#include <lights_physical_fragment>', `${key === 'homes' ? 'diffuseColor.rgb = mix(diffuseColor.rgb, dot(diffuseColor.rgb, vec3(0.30, 0.59, 0.11)) * vec3(0.94, 1.0, 1.12), 0.75 * uSdDusk);\n' : ''}#include <lights_physical_fragment>`).replace('#include <opaque_fragment>', `outgoingLight += diffuseColor.rgb * vec3(${key === 'trees' ? '0.040, 0.050, 0.046' : '0.050, 0.058, 0.078'}) * uSdDusk;\n#include <opaque_fragment>`); } }; m.customProgramCacheKey = () => `sdnear3${key}${shadow}`; return m; };
  const c = new T.Color(), quad = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), disc = new T.CircleGeometry(1, 6).rotateX(-Math.PI / 2);
  const homes = Array.from({ length: 9 }, () => new Rows(6, 4096)), trees = Array.from({ length: 9 }, () => new Rows(4, 4096)); let nTree = 0;
  const plant = (x, z, r) => { if (x <= d.x0 || z <= d.z0 || x >= d.x0 + size || z >= d.z0 + size || off(x, z)) return; trees[tile(x, z)].add(x, z, r, rng()); nTree++; };
  const beside = [];
  for (const h of far ? [d, far] : [d]) for (let k = 0, i = 0; k < h.hN.length; k++) {
    let ox = 0; if (due()) await rest(); for (let n = 0; n < h.hN[k]; n++, i++) {
      ox += h.hX[i]; const x = d.x0 + (k % d.n + (ox + 0.5) / 64) * d.cell, z = d.z0 + (Math.floor(k / d.n) + (h.hZ[i] + 0.5) / 64) * d.cell, w = ((h.hS[i] >> 4) + 2) * 0.003, e = ((h.hS[i] & 15) + 2) * 0.003, r = h.hR[i] / 32 * Math.PI, dist = Math.hypot(x - core[0], z - core[1]);
      if ((x - u.uLine.value.x) * u.uLine.value.z + (z - u.uLine.value.y) * u.uLine.value.w < 0.4 || rng() < ease(R - 1.1, R, dist) * 0.9) continue; homes[tile(x, z)].add(x, z, w * 1.2, e * 1.2, r, rng()); block(x, z, w, e, r);
      if (rng() < (isPhone ? 0.22 : 0.42)) { const s = rng() > 0.5 ? 1 : -1, a = e / 2 + 0.005 + rng() * 0.003, t = (rng() - 0.5) * w; beside.push(x + Math.cos(r) * t - Math.sin(r) * a * s, z + Math.sin(r) * t + Math.cos(r) * a * s); }
    } }
  for (let i = 0; i < small.length; i += 10) {
    if ((i & 1023) === 0 && due()) await rest(); const x0 = small[i], z0 = small[i + 2], x1 = small[i + 3], z1 = small[i + 5], L = Math.hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L; if (Math.hypot(x0 - core[0], z0 - core[1]) > R) continue;
    for (let s = 0.010; s < L - 0.006; s += 0.0185) for (const a of [-0.0165, 0.0165]) {
      const x = x0 + ux * s - uz * a, z = z0 + uz * s + ux * a, k = (((z - d.z0) / d.cell) | 0) * d.n + (((x - d.x0) / d.cell) | 0); if (!((d.bare[k >> 3] >> (k & 7)) & 1) || off(x, z) || off(x - uz * a * 0.3, z + ux * a * 0.3)) continue;
      const v = rng(), w = 0.0125 + v * 0.003, e = 0.0105 + rng() * 0.003, r = Math.atan2(uz, ux); homes[tile(x, z)].add(x, z, w * 1.15, e * 1.15, r, v); block(x, z, w, e, r); if (rng() < 0.4) beside.push(x - uz * a * 0.75 + ux * 0.006, z + ux * a * 0.75 + uz * 0.006);
    }
  }
  await breathe();
  for (let i = 0; i < beside.length; i += 2) plant(beside[i], beside[i + 1], 0.0048 + rng() * 0.0034);
  const G = d.tg, some = isPhone ? 0.32 : 1; for (let j = 0; j < G; j++) { if (due()) await rest(); for (let i = 0; i < G; i++) {
    const k = j * G + i, v = (d.tree[(k / 3) | 0] >> (k % 3 * 2)) & 3; if (!v) continue; const x = d.x0 + i * d.tc, z = d.z0 + j * d.tc, dist = Math.hypot(x - core[0], z - core[1]); if (dist > R) continue;
    let n = v === 3 ? 1.5 : v === 2 ? 1.1 : 0.55; for (n *= some; n > 0; n--) if (n >= 1 || rng() < n) plant(x + rng() * d.tc, z + rng() * d.tc, 0.0070 + rng() * 0.0045 + v * 0.0010);
  } }
  await breathe();
  const homeMat = rising(cityLook(new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.92, metalness: 0 }), 'homes', core, 'sd'), false, 'homes'), treeMat = rising(cityLook(new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95 }), 'trees', core, 'sd'), false, 'trees'), house = houseShape(), crown = crownShape();
  const wave = (x, z) => 0.5 + 0.25 * Math.sin(x * 1.3 + z * 0.7) + 0.25 * Math.sin(z * 1.7 - x * 0.9 + 1);      // neighbours tend to share a roof
  let homeShade = null, treeShade = null;
  for (const l of homes) if (l.n) {
    const m = new T.InstancedMesh(house, homeMat, l.n), sh = flatShadows(quad, l.n, 0.30); homeShade ||= rising(sh.material, true, 'flat'); sh.material = homeShade; m.name = sh.name = 'sd-homes'; const a = l.all;
    for (let i = 0; i < l.n; i++) { if ((i & 63) === 0 && due()) await rest(); const k = i * 6, x = a[k], z = a[k + 1], w = a[k + 2], e = a[k + 3], r = a[k + 4], v = a[k + 5], y = floor(x, z), h = 0.0082 + 0.0045 * v + Math.min(0.005, w * 0.12); put(m.instanceMatrix.array, i, x, y - 0.002, z, w, h, e, -r); put(sh.instanceMatrix.array, i, x, y + 0.004, z, w, h, e, -r);
      const g = wave(x, z); m.setColorAt(i, c.copy(ROOFS[g > 0.55 ? (v * 3) | 0 : ((v * 97) % 1 * 7) | 0]).multiplyScalar(1.04 + 0.26 * ((v * 31) % 1))); }
    m.computeBoundingSphere(); sh.boundingSphere = m.boundingSphere; sh.frustumCulled = true; group.add(sh, m); await breathe();
  }
  const most = isPhone ? 15000 : 60000, cut = Math.min(1, most / nTree);
  for (const l of trees) if (l.n) {
    const a = l.all, keep = []; for (let i = 0; i < l.n; i++) if (cut === 1 || rng() < cut) keep.push(i * 4); if (!keep.length) continue;
    const m = new T.InstancedMesh(crown, treeMat, keep.length), sh = flatShadows(disc, keep.length, 0.34); treeShade ||= rising(sh.material, true, 'flat'); sh.material = treeShade; m.name = sh.name = 'sd-trees';
    for (let i = 0; i < keep.length; i++) { if ((i & 63) === 0 && due()) await rest(); const k = keep[i], x = a[k], z = a[k + 1], r = a[k + 2], v = a[k + 3], y = floor(x, z); put(m.instanceMatrix.array, i, x, y, z, r, r * 1.15, r, v * 6); put(sh.instanceMatrix.array, i, x, y + 0.004, z, r, r * 1.3, r, v * 6); m.setColorAt(i, c.copy(GREENS[(v * 5) | 0]).multiplyScalar(0.92 + 0.25 * ((v * 53) % 1))); }
    m.computeBoundingSphere(); sh.boundingSphere = m.boundingSphere; sh.frustumCulled = true; group.add(sh, m); await breathe();
  }
  const all = [...group.children]; let shown = 0; for (const m of all) m.visible = false;
  return {
    group, counts: { homes: homes.reduce((s, l) => s + l.n, 0), trees: Math.round(nTree * cut) },
    start(onDirty, done) { const next = () => { shown++; onDirty(); if (shown < all.length) requestAnimationFrame(next); else done(); }; group.visible = true; requestAnimationFrame(next); },
    // k: 0 to 1, how much of the close look is on
    set(k) { show.value = k; up.value = Math.max(0.001, ease(0.15, 1, k)); paved.opacity = k; paved.color.setScalar(1 - 0.80 * u.uDusk.value); group.visible = k > 0.004 || (shown > 0 && shown < all.length); all.forEach((m, i) => { m.visible = i < shown && (m === pave || k > 0.15); }); },
  };
}
