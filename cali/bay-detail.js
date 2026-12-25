// Lazy-loaded, in-scene public-data Bay Area detail for the unified California miniature.
// Reuses ONLY public OpenStreetMap & AWS Terrain assets baked in bay-area-mini:
//   - bay-public-data/sf-map.json     (OSM 2026-12-04 primary/secondary/tertiary roads + tall footprints)
//   - bay-public-data/sf-terrain.bin  (50 m shoreline SDF + park/wood/industrial land cover + DEM)
//   - bay-public-data/sf-blocks.bin   (OSM San Francisco low/mid building rectangles, desktop only)
// Projects directly into California's exact WGS84 world space (1 unit = 1 km, latLonToWorld + sampleElev)
// with zero page reload, zero private grid data, and synchronized astronomical day/night lighting.
import * as T from './vendor/three.module.js';
import { litWindows, castShadows, sunShift, windowNight, groundPaint, bayTone } from './ground.js?v=pass30-dec25';
import { loadBayBlocks, buildBayBlocks, bayRise, seat } from './bay-blocks.js?v=pass30-dec25';

const DEG = Math.PI / 180;
const BAY_LAT0 = 37.775;
const BAY_LON0 = -122.175;
const BAY_KX = 111.32 * Math.cos(BAY_LAT0 * DEG);
const BAY_KY = 110.57;

function bayKmToLatLon(bx, by) {
  return [BAY_LAT0 + by / BAY_KY, BAY_LON0 + bx / BAY_KX];
}

function latLonToBayKm(lat, lon) {
  return [(lon - BAY_LON0) * BAY_KX, (lat - BAY_LAT0) * BAY_KY];
}

function makeRng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function makeGlowTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.22, 'rgba(255,255,255,0.62)');
  grd.addColorStop(0.5, 'rgba(255,255,255,0.20)');
  grd.addColorStop(0.76, 'rgba(255,255,255,0.045)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
}

function makeUrbanPadTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#000000';
  g.fillRect(0, 0, 128, 128);
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, '#ffffff');
  grd.addColorStop(0.56, '#ebebeb');
  grd.addColorStop(0.80, '#6c6c6c');
  grd.addColorStop(1, '#000000');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const tex = new T.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

// From the whole-Bay view a single building is about a pixel. There the low ones widen into one calm roofscape of
// nearly even stone, towers keep their own colour and form, and after dark the downtowns carry a warm window glow.
// Closer in (uWide falls to 0) every building is simply itself again.
const wideView = { value: 1 };
// Wide view only: tall blocks and bridge towers are drawn this much taller, so skylines still stand up from 100 km out.
const TALL_LIFT = 0.95, BRIDGE_LIFT = 0.55;
const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const blockLift = (h) => TALL_LIFT * h * smooth(0.40, 0.80, h + 0.18);
const lamp = (x, y, z, lift = 0) => Object.assign(new T.Vector3(x, y, z), { lift });
// Soft shade around tall blocks: a coarse picture of how much tower stands near each place, read a little toward the sun.
function makeShade([x0, z0], [x1, z1], cell = 0.2) {
  const nx = Math.ceil((x1 - x0) / cell), nz = Math.ceil((z1 - z0) / cell), sum = new Float32Array(nx * nz), px = new Uint8Array(nx * nz);
  const tex = new T.DataTexture(px, nx, nz, T.RedFormat); tex.magFilter = tex.minFilter = T.LinearFilter; tex.unpackAlignment = 1;
  const add = (x, z, h) => {
    const ci = (x - x0) / cell - 0.5, cj = (z - z0) / cell - 0.5;
    for (let j = Math.max(0, Math.ceil(cj - 4)); j <= Math.min(nz - 1, cj + 4); j++) for (let i = Math.max(0, Math.ceil(ci - 4)); i <= Math.min(nx - 1, ci + 4); i++) {
      sum[j * nx + i] += h * Math.exp(-((i - ci) ** 2 + (j - cj) ** 2) / 4.5);
    }
  };
  const done = () => { for (let k = 0; k < sum.length; k++) px[k] = 255 * (1 - Math.exp(-sum[k] * 0.42)); tex.needsUpdate = true; };
  return { tex: { value: tex }, box: { value: new T.Vector4(x0, z0, 1 / (nx * cell), 1 / (nz * cell)) }, add, done };
}
// Bridge towers and cables rise above their deck in the wide view; the deck itself stays put.
function liftAbove(mat, deckY, k = BRIDGE_LIFT) {
  mat.onBeforeCompile = (s) => {
    s.uniforms.uWide = wideView; s.uniforms.uRise = bayRise;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uWide, uRise; attribute vec2 aSeat;')
      .replace('#include <project_vertex>', `#include <project_vertex>
mvPosition.xyz += viewMatrix[1].xyz * uWide * ${k.toFixed(2)} * max(0.0, (modelMatrix * vec4(transformed, 1.0)).y - ${deckY.toFixed(2)});
${LIFT}
gl_Position = projectionMatrix * mvPosition;`);
  };
  mat.customProgramCacheKey = () => `lift${deckY}${k}`;
}
// San Jose's real tall buildings, every one mapped at 19 m or more in and around downtown (OpenStreetMap): latitude and longitude in
// 1/100000 degree from 37.3, -121.9, then width, depth (m), angle (degrees) and height (m). Enlarged a touch more than Oakland's towers; the
// tallest, 91 m, still stands lower than Oakland's Ordway and at about half of Salesforce Tower.
const SJ_TALL = [
  [3071,841,82,70,121,91],[3829,1258,41,45,121,91],[3833,1309,41,45,31,91],[3803,1464,88,54,121,87],[3601,983,40,20,121,81],[3388,1071,49,40,121,80],[3489,779,68,58,120,73],[3476,439,64,54,121,69],
  [3414,833,60,48,31,66],[3593,469,95,57,121,66],[3192,743,37,37,76,65],[3188,1475,84,67,31,65],[3452,908,44,37,121,65],[2886,641,46,46,120,54],[2919,534,46,50,31,54],[3508,2263,163,53,121,51],
  [5149,-624,64,58,23,48],[3242,1147,42,90,121,44],[3708,1060,42,37,31,44],[3757,1022,44,39,121,44],[4841,-24,46,43,30,44],[3808,435,48,25,121,42],[3200,1158,47,20,121,41],[3345,473,52,27,162,41],
  [3237,564,55,21,79,37],[3391,388,73,40,31,37],[3735,594,59,26,31,37],[3876,1433,17,32,121,37],[3905,1377,70,84,121,37],[3428,2191,60,27,121,36],[3276,682,36,76,121,34],[3441,493,45,38,121,34],
  [3669,930,23,17,120,34],[3586,928,34,17,30,34],[3780,580,58,29,121,34],[3812,1118,21,66,31,34],[3500,2139,75,33,121,34],[4283,2228,74,30,121,34],[3768,1403,34,32,168,33],[3009,889,65,68,121,31],
  [2877,840,67,67,31,31],[3312,903,32,32,30,31],[3548,1495,114,77,142,31],[3653,1393,111,53,121,31],[3909,621,105,66,31,31],[3958,1045,79,37,31,31],[3703,2115,32,31,31,31],[4952,-176,43,29,31,31],
  [3285,-130,149,159,4,29],[4046,1096,57,17,121,28],[2452,26,65,49,126,27],[3285,509,77,32,121,27],[3409,954,53,43,31,27],[3302,1716,62,36,121,27],[3453,2258,45,60,31,27],[5055,-175,51,27,121,27],
  [3402,-685,116,59,3,24],[3487,879,31,18,30,24],[3527,852,49,25,121,24],[3317,386,57,39,31,24],[3559,610,55,79,121,24],[3537,2205,62,64,31,24],[4170,2008,58,47,120,24],[3373,864,59,62,121,23],
  [3054,-419,102,60,94,20],[2953,-426,84,33,94,20],[2954,-389,81,20,94,20],[3777,326,45,25,31,20],[2757,1627,52,42,121,20],[2848,1381,40,56,134,20],[3859,1086,36,35,121,20],[3402,1457,96,83,120,20],
  [3908,1196,43,43,120,20],[3747,916,92,83,121,20],[5014,694,77,81,120,20],[5141,599,96,83,121,20]];
const SJ_RISE = 0.0148;
const ISLAND_RISE = 0.0112 * 0.56 * 0.74;      // gentler than the hills on shore: alone in the water, the full scale made a spike
const ANGEL_RISE = 0.44;                       // and Angel Island, a broad 240 m hill two kilometres across, gentler still
// Where a building stands among the raised blocks (bay-blocks.js), for the shaders: the height under it, and whether there are blocks around it.
const seats = (list) => new T.InstancedBufferAttribute(new Float32Array(list.flatMap((b) => seat(b.wx, b.wz, Math.min(b.w, b.d) * 0.6))), 2);
const LIFT = 'mvPosition.xyz += viewMatrix[1].xyz * aSeat.x * uRise;';
const DOWNTOWNS = [[37.7915, -122.4000, 1.5, 1.0], [37.8055, -122.2705, 1.25, 1.0], [37.3352, -121.8895, 1.25, 0.9], [37.8705, -122.2665, 0.8, 0.5]];
function calmFromAfar(mat, downtowns, shade) {
  const lit = mat.onBeforeCompile, key = mat.customProgramCacheKey();
  mat.onBeforeCompile = (s, r) => {
    lit?.call(mat, s, r);
    Object.assign(s.uniforms, bayTone.uniforms); s.uniforms.uRise = bayRise;
    s.uniforms.uWide = wideView; s.uniforms.uDown = { value: downtowns }; s.uniforms.uShade = shade.tex; s.uniforms.uShadeBox = shade.box; s.uniforms.uSun = sunShift; s.uniforms.uPaint = groundPaint.map; s.uniforms.uPaintBox = groundPaint.box;
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>
uniform float uRise; attribute vec2 aSeat;${bayTone.head}
uniform float uWide, uWinN; uniform vec4 uDown[${downtowns.length}]; varying float vLow; varying float vDown;
uniform sampler2D uShade, uPaint; uniform vec4 uShadeBox, uPaintBox; uniform vec2 uSun; varying float vShade;
float hoodHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float hoodNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hoodHash(i), hoodHash(i + vec2(1.0, 0.0)), f.x), mix(hoodHash(i + vec2(0.0, 1.0)), hoodHash(i + vec2(1.0, 1.0)), f.x), f.y); }`)
      .replace('#include <color_vertex>', `#include <color_vertex>
vLow = 0.0; vDown = 0.0;
vec4 calmAt = vec4(position, 1.0);
#ifdef USE_INSTANCING
calmAt = instanceMatrix * calmAt;
#endif
calmAt = modelMatrix * calmAt;
for (int i = 0; i < ${downtowns.length}; i++) { vec2 q = (calmAt.xz - uDown[i].xy) / uDown[i].z; vDown = max(vDown, uDown[i].w * exp(-dot(q, q))); }
#ifdef USE_INSTANCING
vLow = uWide * (1.0 - smoothstep(0.36, 0.50, length(instanceMatrix[1].xyz))) * (1.0 - 0.85 * smoothstep(0.25, 0.7, vDown) * smoothstep(0.30, 0.38, length(instanceMatrix[1].xyz)));
#endif
#ifdef USE_INSTANCING_COLOR
{ // one roof tone per neighbourhood, drifting over a kilometre or two, with only a breath of difference between neighbours
  vec2 at = instanceMatrix[3].xz; float hood = 0.62 * hoodNoise(at * vec2(0.55, 0.62) + 3.7) + 0.38 * hoodNoise(at.yx * 1.35);
  vec3 roof = mix(vec3(0.44, 0.33, 0.235), vec3(0.67, 0.58, 0.44), smoothstep(0.22, 0.78, hood)) * (0.96 + 0.08 * fract(at.x * 7.31));
  // and mostly the ground's own paint, so downtowns, works, parks and hill streets run on through the roofs
  if (uPaintBox.z > 0.0) { vec2 pv = (at - uPaintBox.xy) * uPaintBox.zw; roof = mix(roof, bayCream(textureLod(uPaint, pv, 3.2).rgb, at) * vec3(0.95, 0.91, 0.84) * (0.98 + 0.04 * fract(at.x * 7.31)), 0.92); }
  vColor.rgb = mix(vColor.rgb, roof, 0.92 * vLow);
  // blocks of a skyline share a warm stone from afar, some lighter and some deeper, so a downtown reads as one cluster and not as salt and pepper
  vColor.rgb = mix(vColor.rgb, mix(vec3(0.60, 0.46, 0.33), vec3(0.96, 0.83, 0.64), fract(at.x * 5.17 + at.y * 3.3)), 0.66 * uWide * (1.0 - vLow)); }
