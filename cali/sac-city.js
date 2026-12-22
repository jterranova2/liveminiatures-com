// Sacramento close up: real building footprints and heights (OpenStreetMap), a small gabled house on every house
// footprint, and trees where ESA WorldCover sees tree cover. One height rule for everything: low buildings are drawn
// about 1.8 times life, towers just over 3 times, so downtown leads without dwarfing the streets around it.
import * as T from './vendor/three.module.js';
import { windowNight, sunShift, castShadows } from './ground.js?v=pass19-dec22';

const breathe = () => new Promise((r) => setTimeout(r, 0));      // lets a frame through between the heavy steps
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const tallOf = (m) => m / 1000 * (1.8 + 1.4 * clamp((m - 14) / 60, 0, 1));
const CORE = [38.5790, -121.4945];

// Shared surface: the sunny side of every wall is warm, the other cool and darker; after dark each building keeps
// its own hours, so some stand nearly empty and some glow, with street light washing the lowest floors.
function cityLook(mat, kind, core) {
  const homes = kind === 'homes', trees = kind === 'trees';
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uWinN: windowNight, uSun: sunShift });
    const inst = kind !== 'towers';
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
${inst ? '' : 'attribute vec3 aInfo;'} varying vec3 vP; varying vec3 vWN; varying float vId; varying float vUp; varying float vCore;`)
      .replace('#include <project_vertex>', `#include <project_vertex>
{ ${inst ? `mat4 wm = modelMatrix * instanceMatrix; vec3 c0 = wm[0].xyz, c1 = wm[1].xyz, c2 = wm[2].xyz;
  vP = (wm * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(wm) * (objectNormal / vec3(dot(c0, c0), dot(c1, c1), dot(c2, c2))));
  vId = fract(sin(dot(wm[3].xz, vec2(12.9898, 78.233))) * 43758.5453); vUp = transformed.y * length(c1);`
    : 'vP = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = objectNormal; vId = aInfo.x; vUp = vP.y - aInfo.y;'}
  vec2 q = vP.xz - vec2(${core[0].toFixed(3)}, ${core[1].toFixed(3)}); vCore = exp(-dot(q, q) / 1.7); }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vP; varying vec3 vWN; varying float vId; varying float vUp; varying float vCore; uniform float uWinN; uniform vec2 uSun;
float h21(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ float wall = 1.0 - smoothstep(0.35, 0.6, vWN.y), day = 1.0 - uWinN;
  ${homes ? 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.70, 0.63), wall * 0.8);' : ''}
  float facing = dot(normalize(vWN.xz + vec2(1e-5)), -normalize(uSun + vec2(1e-5)));
  vec3 lit = mix(vec3(0.50, 0.55, 0.66), vec3(1.16, 1.10, 1.00), smoothstep(-0.35, 0.65, facing));
  float side = ${trees ? '0.75 * (1.0 - smoothstep(0.75, 1.0, vWN.y))' : homes ? 'max(wall, 0.44 * (1.0 - smoothstep(0.90, 0.99, vWN.y)))' : 'wall'};
  diffuseColor.rgb *= mix(vec3(1.0), lit, side * day);
  ${trees || homes ? `diffuseColor.rgb *= 1.0 + ${trees ? '0.22' : '0.16'} * day;` : 'diffuseColor.rgb *= 1.0 + 0.30 * day * (1.0 - wall);'}
  ${trees ? '' : `diffuseColor.rgb *= 1.0 - 0.26 * wall * (1.0 - smoothstep(0.0, ${homes ? '0.012' : '0.05'}, vUp));`}
  diffuseColor.rgb *= mix(vec3(1.0), ${trees ? 'vec3(0.95, 1.0, 1.15)' : 'vec3(0.62, 0.58, 0.56)'}, uWinN); }`)
      .replace('#include <emissivemap_fragment>', trees ? '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(0.16, 0.085, 0.03) * uWinN * vCore * (1.0 - 0.6 * vWN.y) * 0.5;'
        : homes ? `#include <emissivemap_fragment>
{ float wall = 1.0 - smoothstep(0.35, 0.6, vWN.y), on = step(0.66, vId), b = fract(vId * 57.0);
  vec3 tone = mix(vec3(1.0, 0.46, 0.16), vec3(1.0, 0.70, 0.40), fract(vId * 91.0));
  totalEmissiveRadiance += (tone * on * (0.18 + 1.2 * b * b * b) + vec3(0.26, 0.15, 0.07) * (0.25 + vCore)) * wall * uWinN; }`
          : `#include <emissivemap_fragment>
