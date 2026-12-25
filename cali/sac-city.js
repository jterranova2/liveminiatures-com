// Sacramento close up: real building footprints and heights (OpenStreetMap), a small gabled house on every house
// footprint, and trees where ESA WorldCover sees tree cover. One height rule for everything: low buildings are drawn
// about 1.8 times life, towers just over 3 times, so downtown leads without dwarfing the streets around it.
// Freeways, ramps and main streets are laid as crisp lines at their mapped width (lanes) with decks where OpenStreetMap
// has a bridge, and the rivers get a stone bank; nothing grows or stands on a road, a deck or the water.
import * as T from './vendor/three.module.js';
import { windowNight, sunShift, castShadows } from './ground.js?v=pass34-dec25';

const breathe = () => new Promise((r) => setTimeout(r, 0));      // lets a frame through between the heavy steps
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const tallOf = (m) => m / 1000 * (1.8 + 1.4 * clamp((m - 14) / 60, 0, 1));
const CORE = [38.5790, -121.4945];

// Shared surface: the sunny side of every wall is warm, the other cool and darker; after dark each building keeps
// its own hours, so some stand nearly empty and some glow, with street light washing the lowest floors.
export function cityLook(mat, kind, core, place = 'sac') {
  const homes = kind === 'homes', trees = kind === 'trees', la = place === 'la';      // Los Angeles: a wider, busier middle of town after dark, with warm faces and roofs
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uWinN: windowNight, uSun: sunShift });
    const inst = kind !== 'towers';
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
${inst ? '' : `attribute vec3 aInfo;${la ? ' varying float vTop;' : ''}`} varying vec3 vP; varying vec3 vWN; varying float vId; varying float vUp; varying float vCore;`)
      .replace('#include <project_vertex>', `#include <project_vertex>
{ ${inst ? `mat4 wm = modelMatrix * instanceMatrix; vec3 c0 = wm[0].xyz, c1 = wm[1].xyz, c2 = wm[2].xyz;
  vP = (wm * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(wm) * (objectNormal / vec3(dot(c0, c0), dot(c1, c1), dot(c2, c2))));
  vId = fract(sin(dot(wm[3].xz, vec2(12.9898, 78.233))) * 43758.5453); vUp = transformed.y * length(c1);`
    : 'vP = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = objectNormal; vId = aInfo.x; vUp = vP.y - aInfo.y;' + (la ? ' vTop = aInfo.z > 0.0 ? (position.y - aInfo.y) / (aInfo.z - aInfo.y) : 0.0;' : '')}
  vec2 q = vP.xz - vec2(${core[0].toFixed(3)}, ${core[1].toFixed(3)}); vCore = exp(-dot(q, q) / ${la ? '3.2' : '1.7'});${la ? ' vec2 a = vP.xz - vec2(97.27, 347.05), b = vP.xz - vec2(94.61, 342.65); vCore = max(vCore, max(0.62 * exp(-a.x * a.x / 2.6 - a.y * a.y / 0.40), 0.58 * exp(-b.x * b.x / 1.8 - b.y * b.y / 0.45)));      // Koreatown along Wilshire and Hollywood are lit centres too' : ''}
}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec3 vP; varying vec3 vWN; varying float vId; varying float vUp; varying float vCore; uniform float uWinN; uniform vec2 uSun;${la && kind === 'towers' ? ' varying float vTop;' : ''}
float h21(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ float wall = 1.0 - smoothstep(0.35, 0.6, vWN.y), day = 1.0 - uWinN;
  ${homes ? 'diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.70, 0.63), wall * 0.8);' : ''}
  float facing = dot(normalize(vWN.xz + vec2(1e-5)), -normalize(uSun + vec2(1e-5)));
  vec3 lit = mix(${la ? 'vec3(0.42, 0.47, 0.58), vec3(1.32, 1.23, 1.08)' : 'vec3(0.50, 0.55, 0.66), vec3(1.16, 1.10, 1.00)'}, smoothstep(-0.35, 0.65, facing));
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
  float busy = ${la ? 'mix(0.10, 0.60, id2 * id2) + 0.30 * vCore' : 'mix(0.05, 0.56, id2 * id2) + 0.20 * vCore'};                                 // how many people are still in
  float floorOn = step(0.90, h21(vec2(c.y, vId * 71.0))) * 0.55;                          // now and then a whole floor
  float on = max(step(1.0 - busy, h21(c + vId * 19.0)), floorOn), b = h21(c * 1.7 + 4.0);
  vec3 tone = id3 > ${la && kind === 'towers' ? '0.42' : '0.86'} ? vec3(0.80, 0.90, 1.0) : mix(vec3(1.0, 0.54, 0.22), vec3(1.0, 0.78, 0.52), fract(id3 * 7.0));
  diffuseColor.rgb *= 1.0 - (1.0 - uWinN) * 0.30 * mix(glass, 0.34, far);
  totalEmissiveRadiance += tone * uWinN * mix(glass * on * (0.20 + 1.15 * b * b), busy * 0.22, far) * (0.8 + 1.5 * vCore);
  totalEmissiveRadiance += diffuseColor.rgb * ${la ? kind === 'towers' ? 'mix(vec3(0.10, 0.10, 0.12), vec3(0.165, 0.170, 0.205), vCore)' : 'mix(vec3(0.100, 0.074, 0.050), vec3(0.130, 0.096, 0.066), vCore)' : 'vec3(0.10, 0.11, 0.15)'} * uWinN;                                 // sky glow, so no wall goes black
  totalEmissiveRadiance += vec3(1.0, 0.60, 0.26) * uWinN * exp(-vUp / ${la ? '0.040' : '0.028'}) * (0.05 + ${la ? '0.50' : '0.42'} * vCore);        // street light on the lowest floors
${la && kind === 'towers' ? '  totalEmissiveRadiance += vec3(0.95, 0.86, 0.70) * uWinN * smoothstep(0.90, 0.955, vTop) * (0.50 + 0.40 * step(0.35, f.x));\n' : ''}}${la ? 'else totalEmissiveRadiance += diffuseColor.rgb * mix(vec3(0.050, 0.038, 0.027), vec3(0.056, 0.046, 0.040), vCore) * uWinN;' : ''}`);
  };
  mat.customProgramCacheKey = () => `${place}${kind}3`;      // the middle of town is written into the shader, so each city has its own
  return mat;
}

// Landmarks are floodlit from the ground up: brightest low down, and one side always a little quieter, so they keep their shape.
export function floodlit(color, glow, rough = 0.85, foot = 0.11) {
  const mat = new T.MeshStandardMaterial({ color, roughness: rough, metalness: 0.03 });
  mat.onBeforeCompile = (s) => {
    s.uniforms.uWinN = windowNight; s.uniforms.uGlow = { value: glow }; s.uniforms.uFoot = { value: foot };
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vHigh; varying vec3 vWN; uniform float uFoot;')
      .replace('#include <project_vertex>', `#include <project_vertex>\nvHigh = (modelMatrix * vec4(transformed, 1.0)).y - uFoot; vWN = normalize(mat3(modelMatrix) * objectNormal);`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vHigh; varying vec3 vWN; uniform float uWinN, uGlow;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.82, 0.58) * uGlow * uWinN * (0.45 + 0.75 * exp(-max(vHigh, 0.0) / 0.07)) * (0.62 + 0.38 * dot(vWN, vec3(0.45, -0.25, 0.85)));`);
  };
  mat.customProgramCacheKey = () => 'sacflood';
  return mat;
}