#endif
vShade = uWide * (1.0 - uWinN) * texture2D(uShade, (calmAt.xz - uSun * 0.35 - uShadeBox.xy) * uShadeBox.zw).r;`)
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
objectNormal = normalize(mix(objectNormal, vec3(0.0, 1.0, 0.0), 0.94 * vLow));`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
transformed.xz *= 1.0 + 0.04 * vLow + (0.38 - 0.16 * uWinN) * uWide * (1.0 - vLow);
transformed *= 1.0 - aSeat.y * uRise * (1.0 - smoothstep(0.44, 0.54, length(instanceMatrix[1].xyz)));      // the blocks stand for the small houses
#endif`)
      .replace('#include <project_vertex>', `#include <project_vertex>
{ vec4 tw = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  tw = instanceMatrix * tw; float tall = length(instanceMatrix[1].xyz), foot = instanceMatrix[3].y - 0.5 * tall + 0.18, grow = smoothstep(0.40, 0.80, tall);
#else
  float foot = 0.10, grow = smoothstep(0.06, 0.20, vDown);
#endif
  mvPosition.xyz += viewMatrix[1].xyz * uWide * ${TALL_LIFT.toFixed(2)} * grow * max(0.0, (modelMatrix * tw).y - foot);
  ${LIFT}
  gl_Position = projectionMatrix * mvPosition; }`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uWide; varying float vLow; varying float vDown; varying float vShade; uniform vec2 uSun;')
      .replace('#include <color_fragment>', `#include <color_fragment>
diffuseColor.rgb *= mix(vec3(1.0), vec3(0.62, 0.55, 0.47), uWinN * vLow);
diffuseColor.rgb *= mix(vec3(1.0), vec3(0.50, 0.55, 0.64), vShade * vLow);
{ // skyline by day: the sun side warm, the far side in real shade, a little darker toward the street
  float up = smoothstep(0.4, 0.6, abs(vWinN3.y)), sunny = smoothstep(-0.25, 0.55, dot(normalize(vWinN3.xz + 1e-5), -normalize(uSun + 1e-5)));
  vec3 form = mix(mix(vec3(0.34, 0.33, 0.38), vec3(1.18, 1.04, 0.86), sunny), vec3(1.10, 1.02, 0.90), up) * mix(mix(0.62, 1.0, smoothstep(0.2, 1.3, vWinP.y)), 1.0, up);
  diffuseColor.rgb *= mix(vec3(1.0), form, uWide * (1.0 - uWinN) * (1.0 - vLow)); }`)
      .replace('#include <lights_physical_fragment>', `{ float wall = 1.0 - smoothstep(0.4, 0.6, abs(vWinN3.y)), side = vWinN3.x + vWinN3.z * 0.6 > 0.0 ? 1.0 : 0.34;
  totalEmissiveRadiance += uWinN * uWide * (vec3(0.050, 0.034, 0.016) * vLow + vec3(1.0, 0.64, 0.30) * vDown * mix(0.03, 0.38 * side, wall)); }
#include <lights_physical_fragment>`);
  };
  mat.customProgramCacheKey = () => `${key}calm6`;
}