if (abs(vWN.y) < 0.5) {
  vec2 q = vec2(dot(vP.xz, vec2(-vWN.z, vWN.x)) / 0.0205, vUp / 0.0165), c = floor(q), f = fract(q), w2 = fwidth(q);
  float far = smoothstep(0.35, 1.1, max(w2.x, w2.y));
  float glass = step(0.2, f.x) * step(f.x, 0.8) * step(0.26, f.y) * step(f.y, 0.78), id2 = fract(vId * 37.0), id3 = fract(vId * 83.0);
  float busy = mix(0.05, 0.56, id2 * id2) + 0.20 * vCore;                                 // how many people are still in
  float floorOn = step(0.90, h21(vec2(c.y, vId * 71.0))) * 0.55;                          // now and then a whole floor
  float on = max(step(1.0 - busy, h21(c + vId * 19.0)), floorOn), b = h21(c * 1.7 + 4.0);
  vec3 tone = id3 > 0.86 ? vec3(0.80, 0.90, 1.0) : mix(vec3(1.0, 0.54, 0.22), vec3(1.0, 0.78, 0.52), fract(id3 * 7.0));
  diffuseColor.rgb *= 1.0 - (1.0 - uWinN) * 0.30 * mix(glass, 0.34, far);
  totalEmissiveRadiance += tone * uWinN * mix(glass * on * (0.20 + 1.15 * b * b), busy * 0.22, far) * (0.8 + 1.5 * vCore);
  totalEmissiveRadiance += diffuseColor.rgb * vec3(0.10, 0.11, 0.15) * uWinN;                                 // sky glow, so no wall goes black
  totalEmissiveRadiance += vec3(1.0, 0.60, 0.26) * uWinN * exp(-vUp / 0.028) * (0.05 + 0.42 * vCore);        // street light on the lowest floors
}`);
  };
  mat.customProgramCacheKey = () => `sac${kind}1`;
  return mat;
}

// Landmarks are floodlit from the ground up: brightest low down, and one side always a little quieter, so they keep their shape.
function floodlit(color, glow, rough = 0.85) {
  const mat = new T.MeshStandardMaterial({ color, roughness: rough, metalness: 0.03 });
  mat.onBeforeCompile = (s) => {
    s.uniforms.uWinN = windowNight; s.uniforms.uGlow = { value: glow };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vHigh; varying vec3 vWN;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvHigh = (modelMatrix * vec4(transformed, 1.0)).y - 0.11; vWN = normalize(mat3(modelMatrix) * objectNormal);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHigh; varying vec3 vWN; uniform float uWinN, uGlow;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.82, 0.58) * uGlow * uWinN * (0.45 + 0.75 * exp(-max(vHigh, 0.0) / 0.07)) * (0.62 + 0.38 * dot(vWN, vec3(0.45, -0.25, 0.85)));`);
  };
  mat.customProgramCacheKey = () => 'sacflood';
  return mat;
}

