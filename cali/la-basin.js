// The ground around the Los Angeles close-up (la-city.js): the San Fernando Valley to Long Beach, Santa Monica to Whittier, drawn from lines
// instead of a picture, so roads stay crisp at any zoom. Fetched after the close-up, only when someone zooms toward Los Angeles.
// Real (OpenStreetMap, baked by tools/cali/socal-ground/basin_bake.py): every street, freeway, runway, railway, river and park outline, and how
// much of each 250 m square buildings cover.
// Estimated: road widths, from the kind of road. Farther out than about zoom 110 roads are drawn wider than life so they can be seen.
// Illustrative: the single roofs, yards, warehouses and trees between the streets, on the ground and standing up near the close-up's rim. They only follow how
// built-up that square really is; no roof here is a mapped building.
import * as T from './vendor/three.module.js';
<<<<<<< HEAD
import { sunShift } from './ground.js?v=pass34-dec25';
import { put } from './sac-city.js?v=pass34-dec25';
import { Rows, due, eachLine, lines, pack, rest, shadeTiles, warmEach } from './la-city.js?v=pass34-dec25';
=======
import { sunShift } from './ground.js?v=pass34-dec25';
import { put } from './sac-city.js?v=pass34-dec25';
import { Rows, due, eachLine, lines, pack, rest, shadeTiles, warmEach } from './la-city.js?v=pass34-dec25';
import { tight } from './la-pack.js?v=pass34-dec25';
>>>>>>> d643cb6

const breathe = () => new Promise((r) => setTimeout(r, 0));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), ease = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// kinds: 0 main street, 1 avenue, 2 ramp, 3 freeway, 5 small street, 6 river, 7 shore, 8 rail, 9 runway; half widths in km (20: the wider main streets)
const HALF = { 0: 0.0056, 20: 0.0076, 1: 0.0096, 2: 0.0040, 3: 0.0112, 5: 0.0051, 6: 0.015, 7: 0.016, 8: 0.0028, 9: 0.027 };
const LOT = 0.0175, SHOP = 0.032;      // km of street to a house, and to a shop on a main street

// one whole-number hash for the painted roofs (in the shader) and the standing ones (here), so they agree
const mixUp = (n) => { n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); n = Math.imul(n ^ (n >>> 16), 0x45d9f3b); return (n ^ (n >>> 16)) >>> 0; };
const lotHash = (k, side, seed) => mixUp((Math.imul(k, 2 * 7919) + (side > 0 ? 7919 : 0) + Math.imul(seed, 104729)) >>> 0);
const HASH = `uint mixUp(uint n) { n = (n ^ (n >> 16)) * 0x45d9f3bu; n = (n ^ (n >> 16)) * 0x45d9f3bu; return n ^ (n >> 16); }
vec4 lotHash(float k, float side, float seed) { uint h = mixUp(uint(k) * 15838u + (side > 0.0 ? 7919u : 0u) + uint(seed) * 104729u); return vec4(uvec4(h, h >> 8, h >> 16, h >> 24) & 255u) / 255.0; }`;

// ---- parks, water, works and shops, painted once; the shader keeps their edges sharp
const PAINT = { 1: '#7f9455', 2: '#86a458', 3: '#829a60', 6: '#aeada8', 7: '#d0c8b9', 9: '#4f7f8d', 10: '#b7b3a6', 12: '#a9a88c' };
async function paint(d, polys, isPhone) {
  const c = document.createElement('canvas'), k = (isPhone ? 1536 : 3072) / (d.x1 - d.x0); c.width = isPhone ? 1536 : 3072; c.height = Math.round((d.z1 - d.z0) * k);
  const g = c.getContext('2d', { willReadFrequently: true });
  for (let i = 0; i < polys.length; i++) { const p = polys[i]; if (due()) await rest(); g.fillStyle = PAINT[d.polyK[i]]; g.beginPath(); p.forEach(([x, z], q) => (q ? g.lineTo((x - d.x0) * k, (z - d.z0) * k) : g.moveTo((x - d.x0) * k, (z - d.z0) * k))); g.fill(); }
  // handed over as a finished bitmap, made off the page's own thread, so nothing waits on it; its colours are already multiplied by their cover
  const t = new T.Texture(await createImageBitmap(c, { premultiplyAlpha: 'premultiply' })); t.flipY = false; t.premultiplyAlpha = false; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.colorSpace = T.NoColorSpace; t.needsUpdate = true; return t;
}

// Every stretch of road is one flat strip, given its width by the graphics card.
const STRIP = (() => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([0, 0, -1, 1, 0, -1, 0, 0, 1, 1, 0, 1], 3)); g.setIndex([0, 2, 1, 1, 2, 3]); return g; })();
async function strips(list) {      // list: [ax, ay, az, bx, by, bz, half width, kind, km along the street, street number]
  const n = list.length / 10, g = new T.InstancedBufferGeometry(), b = new T.InstancedInterleavedBuffer(new Float32Array(list), 10); g.index = STRIP.index; g.setAttribute('position', STRIP.attributes.position); g.instanceCount = n;
  g.setAttribute('aA', new T.InterleavedBufferAttribute(b, 3, 0)); g.setAttribute('aB', new T.InterleavedBufferAttribute(b, 3, 3)); g.setAttribute('aI', new T.InterleavedBufferAttribute(b, 4, 6));
  const box = new T.Box3(), v = new T.Vector3(); for (let i = 0; i < list.length; i += 10) { if (i % 5120 === 0 && due()) await rest(); box.expandByPoint(v.set(list[i], list[i + 1], list[i + 2])); box.expandByPoint(v.set(list[i + 3], list[i + 4], list[i + 5])); }
  g.boundingBox = box; g.boundingSphere = box.getBoundingSphere(new T.Sphere()); g.boundingSphere.radius += 0.3; return g;
}
const RIM = 'float rimKm(vec2 p) { vec2 h = (uRim.zw - uRim.xy) * 0.5, q = abs(p - uRim.xy - h) - h + 4.0; return 4.0 - length(max(q, 0.0)) - min(max(q.x, q.y), 0.0); }';

