// Southern California's cities as solid city blocks: the land between the real main streets and freeways, cut out and raised, with parks,
// airfields and runways as flat, quiet ground between them. Baked by tools/cali/socal-ground/buildings.py and blocks.py.
// Real (OpenStreetMap): every outline, what a block mostly holds (homes, denser streets, offices, works), and the order of the heights,
// which follows the measured building volume on each block. Drawn for the view: the heights themselves, far taller than life; the colours,
// one cream family that pales and warms with density and is blended between neighbours; and at night the soft window glow of the dense blocks.
// Measured heights cover most of Los Angeles, Lancaster and Palmdale. In San Diego and the Coachella Valley few buildings have one: the
// rest are estimated from footprint and use, and where few buildings are mapped the satellite's built-up land stands in (blocks.py).
// Everything is one mesh and one shadow. On the way in the blocks settle into the painted streets and are gone by zoom 24.
import * as T from './vendor/three.module.js';
import { sunShift, windowNight } from './ground.js?v=pass25-dec25';

// the Los Angeles basin with Riverside and Temecula, San Diego County, the Coachella Valley, Lancaster and Palmdale
const AREAS = ['la', 'sd', 'cv', 'av'], URL_ = (area) => `./ground-socal/${area}-blocks.bin.gz?v=pass25-dec25`;
const KX = 111.32 * Math.cos(37.2 * Math.PI / 180), X0 = 0.4 * KX, Z0 = (37.2 - 34.42) * 110.57, CELL = 0.05, STEP = 1 / 80;
// homes, denser streets, offices, works, park, airfield, runway, loose leafy suburb
const TONES = ['#d8bd90', '#f8d2a2', '#fff6e4', '#c9bda6', '#7f9f58', '#b2b18f', '#d6d1bd', '#cdbd92'];
const built = (kind) => kind < 4 || kind > 6;
// A stored height is bent once more, without changing the order: suburbs lie low, and downtown Los Angeles, Hollywood, Wilshire,
// Century City, Long Beach and downtown San Diego stand clear of them. Parks and airfields stay flat.
const LOW = 0.15, stand = (km) => LOW + 1.25 * ease(0.33, 0.70, km) + 0.7 * ease(0.62, 1.5, km);
const ease = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
let pieces = null;

const holds = ([xs, zs], x, z) => {
  let odd = false;
  for (let i = 0, j = xs.length - 1; i < xs.length; j = i++) if ((zs[i] > z) !== (zs[j] > z) && x < (xs[j] - xs[i]) * (z - zs[i]) / (zs[j] - zs[i]) + xs[i]) odd = !odd;
  return odd;
};
// how high the blocks stand at a place in the wide view, so the enlarged towers can stand on them
export function blockTop(x, z) {
  let top = 0;
  for (const p of pieces || []) if (p.top > top && x > p.x0 && x < p.x1 && z > p.z0 && z < p.z1 && p.rings.reduce((o, r) => o !== holds(r, x, z), false)) top = p.top;
  return top;
}

// the same for an enlarged tower, which is a few hundred metres broad: over a street it stands on the blocks either side
export function towerFoot(x, z) {
  let top = blockTop(x, z);
  for (let i = 0; i < 8 && !top; i++) top = blockTop(x + 0.26 * Math.cos(i * Math.PI / 4), z + 0.26 * Math.sin(i * Math.PI / 4));
  return top;
}

export async function loadBlocks() {
  const got = await Promise.all(AREAS.map((a) => loadArea(a).catch(() => null))), all = got.flatMap((q) => q || []);      // an area without its file stays painted
  return pieces = all.length ? all : null;
}
async function loadArea(area) {
  const r = await fetch(URL_(area));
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
    out.push({ kind: kind[i], tone: tone[i] / 255 - 0.5, top: on ? stand(top[i] * STEP) : kind[i] === 6 ? 0.10 : 0.08, base: base[i] ? stand(base[i] * STEP) : 0, rings,
      x0: Math.min(...rings[0][0]), x1: Math.max(...rings[0][0]), z0: Math.min(...rings[0][1]), z1: Math.max(...rings[0][1]) });
  }
  return out;
}

