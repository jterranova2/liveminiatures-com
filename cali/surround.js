// What lies round California in the wide views (whole state, NorCal, Central Valley): the real Pacific floor and the shape of the
// land next door, drawn flat and quiet under the raised state. Baked by tools/cali/bake_surround.py from AWS Terrain Tiles.
// If the picture fails to load, the page keeps its older sea and dark mat.
import * as T from './vendor/three.module.js';

const BOX = { x0: -1250, x1: 1190, z0: -1180, z1: 1010 };   // same box as the bake
const VIEWS = new Set(['state', 'norcal', 'valley']);
const CLOSE = new Set(['socal']);                             // closer views that keep their own light but still look out on the sea and Baja
const ease = (t) => { const q = Math.max(0, Math.min(1, t)); return q * q * (3 - 2 * q); };

// How much of the wide look is on, 0 to 1. The other regions keep their own look until someone zooms well out of them.
export const wideLook = { value: 0 };

// After dark in the widest views each town is a small tight cluster of its own street lights with a soft halo round it,
// from the same land cover. Everywhere else the lamps are left exactly as they are.
// at: shader code for a point's place in the state picture.
const uTowns = { value: null };
export function loadTowns(done) {
  new T.TextureLoader().loadAsync('./state-towns-dec22b.webp?v=pass21-dec22').then((t) => { t.flipY = false; t.anisotropy = 4; uTowns.value = t; done(); }).catch(() => {});
}
export function townGlow(mat, windowNight, at) {
  const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey.bind(mat);
  mat.onBeforeCompile = (s, r) => {
    prev?.call(mat, s, r);
    s.uniforms.uWideLook = wideLook;
    s.uniforms.uWideDusk = windowNight; s.uniforms.uTowns = uTowns;
    // moonlight evens the ground out: pale flats drop back so they never look like day, paved ground most of all, and the ridges carry the shape
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uWideLook, uWideDusk; uniform sampler2D uTowns;')
      .replace('#include <alphatest_fragment>', `float wideWet = 0.0;
{ // after dark lakes and bays take the same muted navy as the sea outside, not the day's bright blue
  wideWet = smoothstep(0.01, 0.06, diffuseColor.b / 3.1 - diffuseColor.r / 2.4) * uWideLook * uWideDusk;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.085, 0.36, 0.54), wideWet); }
{ float pale = dot(diffuseColor.rgb, vec3(0.30, 0.58, 0.12)) / 2.3; diffuseColor.rgb *= 1.0 - uWideLook * uWideDusk * max(0.32 * smoothstep(0.12, 0.42, pale), 0.72 * smoothstep(0.05, 0.45, textureLod(uTowns, ${at}, 2.5).r)); }
#ifdef ALPHA_TO_COVERAGE
if (uWideLook > 0.5) {      // the shore and the state line, smoothed evenly either side of the cut
  diffuseColor.a = clamp((diffuseColor.a - 0.5) / max(fwidth(diffuseColor.a), 0.001) + 0.5, 0.0, 1.0); if (diffuseColor.a <= 0.0) discard;
} else {
#include <alphatest_fragment>
}
#endif`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
#ifdef USE_EMISSIVEMAP
if (uWideLook > 0.0) {
  float t0 = texture2D(uTowns, ${at}).r, t1 = textureLod(uTowns, ${at}, 3.2).r, t2 = textureLod(uTowns, ${at}, 4.6).r;
  float small = 1.0 - smoothstep(0.08, 0.34, t2);      // a city already has plenty of lamps; out of town each one counts
  totalEmissiveRadiance *= mix(vec3(1.0), vec3(0.62, 0.40, 0.19), uWideLook);      // sodium amber, so a big city is gold and not white
  totalEmissiveRadiance += (1.0 - 0.85 * wideWet) * uWideLook * uWideDusk * (vec3(1.0, 0.57, 0.22) * t0 * (0.15 + 0.62 * small) + vec3(1.0, 0.50, 0.18) * (t1 * (0.05 + 0.27 * small) + t2 * 0.06));
}
#endif`);
  };
  const own = `${key()}|town`;
  mat.customProgramCacheKey = () => own;
}

// The cut face of the state along its inland border: warm earth, darker toward the foot, so it reads as the side of a model.
export function earthFace(mat, dusk) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.uWideLook = wideLook; s.uniforms.uWideDusk = dusk;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vFaceY;').replace('#include <project_vertex>', '#include <project_vertex>\nvFaceY = transformed.y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFaceY; uniform float uWideLook, uWideDusk;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.215, 0.135) * mix(0.42, 1.0, smoothstep(-1.2, 14.0, vFaceY)), uWideLook);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * uWideLook * mix(0.42, 0.07, uWideDusk);');
  };
}

