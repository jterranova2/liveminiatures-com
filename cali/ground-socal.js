// Southern California ground sheet: Los Angeles basin to San Diego, painted the same way as the Northern California
// one in ground.js (streets, land cover, water, relief, street lights). Nothing is fetched until someone opens SoCal
// or zooms into that area. Baked by tools/cali/socal-ground/ from OpenStreetMap, ESA WorldCover and AWS Terrain Tiles.
// If a file fails to load, the statewide ground simply stays.
import * as T from './vendor/three.module.js';

const DIR = './ground-socal/';
const V = '?v=pass13-dec22';
const BOX = { x0: (-119.35 + 119.4) * 111.32 * Math.cos(37.2 * Math.PI / 180), x1: (-116.55 + 119.4) * 111.32 * Math.cos(37.2 * Math.PI / 180), z0: (37.2 - 34.70) * 110.57, z1: (37.2 - 32.33) * 110.57 };
const FEATHER = 0.075, RELIEF = 0.62;
const ease = (t) => { const q = Math.max(0, Math.min(1, t)); return q * q * (3 - 2 * q); };
const inside = (x, z) => {
  const u = (x - BOX.x0) / (BOX.x1 - BOX.x0), v = (z - BOX.z0) / (BOX.z1 - BOX.z0);
  return ease(Math.min(u, 1 - u) / FEATHER) * ease(Math.min(v, 1 - v) / FEATHER);
};
// The statewide relief is drawn taller than this sheet's. Across the join it is eased down to the sheet's own scale
// (settled), and the old ground under the sheet a little lower still (drop), so there is no step where it is cut away.
const settled = (c, f) => c * (1 + (RELIEF - 1) * f);
const drop = (c, f) => f * Math.min(3, 0.15 + 0.6 * Math.max(0, c));
const breath = () => new Promise((r) => setTimeout(r, 0));