// Shadows of things too small for a box shadow: the roof outline, slid along the ground.
function flatShadows(geo, n, opacity) {
  sunShift.value ||= new T.Vector2();
  const mat = new T.MeshBasicMaterial({ color: '#1d2a26', transparent: true, opacity, depthWrite: false, side: T.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -2.6, polygonOffsetUnits: -8, stencilWrite: true, stencilRef: 0, stencilFunc: T.EqualStencilFunc, stencilZPass: T.IncrementStencilOp });
  mat.onBeforeCompile = (s) => {
    s.uniforms.uSun = sunShift; s.uniforms.uDusk = windowNight;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec2 uSun;')
      .replace('#include <project_vertex>', 'vec4 wp = modelMatrix * instanceMatrix * vec4(transformed, 1.0); wp.xz += uSun * length(instanceMatrix[1].xyz);\nvec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uDusk;').replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.a *= 1.0 - uDusk;');
  };
  mat.customProgramCacheKey = () => 'sacflat';
  const m = new T.InstancedMesh(geo, mat, n); m.renderOrder = 2.7; m.frustumCulled = false; return m;
}
const put = (a, i, x, y, z, w, h, d, r) => { const c = Math.cos(r), s = Math.sin(r), k = i * 16; a[k] = c * w; a[k + 1] = 0; a[k + 2] = -s * w; a[k + 3] = 0; a[k + 4] = 0; a[k + 5] = h; a[k + 6] = 0; a[k + 7] = 0; a[k + 8] = s * d; a[k + 9] = 0; a[k + 10] = c * d; a[k + 11] = 0; a[k + 12] = x; a[k + 13] = y; a[k + 14] = z; a[k + 15] = 1; };

function houseShape() {
  const v = [], q = 0.5, e = 0.60, tri = (...p) => p.forEach((r) => v.push(...r));
  const A = [-q, 0, -q], B = [q, 0, -q], C = [q, 0, q], D = [-q, 0, q], A1 = [-q, e, -q], B1 = [q, e, -q], C1 = [q, e, q], D1 = [-q, e, q], R0 = [-q, 1, 0], R1 = [q, 1, 0];
  tri(D, C, C1, D, C1, D1, B, A, A1, B, A1, B1, C, B, B1, C, B1, C1, A, D, D1, A, D1, A1, C1, B1, R1, A1, D1, R0, D1, C1, R1, D1, R1, R0, B1, A1, R0, B1, R0, R1);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g;
}
function crownShape() {        // a tree crown without the faces nobody sees
  const g = new T.IcosahedronGeometry(1, 0), p = g.attributes.position, v = [];
  for (let i = 0; i < p.count; i += 3) if (p.getY(i) + p.getY(i + 1) + p.getY(i + 2) > -1.4) for (let k = 0; k < 3; k++) v.push(p.getX(i + k), p.getY(i + k) + 0.8, p.getZ(i + k));
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(v, 3)); o.computeVertexNormals(); return o;
}