// part: 'roof' the houses and shops along a street, 'side' its pavement, 'road' the street itself
function look(part, u, isPhone) {
  const mat = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.94, metalness: 0, transparent: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true, polygonOffset: true, polygonOffsetFactor: -2.6, polygonOffsetUnits: -10 });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aA, aB; attribute vec4 aI; uniform float uPx, uGold, uDusk; varying vec4 vS; varying vec4 vK; varying vec2 vXz; varying vec2 vDir;')
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = vec3(0.0, 1.0, 0.0);')
      .replace('#include <begin_vertex>', `
vec2 dir = aB.xz - aA.xz; float len = length(dir); dir /= max(len, 1e-6);
float kd = floor(aI.y + 0.5), hw = aI.x;
{ float least = kd == 3.0 ? 1.0 + 0.5 * uGold : kd == 1.0 ? 1.15 : kd == 0.0 ? 0.75 : kd == 2.0 ? 0.60 : kd == 5.0 ? 0.40 : kd == 7.0 ? 0.8 : kd == 8.0 ? 0.35 : 0.7; hw = max(hw, least * uPx * mix(1.0, 0.72, uDusk)); }
float ext = ${part === 'roof' ? '(kd == 5.0 ? 0.036 : 0.048)' : part === 'side' ? 'max(hw + 0.0038 + uPx, aI.y < 1.5 ? 0.078 : 0.0)' : 'hw + uPx'};
float along = position.x * (len + 2.0 * ext) - ext, across = position.z * ext;
vec3 transformed = vec3(aA.xz + dir * along + vec2(-dir.y, dir.x) * across, 0.0).xzy;
transformed.y = mix(aA.y, aB.y, clamp(along / max(len, 1e-6), 0.0, 1.0)) + 0.004;
vS = vec4(along, across, len, hw); vK = vec4(kd, aI.x, aI.z + along, aI.w); vXz = transformed.xz; vDir = dir;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
varying vec4 vS; varying vec4 vK; varying vec2 vXz; varying vec2 vDir; uniform float uShow, uNear, uDusk, uFarLook, uGold, uFine, uSide; uniform vec4 uRim, uBox; uniform vec2 uSun; uniform sampler2D uCover;
${RIM}
${HASH}
float mark(float d, float w) { float px = max(fwidth(d), 1e-6); return clamp((w * 0.5 + px * 0.5 - abs(d)) / px, 0.0, 1.0) * min(1.0, w / px); }
float slab(vec2 p, vec2 h, float w) { vec2 q = clamp((h - abs(p)) / w + 0.5, 0.0, 1.0); return q.x * q.y; }`)
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\nnormal = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz);')
      .replace('#include <color_fragment>', `#include <color_fragment>
float kind = floor(vK.x + 0.5), hw = vS.w, x = vS.y, seen;
{ vec2 g = (vXz - uBox.xy) * uBox.zw, e = smoothstep(0.0, 0.045, min(g, 1.0 - g)); float rim = rimKm(vXz);
  seen = uShow * e.x * e.y * (1.0 - uNear * smoothstep(0.2, 1.5, rim)${part === 'roof' && isPhone ? ' * 0.0' : ''}); }
if (seen < 0.003) discard;
${part === 'roof' ? `
{ float w = max(fwidth(vS.y), fwidth(vS.x)) * 0.9, small = step(4.5, kind), lot = small > 0.5 ? ${LOT} : ${SHOP}, v = abs(x), side = x > 0.0 ? 1.0 : -1.0;
  if (vS.x < 0.0 || vS.x > vS.z || vK.z < 0.0) discard;
  float k = floor(vK.z / lot), f = vK.z - (k + 0.5) * lot; vec4 r = lotHash(k, side, vK.w); vec3 land = texture2D(uCover, (vXz - uBox.xy) * uBox.zw).rgb; float works = step(0.5, land.g); land.b = max(land.b, 0.45 * exp(min(rimKm(vXz), 0.0) / 7.0) * step(0.05, land.r));      // gardens as green as the close-up's beside it, easing off outward (illustrative)
  float here = step(r.x, land.r * mix(1.55, 1.9, small));
  vec2 half_ = small > 0.5 ? mix(vec2(lot * (0.29 + 0.13 * r.y), 0.0050 + 0.0028 * r.z), vec2(lot * 0.5, 0.009), works) : vec2(lot * (0.34 + 0.14 * r.y), 0.008 + 0.006 * r.z);
  float mid = (small > 0.5 ? 0.0125 : 0.0135) + half_.y; vec2 p = vec2(f, v - mid);
  vec2 sun = vec2(dot(uSun, vDir), dot(uSun, vec2(-vDir.y, vDir.x)) * side) * (small > 0.5 ? 0.009 : 0.013);
  float roof = slab(p, half_, w) * here, shade = slab(p - sun, half_, w) * here * (1.0 - uDusk);
  vec3 warm = r.w > 0.5 ? vec3(0.527, 0.216, 0.115) : r.w > 0.28 ? vec3(0.610, 0.539, 0.423) : vec3(0.262, 0.256, 0.244);      // the close-up's own roof colours
  vec3 flat_ = r.w > 0.6 ? vec3(0.760, 0.672, 0.515) : r.w > 0.3 ? vec3(0.624, 0.578, 0.497) : vec3(0.584, 0.407, 0.279);
  if (fract(r.z * 7.0) > 0.62) warm = r.y > 0.5 ? vec3(0.77, 0.74, 0.67) : vec3(0.165, 0.155, 0.150);      // now and then a white or a dark roof
  vec3 c = mix(flat_, mix(warm, vec3(0.53, 0.505, 0.455), 0.15 + 0.40 * r.y), small * (1.0 - works)) * (0.9 + 0.2 * r.z);
  c *= 1.0 + small * (1.0 - works) * (1.0 - uDusk) * 0.13 * (dot(vec2(-vDir.y, vDir.x) * side, -normalize(uSun + 1e-5)) > 0.0 == (p.y > 0.0) ? 1.0 : -1.2);      // the two sides of a gabled roof
  float yard = small * (1.0 - works) * smoothstep(0.05, 0.3, land.r) * (1.0 - smoothstep(0.030, 0.036, v)) * 0.30, tree = small * (1.0 - works) * step(mix(0.42, 0.10, land.b), r.y) * smoothstep(0.05, 0.2, land.r);
  float d = length(vec2(vK.z - (k + 0.15 + 0.7 * r.z) * lot, v - 0.0305 + 0.002 * r.w)); tree *= clamp((0.0026 + 0.0018 * r.w + 0.0016 * land.b - d) / w + 0.5, 0.0, 1.0);
  vec3 o = mix(vec3(0.240, 0.285, 0.135), vec3(0.130, 0.205, 0.072), land.b); float a = yard * (1.0 + land.b);
  o = mix(o, vec3(0.075, 0.072, 0.066), shade * 0.62 / max(a + shade * 0.62 * (1.0 - a), 1e-3)); a += shade * 0.62 * (1.0 - a);
  o = mix(o, vec3(0.082, 0.175, 0.052), tree); a = max(a, tree); o = mix(o, c, roof); a = max(a, roof);
  diffuseColor.rgb = o * mix(1.0, 0.40, uDusk); // too small to tell apart, roofs, yards and shade come to one quiet tone, so a block still reads as a block
  float far = smoothstep(0.006, 0.013, w), full = smoothstep(0.04, 0.34, land.r) * (1.0 - smoothstep(small > 0.5 ? 0.028 : 0.030, small > 0.5 ? 0.036 : 0.046, v)) * 0.50;
  diffuseColor.rgb = mix(diffuseColor.rgb, mix(mix(vec3(0.284, 0.282, 0.220), vec3(0.158, 0.208, 0.096), land.b), vec3(0.40, 0.385, 0.345), max(works, 1.0 - small)) * mix(1.0, 0.40, uDusk), far); diffuseColor.a = mix(a, full, far) * seen * uFine; }`
    : `
{ float d = length(vec2(max(0.0, max(-vS.x, vS.x - vS.z)), x)), w = max(length(vec2(dFdx(d), dFdy(d))), 1e-6), aa = clamp((${part === 'side' ? 'hw + 0.0036' : 'hw'} - d) / w + 0.5, 0.0, 1.0); vec2 mid = vXz - vec2(${((-118.2555 + 119.4) * 111.32 * Math.cos(37.2 * Math.PI / 180)).toFixed(3)}, ${((37.2 - 34.0500) * 110.57).toFixed(3)}); vec2 m1 = vXz - vec2(80.423, 351.944), m2 = vXz - vec2(107.113, 379.255), m3 = vXz - vec2(94.611, 342.878); float core = clamp(exp(-dot(mid, mid) / 7.0) + 0.7 * (exp(-dot(m1, m1) / 2.2) + exp(-dot(m2, m2) / 2.2) + exp(-dot(m3, m3) / 2.2)), 0.0, 1.0);
  ${part === 'side' ? `
  if (kind == 2.0 || kind > 5.5) discard;
  // from farther out the shops along the avenues read as one pale, broken strip on both sides (where the gaps fall is made up)
  float strip = kind < 1.5 ? (kind > 0.5 ? 1.0 : 0.6) * uFarLook * (1.0 - uGold) : 0.0, lot = lotHash(floor(vK.z / 0.11), x > 0.0 ? 1.0 : -1.0, vK.w).x;
  float along = step(0.0, vS.x) * step(vS.x, vS.z), row = clamp((0.075 - abs(x)) / w + 0.5, 0.0, 1.0) * along * strip * step(0.34, lot) * (1.0 - core);
  diffuseColor.rgb = mix(vec3(0.58, 0.55, 0.48), vec3(0.66, 0.615, 0.52) * (0.80 + 0.40 * lot), strip) * mix(1.0, 0.40, uDusk); diffuseColor.a = seen * max(aa * uSide * (kind > 4.5 ? 0.45 : 0.75), row * 0.50 * uFine * (1.0 - uDusk));`
      : `
  vec3 c = kind == 3.0 ? vec3(0.255, 0.250, 0.238) : kind == 2.0 ? vec3(0.300, 0.293, 0.275) : kind == 1.0 ? vec3(0.520, 0.492, 0.420) : kind == 5.0 ? vec3(0.300, 0.292, 0.225) : kind == 0.0 ? vec3(0.420, 0.402, 0.335)
    : kind == 6.0 ? vec3(0.47, 0.45, 0.38) : kind == 7.0 ? vec3(0.70, 0.60, 0.42) : kind == 8.0 ? vec3(0.27, 0.24, 0.20) : vec3(0.215, 0.215, 0.220);
  // from farther out cream streets and gray freeways; the wide picture's gold (uGold) is gone by zoom 32
  vec3 wide = kind == 3.0 ? mix(vec3(0.215, 0.215, 0.220), vec3(0.72, 0.45, 0.13), uGold) : kind == 2.0 ? mix(vec3(0.34, 0.33, 0.31), vec3(0.70, 0.49, 0.20), uGold) : kind == 5.0 ? mix(vec3(0.47, 0.43, 0.345), vec3(0.62, 0.52, 0.36), uGold) : mix(kind == 1.0 ? vec3(0.60, 0.545, 0.435) : vec3(0.52, 0.47, 0.375), vec3(0.74, 0.62, 0.42), uGold);
  if (kind < 5.5) c = mix(c, wide * (kind == 3.0 ? 1.0 : 1.0 - 0.52 * core * (1.0 - uGold)), uFarLook);      // streets in the shade of the towers
  if (kind == 3.0) {      // the same shoulders and lanes as the close-up's freeways
    float inner = hw - 0.0022, near = 1.0 - uFarLook, lane = mark(mod(x + inner, 0.0041) - 0.00205, 0.0007) * step(abs(x), inner - 0.002);
    c = mix(c, vec3(0.42, 0.41, 0.38), smoothstep(inner, inner + 0.0008, abs(x)) * near); c = mix(c, vec3(0.86, 0.84, 0.76), max(mark(abs(x) - inner, 0.0009), lane * 0.55) * near);
  } else if (kind == 9.0) c = mix(c, vec3(0.80), max(mark(x, 0.0016) * step(0.45, fract(vK.z / 0.06)), mark(abs(x) - hw + 0.003, 0.0014)) * 0.8);
  else if (kind == 6.0) c = mix(vec3(0.085, 0.200, 0.215), c, 1.0 - mark(x, hw * 0.6));      // a concrete channel with a stream down its middle
  else if (kind < 1.5) c *= 1.0 - 0.22 * smoothstep(hw * 0.72, hw, abs(x)) * (1.0 - uFarLook);
  diffuseColor.rgb = c * mix(1.0, kind > 5.5 ? 0.30 : mix(0.22, 0.10, uFarLook), uDusk);
  // a street thinner than its line on the screen is drawn fainter instead
  float thin = kind == 5.0 ? mix(0.35, 1.0, smoothstep(0.25, 1.0, vK.y / hw)) : kind == 8.0 ? 0.35 + 0.5 * uFine : 1.0;
  if (kind == 5.0 || kind == 0.0) thin *= mix(1.0, kind == 5.0 ? 0.50 : 0.62, uFarLook * (1.0 - uDusk) * (1.0 - uGold));      // by day small streets sink back too, so the freeways stay clear
  if (kind != 3.0) thin *= 1.0 - uDusk * uFarLook * (kind == 2.0 ? 0.25 : kind == 1.0 ? 0.0 : kind == 0.0 ? 0.15 : 0.35);      // after dark, seen from farther out, small streets sink into the glow of the town
  diffuseColor.a = aa * seen * thin * (kind == 5.0 ? mix(0.9, 0.85, uFine) : kind == 7.0 ? 0.75 * smoothstep(hw, hw * 0.55, d) : 1.0);`} }`}`)
      .replace('#include <emissivemap_fragment>', part === 'road' ? `#include <emissivemap_fragment>
if (kind < 5.5 && uDusk > 0.0) {      // near: single lamps, as in the close-up; from farther out the whole road glows
  float gap = kind == 3.0 ? 0.105 : kind == 2.0 ? 0.100 : kind == 1.0 ? 0.062 : 0.078, k = vK.z / gap, far = smoothstep(0.22, 0.60, fwidth(k));
  vec2 p = vec2((fract(k) - 0.5) * gap, x - (mod(floor(k), 2.0) * 2.0 - 1.0) * hw * 0.55); float d = dot(p, p);
  vec3 tone = vec3(1.0, 0.70, 0.42);      // the close-up's lamplight
  float lit = mix(1.05 * exp(-d / 0.000030) + 0.17 * exp(-d / 0.00085), 0.14, far), dens = 0.42 + 0.58 * exp(-dot(vXz - vec2(101.482, 348.296), vXz - vec2(101.482, 348.296)) / 210.0), glow = kind == 3.0 ? 0.52 : kind == 2.0 ? 0.17 : (kind == 1.0 ? 0.20 : kind == 5.0 ? 0.028 : 0.110) * dens, rank = kind == 3.0 ? 1.60 : kind == 5.0 ? 0.34 : kind == 0.0 ? 0.62 : 1.0;      // the order the eye reads: freeways, avenues, main streets, then small streets as a faint glow
  totalEmissiveRadiance += uDusk * mix(tone * (lit + 0.085) * 0.62 * rank, (kind == 3.0 ? vec3(1.0, 0.75, 0.45) : vec3(1.0, 0.66, 0.35)) * glow * 0.85, uFarLook);
} else if (kind == 9.0 && uDusk > 0.0) {      // runway edge lights, both sides
  float k = vK.z / 0.060, far = smoothstep(0.22, 0.60, fwidth(k)); vec2 p = vec2((fract(k) - 0.5) * 0.060, abs(x) - hw * 0.92); float r = 0.0035 + 0.6 * fwidth(x);
  totalEmissiveRadiance += uDusk * vec3(1.0, 0.92, 0.74) * mix(1.1 * exp(-dot(p, p) / (r * r)), 0.34, far);
}` : '#include <emissivemap_fragment>');
  };
  mat.customProgramCacheKey = () => `labasin12${part}${isPhone}`; return mat;
}

