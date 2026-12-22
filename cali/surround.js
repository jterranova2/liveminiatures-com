// What lies round California in the wide views (whole state, NorCal, Central Valley): the real Pacific floor and the shape of the
// land next door, drawn flat and quiet under the raised state. Baked by tools/cali/bake_surround.py from AWS Terrain Tiles.
// If the picture fails to load, the page keeps its older sea and dark mat.
import * as T from './vendor/three.module.js';

const BOX = { x0: -1250, x1: 1190, z0: -1180, z1: 1010 };   // same box as the bake
const VIEWS = new Set(['state', 'norcal', 'valley']);
const ease = (t) => { const q = Math.max(0, Math.min(1, t)); return q * q * (3 - 2 * q); };

// How much of the wide look is on, 0 to 1. The other regions keep their own look until someone zooms well out of them.
export const wideLook = { value: 0 };

// After dark in the widest views each town throws a soft warm pool on the ground round it and small towns burn a little
// brighter, from the same land cover. Everywhere else the lamps are left exactly as they are.
// at: shader code for a point's place in the state picture.
const uTowns = { value: null };
export function loadTowns(done) {
  new T.TextureLoader().loadAsync('./state-towns-dec22.webp?v=pass15-dec22').then((t) => { t.flipY = false; t.anisotropy = 4; uTowns.value = t; done(); }).catch(() => {});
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
{ float pale = dot(diffuseColor.rgb, vec3(0.30, 0.58, 0.12)) / 2.3; diffuseColor.rgb *= 1.0 - uWideLook * uWideDusk * max(0.32 * smoothstep(0.12, 0.42, pale), 0.72 * smoothstep(0.05, 0.45, textureLod(uTowns, ${at}, 1.5).r)); }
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
  float t0 = texture2D(uTowns, ${at}).r, t1 = textureLod(uTowns, ${at}, 2.0).r, t2 = textureLod(uTowns, ${at}, 3.6).r;
  float small = 1.0 - smoothstep(0.10, 0.42, t2);      // a city already has plenty of lamps; out of town each one counts
  totalEmissiveRadiance *= mix(vec3(1.0), vec3(0.92, 0.61, 0.30), uWideLook);      // sodium amber, so a big city is gold and not white
  totalEmissiveRadiance += (1.0 - 0.85 * wideWet) * uWideLook * uWideDusk * (vec3(1.0, 0.63, 0.27) * t0 * (0.04 + 0.72 * small) + vec3(1.0, 0.50, 0.18) * (t1 * (0.04 + 0.34 * small) + t2 * 0.09));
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
  let loaded = false, last = 0;

  const mat = new T.ShaderMaterial({
    transparent: true, depthWrite: false, toneMapped: false,
    uniforms: { uMap, uBox, uOn: wideLook, uDusk: dusk },
    vertexShader: 'varying vec2 vXz; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vXz = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform sampler2D uMap; uniform vec4 uBox; uniform float uOn, uDusk; varying vec2 vXz;
void main() {
  vec2 uv = (vXz - uBox.xy) * uBox.zw;
  vec4 px = texture2D(uMap, uv);
  float sea = smoothstep(-0.005, 0.03, px.b - px.r);
  vec3 day = px.rgb * mix(0.50, 0.94, sea);
  // after dark: moonlit slate land, deep blue water, the relief still there
  float lum = dot(px.rgb, vec3(0.30, 0.58, 0.12));
  vec3 night = mix(lum * vec3(0.115, 0.135, 0.20), px.rgb * vec3(0.25, 0.24, 0.33), sea);
  vec3 c = mix(day, night, uDusk);
  // the light falls off evenly with distance from the state, land sooner than water, and is gone before the picture ends
  float far = length((vXz - vec2(-20.0, -10.0)) / vec2(1.12, 1.0));
  float land = mix(1.0, 0.42, smoothstep(420.0, 1050.0, far)), water = mix(1.0, 0.34, smoothstep(420.0, 1050.0, far));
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
    Object.assign(s.uniforms, { uSurMap: uMap, uSurBox: uBox, uSurOn: wideLook });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vSurXz;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvSurXz = (modelMatrix * vec4(transformed, 1.0)).xz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vSurXz; uniform sampler2D uSurMap; uniform vec4 uSurBox; uniform float uSurOn;')
      .replace('#include <map_fragment>', '#include <map_fragment>\nif (uSurOn > 0.0) diffuseColor.a *= 1.0 - uSurOn * texture2D(uSurMap, (vSurXz - uSurBox.xy) * uSurBox.zw).a;');
  };
  oceanMat.needsUpdate = true;

  new T.TextureLoader().loadAsync(`./surround-dec22${isPhone ? '-phone' : ''}.webp?v=pass17-dec22`).then((t) => {
    t.colorSpace = T.SRGBColorSpace; t.flipY = false; t.anisotropy = 4; uMap.value = t; loaded = true; last = performance.now(); onDirty();
  }).catch(() => {});

  // called each drawn frame; asks for another while the look is still easing in or out
  function update(zoom, preset) {
    const want = !loaded ? 0 : VIEWS.has(preset) ? 1 - ease((zoom - 2.6) / 1.4) : 1 - ease((zoom - 1.5) / 0.5);
    const now = performance.now(), step = instant() ? 1 : Math.min(1, (now - last) / 420); last = now;
    const gap = want - wideLook.value;
    wideLook.value = Math.abs(gap) <= step ? want : wideLook.value + Math.sign(gap) * step;
    mesh.visible = wideLook.value > 0.002;
    if (wideLook.value !== want) onDirty();
  }
  return { update };
}
