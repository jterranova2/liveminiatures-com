// Northern California ground sheet: one painted picture of the Bay Area, Delta and Sacramento (land cover, farm
// fields, hills, water, every real road) draped on finer heights, with the same streets lit after dark.
// Baked by tools/cali/norcal-ground/bake.py from OpenStreetMap, ESA WorldCover and AWS Terrain Tiles.
// If any file fails to load the page keeps its statewide ground and the older Bay sheets.
import * as T from './vendor/three.module.js';
import { wideLook, townGlow, moonlit, SHORE, shoreUniforms } from './surround.js?v=pass28-dec25';

const DIR = './ground/';
const V = '?v=pass28-dec25';
const FEATHER = 0.085;            // share of the sheet that blends into the statewide ground at each edge
const RELIEF = 0.56;              // finer hills are steeper, so they are drawn a little lower than the statewide ones

// a fixed screen grain: while the south sheet arrives, each pixel shows either the new ground or the old, never both
const GRAIN = 'fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))))';
const ease = (t) => { const q = Math.max(0, Math.min(1, t)); return q * q * (3 - 2 * q); };

// the painted sheet itself, for anything standing on it that wants the colour of its own neighbourhood
export const groundPaint = { map: { value: null }, box: { value: new T.Vector4() } };

// The painted Bay towns are salmon clay. By day in the nearer views this turns them to the cream stone of their raised blocks (bay-blocks.js),
// here and in everything that borrows the paint. Freeways are yellower and brighter than the clay and keep their colour; so do hills and trees.
// It stops short of Sacramento, which has its own sheet and look, and is off in the wide views and after dark.
export const bayTone = {
  uniforms: { uBayCream: { value: 0 } },
  head: `
uniform float uBayCream;
vec3 bayCream(vec3 c, vec2 at) {
  float here = max(1.0 - smoothstep(${((-121.75 + 119.4) * 88.67).toFixed(1)}, ${((-121.55 + 119.4) * 88.67).toFixed(1)}, at.x), smoothstep(${((37.2 - 38.34) * 110.57).toFixed(1)}, ${((37.2 - 38.24) * 110.57).toFixed(1)}, at.y));
  float clay = smoothstep(1.17, 1.38, c.r / max(c.g, 0.001)) * (1.0 - smoothstep(0.72, 0.92, c.r)) * smoothstep(0.02, 0.08, c.r) * smoothstep(0.165, 0.215, c.b / max(c.r, 0.001));
  return mix(c, dot(c, vec3(0.30, 0.59, 0.11)) * vec3(1.25, 1.05, 0.72), 0.88 * clay * here * uBayCream);
}`,
};

export async function loadGroundHeights(elevScale) {
  return loadHeights(elevScale, '');
}