// Shadows of things too small for a box shadow: the roof outline, slid along the ground.
export function flatShadows(geo, n, opacity) {
  sunShift.value ||= new T.Vector2();
  const mat = new T.MeshBasicMaterial({ color: '#1d2a26', transparent: true, opacity, depthWrite: false, side: T.DoubleSide, forceSinglePass: true,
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
export const put = (a, i, x, y, z, w, h, d, r) => { const c = Math.cos(r), s = Math.sin(r), k = i * 16; a[k] = c * w; a[k + 1] = 0; a[k + 2] = -s * w; a[k + 3] = 0; a[k + 4] = 0; a[k + 5] = h; a[k + 6] = 0; a[k + 7] = 0; a[k + 8] = s * d; a[k + 9] = 0; a[k + 10] = c * d; a[k + 11] = 0; a[k + 12] = x; a[k + 13] = y; a[k + 14] = z; a[k + 15] = 1; };

// Freeways, ramps, main streets and river banks, baked by tools/cali/norcal-ground/sac_ways.py (the file format is described there).
async function loadWays(core) {
  try {
    if (typeof DecompressionStream === 'undefined') return null;
    const q = await fetch('./ground/sac-ways.bin.gz?v=pass34-dec25'); if (!q.ok) return null;
    const v = new DataView(await new Response(q.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    const n = v.getUint16(0, true), cAt = 4 + n + n % 2, out = []; let total = 0, k = 0;
    for (let i = 0; i < n; i++) total += v.getUint16(cAt + i * 2, true);
    const xAt = cAt + n * 2, zAt = xAt + total * 2, wAt = zAt + total * 2, hAt = wAt + total;
    if (hAt + total !== v.byteLength) return null;
    for (let i = 0; i < n; i++) {
      const p = [];
      for (let c = v.getUint16(cAt + i * 2, true); c > 0; c--, k++) p.push([core[0] - 16.3 + v.getUint16(xAt + k * 2, true) / 2000, core[1] - 16.3 + v.getUint16(zAt + k * 2, true) / 2000, v.getUint8(wAt + k) / 8000, v.getUint8(hAt + k) / 5000]);
      out.push({ kind: v.getUint8(4 + i), p });          // p: x, z, half width, deck height
    }
    return out;
  } catch { return null; }
}

// One mesh for every road and bank. Lower decks are laid first and nothing writes depth, so crossings stack the right way up.
export function buildWays(ways, ground, core, onEdge, place = 'sac') {
  const P = [], N = [], A = [], I = [], S = [], SA = [], SI = [], parts = [];
  const main = ways.filter((w) => w.kind === 4).sort((a, b) => b.p.length - a.p.length)[0];
  let turn = 0; if (main) main.p.forEach(([x, z], i) => { const [x1, z1] = main.p[(i + 1) % main.p.length]; turn += x * z1 - x1 * z; });
  for (const { kind, p } of ways) {
    const bank = kind === 4, grow = kind < 2 ? 1.22 : 1.10, q = [];
    p.forEach((b, i) => {                                 // short enough steps to follow the ground
      if (i) { const a = p[i - 1], m = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.11); for (let k = 1; k < m; k++) q.push(a.map((v, j) => v + (b[j] - v) * k / m)); }
      if (!i || Math.hypot(b[0] - p[i - 1][0], b[1] - p[i - 1][1]) > 1e-5) q.push(b);
    });
    // a deck runs level from bank to bank instead of dipping with the river bed
    const own = q.map((b) => ground(b[0], b[1])), run = [0]; for (let i = 1; i < q.length; i++) run.push(run[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]));
    const floor = own.slice();
    if (!bank) for (let i = 0; i < q.length; i++) if (q[i][3] > 0.0015) {
      let top = own[i]; for (const d of [-1, 1]) for (let j = i + d; j >= 0 && j < q.length && Math.abs(run[j] - run[i]) < 0.8; j += d) top = Math.max(top, own[j] - 0.05 * Math.abs(run[j] - run[i]));
      floor[i] += (top - own[i]) * Math.min(1, q[i][3] / 0.010);
    }
    let along = 0, base = -1, wall = -1, shade = -1;
    q.forEach(([x, z, w, h], i) => {
      const a = q[i ? i - 1 : bank ? q.length - 2 : 0], c = q[i < q.length - 1 ? i + 1 : bank ? 1 : i], u = Math.hypot(x - a[0], z - a[1]) || 1, v = Math.hypot(c[0] - x, c[1] - z) || 1;
      const d0 = [(x - a[0]) / u, (z - a[1]) / u], d1 = [(c[0] - x) / v, (c[1] - z) / v]; let nx = -(d0[1] + d1[1]), nz = d0[0] + d1[0]; const L = Math.hypot(nx, nz) || 1; nx /= L; nz /= L;
      const lean = Math.min(1.5, 1 / Math.max(0.5, L / ((d0[0] || d0[1] ? 1 : 0) + (d1[0] || d1[1] ? 1 : 0) || 1)));
      if (i) along += u;
      const y = floor[i] + (bank ? 0.0022 : 0.003) + h, hw = w * grow, flip = turn > 0 ? -1 : 1;
      const lo = bank ? (flip < 0 ? -0.015 : -0.011) : -hw, hi = bank ? (flip < 0 ? 0.011 : 0.015) : hw, at = P.length / 3;
      for (const e of [lo, hi]) { P.push(x + nx * e * lean, y, z + nz * e * lean); N.push(0, 1, 0); A.push(bank ? flip * e : e, along, hw, kind); }
      const up = !bank && h > 0.0015; let wa = -1, sh = -1;
      if (up) {
        wa = P.length / 3; const t = Math.min(h, 0.0065);
        for (const e of [lo, hi]) for (const dy of [0, -t]) { P.push(x + nx * e * lean, y + dy, z + nz * e * lean); N.push(Math.sign(e) * nx, 0, Math.sign(e) * nz); A.push(e, along, hw, 5); }
        sh = S.length / 3; for (const e of [lo, hi]) { S.push(x + nx * e * lean, own[i] + 0.002, z + nz * e * lean); SA.push(floor[i] - own[i] + h); }
      }
      if (i && !(bank && onEdge(x, z) && onEdge(a[0], a[1]))) {
        const lift = Math.round((h + a[3]) / 2 / 0.004);
        parts.push([bank ? -1 : lift * 10 + 4 + kind, base, at]); if (up && wall >= 0) parts.push([lift * 10, wall, wa, 1]);
        if (up && shade >= 0) SI.push(shade, shade + 1, sh, shade + 1, sh + 1, sh);
      }
      base = at; wall = wa; shade = sh;
    });
  }
  parts.sort((a, b) => a[0] - b[0]);
  for (const [, a, b, side] of parts) { if (side) for (const o of [0, 2]) I.push(a + o, a + o + 1, b + o, a + o + 1, b + o + 1, b + o); else I.push(a, a + 1, b, a + 1, b + 1, b); }
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); geo.setAttribute('aWay', new T.Float32BufferAttribute(A, 4)); geo.setIndex(I);
  const lay = { transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, polygonOffset: true, polygonOffsetFactor: -2.6, polygonOffsetUnits: -10 };
  const mat = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.94, metalness: 0, ...lay });
  mat.onBeforeCompile = (s) => {
    s.uniforms.uWinN = windowNight;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aWay; varying vec4 vW; varying float vMid;')
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 1.0, 0.0);')
      .replace('#include <project_vertex>', `#include <project_vertex>\nvW = aWay; { vec2 q = position.xz - vec2(${core[0].toFixed(3)}, ${core[1].toFixed(3)}); vMid = exp(-dot(q, q) / 11.5); }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec4 vW; varying float vMid; uniform float uWinN;
float mark(float d, float w) { float px = max(fwidth(d), 1e-6); return clamp((w * 0.5 + px * 0.5 - abs(d)) / px, 0.0, 1.0) * min(1.0, w / px); }`)
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);')
      .replace('#include <color_fragment>', `#include <color_fragment>
float kind = floor(vW.w + 0.5), road = step(kind, 3.5);
{ vec3 c; float x = vW.x, hw = vW.z;
  if (kind > 4.5) c = vec3(0.30, 0.29, 0.27);
  else if (kind > 3.5) {                                  // water's edge, wet stone, then dry stone thinning into the grass
    c = mix(vec3(0.045, 0.115, 0.135), vec3(0.44, 0.39, 0.30), smoothstep(-0.0015, 0.0025, x));
    diffuseColor.a = smoothstep(-0.011, -0.001, x) * (1.0 - smoothstep(0.006, 0.015, x)) * mix(0.88, 0.45, uWinN);
  } else {
    c = kind > 2.5 ? vec3(0.255, 0.250, 0.238) : kind > 1.5 ? vec3(0.300, 0.293, 0.275) : ${place === 'la' ? 'kind > 0.5 ? vec3(0.520, 0.492, 0.420) : vec3(0.420, 0.402, 0.335)' : 'kind > 0.5 ? vec3(0.430, 0.415, 0.375) : vec3(0.560, 0.535, 0.475)'};
    if (kind > 1.5) {
      float inner = hw - 0.0022;
      c = mix(c, vec3(0.42, 0.41, 0.38), smoothstep(inner, inner + 0.0008, abs(x)));
      float lines = mark(abs(x) - inner, 0.0009);
      float lane = mark(mod(x + inner, 0.0041) - 0.00205, 0.0007) * step(abs(x), inner - 0.002) * (kind > 2.5 ? 1.0 : 0.0);
      c = mix(c, vec3(0.86, 0.84, 0.76), max(lines, lane * 0.55));
    } else c *= 1.0 - 0.22 * smoothstep(hw * 0.72, hw, abs(x));
  }
  diffuseColor.rgb = c * mix(1.0, road > 0.5 ? 0.34 : 0.5, uWinN); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
if (road > 0.5 && uWinN > 0.0) {                          // street lamps: a point of light and its pool on the road, one side then the other
  float gap = kind > 2.5 ? 0.105 : kind > 1.5 ? 0.100 : kind > 0.5 ? 0.062 : 0.078, k = vW.y / gap, far = smoothstep(0.22, 0.60, fwidth(k));
  vec2 p = vec2((fract(k) - 0.5) * gap, vW.x - (mod(floor(k), 2.0) * 2.0 - 1.0) * vW.z * 0.55); float d = dot(p, p);
  vec3 tone = ${place === 'la' ? 'vec3(1.0, 0.70, 0.42)' : 'kind > 1.5 ? vec3(1.0, 0.56, 0.20) : vec3(1.0, 0.68, 0.36)'};
  float lit = mix(1.05 * exp(-d / 0.000030) + 0.17 * exp(-d / 0.00085), 0.14, far);
  totalEmissiveRadiance += tone * (lit + 0.055) * uWinN * (${place === 'la' ? '(0.50 + 0.36 * vMid) * (kind > 2.5 ? 1.60 : kind > 0.5 ? 1.0 : 0.62)' : '0.45 + 0.75 * vMid'});
}`);
  };
  mat.customProgramCacheKey = () => `${place}ways4`;
  const roads = new T.Mesh(geo, mat); roads.renderOrder = 2.62; roads.frustumCulled = false; roads.name = 'sacramento-roads';
  // the shade a raised deck throws on the ground beside it
  sunShift.value ||= new T.Vector2();
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(S, 3)); sg.setAttribute('aUp', new T.Float32BufferAttribute(SA, 1)); sg.setIndex(SI);
  const sm = new T.MeshBasicMaterial({ color: '#1d2a26', opacity: 0.34, ...lay });
  sm.onBeforeCompile = (s) => {
    s.uniforms.uSun = sunShift; s.uniforms.uDusk = windowNight;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec2 uSun; attribute float aUp;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.xz += uSun * aUp;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uDusk;').replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.a *= 1.0 - uDusk;');
  };
  sm.customProgramCacheKey = () => 'sacdeck';
  const shade = new T.Mesh(sg, sm); shade.renderOrder = 2.6; shade.frustumCulled = false;
  return [shade, roads];
}