export async function buildSacCity({ map, blocks, lots, cover, sampleElev, toWorld, latLonToWorld, isPhone, rng }) {
  const capitolMat = floodlit('#f3efe6', 0.95), goldMat = floodlit('#dba63a', 1.25), goldDarkMat = floodlit('#b88a2a', 1.0), steelMat = floodlit('#a3a9ad', 0.25);
  const group = new T.Group(), beacons = [], stats = {};
  const core = latLonToWorld(...CORE), ground = (x, z) => Math.max(0.08, sampleElev(x, z)) + 0.03;
  const at = (x, z) => {          // what the land around a point is used for
    if (!cover) return 0;
    const lon = x / cover.kx + cover.lon0, lat = cover.lat0 - z / cover.kz;
    const i = Math.floor((lon - cover.west) / (cover.e - cover.west) * cover.w), j = Math.floor((cover.n - lat) / (cover.n - cover.s) * cover.h);
    return i < 0 || j < 0 || i >= cover.w || j >= cover.h ? 0 : cover.d[j * cover.w + i];
  };
  const [capX, capZ] = toWorld(-0.312, 0.183), [ax, az] = toWorld(-1.556, 0.602), [bx, bz] = toWorld(-1.619, 0.624), brX = (ax + bx) / 2, brZ = (az + bz) / 2;
  const clear = (x, z) => Math.hypot(x - capX, z - capZ) > 0.13 && Math.hypot(x - brX, z - brZ) > 0.12;

  // ---- 1. Large and tall buildings, on their real outlines
  const P = [], N = [], C = [], I = [], casts = [], col = new T.Color();
  const face = (a, b, c, n, t, id, y0) => {
    const e = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], f = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    if ((e[1] * f[2] - e[2] * f[1]) * n[0] + (e[2] * f[0] - e[0] * f[2]) * n[1] + (e[0] * f[1] - e[1] * f[0]) * n[2] < 0) [b, c] = [c, b];
    for (const p of [a, b, c]) { P.push(p[0], p[1], p[2]); N.push(n[0], n[1], n[2]); C.push(t.r, t.g, t.b); I.push(id, y0, 0); } };
  const prism = (ring, lo, hi, wall, roof, id, y0) => {
    for (let i = 0; i < ring.length; i++) {
      const [x0, z0] = ring[i], [x1, z1] = ring[(i + 1) % ring.length], L = Math.hypot(x1 - x0, z1 - z0); if (L < 1e-6) continue;
      const n = [-(z1 - z0) / L, 0, (x1 - x0) / L], a = [x0, lo, z0], b = [x1, lo, z1], c = [x1, hi, z1], d = [x0, hi, z0];
      face(a, b, c, n, wall, id, y0); face(a, c, d, n, wall, id, y0);
    }
    const v = ring.map(([x, z]) => new T.Vector2(x, -z));
    for (const [i, j, k] of T.ShapeUtils.triangulateShape(v, [])) face([ring[i][0], hi, ring[i][1]], [ring[j][0], hi, ring[j][1]], [ring[k][0], hi, ring[k][1]], [0, 1, 0], roof, id, y0);
  };
  const HIGH = ['#ddd3c0', '#8fa3ae', '#d2bf9f', '#a3b4bb', '#cdc2b0'], SHED = ['#d3d0c8', '#c2c5c4', '#dcd6c8', '#b3bbbf', '#c9c0b0'], SHOP = ['#ddd0b8', '#d6c3a4', '#cfc8ba', '#c7a98c', '#e0d8c6'];
  const roofTone = (t, k = 0.5) => new T.Color(t).lerp(col.set('#cfcabf'), k).clone();
  const list = [...(map.tall || []).map((t) => ({ p: t.p, h: t.h || 15, k: t.k, c: t.c }))];
  if (map.marks?.golden1?.p) list.push({ p: map.marks.golden1.p, h: 36, k: 'arena', c: '#b9bfc2' });
  for (const t of list) {
    if (!t.p || t.p.length < 6) continue;
    let ring = []; for (let i = 0; i < t.p.length; i += 2) ring.push(toWorld(t.p[i] / 1000, t.p[i + 1] / 1000));
    let area = 0; ring.forEach(([x, z], i) => { const [x1, z1] = ring[(i + 1) % ring.length]; area += x * z1 - x1 * z; });
    if (area > 0) ring.reverse();               // walls face outward
    const cx = ring.reduce((s, p) => s + p[0], 0) / ring.length, cz = ring.reduce((s, p) => s + p[1], 0) / ring.length;
    if (Math.hypot(cx - core[0], cz - core[1]) > 10.5) continue;
    const capitol = Math.hypot(cx - capX, cz - capZ) < 0.06; if (!capitol && !clear(cx, cz)) continue;
    const zig = t.h === 48 && t.p.length === 8, big = t.h >= 40;
    const grow = (k, r = ring) => r.map(([x, z]) => [cx + (x - cx) * k, cz + (z - cz) * k]);
    if (big) ring = grow(1.28);
    const y0 = ground(cx, cz), id = rng(), use = at(cx, cz), h = capitol ? 0.064 : tallOf(t.h), top = y0 + h;
    let wall = new T.Color(t.c || (t.h >= 40 ? HIGH : use & 4 ? SHED : SHOP)[Math.floor(rng() * 5)]); const roof = roofTone(wall, t.h >= 40 ? 0.35 : 0.55), glass = new T.Color('#8fa9b6');
    // the box the shadow falls from
    let ux = 1, uz = 0, best = 0; ring.forEach(([x, z], i) => { const [x1, z1] = ring[(i + 1) % ring.length], L = Math.hypot(x1 - x, z1 - z); if (L > best) { best = L; ux = (x1 - x) / L; uz = (z1 - z) / L; } });
    let a0 = 9, a1 = -9, b0 = 9, b1 = -9; for (const [x, z] of ring) { const a = (x - cx) * ux + (z - cz) * uz, b = -(x - cx) * uz + (z - cz) * ux; a0 = Math.min(a0, a); a1 = Math.max(a1, a); b0 = Math.min(b0, b); b1 = Math.max(b1, b); }
    const am = (a0 + a1) / 2, bm = (b0 + b1) / 2, mx = cx + am * ux - bm * uz, mz = cz + am * uz + bm * ux, fill = Math.min(1, Math.sqrt(Math.abs(area / 2) * (big ? 1.64 : 1) / Math.max(1e-6, (a1 - a0) * (b1 - b0))));
    casts.push({ wx: mx, wz: mz, w: (a1 - a0) * fill, d: (b1 - b0) * fill, h: h > 0.14 ? 0.14 + (h - 0.14) * 0.55 : h, rot: -Math.atan2(uz, ux), g: y0 });
    if (capitol) {
      const m = new T.BufferGeometry(), keep = P.length; prism(grow(1.45), y0 - 0.05, top, new T.Color('#ffffff'), new T.Color('#ffffff'), 0, y0);
      m.setAttribute('position', new T.Float32BufferAttribute(P.splice(keep), 3)); m.setAttribute('normal', new T.Float32BufferAttribute(N.splice(keep), 3)); C.length = I.length = keep;
      group.add(new T.Mesh(m, capitolMat)); continue;
    }
    const sink = y0 - 0.05, body = (k) => prism(ring, sink, y0 + h * k, wall, roof, id, y0), tier = (s, lo, hi, w = wall, r = roof) => prism(grow(s), y0 + h * lo, y0 + h * hi, w, r, id, y0);
    if (zig) { wall = new T.Color('#e2d3b0'); for (let i = 0; i < 6; i++) prism(grow(1 - i * 0.14), i ? y0 + h * i / 6 : sink, y0 + h * (i + 1) / 6, wall, roofTone(wall, 0.2), id, y0); }
    else if (t.k === 'step') { body(0.78); tier(0.74, 0.78, 0.92); tier(0.45, 0.92, 1); }
    else if (t.k === 'deco') { body(0.74); tier(0.8, 0.74, 0.9); tier(0.5, 0.9, 1.02); }
    else if (t.k === 'screen') { body(0.93); tier(0.94, 0.93, 1.03, glass, glass); }
    else if (t.k === 'crest') { body(0.92); tier(0.8, 0.92, 1.04, glass, glass); }
    else if (t.k === 'spire') { body(0.86); tier(0.66, 0.86, 1); const c = new T.Mesh(new T.ConeGeometry(0.010, 0.09, 6), steelMat); c.position.set(cx, top + 0.04, cz); group.add(c); }
    else if (t.k === 'vault') {
      body(0.90); const w = (a1 - a0) / 2 * 0.98, r = (b1 - b0) / 2 * 0.9, base = y0 + h * 0.90, copper = new T.Color('#6f9a89'), S = 8;
      const pt = (e, i) => { const th = Math.PI * i / S, b = Math.cos(th) * r; return [mx + e * w * ux - b * uz, base + Math.sin(th) * r * 0.8, mz + e * w * uz + b * ux]; };
      for (let i = 0; i < S; i++) { const th = Math.PI * (i + 0.5) / S, n = [-Math.cos(th) * uz, Math.sin(th), Math.cos(th) * ux]; face(pt(-1, i), pt(1, i), pt(1, i + 1), n, copper, id, y0); face(pt(-1, i), pt(1, i + 1), pt(-1, i + 1), n, copper, id, y0);
        for (const e of [-1, 1]) { const o = [mx + e * w * ux, base, mz + e * w * uz]; face(o, pt(e, i), pt(e, i + 1), [e * ux, 0, e * uz], copper, id, y0); } }
    } else if (t.k === 'arena') { body(0.8); tier(0.86, 0.8, 1, new T.Color('#cfd3d3'), new T.Color('#dfe0dc')); }
    else if (big) { body(0.94); tier(0.62, 0.94, 1); }
    else body(1);
    if (t.h > 100) beacons.push(new T.Vector3(cx, top + 0.02, cz));
  }
  const tg = new T.BufferGeometry();
  tg.setAttribute('position', new T.Float32BufferAttribute(P, 3)); tg.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); tg.setAttribute('color', new T.Float32BufferAttribute(C, 3)); tg.setAttribute('aInfo', new T.Float32BufferAttribute(I, 3));
  group.add(new T.Mesh(tg, cityLook(new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0.02 }), 'towers', core)));
  stats.sacTallFootprints = list.length;
  await breathe();

  // ---- 2. Every other real footprint: houses, and flat-roofed blocks for shops, flats and workshops
  const homes = [], boxes = [], n = map.meta.blocks, dv = new DataView(blocks);
  for (let i = 0; i < n; i++) {
    const [x, z] = toWorld(dv.getInt16(i * 2, true) / 1000, dv.getInt16(n * 2 + i * 2, true) / 1000), r = Math.hypot(x - core[0], z - core[1]);
    if (r > 10.5 || !clear(x, z)) continue;
    const w = dv.getUint8(n * 4 + i) / 2000, d = dv.getUint8(n * 5 + i) / 2000, rot = dv.getUint8(n * 6 + i) / 256 * Math.PI, hM = dv.getUint16(n * 7 + i * 2, true) / 10;
    (hM < 9 || (hM < 11 && w * d < 0.00045) ? homes : boxes).push([x, z, w, d, rot, hM, r]);
  }
  if (lots) {
    const { b, m } = lots, k = Math.floor(b.byteLength / 5), lv = new DataView(b);
    for (let i = 0; i < k; i++) {
      const x = m.x0 + lv.getUint16(i * 2, true) / 1000, z = m.z0 + lv.getUint16(k * 2 + i * 2, true) / 1000;
      if (clear(x, z)) homes.push([x, z, 0.015 + rng() * 0.005, 0.011 + rng() * 0.003, lv.getUint8(k * 4 + i) / 255 * Math.PI, 6, Math.hypot(x - core[0], z - core[1])]);
    }
  }
  // nearest to the middle of the opening view first
  const mid = latLonToWorld(38.5715, -121.5000); for (const h of homes) h[6] = Math.hypot(h[0] - mid[0], h[1] - mid[1]);
  homes.sort((a, b) => a[6] - b[6]);
  await breathe();

  const bm = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0), cityLook(new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.9, metalness: 0 }), 'blocks', core), boxes.length);
  const FLATS = ['#d9cdb7', '#cbb799', '#c4bfb4', '#b7987c', '#dcd5c6'];
  boxes.forEach(([x, z, w, d, rot, hM, r], i) => {
    const g = ground(x, z), h = tallOf(hM), use = at(x, z), pal = use & 4 ? SHED : use & 8 ? SHOP : FLATS;
    put(bm.instanceMatrix.array, i, x, g - 0.004, z, Math.max(0.012, w * 1.04), h, Math.max(0.011, d * 1.04), rot);
    bm.setColorAt(i, col.set(pal[Math.floor(rng() * 5)]).multiplyScalar(0.90 + rng() * 0.12));
    casts.push({ wx: x, wz: z, w, d, h, rot, g });
  });
  bm.frustumCulled = false; group.add(bm); stats.sacBlocks = boxes.length;
  group.add(castShadows(T, casts.map((b) => ({ ...b, g: b.g - 0.029 }))));       // castShadows lifts them again; any higher and they would lie on the low roofs
  await breathe();

  const nH = Math.min(homes.length, isPhone ? 50000 : 75000), hm = new T.InstancedMesh(houseShape(), cityLook(new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.92, metalness: 0 }), 'homes', core), nH);
  const quad = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), hs = flatShadows(quad, nH, 0.32);
  // roof colours drift from one part of town to the next instead of changing house by house
  const wave = (x, z) => 0.5 + 0.25 * Math.sin(x * 1.9 + z * 0.7) + 0.25 * Math.sin(z * 2.3 - x * 1.1 + 2);
  const OLD = new T.Color('#8f8273'), TILE = new T.Color('#b98d6e'), PALE = new T.Color('#b9b2a4');
  for (let i = 0; i < nH; i++) {
    const [x, z, w, d, a, hM] = homes[i], lw = clamp(w * 1.06, 0.0125, 0.06), ld = clamp(d * 1.06, 0.0105, 0.05), long = lw >= ld, g = ground(x, z), h = tallOf(hM) + Math.min(0.004, w * 0.1);
    put(hm.instanceMatrix.array, i, x, g - 0.003, z, long ? lw : ld, h, long ? ld : lw, a + (long ? 0 : Math.PI / 2));
    put(hs.instanceMatrix.array, i, x, g + 0.001, z, long ? lw : ld, h * 0.9, long ? ld : lw, a + (long ? 0 : Math.PI / 2));
    const k = wave(x, z); col.copy(at(x, z) & 1 ? OLD : k > 0.55 ? TILE : PALE).lerp(k > 0.5 ? PALE : OLD, 0.25 + rng() * 0.5).multiplyScalar(0.90 + rng() * 0.20);
    hm.setColorAt(i, col);
  }
  hm.frustumCulled = false; group.add(hs, hm); stats.sacHomes = nH;
  await breathe();

  // ---- 3. Trees: one or two to each patch of real tree cover, plus the mapped park and street trees
  const trees = [], tp = map.trees || [], RN = 1900, RC = 0.011, street = new Uint8Array(RN * RN);
  const cell = (x, z) => { const i = Math.floor((x - core[0]) / RC + RN / 2), j = Math.floor((z - core[1]) / RC + RN / 2); return i < 4 || j < 4 || i > RN - 5 || j > RN - 5 ? 0 : j * RN + i; };
  for (const k of ['primary', 'secondary', 'tertiary', 'minor', 'motorway']) for (const l of map.roads?.[k] || []) for (let q = 2; q < l.length; q += 2) {
    const [x0, z0] = toWorld(l[q - 2] / 1000, l[q - 1] / 1000), [x1, z1] = toWorld(l[q] / 1000, l[q + 1] / 1000), m = Math.ceil(Math.hypot(x1 - x0, z1 - z0) / (RC * 0.8)) || 1;
    for (let i = 0; i <= m; i++) { const c = cell(x0 + (x1 - x0) * i / m, z0 + (z1 - z0) * i / m); if (c) { street[c] = street[c + 1] = street[c + RN] = 1; if (k !== 'minor') street[c - 1] = street[c - RN] = 1; if (k === 'motorway') for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) street[c + a + b * RN] = 2; } }
  }
  for (let i = 0; i < tp.length; i += 2) { const [x, z] = toWorld(tp[i] / 1000, tp[i + 1] / 1000); if (clear(x, z) && street[cell(x, z)] < 2) trees.push([x, z, 0.0085 + rng() * 0.004, Math.hypot(x - core[0], z - core[1])]); }
  if (cover) {
    const lonStep = (cover.e - cover.west) / cover.w, latStep = (cover.n - cover.s) / cover.h;
    for (let j = 0; j < cover.h; j++) for (let i = 0; i < cover.w; i++) {
      const v = cover.d[j * cover.w + i]; if (!(v & 1)) continue;
      for (let q = v & 16 ? 2 : 1; q > 0; q--) {
        const [x, z] = latLonToWorld(cover.n - (j + rng()) * latStep, cover.west + (i + rng()) * lonStep); if (clear(x, z) && !street[cell(x, z)]) trees.push([x, z, 0.009 + rng() * 0.0065, Math.hypot(x - core[0], z - core[1])]);
      }
    }
  }
  await breathe();
  trees.sort((a, b) => a[3] - b[3]);
  const nT = Math.min(trees.length, isPhone ? 24000 : 52000), tm = new T.InstancedMesh(crownShape(), cityLook(new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95 }), 'trees', core), nT);
  const ts = flatShadows(new T.CircleGeometry(1, 7).rotateX(-Math.PI / 2), nT, 0.36), GREENS = ['#64824a', '#557643', '#738c52', '#4d6d42', '#83924f'];
  for (let i = 0; i < nT; i++) {
    const [x, z, r] = trees[i], g = ground(x, z), a = i % 7; put(tm.instanceMatrix.array, i, x, g, z, r, r * 1.15, r, a); put(ts.instanceMatrix.array, i, x, g + 0.001, z, r, r * 1.3, r, a);
    tm.setColorAt(i, col.set(GREENS[Math.floor(rng() * 5)]).multiplyScalar(0.9 + rng() * 0.25));
  }
  await breathe();
  tm.frustumCulled = false; group.add(ts, tm); stats.sacTrees = nT;

  // ---- 4. The two landmarks, a little over life size so they stay easy to find
  {
    const g = new T.Group(), y = ground(capX, capZ); g.position.set(capX, y - 0.045, capZ); g.scale.setScalar(1.42); g.rotation.y = -0.34;
    const add = (geo, h, mat = capitolMat) => { const m = new T.Mesh(geo, mat); m.position.y = h; g.add(m); return m; };
    add(new T.BoxGeometry(0.066, 0.022, 0.066), 0.088);
    add(new T.CylinderGeometry(0.033, 0.035, 0.050, 20), 0.122); add(new T.CylinderGeometry(0.038, 0.038, 0.007, 20), 0.128);
    add(new T.SphereGeometry(0.031, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 1.35, 1), 0.147);
    add(new T.CylinderGeometry(0.008, 0.009, 0.026, 10), 0.198); add(new T.SphereGeometry(0.008, 10, 8), 0.216, goldMat);
    for (const dx of [-1, 1]) for (let i = -3; i <= 3; i++) { const c = add(new T.CylinderGeometry(0.0022, 0.0022, 0.058, 5), 0.036); c.position.x = dx * 0.062; c.position.z = i * 0.0075; }
    group.add(g);
  }
  {
    const g = new T.Group(), y = ground(brX, brZ), gap = 0.150, deck = 0.040, w = 0.062, th = 0.200; g.position.set(brX, y, brZ); g.rotation.y = Math.atan2(-(az - bz), ax - bx);
    const box = (sx, sy, sz, x, yy, z, mat) => { const m = new T.Mesh(new T.BoxGeometry(sx, sy, sz), mat); m.position.set(x, yy, z); g.add(m); };
    box(0.36, 0.010, w, 0, deck, 0, steelMat);
    for (const s of [-1, 1]) {
      box(0.36, 0.016, 0.007, 0, deck + 0.010, s * w / 2, goldDarkMat); box(gap, 0.010, 0.007, 0, deck + 0.036, s * w / 2, goldMat);
      for (let i = -3; i <= 3; i++) box(0.004, 0.024, 0.005, i * gap / 7, deck + 0.022, s * w / 2, goldMat);
      box(0.026, deck + 0.05, w * 1.25, s * gap / 2, deck / 2 - 0.03, 0, steelMat);
      for (const q of [-1, 1]) box(0.027, th, 0.018, s * gap / 2, deck + th / 2, q * w * 0.52, goldMat);
      box(0.015, 0.010, w, s * gap / 2, deck + th * 0.55, 0, goldDarkMat); box(0.034, 0.034, w + 0.026, s * gap / 2, deck + th, 0, goldMat); box(0.024, 0.012, w * 0.7, s * gap / 2, deck + th + 0.022, 0, goldDarkMat);
    }
    group.add(g);
    // I Street Bridge, the grey swing span just upstream
    const [wx, wz] = latLonToWorld(38.58695, -121.5088), [ex, ez] = latLonToWorld(38.58630, -121.5055), k = new T.Group(), L = Math.hypot(ex - wx, ez - wz), yy = ground((wx + ex) / 2, (wz + ez) / 2);
    k.position.set((wx + ex) / 2, yy, (wz + ez) / 2); k.rotation.y = Math.atan2(-(ez - wz), ex - wx);
    for (const [len, hh, yk] of [[L, 0.008, 0.026], [L, 0.008, 0.046], [L * 0.5, 0.006, 0.062]]) { const m = new T.Mesh(new T.BoxGeometry(len, hh, 0.024), steelMat); m.position.y = yk; k.add(m); }
    for (let i = -8; i <= 8; i++) { const m = new T.Mesh(new T.BoxGeometry(0.003, Math.abs(i) < 5 ? 0.036 : 0.02, 0.024), steelMat); m.position.set(i * L / 17, Math.abs(i) < 5 ? 0.044 : 0.036, 0); k.add(m); }
    group.add(k);
  }
  return { group, stats, beacons };
}