// baseElev: the page's heights without this sheet. dusk: the shared night value. onReady runs once the sheet is showing.
export function createSocalGround({ scene, baseElev, elevScale, land, frame, isPhone, maxAnisotropy, dusk, warm, onDirty, onReady }) {
  const on = { value: 0 }, near = { value: 0 }, box = { value: new T.Vector4(BOX.x0, BOX.z0, 1 / (BOX.x1 - BOX.x0), 1 / (BOX.z1 - BOX.z0)) };
  const uFar = { value: 0 };
  let at = null, sheet = null, asked = false, night = 0, nightAsked = false;
  const size = isPhone ? '-phone' : '';

  // Cuts the sheet's solid middle out of the old ground, and (onlyNear) out of the drawn highways once zoomed in.
  // Chains after any clip already on the material, so both sheets can have their own hole.
  function patch(mat, edge = 0.97, onlyNear = false, sink = 1) {
    const prev = mat.onBeforeCompile, prevKey = mat.customProgramCacheKey?.bind(mat);
    mat.onBeforeCompile = (s, r) => {
      prev?.call(mat, s, r);
      s.uniforms.uLaOn = onlyNear ? near : on; s.uniforms.uLaBox = box; s.uniforms.uLaUp = on;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vLaXz; uniform float uLaUp; uniform vec4 uLaBox;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
if (uLaUp > 0.5) { vec2 g = ((modelMatrix * vec4(transformed, 1.0)).xz - uLaBox.xy) * uLaBox.zw; vec2 e = smoothstep(0.0, ${FEATHER.toFixed(3)}, min(g, 1.0 - g)); float f = e.x * e.y, c = transformed.y;
  transformed.y = c * (1.0 - ${(1 - RELIEF).toFixed(3)} * f) ${sink ? '- f * min(3.0, 0.15 + 0.6 * max(0.0, c))' : '+ 0.35 * f'}; }`)
        .replace('#include <project_vertex>', '#include <project_vertex>\nvLaXz = (modelMatrix * vec4(transformed, 1.0)).xz;');
      // a highway narrows and takes the painted roads' colour over the last stretch before the sheet, so it runs on into them
      if (!sink) {
        s.vertexShader = s.vertexShader.replace('aSide * uHalf', 'aSide * uHalf * laTaper')
          .replace('#include <begin_vertex>', `vec2 laD = max(max(uLaBox.xy - position.xz, position.xz - uLaBox.xy - 1.0 / uLaBox.zw), 0.0);
float laTaper = uLaUp > 0.5 ? mix(0.42, 1.0, smoothstep(0.0, 45.0, length(laD))) : 1.0; vLaIn = 1.0 - (laTaper - 0.42) / 0.58;
#include <begin_vertex>`).replace('varying vec2 vLaXz;', 'varying vec2 vLaXz; varying float vLaIn;');
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vLaIn;')
          .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.02, 0.84, 0.56), vLaIn);');
      }
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vLaXz; uniform float uLaOn; uniform vec4 uLaBox;')
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
{ vec2 g = (vLaXz - uLaBox.xy) * uLaBox.zw; vec2 e = smoothstep(0.0, ${FEATHER.toFixed(3)}, min(g, 1.0 - g)); if (uLaOn > 0.5 && e.x * e.y > ${edge.toFixed(2)}) discard; }`);
    };
    const own = `${prevKey ? prevKey() : ''}|sclip${edge}s${sink}`;
    mat.customProgramCacheKey = () => own;
  }

  const load = async (name) => {
    // decoded off the main thread where the browser can, so arriving never waits on it
    let t;
    try {
      const r = await fetch(`${DIR}${name}.webp${V}`);
      if (!r.ok) throw new Error(String(r.status));
      t = new T.Texture(await createImageBitmap(await r.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }));
    } catch { t = await new T.TextureLoader().loadAsync(`${DIR}${name}.webp${V}`); }
    t.flipY = false; t.colorSpace = T.SRGBColorSpace; t.anisotropy = maxAnisotropy; t.needsUpdate = true; return t;
  };

  async function heights(m) {
    const r = await fetch(`${DIR}height${size}.bin.gz${V}`);
    if (!r.ok) throw new Error(String(r.status));
    const d = new Int16Array(await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
    const hw = isPhone ? m.phw : m.hw, hh = isPhone ? m.phh : m.hh;
    if (d.length !== hw * hh) throw new Error('height size');
    const h = new Float32Array(hw * hh), k0 = m.q * elevScale * RELIEF;
    for (let j = 0; j < hh; j++) { let s = 0; for (let i = 0; i < hw; i++) { s += d[j * hw + i]; h[j * hw + i] = s * k0; } }
    return { h, hw, hh };
  }

  // every building of 22 m or more: real place, footprint box and height
  async function towers() {
    const r = await fetch(`${DIR}tall.bin.gz${V}`);
    if (!r.ok) return null;
    const b = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(), n = b.byteLength / 8;
    const px = new Uint16Array(b, 0, n), pz = new Uint16Array(b, n * 2, n), q = new Uint8Array(b, n * 4);
    const of = (f) => Float32Array.from({ length: n }, (_, i) => f(i));
    return { x: of((i) => BOX.x0 + px[i] / 65535 * (BOX.x1 - BOX.x0)), z: of((i) => BOX.z0 + pz[i] / 65535 * (BOX.z1 - BOX.z0)),
      w: of((i) => q[i] / 500), d: of((i) => q[n + i] / 500), rot: of((i) => q[n * 2 + i] / 255 * Math.PI), h: of((i) => q[n * 3 + i] * 0.0015) };
  }

  async function build() {
    const tall = towers().catch(() => null);
    const m = await fetch(`${DIR}meta.json${V}`).then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); });
    const [{ h, hw, hh }, map] = await Promise.all([heights(m), load(`day${size}`)]);
    const read = (x, z) => {
      const fx = Math.max(0, Math.min(hw - 1.001, (x - BOX.x0) / (BOX.x1 - BOX.x0) * (hw - 1)));
      const fz = Math.max(0, Math.min(hh - 1.001, (z - BOX.z0) / (BOX.z1 - BOX.z0) * (hh - 1)));
      const i = fx | 0, j = fz | 0, tx = fx - i, tz = fz - j, k = j * hw + i;
      return (h[k] * (1 - tx) + h[k + 1] * tx) * (1 - tz) + (h[k + hw] * (1 - tx) + h[k + hw + 1] * tx) * tz;
    };
    await breath();
    // relief lit from the full height grid, whatever the mesh density
    const nrm = new Uint8Array(hw * hh * 4), dx = (BOX.x1 - BOX.x0) / (hw - 1), dz = (BOX.z1 - BOX.z0) / (hh - 1);
    for (let j = 0; j < hh; j++) {
      for (let i = 0; i < hw; i++) {
        const k = j * hw + i, l = h[i ? k - 1 : k], r = h[i < hw - 1 ? k + 1 : k], t = h[j ? k - hw : k], b = h[j < hh - 1 ? k + hw : k];
        const gx = (l - r) / (2 * dx) * 0.86, gz = (t - b) / (2 * dz) * 0.86, n = 127.5 / Math.hypot(gx, 1, gz);
        nrm[k * 4] = 127.5 + gx * n; nrm[k * 4 + 1] = 127.5 + n; nrm[k * 4 + 2] = 127.5 + gz * n; nrm[k * 4 + 3] = 255;
      }
      if (j % 256 === 255) await breath();
    }
    const ntex = new T.DataTexture(nrm, hw, hh);
    ntex.magFilter = T.LinearFilter; ntex.minFilter = T.LinearMipmapLinearFilter; ntex.generateMipmaps = true; ntex.needsUpdate = true;

    const nx = isPhone ? 300 : 600, nz = Math.round(nx * (BOX.z1 - BOX.z0) / (BOX.x1 - BOX.x0)), nV = (nx + 1) * (nz + 1);
    const pos = new Float32Array(nV * 3), uv = new Float32Array(nV * 2), nor = new Float32Array(nV * 3), idx = new Uint32Array(nx * nz * 6);
    for (let j = 0, k = 0, q = 0; j <= nz; j++) {
      for (let i = 0; i <= nx; i++, k++) {
        const u = i / nx, v = j / nz, x = BOX.x0 + u * (BOX.x1 - BOX.x0), z = BOX.z0 + v * (BOX.z1 - BOX.z0), f = inside(x, z);
        let y = read(x, z);
        if (f < 1) { const c = baseElev(x, z); const c1 = settled(c, f); y = Math.max(c1 - drop(c, f) + 0.22, y * f + c1 * (1 - f)); }
        pos[k * 3] = x; pos[k * 3 + 1] = y; pos[k * 3 + 2] = z; uv[k * 2] = u; uv[k * 2 + 1] = v; nor[k * 3 + 1] = 1;
        if (i < nx && j < nz) { const a = k, c = k + nx + 1; idx[q++] = a; idx[q++] = c; idx[q++] = a + 1; idx[q++] = a + 1; idx[q++] = c; idx[q++] = c + 1; }
      }
      if (j % 160 === 159) await breath();
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(nor, 3));
    geo.setAttribute('uv', new T.BufferAttribute(uv, 2)); geo.setIndex(new T.BufferAttribute(idx, 1));
    const mat = new T.MeshStandardMaterial({ map, roughness: 0.93, metalness: 0, transparent: true, normalMap: ntex, normalMapType: T.ObjectSpaceNormalMap,
      emissive: new T.Color('#ffffff'), emissiveIntensity: 0 });
    const uLand = { value: land }, uFrame = { value: new T.Vector4(frame.x, frame.z, 1 / frame.texW, 1 / frame.texH) }, uLod = { value: isPhone ? 6.5 : 7.5 };
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, { uDusk: dusk, uFar, uLand, uFrame, uLod });
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vWxz;').replace('#include <project_vertex>', '#include <project_vertex>\nvWxz = transformed.xz;');
      // alpha is a key: land 1, open sea two thirds, across the border 0. How far out the sea is shows in its own blue.
      // In the wide views the sheet takes the statewide picture's broad colour, so it never reads as a pasted square.
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vWxz; uniform float uFar, uLod, uDusk; uniform sampler2D uLand; uniform vec4 uFrame;')
        .replace('#include <map_fragment>', `
{ vec4 px = texture2D(map, vMapUv);
  vec2 e = smoothstep(0.0, ${FEATHER.toFixed(3)}, min(vMapUv, 1.0 - vMapUv));
  float wet = 1.0 - smoothstep(0.70, 0.95, px.a), here = smoothstep(0.25, 0.45, px.a);
  float sea = wet * (1.0 - smoothstep(0.036, 0.110, px.r));
  vec3 low = textureLod(map, vMapUv, uLod).rgb, wide = textureLod(uLand, (vWxz - uFrame.xy) * uFrame.zw, 5.5).rgb;
  vec3 k = clamp(wide / max(low, vec3(0.02)), vec3(0.6), vec3(1.8));
  float dry = smoothstep(-0.02, 0.05, max(px.r, px.g) - px.b);
  dry *= 1.0 - wet;
  float blend = max(uFar * 0.8, 0.85 * (1.0 - smoothstep(0.3, 1.0, e.x * e.y)));       // and toward its own rim at any distance
  px.rgb = mix(px.rgb, textureLod(map, vMapUv, uLod - 2.6).rgb, uFar * 0.7 * dry);
  px.rgb *= mix(vec3(1.0), k, blend * dry);
  float pale = smoothstep(0.32, 0.62, px.b) * smoothstep(-0.02, 0.03, px.r - px.b);
  px.rgb *= mix(vec3(1.0), vec3(0.46, 0.38, 0.30), pale * uDusk * (1.0 - uFar));
  float rim = e.x * e.y; rim = mix(rim, smoothstep(0.0, 0.30, vMapUv.x) * smoothstep(0.0, 0.085, 1.0 - vMapUv.y), wet);
  diffuseColor.rgb *= px.rgb; diffuseColor.a *= rim * here * (1.0 - sea * uFar); }`);
    };
    mat.customProgramCacheKey = () => 'groundsocal1';
    const mesh = new T.Mesh(geo, mat);
    mesh.name = 'socal-ground'; mesh.renderOrder = 2; mesh.frustumCulled = false; mesh.visible = false;
    await warm?.(mesh, [map, ntex]);
    const tw = await tall; await breath();
    scene.add(mesh); mesh.visible = true;
    sheet = { mesh, mat }; at = read; on.value = 1;
    setNight(night);
    onReady?.(tw); onDirty?.();
  }

  const dayTint = new T.Color('#ffffff'), nightTint = new T.Color(1.22, 1.12, 1.20), wideNight = new T.Color(1.86, 1.76, 1.80), tmp = new T.Color();
  function light() {
    if (!sheet) return;
    sheet.mat.color.copy(dayTint).lerp(tmp.copy(nightTint).lerp(wideNight, uFar.value), night);
    sheet.mat.emissiveIntensity = sheet.mat.emissiveMap ? night * (0.95 + 1.3 * uFar.value) : 0;
  }
  function setNight(n) {
    night = n; light();
    if (n > 0.02 && sheet && !nightAsked) {
      nightAsked = true;
      load(`night${size}`).then((t) => { sheet.mat.emissiveMap = t; sheet.mat.needsUpdate = true; light(); onDirty?.(); }).catch(() => {});
    }
  }
  function ask() {
    if (asked || typeof DecompressionStream === 'undefined') return;
    asked = true; build().catch(() => {});
  }
  function update(zoom, x, z, preset) {
    if (!asked && (preset === 'socal' || (zoom > 3.6 && inside(x, z) > 0.02))) ask();
    if (!sheet) return;
    uFar.value = 1 - ease((zoom - 1.5) / 2.3);
    near.value = zoom > 2.8 ? 1 : 0;
    light();
  }
  return {
    patch, setNight, update, inside, ready: () => Boolean(sheet), farness: () => uFar.value,
    covers: (x, z) => Boolean(sheet) && inside(x, z) > 0.5,
    elev: (x, z) => {
      const f = at ? inside(x, z) : 0;
      if (f <= 0) return baseElev(x, z);
      return f >= 1 ? at(x, z) : at(x, z) * f + settled(baseElev(x, z), f) * (1 - f);
    },
  };
}