// The painted sheet's own surface (same 150-column mesh as makeSheet('close') in ground.js), so everything stands exactly
// on the paint. Any other height rule slides roads, houses and banks tens of metres off the streets drawn under them.
function sheetFloor(m, sampleElev) {
  const plain = (x, z) => Math.max(0, sampleElev(x, z)) + 0.03; if (!m) return plain;
  const nx = 150, nz = Math.round(nx * (m.z1 - m.z0) / (m.x1 - m.x0)), dx = (m.x1 - m.x0) / nx, dz = (m.z1 - m.z0) / nz, y = new Float32Array((nx + 1) * (nz + 1));
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) y[j * (nx + 1) + i] = plain(m.x0 + i * dx, m.z0 + j * dz);
  return (x, z) => {
    const u = (x - m.x0) / dx, v = (z - m.z0) / dz, i = Math.floor(u), j = Math.floor(v); if (i < 0 || j < 0 || i >= nx || j >= nz) return plain(x, z);
    const s = u - i, t = v - j, k = j * (nx + 1) + i, b = y[k + 1], c = y[k + nx + 1];
    return s + t <= 1 ? y[k] + (b - y[k]) * s + (c - y[k]) * t : y[k + nx + 2] + (c - y[k + nx + 2]) * (1 - s) + (b - y[k + nx + 2]) * (1 - t);
  };
}