// The colour of each block's surroundings: every block is laid on a coarse grid by its size and spread softly over some 6 km, so one
// district runs into the next and a single odd block does not stand out.
function districts(list) {
  const G = 2, NX = 160, NZ = 140, OX = X0 - 20, OZ = Z0 - 60, c = new T.Color(); let g = new Float32Array(NX * NZ * 4);
  for (const p of list) if (built(p.kind)) {
    const i = ((p.x0 + p.x1) / 2 - OX) / G | 0, j = ((p.z0 + p.z1) / 2 - OZ) / G | 0, w = Math.min(4, (p.x1 - p.x0) * (p.z1 - p.z0)), k = (j * NX + i) * 4;
    if (i < 0 || j < 0 || i >= NX || j >= NZ) continue;
    c.set(TONES[p.kind]); g[k] += c.r * w; g[k + 1] += c.g * w; g[k + 2] += c.b * w; g[k + 3] += w;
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

function shape(list, ground) {
  const pos = [], up = [], side = [], col = [], idx = [], c = new T.Color(), near = new T.Color(), around = districts(list);
  for (const { kind, tone, top, base, rings, x0, x1, z0, z1 } of list) {
    c.set(TONES[kind]);
    if (built(kind)) { if (around((x0 + x1) / 2, (z0 + z1) / 2, near)) c.lerp(near, 0.5); c.multiplyScalar(1 + tone * 0.07 + 0.30 * ease(0.2, 1.0, top)); }
    const dense = built(kind) ? 255 * (kind === 3 ? 0.4 : 1) * (0.12 + 0.88 * ease(0.15, 1.2, top)) : 0;      // how brightly its windows show after dark; works are mostly dark
    const add = (x, z, h, sx, sz, foot) => { pos.push(x, ground(x, z) - foot, z); up.push(h); side.push(sx * 127, sz * 127); col.push(Math.min(255, c.r * 255), Math.min(255, c.g * 255), Math.min(255, c.b * 255), dense); return up.length - 1; };
    const flat = rings.map(([xs, zs]) => xs.map((x, i) => new T.Vector2(x, zs[i])));
    flat.forEach((r, k) => { if (T.ShapeUtils.isClockWise(r) !== (k > 0)) r.reverse(); });
    const first = up.length;
    for (const r of flat) for (const v of r) add(v.x, v.y, top, 0, 0, 0);
    for (const [a, b, d] of T.ShapeUtils.triangulateShape(flat[0], flat.slice(1))) idx.push(first + a, first + d, first + b);
    for (const r of flat) r.forEach((v, i) => {
      const w = r[(i + 1) % r.length], l = Math.hypot(w.x - v.x, w.y - v.y) || 1, sx = (w.y - v.y) / l, sz = -(w.x - v.x) / l;
      const a = add(v.x, v.y, base, sx, sz, 0.3), b = add(w.x, w.y, base, sx, sz, 0.3), d = add(v.x, v.y, top, sx, sz, 0), e = add(w.x, w.y, top, sx, sz, 0);
      idx.push(a, d, b, b, d, e);
    });
  }
  const g = new T.BufferGeometry(), nor = new Int8Array(up.length * 3);
  for (let i = 1; i < nor.length; i += 3) nor[i] = 127;      // lit like the level ground they stand on; the walls get their own shade below
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3, true));
  g.setAttribute('aUp', new T.Float32BufferAttribute(up, 1)); g.setAttribute('aSide', new T.BufferAttribute(new Int8Array(side), 2, true));
  g.setAttribute('aTone', new T.BufferAttribute(new Uint8Array(col), 4, true)); g.setIndex(idx);
  return g;
}

