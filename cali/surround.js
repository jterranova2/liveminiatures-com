// What lies round California in the wide views (whole state, NorCal, Central Valley): the real Pacific floor and the shape of the
// land next door, drawn flat and quiet under the raised state. Baked by tools/cali/bake_surround.py from AWS Terrain Tiles.
// If the picture fails to load, the page keeps its older sea and dark mat.
import * as T from './vendor/three.module.js';

const BOX = { x0: -1250, x1: 1190, z0: -1180, z1: 1010 };   // same box as the bake
const VIEWS = new Set(['state', 'norcal', 'valley']);
const CLOSE = new Set(['socal']);                             // closer views that keep their own light but still look out on the sea and Baja
const OWN = new Set(['bay', 'sacramento']);                    // these never see past the border and keep their own sea
const ease = (t) => { const q = Math.max(0, Math.min(1, t)); return q * q * (3 - 2 * q); };

// How much of the wide look is on, 0 to 1. The other regions keep their own look until someone zooms well out of them.
export const wideLook = { value: 0 };
export const around = { value: 0 };                                   // how much of the land next door is drawn, 0 to 1

// Real detail round the state in one grey picture (tools/cali/bake_near.py): how shallow the sea and bays are, and next door's fine relief.
const NEAR = { x0: -505, x1: 545, z0: -560, z1: 590 };
const uNear = { value: null }, uNearOn = { value: 0 }, uNearBox = { value: new T.Vector4(NEAR.x0, NEAR.z0, 1 / (NEAR.x1 - NEAR.x0), 1 / (NEAR.z1 - NEAR.z0)) };
export function loadNear(isPhone, done) {
  new T.TextureLoader().loadAsync(`./near-dec25${isPhone ? '-phone' : ''}.webp?v=pass31-dec25`).then((t) => { t.flipY = false; t.anisotropy = 4; uNear.value = t; uNearOn.value = 1; done(); }).catch(() => {});
}
// The painted sheets shade water by its distance from the nearest shore, which drew the same pale rim round every coast, pond and
// channel. By day that rim is taken back to the open water's own blue; pale water stays only where the real floor is shallow, in uneven patches.
export const shoreUniforms = { uNear, uNearOn, uNearBox };
export const SHORE = `uniform sampler2D uNear; uniform float uNearOn; uniform vec4 uNearBox;
float shoreHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float shoreNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(shoreHash(i), shoreHash(i + vec2(1.0, 0.0)), f.x), mix(shoreHash(i + vec2(0.0, 1.0)), shoreHash(i + vec2(1.0)), f.x), f.y); }
vec3 shoreWater(vec3 px, vec2 xz, float day) {
  float wet = smoothstep(0.0, 0.07, px.b - px.r) * smoothstep(-0.02, 0.05, px.b * 1.25 - px.g * 0.9) * day;
  if (wet <= 0.0) return px;
  float s = texture2D(uNear, (xz - uNearBox.xy) * uNearBox.zw).r * uNearOn, rim = smoothstep(0.09, 0.26, px.r);
  float n = smoothstep(0.22, 0.78, shoreNoise(xz / 5.1 + 200.0) * 0.6 + shoreNoise(xz / 1.7 + 600.0) * 0.4);
  vec3 open = mix(px, vec3(0.060, 0.232, 0.330) * (1.0 - 0.10 * smoothstep(0.1, 0.3, px.r)), 0.94 * smoothstep(0.060, 0.078, px.r));
  float pale = smoothstep(0.60, 0.93, s) * (0.16 + 0.40 * n) + rim * smoothstep(0.52, 0.72, s) * n * 0.55;
  return mix(px, mix(open, vec3(0.155, 0.425, 0.450), min(pale, 0.8)), wet);
}`;
// the same for the lakes and rivers of the statewide picture, which has its own blues
export function quietLakes(mat, dusk) {
  const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey.bind(mat);
  mat.onBeforeCompile = (s, r) => {
    prev?.call(mat, s, r);
    s.uniforms.uLakeDusk = dusk;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uLakeDusk;')
      .replace('#include <map_fragment>', `#include <map_fragment>
{ vec3 c = diffuseColor.rgb; float wet = smoothstep(0.03, 0.10, c.b - c.r) * smoothstep(-0.02, 0.05, c.b * 1.25 - c.g * 0.9) * (1.0 - uLakeDusk);
  diffuseColor.rgb = mix(c, vec3(0.034, 0.150, 0.268), 0.80 * wet * smoothstep(0.035, 0.09, c.r)); }`);
  };
  const own = `${key()}|lakes`;
  mat.customProgramCacheKey = () => own;
}