// What is road, deck or water, on an 8 m grid: 1 beside a street, 2 on a main street, 3 freeway or ramp, 4 water.
function buildKeepOff(map, ways, toWorld, core) {
  const RN = 2640, RC = 0.008, g = new Uint8Array(RN * RN), X = core[0] - RN * RC / 2, Z = core[1] - RN * RC / 2;
  const lay = (x0, z0, x1, z1, r, v) => {
    const L2 = (x1 - x0) ** 2 + (z1 - z0) ** 2 || 1e-12, j1 = Math.min(RN - 1, Math.floor((Math.max(z0, z1) + r - Z) / RC));
    for (let j = Math.max(0, Math.floor((Math.min(z0, z1) - r - Z) / RC)); j <= j1; j++) {
      const z = Z + (j + 0.5) * RC; let a = Math.min(x0, x1) - r, b = Math.max(x0, x1) + r;
      if (Math.abs(z1 - z0) > 1e-6) { const s = (x1 - x0) / (z1 - z0), m = r * Math.sqrt(1 + s * s), c = x0 + (z - z0) * s; a = Math.max(a, c - m); b = Math.min(b, c + m); }
      for (let i = Math.max(0, Math.floor((a - X) / RC)); i <= Math.min(RN - 1, Math.floor((b - X) / RC)); i++) {
        const x = X + (i + 0.5) * RC, t = clamp(((x - x0) * (x1 - x0) + (z - z0) * (z1 - z0)) / L2, 0, 1);
        if ((x - x0 - (x1 - x0) * t) ** 2 + (z - z0 - (z1 - z0) * t) ** 2 < r * r && g[j * RN + i] < v) g[j * RN + i] = v;
      }
    }
  };
  // water first: every bank ring filled, an island inside a ring left dry
  const cross = new Map();
  for (const { kind, p } of ways || []) if (kind === 4) for (let i = 0; i < p.length; i++) {
    let [x0, z0] = p[i], [x1, z1] = p[(i + 1) % p.length]; if (z0 > z1) [x0, z0, x1, z1] = [x1, z1, x0, z0];
    for (let j = Math.max(0, Math.ceil((z0 - Z) / RC - 0.5)); j < RN && Z + (j + 0.5) * RC < z1; j++) { const x = x0 + (Z + (j + 0.5) * RC - z0) / (z1 - z0) * (x1 - x0); cross.has(j) ? cross.get(j).push(x) : cross.set(j, [x]); }
  }
  for (const [j, xs] of cross) { xs.sort((a, b) => a - b); for (let q = 0; q + 1 < xs.length; q += 2) g.fill(4, j * RN + clamp(Math.floor((xs[q] - X) / RC), 0, RN), j * RN + clamp(Math.ceil((xs[q + 1] - X) / RC), 0, RN)); }
  const old = (l, r, v) => { for (let q = 2; q < l.length; q += 2) lay(...toWorld(l[q - 2] / 1000, l[q - 1] / 1000), ...toWorld(l[q] / 1000, l[q + 1] / 1000), r, v); };
  for (const [k, r, v] of [['minor', 0.010, 1], ['tertiary', 0.012, 1], ['secondary', 0.016, 1], ['primary', 0.018, 1], ['motorway', 0.024, 3]]) for (const l of map.roads?.[k] || []) old(l, r, v);
  for (const b of map.bridges || []) old(b.p, b.c === 'motorway' ? 0.024 : 0.013, 3);
  for (const { kind, p } of ways || []) if (kind < 4) for (let i = 1; i < p.length; i++) {
    const r = Math.max(p[i][2], p[i - 1][2]); if (kind < 2) lay(p[i - 1][0], p[i - 1][1], p[i][0], p[i][1], r, 2); else lay(p[i - 1][0], p[i - 1][1], p[i][0], p[i][1], r * 1.1 + 0.009, 3);
  }
  return (x, z) => { const i = Math.floor((x - X) / RC), j = Math.floor((z - Z) / RC); return i < 0 || j < 0 || i >= RN || j >= RN ? 0 : g[j * RN + i]; };
}