// ground: page heights. sheet: the ground sheet's own uniforms, so roofs carry the same streets and the same lights: the sharp picture of
// the cities (day, night, box) and, past its edge in the desert, the wide one (wide, wideNight, wideBox).
export function buildBlocks(list, ground, sheet) {
  sunShift.value ||= new T.Vector2();
  const geo = shape(list, ground), uRise = { value: 0 }, uMelt = { value: 0 };
  const mat = new T.MeshStandardMaterial({ roughness: 0.93, metalness: 0, emissive: new T.Color('#ffffff'), emissiveIntensity: 0, side: T.DoubleSide, transparent: true });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uRise, uMelt, uSun: sunShift, uDusk: windowNight, uCore: sheet.day, uCoreN: sheet.night, uCBox: sheet.box, uWide: sheet.wide, uWideN: sheet.wideNight, uWBox: sheet.wideBox, uBas: sheet.basin.show, uBasBox: sheet.basin.box });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aUp; attribute vec2 aSide; attribute vec4 aTone; uniform float uRise; varying vec2 vXz, vSide; varying vec4 vTone;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y += aUp * uRise; vXz = position.xz; vSide = aSide; vTone = aTone;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vXz, vSide; varying vec4 vTone; uniform float uMelt, uDusk, uBas; uniform vec4 uBasBox; uniform vec2 uSun; uniform vec4 uCBox, uWBox; uniform sampler2D uCore, uCoreN, uWide, uWideN; float wall, sharp;')
      // both sides are drawn, but the light is always the level ground's
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
      .replace('#include <map_fragment>', `
{ vec2 uv = (vXz - uCBox.xy) * uCBox.zw; vec2 ce = smoothstep(0.0, 0.07, vec2(min(uv.x, 1.0 - uv.x), uv.y)); sharp = ce.x * ce.y;      // the same hand-over between the two pictures as the sheet's
  vec3 px = mix(texture2D(uWide, (vXz - uWBox.xy) * uWBox.zw).rgb, texture2D(uCore, uv).rgb, sharp);
  float pale = smoothstep(0.32, 0.62, px.b) * smoothstep(-0.02, 0.03, px.r - px.b);
  px *= mix(vec3(1.0), vec3(0.46, 0.38, 0.30), pale * uDusk);
  if (uBas > 0.0) { vec2 g = (vXz - uBasBox.xy) * uBasBox.zw, e = smoothstep(0.0, 0.045, min(g, 1.0 - g)); diffuseColor.a *= 1.0 - smoothstep(0.0, 0.35, uBas) * e.x * e.y; }      // the drawn streets of la-basin.js take over
  wall = step(0.5, length(vSide));
  float lit = 0.5 - 0.5 * dot(vSide, uSun / max(1e-4, length(uSun)));      // walls toward the sun are lit, the others stand in shade
  vec3 c = vTone.rgb * mix(vec3(1.0), vec3(0.40, 0.34, 0.31), uDusk);
  c = mix(c, px, uMelt);
  diffuseColor.rgb = c * mix(1.0, mix(mix(0.80, 0.48, vTone.a), mix(0.94, 0.82, vTone.a), lit), wall * (1.0 - 0.6 * smoothstep(0.7, 1.0, uMelt))); }`)
      .replace('#include <emissivemap_fragment>', `
{ vec3 lamps = mix(texture2D(uWideN, (vXz - uWBox.xy) * uWBox.zw).rgb, texture2D(uCoreN, (vXz - uCBox.xy) * uCBox.zw).rgb, sharp);
  // the painted lamps have a deep orange pool from Westwood to Hollywood; on the pale blocks it is drawn back to the lamplight of the rest
  float l = dot(lamps, vec3(0.30, 0.59, 0.11)), windows = vTone.a * (1.0 - 0.8 * uMelt) * (0.5 + 0.7 * smoothstep(0.0, 0.25, l));
  lamps = mix(lamps, l * vec3(1.20, 0.97, 0.64), 0.70);
  totalEmissiveRadiance *= lamps * (1.0 - 0.45 * wall) + windows * vec3(0.064, 0.042, 0.022) * (1.0 + 0.5 * wall); }`);
  };
  mat.customProgramCacheKey = () => 'lablocks3';
  const mesh = new T.Mesh(geo, mat); mesh.name = 'la-blocks'; mesh.renderOrder = 2.8; mesh.frustumCulled = false; mesh.visible = false;
  // one flat shadow for all of them, laid on the ground; the stencil keeps overlaps from doubling up (as castShadows in ground.js)
  const dark = new T.MeshBasicMaterial({ color: '#2b2018', transparent: true, opacity: 0.28, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2.6, polygonOffsetUnits: -8,
    stencilWrite: true, stencilRef: 0, stencilFunc: T.EqualStencilFunc, stencilZPass: T.IncrementStencilOp });
  dark.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uRise, uSun: sunShift, uDusk: windowNight });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aUp; uniform float uRise; uniform vec2 uSun;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.xz += uSun * aUp * uRise; transformed.y += 0.04;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uDusk;').replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.a *= 1.0 - uDusk;');
  };
  dark.customProgramCacheKey = () => 'lablocksshade1';
  const shade = new T.Mesh(geo, dark); shade.name = 'la-blocks-shade'; shade.renderOrder = 2.7; shade.frustumCulled = false; shade.visible = false;
  let ready = false;
  return {
    mesh, shade, show() { ready = true; },
    // they come up as the view nears Southern California, and go down with the enlarged towers (8.5 to 24, statewide-cities.js)
    update(zoom, color, glow) {
      const rise = ease(3.8, 5.6, zoom) * (1 - ease(8.5, 24, zoom));
      uRise.value = rise; uMelt.value = Math.max(0.14, ease(9, 15, zoom), 1 - ease(3.8, 5.2, zoom));
      mesh.visible = ready && rise > 0.02; shade.visible = mesh.visible && windowNight.value < 0.98;
      mat.color.copy(color); mat.emissiveIntensity = glow;
    },
  };
}