// Moonlight on the hills after dark: a cool light from the north-west, the same side as the night sun, that never lets the far
// side of a ridge go black. Flat ground and anything already lit by its own lamps gets almost none, so the towns stay the subject.
// moonRelief is on in every wide view and all over Southern California; the Bay and Sacramento close-ups keep their own night.
export const moonRelief = { value: 0 };
export function moonlit(mat, dusk, amount) {
  const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey.bind(mat);
  mat.onBeforeCompile = (s, r) => {
    prev?.call(mat, s, r);
    s.uniforms.uMoon = amount; s.uniforms.uMoonDusk = dusk;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uMoon, uMoonDusk;')
      .replace('#include <lights_physical_fragment>', `if (uMoon * uMoonDusk > 0.0) {
  vec3 mn = inverseTransformDirection(normal, viewMatrix);
  float facing = 0.5 + 0.5 * dot(mn, vec3(-0.741, 0.463, -0.486)), hill = smoothstep(0.03, 0.40, 1.0 - mn.y);
  float dryLand = smoothstep(-0.02, 0.03, max(diffuseColor.r, diffuseColor.g) - diffuseColor.b * 0.8);
  float lamps = smoothstep(0.02, 0.16, dot(totalEmissiveRadiance, vec3(0.30, 0.58, 0.12)));
  float grain = 0.60 + 2.4 * min(0.34, dot(diffuseColor.rgb, vec3(0.30, 0.58, 0.12)));      // the painted gullies stay visible
  totalEmissiveRadiance += vec3(0.019, 0.029, 0.040) * uMoon * uMoonDusk * hill * dryLand * (1.0 - lamps) * grain * (0.10 + 0.90 * facing * facing);
}
#include <lights_physical_fragment>`);
  };
  const own = `${key()}|moon`;
  mat.customProgramCacheKey = () => own;
}

// After dark in the widest views light follows density: a big city glows from a warm white middle and dims toward its suburbs, a small
// town is a small soft point,
// from the same land cover. Everywhere else the lamps are left exactly as they are.
// at: shader code for a point's place in the state picture.
const uTowns = { value: null };
export function loadTowns(done) {
  new T.TextureLoader().loadAsync('./state-towns-dec22b.webp?v=pass31-dec25').then((t) => { t.flipY = false; t.anisotropy = 4; uTowns.value = t; done(); }).catch(() => {});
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
  vec2 tq = ${at}, tt = 1.0 / vec2(textureSize(uTowns, 0));
  float t0 = texture2D(uTowns, tq, 0.6).r, t1 = textureLod(uTowns, tq, 3.2).r, t2 = textureLod(uTowns, tq, 4.6).r, near = 0.0, broad = 0.0;
  for (int i = 0; i < 4; i++) { vec2 o = tt * vec2(i < 2 ? -1.0 : 1.0, i == 0 || i == 2 ? -1.0 : 1.0); near += 0.25 * textureLod(uTowns, tq + o * 14.0, 4.8).r; broad += 0.25 * textureLod(uTowns, tq + o * 32.0, 6.0).r; }
  float small = 1.0 - smoothstep(0.08, 0.34, t2);      // a city already has plenty of lamps; out of town each one counts
  float mid = min(1.0, 0.62 * smoothstep(0.08, 0.44, near) + 0.44 * smoothstep(0.10, 0.60, broad));      // 0 at the edge of town, 1 in the middle of a big city
  vec3 lamp = mix(vec3(1.0, 0.75, 0.48), vec3(1.0, 0.83, 0.58), mid);
  totalEmissiveRadiance *= mix(vec3(1.0), lamp * (0.08 + 0.45 * mid * mid), uWideLook);
  totalEmissiveRadiance += (1.0 - 0.85 * wideWet) * uWideLook * uWideDusk * lamp * (mix(t0, t1, 0.30) * (0.09 + 0.28 * small + 0.30 * mid * mid) + t1 * (0.02 + 0.10 * small + 0.10 * mid) + t2 * (0.015 + 0.30 * mid * mid * mid));
}
#endif`);
  };
  const own = `${key()}|town`;
  mat.customProgramCacheKey = () => own;
}

// The cut face of the state along its inland border: warm earth, darker toward the foot, so it reads as the side of a model.
export function earthFace(mat, dusk) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.uWideLook = around; s.uniforms.uWideDusk = dusk;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vFaceY;').replace('#include <project_vertex>', '#include <project_vertex>\nvFaceY = transformed.y;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vFaceY; uniform float uWideLook, uWideDusk;')
      .replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.215, 0.135) * mix(0.42, 1.0, smoothstep(-1.2, 14.0, vFaceY)), uWideLook);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * uWideLook * mix(0.42, 0.07, uWideDusk);');
  };
}