// under: height of the wide sheet. city: what buildLaCity returned. basin: the uniforms the ground sheets read (ground-socal.js)
export async function buildLaBasin({ under, city, basin, dusk, isPhone, maxAnisotropy, warm, onDirty }) {
  const [d, more] = await Promise.all([tight('la-basin'), isPhone ? null : tight('la-basin-more').catch(() => null)]), group = new T.Group(); group.name = 'la-basin'; group.visible = false;
  const polys = await lines(d.polyN, d.polyX, d.polyZ, d, 0.005), tex = await paint(d, polys, isPhone); tex.anisotropy = maxAnisotropy; await breathe();
  const land = new Uint8Array(d.gw * d.gh * 4); for (let i = 0; i < d.cov.length; i++) { land[i * 4] = d.cov[i] * 0.04 * 255; land[i * 4 + 1] = d.work[i] * 85; land[i * 4 + 3] = 255; }
  for (let j = 0; j < d.gh; j++) for (let i = 0; i < d.gw; i++) {      // leafiness comes on squares twice as wide
    const u = clamp((i - 0.5) / 2, 0, d.lw - 1.001), v = clamp((j - 0.5) / 2, 0, d.lh - 1.001), a = u | 0, b = v | 0, s = u - a, t = v - b, q = b * d.lw + a; land[(j * d.gw + i) * 4 + 2] = 17 * ((d.leaf[q] * (1 - s) + d.leaf[q + 1] * s) * (1 - t) + (d.leaf[q + d.lw] * (1 - s) + d.leaf[q + d.lw + 1] * s) * t); }
  const cover = new T.DataTexture(land, d.gw, d.gh); cover.magFilter = cover.minFilter = T.LinearFilter; cover.needsUpdate = true;
  const built = (x, z) => { const i = Math.floor((x - d.x0) / 0.25), j = Math.floor((z - d.z0) / 0.25); return i < 0 || j < 0 || i >= d.gw || j >= d.gh ? 0 : d.cov[j * d.gw + i] * 0.04; };
  const working = (x, z) => { const i = Math.floor((x - d.x0) / 0.25), j = Math.floor((z - d.z0) / 0.25); return i < 0 || j < 0 || i >= d.gw || j >= d.gh ? 0 : d.work[j * d.gw + i] / 3; };
  const rim = city.rim, floor = (x, z) => (rim(x, z) > 0 ? Math.max(under(x, z), city.ground(x, z)) : under(x, z));

  // ---- streets into strips; on hills they are cut short enough to lie on the land
  const N = isPhone ? 4 : 6, tiles = Array.from({ length: N * N }, () => new Rows(10)), big = new Rows(10, 32768), small = new Rows(10, 65536), y = [];      // what each street strip holds: see strips()
  let street = 0;
  const lay = (p, kind, half, inner) => {
    street++; let along = 0, a = p[0], ya = floor(a[0], a[1]);
    for (let i = 1; i < p.length; i++) {
      const b = p[i], L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < 1e-5) continue;
      if (inner && rim((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) < 0) { a = b; ya = floor(a[0], a[1]); continue; }
      const m = Math.ceil(L / 0.13); y[0] = ya; for (let q = 1; q <= m; q++) y[q] = (floor(a[0] + (b[0] - a[0]) * q / m, a[1] + (b[1] - a[1]) * q / m));
      for (let q = 0; q < m;) {      // as far as a straight strip stays within 2 m of the ground
        let e = q + 1; for (let t = q + 2; t <= m; t++) { let ok = true; for (let c = q + 1; c < t && ok; c++) ok = Math.abs(y[q] + (y[t] - y[q]) * (c - q) / (t - q) - y[c]) < 0.002; if (!ok) break; e = t; }
        const x0 = a[0] + (b[0] - a[0]) * q / m, z0 = a[1] + (b[1] - a[1]) * q / m, x1 = a[0] + (b[0] - a[0]) * e / m, z1 = a[1] + (b[1] - a[1]) * e / m, y0 = y[q], y1 = y[e], far0 = along + L * q / m;
        if (kind === 5) tiles[clamp(Math.floor((z0 + z1 - 2 * d.z0) / 2 / (d.z1 - d.z0) * N), 0, N - 1) * N + clamp(Math.floor((x0 + x1 - 2 * d.x0) / 2 / (d.x1 - d.x0) * N), 0, N - 1)].add(x0, y0, z0, x1, y1, z1, half, kind, far0, street); else big.add(x0, y0, z0, x1, y1, z1, half, kind, far0, street);
        if (kind === 5 || kind < 2) small.add(x0, y0, z0, x1, y1, z1, half, kind, far0, street); q = e;
      }
      along += L; a = b; ya = y[m];
    }
  };
  await eachLine(d.wayN, d.wayX, d.wayZ, d, 0.005, (p, i) => { const k = d.wayK[i]; lay(p, k === 20 ? 0 : k, HALF[k]); });
  for (const { kind, p } of city.main) { lay(p, kind, p[0][2] * (kind < 2 ? 1.22 : 1.10), true); if (due()) await rest(); }
  await breathe();
  for (const q of [d, more]) if (q) { await eachLine(q.miniN, q.miniX, q.miniZ, d, 0.005, (p) => lay(p, 5, HALF[5])); await breathe(); }
  for (let i = 0; i < city.mini.length; i++) { lay(city.mini[i], 5, HALF[5], true); if ((i & 15) === 0 && due()) await rest(); }
  const rank = (k) => (k > 5 ? k - 20 : k); const sorted = new Rows(10, big.n + 1), front = new Rows(10, 32768); {      // drawn in this order: water and rail under streets under freeways
    const kinds = new Set(); for (let i = 0; i < big.n; i++) kinds.add(big.a[i * 10 + 7]);
    for (const k of [...kinds].sort((a, b) => rank(a) - rank(b))) { for (let i = 0; i < big.n; i++) if (big.a[i * 10 + 7] === k) { sorted.a.set(big.a.subarray(i * 10, i * 10 + 10), sorted.n++ * 10); if (k < 2) front.add(...big.a.subarray(i * 10, i * 10 + 10)); } if (due()) await rest(); }
  } await breathe();

  const u = { uShow: basin.show, uNear: city.near, uDusk: dusk, uPx: { value: 0.03 }, uFarLook: { value: 1 }, uGold: { value: 1 }, uFine: { value: 0 }, uSide: { value: 0 }, uRim: city.rimBox, uBox: basin.box, uSun: (sunShift.value ||= new T.Vector2(), sunShift), uCover: { value: cover } };
  const mats = { roof: look('roof', u, isPhone), side: look('side', u, isPhone), road: look('road', u, isPhone) }, fine = [], lanes = [];
  const add = (geo, part, order, into) => { const m = new T.Mesh(geo, mats[part]); m.name = `la-basin-${part}`; m.renderOrder = order; into?.push(m); group.add(m); };
  const mainGeo = await strips(sorted.all), rows = await strips(front.all); await breathe();
  for (const t of tiles) if (t.n) { const g = await strips(t.all); add(g, 'roof', 2.54, fine); add(g, 'side', 2.56, fine); add(g, 'road', 2.57, lanes); await breathe(); }
  add(rows, 'roof', 2.53, fine); add(mainGeo, 'side', 2.58, fine); add(mainGeo, 'road', 2.59);

  // ---- the painted roofs nearest the close-up stand up, thinning outward (illustrative, see the top)
  const kit = city.kit, homes = new Rows(7, 32768), shops = new Rows(7, 16384), trees = new Rows(3, 65536), reach = isPhone ? 5 : 8.5, far = isPhone ? 5 : 10, taken = new Set(); const cell = (x, z) => Math.floor((x - d.x0) / 0.014) * 8192 + Math.floor((z - d.z0) / 0.014);
  for (const h of city.homes) { if (due()) await rest(); if (rim(h[0], h[1]) < 1.9) for (const [a, b] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) taken.add(cell(h[0] + a * 0.010, h[1] + b * 0.010)); }
  await breathe(); let tick = 0;
  for (let si = 0; si < small.n; si++) {
    const o = si * 10, S = small.a, ax = S[o], az = S[o + 2], bx = S[o + 3], bz = S[o + 5], kind = S[o + 7], along = S[o + 8], seed = S[o + 9]; if ((++tick & 127) === 0 && due()) await rest();
    const r0 = Math.max(rim(ax, az), rim(bx, bz)); if (r0 < -(kind === 5 ? reach : far) - 0.3 || Math.min(rim(ax, az), rim(bx, bz)) > 1.7) continue;
    const L = Math.hypot(bx - ax, bz - az), dx = (bx - ax) / L, dz = (bz - az) / L, isHome = kind === 5, lot = isHome ? LOT : SHOP, turn = -Math.atan2(dz, dx);
    for (let k = Math.ceil(along / lot - 0.5); (k + 0.5) * lot < along + L; k++) for (const side of [1, -1]) {
      const u0 = (k + 0.5) * lot - along; if (u0 < 0) continue;
      const h = lotHash(k, side, seed), a = (h & 255) / 255, b = (h >>> 8 & 255) / 255, c = (h >>> 16 & 255) / 255, e = (h >>> 24) / 255, half0 = isHome ? lot * (0.29 + 0.13 * b) : lot * (0.34 + 0.14 * b), half1 = isHome ? 0.0050 + 0.0028 * c : 0.008 + 0.006 * c, v = ((isHome ? 0.0125 : 0.0135) + half1) * side;
      const x = ax + dx * u0 - dz * v, z = az + dz * u0 + dx * v, out = rim(x, z); if (a > built(x, z) * (isHome ? 1.9 : 1.55) || working(x, z) > 0.5 || out > 1.7) continue;
      const luck = (mixUp(h) & 1023) / 1023; if (isHome ? luck < ease(reach * 0.15, reach, -out) || (isPhone && luck < 0.35 + 0.65 * ease(reach * 0.2, reach, -out)) : luck < ease(far * 0.2, far, -out)) continue;
      if (taken.has(cell(x, z))) continue; taken.add(cell(x, z));
      (isHome ? homes : shops).add(x, z, half0 * 2, half1 * 2, turn, e, c);
      if (isHome ? b > 0.30 : b > 0.55) { const t = (k + 0.15 + 0.7 * c) * lot - along, w = (0.0305 - 0.002 * e) * side; trees.add(ax + dx * t - dz * w, az + dz * t + dx * w, 0.0055 + 0.003 * e); }
    }
  }
  // ---- warehouse districts: broad flat roofs between the real streets, over every square whose mapped buildings are mostly works (illustrative too)
  const sheds = new Rows(7); {
    const C = 0.02, gw = Math.ceil((d.x1 - d.x0) / C), gh = Math.ceil((d.z1 - d.z0) / C), road = new Uint8Array(gw * gh), s = [0, 0, 0, 0, 0, 0], works = (x, z) => working(x, z) > 0.6 && built(x, z) > 0.10;
    for (const list of [small, big]) for (let si = 0; si < list.n; si++) {
      if ((++tick & 255) === 0 && due()) await rest(); const o = si * 10, S = list.a; for (let q = 0; q < 6; q++) s[q] = S[o + q]; const L = Math.hypot(s[3] - s[0], s[5] - s[2]); if (!works(s[0], s[2]) && !works(s[3], s[5]) && !works((s[0] + s[3]) / 2, (s[2] + s[5]) / 2)) continue;
      for (let k = 0, m = Math.ceil(L / 0.012); k <= m; k++) road[clamp(Math.floor((s[2] + (s[5] - s[2]) * k / m - d.z0) / C), 0, gh - 1) * gw + clamp(Math.floor((s[0] + (s[3] - s[0]) * k / m - d.x0) / C), 0, gw - 1)] = 1;
    }
    const clear = (i0, j0, i1, j1) => { for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) if (road[j * gw + i]) return false; return true; }, most = isPhone ? 0.8 : 1.7;
    for (let j = 1; j < gh - 6; j += 1) { if (due()) await rest(); for (let i = 1; i < gw - 8; i++) {      // the largest shed that fits each free spot, in 20 m steps
      if (road[j * gw + i]) continue; const x = d.x0 + i * C, z = d.z0 + j * C; if (!works(x + 0.04, z + 0.03)) continue;
      const h = mixUp(j * 8192 + i), a = (h & 255) / 255, b = (h >>> 8 & 255) / 255; let w = 2 + Math.floor(a * a * 4.9), e = 2 + Math.floor(b * b * 2.9);      // mostly 60 to 100 m, a few larger
      while (w > 2 && !clear(i, j, i + w, j + e)) { w--; if (e > 2) e--; } if (!clear(i, j, i + w, j + e)) continue;
      for (let q = j; q <= j + e; q++) for (let p = i; p <= i + w; p++) road[q * gw + p] = 1;
      const cx = x + (w + 1) * C / 2, cz = z + (e + 1) * C / 2, out = rim(cx, cz); if (out > 0.1 || ((h >>> 5) & 255) / 255 > built(cx, cz) * most * (1 - 0.75 * ease(1.5, isPhone ? 9 : 20, -out)) || out < (isPhone ? -9 : -26)) continue;
      sheds.add(cx, cz, (w + 0.15 + 0.3 * a) * C, (e + 0.1 + 0.3 * b) * C, 0, (h >>> 16 & 255) / 255, (h >>> 24) / 255);
    } }
  }
  // ---- trees on the open hills nearby, as thick as the satellite sees them (where each one stands is made up)
  for (let j = 0; j < d.gh; j++) { if (due()) await rest(); for (let i = 0; i < d.gw; i++) {
    const x = d.x0 + i * 0.25, z = d.z0 + j * 0.25, out = rim(x + 0.12, z + 0.12); if (out > 0.4 || out < -far || d.cov[j * d.gw + i] > 3) continue;
    const n = land[(j * d.gw + i) * 4 + 2] / 255 * (isPhone ? 9 : 42) * (1 - ease(far * 0.4, far, -out)); for (let k = 0; k < n; k++) { const h = mixUp((j * 512 + i) * 64 + k); trees.add(x + (h & 1023) / 4096, z + (h >>> 10 & 1023) / 4096, 0.007 + (h >>> 20 & 255) / 255 * 0.005); }
  } }
  await breathe();
  const col = new T.Color(), TILE = new T.Color('#c0805f'), PALE = new T.Color('#d5cec0'), GREY = new T.Color('#978d80'), FLAT = ['#e2d6be', '#cfc8bb', '#c9ab90', '#ebe4d4'], SHED = ['#c2baa9', '#aaa497', '#cfc8b8', '#98938a', '#a39a89'], GREENS = ['#4f8040', '#437237', '#64904a', '#3c6a34'];
  const quad = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), stand = [];
  const raise = async (all, geo, mat, name, place, tint, shadow) => {
    const parts = new Map(), S = isPhone ? 6 : 5, W = all.wide, A = all.a, q = new Array(W).fill(0), shade = shadeTiles(shadow, 0.34, kit.shorten);
    for (let i = 0; i < all.n; i++) { const k = Math.floor((A[i * W] - d.x0) / S) * 64 + Math.floor((A[i * W + 1] - d.z0) / S); parts.get(k)?.push(i) ?? parts.set(k, [i]); }      // by squares of the map, so what is off the screen costs nothing
    for (const list of parts.values()) {
    const m = new T.InstancedMesh(geo, mat, list.length), sh = shade(list.length); m.name = name;
    for (let i = 0; i < list.length; i++) { if ((i & 63) === 0 && due()) await rest(); for (let v = 0, at = list[i] * W; v < W; v++) q[v] = A[at + v]; const g = floor(q[0], q[1]); place(m.instanceMatrix.array, i, q, g - 0.004, 0.004); place(sh.instanceMatrix.array, i, q, g + 0.003, 0); m.setColorAt(i, tint(q)); }
    m.computeBoundingSphere(); sh.boundingSphere = m.boundingSphere; stand.push(m, sh); group.add(sh, m); if (due()) await rest(); }
  };
  await raise(homes, kit.house, kit.homeMat, 'la-rim-homes', (a, i, q, y, dig) => put(a, i, q[0], y, q[1], q[2], 0.0095 + q[6] * 0.004 + dig, q[3], q[4]), (q) => col.copy(q[5] > 0.5 ? TILE : q[5] > 0.28 ? PALE : GREY).lerp(PALE, 0.25 + 0.45 * q[6]).multiplyScalar(0.94 + 0.16 * q[6]), quad); await breathe();
  await raise(shops, kit.cube, kit.flatMat, 'la-rim-shops', (a, i, q, y, dig) => put(a, i, q[0], y, q[1], q[2], 0.010 + q[6] * 0.009 + dig, q[3], q[4]), (q) => col.set(FLAT[Math.floor(q[5] * 3.99)]).multiplyScalar(0.92 + 0.12 * q[6]), quad); await breathe();
  await raise(sheds, kit.cube, kit.shedMat, 'la-sheds', (a, i, q, y, dig) => put(a, i, q[0], y, q[1], q[2], 0.016 + q[6] * 0.012 + dig, q[3], q[4]), (q) => col.set(SHED[Math.floor(q[5] * 4.99)]).multiplyScalar(0.92 + 0.12 * q[6]), quad); await breathe();
  await raise(trees, kit.crown, kit.treeMat, 'la-rim-trees', (a, i, q, y) => put(a, i, q[0], y + 0.003, q[1], q[2], q[2] * 1.15, q[2], i % 7), (q) => col.set(GREENS[Math.floor(q[2] * 1e5) % 4]), new T.CircleGeometry(1, 7).rotateX(-Math.PI / 2)); await breathe();

  await warmEach(group, [tex, cover], warm);
  basin.paint.value = tex; basin.cover.value = cover;
  const parts = [...group.children]; for (const m of parts) m.visible = false; let shown = 0, now = 0, upTo = 0, coming = false; const late = [...fine, ...stand], turn_ = new Map(late.map((m, i) => [m, i])), inFine = new Set(fine), inStand = new Set(stand), inLanes = new Set(lanes), low = new Set(stand.filter((m, i) => /^la-(rim-shops|sheds)$/.test(m.name))), next = () => { upTo++; apply(); onDirty(); if (upTo < late.length) requestAnimationFrame(next); };
  const apply = () => { const f = u.uFine.value > 0.01; if (f && !coming) { coming = true; requestAnimationFrame(next); } parts.forEach((m, i) => { m.visible = i < shown && (!turn_.has(m) || turn_.get(m) < upTo) && (!inFine.has(m) || f) && (!inStand.has(m) || kit.small.value > 0.01 || (now > 38 && low.has(m))) && (!inLanes.has(m) || now > 30); }); };
  const live = () => { shown++; apply(); onDirty(); if (shown < parts.length) requestAnimationFrame(live); };
  return {
    group, counts: { strips: small.n + big.n, homes: homes.n, shops: shops.n, trees: trees.n, sheds: sheds.n }, start(done) { window.__basinIn = this.counts; requestAnimationFrame(live); done(); },
    update(zoom, kmPerPx, real) { now = zoom; group.visible = basin.show.value > 0.002; u.uPx.value = kmPerPx; u.uGold.value = 1 - ease(20, 32, real); u.uFarLook.value = 1 - ease(50, 125, zoom); u.uFine.value = ease(28, 66, zoom); u.uSide.value = ease(75, 135, zoom); apply(); },
  };
}