async function loadHeights(elevScale, pre) {
  try {
    if (typeof DecompressionStream === 'undefined') return null;
    const [mr, hr] = await Promise.all([fetch(`${DIR}${pre}meta.json${V}`), fetch(`${DIR}${pre}height.bin.gz${V}`)]);
    if (!mr.ok || !hr.ok) return null;
    const m = await mr.json();
    const buf = await new Response(hr.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    const d = new Int16Array(buf);
    const { hw, hh } = m;
    if (d.length !== hw * hh) return null;
    const h = new Float32Array(hw * hh);
    for (let j = 0; j < hh; j++) { let s = 0; for (let i = 0; i < hw; i++) { s += d[j * hw + i]; h[j * hw + i] = s * m.q * elevScale * RELIEF; } }
    if (!pre) {      // Angel Island has its own finer shape on top (bay-detail.js), so here it lies low beneath it
      const X = (lon) => (lon + 119.4) * 111.32 * Math.cos(37.2 * Math.PI / 180), cx = (X(-122.4315) - m.x0) / (m.x1 - m.x0) * (hw - 1), cz = ((37.2 - 37.8625) * 110.57 - m.z0) / (m.z1 - m.z0) * (hh - 1), r = 1.7 / (m.x1 - m.x0) * (hw - 1);
      for (let j = Math.floor(cz - r); j <= cz + r; j++) for (let i = Math.floor(cx - r); i <= cx + r; i++) h[j * hw + i] *= 0.2;
    }
    const inside = (x, z) => {
      const u = (x - m.x0) / (m.x1 - m.x0), v = (z - m.z0) / (m.z1 - m.z0);
      return ease(Math.min(u, 1 - u) / FEATHER) * ease(Math.min(v, 1 - v) / FEATHER);
    };
    const at = (x, z) => {
      const fx = Math.max(0, Math.min(hw - 1.001, (x - m.x0) / (m.x1 - m.x0) * (hw - 1)));
      const fz = Math.max(0, Math.min(hh - 1.001, (z - m.z0) / (m.z1 - m.z0) * (hh - 1)));
      const i = fx | 0, j = fz | 0, tx = fx - i, tz = fz - j, k = j * hw + i;
      return (h[k] * (1 - tx) + h[k + 1] * tx) * (1 - tz) + (h[k + hw] * (1 - tx) + h[k + hw + 1] * tx) * tz;
    };
    return { meta: m, h, inside, at, elevScale };
  } catch { return null; }
}

// Cuts the sheet's solid middle out of anything drawn for the statewide view (old ground, schematic highways).
export function makeGroundClip(ground) {
  const m = ground?.meta;
  const on = { value: 0 }, near = { value: 0 }, box = { value: m ? new T.Vector4(m.x0, m.z0, 1 / (m.x1 - m.x0), 1 / (m.z1 - m.z0)) : new T.Vector4() };
  // the strip around Monterey Bay (south sheet): its box, and how far it has taken over (0 to 1)
  const south = { on: { value: 0 }, box: { value: new T.Vector4() } };
  const patch = (mat, edge = 0.97, onlyNear = false) => {
    if (!m) return; const fade = onlyNear ? 'f' : '';
    const prev = mat.onBeforeCompile;
    mat.onBeforeCompile = (s, r) => {
      prev?.call(mat, s, r);
      s.uniforms.uGOn = onlyNear ? near : on; s.uniforms.uGBox = box; s.uniforms.uSOn = south.on; s.uniforms.uSBox = south.box;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vGxz;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvGxz = (modelMatrix * vec4(transformed, 1.0)).xz;');
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vGxz; uniform float uGOn, uSOn; uniform vec4 uGBox, uSBox;')
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
${fade ? '{ if (uGOn > 0.5) { vec2 lo = uGBox.xy - vGxz, d = max(lo, -lo - 1.0 / uGBox.zw); if (max(d.x, d.y) < -8.0) discard; } vec2 g, e;' : `{ vec2 g = (vGxz - uGBox.xy) * uGBox.zw; vec2 e = smoothstep(0.0, ${FEATHER.toFixed(3)}, min(g, 1.0 - g)); if (uGOn > 0.5 && e.x * e.y > ${edge.toFixed(2)}) discard;`}
  if (uSOn > 0.0) { g = (vGxz - uSBox.xy) * uSBox.zw; e = smoothstep(0.0, ${FEATHER.toFixed(3)}, min(g, 1.0 - g)); if (e.x * e.y > ${edge.toFixed(2)} && ${GRAIN} < uSOn) discard; } }`);
      // a drawn highway thins out over the last stretch before the sheet, whose own painted roads carry on, so it never stops in open land
      if (fade) s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n{ vec2 lo = uGBox.xy - vGxz, d = max(lo, -lo - 1.0 / uGBox.zw); if (uGOn > 0.5) diffuseColor.a *= smoothstep(-8.0, 34.0, max(d.x, d.y)); }');
    };
    mat.customProgramCacheKey = () => `gclip${edge}${fade}${prev ? 'p' : ''}`;
  };
  return { on, near, south, patch };
}

// What the land around Sacramento is used for (tree cover, industry, shops, parks), one byte per 30 m patch.
// Baked by tools/cali/norcal-ground/sac_cover.py from ESA WorldCover and OpenStreetMap.
let sacCover = null;
export function loadSacCover() {
  return sacCover ||= Promise.all([fetch(`${DIR}sac-cover.json${V}`).then((r) => r.json()),
    fetch(`${DIR}sac-cover.bin.gz${V}`).then((r) => new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())])
    .then(([m, b]) => { const d = new Uint8Array(b); return d.length === m.w * m.h ? { ...m, d, lon0: -119.4, lat0: 37.2, kx: 111.32 * Math.cos(37.2 * Math.PI / 180), kz: 110.57 } : null; }).catch(() => null);
}

export function createGroundSheet({ scene, ground, clip, coarseElev, land, frame, isPhone, maxAnisotropy, onDirty }) {
  if (!ground) return null;
  const { meta: m } = ground;
  // the relief is lit from the full height grid, so ridges stay crisp whatever the mesh density
  const reliefMap = ({ meta: m, h }) => {
  const nrm = new Uint8Array(m.hw * m.hh * 4), dx = (m.x1 - m.x0) / (m.hw - 1), dz = (m.z1 - m.z0) / (m.hh - 1);
  for (let j = 0; j < m.hh; j++) for (let i = 0; i < m.hw; i++) {
    const k = j * m.hw + i, l = h[i ? k - 1 : k], r = h[i < m.hw - 1 ? k + 1 : k], t = h[j ? k - m.hw : k], b = h[j < m.hh - 1 ? k + m.hw : k];
    const gx = (l - r) / (2 * dx) * 0.82, gz = (t - b) / (2 * dz) * 0.82, n = 127.5 / Math.hypot(gx, 1, gz);
    nrm[k * 4] = 127.5 + gx * n; nrm[k * 4 + 1] = 127.5 + n; nrm[k * 4 + 2] = 127.5 + gz * n; nrm[k * 4 + 3] = 255;
  }
  const ntex = new T.DataTexture(nrm, m.hw, m.hh);
  ntex.magFilter = T.LinearFilter; ntex.minFilter = T.LinearMipmapLinearFilter; ntex.generateMipmaps = true; ntex.channel = 1; ntex.needsUpdate = true;
  return ntex; };
  const relief = reliefMap(ground);

  const uFar = { value: 1 }, uLand = { value: land }, uFrame = { value: new T.Vector4(frame.x, frame.z, 1 / frame.texW, 1 / frame.texH) };
  const uLod = { value: isPhone ? 6.5 : 7.5 };
  const dayTint = new T.Color('#ffffff'), nightTint = new T.Color(1.22, 1.12, 1.20), wideNight = new T.Color(1.42, 1.36, 1.44), wideMoon = new T.Color(2.10, 2.10, 2.72), tmpTint = new T.Color();

  const uKOn = { value: 0 }, uKBox = { value: new T.Vector4(0, 0, 1, 1) };
  // the Delta's real fields (tools/cali/norcal-ground/delta_fields.py; the box is printed there), over the drawn checkerboard
  const uField = { value: null }, uFieldOn = { value: 0 }, uFieldBox = { value: new T.Vector4(-232.2496, -134.9388, 1 / 97.532, 1 / 123.892) };
  const uUse = { value: null }, uUseBox = { value: new T.Vector4(0, 0, 1, 1) };
  function useMap(c) {
    const px = new Uint8Array(c.w * c.h * 4);
    for (let i = 0; i < c.d.length; i++) { const v = c.d[i]; px[i * 4] = v & 1 ? 255 : 0; px[i * 4 + 1] = v & 4 ? 255 : 0; px[i * 4 + 2] = v & 8 ? 255 : 0; px[i * 4 + 3] = v & 16 ? 255 : 0; }
    const t = new T.DataTexture(px, c.w, c.h); t.magFilter = T.LinearFilter; t.minFilter = T.LinearFilter; t.needsUpdate = true;
    const x0 = (c.west - c.lon0) * c.kx, z0 = (c.lat0 - c.n) * c.kz;
    uUseBox.value.set(x0, z0, 1 / ((c.e - c.west) * c.kx), 1 / ((c.n - c.s) * c.kz)); uUse.value = t;
  }
  const mainTop = (x, z, c) => { const g = ground.inside(x, z); return g >= 1 ? ground.at(x, z) : Math.max(c + 0.22, ground.at(x, z) * g + c * (1 - g)); };
  function makeSheet(box, nx, lift, kind, field = ground, ntex = relief) {
    const main = kind === 'main', south = kind === 'south', { meta: m, inside, at } = field;
    const nz = Math.round(nx * (box.z1 - box.z0) / (box.x1 - box.x0)), nV = (nx + 1) * (nz + 1);
    const pos = new Float32Array(nV * 3), uv = new Float32Array(nV * 2), uv1 = new Float32Array(nV * 2), nor = new Float32Array(nV * 3);
    for (let j = 0, k = 0; j <= nz; j++) for (let i = 0; i <= nx; i++, k++) {
      const u = i / nx, v = j / nz, x = box.x0 + u * (box.x1 - box.x0), z = box.z0 + v * (box.z1 - box.z0), f = inside(x, z);
      let y = at(x, z) + lift;
      if (f < 1) {
        const c = coarseElev(x, z);
        if (south) { const c1 = mainTop(x, z, c) + lift; y = Math.max(c1, y * f + c1 * (1 - f)); }   // its edges settle onto the main sheet where they overlap
        else y = Math.max(c + 0.22, y * f + c * (1 - f));
      }
      pos[k * 3] = x; pos[k * 3 + 1] = y; pos[k * 3 + 2] = z; uv[k * 2] = u; uv[k * 2 + 1] = v; nor[k * 3 + 1] = 1;
      uv1[k * 2] = (x - m.x0) / (m.x1 - m.x0); uv1[k * 2 + 1] = (z - m.z0) / (m.z1 - m.z0);
    }
    const idx = new Uint32Array(nx * nz * 6);
    for (let j = 0, q = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1;
      idx[q++] = a; idx[q++] = c; idx[q++] = b; idx[q++] = b; idx[q++] = c; idx[q++] = d;
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(nor, 3));
    geo.setAttribute('uv', new T.BufferAttribute(uv, 2)); geo.setAttribute('uv1', new T.BufferAttribute(uv1, 2));
    geo.setIndex(new T.BufferAttribute(idx, 1));
    const mat = new T.MeshStandardMaterial({ roughness: 0.93, metalness: 0, transparent: true, normalMap: ntex, normalMapType: T.ObjectSpaceNormalMap,
      emissive: new T.Color('#ffffff'), emissiveIntensity: 0 });
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uDusk: windowNight, uFar, uLand, uFrame, uLod, uSOn: clip.south.on, uSBox: clip.south.box, uKOn, uKBox, uUse, uUseBox }, kind === 'close' ? {} : shoreUniforms, main ? { uField, uFieldOn, uFieldBox, ...bayTone.uniforms } : {});
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vWxz;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvWxz = transformed.xz;');
      // Wide views: the sheet takes the statewide picture's broad colour (its own fine detail stays) and lets the
      // open sea fade out, so it never reads as a pasted square. Close up it is simply itself.
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec2 vWxz; uniform float uFar, uLod, uDusk, uSOn, uKOn; uniform sampler2D uLand; uniform vec4 uFrame, uSBox, uKBox;${kind === 'close' ? ' uniform sampler2D uUse; uniform vec4 uUseBox;' : `\n${SHORE}`}${main ? `uniform sampler2D uField; uniform float uFieldOn; uniform vec4 uFieldBox;${bayTone.head}` : ''}`)
        .replace('#include <map_fragment>', `
{ vec4 px = texture2D(map, vMapUv);
  vec2 e = smoothstep(0.0, ${FEATHER.toFixed(3)}, min(vMapUv, 1.0 - vMapUv));
  ${kind === 'close' ? '' : 'px.rgb = shoreWater(px.rgb, vWxz, 1.0 - uDusk);'}
  ${main ? `if (uFieldOn > 0.0) { vec2 g = (vWxz - uFieldBox.xy) * uFieldBox.zw, q = smoothstep(0.0, 0.06, min(g, 1.0 - g)); vec4 f = texture2D(uField, g);
    float road = max(smoothstep(1.18, 1.38, px.r / max(px.g, 0.001)), smoothstep(0.52, 0.72, px.b / max(px.g, 0.001)));      // roads, towns and water stay as painted
    px.rgb = mix(px.rgb, f.rgb, 0.86 * f.a * q.x * q.y * (1.0 - road) * uFieldOn); }
  px.rgb = bayCream(px.rgb, vWxz);
  float sea = clamp((1.0 - px.a) * 2.0, 0.0, 1.0);
  vec3 low = textureLod(map, vMapUv, uLod).rgb, wide = textureLod(uLand, (vWxz - uFrame.xy) * uFrame.zw, 5.5).rgb;
  vec3 k = clamp(wide / max(low, vec3(0.02)), vec3(0.6), vec3(2.2));
  float dry = smoothstep(-0.02, 0.05, max(px.r, px.g) - px.b);
  // from far away the fine town and field speckle is calmed, so the sheet has the same grain as its neighbours
  px.rgb = mix(px.rgb, textureLod(map, vMapUv, uLod - 2.4).rgb, uFar * 0.85 * dry);
  px.rgb *= mix(vec3(1.0), k, uFar * dry * 0.9);
  float off = smoothstep(0.02, 0.26, vMapUv.x) * smoothstep(0.02, 0.22, 1.0 - vMapUv.y);
  float a = (1.0 - sea * uFar) * mix(1.0, off, sea);
  // under the solid middle of the Sacramento sheet it is not drawn: its coarser mesh would poke through at the river bends
  if (uKOn > 0.5) { vec2 g = (vWxz - uKBox.xy) * uKBox.zw; vec2 q = min(g, 1.0 - g); if (min(q.x, q.y) > ${(FEATHER + 0.02).toFixed(3)}) discard; }
  // where the south sheet lies on top, this one bows out before its own soft edge begins
  if (uSOn > 0.0) { vec2 g = (vWxz - uSBox.xy) * uSBox.zw; float gone = smoothstep(0.09, 0.17, g.y) * smoothstep(0.075, 0.085, min(g.x, 1.0 - g.x));
    a *= 1.0 - uSOn * gone; if (a < 0.01 || (gone > 0.0 && sea < 0.15 && ${GRAIN} < uSOn)) discard; }`
    : south ? `if (${GRAIN} >= uSOn) discard;
  float a = 1.0 - clamp((1.0 - px.a) * 2.0, 0.0, 1.0);          // the open sea stays the statewide one` : `float a = 1.0;
  // the city floor changes with what stands on it: paved yards, shopping streets, shade under trees, mown parks
  { vec2 q = (vWxz - uUseBox.xy) * uUseBox.zw; vec4 use = texture2D(uUse, q) * step(0.0, min(min(q.x, q.y), min(1.0 - q.x, 1.0 - q.y)));
    float lum = dot(px.rgb, vec3(0.30, 0.59, 0.11)), road = smoothstep(0.42, 0.60, px.b), land = (1.0 - road) * smoothstep(-0.03, 0.02, px.r - px.b);
    px.rgb *= mix(vec3(1.10, 1.07, 1.00), vec3(1.0), uDusk);
    px.rgb = mix(px.rgb, vec3(lum) * vec3(1.16, 1.12, 1.03) + 0.045, use.g * 0.80 * land);
    px.rgb = mix(px.rgb, vec3(lum) * vec3(1.20, 1.10, 0.94) + 0.030, use.b * 0.62 * land);
    px.rgb = mix(px.rgb, px.rgb * vec3(0.80, 1.10, 0.62), use.a * 0.75 * land);
    px.rgb = mix(px.rgb, px.rgb * vec3(0.66, 0.78, 0.62), use.r * 0.60 * land); }`}
  // after dark, pale pavement and roofs drop back to a warm brown so the lights carry the towns
  float pale = smoothstep(0.32, 0.62, px.b) * smoothstep(-0.02, 0.03, px.r - px.b);
  px.rgb *= mix(vec3(1.0), vec3(0.46, 0.38, 0.30), pale * uDusk${main || south ? ' * (1.0 - uFar)' : ' * 0.5'});
  diffuseColor.rgb *= px.rgb; diffuseColor.a *= e.x * e.y * a; }`);
    };
    mat.customProgramCacheKey = () => `ground${kind}12`;
    if (main) townGlow(mat, windowNight, '((vWxz - uFrame.xy) * uFrame.zw)');
    if (main) moonlit(mat, windowNight, wideLook);
    const mesh = new T.Mesh(geo, mat);
    mesh.renderOrder = main ? 2 : south ? 2.2 : 2.5; mesh.visible = false; mesh.frustumCulled = false;
    if (!main) { mat.polygonOffset = true; mat.polygonOffsetFactor = -2; mat.polygonOffsetUnits = -4; }
    scene.add(mesh);
    // the height of the drawn surface itself, on its own triangles, for what must lie exactly on it
    const Y = (i, j) => pos[(j * (nx + 1) + i) * 3 + 1];
    const surface = (x, z) => {
      const u = Math.max(0, Math.min(nx - 0.001, (x - box.x0) / (box.x1 - box.x0) * nx)), v = Math.max(0, Math.min(nz - 0.001, (z - box.z0) / (box.z1 - box.z0) * nz)), i = u | 0, j = v | 0, s = u - i, t = v - j, b = Y(i + 1, j), c = Y(i, j + 1);
      return s + t <= 1 ? Y(i, j) + (b - Y(i, j)) * s + (c - Y(i, j)) * t : Y(i + 1, j + 1) + (c - Y(i + 1, j + 1)) * (1 - s) + (b - Y(i + 1, j + 1)) * (1 - t);
    };
    return { mesh, mat, surface, nightAsked: false };
  }

  const load = async (name) => {
    const t = await new T.TextureLoader().loadAsync(`${DIR}${name}.webp${V}`);
    t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.anisotropy = maxAnisotropy; return t;
  };
  let night = 0, sac = null, sacAsked = false, sou = null, souAsked = false, souSince = 0;
  const size = isPhone ? '-phone' : '';
  // moonlit relief in the wide views, darker ground close up where the street lamps carry the picture
  const tint = (sh) => sh.mat.color.copy(dayTint).lerp(tmpTint.copy(nightTint).lerp(wideNight, uFar.value).lerp(wideMoon, wideLook.value), night);
  function light(sh, nightName) {
    tint(sh);
    sh.mat.emissiveIntensity = sh.mat.emissiveMap ? night * (0.92 + 2.1 * uFar.value) : 0;
    if (night > 0.02 && !sh.nightAsked) {
      sh.nightAsked = true;
      load(nightName).then((t) => { sh.mat.emissiveMap = t; if (sh === main) nightMap.value = t; sh.mat.needsUpdate = true; apply(night); }).catch(() => {});
    }
  }
  const nightMap = { value: null }, main = makeSheet(m, isPhone ? 300 : 620, 0, 'main');
  main.mesh.name = 'norcal-ground';
  function apply(n) {
    night = n;
    light(main, `night${size}`);
    if (sac) light(sac, `sac-night${size}`);
    if (sou) light(sou, `south-night${size}`);
    onDirty?.();
  }
  const ready = load(`day${size}`).then((t) => {
    main.mat.map = t; main.mat.needsUpdate = true; main.mesh.visible = true; groundPaint.map.value = t; groundPaint.box.value.set(m.x0, m.z0, 1 / (m.x1 - m.x0), 1 / (m.z1 - m.z0)); clip.on.value = 1; apply(night); return true;
  }).catch(() => false);
  // the sharper sheet around Sacramento is fetched only when someone goes there
  async function askSac() {
    sacAsked = true;
    try {
      const [r, t, c] = await Promise.all([fetch(`${DIR}sac-meta.json${V}`).then((q) => q.json()), load(`sac-day${size}`), loadSacCover()]);
      if (c) useMap(c);
      const sh = makeSheet(r, 150, 0.03, 'close');
      sh.mat.map = t; sh.mesh.visible = true; sh.mesh.name = 'sacramento-ground'; uKBox.value.set(r.x0, r.z0, 1 / (r.x1 - r.x0), 1 / (r.z1 - r.z0)); sh.mat.emissive.set('#ffd2a0'); sac = sh; apply(night);
    } catch { /* the main sheet carries on alone */ }
  }
  // the strip around Monterey Bay, seen along the bottom of the Bay view: fetched on the way there, never for the wide views
  const SOUTH = { x0: -274.9, x1: -155.2, z0: -2.2, z1: 61.9 };
  async function askSouth() {
    souAsked = true;
    try {
      const [f, t] = await Promise.all([loadHeights(ground.elevScale, 'south-'), load(`south-day${size}`)]);
      if (!f) return;
      const b = f.meta, sh = makeSheet(b, isPhone ? 176 : 364, 0.03, 'south', f, reliefMap(f));
      sh.mat.map = t; sh.mesh.name = 'south-ground'; sh.inside = f.inside;
      clip.south.box.value.set(b.x0, b.z0, 1 / (b.x1 - b.x0), 1 / (b.z1 - b.z0)); sou = sh; apply(night);
    } catch { /* the statewide ground carries on there */ }
  }
  let fieldsAsked = false;
  async function askFields() {
    fieldsAsked = true;
    try { uField.value = await load('delta-fields'); onDirty?.(); } catch { /* the drawn fields stay */ }
  }
  const [sx, sz] = [(-121.4944 + 119.4) * 111.32 * Math.cos(37.2 * Math.PI / 180), (37.2 - 38.5816) * 110.57];
  function update(zoom, x, z) {
    uFar.value = 1 - ease((zoom - 3.2) / 4.8);
    bayTone.uniforms.uBayCream.value = (1 - uFar.value) * (1 - windowNight.value); uFieldOn.value = uField.value ? 1 - uFar.value : 0;
    if (!fieldsAsked && zoom > 5 && x < -100 && z > -190 && z < 40) void askFields();
    clip.near.value = clip.on.value && zoom > 3.6 ? 1 : 0;     // the drawn highways run right through the sheet in wide views
    tint(main);
    if (main.mat.emissiveMap) main.mat.emissiveIntensity = night * (0.92 + 2.1 * uFar.value);
    if (sou) {
      const want = clip.on.value * ease((zoom - 6) / 2.5);
      if (want && !souSince) souSince = performance.now();
      const arrived = souSince ? Math.min(1, (performance.now() - souSince) / 350) : 0;
      clip.south.on.value = want * arrived; sou.mesh.visible = clip.south.on.value > 0;
      if (want && arrived < 1) onDirty?.();
    } else if (!souAsked && zoom > 6 && Math.hypot(Math.max(SOUTH.x0 - x, 0, x - SOUTH.x1), Math.max(SOUTH.z0 - z, 0, z - SOUTH.z1)) < 1450 / zoom) void askSouth();
    if (sac) { sac.mesh.visible = zoom > 14; uKOn.value = sac.mesh.visible ? 1 : 0; }
    else if (!sacAsked && zoom > 24 && Math.hypot(x - sx, z - sz) < 45) void askSac();
  }
  const paper = { surface: main.surface, day: groundPaint.map, night: nightMap, box: groundPaint.box, color: () => main.mat.color, glow: () => main.mat.emissiveIntensity };
  return { ready, paper, setNight: apply, update, farness: () => uFar.value, covers: (x, z) => (main.mesh.visible && ground.inside(x, z) > 0.5) || (clip.south.on.value > 0.5 && sou.inside(x, z) > 0.5) };
}

