// The Los Angeles basin as solid city blocks: the land between the real main streets and freeways, cut out and raised, with parks,
// airfields and runways as flat, crisp ground between them. Baked by tools/cali/socal-ground/buildings.py and blocks.py.
// Real (OpenStreetMap): every outline, what a block mostly holds (homes, denser streets, offices, works), and the order of the heights,
// which follows the measured building volume on each block. Drawn for the view: the heights themselves, far taller than life.
// Everything is one mesh and one shadow. On the way in the blocks settle into the painted streets and are gone by zoom 24.
import * as T from './vendor/three.module.js';
import { sunShift, windowNight } from './ground.js?v=pass23-dec24';

const URL_ = './ground-socal/la-blocks.bin.gz?v=pass23-dec24';
const KX = 111.32 * Math.cos(37.2 * Math.PI / 180), X0 = 0.4 * KX, Z0 = (37.2 - 34.42) * 110.57, CELL = 0.05, STEP = 1 / 80;
// homes, denser streets, offices, works, park, airfield, runway, loose leafy suburb
const TONES = ['#dcb98a', '#c68a5e', '#efe6d3', '#b4b1a8', '#6f9c45', '#c9c8b8', '#4d5356', '#c8bb88'];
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

export async function loadBlocks() {
  const r = await fetch(URL_);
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
    out.push({ kind: kind[i], tone: tone[i] / 255 - 0.5, top: top[i] * STEP, base: base[i] * STEP, rings,
      x0: Math.min(...rings[0][0]), x1: Math.max(...rings[0][0]), z0: Math.min(...rings[0][1]), z1: Math.max(...rings[0][1]) });
  }
  pieces = out;
  return out;
}

function shape(list, ground) {
  const pos = [], up = [], side = [], col = [], idx = [], c = new T.Color();
  for (const { kind, tone, top, base, rings } of list) {
    c.set(TONES[kind]).multiplyScalar(kind < 4 || kind > 6 ? 1 + tone * 0.16 : 1);
    const add = (x, z, h, sx, sz, foot) => { pos.push(x, ground(x, z) - foot, z); up.push(h); side.push(sx * 127, sz * 127); col.push(Math.min(255, c.r * 255), Math.min(255, c.g * 255), Math.min(255, c.b * 255)); return up.length - 1; };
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
  g.setAttribute('aTone', new T.BufferAttribute(new Uint8Array(col), 3, true)); g.setIndex(idx);
  return g;
}

// ground: page heights. core: { day, night, box } uniforms shared with the sheet, so roofs carry the same streets and the same lights.
export function buildBlocks(list, ground, core) {
  sunShift.value ||= new T.Vector2();
  const geo = shape(list, ground), uRise = { value: 0 }, uMelt = { value: 0 };
  const mat = new T.MeshStandardMaterial({ roughness: 0.93, metalness: 0, emissive: new T.Color('#ffffff'), emissiveIntensity: 0, side: T.DoubleSide, transparent: true });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uRise, uMelt, uSun: sunShift, uDusk: windowNight, uCore: core.day, uCoreN: core.night, uCBox: core.box });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aUp; attribute vec2 aSide; attribute vec3 aTone; uniform float uRise; varying vec2 vXz, vSide; varying vec3 vTone;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y += aUp * uRise; vXz = position.xz; vSide = aSide; vTone = aTone;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vXz, vSide; varying vec3 vTone; uniform float uMelt, uDusk; uniform vec2 uSun; uniform vec4 uCBox; uniform sampler2D uCore, uCoreN; float wall;')
      // both sides are drawn, but the light is always the level ground's
      .replace('#include <normal_fragment_begin>', 'vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;')
      .replace('#include <map_fragment>', `
{ vec3 px = texture2D(uCore, (vXz - uCBox.xy) * uCBox.zw).rgb;
  float pale = smoothstep(0.32, 0.62, px.b) * smoothstep(-0.02, 0.03, px.r - px.b);
  px *= mix(vec3(1.0), vec3(0.46, 0.38, 0.30), pale * uDusk);
  wall = step(0.5, length(vSide));
  float lit = 0.5 - 0.5 * dot(vSide, uSun / max(1e-4, length(uSun)));      // walls toward the sun are lit, the others stand in shade
  vec3 c = vTone * mix(vec3(1.0), vec3(0.40, 0.34, 0.31), uDusk);
  c = mix(c, px, uMelt);
  diffuseColor.rgb = c * mix(1.0, mix(0.46, 0.80, lit), wall * (1.0 - 0.6 * smoothstep(0.7, 1.0, uMelt))); }`)
      .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= texture2D(uCoreN, (vXz - uCBox.xy) * uCBox.zw).rgb * (1.0 - 0.45 * wall);');
  };
  mat.customProgramCacheKey = () => 'lablocks1';
  const mesh = new T.Mesh(geo, mat); mesh.name = 'la-blocks'; mesh.renderOrder = 2.8; mesh.frustumCulled = false; mesh.visible = false;
  // one flat shadow for all of them, laid on the ground; the stencil keeps overlaps from doubling up (as castShadows in ground.js)
  const dark = new T.MeshBasicMaterial({ color: '#2b2018', transparent: true, opacity: 0.40, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2.6, polygonOffsetUnits: -8,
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