export function createSurround({ scene, dusk, oceanMat, isPhone, instant, onDirty }) {
  const uMap = { value: null }, uBox = { value: new T.Vector4(BOX.x0, BOX.z0, 1 / (BOX.x1 - BOX.x0), 1 / (BOX.z1 - BOX.z0)) };
  const lift = { value: 0.62 };                                // Baja is lit like California; the land by Nevada and Oregon stays darker, only the setting
  const close = { value: 0 };                                 // 1 where only this layer is on: Baja is near there, so it is lighter
  const baja = { value: null }, bajaOn = { value: 0 }, bajaN = { value: null }, bajaNOn = { value: 0 };   // finer pictures of the corner of Baja below San Diego, by day and after dark, for the SoCal view only
  let loaded = false, last = 0, bajaAsked = false, bajaNAsked = false;

  const mat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false,
    uniforms: { uMap, uBox, uOn: around, uDusk: dusk, uClose: close, uLift: lift, uBaja: baja, uBajaOn: bajaOn, uBajaN: bajaN, uBajaNOn: bajaNOn, uCalmLod: { value: isPhone ? 4.2 : 5.0 }, uMoon: moonRelief, uNear, uNearOn, uNearBox },
    vertexShader: 'varying vec2 vXz; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vXz = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform sampler2D uMap; uniform vec4 uBox; uniform sampler2D uBaja, uBajaN; uniform float uOn, uDusk, uClose, uBajaOn, uBajaNOn, uCalmLod, uMoon, uLift; uniform sampler2D uNear; uniform float uNearOn; uniform vec4 uNearBox; varying vec2 vXz;
float lineTo(vec2 a, vec2 b) { vec2 d = b - a; return distance(vXz, a + d * clamp(dot(vXz - a, d) / dot(d, d), 0.0, 1.0)); }
void main() {
  vec2 uv = (vXz - uBox.xy) * uBox.zw;
  // from up close the raised border shows a sliver of what lies under it: carry Baja's ground on beneath, not the sea
  float north = dot(vXz - vec2(201.85, 515.88), vec2(-0.0953, -0.9954));
  bool under = uClose > 0.5 && vXz.x > 202.0 && north > -6.0 && north < 20.0;
  if (under) uv += vec2(0.0953, 0.9954) * 2.0 * (north + 6.0) * uBox.zw;
  vec4 px = texture2D(uMap, uv);
  float sea = under ? 0.0 : smoothstep(-0.005, 0.03, px.b - px.r);
  // next door is only the setting: its ridges are pressed toward the broad colour round them, so California's own relief leads.
  // Contrast only, no lighter and no greyer; left alone by the sea, where the broad colour would be half water
  vec2 st = 0.5 * exp2(uCalmLod) / vec2(textureSize(uMap, 0));
  vec4 broad = 0.25 * (textureLod(uMap, uv + st, uCalmLod) + textureLod(uMap, uv - st, uCalmLod) + textureLod(uMap, uv + vec2(st.x, -st.y), uCalmLod) + textureLod(uMap, uv + vec2(-st.x, st.y), uCalmLod));
  broad.rgb /= max(broad.a, 0.12);                             // the picture is empty under the state: without this the border would go dark
  float calm = mix(mix(0.40, 0.66, uDusk), 0.40, uClose) * (1.0 - sea) * (1.0 - smoothstep(-0.02, 0.02, broad.b - broad.r)) * smoothstep(0.12, 0.35, broad.a);
  px.rgb *= pow(clamp(dot(broad.rgb, vec3(0.30, 0.58, 0.12)) / max(dot(px.rgb, vec3(0.30, 0.58, 0.12)), 0.002), 0.3, 3.0), calm);
  px.rgb = max(mix(vec3(dot(px.rgb, vec3(0.30, 0.58, 0.12))), px.rgb, 1.0 + 0.18 * (1.0 - sea)), 0.0) * mix(1.0, 0.90, (1.0 - sea) * (1.0 - uClose));      // a shade deeper and richer, so it never pales
  // in the wide views it is one quiet, nearly neutral earth, with the finer relief laid in
  { vec2 q = (vXz - uNearBox.xy) * uNearBox.zw; float dry = (1.0 - sea) * (1.0 - uClose);
    if (min(min(q.x, q.y), min(1.0 - q.x, 1.0 - q.y)) > 0.0) px.rgb *= 1.0 + 1.5 * (texture2D(uNear, q).r - 0.5) * uNearOn * dry * (1.0 - 0.6 * uDusk);
    px.rgb = mix(px.rgb, dot(px.rgb, vec3(0.30, 0.58, 0.12)) * vec3(1.16, 1.0, 0.78), 0.72 * dry); }
  // the picture's packing leaves colour blotches on dark land; up close the land keeps one earth colour and only its light and shade
  px.rgb = mix(px.rgb, dot(px.rgb, vec3(0.30, 0.58, 0.12)) * vec3(1.14, 1.0, 0.68), 0.6 * uClose * (1.0 - sea));
  vec3 day = px.rgb * mix(mix(vec3(0.40), vec3(uLift), uClose), vec3(0.94), sea);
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
  vec3 own = texture2D(uBajaN, bj).rgb; own *= mix(1.0, 0.36, smoothstep(0.03, 0.22, own.r - own.b));      // town lights south of the border stay well under San Diego's
  night = mix(night, own, near * uBajaNOn * (1.0 - sea));                // its own moonlit ground and town lights
  night += vec3(0.11, 0.17, 0.24) * lum * lum * uMoon * uClose * (1.0 - sea) * (1.0 - near * uBajaNOn);      // the same moonlight as the hills across the line
  vec3 c = mix(day, night, uDusk);
  // the light falls off evenly with distance from the state, land sooner than water, and is gone before the picture ends
  float far = length((vXz - vec2(-20.0, -10.0)) / vec2(1.12, 1.0));
  float land = mix(1.0, 0.42, smoothstep(mix(420.0, 560.0, uClose), 1050.0, far)), water = mix(1.0, 0.34, smoothstep(420.0, 1050.0, far));
  // in the wide views the land falls away with its distance from California's own border, so no side of it is left bright
  float gap = min(min(lineTo(vec2(-425.0, -531.0), vec2(-53.0, -531.0)), lineTo(vec2(-53.0, -531.0), vec2(-53.0, -199.0))), min(min(lineTo(vec2(-53.0, -199.0), vec2(423.0, 243.0)), lineTo(vec2(423.0, 243.0), vec2(440.0, 500.0))), lineTo(vec2(200.0, 516.0), vec2(440.0, 500.0))));
  land = mix(mix(0.24, 0.98, exp(-gap / 330.0)), land, max(uClose, uDusk));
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

  new T.TextureLoader().loadAsync(`./surround-dec25${isPhone ? '-phone' : ''}.webp?v=pass31-dec25`).then((t) => {
    t.colorSpace = T.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; uMap.value = t; loaded = true; last = performance.now(); onDirty();
  }).catch(() => {});

  loadNear(isPhone, onDirty);

  const fetchBaja = (name, map, on) => new T.TextureLoader().loadAsync(`./${name}.webp?v=pass31-dec25`)
    .then((t) => { t.colorSpace = T.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; map.value = t; on.value = 1; onDirty(); }).catch(() => {});

  // called each drawn frame; asks for another while the look is still easing in or out
  function update(zoom, preset, z = 0) {
    const want = !loaded ? 0 : VIEWS.has(preset) ? 1 - ease((zoom - 2.6) / 1.4) : 1 - ease((zoom - 1.5) / 0.5);
    const now = performance.now(), step = instant() ? 1 : Math.min(1, (now - last) / 420); last = now;
    const drawn = loaded && !OWN.has(preset) ? 1 : want;      // outside the two close-ups there is always land beyond the border, never a black gap
    for (const [u, to] of [[wideLook, want], [around, drawn], [moonRelief, Math.max(want, ease((z - 110) / 80) * (1 - 0.5 * ease((zoom - 12) / 16)))]]) {
      const gap = to - u.value;
      u.value = Math.abs(gap) <= step ? to : u.value + Math.sign(gap) * step;
      if (u.value !== to) onDirty();
    }
    close.value = Math.max(0, around.value - wideLook.value);
    const to = CLOSE.has(preset) ? 1.10 : 0.62; lift.value += Math.max(-step, Math.min(step, to - lift.value)); if (lift.value !== to) onDirty();
    if (CLOSE.has(preset) && !bajaAsked) {
      bajaAsked = true;
      fetchBaja('baja-dec25', baja, bajaOn);
    }
    if (bajaAsked && !bajaNAsked && dusk.value > 0.02) { bajaNAsked = true; fetchBaja('baja-night-dec25', bajaN, bajaNOn); }
    mesh.visible = around.value > 0.002;
  }
  return { update };
}