// Lit windows after dark: a small warm grid on the walls of anything that uses the material. From far away the
// grid melts into an even glow, so it never shimmers.
export const windowNight = { value: 0 };
// How far a shadow runs, east and south, per unit of height: set from the sun each time the light changes.
export const sunShift = { value: null };
export function aimShadows(T, dx, dy, dz) {
  const k = Math.min(1.25 / Math.max(1e-6, Math.hypot(dx, dz)), 1 / Math.max(1e-6, dy));
  (sunShift.value ||= new T.Vector2()).set(-dx * k, -dz * k);
}
// Flat shadows of boxes ({ wx, wz, w, d, h, rot, g }) laid on level ground. The stencil keeps overlaps from doubling up.
export function castShadows(T, boxes) {
  sunShift.value ||= new T.Vector2();
  const geo = new T.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  const mat = new T.MeshBasicMaterial({ color: '#1d2a26', transparent: true, opacity: 0.42, depthWrite: false, side: T.DoubleSide,
    polygonOffset: true, polygonOffsetFactor: -2.6, polygonOffsetUnits: -8,
    stencilWrite: true, stencilRef: 0, stencilFunc: T.EqualStencilFunc, stencilZPass: T.IncrementStencilOp });
  mat.onBeforeCompile = (s) => {
    s.uniforms.uSun = sunShift; s.uniforms.uDusk = windowNight;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec2 uSun;')
      .replace('#include <project_vertex>', `vec4 wp = modelMatrix * instanceMatrix * vec4(transformed, 1.0);
float up = transformed.y * length(instanceMatrix[1].xyz);
wp.xz += uSun * up; wp.y -= up;
vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uDusk;')
      .replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.a *= 1.0 - uDusk;');
  };
  const mesh = new T.InstancedMesh(geo, mat, boxes.length), o = new T.Object3D();
  boxes.forEach((b, i) => { o.position.set(b.wx, b.g + 0.03, b.wz); o.rotation.set(0, b.rot, 0); o.scale.set(b.w, b.h, b.d); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); });
  mesh.renderOrder = 2.7; mesh.frustumCulled = false;
  return mesh;
}
export function litWindows(mat, cellKm = 0.026, share = 0.46, tall = 0, dim = 1) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.uWinN = windowNight;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWinP; varying vec3 vWinN3;')
      .replace('#include <project_vertex>', `#include <project_vertex>
{ mat4 wm = modelMatrix;
#ifdef USE_INSTANCING
  wm = modelMatrix * instanceMatrix;
#endif
  vWinP = (wm * vec4(transformed, 1.0)).xyz; vWinN3 = normalize(mat3(wm) * (objectNormal / vec3(dot(wm[0].xyz, wm[0].xyz), dot(wm[1].xyz, wm[1].xyz), dot(wm[2].xyz, wm[2].xyz)))); }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWinP; varying vec3 vWinN3; uniform float uWinN;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
if (abs(vWinN3.y) < 0.5) {
  vec2 q = vec2(dot(vWinP.xz, vec2(-vWinN3.z, vWinN3.x)), vWinP.y) / ${cellKm.toFixed(4)};
  vec2 c = floor(q), f = fract(q); float far = smoothstep(0.35, 1.1, max(fwidth(q.x), fwidth(q.y)));
  float on = step(${(1 - share).toFixed(3)}, fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453));
  // floors go dark in blocks and one side of each tower sits in shade, so towers keep their shape
  float lit = 0.25 + 0.95 * fract(sin(dot(floor(c / vec2(4.0, 6.0)), vec2(41.3, 17.7))) * 9631.7); lit *= vWinN3.x + vWinN3.z * 0.6 > 0.0 ? 1.0 : 0.42;
  float pane = lit * on * step(0.2, f.x) * step(f.x, 0.8) * step(0.25, f.y) * step(f.y, 0.75);
  diffuseColor.rgb *= mix(vec3(1.0), vec3(${dim.toFixed(2)}, ${(dim * 0.90).toFixed(2)}, ${(dim * 0.78).toFixed(2)}), ${dim < 1 ? '1.0' : '0.0'} * uWinN);
  // by day the same panes are glass, a shade darker than the wall
  diffuseColor.rgb *= 1.0 - 0.34 * (1.0 - uWinN) * mix(step(0.2, f.x) * step(f.x, 0.8) * step(0.25, f.y) * step(f.y, 0.75), 0.3, far);
  totalEmissiveRadiance += vec3(1.0, 0.72, 0.40) * mix(pane * 1.9, ${(share * 0.12).toFixed(3)} * lit, far) * uWinN * (1.0 + ${tall.toFixed(1)} * smoothstep(0.10, 0.45, vWinP.y));
}`);
  };
  mat.customProgramCacheKey = () => `win${cellKm}${share}${tall}${dim}`;
}