export function createSurround({ scene, dusk, oceanMat, isPhone, instant, onDirty }) {
  const uMap = { value: null }, uBox = { value: new T.Vector4(BOX.x0, BOX.z0, 1 / (BOX.x1 - BOX.x0), 1 / (BOX.z1 - BOX.z0)) };
  const around = { value: 0 };                                // how much of this layer is drawn, 0 to 1
  const close = { value: 0 };                                 // 1 where only this layer is on: Baja is near there, so it is lighter
  const baja = { value: null }, bajaOn = { value: 0 }, bajaN = { value: null }, bajaNOn = { value: 0 };   // finer pictures of the corner of Baja below San Diego, by day and after dark, for the SoCal view only
  let loaded = false, last = 0, bajaAsked = false, bajaNAsked = false;

  const mat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false,
    uniforms: { uMap, uBox, uOn: around, uDusk: dusk, uClose: close, uBaja: baja, uBajaOn: bajaOn, uBajaN: bajaN, uBajaNOn: bajaNOn },
    vertexShader: 'varying vec2 vXz; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vXz = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform sampler2D uMap; uniform vec4 uBox; uniform sampler2D uBaja, uBajaN; uniform float uOn, uDusk, uClose, uBajaOn, uBajaNOn; varying vec2 vXz;
void main() {
  vec2 uv = (vXz - uBox.xy) * uBox.zw;
  // from up close the raised border shows a sliver of what lies under it: carry Baja's ground on beneath, not the sea
  float north = dot(vXz - vec2(201.85, 515.88), vec2(-0.0953, -0.9954));
  bool under = uClose > 0.5 && vXz.x > 202.0 && north > -6.0 && north < 20.0;
  if (under) uv += vec2(0.0953, 0.9954) * 2.0 * (north + 6.0) * uBox.zw;
  vec4 px = texture2D(uMap, uv);
  float sea = under ? 0.0 : smoothstep(-0.005, 0.03, px.b - px.r);
  // the picture's packing leaves colour blotches on dark land; up close the land keeps one earth colour and only its light and shade
  px.rgb = mix(px.rgb, dot(px.rgb, vec3(0.30, 0.58, 0.12)) * vec3(1.14, 1.0, 0.68), 0.6 * uClose * (1.0 - sea));
  vec3 day = px.rgb * mix(mix(vec3(0.50), vec3(1.10), uClose), vec3(0.94), sea);
  vec2 bj = (vXz - vec2(170.0, 490.0)) / vec2(230.0, 160.0), be = smoothstep(vec2(0.0), vec2(0.09), min(bj, 1.0 - bj));
  bj = (sqrt(1.0 + 8.0 * clamp(bj, 0.0, 1.0)) - 1.0) * 0.5;      // the picture is finest along the border and the coast
  vec4 fine = texture2D(uBaja, bj);
  float near = uBajaOn * uClose * be.x * be.y;
  if (near > 0.0) {
    sea = mix(sea, 1.0 - fine.a, near); px.rgb = mix(px.rgb, fine.rgb, near);
    day = mix(day, fine.rgb * mix(1.0, 0.94, sea), near);        // its land is already lit like California's
  }
  // after dark: moonlit slate land (up close its own dark earth, like California beside it), deep blue water, the relief still there
  float lum = dot(px.rgb, vec3(0.30, 0.58, 0.12));
  vec3 night = mix(mix(lum * vec3(0.115, 0.135, 0.20), px.rgb * vec3(0.063, 0.070, 0.082), uClose), px.rgb * vec3(0.25, 0.24, 0.33), sea);
  night = mix(night, texture2D(uBajaN, bj).rgb, near * uBajaNOn * (1.0 - sea));                // its own moonlit ground and town lights
  vec3 c = mix(day, night, uDusk);
  // the light falls off evenly with distance from the state, land sooner than water, and is gone before the picture ends
  float far = length((vXz - vec2(-20.0, -10.0)) / vec2(1.12, 1.0));
  float land = mix(1.0, 0.42, smoothstep(mix(420.0, 560.0, uClose), 1050.0, far)), water = mix(1.0, 0.34, smoothstep(420.0, 1050.0, far));
  vec2 e = smoothstep(0.0, 0.10, min(uv, 1.0 - uv));
  c *= mix(land, water, sea) * e.x * e.y;
  gl_FragColor = linearToOutputTexel(vec4(c, 1.0));
  gl_FragColor.rgb += (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;   // no banding in the deep water
  gl_FragColor.a = px.a * uOn;
}`,
  });
  const mesh = new T.Mesh(new T.PlaneGeometry(BOX.x1 - BOX.x0, BOX.z1 - BOX.z0).rotateX(-Math.PI / 2), mat);
  mesh.position.set((BOX.x0 + BOX.x1) / 2, -0.75, (BOX.z0 + BOX.z1) / 2);     // under the lowest ground, above the foot of the cut edge
  mesh.renderOrder = 0.9; mesh.frustumCulled = false; mesh.visible = false; mesh.name = 'surround';
  scene.add(mesh);

  // the older sea sheet steps aside wherever this one is drawn; the lakes it paints inside the state stay
  oceanMat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, { uSurMap: uMap, uSurBox: uBox, uSurOn: around });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vSurXz;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvSurXz = (modelMatrix * vec4(transformed, 1.0)).xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vSurXz; uniform sampler2D uSurMap; uniform vec4 uSurBox; uniform float uSurOn;')
      .replace('#include <map_fragment>', '#include <map_fragment>\nif (uSurOn > 0.0) diffuseColor.a *= 1.0 - uSurOn * texture2D(uSurMap, (vSurXz - uSurBox.xy) * uSurBox.zw).a;');
  };
  oceanMat.needsUpdate = true;

  new T.TextureLoader().loadAsync(`./surround-dec22${isPhone ? '-phone' : ''}.webp?v=pass21-dec22`).then((t) => {
    t.colorSpace = T.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; uMap.value = t; loaded = true; last = performance.now(); onDirty();
  }).catch(() => {});

  const fetchBaja = (name, map, on) => new T.TextureLoader().loadAsync(`./${name}.webp?v=pass21-dec22`)
    .then((t) => { t.colorSpace = T.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; map.value = t; on.value = 1; onDirty(); }).catch(() => {});

  // called each drawn frame; asks for another while the look is still easing in or out
  function update(zoom, preset) {
    const want = !loaded ? 0 : VIEWS.has(preset) ? 1 - ease((zoom - 2.6) / 1.4) : 1 - ease((zoom - 1.5) / 0.5);
    const now = performance.now(), step = instant() ? 1 : Math.min(1, (now - last) / 420); last = now;
    const drawn = loaded && CLOSE.has(preset) ? 1 : want;
    for (const [u, to] of [[wideLook, want], [around, drawn]]) {
      const gap = to - u.value;
      u.value = Math.abs(gap) <= step ? to : u.value + Math.sign(gap) * step;
      if (u.value !== to) onDirty();
    }
    close.value = Math.max(0, around.value - wideLook.value);
    if (CLOSE.has(preset) && !bajaAsked) {
      bajaAsked = true;
      fetchBaja('baja-dec24', baja, bajaOn);
    }
    if (bajaAsked && !bajaNAsked && dusk.value > 0.02) { bajaNAsked = true; fetchBaja('baja-night-dec24', bajaN, bajaNOn); }
    mesh.visible = around.value > 0.002;
  }
  return { update };
}