export function houseShape() {
  const v = [], q = 0.5, e = 0.60, tri = (...p) => p.forEach((r) => v.push(...r));
  const A = [-q, 0, -q], B = [q, 0, -q], C = [q, 0, q], D = [-q, 0, q], A1 = [-q, e, -q], B1 = [q, e, -q], C1 = [q, e, q], D1 = [-q, e, q], R0 = [-q, 1, 0], R1 = [q, 1, 0];
  tri(D, C, C1, D, C1, D1, B, A, A1, B, A1, B1, C, B, B1, C, B1, C1, A, D, D1, A, D1, A1, C1, B1, R1, A1, D1, R0, D1, C1, R1, D1, R1, R0, B1, A1, R0, B1, R0, R1);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); return g;
}
export function crownShape() {        // a tree crown without the faces nobody sees
  const g = new T.IcosahedronGeometry(1, 0), p = g.attributes.position, v = [];
  for (let i = 0; i < p.count; i += 3) if (p.getY(i) + p.getY(i + 1) + p.getY(i + 2) > -1.4) for (let k = 0; k < 3; k++) v.push(p.getX(i + k), p.getY(i + k) + 0.8, p.getZ(i + k));
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(v, 3)); o.computeVertexNormals(); return o;
}

// The State Capitol's own stone: lit warm from the south after dark, so each wall, column and the dome turn from light into shade
function capitolStone(color, glow, windows = false) {
  const mat = new T.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.02 });
  mat.onBeforeCompile = (s) => {
    s.uniforms.uWinN = windowNight;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCapN, vCapP;')
      .replace('#include <project_vertex>', `#include <project_vertex>
mat4 capM = modelMatrix;
#ifdef USE_INSTANCING
capM = modelMatrix * instanceMatrix;
#endif
vCapN = normalize(mat3(capM) * objectNormal); vCapP = (capM * vec4(transformed, 1.0)).xyz;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vCapN, vCapP; uniform float uWinN;')
      .replace('#include <color_fragment>', `#include <color_fragment>
float capWin = 0.0;
${windows ? `if (abs(vCapN.y) < 0.3) {      // tall windows between the pilasters, in two rows
  float u = dot(vCapP.xz, vec2(-vCapN.z, vCapN.x)) / 0.0125, v = (vCapP.y - uCapFoot) / 0.030, fu = max(fwidth(u), 0.001), fv = max(fwidth(v), 0.001);
  float across = smoothstep(0.25 + fu, 0.25 - fu, abs(fract(u) - 0.5)), up = smoothstep(0.34 + fv, 0.34 - fv, abs(fract(v) - 0.5)) * step(0.0, v) * step(v, 2.0);
  capWin = mix(across * up, 0.34, smoothstep(0.35, 0.8, fu)) * step(0.0, v);
  diffuseColor.rgb *= 1.0 - 0.50 * capWin;
}` : ''}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ float lit = 0.5 + 0.5 * dot(normalize(vCapN), vec3(-0.10, -0.20, 0.97));
  totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.74, 0.44) * uWinN * ${glow.toFixed(2)} * (0.14 + 0.86 * lit * lit) * (1.0 - 0.55 * max(vCapN.y, 0.0)); }`);
    if (windows) { s.uniforms.uCapFoot = mat.userData.foot; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCapFoot;'); }
  };
  mat.userData.foot = { value: 0 };
  mat.customProgramCacheKey = () => `capitol-${glow}-${windows}`;
  return mat;
}

export async function buildSacCity({ map, blocks, lots, cover, sampleElev, toWorld, latLonToWorld, isPhone, rng }) {
  const capitolMat = capitolStone('#efe8da', 0.62), capitolWall = capitolStone('#efe8da', 0.55, true), capitolShade = capitolStone('#a99c86', 0.30), goldMat = floodlit('#dba63a', 1.25), goldDarkMat = floodlit('#b88a2a', 1.0), steelMat = floodlit('#a3a9ad', 0.25);
  const group = new T.Group(), beacons = [], stats = {};
  const core = latLonToWorld(...CORE), ground = sheetFloor(lots?.m, sampleElev);
  const at = (x, z) => {          // what the land around a point is used for
    if (!cover) return 0;
    const lon = x / cover.kx + cover.lon0, lat = cover.lat0 - z / cover.kz;
    const i = Math.floor((lon - cover.west) / (cover.e - cover.west) * cover.w), j = Math.floor((cover.n - lat) / (cover.n - cover.s) * cover.h);
    return i < 0 || j < 0 || i >= cover.w || j >= cover.h ? 0 : cover.d[j * cover.w + i];
  };
  const [capX, capZ] = toWorld(-0.312, 0.183), [ax, az] = toWorld(-1.556, 0.602), [bx, bz] = toWorld(-1.619, 0.624), brX = (ax + bx) / 2, brZ = (az + bz) / 2;
  const clear = (x, z) => Math.hypot(x - capX, z - capZ) > 0.13 && Math.hypot(x - brX, z - brZ) > 0.12;

  // ---- 0. Roads, decks and river banks; `off` says what must stay clear
  const ways = await loadWays(core), off = buildKeepOff(map, ways, toWorld, core); stats.sacKeptOff = 0;
  await breathe();
  if (ways) {
    const G = map.meta.grid, [gx0, gz1] = toWorld(G.x0, G.y0), [gx1, gz0] = toWorld(G.x0 + (G.nx - 1) * G.cell, G.y0 + (G.ny - 1) * G.cell);
    group.add(...buildWays(ways, ground, core, (x, z) => Math.min(x - gx0, gx1 - x, z - gz0, gz1 - z) < 0.05));
    await breathe();
  }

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
      capitolWall.userData.foot.value = y0 + 0.002; group.add(new T.Mesh(m, capitolWall)); continue;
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
    if (off(x, z) > 2) { stats.sacKeptOff++; continue; }
    const w = dv.getUint8(n * 4 + i) / 2000, d = dv.getUint8(n * 5 + i) / 2000, rot = dv.getUint8(n * 6 + i) / 256 * Math.PI, hM = dv.getUint16(n * 7 + i * 2, true) / 10;
    (hM < 9 || (hM < 11 && w * d < 0.00045) ? homes : boxes).push([x, z, w, d, rot, hM, r]);
  }
  if (lots) {
    const { b, m } = lots, k = Math.floor(b.byteLength / 5), lv = new DataView(b);
    for (let i = 0; i < k; i++) {
      const x = m.x0 + lv.getUint16(i * 2, true) / 1000, z = m.z0 + lv.getUint16(k * 2 + i * 2, true) / 1000;
      if (clear(x, z) && off(x, z) < 2) homes.push([x, z, 0.015 + rng() * 0.005, 0.011 + rng() * 0.003, lv.getUint8(k * 4 + i) / 255 * Math.PI, 6, Math.hypot(x - core[0], z - core[1])]);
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
  const trees = [], tp = map.trees || [];
  for (let i = 0; i < tp.length; i += 2) { const [x, z] = toWorld(tp[i] / 1000, tp[i + 1] / 1000); if (clear(x, z) && off(x, z) < 2) trees.push([x, z, 0.0085 + rng() * 0.004, Math.hypot(x - core[0], z - core[1])]); }
  if (cover) {
    const lonStep = (cover.e - cover.west) / cover.w, latStep = (cover.n - cover.s) / cover.h;
    for (let j = 0; j < cover.h; j++) for (let i = 0; i < cover.w; i++) {
      const v = cover.d[j * cover.w + i]; if (!(v & 1)) continue;
      for (let q = v & 16 ? 2 : 1; q > 0; q--) {
        const [x, z] = latLonToWorld(cover.n - (j + rng()) * latStep, cover.west + (i + rng()) * lonStep); if (clear(x, z) && !off(x, z)) trees.push([x, z, 0.009 + rng() * 0.0065, Math.hypot(x - core[0], z - core[1])]);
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
    // the drum: a ring of columns standing clear of a shaded wall, a cornice, then the ribbed dome and its lantern
    const many = (geo, mat, spots) => { const m = new T.InstancedMesh(geo, mat, spots.length), o = new T.Object3D(); spots.forEach(([x, yy, z, turn = 0], i) => { o.position.set(x, yy, z); o.rotation.y = turn; o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.frustumCulled = false; g.add(m); };
    const round = (n, r, yy) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; return [Math.cos(a) * r, yy, Math.sin(a) * r, -a]; });
    add(new T.CylinderGeometry(0.037, 0.038, 0.006, 32), 0.101); add(new T.CylinderGeometry(0.027, 0.027, 0.030, 32), 0.117, capitolShade);
    many(new T.CylinderGeometry(0.0021, 0.0023, 0.028, 8), capitolMat, round(20, 0.0335, 0.117));
    add(new T.CylinderGeometry(0.037, 0.036, 0.005, 32), 0.133); add(new T.CylinderGeometry(0.031, 0.031, 0.012, 32), 0.141, capitolShade); add(new T.CylinderGeometry(0.034, 0.033, 0.003, 32), 0.1475);
    many(new T.BoxGeometry(0.0022, 0.011, 0.0042), capitolMat, round(16, 0.0315, 0.141));
    add(new T.SphereGeometry(0.031, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 1.35, 1), 0.149);
    const rib = new T.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => { const a = i / 8 * 1.32; return new T.Vector3(Math.cos(a) * 0.0313, Math.sin(a) * 0.0313 * 1.35, 0); }));
    many(new T.TubeGeometry(rib, 12, 0.0011, 5), capitolMat, round(16, 0, 0.149));
    add(new T.CylinderGeometry(0.0095, 0.0105, 0.003, 16), 0.191); add(new T.CylinderGeometry(0.0055, 0.0055, 0.016, 12), 0.200, capitolShade);
    many(new T.CylinderGeometry(0.0011, 0.0011, 0.016, 5), capitolMat, round(8, 0.0078, 0.200));
    add(new T.ConeGeometry(0.0095, 0.010, 16), 0.213); add(new T.SphereGeometry(0.0058, 12, 8), 0.220, goldMat);
    group.add(g);
  }
  {
    const bl = Math.hypot(ax - bx, az - bz) / 0.19, g = new T.Group(), y = Math.max(ground(brX + (ax - bx) / bl, brZ + (az - bz) / bl), ground(brX - (ax - bx) / bl, brZ - (az - bz) / bl)), gap = 0.150, deck = 0.040, w = 0.062, th = 0.200; g.position.set(brX, y, brZ); g.rotation.y = Math.atan2(-(az - bz), ax - bx);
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
    const [wx, wz] = latLonToWorld(38.58695, -121.5088), [ex, ez] = latLonToWorld(38.58630, -121.5055), k = new T.Group(), L = Math.hypot(ex - wx, ez - wz), yy = Math.max(ground(wx, wz), ground(ex, ez));
    k.position.set((wx + ex) / 2, yy, (wz + ez) / 2); k.rotation.y = Math.atan2(-(ez - wz), ex - wx);
    for (const [len, hh, yk] of [[L, 0.008, 0.026], [L, 0.008, 0.046], [L * 0.5, 0.006, 0.062]]) { const m = new T.Mesh(new T.BoxGeometry(len, hh, 0.024), steelMat); m.position.y = yk; k.add(m); }
    for (let i = -8; i <= 8; i++) { const m = new T.Mesh(new T.BoxGeometry(0.003, Math.abs(i) < 5 ? 0.036 : 0.02, 0.024), steelMat); m.position.set(i * L / 17, Math.abs(i) < 5 ? 0.044 : 0.036, 0); k.add(m); }
    group.add(k);
  }
  return { group, stats, beacons };
}