export function createBayDetailController({
  scene,
  latLonToWorld,
  sampleElev,
  isPhone,
  onDirty,
  groundReady,
  warm,
  paper,
}) {
  let hasGround = false, cityBlocks = null;
  const lampScale = { value: 1 };
  const group = new T.Group();
  group.name = 'bay-area-in-scene-detail';
  group.visible = false;
  scene.add(group);

  const [bayCenterX, bayCenterZ] = latLonToWorld(37.785, -122.315);

  let status = 'idle'; // idle | loading | ready | error
  let loadPromise = null;
  let currentNight = 0;
  let metrics = {
    status: 'idle',
    loadMs: 0,
    sfBlocks: 0,
    eastBayPeninsulaBlocks: 0,
    streetSegments: 0,
    bridges: 0,
    phoneLightMode: Boolean(isPhone),
    assetsLoaded: [],
  };

  const shade = makeShade(latLonToWorld(38.25, -122.75), latLonToWorld(37.15, -121.65));
  const nightAddMats = [];
  const buildingMats = [];
  const downtowns = DOWNTOWNS.map(([lat, lon, km, k]) => new T.Vector4(...latLonToWorld(lat, lon), km, k));
  const pushMat = buildingMats.push;
  buildingMats.push = (...mats) => { mats.forEach((q) => { litWindows(q, 0.055, 0.42); calmFromAfar(q, downtowns, shade); }); return pushMat.apply(buildingMats, mats); };
  const streetMats = [];
  let bayWaterMat = null, islandMat = null;

  const calToBayKm = (x, z) => latLonToBayKm(37.2 - z / 110.57, -119.4 + x / (111.32 * Math.cos(37.2 * DEG)));
  function bayKmToCal(bx, by) {
    const [lat, lon] = bayKmToLatLon(bx, by);
    return latLonToWorld(lat, lon);
  }

  const ownGlow = [];
  function applyNight(n) {
    currentNight = n;
    for (const item of nightAddMats) {
      item.mat.opacity = n * item.k * (item.wide ? wideView.value : 1);
      item.mat.visible = n > 0.02;
    }
    for (const mat of buildingMats) {
      mat.emissive.set('#4c5a72');
      mat.emissiveIntensity = n * 0.17;
    }
    for (const mat of streetMats) {
      mat.emissive.set('#ffbe70');
      mat.emissiveIntensity = n * 0.75;
    }
    // floodlit bridges and moonlit islands keep their own colour after dark
    for (const [mat, k, c] of ownGlow) { if (c) mat.emissive.set(c); else mat.emissive.copy(mat.color); mat.emissiveIntensity = n * k; }
    if (islandMat) islandMat.color.setRGB(1 + 0.35 * n, 1 + 0.28 * n, 1 + 0.38 * n);      // moonlit like the hills around it
    if (bayWaterMat) {
      bayWaterMat.color.set('#ffffff').lerp(new T.Color('#193a4d'), n * 0.72);
      bayWaterMat.emissive.set('#0e2736');
      bayWaterMat.emissiveIntensity = 0.08 + n * 0.22;
    }
  }

  // Angel Island, Yerba Buena and Treasure Island at their real shape, from their own small height grids and paint
  // (tools/cali/norcal-ground/islands.py; the boxes are the same as there)
  function buildIslands({ tex, h }) {
    const G = 97, mat = new T.MeshStandardMaterial({ map: tex, transparent: true, alphaTest: 0.04, roughness: 0.93, metalness: 0, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -8 });
    islandMat = mat;
    [[37.8625, -122.4315, 3.4], [37.8185, -122.3690, 3.4]].forEach(([lat, lon, km], b) => {
      const [cx, cz] = latLonToWorld(lat, lon), geo = new T.PlaneGeometry(km, km, G - 1, G - 1).rotateX(-Math.PI / 2).translate(cx, 0, cz), at = geo.attributes.position, uv = geo.attributes.uv;
      // the 36 m grid is a little rough for its size: Angel Island's is evened out over some 200 m
      let own = Float32Array.from(h.subarray(b * G * G, (b + 1) * G * G));
      for (let n = 0; n < (b ? 0 : 12); n++) own = own.map((v, k) => { const i = k % G, j = (k / G) | 0; return i && j && i < G - 1 && j < G - 1 ? (4 * v + 2 * (own[k - 1] + own[k + 1] + own[k - G] + own[k + G]) + own[k - G - 1] + own[k - G + 1] + own[k + G - 1] + own[k + G + 1]) / 16 : v; });
      for (let i = 0; i < at.count; i++) {
        const x = at.getX(i), z = at.getZ(i);
        at.setY(i, Math.max(own[i] * (1 - own[i] / 800) * ISLAND_RISE * (b ? 1 : ANGEL_RISE), sampleElev(x, z) + 0.02, 0.05) + 0.03);
        uv.setXY(i, ((x - cx) / km + 0.5 + b) / 2, (z - cz) / km + 0.5);
      }
      geo.computeVertexNormals();
      const mesh = new T.Mesh(geo, mat); mesh.renderOrder = 2.4; group.add(mesh);
    });
  }

  function buildGeometry(sfMap, sfTerrainBuf, bayMap, bayTerrainBuf, sfBlocksBuf, townBuf, islands) {
    const g = sfMap.meta.grid;
    const nGrid = g.nx * g.ny;
    const sfH = new Int16Array(sfTerrainBuf, 0, nGrid);
    const sfSdf = new Int8Array(sfTerrainBuf, nGrid * 2, nGrid);
    const sfCover = new Uint8Array(sfTerrainBuf, nGrid * 3, nGrid);
    const sx0 = g.x0, sy0 = g.y0, snx = g.nx, sny = g.ny, scell = g.cell;
    const sx1 = sx0 + (snx - 1) * scell, sy1 = sy0 + (sny - 1) * scell;

    const sfSample = (bx, by) => {
      const i = Math.round((bx - sx0) / scell);
      const j = Math.round((by - sy0) / scell);
      if (i < 1 || j < 1 || i >= snx - 1 || j >= sny - 1) return { sdf: -127, cover: 0, hM: 0 };
      const k = j * snx + i;
      return { sdf: sfSdf[k], cover: sfCover[k], hM: Math.max(0, sfH[k] / 10) };
    };

    let baySampleSdf = () => 127;
    const inSfBlocks = (bx, by) => (
      bx > -30.55 && bx < -15.85 && by > -8.42 && by < 6.3 && !(by > 4.75 && bx < -26.4)
    );
    const inPortOakland = (bx, by) => bx > -12.8 && bx < -10.4 && by > 1.8 && by < 4.9;

    const bayLightPts = [];
    const bridgeDeckLights = [];
    const bridgeBeacons = [];
    const yardLights = [];

    // ---- 0. Deep matte San Francisco Bay / San Pablo Bay / Suisun Bay estuary water sheet
    // Deep rich matte estuary teal (#113b50 deep -> #215f77 mid -> #4a949a crisp shallow shoreline rim)
    if (bayMap && bayTerrainBuf) {
      const bg = bayMap.meta.grid;
      const bn = bg.nx * bg.ny;
      const bSdf = new Int8Array(bayTerrainBuf, bn * 2, bn);
      const bX = (i) => bg.x0 + i * bg.cell;
      const bY = (j) => bg.y0 + j * bg.cell;
      baySampleSdf = (bx, by) => {
        const i = Math.round((bx - bg.x0) / bg.cell);
        const j = Math.round((by - bg.y0) / bg.cell);
        if (i < 1 || j < 1 || i >= bg.nx - 1 || j >= bg.ny - 1) return 127;
        return bSdf[j * bg.nx + i];
      };
      // Only needed when the painted ground sheet is missing
      if (!hasGround) {
      // Keep strictly inside the Bay estuary (inset 3 cells from grid border, east of Pacific coast, and at lowland sea-level elevation)
      const isInlandBayWaterRaw = (i, j) => {
        if (i < 3 || i >= bg.nx - 3 || j < 3 || j >= bg.ny - 3) return false;
        const k = j * bg.nx + i;
        if (bSdf[k] > 0) return false;
        const bx = bX(i), by = bY(j);
        // Exclude open Pacific west of Golden Gate / Ocean Beach / Peninsula / Marin outer coast
        if (bx < -27.8 && by < 6.2) return false;
        if (bx < -31.5) return false;
        if (by < -6.5 && bx < -23.5 + (-6.5 - by) * 0.55) return false;
        if (by > 6.5 && bx < -29.8 - (by - 6.5) * 0.12) return false;
        const [wx, wz] = bayKmToCal(bx, by);
        if (sampleElev(wx, wz) > 0.42) return false;
        return true;
      };
      // keep the connected estuary (bays, straits, river channels) and drop the scatter of ponds and marsh specks
      const wetKeep = new Uint8Array(bn);
      {
        const wet = new Uint8Array(bn);
        for (let j = 0; j < bg.ny; j++) for (let i = 0; i < bg.nx; i++) if (isInlandBayWaterRaw(i, j)) wet[j * bg.nx + i] = 1;
        const seen = new Uint8Array(bn), stack = new Int32Array(bn);
        const minCells = Math.max(40, Math.round(60 / (bg.cell * bg.cell)));
        for (let k0 = 0; k0 < bn; k0++) {
          if (!wet[k0] || seen[k0]) continue;
          let top = 0, n = 0; stack[top++] = k0; seen[k0] = 1;
          const comp = [];
          while (top) {
            const k = stack[--top]; comp.push(k); n++;
            const i = k % bg.nx;
            if (i > 0 && wet[k - 1] && !seen[k - 1]) { seen[k - 1] = 1; stack[top++] = k - 1; }
            if (i < bg.nx - 1 && wet[k + 1] && !seen[k + 1]) { seen[k + 1] = 1; stack[top++] = k + 1; }
            if (k >= bg.nx && wet[k - bg.nx] && !seen[k - bg.nx]) { seen[k - bg.nx] = 1; stack[top++] = k - bg.nx; }
            if (k < bn - bg.nx && wet[k + bg.nx] && !seen[k + bg.nx]) { seen[k + bg.nx] = 1; stack[top++] = k + bg.nx; }
          }
          if (n >= minCells) for (const k of comp) wetKeep[k] = 1;
        }
      }
      const isInlandBayWater = (i, j) => wetKeep[j * bg.nx + i] === 1;
      const wp = [], wc = [], wi = [];
      const vmap = new Int32Array(bn).fill(-1);
      // the same blues as the Pacific sheet beside it, so the Bay and the ocean read as one water
      const cDeep = new T.Color('#3f7fa6');
      const cMid = new T.Color('#5594b0');
      const cShal = new T.Color('#8fc0c8');
      const col = new T.Color();
      const getV = (i, j) => {
        const k = j * bg.nx + i;
        if (vmap[k] >= 0) return vmap[k];
        const bx = bX(i), by = bY(j);
        const [wx, wz] = bayKmToCal(bx, by);
        const wy = Math.max(0.06, sampleElev(wx, wz)) + 0.08;
        const off = Math.min(508, Math.max(0, -bSdf[k] * 4));
        const shal = Math.pow(1 - Math.min(1, off / 320), 1.9);
        const deep = Math.min(1, off / 440);
        col.copy(cMid).lerp(cDeep, Math.pow(deep, 0.85)).lerp(cShal, shal * 0.88);
        vmap[k] = wp.length / 3;
        wp.push(wx, wy, wz);
        wc.push(col.r, col.g, col.b);
        return vmap[k];
      };
      for (let j = 0; j < bg.ny - 1; j++) {
        for (let i = 0; i < bg.nx - 1; i++) {
          const c0 = isInlandBayWater(i, j), c1 = isInlandBayWater(i + 1, j), c2 = isInlandBayWater(i + 1, j + 1), c3 = isInlandBayWater(i, j + 1);
          if (!c0 && !c1 && !c2 && !c3) continue;
          const cnt = (c0 ? 1 : 0) + (c1 ? 1 : 0) + (c2 ? 1 : 0) + (c3 ? 1 : 0);
          if (cnt < 3) continue;
          const a = getV(i, j), b = getV(i + 1, j), c = getV(i + 1, j + 1), d = getV(i, j + 1);
          wi.push(a, c, b, a, d, c);
        }
      }
      if (wi.length && !hasGround) {
        const wgeo = new T.BufferGeometry();
        wgeo.setAttribute('position', new T.Float32BufferAttribute(wp, 3));
        wgeo.setAttribute('color', new T.Float32BufferAttribute(wc, 3));
        wgeo.setIndex(wi);
        wgeo.computeVertexNormals();
        bayWaterMat = new T.MeshStandardMaterial({
          color: '#ffffff',
          vertexColors: true,
          roughness: 0.92,
          metalness: 0.02,
          side: T.DoubleSide,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -2,
        });
        const wmesh = new T.Mesh(wgeo, bayWaterMat);
        wmesh.renderOrder = 2;
        group.add(wmesh);
      }
      }
    }

    // ---- 0b. Subtle warm-slate matte urban ground pads under dense Bay urban cores
    // Anchors SF Downtown/SoMa/Mission, Oakland, Berkeley, San Jose & San Mateo as cohesive architectural districts.
    {
      const urbanPadMat = new T.MeshStandardMaterial({
        color: '#6c7073',
        alphaMap: makeUrbanPadTexture(),
        transparent: true,
        opacity: 0.36,
        roughness: 0.96,
        metalness: 0.0,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -2,
      });
      const URBAN_PADS = [
        { lat: 37.7895, lon: -122.4005, rx: 1.85, rz: 1.55, rot: 0.14, segs: 14 }, // SF Downtown / FiDi / SoMa
        { lat: 37.7675, lon: -122.4185, rx: 1.55, rz: 1.90, rot: 0.05, segs: 14 }, // SF Mission / Civic Center
        { lat: 37.8065, lon: -122.2700, rx: 1.80, rz: 1.55, rot: 0.36, segs: 14 }, // Downtown / Uptown Oakland
        { lat: 37.8705, lon: -122.2650, rx: 1.55, rz: 1.35, rot: 0.18, segs: 12 }, // Downtown Berkeley / UC Berkeley
        { lat: 37.3350, lon: -121.8905, rx: 2.35, rz: 1.95, rot: 0.48, segs: 14 }, // Downtown San Jose
        { lat: 37.5625, lon: -122.3235, rx: 1.65, rz: 1.40, rot: 0.56, segs: 12 }, // San Mateo
      ];
      for (const pad of hasGround ? [] : URBAN_PADS) {
        const segs = pad.segs;
        const nSide = segs + 1;
        const pos = [];
        const uvs = [];
        const valid = new Uint8Array(nSide * nSide);
        const cs = Math.cos(pad.rot), sn = Math.sin(pad.rot);
        const cosLat = Math.cos(pad.lat * DEG);
        for (let j = 0; j < nSide; j++) {
          const v = (j / segs) * 2 - 1;
          for (let i = 0; i < nSide; i++) {
            const u = (i / segs) * 2 - 1;
            const lx = u * pad.rx;
            const lz = v * pad.rz;
            const rlx = lx * cs - lz * sn;
            const rlz = lx * sn + lz * cs;
            const pLat = pad.lat + (-rlz) / BAY_KY;
            const pLon = pad.lon + rlx / (111.32 * cosLat);
            const [wx, wz] = latLonToWorld(pLat, pLon);
            const [bx, by] = latLonToBayKm(pLat, pLon);
            const elev = sampleElev(wx, wz);
            const inSfGrid = bx > sx0 + 0.15 && bx < sx1 - 0.15 && by > sy0 + 0.15 && by < sy1 - 0.15;
            const isLand = inSfGrid
              ? sfSample(bx, by).sdf > 1
              : (baySampleSdf(bx, by) > 0 && elev > 0.04);
            valid[j * nSide + i] = isLand ? 1 : 0;
            pos.push(wx, Math.max(0.06, elev) + 0.05, wz);
            uvs.push(i / segs, j / segs);
          }
        }
        const idx = [];
        for (let j = 0; j < segs; j++) {
          for (let i = 0; i < segs; i++) {
            const a = j * nSide + i;
            const b = a + 1;
            const c = a + nSide + 1;
            const d = a + nSide;
            if (valid[a] && valid[b] && valid[c] && valid[d]) {
              idx.push(a, c, b, a, d, c);
            }
          }
        }
        if (idx.length) {
          const pGeo = new T.BufferGeometry();
          pGeo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
          pGeo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
          pGeo.setIndex(idx);
          pGeo.computeVertexNormals();
          const pMesh = new T.Mesh(pGeo, urbanPadMat);
          pMesh.renderOrder = 3;
          group.add(pMesh);
        }
      }
    }

    // ---- 1. Real public OSM motorways (bay-map.json) + primary streets (sf-map.json) draped cleanly on California terrain
    // Strictly motorway + primary only, clipped off Bay water and lifted cleanly over hill crests.
    const buildOsmStreets = (lines, widthKm, colorHex, liftY, maxPerSeg, checkSfLand = true) => {
      const pos = [];
      let segCount = 0;
      for (const line of lines) {
        for (let q = 2; q < line.length; q += 2) {
          const ax = line[q - 2] / 1000, ay = line[q - 1] / 1000;
          const bx = line[q] / 1000, by = line[q + 1] / 1000;
          if (checkSfLand) {
            const sa = sfSample(ax, ay), sb = sfSample(bx, by);
            if (sa.sdf <= 1 && sb.sdf <= 1) continue;
          } else {
            if (baySampleSdf(ax, ay) <= 0 && baySampleSdf(bx, by) <= 0) continue;
          }
          const [wax, waz] = bayKmToCal(ax, ay);
          const [wbx, wbz] = bayKmToCal(bx, by);
          const dx = wbx - wax, dz = wbz - waz;
          const len = Math.hypot(dx, dz);
          if (len < 0.02) continue;
          const steps = Math.max(1, Math.min(maxPerSeg, Math.ceil(len / 0.35)));
          const nx = (-dz / len) * (widthKm * 0.5);
          const nz = (dx / len) * (widthKm * 0.5);
          for (let s = 0; s < steps; s++) {
            const u0 = s / steps, u1 = (s + 1) / steps;
            const um = (u0 + u1) * 0.5;
            const mbx = ax + (bx - ax) * um, mby = ay + (by - ay) * um;
            if (checkSfLand) {
              if (sfSample(mbx, mby).sdf <= 1) continue;
            } else {
              if (baySampleSdf(mbx, mby) <= 1.8) continue;
            }
            const p0x = wax + dx * u0, p0z = waz + dz * u0;
            const p1x = wax + dx * u1, p1z = waz + dz * u1;
            const e0 = sampleElev(p0x, p0z), e1 = sampleElev(p1x, p1z);
            const em = sampleElev((p0x + p1x) * 0.5, (p0z + p1z) * 0.5);
            if (!checkSfLand && (e0 <= 0.14 || e1 <= 0.14 || em <= 0.14)) continue;
            const y0 = Math.max(0.14, e0, em * 0.98, sampleElev(p0x + nx, p0z + nz), sampleElev(p0x - nx, p0z - nz)) + liftY;
            const y1 = Math.max(0.14, e1, em * 0.98, sampleElev(p1x + nx, p1z + nz), sampleElev(p1x - nx, p1z - nz)) + liftY;
            pos.push(
              p0x + nx, y0, p0z + nz,
              p0x - nx, y0, p0z - nz,
              p1x - nx, y1, p1z - nz,
              p0x + nx, y0, p0z + nz,
              p1x - nx, y1, p1z - nz,
              p1x + nx, y1, p1z + nz,
            );
            segCount++;
          }
        }
      }
      if (!pos.length) return 0;
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      geo.computeVertexNormals();
      const mat = new T.MeshStandardMaterial({
        color: colorHex,
        roughness: 0.90,
        metalness: 0.02,
        polygonOffset: true,
        polygonOffsetFactor: -4,
        polygonOffsetUnits: -6,
      });
      streetMats.push(mat);
      const mesh = new T.Mesh(geo, mat);
      mesh.renderOrder = 4;
      group.add(mesh);
      return segCount;
    };

    let totalStreets = 0;
    if (bayMap?.roads?.motorway && !hasGround) {
      totalStreets += buildOsmStreets(bayMap.roads.motorway, 0.30, '#d8c79c', 0.28, 6, false);
    }
    if (!hasGround) totalStreets += buildOsmStreets(sfMap.roads.primary || [], 0.11, '#c9c2b2', 0.22, 6, true);
    metrics.streetSegments = totalStreets;

    // ---- 2. Real public SF blocks (desktop: spatial-cell thinned from sf-blocks.bin + tall footprints)
    const heroKeep = [
      [37.7952, -122.4028, 0.27], // Transamerica Pyramid
      [37.7897, -122.3968, 0.28], // Salesforce Tower
      [37.7923, -122.4038, 0.25], // 555 California
      [37.7948, -122.3975, 0.26], // Embarcadero Center
      [37.8024, -122.4058, 0.18], // Coit Tower
      [37.7552, -122.4528, 0.24], // Sutro Tower
      [37.8086, -122.2642, 0.22], // Ordway
      [37.8098, -122.2618, 0.34], // Kaiser Center
      [37.8035, -122.2712, 0.20], // Tribune Tower
      [37.8044, -122.2742, 0.26], // Oakland Federal Towers
      [37.8721, -122.2578, 0.24], // UC Berkeley Campanile
    ].map(([lat, lon, r]) => [...latLonToWorld(lat, lon), r]);
    const clearHero = (wx, wz) => heroKeep.every(([kx, kz, kr]) => Math.hypot(wx - kx, wz - kz) > kr);

    // Rich architectural paper-craft palettes: warm limestone, cool slate-glass, warm sandstone, dark bronze/granite, subtle terracotta roofs
    const TONES_HIGH = ['#a9b7bd', '#b9c4c7', '#e2dac8', '#98a4a9', '#d6cab4', '#b0bcc0'];
    const TONES_MID = ['#ddd4c1', '#d2c6b0', '#b9c0c0', '#cfc4ae', '#d9cfba'];
    const TONES_LOW_URBAN = ['#d9cfbb', '#d0c4ad', '#c8bba4', '#c4c1b4', '#d5c9b2'];
    const TONES_RESIDENTIAL = ['#d9cfbb', '#d0c4ad', '#c7ab95', '#d3c7b0', '#c2bfb2', '#c8bba3'];

    const isResidentialBay = (bx, by) => {
      // SF Marina / Pacific Heights / Sunset / Richmond / Mission / Noe / Bernal
      if (bx > -24.8 && bx < -20.8 && by > 1.7 && by < 4.2) return true;
      if (bx > -30.2 && bx < -23.2 && by > -5.2 && by < 2.2) return true;
      if (bx > -23.5 && bx < -19.6 && by > -4.6 && by < 0.4) return true;
      // Berkeley residential flats & hills
      if (bx > -11.4 && bx < -5.6 && by > 8.0 && by < 13.8) return true;
      // Oakland residential districts outside the immediate downtown core
      if (bx > -10.8 && bx < -3.0 && by > 1.2 && by < 8.0 && Math.hypot(bx + 8.4, by - 3.3) > 1.45) return true;
      // Peninsula & Marin residential neighborhoods
      if (by < -7.5 || by > 14.5) return true;
      return false;
    };

    // Shadows of the tall blocks, following the map's sun. In the wide view they lie on the low roofs, which hide the streets.
    const addShadows = (list) => {
      const boxes = list.filter((b) => b.h > 0.42).map((b) => ({ ...b, h: Math.min(b.h, 0.85), g: Math.max(0.05, sampleElev(b.wx, b.wz)) }));
      for (const b of list) shade.add(b.wx, b.wz, b.h);
      shade.done();
      if (!boxes.length) return;
      const mesh = castShadows(T, boxes), mat = mesh.material, base = mat.onBeforeCompile;
      mat.opacity = 0.24; mesh.geometry.setAttribute('aSeat', seats(boxes));
      // on the raised blocks, and so after them; its own stencil bit, or the blocks' shadow would cut holes in it
      mesh.renderOrder = 2.85; mat.stencilFuncMask = mat.stencilWriteMask = 0x80; mat.stencilZPass = T.InvertStencilOp;
      mat.onBeforeCompile = (s, r) => {
        base(s, r); s.uniforms.uWide = wideView; s.uniforms.uRise = bayRise;
        s.vertexShader = s.vertexShader.replace('uniform vec2 uSun;', 'uniform vec2 uSun; uniform float uWide, uRise; attribute vec2 aSeat;').replace('wp.y -= up;', 'wp.y += mix(0.13, 0.04 + aSeat.x, uRise) * uWide - up;');
      };
      mat.customProgramCacheKey = () => 'bayshadow2';
      group.add(mesh);
    };
    const heroBoxes = [];
    // the same soft shade on the open ground under the East Bay and San Jose downtowns, by day in the wide view
    if (hasGround) {
      const mat = new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -6,
        uniforms: { uShade: shade.tex, uShadeBox: shade.box, uSun: sunShift, uWide: wideView, uWinN: windowNight },
        vertexShader: `uniform vec4 uShadeBox; uniform vec2 uSun; varying vec2 vS; varying vec2 vUv2;
void main() { vUv2 = uv; vS = (position.xz - uSun * 0.35 - uShadeBox.xy) * uShadeBox.zw; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: `uniform sampler2D uShade; uniform float uWide, uWinN; varying vec2 vS; varying vec2 vUv2;
void main() { vec2 e = smoothstep(0.0, 0.2, min(vUv2, 1.0 - vUv2)); gl_FragColor = vec4(vec3(0.020, 0.030, 0.034), 0.20 * texture2D(uShade, vS).r * e.x * e.y * uWide * (1.0 - uWinN)); }` });
      for (const [lat, lon, km] of [[37.8060, -122.2690, 5], [37.8703, -122.2660, 3.5], [37.3345, -121.8905, 6]]) {
        const [cx, cz] = latLonToWorld(lat, lon), geo = new T.PlaneGeometry(km, km, 24, 24).rotateX(-Math.PI / 2).translate(cx, 0, cz), at = geo.attributes.position;
        for (let i = 0; i < at.count; i++) at.setY(i, Math.max(0.05, sampleElev(at.getX(i), at.getZ(i))) + 0.03);
        const mesh = new T.Mesh(geo, mat); mesh.renderOrder = 2.6; group.add(mesh);
      }
    }

    const allBlocks = []; // { wx, wz, w, d, h, rot, tone }
    const rMain = makeRng(20261209);

    if (sfBlocksBuf && !isPhone) {
      const nB = sfMap.meta.blocks;
      const dv = new DataView(sfBlocksBuf);
      const sfGrid = new Set();
      // Keep tall blocks dense & spatial-cell thin low blocks to ~5,500 crisp architectural blocks for 60 fps
      for (let i = 0; i < nB; i++) {
        const bx = dv.getInt16(i * 2, true) / 1000;
        const by = dv.getInt16(nB * 2 + i * 2, true) / 1000;
        const hM = dv.getUint16(nB * 7 + i * 2, true) / 10;
        if (hM >= 30 && sfSample(bx, by).sdf <= 0) continue;   // bridge towers are mapped as buildings too; the bridges have their own
        const cellSz = hM >= 30 ? 0.055 : 0.105;
        const key = `${Math.floor(bx / cellSz)},${Math.floor(by / cellSz)}`;
        if (sfGrid.has(key)) continue;
        sfGrid.add(key);
        const [wx, wz] = bayKmToCal(bx, by);
        if (!clearHero(wx, wz)) continue;
        const rawW = dv.getUint8(nB * 4 + i) / 2000;
        const rawD = dv.getUint8(nB * 5 + i) / 2000;
        const ang = (dv.getUint8(nB * 6 + i) / 256) * Math.PI;
        const w = Math.max(0.065, Math.min(0.18, rawW * 1.45));
        const d = Math.max(0.055, Math.min(0.16, rawD * 1.45));
        const h = Math.max(0.09, Math.min(1.65, hM * 0.0072 + (hM < 18 ? 0.04 : 0.08)));
        const pal = hM >= 40
          ? TONES_HIGH
          : hM >= 18
            ? TONES_MID
            : (isResidentialBay(bx, by) ? TONES_RESIDENTIAL : TONES_LOW_URBAN);
        allBlocks.push({ wx, wz, w, d, h, rot: ang, tone: pal[Math.floor(rMain() * pal.length)] });
        if (hM >= 26 || rMain() < 0.07) {
          bayLightPts.push(lamp(wx, Math.max(0.08, sampleElev(wx, wz)) + h + 0.06, wz, blockLift(h)));
        }
      }
      // Also include SF tall towers from sf-map.json
      for (const t of sfMap.tall || []) {
        if (!t.p || t.p.length < 6) continue;
        let cx = 0, cy = 0;
        const m = t.p.length / 2;
        for (let q = 0; q < t.p.length; q += 2) { cx += t.p[q] / 1000; cy += t.p[q + 1] / 1000; }
        cx /= m; cy /= m;
        if (sfSample(cx, cy).sdf <= 0) continue;
        const [wx, wz] = bayKmToCal(cx, cy);
        if (!clearHero(wx, wz)) continue;
        const h = Math.max(0.18, Math.min(1.85, (t.h || 35) * 0.0072));
        const pal = t.h >= 40 ? TONES_HIGH : TONES_MID;
        allBlocks.push({ wx, wz, w: 0.11, d: 0.10, h, rot: 0.14, tone: pal[Math.floor(rMain() * pal.length)] });
        if (t.h >= 35) {
          bayLightPts.push(lamp(wx, Math.max(0.08, sampleElev(wx, wz)) + h + 0.06, wz, blockLift(h)));
        }
      }
    }
    if (isPhone) {   // the tallest real towers only, so both downtowns stand up from their streets
      for (const t of sfMap.tall || []) {
        if (!t.p || t.p.length < 6 || !(t.h >= 55)) continue;
        let cx = 0, cy = 0; const m = t.p.length / 2;
        for (let q = 0; q < t.p.length; q += 2) { cx += t.p[q] / 1000; cy += t.p[q + 1] / 1000; }
        if (sfSample(cx / m, cy / m).sdf <= 0) continue;
        const [wx, wz] = bayKmToCal(cx / m, cy / m);
        if (clearHero(wx, wz)) allBlocks.push({ wx, wz, w: 0.12, d: 0.11, h: Math.min(1.6, t.h * 0.0072), rot: 0.14, tone: TONES_HIGH[Math.floor(rMain() * TONES_HIGH.length)] });
      }
    }
    metrics.sfBlocks = allBlocks.length;

    // ---- 3. Real public OSM street-aligned East Bay, Peninsula & Marin massing
    const startEastCount = allBlocks.length;
    const HUBS = [
      [-8.4, 3.3, 2.8, 0.36],    // Downtown / Uptown Oakland
      [-10.2, 6.4, 1.8, 0.22],   // Emeryville
      [-8.3, 10.5, 2.5, 0.27],   // Downtown Berkeley / UC Berkeley
      [-6.5, -0.8, 2.6, 0.13],   // Alameda & East Oakland
      [-13.5, 17.5, 2.2, 0.13],  // Richmond
      [-24.2, -10.0, 2.8, 0.15], // Daly City / Colma
      [-20.6, -13.2, 2.8, 0.16], // South San Francisco / San Bruno
      [-29.2, 18.8, 2.2, 0.12],  // San Rafael / Larkspur
    ];
    const occupied = new Set();
    const rStreet = makeRng(88421);
    const tryAddStreetBlock = (bx, by, ang, roadRank) => {
      if (!isPhone && inSfBlocks(bx, by)) return;
      const distEdge = Math.min(bx - sx0, sx1 - bx, by - sy0, sy1 - by);
      if (distEdge < 0.25) return;
      if (distEdge < 1.3 && rStreet() > (distEdge - 0.25) / 1.05) return;
      const s = sfSample(bx, by);
      if (s.sdf < 9 || (s.cover !== 0 && s.cover !== 5)) return;
      if (s.hM > 142) return;
      if (s.hM > 82 && rStreet() > (142 - s.hM) / 60) return;
      if (inPortOakland(bx, by)) return;

      const cellSz = isPhone ? (s.hM < 55 ? 0.145 : 0.185) : (s.hM < 55 ? 0.105 : 0.135);
      const key = `${Math.floor(bx / cellSz)},${Math.floor(by / cellSz)}`;
      if (occupied.has(key)) return;
      occupied.add(key);

      const [wx, wz] = bayKmToCal(bx, by);
      if (!clearHero(wx, wz)) return;

      let hubBoost = 0;
      for (const [hx, hy, hr, hb] of HUBS) {
        const dd = Math.hypot(bx - hx, by - hy);
        if (dd < hr) hubBoost = Math.max(hubBoost, (1 - dd / hr) * hb);
      }
      const isInd = s.cover === 5;
      const w = isInd ? 0.105 + rStreet() * 0.095 : 0.068 + rStreet() * 0.065 + (roadRank === 0 ? 0.022 : 0);
      const d = isInd ? 0.080 + rStreet() * 0.075 : 0.055 + rStreet() * 0.052 + (roadRank === 0 ? 0.015 : 0);
      const h = (isInd ? 0.085 + rStreet() * 0.07 : 0.078 + rStreet() * 0.095 + hubBoost * (0.45 + 0.85 * rStreet()))
        * (s.hM > 70 ? 0.72 : 1);
      const pal = h > 0.34
        ? TONES_HIGH
        : h > 0.22
          ? TONES_MID
          : (!isInd && isResidentialBay(bx, by) ? TONES_RESIDENTIAL : TONES_LOW_URBAN);
      allBlocks.push({ wx, wz, w, d, h, rot: ang, tone: pal[Math.floor(rStreet() * pal.length)] });
      if (rStreet() < (hubBoost > 0.08 ? 0.16 : 0.055)) {
        bayLightPts.push(lamp(wx, Math.max(0.08, sampleElev(wx, wz)) + h + 0.05, wz, blockLift(h)));
      }
    };

    const roadPasses = [
      [sfMap.roads.primary || [], 0, isPhone ? 0.15 : 0.115],
      [sfMap.roads.secondary || [], 1, isPhone ? 0.17 : 0.13],
      ...(isPhone ? [] : [[sfMap.roads.tertiary || [], 2, 0.15]]),
    ];
    for (const [lines, rank, stepKm] of roadPasses) {
      for (const line of lines) {
        for (let q = 2; q < line.length; q += 2) {
          const ax = line[q - 2] / 1000, ay = line[q - 1] / 1000;
          const bx = line[q] / 1000, by = line[q + 1] / 1000;
          if (!isPhone && inSfBlocks((ax + bx) * 0.5, (ay + by) * 0.5)) continue;
          const dx = bx - ax, dy = by - ay, segL = Math.hypot(dx, dy);
          if (segL < 0.03) continue;
          const ang = Math.atan2(-dy, dx);
          const nx2 = -dy / segL, ny2 = dx / segL;
          const steps = Math.max(1, Math.min(16, Math.ceil(segL / stepKm)));
          for (let s = 0; s < steps; s++) {
            const u = (s + 0.5) / steps;
            const mx = ax + dx * u, my = ay + dy * u;
            for (const side of [-1, 1]) {
              const off1 = 0.055 + rStreet() * 0.032;
              tryAddStreetBlock(mx + nx2 * side * off1, my + ny2 * side * off1, ang, rank);
              if (rank <= 1 && rStreet() < 0.68) {
                const off2 = 0.14 + rStreet() * 0.06;
                tryAddStreetBlock(mx + nx2 * side * off2, my + ny2 * side * off2, ang, rank + 1);
              }
            }
          }
        }
      }
    }

    // ---- 4. Outer-Bay urban corridors (San Mateo, Redwood City, Palo Alto, San Leandro, Hayward, Fremont, San Jose, Walnut Creek, Vallejo)
    const OUTER_CORES = [
      { at: [37.724, -122.156], r: 3.8, n: 120, rot: 0.42 }, // San Leandro
      { at: [37.668, -122.082], r: 4.2, n: 130, rot: 0.44 }, // Hayward
      { at: [37.592, -122.368], r: 3.6, n: 120, rot: 0.58 }, // Burlingame / Millbrae
      { at: [37.560, -122.320], r: 4.2, n: 175, rot: 0.56 }, // San Mateo
      { at: [37.486, -122.228], r: 3.9, n: 130, rot: 0.58 }, // Redwood City
      { at: [37.440, -122.140], r: 4.0, n: 135, rot: 0.58 }, // Palo Alto
      { at: [37.335, -121.890], r: 5.8, n: 235, rot: 0.48 }, // San Jose
      { at: [37.550, -121.980], r: 4.2, n: 120, rot: 0.44 }, // Fremont
      { at: [37.905, -122.065], r: 3.6, n: 115, rot: 0.15 }, // Walnut Creek
      { at: [38.104, -122.256], r: 3.2, n: 85, rot: 0.10 },  // Vallejo
    ];
    const rOut = makeRng(51923);
    if (!(townBuf && hasGround)) for (const c of OUTER_CORES) {
      const [cx, cz] = latLonToWorld(c.at[0], c.at[1]);
      const cnt = isPhone ? Math.round(c.n * 0.55) : c.n;
      for (let i = 0; i < cnt; i++) {
        const a = rOut() * Math.PI * 2;
        const dd = Math.pow(rOut(), 0.72) * c.r;
        const wx = cx + Math.cos(a) * dd, wz = cz + Math.sin(a) * dd * 0.85;
        if (!clearHero(wx, wz)) continue;
        const elev = sampleElev(wx, wz);
        // Stay off Bay water (elev < 0.04) and hillsides (elev > 0.65)
        if (elev < 0.035 || elev > 0.65) continue;
        const core = Math.max(0, 1 - dd / (c.r * 0.55));
        const h = 0.075 + rOut() * 0.09 + core * core * (0.28 + rOut() * 0.36);
        const pal = core > 0.68 ? TONES_HIGH : core > 0.38 ? TONES_MID : TONES_RESIDENTIAL;
        allBlocks.push({
          wx, wz,
          w: 0.11 + rOut() * 0.12,
          d: 0.09 + rOut() * 0.10,
          h,
          rot: c.rot + (rOut() < 0.5 ? 0 : Math.PI / 2),
          tone: pal[Math.floor(rOut() * pal.length)],
        });
        if (rOut() < 0.085) bayLightPts.push(new T.Vector3(wx, elev + h + 0.05, wz));
      }
    }
    // The towns go up a slice at a time after the first frame, so arriving in the Bay never stalls the page
    const buildTowns = (blockMat) => {
      const { b, m } = townBuf, n = Math.floor(b.byteLength / 7), dv = new DataView(b), take = isPhone ? 0.42 : 1;
      const LOW = ['#d6ccb6', '#cec2aa', '#c5ab94', '#d1c5ad', '#bdbdae', '#d9d0bb'];
      const [sjX, sjZ] = latLonToWorld(37.3345, -121.8905);
      let i = 0;
      const place = (list) => {
        const mesh = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), blockMat, list.length), o = new T.Object3D(), col = new T.Color();
        list.forEach((b, k) => {
          o.position.set(b.wx, Math.max(0.05, sampleElev(b.wx, b.wz)) + b.h * 0.5 - 0.081, b.wz);
          o.scale.set(b.w, b.h + 0.18, b.d); o.rotation.set(0, b.rot, 0); o.updateMatrix();
          mesh.setMatrixAt(k, o.matrix); mesh.setColorAt(k, col.set(b.tone));
        });
        mesh.geometry.setAttribute('aSeat', seats(list)); group.add(mesh);
      };
      const step = () => {
        const list = [], lamps = [], end = Math.min(n, i + 6000);
        for (; i < end; i++) {
        let h = dv.getUint8(n * 5 + i) / 200; const ind = dv.getUint8(n * 6 + i);
        const wx = m.x0 + dv.getUint16(i * 2, true) / 100, wz = m.z0 + dv.getUint16(n * 2 + i * 2, true) / 100;
        // around downtown San Jose only the real tall buildings stand up (SJ_TALL); everything between them stays low
        const far = Math.hypot(wx - sjX, wz - sjZ);
        if (far < 3) {
          if (h > 0.12) h = 0.10 + 0.05 * rOut();
          if (sjReal.some((q) => Math.abs(q.wx - wx) < 0.13 && Math.abs(q.wz - wz) < 0.13)) continue;
        }
        if (h < 0.16 && rOut() > take) continue;
        const [bx, by] = calToBayKm(wx, wz);
        if (bx > sx0 && bx < sx1 && by > sy0 && by < sy1) continue;    // San Francisco and Oakland have their own
        if (!clearHero(wx, wz)) continue;
        const pal = h > 0.34 ? TONES_HIGH : h > 0.2 ? TONES_MID : LOW, tall = h > 0.2;
        list.push({ wx, wz, h: tall ? h : h * 0.7, rot: dv.getUint8(n * 4 + i) / 255 * Math.PI, tone: pal[Math.floor(rOut() * pal.length)],
          w: ind ? 0.12 + rOut() * 0.09 : tall ? 0.08 + rOut() * 0.05 : 0.075 + rOut() * 0.055, d: ind ? 0.09 + rOut() * 0.05 : 0.058 + rOut() * 0.04 });
        if (rOut() < (tall ? 0.45 : h > 0.1 ? 0.10 : 0.06)) lamps.push(lamp(wx, Math.max(0.05, sampleElev(wx, wz)) + h + 0.04, wz, blockLift(h)));
        }
        if (list.length) { place(list); addShadows(list.filter((b) => b.h > 0.26)); }
        if (lamps.length) addPoints(lamps, 0.058, '#ffb765', 0.50);
        metrics.townBlocks = (metrics.townBlocks || 0) + list.length;
        applyNight(currentNight); onDirty?.();
        if (i < n) setTimeout(step, 24);
      };
      setTimeout(step, 60);
    };
    const sjReal = SJ_TALL.map(([la, lo, w, d, deg, hM], i) => {
      const [wx, wz] = latLonToWorld(37.3 + la / 1e5, -121.9 + lo / 1e5), wide = (m) => Math.max(0.11, Math.min(0.25, m * 0.0025));
      return { wx, wz, w: wide(w), d: wide(d), h: hM * SJ_RISE, rot: deg * Math.PI / 180, tone: (hM > 38 ? TONES_HIGH : TONES_MID)[i % 5] };
    });
    for (const b of sjReal) { if (b.h < 0.6) allBlocks.push(b); if (b.h > 0.3) bayLightPts.push(lamp(b.wx, Math.max(0.05, sampleElev(b.wx, b.wz)) + b.h + 0.06, b.wz, blockLift(b.h))); }
    metrics.eastBayPeninsulaBlocks = allBlocks.length - startEastCount;

    if (allBlocks.length) {
      const blockMat = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.84, metalness: 0.04 });
      buildingMats.push(blockMat); litWindows(blockMat, 0.055, 0.42, 0, 0.44); calmFromAfar(blockMat, downtowns, shade);
      if (townBuf && hasGround) buildTowns(blockMat);
      const mesh = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), blockMat, allBlocks.length);
      const o = new T.Object3D();
      const col = new T.Color();
      const sink = 0.18;
      for (let i = 0; i < allBlocks.length; i++) {
        const b = allBlocks[i];
        const g0 = Math.max(0.05, sampleElev(b.wx, b.wz));
        o.position.set(b.wx, g0 + b.h * 0.5 - sink * 0.45, b.wz);
        o.scale.set(b.w, b.h + sink, b.d);
        o.rotation.set(0, b.rot, 0);
        o.updateMatrix();
        mesh.setMatrixAt(i, o.matrix);
        mesh.setColorAt(i, col.set(b.tone));
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      mesh.geometry.setAttribute('aSeat', seats(allBlocks)); group.add(mesh);
    }

    // ---- 5. Iconic SF, Oakland, UC Berkeley & Downtown San Jose silhouettes + Bay Islands + Port of Oakland
    const heroGroup = new T.Group();
    const mLimestone = new T.MeshStandardMaterial({ color: '#e6decc', roughness: 0.84, metalness: 0.03 });
    const mBrightStone = new T.MeshStandardMaterial({ color: '#f0eadb', roughness: 0.82, metalness: 0.03 });
    const mGlass = new T.MeshStandardMaterial({ color: '#93a8b2', roughness: 0.72, metalness: 0.12 });
    const mGlassBright = new T.MeshStandardMaterial({ color: '#97adb8', roughness: 0.70, metalness: 0.14 });
    const mBronze = new T.MeshStandardMaterial({ color: '#83868a', roughness: 0.84, metalness: 0.08 });
    const mSandstone = new T.MeshStandardMaterial({ color: '#d4c4aa', roughness: 0.85, metalness: 0.03 });
    const mTerra = new T.MeshStandardMaterial({ color: '#c39c86', roughness: 0.86, metalness: 0.03 });
    const mCopper = new T.MeshStandardMaterial({ color: '#5c8f7d', roughness: 0.80, metalness: 0.08 });
    const mRed = new T.MeshStandardMaterial({ color: '#d15236', roughness: 0.80, metalness: 0.05 });
    const mCrown = new T.MeshStandardMaterial({ color: '#dde9ef', roughness: 0.64, metalness: 0.16 });
    buildingMats.push(mLimestone, mBrightStone, mGlass, mGlassBright, mBronze, mSandstone, mTerra, mCopper, mCrown);
    ownGlow.push([mRed, 0.14]);

    const addHeroBox = (lat, lon, w, h, d, rot, mat, lit = true) => {
      const [wx, wz] = latLonToWorld(lat, lon);
      const g0 = Math.max(0.06, sampleElev(wx, wz)) - 0.16;
      const m = new T.Mesh(new T.BoxGeometry(w, h + 0.16, d), mat);
      m.position.set(wx, g0 + (h + 0.16) * 0.5, wz);
      m.rotation.y = rot;
      heroGroup.add(m); if (h > 0.5) heroBoxes.push({ wx, wz, w, d, h, rot });
      if (lit) bayLightPts.push(lamp(wx, g0 + h + 0.22, wz, TALL_LIFT * h));
      return { wx, wz, g0 };
    };
    const addHeroCyl = (lat, lon, rTop, rBot, h, segs, mat, rot = 0, lit = true) => {
      const [wx, wz] = latLonToWorld(lat, lon);
      const g0 = Math.max(0.06, sampleElev(wx, wz)) - 0.16;
      const m = new T.Mesh(new T.CylinderGeometry(rTop, rBot, h + 0.16, segs), mat);
      m.position.set(wx, g0 + (h + 0.16) * 0.5, wz);
      m.rotation.y = rot;
      heroGroup.add(m); if (h > 0.5) heroBoxes.push({ wx, wz, w: rBot * 1.5, d: rBot * 1.5, h, rot });
      if (lit) bayLightPts.push(lamp(wx, g0 + h + 0.22, wz, TALL_LIFT * h));
      return { wx, wz, g0 };
    };

    // -- 5a. San Francisco Downtown & Landmarks --
    // Salesforce Tower: bright tapered glass obelisk + podium collar + crown ring + night crown glow
    {
      const sfT = addHeroCyl(37.7897, -122.3968, 0.115, 0.225, 2.58, 16, mGlassBright);
      const podium = new T.Mesh(new T.CylinderGeometry(0.232, 0.242, 0.44, 16), mGlass);
      podium.position.set(sfT.wx, sfT.g0 + 0.22, sfT.wz);
      heroGroup.add(podium);
      const crownCap = new T.Mesh(new T.CylinderGeometry(0.105, 0.122, 0.24, 16), mCrown);
      crownCap.position.set(sfT.wx, sfT.g0 + 2.58 + 0.16 - 0.12, sfT.wz);
      heroGroup.add(crownCap);
      const crownRing = new T.Mesh(new T.TorusGeometry(0.118, 0.015, 8, 20), mBrightStone);
      crownRing.rotation.x = Math.PI / 2;
      crownRing.position.set(sfT.wx, sfT.g0 + 2.58 + 0.14, sfT.wz);
      heroGroup.add(crownRing);
      const crownGlowMat = new T.MeshBasicMaterial({
        color: '#b8e8ff',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: T.AdditiveBlending,
        toneMapped: false,
      });
      crownGlowMat.visible = false;
      nightAddMats.push({ mat: crownGlowMat, k: 0.72 }); liftAbove(crownGlowMat, 0.10, TALL_LIFT);
      const crownGlow = new T.Mesh(new T.CylinderGeometry(0.118, 0.132, 0.28, 16), crownGlowMat);
      crownGlow.position.set(sfT.wx, sfT.g0 + 2.58 + 0.04, sfT.wz);
      heroGroup.add(crownGlow);
    }

    // Transamerica Pyramid: sharp 4-sided warm limestone pyramid + unmistakable side elevator/stair wings + spire
    {
      const tp = addHeroCyl(37.7952, -122.4028, 0.014, 0.235, 2.22, 4, mBrightStone, Math.PI / 4);
      const wingRot = 0.14;
      const cs = Math.cos(wingRot), sn = Math.sin(wingRot);
      for (const s of [-1, 1]) {
        const wing = new T.Mesh(new T.BoxGeometry(0.088, 1.24, 0.105), mLimestone);
        wing.position.set(tp.wx + cs * s * 0.145, tp.g0 + 0.16 + 0.62, tp.wz - sn * s * 0.145);
        wing.rotation.y = wingRot;
        heroGroup.add(wing);
      }
      const spire = new T.Mesh(new T.CylinderGeometry(0.005, 0.018, 0.24, 4), mCrown);
      spire.position.set(tp.wx, tp.g0 + 2.22 + 0.24, tp.wz);
      spire.rotation.y = Math.PI / 4;
      heroGroup.add(spire);
      bridgeBeacons.push(lamp(tp.wx, tp.g0 + 2.56, tp.wz, TALL_LIFT * 2.4));
    }

    // 555 California: dark granite stepped monolith
    {
      const c555 = addHeroBox(37.7923, -122.4038, 0.34, 1.72, 0.28, 0.14, mBronze);
      const step = new T.Mesh(new T.BoxGeometry(0.26, 0.16, 0.22), mBronze);
      step.position.set(c555.wx, c555.g0 + 1.72 + 0.22, c555.wz);
      step.rotation.y = 0.14;
      heroGroup.add(step);
    }

    // Embarcadero Center: 4 unmistakable stepped limestone/glass slabs aligned along Sacramento St
    for (const [lat, lon, h, mat] of [
      [37.7945, -122.3996, 1.22, mLimestone],
      [37.7946, -122.3982, 1.12, mSandstone],
      [37.7948, -122.3968, 1.14, mLimestone],
      [37.7950, -122.3954, 1.32, mBrightStone],
    ]) {
      addHeroBox(lat, lon, 0.13, h, 0.25, 0.14, mat);
    }

    // Supporting SF FiDi / SoMa iconic towers (181 Fremont, 101 California drum, Millennium, One Rincon)
    {
      const f181 = addHeroBox(37.7896, -122.3954, 0.20, 1.74, 0.20, 0.14, mGlass);
      const f181Spire = new T.Mesh(new T.CylinderGeometry(0.004, 0.014, 0.42, 6), mCrown);
      f181Spire.position.set(f181.wx, f181.g0 + 1.74 + 0.34, f181.wz);
      heroGroup.add(f181Spire);
      addHeroCyl(37.7929, -122.3980, 0.15, 0.15, 1.48, 16, mGlassBright);        // 101 California
      addHeroBox(37.7905, -122.4015, 0.28, 1.38, 0.24, 0.14, mGlass);            // FiDi core
      addHeroBox(37.7904, -122.3962, 0.22, 1.56, 0.20, 0.14, mGlassBright);      // Millennium Tower
      addHeroBox(37.7862, -122.3924, 0.24, 1.34, 0.22, 0.14, mSandstone);        // One Rincon Hill
      addHeroBox(37.7868, -122.3985, 0.28, 1.24, 0.24, 0.14, mLimestone);        // SoMa core
    }

    // Coit Tower: fluted Art Deco pale limestone cylinder + base plinth + observation lantern
    {
      const coit = addHeroCyl(37.8024, -122.4058, 0.052, 0.068, 0.62, 12, mBrightStone);
      const base = new T.Mesh(new T.BoxGeometry(0.18, 0.14, 0.18), mLimestone);
      base.position.set(coit.wx, coit.g0 + 0.20, coit.wz);
      heroGroup.add(base);
      const lantern = new T.Mesh(new T.CylinderGeometry(0.042, 0.046, 0.10, 12), mCrown);
      lantern.position.set(coit.wx, coit.g0 + 0.62 + 0.18, coit.wz);
      heroGroup.add(lantern);
    }

    // Sutro Tower: unmistakable red-and-white hourglass tripod + 2 triangular platforms + 3 antenna masts
    {
      const [wx, wz] = latLonToWorld(37.7552, -122.4528);
      const g0 = Math.max(0.06, sampleElev(wx, wz)) - 0.10;
      const sg = new T.Group();
      sg.position.set(wx, g0, wz);
      const H = 1.66;
      const yW = H * 0.56;
      const r0 = 0.17, rW = 0.072, rT = 0.105;
      const addStrut = (pA, pB, rad, mat) => {
        const len = pA.distanceTo(pB);
        const cyl = new T.Mesh(new T.CylinderGeometry(rad, rad, len, 6), mat);
        cyl.position.copy(pA).lerp(pB, 0.5);
        cyl.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), pB.clone().sub(pA).normalize());
        sg.add(cyl);
      };
      const basePts = [], waistPts = [], topPts = [];
      for (let i = 0; i < 3; i++) {
        const a = (i * 2 * Math.PI) / 3 + 0.35;
        const p0 = new T.Vector3(Math.cos(a) * r0, 0, Math.sin(a) * r0);
        const pM1 = new T.Vector3(Math.cos(a) * ((r0 + rW) * 0.5), yW * 0.5, Math.sin(a) * ((r0 + rW) * 0.5));
        const pW = new T.Vector3(Math.cos(a) * rW, yW, Math.sin(a) * rW);
        const pM2 = new T.Vector3(Math.cos(a) * ((rW + rT) * 0.5), (yW + H) * 0.5, Math.sin(a) * ((rW + rT) * 0.5));
        const pT = new T.Vector3(Math.cos(a) * rT, H, Math.sin(a) * rT);
        basePts.push(p0); waistPts.push(pW); topPts.push(pT);
        // Alternating red-and-white banded legs
        addStrut(p0, pM1, 0.022, mRed);
        addStrut(pM1, pW, 0.020, mBrightStone);
        addStrut(pW, pM2, 0.019, mRed);
        addStrut(pM2, pT, 0.018, mBrightStone);
        // Vertical red-and-white antenna mast rising above each corner
        const mastMid = pT.clone().add(new T.Vector3(0, 0.22, 0));
        const mastTop = pT.clone().add(new T.Vector3(0, 0.44, 0));
        addStrut(pT, mastMid, 0.011, mRed);
        addStrut(mastMid, mastTop, 0.008, mBrightStone);
        bridgeBeacons.push(new T.Vector3(wx + mastTop.x, g0 + mastTop.y + 0.04, wz + mastTop.z));
      }
      // Two triangular horizontal truss collars (waist + upper platform)
      for (let i = 0; i < 3; i++) {
        const j = (i + 1) % 3;
        addStrut(waistPts[i], waistPts[j], 0.018, mBrightStone);
        addStrut(topPts[i], topPts[j], 0.020, mRed);
      }
      heroGroup.add(sg);
    }

    // -- 5b. Oakland Downtown / Uptown Hero Silhouettes --
    // Ordway Building: tall bright limestone tower with dark crown band
    {
      const ord = addHeroBox(37.8086, -122.2642, 0.30, 1.56, 0.24, 0.25, mBrightStone);
      const cap = new T.Mesh(new T.BoxGeometry(0.305, 0.12, 0.245), mBronze);
      cap.position.set(ord.wx, ord.g0 + 1.56 + 0.08, ord.wz);
      cap.rotation.y = 0.25;
      heroGroup.add(cap);
    }

    // Curved Kaiser Center: 3-segment warm sandstone crescent arc overlooking Lake Merritt
    {
      const [kx, kz] = latLonToWorld(37.8098, -122.2618);
      const kg0 = Math.max(0.06, sampleElev(kx, kz)) - 0.16;
      const kg = new T.Group();
      kg.position.set(kx, kg0, kz);
      kg.rotation.y = 0.42;
      const arcR = 0.62;
      for (const a of [-0.38, 0, 0.38]) {
        const seg = new T.Mesh(new T.BoxGeometry(0.25, 1.12 + 0.16, 0.17), mSandstone);
        seg.position.set(Math.sin(a) * arcR, (1.12 + 0.16) * 0.5, (Math.cos(a) - 1) * arcR);
        seg.rotation.y = -a;
        kg.add(seg);
        const trim = new T.Mesh(new T.BoxGeometry(0.255, 0.08, 0.175), mBronze);
        trim.position.set(Math.sin(a) * arcR, 1.12 + 0.12, (Math.cos(a) - 1) * arcR);
        trim.rotation.y = -a;
        kg.add(trim);
      }
      heroGroup.add(kg);
      bayLightPts.push(new T.Vector3(kx, kg0 + 1.32, kz));
    }

    // Tribune Tower: warm sandstone tower + unmistakable oxidized copper-green pyramidal spire
    {
      const trib = addHeroBox(37.8035, -122.2712, 0.23, 0.98, 0.23, 0.36, mSandstone);
      const tribNeck = new T.Mesh(new T.BoxGeometry(0.15, 0.20, 0.15), mLimestone);
      tribNeck.position.set(trib.wx, trib.g0 + 0.98 + 0.22, trib.wz);
      tribNeck.rotation.y = 0.36;
      heroGroup.add(tribNeck);
      const tribTop = new T.Mesh(new T.CylinderGeometry(0.015, 0.10, 0.56, 4).rotateY(Math.PI / 4), mCopper);
      tribTop.position.set(trib.wx, trib.g0 + 0.98 + 0.30 + 0.28, trib.wz);
      heroGroup.add(tribTop);
      bridgeBeacons.push(lamp(trib.wx, trib.g0 + 1.88, trib.wz, TALL_LIFT * 1.75));
    }

    // Twin Federal Towers (Ronald V. Dellums) + elevated connecting skybridge
    {
      const fedN = addHeroBox(37.8049, -122.2749, 0.22, 1.30, 0.21, 0.36, mGlass);
      const fedS = addHeroBox(37.8039, -122.2734, 0.22, 1.30, 0.21, 0.36, mGlass);
      const dx = fedS.wx - fedN.wx, dz = fedS.wz - fedN.wz;
      const span = Math.hypot(dx, dz);
      const sky = new T.Mesh(new T.BoxGeometry(0.09, 0.11, span), mGlassBright);
      sky.position.set((fedN.wx + fedS.wx) * 0.5, Math.max(fedN.g0, fedS.g0) + 0.92, (fedN.wz + fedS.wz) * 0.5);
      sky.rotation.y = Math.atan2(dx, dz);
      heroGroup.add(sky);
    }

    // 1111 Broadway (dark bronze/granite terraced tower) + City Center
    {
      const b1111 = addHeroBox(37.8032, -122.2730, 0.28, 1.34, 0.24, 0.36, mBronze);
      const b1111Top = new T.Mesh(new T.BoxGeometry(0.20, 0.18, 0.18), mGlassBright);
      b1111Top.position.set(b1111.wx, b1111.g0 + 1.34 + 0.20, b1111.wz);
      b1111Top.rotation.y = 0.36;
      heroGroup.add(b1111Top);
      addHeroBox(37.8058, -122.2716, 0.26, 1.18, 0.22, 0.36, mLimestone);        // City Center
      addHeroBox(37.8080, -122.2672, 0.24, 1.06, 0.22, 0.30, mGlassBright);      // Uptown / 1999 Harrison
    }

    // -- 5c. UC Berkeley Campanile (Sather Tower) + Campus Quads + Downtown Berkeley --
    {
      const camp = addHeroBox(37.8721, -122.2578, 0.135, 1.04, 0.135, 0.18, mBrightStone);
      const belfry = new T.Mesh(new T.BoxGeometry(0.115, 0.14, 0.115), mGlassBright);
      belfry.position.set(camp.wx, camp.g0 + 1.04 + 0.18, camp.wz);
      belfry.rotation.y = 0.18;
      heroGroup.add(belfry);
      const campCap = new T.Mesh(new T.CylinderGeometry(0.01, 0.082, 0.30, 4).rotateY(Math.PI / 4), mBrightStone);
      campCap.position.set(camp.wx, camp.g0 + 1.04 + 0.24 + 0.15, camp.wz);
      heroGroup.add(campCap);
      bridgeBeacons.push(new T.Vector3(camp.wx, camp.g0 + 1.56, camp.wz));

      // Surrounding UC Berkeley academic quads (limestone walls + terracotta roof caps)
      const addQuad = (lat, lon, w, h, d, rot) => {
        const q = addHeroBox(lat, lon, w, h, d, rot, mLimestone, false);
        const roof = new T.Mesh(new T.BoxGeometry(w * 0.94, 0.045, d * 0.94), mTerra);
        roof.position.set(q.wx, q.g0 + h + 0.18, q.wz);
        roof.rotation.y = rot;
        heroGroup.add(roof);
      };
      addQuad(37.8722, -122.2596, 0.26, 0.28, 0.19, 0.18); // Doe Memorial Library
      addQuad(37.8711, -122.2591, 0.22, 0.25, 0.16, 0.18); // Wheeler Hall
      addQuad(37.8716, -122.2623, 0.30, 0.28, 0.20, 0.18); // Valley Life Sciences Building
      addQuad(37.8742, -122.2574, 0.26, 0.26, 0.18, 0.18); // Hearst Mining / Engineering Quad
      addQuad(37.8732, -122.2554, 0.22, 0.24, 0.18, 0.18); // Evans / East Campus
      // California Memorial Stadium bowl
      addHeroCyl(37.8710, -122.2508, 0.24, 0.26, 0.22, 16, mSandstone, 0.18, false);

      // Downtown Berkeley mid-rise core
      addHeroBox(37.8703, -122.2682, 0.24, 0.72, 0.20, 0.20, mSandstone);
      addHeroBox(37.8686, -122.2672, 0.22, 0.66, 0.18, 0.20, mGlass);
      addHeroBox(37.8718, -122.2676, 0.22, 0.60, 0.18, 0.20, mBronze);
    }

    // -- 5d. Downtown San Jose: the real towers of 41 m or more in the same stone, glass and bronze as Oakland's, one mesh per material --
    {
      const towers = sjReal.filter((b) => b.h >= 0.6), mats = [mGlassBright, mLimestone, mBronze], geo = new T.BoxGeometry(1, 1, 1), o = new T.Object3D();
      mats.forEach((mat, k) => {
        const own = towers.filter((b, i) => i % 3 === k), mesh = new T.InstancedMesh(geo.clone().setAttribute('aSeat', seats(own)), mat, own.length);
        own.forEach((b, i) => {
          o.position.set(b.wx, Math.max(0.05, sampleElev(b.wx, b.wz)) + b.h * 0.5 - 0.081, b.wz); o.scale.set(b.w, b.h + 0.18, b.d); o.rotation.set(0, b.rot, 0); o.updateMatrix();
          mesh.setMatrixAt(i, o.matrix); heroBoxes.push(b);
        });
        heroGroup.add(mesh);
      });
    }

    // -- 5e. Iconic Central Bay Islands (Yerba Buena + Treasure Island, Alcatraz, Angel Island) --
    {
      const mIslandRock = new T.MeshStandardMaterial({ color: '#7d786d', roughness: 0.94, metalness: 0.02 });
      const mIslandWood = new T.MeshStandardMaterial({ color: '#4c6b46', roughness: 0.93, metalness: 0.02 });
      const mIslandWoodLight = new T.MeshStandardMaterial({ color: '#5c7d53', roughness: 0.93, metalness: 0.02 });
      const mIslandWoodDark = new T.MeshStandardMaterial({ color: '#3f5c3b', roughness: 0.94, metalness: 0.02 });
      const mIslandFlat = new T.MeshStandardMaterial({ color: '#b4afa0', roughness: 0.90, metalness: 0.02 });

      ownGlow.push(...[mIslandRock, mIslandWood, mIslandWoodLight, mIslandWoodDark, mIslandFlat].map((q) => [q, 0.16]));
      const addMound = (lat, lon, rx, h, rz, rot, mat, baseY = 0.02) => {
        const [wx, wz] = latLonToWorld(lat, lon);
        const geo = new T.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.56);
        const m = new T.Mesh(geo, mat);
        m.scale.set(rx, h, rz);
        m.position.set(wx, baseY, wz);
        m.rotation.y = rot;
        heroGroup.add(m);
        return { wx, wz };
      };

      if (!islands) {
      // Yerba Buena Island ([37.810, -122.366]) rising green under the Bay Bridge + flat Treasure Island north
      addMound(37.8100, -122.3660, 0.84, 0.30, 0.68, 0.25, mIslandRock, 0.0);
      addMound(37.8096, -122.3664, 0.72, 0.78, 0.56, 0.25, mIslandWood, 0.04);
      addMound(37.8116, -122.3652, 0.56, 0.58, 0.44, 0.15, mIslandWoodLight, 0.04);
      // Treasure Island low flat pad just north of Yerba Buena
      {
        const [tx, tz] = latLonToWorld(37.8232, -122.3705);
        const ti = new T.Mesh(new T.BoxGeometry(0.92, 0.24, 1.32), mIslandFlat);
        ti.position.set(tx, 0.08, tz);
        ti.rotation.y = -0.18;
        heroGroup.add(ti);
        const tiPark = new T.Mesh(new T.BoxGeometry(0.56, 0.05, 0.82), mIslandWoodLight);
        tiPark.position.set(tx, 0.21, tz);
        tiPark.rotation.y = -0.18;
        heroGroup.add(tiPark);
      }
      }

      // Alcatraz Island ([37.8270, -122.4230]): rocky mound + pale cellhouse + lighthouse + water tower
      {
        const alc = addMound(37.8270, -122.4230, 0.44, 0.32, 0.21, 0.52, mIslandRock, 0.0);
        addMound(37.8270, -122.4230, 0.35, 0.36, 0.15, 0.52, mIslandWoodLight, 0.02);
        const cellhouse = new T.Mesh(new T.BoxGeometry(0.24, 0.13, 0.085), mBrightStone);
        cellhouse.position.set(alc.wx, 0.39, alc.wz);
        cellhouse.rotation.y = 0.52;
        heroGroup.add(cellhouse);
        const lh = new T.Mesh(new T.CylinderGeometry(0.017, 0.026, 0.28, 10), mBrightStone);
        lh.position.set(alc.wx + 0.09, 0.49, alc.wz + 0.04);
        heroGroup.add(lh);
        const wt = new T.Mesh(new T.CylinderGeometry(0.024, 0.024, 0.13, 8), mSandstone);
        wt.position.set(alc.wx - 0.13, 0.40, alc.wz - 0.06);
        heroGroup.add(wt);
        bridgeBeacons.push(new T.Vector3(alc.wx + 0.09, 0.66, alc.wz + 0.04));
      }

      // Angel Island: rounded stand-ins, only if the real shapes did not load
      if (!islands) {
      addMound(37.8610, -122.4320, 1.24, 0.28, 1.08, 0.15, mIslandRock, 0.0);
      addMound(37.8610, -122.4320, 1.06, 0.90, 0.92, 0.15, mIslandWood, 0.04);
      addMound(37.8602, -122.4248, 0.64, 0.62, 0.56, 0.40, mIslandWoodLight, 0.04);
      addMound(37.8652, -122.4372, 0.62, 0.56, 0.52, -0.20, mIslandWoodDark, 0.04);
      } else buildIslands(islands);
    }

    // -- 5f. Port of Oakland container stacks + 8 gantry cranes --
    const rPort = makeRng(37812);
    const boxTones = ['#b98470', '#8a9da6', '#cfc2aa', '#7d9a8c', '#ab7a68', '#dbd2be'];
    const yardSpecs = [
      { lat: 37.8135, lon: -122.3075, rows: 3, cols: 5, stepX: 0.26, stepY: 0.15, rot: 0.68 },
      { lat: 37.8045, lon: -122.3135, rows: 3, cols: 4, stepX: 0.26, stepY: 0.15, rot: 0.05 },
      { lat: 37.7985, lon: -122.3025, rows: 3, cols: 5, stepX: 0.28, stepY: 0.14, rot: -0.10 },
    ];
    const stacks = [];
    for (const ys of yardSpecs) {
      const [cx, cz] = latLonToWorld(ys.lat, ys.lon);
      const cs = Math.cos(ys.rot), sn = Math.sin(ys.rot);
      for (const u of [-0.5, 0, 0.5]) for (const v of [-0.7, 0.7]) {
        const lx = u * ys.cols * ys.stepX, lz = v * ys.rows * ys.stepY, x = cx + lx * cs - lz * sn, z = cz + lx * sn + lz * cs;
        yardLights.push(new T.Vector3(x, Math.max(0.06, sampleElev(x, z)) + 0.30, z));
      }
      for (let ri = 0; ri < ys.rows; ri++) {
        for (let ci = 0; ci < ys.cols; ci++) {
          if (rPort() < 0.16) continue;
          const lx = (ci - (ys.cols - 1) / 2) * ys.stepX;
          const lz = (ri - (ys.rows - 1) / 2) * ys.stepY;
          stacks.push({
            wx: cx + lx * cs - lz * sn,
            wz: cz + lx * sn + lz * cs,
            l: 0.20 + rPort() * 0.08,
            w: 0.075 + rPort() * 0.03,
            h: 0.08 + rPort() * 0.06,
            rot: ys.rot,
            tone: boxTones[Math.floor(rPort() * boxTones.length)],
          });
        }
      }
    }
    if (stacks.length) {
      const smat = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.88, metalness: 0.03 });
      ownGlow.push([smat, 0.15, '#c98f58']);
      const smesh = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), smat, stacks.length);
      const o = new T.Object3D();
      const col = new T.Color();
      stacks.forEach((b, i) => {
        const g0 = Math.max(0.06, sampleElev(b.wx, b.wz));
        o.position.set(b.wx, g0 + b.h * 0.5, b.wz);
        o.scale.set(b.l, b.h + 0.08, b.w);
        o.rotation.set(0, b.rot, 0);
        o.updateMatrix();
        smesh.setMatrixAt(i, o.matrix);
        smesh.setColorAt(i, col.set(b.tone));
      });
      smesh.instanceMatrix.needsUpdate = true;
      if (smesh.instanceColor) smesh.instanceColor.needsUpdate = true;
      heroGroup.add(smesh);
    }
    const craneSlate = new T.MeshStandardMaterial({ color: '#6b8290', roughness: 0.84, metalness: 0.06 });
    const craneTerra = new T.MeshStandardMaterial({ color: '#b5826e', roughness: 0.84, metalness: 0.05 });
    ownGlow.push([craneSlate, 0.22], [craneTerra, 0.22]);
    const CRANES = [
      [37.8168, -122.3128, -0.78, -0.62, true],
      [37.8148, -122.3148, -0.78, -0.62, false],
      [37.8126, -122.3168, -0.78, -0.62, true],
      [37.8104, -122.3186, -0.78, -0.62, false],
      [37.8034, -122.3220, -1.0, 0.0, true],
      [37.7974, -122.3165, -0.25, 0.97, false],
      [37.7964, -122.3082, -0.22, 0.98, true],
      [37.7955, -122.2990, -0.18, 0.98, false],
    ];
    const unitBox = new T.BoxGeometry(1, 1, 1);
    for (const [lat, lon, dx, dz, terra] of CRANES) {
      const [wx, wz] = latLonToWorld(lat, lon);
      const g0 = Math.max(0.06, sampleElev(wx, wz));
      const cg = new T.Group();
      cg.position.set(wx, g0, wz);
      cg.rotation.y = Math.atan2(-dz, dx);
      const fm = terra ? craneTerra : craneSlate;
      const am = terra ? craneSlate : craneTerra;
      const H = 0.44;
      for (const sx of [-0.055, 0.055]) for (const sz of [-0.065, 0.065]) {
        const leg = new T.Mesh(unitBox, fm);
        leg.scale.set(0.022, H + 0.08, 0.022);
        leg.position.set(sx, (H - 0.08) * 0.5, sz);
        cg.add(leg);
      }
      const boom = new T.Mesh(unitBox, am);
      boom.scale.set(0.46, 0.028, 0.036);
      boom.position.set(0.08, H * 0.72, 0);
      cg.add(boom);
      heroGroup.add(cg);
    }
    // a landmark's parts share the lowest seat found under any of them, so it rises onto its block in one piece
    heroGroup.updateMatrixWorld(true);
    const parts = heroGroup.children.filter((q) => !q.isInstancedMesh), low = parts.map((q) => seat(q.position.x, q.position.z)[0]);
    parts.forEach((q, i) => {
      const s = Math.min(...low.filter((_, k) => Math.hypot(parts[k].position.x - q.position.x, parts[k].position.z - q.position.z) < 0.17));
      if (s > 0) q.traverse((m) => { if (m.isMesh) m.geometry.setAttribute('aSeat', new T.BufferAttribute(new Float32Array(m.geometry.attributes.position.count * 2).fill(s), 2)); });
    });
    group.add(heroGroup);
    addShadows([...heroBoxes, ...allBlocks.filter((b) => b.h > 0.26)]);

    // ---- 6. All 6 Grounded Bay Bridges (exact WGS84 coordinates seated into California terrain)
    const bridges = new T.Group();
    const deckMat = new T.MeshStandardMaterial({ color: '#dfd6c4', roughness: 0.86, metalness: 0.04 });
    const pierMat = new T.MeshStandardMaterial({ color: '#c7bca8', roughness: 0.90, metalness: 0.02 });
    const towerMat = new T.MeshStandardMaterial({ color: '#d7cebb', roughness: 0.86, metalness: 0.05 });
    const cableMat = new T.MeshStandardMaterial({ color: '#c5bba8', roughness: 0.84, metalness: 0.06 });
    // Golden Gate International Orange (#d15236)
    const ggMat = new T.MeshStandardMaterial({ color: '#c9543b', roughness: 0.78, metalness: 0.06 });
    const ggCableMat = new T.MeshStandardMaterial({ color: '#c08270', roughness: 0.80, metalness: 0.06 });
    // Bay Bridge bright warm silver (#e8e1d3)
    const bbDeckMat = new T.MeshStandardMaterial({ color: '#e8e1d3', roughness: 0.80, metalness: 0.08 });
    const bbTowerMat = new T.MeshStandardMaterial({ color: '#efe9dc', roughness: 0.78, metalness: 0.10 });
    const bbPierMat = new T.MeshStandardMaterial({ color: '#d6cec0', roughness: 0.86, metalness: 0.04 });
    const bbCableMat = new T.MeshStandardMaterial({ color: '#e0d8c8', roughness: 0.78, metalness: 0.10 });

    const ggDeckMat = new T.MeshStandardMaterial({ color: '#c2a08c', roughness: 0.82, metalness: 0.04 });
    // after dark the decks carry lamplight and the structure falls back into shadow
    ownGlow.push([ggMat, 0.30], [ggCableMat, 0.16], ...[deckMat, bbDeckMat, ggDeckMat].map((q) => [q, 0.62, '#e39a4c']),
      ...[pierMat, cableMat, bbPierMat, bbCableMat].map((q) => [q, 0.05, '#c98f58']), ...[towerMat, bbTowerMat].map((q) => [q, 0.17, '#e0a868']));
    liftAbove(ggMat, 0.24); liftAbove(ggCableMat, 0.27); liftAbove(bbTowerMat, 0.30); liftAbove(bbCableMat, 0.33);
    const pierBase = -0.35;
    const to3 = (ll, y) => { const [wx, wz] = latLonToWorld(ll[0], ll[1]); return new T.Vector3(wx, y, wz); };
    const groundY = (ll) => { const [wx, wz] = latLonToWorld(ll[0], ll[1]); return Math.max(0.08, sampleElev(wx, wz)); };
    const lerpLL = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

    const addAbutment = (pt, yaw, deckW, mat = pierMat) => {
      const h = Math.max(0.20, pt.y - pierBase + 0.06);
      const ab = new T.Mesh(new T.BoxGeometry(deckW * 1.45, h, 0.22), mat);
      ab.position.set(pt.x, pierBase + h * 0.5, pt.z);
      ab.rotation.y = yaw;
      bridges.add(ab);
    };

    const addRibbon = (pts, deckW, deckH, pierStep, mat = deckMat, pMat = pierMat) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const A = pts[i], B = pts[i + 1], len = A.distanceTo(B);
        const deck = new T.Mesh(new T.BoxGeometry(deckW, deckH, len + 0.04), mat);
        deck.position.copy(A).lerp(B, 0.5);
        deck.lookAt(B);
        bridges.add(deck);
        const yaw = Math.atan2(B.x - A.x, B.z - A.z);
        if (i === 0) addAbutment(A, yaw, deckW, pMat);
        if (i === pts.length - 2) addAbutment(B, yaw, deckW, pMat);
        const n = Math.max(2, Math.round(len / pierStep));
        for (let q = 1; q < n; q++) {
          const p = A.clone().lerp(B, q / n);
          const ph = Math.max(0.10, p.y - pierBase - deckH * 0.3);
          const pier = new T.Mesh(new T.BoxGeometry(deckW * 0.65, ph, 0.07), pMat);
          pier.position.set(p.x, pierBase + ph * 0.5, p.z);
          pier.rotation.y = yaw;
          bridges.add(pier);
          bridgeDeckLights.push(new T.Vector3(p.x, p.y + deckH + 0.05, p.z));
        }
      }
    };

    const addPortal = (at, yaw, deckW, topY, legW = 0.055, mat = towerMat, struts = [0.62, 0.94], xBrace = false, lift = 0) => {
      const side = new T.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
      const halfSpan = deckW * 0.60;
      const h = topY - pierBase;
      for (const s of [-1, 1]) {
        const leg = new T.Mesh(new T.BoxGeometry(legW, h, legW * 1.15), mat);
        leg.position.set(at.x + side.x * s * halfSpan, pierBase + h * 0.5, at.z + side.z * s * halfSpan);
        leg.rotation.y = yaw;
        bridges.add(leg);
      }
      const ys = struts.map((f) => at.y + (topY - at.y) * f);
      for (const sy of ys) {
        const beam = new T.Mesh(new T.BoxGeometry(halfSpan * 2 + legW, legW * 0.72, legW * 0.85), mat);
        beam.position.set(at.x, sy, at.z);
        beam.rotation.y = yaw;
        bridges.add(beam);
      }
      if (xBrace && ys.length >= 2) {
        for (let k = 0; k < ys.length - 1; k++) {
          const y0 = ys[k], y1 = ys[k + 1];
          for (const dir of [-1, 1]) {
            const pA = new T.Vector3(at.x - side.x * dir * halfSpan, y0, at.z - side.z * dir * halfSpan);
            const pB = new T.Vector3(at.x + side.x * dir * halfSpan, y1, at.z + side.z * dir * halfSpan);
            const len = pA.distanceTo(pB);
            const bar = new T.Mesh(new T.BoxGeometry(legW * 0.36, len, legW * 0.36), mat);
            bar.position.copy(pA).lerp(pB, 0.5);
            bar.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), pB.clone().sub(pA).normalize());
            bridges.add(bar);
          }
        }
      }
      bridgeBeacons.push(lamp(at.x, topY + 0.05, at.z, lift * (topY - at.y)));
    };

    const addCables = (anchors, yaw, deckW, mat = cableMat, opts = {}) => {
      const { radius = 0.017, deckY = 0.72, suspenders = false, midDropFactor = 0.68 } = opts;
      const side = new T.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
      const sag = (p, q, drop, n = 10) => Array.from({ length: n + 1 }, (_, i) => {
        const u = i / n;
        return p.clone().lerp(q, u).add(new T.Vector3(0, -4 * drop * u * (1 - u), 0));
      });
      for (const s of [-1, 1]) {
        const off = side.clone().multiplyScalar(s * deckW * 0.58);
        const curvePts = [];
        for (let i = 0; i < anchors.length - 1; i++) {
          const p = anchors[i].clone().add(off), q = anchors[i + 1].clone().add(off);
          const midSpan = i === 1 && anchors.length === 4;
          const drop = midSpan
            ? (Math.max(p.y, q.y) - deckY) * midDropFactor
            : Math.max(0.06, Math.abs(p.y - q.y) * 0.16);
          const seg = sag(p, q, drop, midSpan ? 12 : 8);
          if (suspenders) {
            for (let k = 2; k < seg.length - 1; k += 2) {
              const cp = seg[k];
              const hHang = cp.y - deckY;
              if (hHang > 0.08) {
                const hanger = new T.Mesh(new T.BoxGeometry(0.011, hHang, 0.011), mat);
                hanger.position.set(cp.x, deckY + hHang * 0.5, cp.z);
                bridges.add(hanger);
              }
            }
          }
          curvePts.push(...(i ? seg.slice(1) : seg));
        }
        const tube = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(curvePts), 40, radius, 6), mat);
        bridges.add(tube);
      }
    };

    // Deck lines follow the OpenStreetMap roadway, and sit low enough that the model covers its painted road.
    // 1. Golden Gate Bridge: two clear towers at their real places, one deck, two fine cables
    {
      const DY = 0.24, TOP = 0.90;
      const gS0 = [37.8066, -122.4748], gS = [37.8094, -122.4773], gN = [37.8288, -122.4797], gN0 = [37.8322, -122.4806];
      const GS0 = to3(gS0, groundY(gS0)), GS = to3(gS, DY), GN = to3(gN, DY), GN0 = to3(gN0, groundY(gN0));
      const t1 = to3([37.8141, -122.4778], DY), t2 = to3([37.8256, -122.4793], DY);
      addRibbon([GS0, GS, GN, GN0], 0.24, 0.060, 9, ggDeckMat, ggCableMat);
      const yaw = Math.atan2(GN.x - GS.x, GN.z - GS.z);
      for (const t of [t1, t2]) addPortal(t, yaw, 0.22, TOP, 0.085, ggMat, [0.45, 0.93], false, BRIDGE_LIFT);
      addCables([GS.clone().setY(DY + 0.03), t1.clone().setY(TOP - 0.02), t2.clone().setY(TOP - 0.02), GN.clone().setY(DY + 0.03)],
        yaw, 0.22, ggCableMat, { radius: 0.008, deckY: DY, midDropFactor: 0.86 });
    }

    // 2. SF-Oakland Bay Bridge: west double suspension, Yerba Buena, east span with its single spire
    {
      const DY = 0.30, TOP = 0.88;
      const bW0 = [37.7820, -122.3966], bW = [37.7864, -122.3905], bY = [37.8081, -122.3673], bY2 = [37.8142, -122.3606], bM = [37.8222, -122.3278], bE = [37.8248, -122.3121], bE0 = [37.8246, -122.3035];
      const BW0 = to3(bW0, groundY(bW0)), BW = to3(bW, DY), BY = to3(bY, DY), BY2 = to3(bY2, DY), BM = to3(bM, 0.26), BE = to3(bE, 0.22), BE0 = to3(bE0, groundY(bE0));
      addRibbon([BW0, BW, BY, BY2, BM, BE, BE0], 0.19, 0.055, 0.85, bbDeckMat, bbPierMat);
      const wYaw = Math.atan2(BY.x - BW.x, BY.z - BW.z), wMid = BW.clone().lerp(BY, 0.50), anchH = wMid.y - pierBase + 0.12;
      const anch = new T.Mesh(new T.BoxGeometry(0.26, anchH, 0.28), bbPierMat);
      anch.position.set(wMid.x, pierBase + anchH * 0.5, wMid.z);
      anch.rotation.y = wYaw;
      bridges.add(anch);
      const [wt1, wt2, wt3, wt4] = [0.13, 0.37, 0.63, 0.87].map((u) => BW.clone().lerp(BY, u));
      for (const wt of [wt1, wt2, wt3, wt4]) addPortal(wt, wYaw, 0.19, TOP, 0.066, bbTowerMat, [0.40, 0.92], false, BRIDGE_LIFT);
      const cable = { radius: 0.010, deckY: DY, midDropFactor: 0.80 };
      addCables([BW.clone().setY(DY + 0.03), wt1.clone().setY(TOP - 0.02), wt2.clone().setY(TOP - 0.02), wMid.clone().setY(DY + 0.03)], wYaw, 0.19, bbCableMat, cable);
      addCables([wMid.clone().setY(DY + 0.03), wt3.clone().setY(TOP - 0.02), wt4.clone().setY(TOP - 0.02), BY.clone().setY(DY + 0.03)], wYaw, 0.19, bbCableMat, cable);

      const eYaw = Math.atan2(BM.x - BY2.x, BM.z - BY2.z), sasAt = BY2.clone().lerp(BM, 0.22), sasTopY = 1.16, sasH = sasTopY - pierBase;
      const sasShaft = new T.Mesh(new T.CylinderGeometry(0.030, 0.066, sasH, 8), bbTowerMat);
      sasShaft.position.set(sasAt.x, pierBase + sasH * 0.5, sasAt.z);
      bridges.add(sasShaft);
      bridgeBeacons.push(lamp(sasAt.x, sasTopY + 0.05, sasAt.z, BRIDGE_LIFT * (sasTopY - DY)));
      addCables([BY2.clone().lerp(BM, 0.08).setY(DY + 0.03), sasAt.clone().setY(sasTopY - 0.03), BY2.clone().lerp(BM, 0.42).setY(DY + 0.02)], eYaw, 0.19, bbCableMat, { radius: 0.010, deckY: DY });
    }

    // 3. Richmond-San Rafael Bridge
    {
      const aLand = [37.9448, -122.4840], aShore = [37.9422, -122.4795], b = [37.9326, -122.4063], cLand = [37.9322, -122.3990];
      const pts = [
        to3(aLand, groundY(aLand)), to3(aShore, 0.26), to3(lerpLL([37.9372, -122.4695], b, 0.18), 0.40),
        to3(lerpLL([37.9372, -122.4695], b, 0.45), 0.30), to3(lerpLL([37.9372, -122.4695], b, 0.70), 0.38),
        to3(b, 0.24), to3(cLand, groundY(cLand)),
      ];
      addRibbon(pts, 0.17, 0.050, 0.80);
      const yaw = Math.atan2(pts[5].x - pts[1].x, pts[5].z - pts[1].z);
      addPortal(pts[2], yaw, 0.17, 0.62, 0.048);
      addPortal(pts[4], yaw, 0.17, 0.60, 0.048);
    }

    // 4. San Mateo-Hayward Bridge: the high rise by the west shore, then the long low trestle
    {
      const aLand = [37.5675, -122.2690], aShore = [37.5729, -122.2631], b = [37.5844, -122.2508], cShore = [37.6167, -122.1557], cLand = [37.6190, -122.1483];
      addRibbon([
        to3(aLand, groundY(aLand)), to3(aShore, 0.24), to3(lerpLL(aShore, b, 0.60), 0.42),
        to3(b, 0.40), to3(lerpLL(b, cShore, 0.16), 0.24), to3(cShore, 0.22), to3(cLand, groundY(cLand)),
      ], 0.17, 0.050, 0.95);
    }

    // 5. Dumbarton Bridge
    {
      const aLand = [37.4954, -122.1326], a = [37.4980, -122.1301], b = [37.5069, -122.1172], c = [37.5141, -122.1084], cLand = [37.5223, -122.1024];
      addRibbon([to3(aLand, groundY(aLand)), to3(a, 0.24), to3(lerpLL(a, b, 0.65), 0.38), to3(b, 0.36), to3(c, 0.24), to3(cLand, groundY(cLand))], 0.16, 0.050, 0.85);
    }

    // 6. Carquinez Bridge
    {
      const aLand = [38.0522, -122.2280], a = [38.0562, -122.2257], b = [38.0655, -122.2256], bLand = [38.0677, -122.2260];
      const AL = to3(aLand, groundY(aLand)), A = to3(a, 0.40), B = to3(b, 0.40), BL = to3(bLand, groundY(bLand));
      addRibbon([AL, A, B, BL], 0.16, 0.050, 0.65);
      const yaw = Math.atan2(B.x - A.x, B.z - A.z);
      addPortal(A.clone().lerp(B, 0.22), yaw, 0.16, 0.80, 0.048);
      addPortal(A.clone().lerp(B, 0.78), yaw, 0.16, 0.80, 0.048);
    }

    group.add(bridges);
    metrics.bridges = 6;

    // ---- 7. Synchronized Night Lights (bridge decks, aviation beacons, SF/Oakland/Berkeley/San Jose street sparkle)
    const addPoints = (pts, radius, color, k) => {
      if (!pts.length) return;
      const mat = new T.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: T.AdditiveBlending,
        toneMapped: false,
      });
      mat.visible = false;
      // lamps shrink as you come closer, so they stay points of light instead of turning into balls
      mat.onBeforeCompile = (s) => {
        s.uniforms.uLamp = lampScale; s.uniforms.uWide = wideView;
        s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uLamp, uWide; attribute float lift;').replace('#include <begin_vertex>', 'vec3 transformed = position * uLamp; transformed.y += lift * uWide;');
      };
      nightAddMats.push({ mat, k });
      const mesh = new T.InstancedMesh(new T.SphereGeometry(radius, 6, 4), mat, pts.length);
      mesh.geometry.setAttribute('lift', new T.InstancedBufferAttribute(Float32Array.from(pts, (p) => p.lift || 0), 1));
      const o = new T.Object3D();
      pts.forEach((p, i) => { o.position.copy(p); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.frustumCulled = false;
      mesh.renderOrder = 6;
      group.add(mesh);
    };
    addPoints(bayLightPts, 0.058, '#ffb765', 0.55);
    addPoints(yardLights, 0.075, '#ffd9a0', 0.95);
    addPoints(bridgeDeckLights, 0.050, '#ffbe62', 0.92);
    addPoints(bridgeBeacons, 0.050, '#ff5640', 0.85);

    // Subtle warm pools under SF, Oakland, Berkeley, San Mateo & San Jose when zoomed into Bay Area at night
    const glowTex = makeGlowTexture();
    // a soft halo over each downtown and the port, wide view only
    if (hasGround) for (const [lat, lon, rad, k] of [
      [37.7900, -122.4030, 5.0, 0.26], [37.8055, -122.2705, 4.4, 0.24], [37.3352, -121.8895, 4.2, 0.20], [37.8705, -122.2665, 2.2, 0.16], [37.8060, -122.3080, 2.0, 0.20],
    ]) {
      const [wx, wz] = latLonToWorld(lat, lon);
      const mat = new T.MeshBasicMaterial({ color: '#ff9f48', map: glowTex, transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: T.AdditiveBlending, toneMapped: false });
      mat.visible = false; nightAddMats.push({ mat, k, wide: true });
      const plane = new T.Mesh(new T.PlaneGeometry(rad * 2, rad * 2), mat);
      plane.rotation.x = -Math.PI / 2; plane.position.set(wx, 0.35, wz); plane.renderOrder = 5; group.add(plane);
    }
    for (const [lat, lon, rad, k] of hasGround ? [] : [
      [37.791, -122.402, 4.2, 0.36],
      [37.805, -122.271, 3.8, 0.32],
      [37.870, -122.270, 2.5, 0.24],
      [37.560, -122.320, 2.4, 0.20],
      [37.335, -121.890, 4.0, 0.30],
    ]) {
      const [wx, wz] = latLonToWorld(lat, lon);
      const mat = new T.MeshBasicMaterial({
        color: '#ffb462',
        map: glowTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: T.AdditiveBlending,
        toneMapped: false,
      });
      mat.visible = false;
      nightAddMats.push({ mat, k });
      const plane = new T.Mesh(new T.PlaneGeometry(rad * 2, rad * 2), mat);
      plane.rotation.x = -Math.PI / 2;
      plane.position.set(wx, Math.max(0.12, sampleElev(wx, wz)) + 0.18, wz);
      plane.renderOrder = 5;
      group.add(plane);
    }

    applyNight(currentNight);
  }

  async function ensureLoaded() {
    if (status === 'ready') return true;
    if (loadPromise) return loadPromise;
    status = 'loading';
    metrics.status = 'loading';
    const t0 = performance.now();
    loadPromise = (async () => {
      try {
        // towns around the Bay: buildings along the real streets, baked with the ground sheet
        const townReady = typeof DecompressionStream === 'undefined' ? null : Promise.all([
          fetch('./ground/bay-blocks.bin.gz?v=pass30-dec25').then((r) => (r.ok ? new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : null)),
          fetch('./ground/meta.json?v=pass30-dec25').then((r) => (r.ok ? r.json() : null)),
        ]).then(([b, m]) => (b && m ? { b, m } : null)).catch(() => null);
        const blocksReady = typeof DecompressionStream === 'undefined' ? null : loadBayBlocks();
        const islandReady = typeof DecompressionStream === 'undefined' ? null : Promise.all([
          new T.TextureLoader().loadAsync('./ground/islands.webp?v=pass30-dec25'),
          fetch('./ground/islands.bin.gz?v=pass30-dec25').then((r) => (r.ok ? new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : null)),
        ]).then(([tex, b]) => { if (!b) return null; tex.flipY = false; tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 4; return { tex, h: new Uint8Array(b) }; }).catch(() => null);
        const fetches = [
          fetch('./bay-public-data/sf-map.json').then((r) => { if (!r.ok) throw new Error('sf-map.json'); return r.json(); }),
          fetch('./bay-public-data/sf-terrain.bin').then((r) => { if (!r.ok) throw new Error('sf-terrain.bin'); return r.arrayBuffer(); }),
          fetch('./bay-public-data/bay-map.json').then((r) => { if (!r.ok) throw new Error('bay-map.json'); return r.json(); }),
          fetch('./bay-public-data/bay-terrain.bin').then((r) => { if (!r.ok) throw new Error('bay-terrain.bin'); return r.arrayBuffer(); }),
        ];
        metrics.assetsLoaded = [
          'bay-public-data/sf-map.json',
          'bay-public-data/sf-terrain.bin',
          'bay-public-data/bay-map.json',
          'bay-public-data/bay-terrain.bin',
        ];
        if (!isPhone) {
          fetches.push(fetch('./bay-public-data/sf-blocks.bin').then((r) => { if (!r.ok) throw new Error('sf-blocks.bin'); return r.arrayBuffer(); }));
          metrics.assetsLoaded.push('bay-public-data/sf-blocks.bin');
        }
        const [sfMap, sfTerrainBuf, bayMap, bayTerrainBuf, sfBlocksBuf] = await Promise.all(fetches);
        hasGround = Boolean(await groundReady);
        const land = hasGround && paper ? await blocksReady : null;
        buildGeometry(sfMap, sfTerrainBuf, bayMap, bayTerrainBuf, sfBlocksBuf || null, await townReady, hasGround ? await islandReady : null);
        if (land) { cityBlocks = buildBayBlocks(land, paper); group.add(...cityBlocks.meshes); cityBlocks.show(); metrics.landBlocks = land.length; }
        // the graphics card gets its programs ready in the background, so the first frame of the Bay does not stall
        await new Promise((r) => setTimeout(r, 30));
        if (warm) await Promise.race([Promise.resolve(warm(group)).catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
        status = 'ready';
        metrics.status = 'ready';
        metrics.loadMs = Math.round(performance.now() - t0);
        onDirty?.();
        return true;
      } catch (err) {
        status = 'error';
        metrics.status = 'error';
        console.error('[bay-detail] Failed to load public Bay assets:', err);
        return false;
      }
    })();
    return loadPromise;
  }

  function update({ zoom, targetX, targetZ, activePreset }) {
    lampScale.value = Math.max(0.16, Math.min(1, 15 / zoom));
    const wide = 1 - Math.max(0, Math.min(1, (zoom - 24) / 26));
    if (wide !== wideView.value) { wideView.value = wide; for (const q of nightAddMats) if (q.wide) q.mat.opacity = currentNight * q.k * wide; }
    cityBlocks?.update(zoom);
    const distKm = Math.hypot(targetX - bayCenterX, targetZ - bayCenterZ);
    const wantLoad = activePreset === 'bay' || (zoom >= 2.65 && distKm < 115);
    if (wantLoad && status === 'idle') {
      void ensureLoaded();
    }
    const wantVisible = status === 'ready' && (activePreset === 'bay' || (zoom >= 2.55 && distKm < 130));
    if (group.visible !== wantVisible) {
      group.visible = wantVisible;
      onDirty?.();
    }
  }

  return {
    group,
    ensureLoaded,
    update,
    setNight: applyNight,
    getMetrics: () => ({ ...metrics, visible: group.visible, skyline: group.visible ? wideView.value : 0 }),
  };
}
