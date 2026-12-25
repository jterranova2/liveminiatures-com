// Statewide sculpted 3D California cities (outside the Bay Area) + lazy-loaded in-map Sacramento close-up.
// Part A builds immediately (0 network fetches) and becomes visible at zoom >= 1.55:
//   - Los Angeles Basin showpiece (DTLA skyline, Century City, Westwood/Wilshire, Hollywood + Griffith Observatory,
//     Santa Monica + Pier, Long Beach + Port cranes/stacks, Pasadena, Glendale, Burbank, Anaheim, Irvine)
//   - San Diego (San Diego Bay water ribbon, curved Coronado Bridge, Downtown waterfront skyline, La Jolla)
//   - Sacramento & Delta Rivers (Sacramento & American River ribbons, State Capitol, Downtown skyline,
//     gold Tower Bridge, I Street Bridge)
//   - Central Valley, Desert & Coast hubs (Fresno, Bakersfield, Stockton, Modesto, Riverside, Palm Springs,
//     Santa Barbara, Monterey, San Luis Obispo, Santa Rosa, Chico, Redding, Eureka)
// Part B lazily fetches public OSM/AWS assets in ./sac-public-data/{map.json, blocks.bin} only when
// activePreset === 'sacramento' or zoom >= 5.2 within 35 km of Sacramento (0 bytes at initial load).
// Strictly WGS84-grounded onto California's terrain (1 unit = 1 km, latLonToWorld + sampleElev)
// with synchronized day/night lighting.
import * as T from './vendor/three.module.js';
import { litWindows, windowNight, castShadows, loadSacCover } from './ground.js?v=pass33-dec25';
import { buildSacCity } from './sac-city.js?v=pass33-dec25';
import { basin, closeBox, skyline as oneSkyline, tallShow } from './ground-socal.js?v=pass33-dec25';
import { blockTop, sdSettle, sdShow, towerFoot } from './socal-blocks.js?v=pass33-dec25';

const DEG = Math.PI / 180;

// Exact Sacramento miniature projection frame (from sacramento-miniature/src/geo.ts)
const SAC_LAT0 = 38.575;
const SAC_LON0 = -121.49;
const SAC_KX = 111.32 * Math.cos(SAC_LAT0 * DEG);
const SAC_KY = 110.57;

function sacKmToLatLon(sx, sy) {
  return [SAC_LAT0 + sy / SAC_KY, SAC_LON0 + sx / SAC_KX];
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
  grd.addColorStop(0.40, 'rgba(255,255,255,0.44)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
}

// Smooth polyline subdivision (Chaikin corner-cutting) for organic river and bay curves
function smoothLatLonWidth(pts, passes = 2) {
  let cur = pts;
  for (let p = 0; p < passes; p++) {
    const next = [cur[0]];
    for (let i = 0; i < cur.length - 1; i++) {
      const a = cur[i];
      const b = cur[i + 1];
      next.push([
        a[0] * 0.75 + b[0] * 0.25,
        a[1] * 0.75 + b[1] * 0.25,
        a[2] * 0.75 + b[2] * 0.25,
      ]);
      next.push([
        a[0] * 0.25 + b[0] * 0.75,
        a[1] * 0.25 + b[1] * 0.75,
        a[2] * 0.25 + b[2] * 0.75,
      ]);
    }
    next.push(cur[cur.length - 1]);
    cur = next;
  }
  return cur;
}

export function createStatewideCitiesController({
  scene,
  latLonToWorld,
  sampleElev,
  isPhone,
  onDirty,
  warm = null,
  hasGround = false,
}) {
  const group = new T.Group();
  group.name = 'statewide-california-cities';
  group.visible = false;
  scene.add(group);

  const statewideGroup = new T.Group();
  statewideGroup.name = 'statewide-cities-immediate';
  statewideGroup.visible = false;
  group.add(statewideGroup);

  const sacDetailGroup = new T.Group();
  sacDetailGroup.name = 'sacramento-in-scene-detail';
  sacDetailGroup.visible = false;
  group.add(sacDetailGroup);

  const [sacCenterX, sacCenterZ] = latLonToWorld(38.5816, -121.4944);

  let currentNight = 0;
  let sacStatus = 'idle'; // idle | loading | ready | error
  let sacLoadPromise = null;

  const buildingMats = [];
  const pushMat = buildingMats.push;
  buildingMats.push = (...mats) => { mats.forEach((q) => litWindows(q, 0.026, 0.46, 3.5)); return pushMat.apply(buildingMats, mats); };
  const streetMats = [];
  const waterMats = [];
  const nightAddMats = [];

  const metrics = {
    statewideBlocks: 0,
    laMetroBlocks: 0,
    sanDiegoBlocks: 0,
    sacramentoStatewideBlocks: 0,
    regionalHubBlocks: 0,
    statewideHeroLandmarks: 0,
    portContainers: 0,
    portCranes: 0,
    waterRibbons: 0,
    urbanPads: 0,
    nightSparkles: 0,
    bridgeLights: 0,
    aviationBeacons: 0,
    sacStatus: 'idle',
    sacLoadMs: 0,
    sacBlocks: 0,
    sacTallFootprints: 0,
    sacStreetSegments: 0,
    sacAssetsLoaded: [],
    phoneLightMode: Boolean(isPhone),
  };

  function sacKmToCal(sx, sy) {
    const [lat, lon] = sacKmToLatLon(sx, sy);
    return latLonToWorld(lat, lon);
  }

  let sacGroundMat = null; const towerMats = [];
  const mTruss = new T.MeshStandardMaterial({ color: '#a3a9ad', roughness: 0.8, metalness: 0.1, emissive: '#8d8272', emissiveIntensity: 0 });
  // the Capitol is floodlit after dark, so it leads the skyline by night as it does by day
  const capitolMat = new T.MeshStandardMaterial({ color: '#f3efe6', roughness: 0.86, metalness: 0.02, emissive: '#ffe6bd', emissiveIntensity: 0 });
  function applyNight(n) {
    currentNight = n;
    capitolMat.emissiveIntensity = n * 0.26; mTruss.emissiveIntensity = n * 0.3;
    for (const m of towerMats) { m.emissive.set('#d99a58'); m.emissiveIntensity = n * 0.12; }
    if (sacGroundMat) sacGroundMat.emissiveIntensity = n * 0.14;
    for (const mat of buildingMats) {
      mat.emissive.set('#6a5c50');
      mat.emissiveIntensity = 0.18 * n;
    }
    mGold.emissive.copy(mGold.color); mGoldDark.emissive.copy(mGoldDark.color); mGold.emissiveIntensity = mGoldDark.emissiveIntensity = n * 0.45;   // Tower Bridge
    for (const mat of streetMats) {
      mat.emissive.set('#ffbe70');
      mat.emissiveIntensity = 0.15 * n;
    }
    for (const item of waterMats) {
      item.mat.color.copy(item.dayColor).lerp(item.nightColor, n * 0.62);
      item.mat.emissive.set('#123042');
      item.mat.emissiveIntensity = 0.12 + (1 - n) * 0.08;
    }
    for (const item of nightAddMats) {
      item.mat.opacity = n * item.k;
      item.mat.visible = n > 0.02;
    }
  }

  function addLightInstanced(parent, pts, radius, color, k) {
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
    nightAddMats.push({ mat, k });
    const mesh = new T.InstancedMesh(new T.SphereGeometry(radius, 6, 4), mat, pts.length);
    const o = new T.Object3D();
    for (let i = 0; i < pts.length; i++) {
      o.position.copy(pts[i]);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = false;
    mesh.renderOrder = 6;
    parent.add(mesh);
    return mesh;
  }

  // Terrain-draped matte water ribbon (San Diego Bay, Sacramento River, American River, Delta)
  function addWaterRibbon(parent, latLonWidthPts, colorHex, liftY = 0.08, smoothPasses = 2) {
    const pts = smoothLatLonWidth(latLonWidthPts, smoothPasses);
    const worldPts = pts.map(([lat, lon, w]) => {
      const [wx, wz] = latLonToWorld(lat, lon);
      return { wx, wz, w };
    });

    // Resample segments so long spans follow California's 1.75 km terrain grid without clipping
    const dense = [worldPts[0]];
    for (let i = 1; i < worldPts.length; i++) {
      const a = worldPts[i - 1];
      const b = worldPts[i];
      const len = Math.hypot(b.wx - a.wx, b.wz - a.wz);
      const steps = Math.max(1, Math.ceil(len / 0.85));
      for (let s = 1; s <= steps; s++) {
        const u = s / steps;
        dense.push({
          wx: a.wx + (b.wx - a.wx) * u,
          wz: a.wz + (b.wz - a.wz) * u,
          w: a.w + (b.w - a.w) * u,
        });
      }
    }

    const pos = [];
    const idx = [];
    for (let i = 0; i < dense.length; i++) {
      const cur = dense[i];
      const prev = dense[Math.max(0, i - 1)];
      const next = dense[Math.min(dense.length - 1, i + 1)];
      let tx = next.wx - prev.wx;
      let tz = next.wz - prev.wz;
      const tLen = Math.hypot(tx, tz) || 1;
      tx /= tLen;
      tz /= tLen;
      const nx = -tz;
      const nz = tx;
      const hw = cur.w * 0.5;
      const lx = cur.wx - nx * hw;
      const lz = cur.wz - nz * hw;
      const rx = cur.wx + nx * hw;
      const rz = cur.wz + nz * hw;
      const baseE = Math.max(
        0.02,
        sampleElev(cur.wx, cur.wz),
        sampleElev(lx, lz),
        sampleElev(rx, rz),
      );
      const wy = baseE + liftY;
      pos.push(lx, wy, lz, rx, wy, rz);
      if (i > 0) {
        const a = (i - 1) * 2;
        const b = a + 1;
        const c = i * 2;
        const d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }

    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();

    const dayColor = new T.Color(colorHex);
    const nightColor = new T.Color('#102636');
    const mat = new T.MeshStandardMaterial({
      color: dayColor.clone(),
      roughness: 0.90,
      metalness: 0.03,
      side: T.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
    });
    waterMats.push({ mat, dayColor, nightColor });
    const mesh = new T.Mesh(geo, mat);
    mesh.renderOrder = 2;
    mesh.userData.flat = [worldPts[0].wx, worldPts[0].wz];
    parent.add(mesh);
    metrics.waterRibbons++;
  }

  // Soft radial feathered alpha map for warm-slate urban base pads (zero hard oval rim)
  let sharedPadAlphaMap = null;
  function getUrbanPadAlphaMap() {
    if (sharedPadAlphaMap) return sharedPadAlphaMap;
    if (typeof document === 'undefined') return null;
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = '#000000';
    g.fillRect(0, 0, 128, 128);
    const grd = g.createRadialGradient(64, 64, 4, 64, 64, 62);
    grd.addColorStop(0.0, '#ffffff');
    grd.addColorStop(0.45, '#b8b8b8');
    grd.addColorStop(0.75, '#3c3c3c');
    grd.addColorStop(1.0, '#000000');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    sharedPadAlphaMap = new T.CanvasTexture(c);
    sharedPadAlphaMap.needsUpdate = true;
    return sharedPadAlphaMap;
  }

  // Subtle warm-slate terrain-draped urban base pad under dense city cores
  function addUrbanPad(parent, lat, lon, rxKm, rzKm, rot = 0, colorHex = '#726f6a', opacity = 0.34) {
    const [cx, cz] = latLonToWorld(lat, lon);
    const cs = Math.cos(rot);
    const sn = Math.sin(rot);
    const rings = 3;
    const segs = 24;
    const pos = [];
    const uvs = [];
    const idx = [];

    // Center vertex
    const ce = Math.max(0.03, sampleElev(cx, cz));
    pos.push(cx, ce + 0.055, cz);
    uvs.push(0.5, 0.5);

    for (let r = 1; r <= rings; r++) {
      const f = r / rings;
      for (let s = 0; s < segs; s++) {
        const a = (s / segs) * Math.PI * 2;
        const lx = Math.cos(a) * rxKm * f;
        const lz = Math.sin(a) * rzKm * f;
        const wx = cx + lx * cs - lz * sn;
        const wz = cz + lx * sn + lz * cs;
        const e = Math.max(0.03, sampleElev(wx, wz));
        pos.push(wx, e + 0.055, wz);
        uvs.push(0.5 + Math.cos(a) * 0.5 * f, 0.5 + Math.sin(a) * 0.5 * f);
      }
    }

    for (let s = 0; s < segs; s++) {
      const sNext = (s + 1) % segs;
      idx.push(0, 1 + sNext, 1 + s);
    }
    for (let r = 1; r < rings; r++) {
      const r0 = 1 + (r - 1) * segs;
      const r1 = 1 + r * segs;
      for (let s = 0; s < segs; s++) {
        const sNext = (s + 1) % segs;
        idx.push(r0 + s, r0 + sNext, r1 + sNext, r0 + s, r1 + sNext, r1 + s);
      }
    }

    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();

    const mat = new T.MeshStandardMaterial({
      color: colorHex,
      alphaMap: getUrbanPadAlphaMap(),
      roughness: 0.94,
      metalness: 0.0,
      transparent: true,
      opacity,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -2,
    });
    buildingMats.push(mat);
    const mesh = new T.Mesh(geo, mat);
    mesh.renderOrder = 1;
    mesh.userData.flat = [cx, cz];
    parent.add(mesh);
    metrics.urbanPads++;
  }

  // =========================================================================
  // PART A — Immediate Statewide 3D Cities (visible at zoom >= 1.55)
  // =========================================================================
  const stateSparkles = [];
  const stateBridgeLights = [], sdOld = { meshes: [], from: 0, to: 0, away: false, keep: null };      // the wide view's Coronado Bridge, which the close-up (sd-city.js) replaces
  const stateBeacons = [];

  // Shared matte architectural palette
  const PAL_CORE = ['#e5dfd2', '#7f96a4', '#d9c8ae', '#585f64', '#bf785e', '#d5d0c4'];
  const PAL_GLASS = ['#7f96a4', '#94abb7', '#e5dfd2', '#585f64', '#c5cdd0'];
  const PAL_WARM = ['#e5dfd2', '#d9c8ae', '#cfbca0', '#bf785e', '#c9c2b4', '#7f96a4'];
  const PAL_DESERT = ['#f0ebe0', '#e5dfd2', '#ddd2be', '#cfc2ab', '#c6d1d0'];
  const PAL_TERRA = ['#bf785e', '#c97d60', '#b56a4f', '#e5dfd2', '#d9c8ae'];
  const PAL_COAST = ['#e5dfd2', '#d9c8ae', '#7f96a4', '#bf785e', '#cfd4d2'];
  const PAL_NORTH = ['#d9c8ae', '#c8c3b8', '#7f96a4', '#8b978f', '#585f64', '#e5dfd2'];

  const rState = makeRng(20261210);
  const stateBlocks = []; // { wx, wz, w, d, h, rot, tone }

  // Hero keepout circles [wx, wz, radiusKm] so instanced fill never collides with hero landmarks
  const heroKeepouts = [];
  const reserveHero = (lat, lon, rKm) => {
    const [wx, wz] = latLonToWorld(lat, lon);
    heroKeepouts.push([wx, wz, rKm]);
    return [wx, wz];
  };
  const isClearOfHero = (wx, wz) => heroKeepouts.every(([kx, kz, kr]) => Math.hypot(wx - kx, wz - kz) > kr);

  // Reserve key hero footprints upfront before generating instanced clusters
  reserveHero(34.0510, -118.2545, 0.55); // DTLA US Bank / Wilshire Grand / Aon / Cal Plaza / Gas Co core
  reserveHero(34.0500, -118.2595, 0.42);
  reserveHero(34.0570, -118.4160, 0.48); // Century City twins
  reserveHero(34.1184, -118.3004, 0.45); // Griffith Observatory
  reserveHero(34.0086, -118.4968, 0.50); // Santa Monica Pier
  reserveHero(32.7155, -117.1690, 0.42); // San Diego One America Plaza
  reserveHero(32.7090, -117.1676, 0.36); // San Diego Hyatt twins
  reserveHero(38.5766, -121.4936, 0.52); // California State Capitol
  reserveHero(38.5785, -121.5015, 0.42); // Sacramento Wells Fargo / US Bank core
  reserveHero(38.5806, -121.5085, 0.46); // Sacramento Tower Bridge
  reserveHero(38.5866, -121.5072, 0.40); // Sacramento I Street Bridge

  // ---- A1. Water Ribbons: San Diego Bay + Sacramento River + American River + Delta
  addWaterRibbon(statewideGroup, [
    [32.688, -117.232, 1.35],
    [32.712, -117.224, 1.55],
    [32.724, -117.205, 1.85],
    [32.722, -117.184, 1.80],
    [32.709, -117.171, 1.95],
    [32.690, -117.154, 2.35],
    [32.664, -117.136, 2.85],
    [32.634, -117.122, 3.10],
    [32.608, -117.116, 2.25],
  ], '#1b5369', 0.08, 2);

  // with the Northern California ground sheet the rivers and the Delta are part of the picture
  if (!hasGround) {
  // Sacramento River from Natomas through Downtown Sacramento into the Delta -> Suisun Bay
  addWaterRibbon(statewideGroup, [
    [38.790, -121.610, 0.03],
    [38.720, -121.598, 0.15],
    [38.660, -121.560, 0.22],
    [38.618, -121.524, 0.27],
    [38.601, -121.506, 0.30], // Discovery Park / American River confluence
    [38.587, -121.507, 0.27], // I Street Bridge
    [38.5806, -121.5085, 0.27], // Tower Bridge
    [38.558, -121.515, 0.27],
    [38.522, -121.518, 0.27],
    [38.486, -121.536, 0.29],
    [38.442, -121.518, 0.30],
    [38.388, -121.526, 0.31],
    [38.330, -121.564, 0.33],
    [38.248, -121.542, 0.60],
    [38.178, -121.652, 0.72],
    [38.118, -121.708, 0.88],
    [38.074, -121.786, 1.16],
    [38.054, -121.888, 1.56], // Suisun Bay gateway
  ], '#3f7896', 0.08, 2);

  // American River flowing from Folsom into Downtown Sacramento confluence
  addWaterRibbon(statewideGroup, [
    [38.685, -121.170, 0.03], // Folsom / Lake Natoma
    [38.648, -121.226, 0.11],
    [38.622, -121.280, 0.17],
    [38.594, -121.332, 0.20],
    [38.572, -121.376, 0.22],
    [38.562, -121.416, 0.24],
    [38.576, -121.448, 0.24],
    [38.594, -121.472, 0.25],
    [38.601, -121.506, 0.27], // Confluence
  ], '#3f7896', 0.08, 2);

  // Delta San Joaquin branch linking Stockton to the Delta confluence
  addWaterRibbon(statewideGroup, [
    [38.066, -121.800, 0.82],
    [38.036, -121.718, 0.64],
    [38.060, -121.615, 0.54],
    [38.028, -121.510, 0.44],
    [37.994, -121.410, 0.32],
    [37.962, -121.335, 0.06],
  ], '#3f7896', 0.08, 2);
  }

  // ---- A2. Subtle Warm-Slate Urban Base Pads under dense cores (LA, San Diego, Sacramento, Fresno)
  addUrbanPad(statewideGroup, 34.050, -118.255, 8.2, 6.2, 0.28, '#686764', 0.28); // DTLA
  addUrbanPad(statewideGroup, 34.058, -118.426, 6.2, 3.6, 0.14, '#6d6b68', 0.24); // Century City / Westwood
  addUrbanPad(statewideGroup, 34.098, -118.330, 5.2, 3.2, 0.08, '#706d69', 0.22); // Hollywood
  addUrbanPad(statewideGroup, 33.770, -118.192, 5.4, 4.0, 0.12, '#6c6a67', 0.24); // Long Beach
  addUrbanPad(statewideGroup, 33.835, -117.915, 5.2, 4.2, 0.04, '#726e68', 0.20); // Anaheim
  addUrbanPad(statewideGroup, 33.685, -117.828, 5.2, 4.0, 0.42, '#6e6f6c', 0.20); // Irvine
  addUrbanPad(statewideGroup, 32.716, -117.160, 5.4, 4.2, 0.18, '#6c6b67', 0.26); // Downtown San Diego
  if (!hasGround) addUrbanPad(statewideGroup, 38.579, -121.492, 5.6, 4.4, 0.12, '#6c6a66', 0.26); // Downtown Sacramento
  addUrbanPad(statewideGroup, 36.738, -119.787, 5.0, 4.2, 0.24, '#746f67', 0.22); // Fresno

  // ---- A3. Instanced Urban Clusters (Single InstancedMesh across all statewide cities outside Bay Area)
  function populateCluster(spec) {
    const {
      lat, lon, rx, rz = rx * 0.82, n, rot = 0.15,
      coreH = 0.72, baseH = 0.10, peakScale = 1.0,
      wRange = [0.16, 0.34], dRange = [0.14, 0.30],
      minElev = 0.04, maxElev = 2.2,
      palCore = PAL_CORE, palOuter = PAL_WARM,
      lightProb = 0.12, region = 'regional',
      aspectSkew = 0,
    } = spec;

    const [cx, cz] = latLonToWorld(lat, lon);
    const cnt = isPhone ? Math.max(12, Math.round(n * 0.52)) : n;
    const cs = Math.cos(rot);
    const sn = Math.sin(rot);
    const placed = new Set();
    let added = 0;

    for (let i = 0; i < cnt * 2 && added < cnt; i++) {
      const a = rState() * Math.PI * 2;
      const rad = Math.pow(rState(), 0.74);
      let lx = Math.cos(a) * rx * rad;
      let lz = Math.sin(a) * rz * rad;
      if (aspectSkew) lx += lz * aspectSkew;

      const wx = cx + lx * cs - lz * sn;
      const wz = cz + lx * sn + lz * cs;

      const elev = sampleElev(wx, wz);
      if (elev <= minElev || elev >= maxElev) continue;
      if (!isClearOfHero(wx, wz)) continue;

      const cellSz = rad < 0.35 ? 0.20 : 0.29;
      const key = `${Math.floor(wx / cellSz)},${Math.floor(wz / cellSz)}`;
      if (placed.has(key)) continue;
      placed.add(key);

      const core = Math.max(0, 1 - rad / 0.58);
      const tallRoll = rState();
      const h = (baseH + rState() * 0.12 + core * core * (coreH * (0.42 + tallRoll * 0.88))) * peakScale;
      const w = wRange[0] + rState() * (wRange[1] - wRange[0]) * (1 - core * 0.22);
      const d = dRange[0] + rState() * (dRange[1] - dRange[0]) * (1 - core * 0.22);
      const pal = core > 0.42 ? palCore : palOuter;
      const tone = pal[Math.floor(rState() * pal.length)];

      stateBlocks.push({
        wx,
        wz,
        w,
        d,
        h,
        rot: rot + (rState() < 0.5 ? 0 : Math.PI / 2),
        tone,
        standIn: region === 'sac',
      });
      added++;

      if (rState() < (core > 0.45 ? lightProb * 1.9 : lightProb)) {
        stateSparkles.push(new T.Vector3(wx, elev + h + 0.08, wz));
      }
    }

    if (region === 'la') metrics.laMetroBlocks += added;
    else if (region === 'sd') metrics.sanDiegoBlocks += added;
    else if (region === 'sac') metrics.sacramentoStatewideBlocks += added;
    else metrics.regionalHubBlocks += added;
  }

  // --- Los Angeles Basin Multi-Node Metro Clusters (SoCal Showpiece) ---
  // Basin/coastal clusters strictly use minElev=0.04, maxElev=2.2; foothill valley floors
  // (Pasadena elev~2.95, Burbank elev~2.26) allow their valley floor while staying off San Gabriel slopes.
  populateCluster({
    lat: 34.0505, lon: -118.2535, rx: 6.2, rz: 4.8, n: 360, rot: 0.54,
    coreH: 1.18, baseH: 0.13, palCore: PAL_CORE, palOuter: PAL_WARM,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.16, region: 'la',
  }); // Downtown LA + Arts District / South Park / Koreatown edge
  populateCluster({
    lat: 34.0615, lon: -118.3010, rx: 4.4, rz: 2.6, n: 170, rot: 0.04,
    coreH: 0.72, baseH: 0.11, palCore: PAL_CORE, palOuter: PAL_WARM,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.13, region: 'la',
  }); // Koreatown / Mid-Wilshire spine
  populateCluster({
    lat: 34.0570, lon: -118.4160, rx: 3.6, rz: 2.7, n: 145, rot: 0.44,
    coreH: 0.92, baseH: 0.11, palCore: PAL_GLASS, palOuter: PAL_CORE,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.15, region: 'la',
  }); // Century City
  populateCluster({
    lat: 34.0585, lon: -118.4440, rx: 3.4, rz: 2.4, n: 130, rot: 0.18,
    coreH: 0.76, baseH: 0.11, palCore: PAL_GLASS, palOuter: PAL_WARM,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.14, region: 'la',
  }); // Westwood / Wilshire Corridor
  populateCluster({
    lat: 34.0990, lon: -118.3290, rx: 4.4, rz: 2.6, n: 175, rot: 0.02,
    coreH: 0.68, baseH: 0.10, palCore: PAL_WARM, palOuter: PAL_CORE,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.14, region: 'la',
  }); // Hollywood
  populateCluster({
    lat: 34.0175, lon: -118.4900, rx: 3.8, rz: 2.8, n: 140, rot: 0.68,
    coreH: 0.56, baseH: 0.10, palCore: PAL_COAST, palOuter: PAL_WARM,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.12, region: 'la',
  }); // Santa Monica
  populateCluster({
    lat: 33.7705, lon: -118.1915, rx: 4.8, rz: 3.4, n: 185, rot: 0.06,
    coreH: 0.82, baseH: 0.11, palCore: PAL_CORE, palOuter: PAL_COAST,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.14, region: 'la',
  }); // Long Beach
  populateCluster({
    lat: 34.1478, lon: -118.1445, rx: 4.2, rz: 3.0, n: 145, rot: 0.02,
    coreH: 0.60, baseH: 0.10, palCore: PAL_WARM, palOuter: PAL_CORE,
    minElev: 0.04, maxElev: 3.55, lightProb: 0.12, region: 'la',
  }); // Pasadena (valley floor ~2.95)
  populateCluster({
    lat: 34.1425, lon: -118.2551, rx: 3.5, rz: 2.6, n: 130, rot: 0.06,
    coreH: 0.64, baseH: 0.10, palCore: PAL_GLASS, palOuter: PAL_CORE,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.12, region: 'la',
  }); // Glendale
  populateCluster({
    lat: 34.1780, lon: -118.3120, rx: 3.8, rz: 2.6, n: 125, rot: 0.62,
    coreH: 0.54, baseH: 0.10, palCore: PAL_CORE, palOuter: PAL_WARM,
    minElev: 0.04, maxElev: 2.80, lightProb: 0.11, region: 'la',
  }); // Burbank (valley floor ~2.25)
  populateCluster({
    lat: 33.8320, lon: -117.9143, rx: 5.0, rz: 4.0, n: 175, rot: 0.02,
    coreH: 0.56, baseH: 0.10, palCore: PAL_WARM, palOuter: PAL_CORE,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.12, region: 'la',
  }); // Anaheim
  populateCluster({
    lat: 33.6846, lon: -117.8265, rx: 5.2, rz: 3.8, n: 180, rot: 0.68,
    coreH: 0.66, baseH: 0.10, palCore: PAL_GLASS, palOuter: PAL_COAST,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.13, region: 'la',
  }); // Irvine

  // --- San Diego & La Jolla ---
  populateCluster({
    lat: 32.7165, lon: -117.1585, rx: 4.8, rz: 3.9, n: 235, rot: 0.06,
    coreH: 0.96, baseH: 0.11, palCore: PAL_GLASS, palOuter: PAL_COAST,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.15, region: 'sd',
  }); // Downtown San Diego / Gaslamp / East Village / Banker's Hill
  populateCluster({
    lat: 32.8380, lon: -117.2680, rx: 3.2, rz: 2.6, n: 95, rot: 0.34,
    coreH: 0.48, baseH: 0.09, palCore: PAL_COAST, palOuter: PAL_DESERT,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.11, region: 'sd',
  }); // La Jolla
  populateCluster({
    lat: 32.8710, lon: -117.2130, rx: 2.8, rz: 2.2, n: 75, rot: 0.22,
    coreH: 0.54, baseH: 0.09, palCore: PAL_GLASS, palOuter: PAL_CORE,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.11, region: 'sd',
  }); // La Jolla UTC / Golden Triangle

  // --- Sacramento Statewide Core (visible immediately at zoom >= 1.55; Part B adds real OSM detail on close-up) ---
  populateCluster({
    lat: 38.5790, lon: -121.4910, rx: 5.2, rz: 4.0, n: 195, rot: 0.14,
    coreH: 0.78, baseH: 0.10, palCore: PAL_CORE, palOuter: PAL_WARM,
    minElev: 0.03, maxElev: 1.5, lightProb: 0.14, region: 'sac',
  }); // Downtown / Midtown / West Sacramento

  // --- Central Valley, Desert & Coast Hubs ---
  populateCluster({
    lat: 36.7378, lon: -119.7871, rx: 5.4, rz: 4.5, n: 195, rot: 0.46,
    coreH: 0.62, baseH: 0.10, palCore: PAL_WARM, palOuter: PAL_CORE,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.12, region: 'regional',
  }); // Fresno
  populateCluster({
    lat: 35.3733, lon: -119.0187, rx: 4.8, rz: 4.0, n: 155, rot: 0.02,
    coreH: 0.50, baseH: 0.09, palCore: PAL_WARM, palOuter: PAL_DESERT,
    minElev: 0.04, maxElev: 2.4, lightProb: 0.11, region: 'regional',
  }); // Bakersfield
  populateCluster({
    lat: 37.9577, lon: -121.2908, rx: 4.4, rz: 3.6, n: 145, rot: 0.18,
    coreH: 0.52, baseH: 0.09, palCore: PAL_CORE, palOuter: PAL_WARM,
    minElev: 0.02, maxElev: 1.5, lightProb: 0.11, region: 'regional',
  }); // Stockton
  populateCluster({
    lat: 37.6391, lon: -120.9969, rx: 3.9, rz: 3.3, n: 120, rot: 0.62,
    coreH: 0.42, baseH: 0.09, palCore: PAL_WARM, palOuter: PAL_CORE,
    minElev: 0.04, maxElev: 1.6, lightProb: 0.10, region: 'regional',
  }); // Modesto
  populateCluster({
    lat: 33.9806, lon: -117.3755, rx: 4.6, rz: 3.6, n: 155, rot: 0.48,
    coreH: 0.54, baseH: 0.10, palCore: PAL_WARM, palOuter: PAL_TERRA,
    minElev: 0.04, maxElev: 3.7, lightProb: 0.12, region: 'regional',
  }); // Riverside (Inland Empire floor ~2.97)
  populateCluster({
    lat: 33.8303, lon: -116.5453, rx: 3.6, rz: 4.4, n: 125, rot: 0.16,
    coreH: 0.24, baseH: 0.075, wRange: [0.22, 0.42], dRange: [0.16, 0.30],
    palCore: PAL_DESERT, palOuter: PAL_DESERT,
    minElev: 0.04, maxElev: 3.2, lightProb: 0.11, region: 'regional',
  }); // Palm Springs — pale desert modernism (low crisp horizontal slabs)
  populateCluster({
    lat: 34.4208, lon: -119.6982, rx: 4.0, rz: 2.4, n: 135, rot: 0.58,
    coreH: 0.34, baseH: 0.085, palCore: PAL_TERRA, palOuter: PAL_TERRA,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.12, region: 'regional',
  }); // Santa Barbara — distinct warm terracotta coastal roofs!
  populateCluster({
    lat: 36.6002, lon: -121.8947, rx: 3.4, rz: 2.5, n: 110, rot: 0.40,
    coreH: 0.36, baseH: 0.085, palCore: PAL_COAST, palOuter: PAL_WARM,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.11, region: 'regional',
  }); // Monterey
  populateCluster({
    lat: 35.2828, lon: -120.6596, rx: 3.0, rz: 2.5, n: 95, rot: 0.62,
    coreH: 0.34, baseH: 0.085, palCore: PAL_TERRA, palOuter: PAL_WARM,
    minElev: 0.04, maxElev: 2.4, lightProb: 0.10, region: 'regional',
  }); // San Luis Obispo
  populateCluster({
    lat: 38.4405, lon: -122.7141, rx: 4.0, rz: 3.2, n: 130, rot: 0.34,
    coreH: 0.42, baseH: 0.09, palCore: PAL_NORTH, palOuter: PAL_WARM,
    minElev: 0.04, maxElev: 2.2, lightProb: 0.11, region: 'regional',
  }); // Santa Rosa
  populateCluster({
    lat: 39.7285, lon: -121.8375, rx: 3.2, rz: 2.8, n: 95, rot: 0.56,
    coreH: 0.34, baseH: 0.085, palCore: PAL_WARM, palOuter: PAL_NORTH,
    minElev: 0.04, maxElev: 2.0, lightProb: 0.10, region: 'regional',
  }); // Chico
  populateCluster({
    lat: 40.5865, lon: -122.3917, rx: 3.6, rz: 3.0, n: 110, rot: 0.08,
    coreH: 0.38, baseH: 0.09, palCore: PAL_NORTH, palOuter: PAL_WARM,
    minElev: 0.04, maxElev: 2.8, lightProb: 0.11, region: 'regional',
  }); // Redding
  populateCluster({
    lat: 40.8021, lon: -124.1637, rx: 2.8, rz: 2.3, n: 85, rot: 0.24,
    coreH: 0.32, baseH: 0.085, palCore: PAL_NORTH, palOuter: PAL_COAST,
    minElev: 0.03, maxElev: 1.8, lightProb: 0.10, region: 'regional',
  }); // Eureka

  // Sacramento's stand-in blocks go last, so they can be switched off while the real close-up is showing
  stateBlocks.sort((a, b) => (a.standIn ? 1 : 0) - (b.standIn ? 1 : 0));
  const standInCount = stateBlocks.filter((b) => b.standIn).length;
  let cityMeshRef = null;
  metrics.statewideBlocks = stateBlocks.length;

  // Build single InstancedMesh for all statewide Part A blocks (seated with 0.22 sink)
  if (stateBlocks.length) {
    const cityMat = new T.MeshStandardMaterial({
      color: '#ffffff',
      roughness: 0.90,
      metalness: 0.02,
    });
    buildingMats.push(cityMat);
    const cityMesh = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), cityMat, stateBlocks.length);
    cityMeshRef = cityMesh;
    const o = new T.Object3D();
    const col = new T.Color();
    const sink = 0.22;
    for (let i = 0; i < stateBlocks.length; i++) {
      const b = stateBlocks[i];
      const g0 = Math.max(0.03, sampleElev(b.wx, b.wz));
      o.position.set(b.wx, g0 - sink + (b.h + sink) * 0.5, b.wz);
      o.scale.set(b.w, b.h + sink, b.d);
      o.rotation.set(0, b.rot, 0);
      o.updateMatrix();
      cityMesh.setMatrixAt(i, o.matrix);
      cityMesh.setColorAt(i, col.set(b.tone));
    }
    cityMesh.instanceMatrix.needsUpdate = true;
    if (cityMesh.instanceColor) cityMesh.instanceColor.needsUpdate = true;
    statewideGroup.add(cityMesh);
  }

  // ---- A4. Sculpted Hero Landmarks, Bridges, Ports & Observatories
  const heroGroup = new T.Group();
  heroGroup.name = 'statewide-hero-landmarks';
  statewideGroup.add(heroGroup);

  const mLimestone = new T.MeshStandardMaterial({ color: '#e5dfd2', roughness: 0.88, metalness: 0.02 });
  const mWhite = new T.MeshStandardMaterial({ color: '#f3efe6', roughness: 0.86, metalness: 0.02 });
  const mGlassSlate = new T.MeshStandardMaterial({ color: '#7f96a4', roughness: 0.80, metalness: 0.07 });
  const mLightGlass = new T.MeshStandardMaterial({ color: '#a8bec8', roughness: 0.78, metalness: 0.08 });
  const mSandstone = new T.MeshStandardMaterial({ color: '#d9c8ae', roughness: 0.89, metalness: 0.02 });
  const mCharcoal = new T.MeshStandardMaterial({ color: '#585f64', roughness: 0.88, metalness: 0.04 });
  const mTerra = new T.MeshStandardMaterial({ color: '#bf785e', roughness: 0.88, metalness: 0.02 });
  const mCopper = new T.MeshStandardMaterial({ color: '#73978a', roughness: 0.84, metalness: 0.06 });
  const mGold = new T.MeshStandardMaterial({ color: '#d4a63a', roughness: 0.80, metalness: 0.14 });
  const mGoldDark = new T.MeshStandardMaterial({ color: '#b48728', roughness: 0.84, metalness: 0.12 });
  const mBridgeBlue = new T.MeshStandardMaterial({ color: '#6b8896', roughness: 0.84, metalness: 0.05 });
  const mBridgeDeck = new T.MeshStandardMaterial({ color: '#dcd4c4', roughness: 0.88, metalness: 0.03 });
  const mPier = new T.MeshStandardMaterial({ color: '#c4baa8', roughness: 0.90, metalness: 0.02 });
  const mSteel = new T.MeshStandardMaterial({ color: '#697274', roughness: 0.86, metalness: 0.08 });
  buildingMats.push(
    mLimestone, mWhite, mGlassSlate, mLightGlass, mSandstone, mCharcoal,
    mTerra, mCopper, mGold, mGoldDark, mBridgeBlue, mBridgeDeck, mPier, mSteel,
  );

  const HERO_SINK = 0.22;
  const seatY = (lat, lon) => {
    const [wx, wz] = latLonToWorld(lat, lon);
    return { wx, wz, g0: Math.max(0.03, sampleElev(wx, wz)) };
  };

  const addHeroBox = (lat, lon, w, h, d, rot, mat, beacon = false) => {
    const { wx, wz, g0 } = seatY(lat, lon);
    const mesh = new T.Mesh(new T.BoxGeometry(w, h + HERO_SINK, d), mat);
    mesh.position.set(wx, g0 - HERO_SINK + (h + HERO_SINK) * 0.5, wz);
    mesh.rotation.y = rot;
    heroGroup.add(mesh);
    stateSparkles.push(new T.Vector3(wx, g0 + h + 0.06, wz));
    if (beacon) stateBeacons.push(new T.Vector3(wx, g0 + h + 0.12, wz));
    metrics.statewideHeroLandmarks++;
    return { wx, wz, g0, topY: g0 + h };
  };

  // --- 1) Downtown Los Angeles Skyline ---
  // US Bank Tower: stepped cylindrical/octagonal shaft + signature tapered circular crown
  {
    const { wx, wz, g0 } = seatY(34.0510, -118.2545);
    const g = new T.Group();
    g.position.set(wx, g0 - HERO_SINK, wz);
    const baseH = 1.65 + HERO_SINK;
    const midH = 0.52;
    const crownH = 0.34;
    const shaft = new T.Mesh(new T.CylinderGeometry(0.24, 0.28, baseH, 8), mLimestone);
    shaft.position.y = baseH * 0.5;
    const step = new T.Mesh(new T.CylinderGeometry(0.19, 0.23, midH, 8), mSandstone);
    step.position.y = baseH + midH * 0.5;
    const crown = new T.Mesh(new T.CylinderGeometry(0.11, 0.18, crownH, 12), mLightGlass);
    crown.position.y = baseH + midH + crownH * 0.5;
    const ring = new T.Mesh(new T.CylinderGeometry(0.15, 0.15, 0.06, 12), mWhite);
    ring.position.y = baseH + midH + crownH * 0.72;
    g.add(shaft, step, crown, ring);
    heroGroup.add(g);
    const topY = g0 - HERO_SINK + baseH + midH + crownH;
    stateSparkles.push(new T.Vector3(wx, topY + 0.03, wz));
    stateBeacons.push(new T.Vector3(wx, topY + 0.12, wz));
    metrics.statewideHeroLandmarks++;
  }

  // Wilshire Grand Center: curved glass-slate sail + tapered top + sleek spire + red aviation beacon
  {
    const { wx, wz, g0 } = seatY(34.0500, -118.2595);
    const g = new T.Group();
    g.position.set(wx, g0 - HERO_SINK, wz);
    g.rotation.y = 0.54;
    const lowerH = 1.48 + HERO_SINK;
    const upperH = 0.70;
    const spireH = 0.62;
    const body = new T.Mesh(new T.BoxGeometry(0.42, lowerH, 0.24), mGlassSlate);
    body.position.y = lowerH * 0.5;
    const sail = new T.Mesh(new T.CylinderGeometry(0.06, 0.23, upperH, 6), mLightGlass);
    sail.scale.set(1.35, 1, 0.72);
    sail.position.y = lowerH + upperH * 0.5;
    const fin = new T.Mesh(new T.BoxGeometry(0.28, 0.22, 0.05), mWhite);
    fin.position.set(0.04, lowerH + upperH - 0.04, 0);
    const spire = new T.Mesh(new T.CylinderGeometry(0.012, 0.035, spireH, 6), mWhite);
    spire.position.set(0.06, lowerH + upperH + spireH * 0.5 - 0.06, 0);
    g.add(body, sail, fin, spire);
    heroGroup.add(g);
    const tipY = g0 - HERO_SINK + lowerH + upperH + spireH - 0.06;
    stateSparkles.push(new T.Vector3(wx, g0 - HERO_SINK + lowerH + upperH + 0.04, wz));
    stateBeacons.push(new T.Vector3(wx, tipY + 0.06, wz));
    metrics.statewideHeroLandmarks++;
  }

  // Aon Center (slender charcoal-bronze rectangle)
  addHeroBox(34.0493, -118.2568, 0.34, 2.15, 0.26, 0.54, mCharcoal, true);

  // Two California Plaza & One California Plaza
  {
    const twoCal = addHeroBox(34.0512, -118.2512, 0.38, 1.72, 0.30, 0.54, mGlassSlate, false);
    const cap = new T.Mesh(new T.CylinderGeometry(0.14, 0.22, 0.22, 8), mLightGlass);
    cap.position.set(twoCal.wx, twoCal.topY + 0.11, twoCal.wz);
    heroGroup.add(cap);
    addHeroBox(34.0522, -118.2520, 0.34, 1.48, 0.28, 0.54, mLimestone, false);
  }

  // Gas Company Tower (limestone/glass shaft + recessed curved blue-glass crown)
  {
    const gas = addHeroBox(34.0503, -118.2530, 0.34, 1.62, 0.28, 0.54, mLimestone, false);
    const dome = new T.Mesh(new T.CylinderGeometry(0.11, 0.17, 0.26, 10), mGlassSlate);
    dome.position.set(gas.wx, gas.topY + 0.13, gas.wz);
    heroGroup.add(dome);
  }

  // Supporting DTLA towers: City National Plaza twins + Figueroa at Wilshire + LA City Hall
  addHeroBox(34.0508, -118.2560, 0.28, 1.68, 0.24, 0.54, mCharcoal, false);
  addHeroBox(34.0518, -118.2566, 0.28, 1.62, 0.24, 0.54, mCharcoal, false);
  addHeroBox(34.0504, -118.2582, 0.30, 1.56, 0.26, 0.54, mSandstone, false);
  {
    const ch = addHeroBox(34.0537, -118.2427, 0.28, 1.18, 0.28, 0.54, mWhite, false);
    const pyr = new T.Mesh(new T.CylinderGeometry(0.015, 0.14, 0.24, 4).rotateY(Math.PI / 4), mWhite);
    pyr.position.set(ch.wx, ch.topY + 0.12, ch.wz);
    heroGroup.add(pyr);
  }

  // --- 2) Century City Twin Triangular Glass Towers ---
  {
    const twinCoords = [
      [34.0575, -118.4150, 0.44],
      [34.0566, -118.4168, 0.44 + Math.PI / 3],
    ];
    for (const [lat, lon, rot] of twinCoords) {
      const { wx, wz, g0 } = seatY(lat, lon);
      const h = 1.62;
      const prism = new T.Mesh(new T.CylinderGeometry(0.24, 0.25, h + HERO_SINK, 3), mLightGlass);
      prism.position.set(wx, g0 - HERO_SINK + (h + HERO_SINK) * 0.5, wz);
      prism.rotation.y = rot;
      heroGroup.add(prism);
      stateSparkles.push(new T.Vector3(wx, g0 + h + 0.06, wz));
      metrics.statewideHeroLandmarks++;
    }
    stateBeacons.push(new T.Vector3(
      latLonToWorld(34.0575, -118.4150)[0],
      sampleElev(...latLonToWorld(34.0575, -118.4150)) + 1.72,
      latLonToWorld(34.0575, -118.4150)[1],
    ));
    addHeroBox(34.0548, -118.4158, 0.28, 1.24, 0.24, 0.44, mSandstone, false); // Fox Plaza
    addHeroBox(34.0590, -118.4176, 0.26, 1.18, 0.24, 0.44, mGlassSlate, false); // Constellation Place
  }

  // --- 3) Hollywood Capitol Records + Griffith Observatory White Domes ---
  {
    // Capitol Records stacked cylinder
    const { wx, wz, g0 } = seatY(34.1031, -118.3262);
    const h = 0.72;
    const cyl = new T.Mesh(new T.CylinderGeometry(0.14, 0.14, h + HERO_SINK, 14), mWhite);
    cyl.position.set(wx, g0 - HERO_SINK + (h + HERO_SINK) * 0.5, wz);
    const needle = new T.Mesh(new T.CylinderGeometry(0.008, 0.02, 0.28, 6), mWhite);
    needle.position.set(wx, g0 + h + 0.14, wz);
    heroGroup.add(cyl, needle);
    stateBeacons.push(new T.Vector3(wx, g0 + h + 0.30, wz));
    metrics.statewideHeroLandmarks++;
  }
  {
    // Griffith Observatory at [34.1184, -118.3004] (white Art Deco wings + 3 white/copper domes)
    const { wx, wz, g0 } = seatY(34.1184, -118.3004);
    const g = new T.Group();
    g.position.set(wx, g0 - HERO_SINK, wz);
    g.rotation.y = 0.14;
    const baseH = 0.24 + HERO_SINK;
    const mainHall = new T.Mesh(new T.BoxGeometry(0.86, baseH, 0.30), mWhite);
    mainHall.position.y = baseH * 0.5;
    const southWing = new T.Mesh(new T.BoxGeometry(0.32, baseH * 1.04, 0.46), mWhite);
    southWing.position.set(0, baseH * 0.52, 0.08);
    const centerDome = new T.Mesh(new T.SphereGeometry(0.19, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), mWhite);
    centerDome.position.set(0, baseH - 0.01, 0.02);
    const westDome = new T.Mesh(new T.SphereGeometry(0.125, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), mWhite);
    westDome.position.set(-0.32, baseH - 0.01, -0.02);
    const eastDome = new T.Mesh(new T.SphereGeometry(0.125, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), mWhite);
    eastDome.position.set(0.32, baseH - 0.01, -0.02);
    g.add(mainHall, southWing, centerDome, westDome, eastDome);
    heroGroup.add(g);
    stateSparkles.push(new T.Vector3(wx, g0 + 0.44, wz));
    metrics.statewideHeroLandmarks++;
  }

  // --- 4) Santa Monica Pier Silhouette ---
  {
    const a = latLonToWorld(34.0112, -118.4938);
    const b = latLonToWorld(34.0062, -118.5008);
    const deckY = Math.max(0.24, sampleElev(a[0], a[1]) * 0.65 + 0.16);
    const dx = b[0] - a[0];
    const dz = b[1] - a[1];
    const len = Math.hypot(dx, dz);
    const yaw = Math.atan2(dx, dz);
    const pg = new T.Group();
    pg.position.set((a[0] + b[0]) * 0.5, 0, (a[1] + b[1]) * 0.5);
    pg.rotation.y = yaw;
    const deck = new T.Mesh(new T.BoxGeometry(0.24, 0.055, len), mSandstone);
    deck.position.y = deckY;
    pg.add(deck);
    for (let i = -3; i <= 3; i++) {
      const zp = (i / 3.2) * (len * 0.45);
      for (const sx of [-0.08, 0.08]) {
        const pile = new T.Mesh(new T.BoxGeometry(0.032, deckY + 0.45, 0.032), mCharcoal);
        pile.position.set(sx, (deckY - 0.45) * 0.5, zp);
        pg.add(pile);
      }
      stateBridgeLights.push(new T.Vector3(
        a[0] + dx * ((i + 3) / 6),
        deckY + 0.08,
        a[1] + dz * ((i + 3) / 6),
      ));
    }
    // Pacific Park Ferris wheel ring silhouette
    const wheel = new T.Mesh(new T.TorusGeometry(0.14, 0.022, 6, 14), mTerra);
    wheel.position.set(0, deckY + 0.21, len * 0.18);
    wheel.rotation.y = Math.PI / 2;
    pg.add(wheel);
    heroGroup.add(pg);
    metrics.statewideHeroLandmarks++;
  }

  // --- 5) Long Beach Waterfront + Port of Long Beach Container Stacks & Gantry Cranes ---
  addHeroBox(33.7675, -118.1945, 0.30, 1.18, 0.24, 0.06, mGlassSlate, false);
  addHeroBox(33.7688, -118.1912, 0.28, 1.05, 0.24, 0.06, mLimestone, false);
  addHeroBox(33.7662, -118.1885, 0.32, 0.92, 0.24, 0.06, mSandstone, false);
  {
    const rPort = makeRng(33748);
    const stackTones = ['#bf785e', '#7f96a4', '#d9c8ae', '#585f64', '#c98863', '#e5dfd2'];
    const lbYards = [
      { lat: 33.7510, lon: -118.2140, rows: 3, cols: 5, stepX: 0.32, stepZ: 0.18, rot: 0.18 },
      { lat: 33.7435, lon: -118.2035, rows: 3, cols: 5, stepX: 0.30, stepZ: 0.17, rot: -0.10 },
      { lat: 33.7395, lon: -118.1930, rows: 3, cols: 4, stepX: 0.30, stepZ: 0.17, rot: 0.04 },
    ];
    const stacks = [];
    for (const ys of lbYards) {
      const [cx, cz] = latLonToWorld(ys.lat, ys.lon);
      const cs = Math.cos(ys.rot);
      const sn = Math.sin(ys.rot);
      for (let ri = 0; ri < ys.rows; ri++) {
        for (let ci = 0; ci < ys.cols; ci++) {
          if (rPort() < 0.14) continue;
          const lx = (ci - (ys.cols - 1) / 2) * ys.stepX;
          const lz = (ri - (ys.rows - 1) / 2) * ys.stepZ;
          stacks.push({
            wx: cx + lx * cs - lz * sn,
            wz: cz + lx * sn + lz * cs,
            l: 0.22 + rPort() * 0.09,
            w: 0.085 + rPort() * 0.03,
            h: 0.09 + rPort() * 0.06,
            rot: ys.rot,
            tone: stackTones[Math.floor(rPort() * stackTones.length)],
          });
        }
      }
    }
    if (stacks.length) {
      const smat = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.90, metalness: 0.02 });
      buildingMats.push(smat);
      const smesh = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), smat, stacks.length);
      const o = new T.Object3D();
      const col = new T.Color();
      for (let i = 0; i < stacks.length; i++) {
        const b = stacks[i];
        const g0 = Math.max(0.04, sampleElev(b.wx, b.wz));
        o.position.set(b.wx, g0 + b.h * 0.5, b.wz);
        o.scale.set(b.l, b.h + 0.12, b.w);
        o.rotation.set(0, b.rot, 0);
        o.updateMatrix();
        smesh.setMatrixAt(i, o.matrix);
        smesh.setColorAt(i, col.set(b.tone));
      }
      smesh.instanceMatrix.needsUpdate = true;
      if (smesh.instanceColor) smesh.instanceColor.needsUpdate = true;
      heroGroup.add(smesh);
      metrics.portContainers = stacks.length;
    }

    const craneGeo = new T.BoxGeometry(1, 1, 1);
    const lbCranes = [
      [33.7540, -118.2190, 0.2, 0.98, true],
      [33.7525, -118.2145, 0.2, 0.98, false],
      [33.7512, -118.2100, 0.2, 0.98, true],
      [33.7458, -118.2080, -0.1, 0.99, false],
      [33.7448, -118.2025, -0.1, 0.99, true],
      [33.7438, -118.1972, -0.1, 0.99, false],
      [33.7392, -118.1955, 0.05, 0.99, true],
      [33.7386, -118.1905, 0.05, 0.99, false],
    ];
    for (const [lat, lon, dx, dz, terra] of lbCranes) {
      const { wx, wz, g0 } = seatY(lat, lon);
      const cg = new T.Group();
      cg.position.set(wx, Math.max(0.05, g0), wz);
      cg.rotation.y = Math.atan2(-dz, dx);
      const fm = terra ? mTerra : mGlassSlate;
      const am = terra ? mGlassSlate : mTerra;
      const H = 0.48;
      for (const sx of [-0.06, 0.06]) {
        for (const sz of [-0.07, 0.07]) {
          const leg = new T.Mesh(craneGeo, fm);
          leg.scale.set(0.024, H + 0.10, 0.024);
          leg.position.set(sx, (H - 0.10) * 0.5, sz);
          cg.add(leg);
        }
      }
      const boom = new T.Mesh(craneGeo, am);
      boom.scale.set(0.52, 0.030, 0.040);
      boom.position.set(0.09, H * 0.72, 0);
      cg.add(boom);
      heroGroup.add(cg);
      stateBridgeLights.push(new T.Vector3(wx, Math.max(0.05, g0) + H + 0.05, wz));
      metrics.portCranes++;
    }
  }

  // --- 6) San Diego Skyline + Graceful Curved Coronado Bridge ---
  // One America Plaza (pointed obelisk crown)
  {
    const oap = addHeroBox(32.7155, -117.1690, 0.30, 1.56, 0.26, 0.08, mLimestone, false);
    const obelisk = new T.Mesh(new T.CylinderGeometry(0.015, 0.17, 0.38, 4).rotateY(Math.PI / 4), mLightGlass);
    obelisk.position.set(oap.wx, oap.topY + 0.19, oap.wz);
    heroGroup.add(obelisk);
    stateBeacons.push(new T.Vector3(oap.wx, oap.topY + 0.42, oap.wz));
  }
  // Symphony Towers
  addHeroBox(32.7180, -117.1580, 0.34, 1.52, 0.26, 0.08, mSandstone, false);
  // Manchester Grand Hyatt twins (waterfront)
  addHeroBox(32.7095, -117.1682, 0.28, 1.44, 0.24, 0.14, mLimestone, false);
  addHeroBox(32.7082, -117.1670, 0.26, 1.24, 0.22, 0.14, mLimestone, false);
  // Emerald Plaza cluster
  addHeroBox(32.7152, -117.1660, 0.28, 1.28, 0.24, 0.08, mGlassSlate, false);

  const sdLights = stateBridgeLights.length;
  // Coronado Bridge on its real line (OpenStreetMap): out of Coronado, round the bend, then north-east to Barrio Logan
  {
    const ctrlLL = [
      [32.6886, -117.1642, 0.08],
      [32.6867, -117.1603, 0.12],
      [32.6867, -117.1576, 0.17],
      [32.6882, -117.1547, 0.23],
      [32.6925, -117.1507, 0.28],
      [32.6958, -117.1474, 0.2],
      [32.6983, -117.1449, 0.09],
    ];
    const ctrlPts = ctrlLL.map(([lat, lon, lift]) => {
      const [wx, wz] = latLonToWorld(lat, lon);
      return new T.Vector3(wx, Math.max(0.06, sampleElev(wx, wz)) + lift, wz);
    });
    const curve = new T.CatmullRomCurve3(ctrlPts);
    const nSegs = 22;
    const deckPts = curve.getPoints(nSegs);
    const deckW = 0.18;
    const deckH = 0.055;
    const pierBase = -0.28;

    for (let i = 0; i < deckPts.length - 1; i++) {
      const A = deckPts[i];
      const B = deckPts[i + 1];
      const segLen = A.distanceTo(B);
      const seg = new T.Mesh(new T.BoxGeometry(deckW, deckH, segLen + 0.03), mBridgeBlue);
      seg.position.copy(A).lerp(B, 0.5);
      seg.lookAt(B);
      heroGroup.add(seg); sdOld.meshes.push(seg);

      // Subtle concrete piers under every other span
      if (i % 2 === 1 && i < deckPts.length - 2) {
        const yaw = Math.atan2(B.x - A.x, B.z - A.z);
        const ph = Math.max(0.16, A.y - pierBase - deckH * 0.4);
        const pier = new T.Mesh(new T.BoxGeometry(deckW * 0.68, ph, 0.055), mPier);
        pier.position.set(A.x, pierBase + ph * 0.5, A.z);
        pier.rotation.y = yaw;
        heroGroup.add(pier); sdOld.meshes.push(pier);
      }
      if (i % 2 === 0) {
        stateBridgeLights.push(new T.Vector3(A.x, A.y + deckH + 0.04, A.z));
      }
    }
    sdOld.from = sdLights; sdOld.to = stateBridgeLights.length;
    const apex = curve.getPoint(0.5);
    stateBeacons.push(new T.Vector3(apex.x, apex.y + 0.12, apex.z));
    metrics.statewideHeroLandmarks++;
  }

  const sacHeroFrom = heroGroup.children.length;
  // --- 7) Sacramento Landmarks: California State Capitol, Downtown Skyline, Gold Tower Bridge & I Street Bridge ---
  // California State Capitol at [38.5766, -121.4936]
  {
    const { wx, wz, g0 } = seatY(38.5766, -121.4936);
    const g = new T.Group();
    g.position.set(wx, g0 - HERO_SINK, wz);
    g.rotation.y = 0.14;
    const bodyH = 0.34 + HERO_SINK;
    const body = new T.Mesh(new T.BoxGeometry(0.42, bodyH, 0.72), capitolMat);
    body.position.y = bodyH * 0.5;
    const center = new T.Mesh(new T.BoxGeometry(0.48, bodyH + 0.06, 0.30), capitolMat);
    center.position.y = (bodyH + 0.06) * 0.5;
    const portico = new T.Mesh(new T.BoxGeometry(0.12, bodyH * 0.92, 0.24), mLimestone);
    portico.position.set(-0.26, bodyH * 0.46, 0);
    const drumBase = bodyH + 0.06;
    const drumH = 0.24;
    const drum = new T.Mesh(new T.CylinderGeometry(0.135, 0.145, drumH, 16), capitolMat);
    drum.position.y = drumBase + drumH * 0.5;
    const ring = new T.Mesh(new T.CylinderGeometry(0.16, 0.16, 0.035, 16), mLimestone);
    ring.position.y = drumBase + drumH * 0.90;
    const dome = new T.Mesh(new T.SphereGeometry(0.138, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.52).scale(1, 1.25, 1), capitolMat);
    dome.position.y = drumBase + drumH;
    const lanH = 0.12;
    const lantern = new T.Mesh(new T.CylinderGeometry(0.036, 0.042, lanH, 10), capitolMat);
    lantern.position.y = drumBase + drumH + 0.138 * 1.25 + lanH * 0.45;
    const finial = new T.Mesh(new T.SphereGeometry(0.038, 10, 8), mGold);
    finial.position.y = drumBase + drumH + 0.138 * 1.25 + lanH + 0.02;
    g.add(body, center, portico, drum, ring, dome, lantern, finial);
    g.scale.setScalar(0.74);
    heroGroup.add(g);
    stateSparkles.push(new T.Vector3(wx, g0 - HERO_SINK + drumBase + drumH + 0.34, wz));
    metrics.statewideHeroLandmarks++;
  }

  // Downtown Sacramento Skyline: Wells Fargo Center, US Bank Tower, Renaissance Tower + neighbors
  {
    // Wells Fargo Center (400 Capitol Mall) with signature copper vaulted crown
    const wf = addHeroBox(38.5785, -121.5023, 0.32, 1.38, 0.26, 0.14, mSandstone, true);
    const vault = new T.Mesh(new T.CylinderGeometry(0.13, 0.13, 0.32, 10, 1, false, 0, Math.PI), mCopper);
    vault.rotation.z = Math.PI / 2;
    vault.rotation.y = 0.14;
    vault.position.set(wf.wx, wf.topY, wf.wz);
    heroGroup.add(vault);

    // US Bank Tower (621 Capitol Mall) — cool glass-slate with louvred crest
    const usb = addHeroBox(38.5788, -121.4991, 0.30, 1.32, 0.24, 0.14, mGlassSlate, false);
    const crest = new T.Mesh(new T.BoxGeometry(0.28, 0.16, 0.08), mLightGlass);
    crest.position.set(usb.wx, usb.topY + 0.08, usb.wz);
    crest.rotation.y = 0.14;
    heroGroup.add(crest);

    // Renaissance Tower (801 K St) — granite/limestone with glass roof screen
    const ren = addHeroBox(38.5818, -121.4921, 0.30, 1.22, 0.26, 0.14, mLimestone, false);
    const screen = new T.Mesh(new T.BoxGeometry(0.28, 0.12, 0.24), mLightGlass);
    screen.position.set(ren.wx, ren.topY + 0.06, ren.wz);
    screen.rotation.y = 0.14;
    heroGroup.add(screen);

    // Supporting Capitol Mall towers (500 Capitol Mall & Park Tower)
    addHeroBox(38.5779, -121.5015, 0.26, 1.12, 0.22, 0.14, mLightGlass, false);
    addHeroBox(38.5785, -121.4903, 0.26, 1.04, 0.22, 0.14, mSandstone, false);
  }

  // Iconic Gold Tower Bridge at [38.5806, -121.5085] spanning the Sacramento River
  {
    const wLL = [38.5810, -121.5112];
    const eLL = [38.5802, -121.5058];
    const [wxW, wzW] = latLonToWorld(wLL[0], wLL[1]);
    const [wxE, wzE] = latLonToWorld(eLL[0], eLL[1]);
    const midX = (wxW + wxE) * 0.5;
    const midZ = (wzW + wzE) * 0.5;
    const dx = wxE - wxW;
    const dz = wzE - wzW;
    const len = Math.hypot(dx, dz);
    const yaw = Math.atan2(-dz, dx);
    const riverY = Math.max(0.08, sampleElev(midX, midZ)) + 0.08;
    const deckY = riverY + 0.09;
    const deckW = 0.13;
    const towerH = 0.27;
    const gap = Math.min(len * 0.42, 0.28);

    const tg = new T.Group();
    tg.position.set(midX, 0, midZ);
    tg.rotation.y = yaw;
    const deck = new T.Mesh(new T.BoxGeometry(len, 0.045, deckW), mBridgeDeck);
    deck.position.y = deckY;
    tg.add(deck);
    for (const s of [-1, 1]) {
      const rail = new T.Mesh(new T.BoxGeometry(len, 0.032, 0.016), mGoldDark);
      rail.position.set(0, deckY + 0.028, s * (deckW * 0.5));
      tg.add(rail);
    }
    for (const tx of [-gap * 0.5, gap * 0.5]) {
      const pier = new T.Mesh(new T.BoxGeometry(0.055, deckY + 0.28, deckW * 1.25), mPier);
      pier.position.set(tx, (deckY - 0.28) * 0.5, 0);
      tg.add(pier);
      for (const s of [-1, 1]) {
        const leg = new T.Mesh(new T.BoxGeometry(0.034, towerH, 0.034), mGold);
        leg.position.set(tx, deckY + towerH * 0.5, s * (deckW * 0.54));
        tg.add(leg);
      }
      const house = new T.Mesh(new T.BoxGeometry(0.052, 0.055, deckW + 0.05), mGold);
      house.position.set(tx, deckY + towerH + 0.02, 0);
      const cap = new T.Mesh(new T.BoxGeometry(0.060, 0.018, deckW + 0.06), mGoldDark);
      cap.position.set(tx, deckY + towerH + 0.055, 0);
      tg.add(house, cap);
    }
    // Lift span truss
    for (const s of [-1, 1]) {
      const truss = new T.Mesh(new T.BoxGeometry(gap, 0.045, 0.016), mGold);
      truss.position.set(0, deckY + 0.055, s * (deckW * 0.5));
      tg.add(truss);
    }
    heroGroup.add(tg);
    for (let i = 0; i <= 4; i++) {
      const u = i / 4;
      stateBridgeLights.push(new T.Vector3(wxW + dx * u, deckY + 0.06, wzW + dz * u));
    }
    stateBeacons.push(new T.Vector3(midX, deckY + towerH + 0.16, midZ));
    metrics.statewideHeroLandmarks++;
  }

  // I Street Bridge at [38.5868, -121.5072] (double-deck steel swing truss)
  {
    const wLL = [38.5872, -121.5098];
    const eLL = [38.5860, -121.5046];
    const [wxW, wzW] = latLonToWorld(wLL[0], wLL[1]);
    const [wxE, wzE] = latLonToWorld(eLL[0], eLL[1]);
    const midX = (wxW + wxE) * 0.5;
    const midZ = (wzW + wzE) * 0.5;
    const dx = wxE - wxW;
    const dz = wzE - wzW;
    const len = Math.hypot(dx, dz);
    const yaw = Math.atan2(-dz, dx);
    const riverY = Math.max(0.08, sampleElev(midX, midZ)) + 0.08;
    const lowY = riverY + 0.02;
    const deckW = 0.045;

    const ig = new T.Group();
    ig.position.set(midX, 0, midZ);
    ig.rotation.y = yaw;
    const lower = new T.Mesh(new T.BoxGeometry(len, 0.032, deckW), mTruss);
    lower.position.y = lowY;
    const upper = new T.Mesh(new T.BoxGeometry(len, 0.028, deckW * 1.12), mTruss);
    upper.position.y = lowY + 0.05;
    const camel = new T.Mesh(new T.BoxGeometry(len * 0.42, 0.045, deckW * 1.06), mTruss);
    camel.position.y = lowY + 0.085;
    const pivot = new T.Mesh(new T.CylinderGeometry(0.055, 0.068, lowY + 0.28, 12), mPier);
    pivot.position.y = (lowY - 0.28) * 0.5;
    ig.add(lower, upper, pivot);
    heroGroup.add(ig);
    stateBridgeLights.push(new T.Vector3(midX, lowY + 0.26, midZ));
    metrics.statewideHeroLandmarks++;
  }

  // these stand tall for the wide views; the close-up brings its own, nearer to life size
  const sacHeroes = heroGroup.children.slice(sacHeroFrom);

  // --- 8) Crisp Regional Hub Hero Accents (Fresno, Santa Barbara, Riverside, Redding, Pasadena) ---
  addHeroBox(36.7348, -119.7895, 0.28, 0.96, 0.24, 0.46, mSandstone, false); // Fresno Pacific Southwest Bldg
  addHeroBox(36.7365, -119.7868, 0.26, 0.78, 0.22, 0.46, mLimestone, false);
  {
    // Santa Barbara County Courthouse Spanish tower (terracotta roof + ivory clock tower)
    const sb = addHeroBox(34.4243, -119.7022, 0.22, 0.58, 0.22, 0.58, mWhite, false);
    const roof = new T.Mesh(new T.CylinderGeometry(0.015, 0.17, 0.16, 4).rotateY(Math.PI / 4), mTerra);
    roof.position.set(sb.wx, sb.topY + 0.08, sb.wz);
    heroGroup.add(roof);
  }
  addHeroBox(33.9835, -117.3725, 0.34, 0.52, 0.28, 0.48, mTerra, false); // Riverside Mission Inn terracotta accent
  {
    // Redding Sundial Bridge white angled pylon
    const { wx, wz, g0 } = seatY(40.5913, -122.3775);
    const pylon = new T.Mesh(new T.CylinderGeometry(0.015, 0.055, 0.78, 6), mWhite);
    pylon.position.set(wx, g0 + 0.34, wz);
    pylon.rotation.z = -0.34;
    heroGroup.add(pylon);
    stateSparkles.push(new T.Vector3(wx, g0 + 0.72, wz));
    metrics.statewideHeroLandmarks++;
  }

  // ---- A5. Statewide Night Sparkles, Bridge Deck Lights & Aviation Beacons
  const sparkleMesh = addLightInstanced(statewideGroup, stateSparkles, 0.075, '#ffc67a', 0.84);
  const deckMesh = addLightInstanced(statewideGroup, stateBridgeLights, 0.056, '#ffbe62', 0.92);
  const beaconMesh = addLightInstanced(statewideGroup, stateBeacons, 0.078, '#ff5640', 0.98);
  metrics.nightSparkles = stateSparkles.length;
  metrics.bridgeLights = stateBridgeLights.length;
  metrics.aviationBeacons = stateBeacons.length;

  // =========================================================================
  // PART B — Lazy In-Map Sacramento Close-Up (0 bytes until triggered)
  // =========================================================================
  const sacHeroKeep = [
    [38.5766, -121.4936, 0.34], // State Capitol
    [38.5785, -121.5023, 0.22], // Wells Fargo Center
    [38.5788, -121.4991, 0.20], // US Bank Tower
    [38.5818, -121.4921, 0.20], // Renaissance Tower
    [38.5806, -121.5085, 0.44], // Tower Bridge
    [38.5866, -121.5072, 0.22], // I Street Bridge
  ].map(([lat, lon, r]) => [...latLonToWorld(lat, lon), r]);

  const clearSacHero = (wx, wz) => sacHeroKeep.every(([kx, kz, kr]) => Math.hypot(wx - kx, wz - kz) > kr);

  function buildSacramentoDetail(sacMap, sacBlocksBuf, sacTerrainBuf) {
    const sacLightPts = [];
    const sacCrestPts = [];

    // ---- B0. City ground: one painted sheet from the public 40 m grid (rivers, parks, districts) with every
    //          street drawn on it, draped on the valley floor and feathered out into the statewide terrain.
    let padAlphaAt = () => 1;
    if (sacMap.meta?.grid) {
      const G = sacMap.meta.grid, n = G.nx * G.ny;
      padAlphaAt = (sx, sy) => {
        const u = (sx - G.x0) / (G.nx * G.cell), v = (sy - G.y0) / (G.ny * G.cell);
        const f = (t) => { const q = Math.max(0, Math.min(1, Math.min(t, 1 - t) / 0.17)); return q * q * (3 - 2 * q); };
        return f(u) * f(v);
      };
      if (sacTerrainBuf) {
      const gSdf = new Int8Array(sacTerrainBuf, n * 2, n);
      const gCov = new Uint8Array(sacTerrainBuf, n * 3, n);
      const K = isPhone ? 3 : 4, CW = G.nx * K, CH = G.ny * K;
      const cv = document.createElement('canvas'); cv.width = CW; cv.height = CH;
      const cx2 = cv.getContext('2d');
      const img = cx2.createImageData(CW, CH), px = img.data;
      // ground tones by land cover: 0 open city, 1 park, 2 woods, 4 sand/grass, 5 industrial, 6 homes, 7/10 commercial, 9 fields
      const TONE = { 0: [200, 191, 171], 1: [140, 176, 116], 2: [104, 146, 96], 3: [192, 185, 168], 4: [198, 190, 136], 5: [172, 168, 162],
        6: [208, 197, 174], 7: [188, 184, 178], 8: [192, 185, 168], 9: [172, 182, 128], 10: [182, 180, 176] };
      const WATER = [78, 132, 160], WATER_EDGE = [118, 166, 180];
      const sdfAt = (fx, fy) => {
        const x0 = Math.max(0, Math.min(G.nx - 2, Math.floor(fx))), y0 = Math.max(0, Math.min(G.ny - 2, Math.floor(fy)));
        const tx = Math.max(0, Math.min(1, fx - x0)), ty = Math.max(0, Math.min(1, fy - y0)), k = y0 * G.nx + x0;
        return (gSdf[k] * (1 - tx) + gSdf[k + 1] * tx) * (1 - ty) + (gSdf[k + G.nx] * (1 - tx) + gSdf[k + G.nx + 1] * tx) * ty;
      };
      const sm = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
      for (let y = 0; y < CH; y++) {
        const fy = (CH - 1 - y) / K;                       // canvas row 0 is the north edge
        for (let x = 0; x < CW; x++) {
          const fx = x / K, o = (y * CW + x) * 4;
          const ci = Math.min(G.ny - 1, Math.round(fy)) * G.nx + Math.min(G.nx - 1, Math.round(fx));
          const t = TONE[gCov[ci]] || TONE[0];
          const sd = sdfAt(fx, fy), wet = 1 - sm(-0.6, 0.6, sd), rim = 1 - sm(0.4, 2.2, Math.abs(sd));
          const grain = ((x * 7 + y * 13) % 5 - 2) * 0.9;
          let r = t[0] + grain, g = t[1] + grain, b = t[2] + grain;
          const wr = WATER[0] + (WATER_EDGE[0] - WATER[0]) * rim, wg = WATER[1] + (WATER_EDGE[1] - WATER[1]) * rim, wb = WATER[2] + (WATER_EDGE[2] - WATER[2]) * rim;
          px[o] = r + (wr - r) * wet; px[o + 1] = g + (wg - g) * wet; px[o + 2] = b + (wb - b) * wet;
          // feather: fully there in the middle, gone by the edge of the data
          const ex = Math.min(x, CW - 1 - x) / CW, ey = Math.min(y, CH - 1 - y) / CH;
          px[o + 3] = 255 * sm(0.0, 0.17, ex) * sm(0.0, 0.17, ey);
        }
      }
      cx2.putImageData(img, 0, 0);
      // streets on a second canvas, then composited so they take the sheet's feather and stay off the water
      const sv = document.createElement('canvas'); sv.width = CW; sv.height = CH;
      const sx2 = sv.getContext('2d');
      const X = (mx) => (mx / 1000 - G.x0) / G.cell * K, Y = (my) => CH - 1 - (my / 1000 - G.y0) / G.cell * K;
      sx2.lineCap = 'round'; sx2.lineJoin = 'round';
      const stroke = (lines, width, color) => {
        sx2.strokeStyle = color; sx2.lineWidth = width * K / 4; sx2.beginPath();
        for (const ln of lines || []) { sx2.moveTo(X(ln[0]), Y(ln[1])); for (let q = 2; q < ln.length; q += 2) sx2.lineTo(X(ln[q]), Y(ln[q + 1])); }
        sx2.stroke();
      };
      const R = sacMap.roads || {};
      stroke(R.minor, 1.5, 'rgba(250,246,236,0.86)');
      stroke(R.tertiary, 2.3, 'rgba(252,249,240,0.95)');
      stroke(R.secondary, 3.4, '#b9b2a4'); stroke(R.secondary, 2.4, '#fdfaf2');
      stroke(R.primary, 4.6, '#aaa293'); stroke(R.primary, 3.4, '#fff6dc');
      stroke((sacMap.lines || {}).rail, 1.4, 'rgba(96,92,88,0.8)');
      stroke(R.motorway, 6.6, '#8f8676'); stroke(R.motorway, 4.8, '#f3cf8a');
      stroke((sacMap.bridges || []).map((b) => b.p), 3.6, '#fdfaf2');
      cx2.globalCompositeOperation = 'source-atop';
      cx2.drawImage(sv, 0, 0);
      cx2.globalCompositeOperation = 'source-over';
      const gtex = new T.CanvasTexture(cv);
      gtex.colorSpace = T.SRGBColorSpace; gtex.anisotropy = 8; gtex.generateMipmaps = true;
      const NX = 56, NY = 48, gp = [], gu = [], gi = [];
      for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) {
        const [wx, wz] = sacKmToCal(G.x0 + (i / NX) * (G.nx - 1) * G.cell, G.y0 + (j / NY) * (G.ny - 1) * G.cell);
        gp.push(wx, Math.max(0.08, sampleElev(wx, wz)) + 0.13, wz); gu.push(i / NX, j / NY);
      }
      for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1; gi.push(a, b, c, b, d, c); }
      const gg = new T.BufferGeometry();
      gg.setAttribute('position', new T.Float32BufferAttribute(gp, 3)); gg.setAttribute('uv', new T.Float32BufferAttribute(gu, 2));
      gg.setIndex(gi); gg.computeVertexNormals();
      // after dark the streets carry the light: the street drawing doubles as the sheet's glow
      const ntex = new T.CanvasTexture(sv); ntex.colorSpace = T.SRGBColorSpace; ntex.anisotropy = 8;
      const groundMat = new T.MeshStandardMaterial({ map: gtex, emissiveMap: ntex, emissive: new T.Color('#ffae5c'), emissiveIntensity: 0, transparent: true, depthWrite: false, roughness: 0.95, metalness: 0,
        side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -8 });
      sacGroundMat = groundMat;
      const ground = new T.Mesh(gg, groundMat); ground.renderOrder = 3;
      sacDetailGroup.add(ground);
      metrics.sacGround = `${CW}x${CH}`;
      }
      // trees: Sacramento's street and park canopy, from the public tree points
      const tp = sacMap.trees || [], stepT = isPhone ? 4 : 2, nT = Math.floor(tp.length / 2 / stepT) ;
      if (nT) {
        const tMat = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.95, flatShading: true });
        buildingMats.push(tMat);
        const tMesh = new T.InstancedMesh(new T.IcosahedronGeometry(1, 0), tMat, nT);
        const to = new T.Object3D(), tc = new T.Color(), GREENS = ['#6f9a5e', '#5c8a55', '#83a868'];
        for (let i = 0; i < nT; i++) {
          const [wx, wz] = sacKmToCal(tp[i * 2 * stepT] / 1000, tp[i * 2 * stepT + 1] / 1000);
          const r = padAlphaAt(tp[i * 2 * stepT] / 1000, tp[i * 2 * stepT + 1] / 1000) < 0.5 ? 0 : 0.030 + ((i * 37) % 11) * 0.0022;
          to.position.set(wx, Math.max(0.08, sampleElev(wx, wz)) + 0.13 + r * 0.9, wz); to.scale.set(r, r * 1.25, r); to.updateMatrix();
          tMesh.setMatrixAt(i, to.matrix); tMesh.setColorAt(i, tc.set(GREENS[i % 3]));
        }
        tMesh.instanceMatrix.needsUpdate = true; if (tMesh.instanceColor) tMesh.instanceColor.needsUpdate = true;
        sacDetailGroup.add(tMesh);
        metrics.sacTrees = nT;
      }
    }

    // ---- B1. Real public OSM Sacramento motorways + primary + secondary streets draped on sampleElev
    const buildSacStreets = (lines, widthKm, colorHex, liftY, polyFactor, polyUnits, maxSubdiv, skipShort = 0.015) => {
      const pos = [];
      let segCount = 0;
      for (const line of lines) {
        for (let q = 2; q < line.length; q += 2) {
          const ax = line[q - 2] / 1000;
          const ay = line[q - 1] / 1000;
          const bx = line[q] / 1000;
          const by = line[q + 1] / 1000;
          const [wax, waz] = sacKmToCal(ax, ay);
          const [wbx, wbz] = sacKmToCal(bx, by);
          const dx = wbx - wax;
          const dz = wbz - waz;
          const len = Math.hypot(dx, dz);
          if (len < skipShort) continue;
          const steps = Math.max(1, Math.min(maxSubdiv, Math.ceil(len / 0.38)));
          const nx = (-dz / len) * (widthKm * 0.5);
          const nz = (dx / len) * (widthKm * 0.5);
          for (let s = 0; s < steps; s++) {
            const u0 = s / steps;
            const u1 = (s + 1) / steps;
            const p0x = wax + dx * u0;
            const p0z = waz + dz * u0;
            const p1x = wax + dx * u1;
            const p1z = waz + dz * u1;
            const y0 = Math.max(
              0.08,
              sampleElev(p0x, p0z),
              sampleElev(p0x + nx, p0z + nz),
              sampleElev(p0x - nx, p0z - nz),
            ) + liftY;
            const y1 = Math.max(
              0.08,
              sampleElev(p1x, p1z),
              sampleElev(p1x + nx, p1z + nz),
              sampleElev(p1x - nx, p1z - nz),
            ) + liftY;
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
        polygonOffsetFactor: polyFactor,
        polygonOffsetUnits: polyUnits,
      });
      streetMats.push(mat);
      const mesh = new T.Mesh(geo, mat);
      mesh.renderOrder = 3;
      sacDetailGroup.add(mesh);
      return segCount;
    };

    const roads = sacMap.roads || {};
    let totalSegs = 0;
    if (!metrics.sacGround) {
      totalSegs += buildSacStreets(roads.motorway || [], 0.135, '#4c4842', 0.26, -4, -6, 4, 0.018);
      totalSegs += buildSacStreets(roads.primary || [], 0.088, '#625d56', 0.22, -3, -5, 4, 0.018);
      totalSegs += buildSacStreets(roads.secondary || [], 0.062, '#78726a', 0.19, -2, -4, 3, isPhone ? 0.045 : 0.022);
    } else {
      totalSegs = ['motorway', 'primary', 'secondary', 'tertiary', 'minor'].reduce((a, k) => a + (roads[k] || []).length, 0);
    }
    metrics.sacStreetSegments = totalSegs;

    // ---- B2. Spatial-cell-thinned real public Sacramento buildings (~3,000 desktop / ~900 procedural phone fallback)
    //          + tall footprints from map.json
    const SAC_HIGH = ['#e5dfd2', '#7f96a4', '#d9c8ae', '#a9bcc5', '#cfc5b6'];
    const SAC_MID = ['#ede7db', '#dccfb9', '#c8c2b6', '#b4c3ca', '#d9c3a4', '#c08a72'];
    const SAC_LOW = ['#f1ece2', '#e4dac8', '#d3c4ab', '#c2ad94', '#d6d9d6', '#c9967c', '#b9c2c6'];
    const rSac = makeRng(385816);
    const sacBlocks = [];

    if (sacBlocksBuf) {
      // Exact blocks.bin planar layout (n * 9 bytes):
      // Int16 x (m), Int16 y (m), Uint8 w (0.5 m), Uint8 d (0.5 m), Uint8 ang (pi/256), Uint16 h (0.1 m)
      const nB = sacMap.meta.blocks;
      const dv = new DataView(sacBlocksBuf);
      const cellSet = new Set();
      for (let i = 0; i < nB; i++) {
        const sx = dv.getInt16(i * 2, true) / 1000;
        const sy = dv.getInt16(nB * 2 + i * 2, true) / 1000;
        const hM = dv.getUint16(nB * 7 + i * 2, true) / 10;
        // Organic radial feathering past 3.5 km from Downtown so Sacramento has zero square tile edge
        const rDist = Math.hypot(sx, sy);
        if (rDist > 7.6 || padAlphaAt(sx, sy) < 0.6) continue;
        if (rDist > 4.6 && hM < 18 && rSac() > Math.max(0.05, 1 - (rDist - 4.6) / 3.0)) continue;
        const cellSz = (hM >= 26 ? 0.045 : hM >= 16 ? 0.06 : 0.078) * (isPhone ? 1.9 : 1);
        const key = `${Math.floor(sx / cellSz)},${Math.floor(sy / cellSz)}`;
        if (cellSet.has(key)) continue;
        cellSet.add(key);

        const [wx, wz] = sacKmToCal(sx, sy);
        if (!clearSacHero(wx, wz)) continue;
        const rawW = dv.getUint8(nB * 4 + i) / 2000;
        const rawD = dv.getUint8(nB * 5 + i) / 2000;
        const ang = (dv.getUint8(nB * 6 + i) / 256) * Math.PI;
        const w = Math.max(0.030, Math.min(0.16, rawW * 1.2));
        const d = Math.max(0.028, Math.min(0.14, rawD * 1.2));
        // homes are low and wide; only real mid-rises and towers get height
        const h = Math.min(1.10, hM < 14 ? 0.012 + hM * 0.0022 : 0.043 + (hM - 14) * 0.0075);
        const pal = hM >= 32 ? SAC_HIGH : hM >= 16 ? SAC_MID : SAC_LOW;
        sacBlocks.push({
          wx,
          wz,
          w,
          d,
          h,
          rot: ang,
          tone: pal[Math.floor(rSac() * pal.length)],
        });
        if (hM >= 22 || rSac() < 0.06) {
          sacLightPts.push(new T.Vector3(wx, Math.max(0.06, sampleElev(wx, wz)) + h + 0.05, wz));
        }
      }
      metrics.sacBlocks = sacBlocks.length;
    } else {
      // Lightweight ~900 procedural street-aligned fallback for mobile phones (0 bytes for blocks.bin)
      const cellSet = new Set();
      const targetPhone = 900;
      const roadSets = [
        [roads.primary || [], 0, 0.20],
        [roads.secondary || [], 1, 0.26],
      ];
      for (const [lines, rank, stepKm] of roadSets) {
        if (sacBlocks.length >= targetPhone) break;
        for (const line of lines) {
          if (sacBlocks.length >= targetPhone) break;
          for (let q = 2; q < line.length; q += 2) {
            if (sacBlocks.length >= targetPhone) break;
            const ax = line[q - 2] / 1000;
            const ay = line[q - 1] / 1000;
            const bx = line[q] / 1000;
            const by = line[q + 1] / 1000;
            const dx = bx - ax;
            const dy = by - ay;
            const segL = Math.hypot(dx, dy);
            if (segL < 0.04) continue;
            const ang = Math.atan2(-dy, dx);
            const nx2 = -dy / segL;
            const ny2 = dx / segL;
            const steps = Math.max(1, Math.min(8, Math.ceil(segL / stepKm)));
            for (let s = 0; s < steps && sacBlocks.length < targetPhone; s++) {
              const u = (s + 0.5) / steps;
              const mx = ax + dx * u;
              const my = ay + dy * u;
              for (const side of [-1, 1]) {
                if (sacBlocks.length >= targetPhone) break;
                const off = 0.07 + rSac() * 0.05;
                const sx = mx + nx2 * side * off;
                const sy = my + ny2 * side * off;
                const distCore = Math.hypot(sx + 0.45, sy - 0.45);
                const cellSz = distCore < 2.2 ? 0.18 : 0.34;
                const key = `${Math.floor(sx / cellSz)},${Math.floor(sy / cellSz)}`;
                if (cellSet.has(key)) continue;
                cellSet.add(key);

                const [wx, wz] = sacKmToCal(sx, sy);
                if (!clearSacHero(wx, wz)) continue;
                const coreBoost = Math.max(0, 1 - distCore / 2.6);
                const h = 0.08 + rSac() * 0.09 + coreBoost * coreBoost * (0.28 + rSac() * 0.30);
                const pal = coreBoost > 0.45 ? SAC_MID : SAC_LOW;
                sacBlocks.push({
                  wx,
                  wz,
                  w: 0.08 + rSac() * 0.07 + (rank === 0 ? 0.02 : 0),
                  d: 0.07 + rSac() * 0.06,
                  h,
                  rot: ang,
                  tone: pal[Math.floor(rSac() * pal.length)],
                });
                if (rSac() < (coreBoost > 0.35 ? 0.16 : 0.07)) {
                  sacLightPts.push(new T.Vector3(wx, Math.max(0.06, sampleElev(wx, wz)) + h + 0.05, wz));
                }
              }
            }
          }
        }
      }
      metrics.sacBlocks = sacBlocks.length;
    }

    // Tall footprints from map.json (oriented from real OSM polygon footprints)
    let tallAdded = 0;
    for (const t of sacMap.tall || []) {
      if (!t.p || t.p.length < 6) continue;
      const pts = [];
      let cx = 0;
      let cy = 0;
      for (let q = 0; q < t.p.length; q += 2) {
        const px = t.p[q] / 1000;
        const py = t.p[q + 1] / 1000;
        pts.push([px, py]);
        cx += px;
        cy += py;
      }
      cx /= pts.length;
      cy /= pts.length;

      const [wx, wz] = sacKmToCal(cx, cy);
      if (!clearSacHero(wx, wz) || padAlphaAt(cx, cy) < 0.6) continue;

      // Determine longest footprint edge for exact building orientation & width/depth
      let bestL = 0;
      let ux = 1;
      let uy = 0;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        if (L > bestL) {
          bestL = L;
          ux = (b[0] - a[0]) / L;
          uy = (b[1] - a[1]) / L;
        }
      }
      let maxA = 0;
      let maxB = 0;
      for (const [px, py] of pts) {
        const rx = px - cx;
        const ry = py - cy;
        maxA = Math.max(maxA, Math.abs(rx * ux + ry * uy));
        maxB = Math.max(maxB, Math.abs(-rx * uy + ry * ux));
      }
      const w = Math.max(0.075, Math.min(0.24, maxA * 2.1));
      const d = Math.max(0.068, Math.min(0.22, maxB * 2.1));
      const hM = t.h || 24;
      const h = Math.max(0.14, Math.min(1.22, hM * 0.0082));
      const tone = t.c || (hM >= 40 ? SAC_HIGH : SAC_MID)[Math.floor(rSac() * 4)];
      sacBlocks.push({
        wx,
        wz,
        w,
        d,
        h,
        rot: Math.atan2(-uy, ux),
        tone,
      });
      tallAdded++;

      if (t.k === 'crest' || t.k === 'spire') {
        sacCrestPts.push(new T.Vector3(wx, Math.max(0.06, sampleElev(wx, wz)) + h + 0.06, wz));
      } else if (hM >= 28) {
        sacLightPts.push(new T.Vector3(wx, Math.max(0.06, sampleElev(wx, wz)) + h + 0.05, wz));
      }
    }
    metrics.sacTallFootprints = tallAdded;

    if (sacBlocks.length) {
      const sacMat = new T.MeshStandardMaterial({
        color: '#ffffff',
        roughness: 0.90,
        metalness: 0.02,
      });
      buildingMats.push(sacMat); litWindows(sacMat, 0.026, 0.46, 3.5, 0.66);
      const mesh = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), sacMat, sacBlocks.length);
      const o = new T.Object3D();
      const col = new T.Color();
      const sink = 0.20;
      for (let i = 0; i < sacBlocks.length; i++) {
        const b = sacBlocks[i];
        // stand on the painted city ground (it rides 0.13 above the valley floor), not under it
        const g0 = Math.max(0.08, sampleElev(b.wx, b.wz)) + (metrics.sacGround ? 0.13 : 0);
        o.position.set(b.wx, g0 - sink + (b.h + sink) * 0.5, b.wz);
        o.scale.set(b.w, b.h + sink, b.d);
        o.rotation.set(0, b.rot, 0);
        o.updateMatrix();
        mesh.setMatrixAt(i, o.matrix);
        mesh.setColorAt(i, col.set(b.tone));
      }
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
      sacDetailGroup.add(mesh);
    }

    // Golden 1 Center landmark from map.json marks.golden1 footprint
    if (sacMap.marks?.golden1?.p?.length >= 6) {
      const p = sacMap.marks.golden1.p;
      let gx = 0;
      let gy = 0;
      const m = p.length / 2;
      for (let q = 0; q < p.length; q += 2) {
        gx += p[q] / 1000;
        gy += p[q + 1] / 1000;
      }
      gx /= m;
      gy /= m;
      const [wx, wz] = sacKmToCal(gx, gy);
      const g0 = Math.max(0.05, sampleElev(wx, wz));
      const arenaMat = new T.MeshStandardMaterial({ color: '#d7d3ca', roughness: 0.84, metalness: 0.06 });
      buildingMats.push(arenaMat);
      const arena = new T.Mesh(new T.CylinderGeometry(0.16, 0.19, 0.34, 10), arenaMat);
      arena.scale.set(1.22, 1, 0.92);
      arena.position.set(wx, g0 - 0.12 + 0.17, wz);
      arena.rotation.y = 0.14;
      sacDetailGroup.add(arena);
      sacLightPts.push(new T.Vector3(wx, g0 + 0.28, wz));
    }

    // Sacramento close-up night lights & soft downtown pool
    addLightInstanced(sacDetailGroup, sacLightPts, 0.014, '#ffd9a0', 0.9);
    addLightInstanced(sacDetailGroup, sacCrestPts, 0.026, '#8fbdf0', 0.90);

    const glowTex = makeGlowTexture();
    const poolMat = new T.MeshBasicMaterial({
      color: '#ffb462',
      map: glowTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: T.AdditiveBlending,
      toneMapped: false,
    });
    poolMat.visible = false;
    nightAddMats.push({ mat: poolMat, k: 0.28 });
    const [pWx, pWz] = latLonToWorld(38.5790, -121.4955);
    const pool = new T.Mesh(new T.PlaneGeometry(5.6, 5.6), poolMat);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(pWx, Math.max(0.10, sampleElev(pWx, pWz)) + 0.16, pWz);
    pool.renderOrder = 5;
    sacDetailGroup.add(pool);

    applyNight(currentNight);
  }

  async function ensureSacramentoLoaded() {
    if (sacStatus === 'ready') return true;
    if (sacLoadPromise) return sacLoadPromise;
    sacStatus = 'loading';
    metrics.sacStatus = 'loading';
    const t0 = performance.now();

    sacLoadPromise = (async () => {
      try {
        // homes for streets the building file has no footprints on
        const lotsReady = !hasGround || typeof DecompressionStream === 'undefined' ? null : Promise.all([
          fetch('./ground/sac-lots.bin.gz?v=pass33-dec25').then((r) => (r.ok ? new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer() : null)),
          fetch('./ground/sac-meta.json?v=pass33-dec25').then((r) => (r.ok ? r.json() : null)),
        ]).then(([b, m]) => (b && m ? { b, m } : null)).catch(() => null);
        if (hasGround) void loadSacCover();
        const fetches = [
          fetch('./sac-public-data/map.json').then((r) => {
            if (!r.ok) throw new Error(`sac-public-data/map.json: ${r.status}`);
            return r.json();
          }),
        ];
        metrics.sacAssetsLoaded = ['sac-public-data/map.json'];

        fetches.push(
          hasGround ? null : fetch('./sac-public-data/terrain.bin').then((r) => (r.ok ? r.arrayBuffer() : null)).catch(() => null),      // the finer ground sheet replaces it
        );
        {
          fetches.push(
            fetch('./sac-public-data/blocks.bin').then((r) => {
              if (!r.ok) throw new Error(`sac-public-data/blocks.bin: ${r.status}`);
              return r.arrayBuffer();
            }),
          );
          metrics.sacAssetsLoaded.push('sac-public-data/blocks.bin');
        }

        const [sacMap, sacTerrainBuf, sacBlocksBuf] = await Promise.all(fetches), lots = await lotsReady;
        if (hasGround) {
          const city = await buildSacCity({ map: sacMap, blocks: sacBlocksBuf, lots, cover: await loadSacCover(), sampleElev, toWorld: sacKmToCal, latLonToWorld, isPhone, rng: makeRng(385816) });
          // shaders first, then one part per frame: everything at once would hold the page for most of a second
          await warm?.(city.group)?.catch?.(() => {});
          const parts = [...city.group.children];
          for (const m of parts) m.visible = false;
          parts.sort((a, b) => Number(Boolean(b.isGroup)) - Number(Boolean(a.isGroup)));      // the Capitol and the bridges stand first
          sacDetailGroup.add(city.group);
          const reveal = () => { const m = parts.shift(); if (!m) return; m.visible = true; onDirty?.(); if (parts[0] && !parts[0].isInstancedMesh && !m.isInstancedMesh) reveal(); else requestAnimationFrame(reveal); };
          requestAnimationFrame(() => { reveal(); metrics.sacLandmarks = true; });
          Object.assign(metrics, city.stats, { sacGround: 'sheet' });
          addLightInstanced(sacDetailGroup, city.beacons, 0.007, '#ff5640', 0.95);
          applyNight(currentNight);
        } else { buildSacramentoDetail(sacMap, sacBlocksBuf || null, sacTerrainBuf || null); metrics.sacLandmarks = true; }
        sacStatus = 'ready';
        metrics.sacStatus = 'ready';
        metrics.sacLoadMs = Math.round(performance.now() - t0);
        onDirty?.();
        return true;
      } catch (err) {
        sacStatus = 'error';
        metrics.sacStatus = 'error';
        console.error('[statewide-cities] Failed to load public Sacramento assets:', err);
        return false;
      }
    })();

    return sacLoadPromise;
  }

  function update({ zoom, targetX, targetZ, activePreset }) {
    const distToSacKm = Math.hypot(targetX - sacCenterX, targetZ - sacCenterZ);

    const wantSacLoad = activePreset === 'sacramento' || (zoom >= 5.2 && distToSacKm < 35);
    if (wantSacLoad && sacStatus === 'idle') {
      void ensureSacramentoLoaded();
    }

    const wantStateVisible = zoom >= 1.55;
    const wantSacVisible = sacStatus === 'ready'
      && (activePreset === 'sacramento' || (zoom >= 4.8 && distToSacKm < 45));
    const wantGroupVisible = wantStateVisible || wantSacVisible;

    let changed = towerMats.length ? growFor(zoom) : false;
    if (tallShow.value !== yielded) {      // the two landmarks drawn whole in the wide view shrink away as the close-up's own rise
      yielded = tallShow.value; changed = true; const k = 1 - Math.min(1, yielded * 1.4), [x0, z0, x1, z1] = closeBox.value.toArray();
      for (const m of heroGroup.children) if (!m.isInstancedMesh && !hubOf(m.position.x, m.position.z) && m.position.x > x0 && m.position.x < x1 && m.position.z > z0 && m.position.z < z1) { m.userData.whole ||= m.scale.clone(); m.scale.copy(m.userData.whole).multiplyScalar(Math.max(0.001, k)); m.visible = k > 0; }
    }
    if (statewideGroup.visible !== wantStateVisible) {
      statewideGroup.visible = wantStateVisible;
      changed = true;
    }
    if (sacDetailGroup.visible !== wantSacVisible) {
      sacDetailGroup.visible = wantSacVisible;
      if (hasGround) for (const m of sacHeroes) m.visible = !wantSacVisible;
      changed = true;
    }
    if (group.visible !== wantGroupVisible) {
      group.visible = wantGroupVisible;
      changed = true;
    }
    // the statewide lamps are drawn for wide views; up close they would sit on the city as big dots
    if (sparkleMesh && sparkleMesh.visible !== (zoom < 14)) {
      for (const q of [sparkleMesh, deckMesh, beaconMesh]) if (q) q.visible = zoom < 14;
      changed = true;
    }
    if (cityMeshRef) {
      const wantCount = stateBlocks.length - (wantSacVisible ? standInCount : 0);
      if (cityMeshRef.count !== wantCount) { cityMeshRef.count = wantCount; changed = true; }
    }
    if (changed) onDirty?.();
  }

  // Once the finer Southern California ground is in place, everything built on the old ground there moves to its
  // height. The city pads, the San Diego Bay ribbon and the made-up blocks give way to the painted city and to the
  // real tall buildings of the area (towers: OpenStreetMap footprint boxes and heights, drawn taller than life).
  const CORES = [[34.0512, -118.2550, 1.6], [34.0575, -118.4163, 0.9], [33.7675, -118.1915, 0.9], [32.7135, -117.1650, 1.4], [34.1184, -118.3004, 0.3], [34.1031, -118.3262, 0.3]]
    .map(([lat, lon, r]) => [...latLonToWorld(lat, lon), r]);
  const inCore = (x, z) => CORES.some(([cx, cz, r]) => Math.hypot(x - cx, z - cz) < r);
  // From far off each centre shows only its tallest real buildings, set apart enough to read one by one and drawn larger, on
  // their own ground: they spread only a little, from a fixed corner that keeps San Diego and Long Beach on the shore. Each
  // comes back to its real place and size on the way in, and every other tall building joins it.
  // centre, reach in km, fixed corner, then from far off: spread, breadth, height, lowest building in metres, least gap in km
  const HUBS = [
    [34.0512, -118.2550, 1.6, 34.0512, -118.2550, 2.4, 3.3, 3.6, 95, 0.18],      // downtown Los Angeles
    [34.0575, -118.4163, 0.9, 34.0575, -118.4163, 2.1, 2.3, 3.0, 95, 0.16],      // Century City
    [33.7675, -118.1915, 0.9, 33.7650, -118.1915, 1.9, 2.6, 3.7, 70, 0.16],      // Long Beach
    [32.7135, -117.1650, 1.4, 32.7110, -117.1715, 1.75, 2.8, 4.0, 95, 0.22],      // San Diego
    [34.0617, -118.3030, 1.7, 34.0617, -118.3030, 1.3, 2.9, 4.0, 62, 0.40],      // Koreatown, along Wilshire
    [34.0620, -118.3520, 1.7, 34.0620, -118.3520, 1.3, 2.9, 4.0, 62, 0.40],      // Miracle Mile
    [34.0605, -118.4400, 1.3, 34.0605, -118.4400, 1.3, 2.8, 3.6, 80, 0.36],      // Westwood
  ].map(([la, lo, reach, aLa, aLo, spread, broad, high, least, gap]) => {
    const [x, z] = latLonToWorld(la, lo), [ax, az] = latLonToWorld(aLa, aLo);
    return { x, z, reach, ax, az, spread, broad, high, least: least / 1000, gap };
  });
  // downtown's landmark towers above, and the real building each one is: as placed there, then its mapped middle, height in metres and how high it is modelled
  const REAL = [[34.0510, -118.2545, 34.05107, -118.25442, 310, 2.51], [34.0500, -118.2595, 34.05013, -118.2601, 263, 2.18], [34.0493, -118.2568, 34.04923, -118.25699, 263, 2.15], [34.0512, -118.2512, 34.05146, -118.25165, 228, 1.94], [34.0522, -118.2520, 34.05227, -118.2514, 176, 1.48],
    [34.0503, -118.2530, 34.05007, -118.25307, 228, 1.88], [34.0508, -118.2560, 34.0508, -118.25764, 212, 1.68], [34.0518, -118.2566, 34.05155, -118.25695, 213, 1.62], [34.0504, -118.2582, 34.05073, -118.2592, 219, 1.56], [34.0537, -118.2427, 34.05367, -118.24275, 138, 1.42]]
    .map(([la, lo, rLa, rLo, m, tall]) => { const [x, z] = latLonToWorld(la, lo), [rx, rz] = latLonToWorld(rLa, rLo); return { x, z, rx, rz, m, tall }; });
  const hubOf = (x, z) => HUBS.find((q) => Math.hypot(x - q.x, z - q.z) < q.reach);
  const grow = { value: new T.Vector2(1, 1) }, skyline = [], farOff = { value: 0 };
  let yielded = 0, grown = -1, skyGround = null;
  function swapBridge() {
    const away = sdShow.value > 0.5; if (away === sdOld.away) return; sdOld.away = away;
    for (const m of sdOld.meshes) m.visible = !away;
    const a = deckMesh?.instanceMatrix; if (!a) return; if (away) sdOld.keep = a.array.slice(sdOld.from * 16, sdOld.to * 16);
    a.array.set(away ? new Float32Array(sdOld.keep.length) : sdOld.keep, sdOld.from * 16); a.needsUpdate = true;
  }
  function growFor(zoom) {
    swapBridge();
    const ease = (a, b) => { const t = Math.max(0, Math.min(1, (zoom - a) / (b - a))); return t * t * (3 - 2 * t); };
    const g = 1 - ease(8.5, 24);
    grow.value.setScalar(ease(8.5, 13));
    // Los Angeles' towers come down more slowly, so on the screen they never lose height while someone zooms in. (The old pace holds elsewhere.)
    const slow = Math.min(1 - ease(8.5, 42), Math.max(0, (64 / zoom - 1) / 2.6));
    // past zoom 21 each of them settles onto the real building it stands for, at the height the close-up draws it, so the hand-over changes no tower
    const near = ease(21, 31), key = zoom > 21 ? 100 + Math.min(zoom, 150) : g + slow * 10;
    if (key === grown) return false;
    grown = key; metrics.skyline = g; farOff.value = g;
    for (const place of skyline) place(g, slow, near, zoom);
    return true;
  }
  // after dark, from far off, the panes are drawn larger too, so a downtown tower shows lit windows and not a brown wall
  // inside the Los Angeles close-up (la-city.js) the enlarged towers and their shadows dissolve, once back on their real spots, into the real ones
  // around it (la-basin.js) they settle to the close-up's own scale; foot: where the box stands, from -0.5 (centred) to 0
  const yielding = (mat, foot = '-0.5') => {
    const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey();
    mat.onBeforeCompile = (s, r) => {
      prev.call(mat, s, r); s.uniforms.uYield = tallShow; s.uniforms.uYBox = closeBox; s.uniforms.uYSet = basin.set; s.uniforms.uYBas = basin.box; s.uniforms.uYMend = basin.mend; s.uniforms.uYDusk = windowNight;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vYxz; uniform float uYSet, uYMend; uniform vec4 uYBas;').replace('#include <begin_vertex>', `#include <begin_vertex>
#ifdef USE_INSTANCING
if (uYSet > 0.0) { vec2 g = (instanceMatrix[3].xz - uYBas.xy) * uYBas.zw, e = smoothstep(0.0, 0.045, min(g, 1.0 - g)); float k = uYSet * e.x * e.y; transformed.xz *= 1.0 - 0.30 * k; transformed.y = (transformed.y - (${foot})) * (1.0 - 0.36 * k) + (${foot}); }
if (uYMend > 0.0) { vec2 a = instanceMatrix[3].xz - vec2(80.423, 351.944), b = instanceMatrix[3].xz - vec2(107.113, 379.255), c = instanceMatrix[3].xz - vec2(94.611, 342.878); float k = uYMend * (1.0 - 0.5 * uYSet) * (exp(-dot(a, a) / 3.0) + exp(-dot(b, b) / 3.0) + exp(-dot(c, c) / 3.0)); transformed.y = (transformed.y - (${foot})) * (1.0 + 0.55 * k) + (${foot}); }      // Santa Monica, Long Beach and Hollywood stand a little taller on the way in (illustrative)
#endif`).replace('#include <project_vertex>', `#include <project_vertex>
{ vec4 yp = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  yp = instanceMatrix * yp;
#endif
  vYxz = (modelMatrix * yp).xz; }`).replace('vec4 mvPosition = viewMatrix * wp;', 'vYxz = wp.xz; vec4 mvPosition = viewMatrix * wp;');      // a flat shadow works out its own place
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec2 vYxz; uniform float uYield, uYMend, uYDusk; uniform vec4 uYBox;')
        // by day, on the way in, walls keep a deeper shade than roofs, so the centres of Los Angeles stand off the pale town (the opening view is untouched: uYMend starts past zoom 13)
        .replace('#include <lights_physical_fragment>', `if (uYMend > 0.0) { vec2 q = vYxz - vec2(101.482, 348.296), a = vYxz - vec2(80.423, 351.944), b = vYxz - vec2(107.113, 379.255), c = vYxz - vec2(94.611, 342.878); float core = exp(-dot(q, q) / 9.0), near = clamp(core + 0.8 * (exp(-dot(a, a) / 4.0) + exp(-dot(b, b) / 4.0) + exp(-dot(c, c) / 4.0)), 0.0, 1.0), wall = 1.0 - abs(inverseTransformDirection(normal, viewMatrix).y);
  diffuseColor.rgb *= mix(vec3(1.0), mix(vec3(0.80, 0.81, 0.83), vec3(0.42, 0.46, 0.52), wall), near * uYMend * (1.0 - uYDusk)); }\n#include <lights_physical_fragment>`)
        // after dark downtown Los Angeles stays the brightest place on the way in
        .replace('#include <lights_physical_fragment>', `{ vec2 q = vYxz - (uYBox.xy + uYBox.zw) * 0.5 - vec2(2.17, 2.93); float k = uYMend * uYDusk * exp(-dot(q, q) / 3.5); totalEmissiveRadiance = totalEmissiveRadiance * (1.0 + 0.45 * k) + diffuseColor.rgb * vec3(0.17, 0.16, 0.15) * k; }\n#include <lights_physical_fragment>`).replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
if (uYield > 0.0) { vec2 h = (uYBox.zw - uYBox.xy) * 0.5, q = abs(vYxz - uYBox.xy - h) - h + 4.0; if (4.0 - length(max(q, 0.0)) - min(max(q.x, q.y), 0.0) > 0.25 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) < smoothstep(0.55, 1.0, uYield)) discard; }`);
    };
    mat.customProgramCacheKey = () => `${key}yield6${foot}`;
    sdSettle(mat, foot);      // and around San Diego's close-up
  };
  const glow = (mat) => {
    const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey();
    mat.onBeforeCompile = (s, r) => {
      prev.call(mat, s, r); s.uniforms.uFarOff = farOff;
      // the pattern belongs to its tower, so it stays put while the tower slides and shrinks on a zoom
      s.vertexShader = s.vertexShader.replace('varying vec3 vWinP;', 'varying vec3 vWinP; flat varying float vWinSeed;')
        .replace('vWinP = (wm * vec4(transformed, 1.0)).xyz;', 'vWinP = (wm * vec4(transformed, 1.0)).xyz; vWinP.xz -= wm[3].xz; vWinSeed = mod(float(gl_InstanceID) * 17.0, 997.0);');
      s.fragmentShader = s.fragmentShader.replace('uniform float uWinN;', 'uniform float uWinN; uniform float uFarOff; flat varying float vWinSeed;')
        .replace(', vWinP.y) / 0.0450;', ', vWinP.y) / mix(0.045, 0.34, uFarOff) + vWinSeed;')
        .replace('if (abs(vWinN3.y) < 0.5) {', 'if (abs(vWinN3.y) >= 0.5) totalEmissiveRadiance += vec3(0.10, 0.06, 0.03) * uWinN * uFarOff;\nelse {')
        .replace('mix(pane * 1.9, 0.074 * lit, far)', 'mix(pane * mix(1.9, 0.75, uFarOff), mix(0.074, 0.11, uFarOff) * (0.25 + 0.75 * lit), far)');
    };
    mat.customProgramCacheKey = () => `${key}glow`;
  };
  const growing = (mat, floor, lifted = false) => {
    const prev = mat.onBeforeCompile, key = mat.customProgramCacheKey();
    mat.onBeforeCompile = (s, r) => {
      prev.call(mat, s, r); s.uniforms.uGrow = grow; s.uniforms.uLift = farOff;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform vec2 uGrow;').replace('#include <begin_vertex>', `#include <begin_vertex>
transformed.xz *= uGrow.x; transformed.y = (transformed.y - ${floor}) * uGrow.y + ${floor};${lifted ? ' transformed.y += aOn * uLift / length(instanceMatrix[1].xyz);' : ''}`);
      if (lifted) s.vertexShader = s.vertexShader.replace('uniform vec2 uGrow;', 'uniform vec2 uGrow; uniform float uLift; attribute float aOn;');
    };
    mat.customProgramCacheKey = () => `${key}grow${floor}${lifted}`;
  };
  function settle(old, newElev, inside, towers) {
    const o = new T.Matrix4(), v = new T.Vector3();
    const ground = (x, z) => Math.max(0.03, newElev(x, z));
    const shift = (x, z) => (inside(x, z) > 0 ? ground(x, z) - Math.max(0.03, old(x, z)) : 0);
    statewideGroup.traverse((m) => {
      if (m.userData.flat && inside(...m.userData.flat) > 0.5) { m.visible = false; return; }
      if (!m.isInstancedMesh) return;
      const gone = towers && (m === cityMeshRef || m === sparkleMesh || m === beaconMesh);
      for (let i = 0, n = m.instanceMatrix.count; i < n; i++) {
        m.getMatrixAt(i, o); v.setFromMatrixPosition(o);
        const f = inside(v.x, v.z);
        if (f <= 0) continue;
        if (gone && f > 0.5) { o.makeScale(0, 0, 0); o.setPosition(v.x, -5, v.z); } else o.elements[13] += shift(v.x, v.z);
        m.setMatrixAt(i, o);
      }
      m.instanceMatrix.needsUpdate = true;
    });
    const K = 0.52, taken = [];
    for (const m of heroGroup.children) {
      const { x, z } = m.position;
      if (m.isInstancedMesh || inside(x, z) <= 0) continue;
      m.position.y += shift(x, z);
      if (!inCore(x, z)) continue;
      // the landmark towers come down to the scale of the real ones around them
      m.position.y = ground(x, z) + (m.position.y - ground(x, z)) * K; m.scale.multiplyScalar(K); taken.push([x, z]);
      const q = hubOf(x, z);
      if (q) {
        const s = m.scale.clone(), up = m.position.y - ground(x, z), on = towerFoot(q.ax + (x - q.ax) * q.spread, q.az + (z - q.az) * q.spread);      // on: the raised block it stands on in the wide view
        const real = REAL.find((p) => Math.hypot(p.x - x, p.z - z) < 0.02); let skin = null; m.traverse((p) => { if (p.isMesh) skin ||= p.material.color; });
        if (real && !real.told) { real.told = true; oneSkyline.towers.push({ x: real.rx, z: real.rz, reach: 0.045, color: skin.clone() }); }
        skyline.push((old, slow, near, zoom) => {
          if (real && near === 1 && tallShow.value === 1) return;
          const g = q.z < 440 ? slow : old; let kw = 1 + (q.spread - 1) * g, kb = 1 + (q.broad * 0.82 - 1) * g, kh = 1 + (q.high - 1) * g, wx = q.ax + (x - q.ax) * kw, wz = q.az + (z - q.az) * kw;
          if (real && near) { wx += (real.rx - wx) * near; wz += (real.rz - wz) * near; kb += (0.30 * (1 + oneSkyline.wide(zoom)) - kb) * near; kh += (oneSkyline.high(real.m, zoom) / (real.tall * K) - kh) * near; }
          m.scale.set(s.x * kb, s.y * kh, s.z * kb); m.position.set(wx, (g ? ground(wx, wz) : ground(x, z)) + up * kh + on * old, wz);
        });
      }
    }
    const fresh = towers ? addTowers(towers, ground, taken) : [];
    if (towers) {
      // the landmark towers get the same lit windows as the real ones beside them; swapped in once the shader is ready
      const lit = new Map(), parts = [];
      for (const m of heroGroup.children) if (!m.isInstancedMesh && hubOf(m.position.x, m.position.z) && inside(m.position.x, m.position.z) > 0.5 && inCore(m.position.x, m.position.z)) m.traverse((q) => { if (q.isMesh) parts.push(q); });
      for (const { material } of parts) {
        if (lit.has(material)) continue;
        const mat = material.clone(); litWindows(mat, 0.045, 0.62, 2.2); glow(mat); yielding(mat); towerMats.push(mat); lit.set(material, mat);
      }
      if (parts.length) {
        const probe = new T.Mesh(new T.BoxGeometry(0.001, 0.001, 0.001), lit.get(parts[0].material));
        probe.visible = false; probe.userData.ready = () => { for (const q of parts) q.material = lit.get(q.material) || q.material; applyNight(currentNight); };
        statewideGroup.add(probe); fresh.push(probe);
      }
    }
    onDirty?.();
    return fresh;      // still hidden: the page shows them once their shaders are ready, so nothing stalls
  }
  function addTowers({ x, z, w, d, rot, h }, ground, taken) {
    const keep = [];
    for (let i = 0; i < x.length; i++) if (!taken.some(([tx, tz]) => Math.hypot(tx - x[i], tz - z[i]) < 0.11)) keep.push(i);
    skyGround = ground;
    const o = new T.Object3D(), c = new T.Color(), sink = 0.15, r = makeRng(34118), base = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.88, metalness: 0.03 });
    litWindows(base, 0.045, 0.62, 2.2); towerMats.push(base);
    glow(base); yielding(base); const far = base.clone(); litWindows(far, 0.045, 0.62, 2.2); growing(far, '-0.5', true); yielding(far); towerMats.push(far);
    // the tallest of each centre, never two closer than its gap
    const picked = new Set(), spots = taken.map(([a, b]) => [a, b]);
    for (const i of [...keep].sort((a, b) => h[b] - h[a])) {
      const q = hubOf(x[i], z[i]);
      if (!q || h[i] < q.least || spots.some(([a, b]) => Math.hypot(a - x[i], b - z[i]) < q.gap)) continue;
      picked.add(i); spots.push([x[i], z[i]]);
    }
    const box = (i, lo) => ({ wx: x[i], wz: z[i], w: Math.min(0.34, Math.max(lo, w[i] * 1.45)), d: Math.min(0.34, Math.max(lo, d[i] * 1.45)), h: h[i] * 3.4, rot: rot[i], g: ground(x[i], z[i]), hub: hubOf(x[i], z[i]), far: picked.has(i) });
    // in the wide view a tower stands on its city block (socal-blocks.js), and both come down together on the way in
    const standOn = (q) => { const p = q.hub; q.on = p ? towerFoot(p.ax + (q.wx - p.ax) * p.spread, p.az + (q.wz - p.az) * p.spread) : blockTop(q.wx, q.wz); return q; };
    const made = [];
    for (const core of [true, false]) {
      const list = keep.filter((i) => Boolean(hubOf(x[i], z[i])) === core).map((i) => standOn(box(i, core ? 0.10 : 0.07)));
      const mesh = new T.InstancedMesh(new T.BoxGeometry(1, 1, 1), core ? base : far, list.length), casts = list.filter((q) => q.h > 0.187), shade = castShadows(T, casts);
      const put = (m, n, q, far, isShade, lift = far, near = 0, zoom = 0) => {      // lift: how far its city block still stands up
        const { hub } = q, kw = hub ? 1 + (hub.spread - 1) * far * (1 - near) : 1, kb = !hub ? 1 : q.far ? 1 + (hub.broad - 1) * far : 1 - far, kh = !hub ? 1 : q.far ? 1 + (hub.high - 1) * far : 1 - far;
        const wx = far ? hub.ax + (q.wx - hub.ax) * kw : q.wx, wz = far ? hub.az + (q.wz - hub.az) * kw : q.wz;
        const g = (far ? skyGround(wx, wz) : q.g) + (isShade ? 0 : q.on * lift), side = far ? Math.max(q.w, q.d) * kb : 0; let tall = q.h * kh;      // from far off a slab stands as a square tower
        o.position.set(wx, isShade ? g + 0.03 : g + (tall - sink) * 0.5, wz); o.scale.set(q.w * kb * (1 - far * 0.6) + side * far * 0.6, isShade ? tall : tall + sink, q.d * kb * (1 - far * 0.6) + side * far * 0.6);
        if (near) {      // Los Angeles: toward the close-up's own height and breadth (less what the shader takes off once la-basin.js is in)
          const m = q.h / 0.0034, t = Math.max(0, Math.min(1, (m - 45) / 85)), k = (1 + t * t * (3 - 2 * t) * oneSkyline.wide(zoom)) / 1.45 / (1 - 0.30 * basin.set.value), to = (oneSkyline.high(m, zoom)) / (1 - 0.36 * basin.set.value);
          tall += (to - tall) * near; o.position.y = isShade ? g + 0.03 : g + (tall - sink) * 0.5; o.scale.y = isShade ? tall : tall + sink; o.scale.x += (q.w * k - o.scale.x) * near; o.scale.z += (q.d * k - o.scale.z) * near;
        }
        if (hub && !q.far && far > 0.97) o.scale.setScalar(0);
        o.rotation.set(0, q.rot, 0); o.updateMatrix(); m.setMatrixAt(n, o.matrix);
      };
      list.forEach((q, n) => {
        const pal = q.h > 0.31 ? ['#fff2da', '#f2dcb8', '#cfd8d8', '#fff8ea', '#e8c9a4', '#e2e4dc'] : ['#fbf0da', '#f0e0c4', '#e6d6b8', '#e8dcc6', '#f2e8d6'];
        put(mesh, n, q, 0, false); mesh.setColorAt(n, c.set(pal[Math.floor(r() * pal.length)])); if (q.hub?.z < 440) oneSkyline.towers.push({ x: q.wx, z: q.wz, reach: 0.03, color: c.clone() });
      });
      if (core) {
        shade.material.opacity = 0.36; yielding(shade.material, '0.0');
        const all = [...list.map((q, n) => [mesh, n, q, false]), ...casts.map((q, n) => [shade, n, q, true])];
        const [bx0, bz0, bx1, bz1] = closeBox.value.toArray(), inBox = (q) => q.wx > bx0 + 0.6 && q.wx < bx1 - 0.6 && q.wz > bz0 + 0.6 && q.wz < bz1 - 0.6;
        skyline.push((g, slow, near, zoom) => {
          const done = near === 1 && tallShow.value === 1;
          for (const [m, n, q, isShade] of all) if (q.hub.z >= 440) put(m, n, q, g, isShade, g); else if (!done || !inBox(q)) put(m, n, q, slow, isShade, g, near, zoom);
          mesh.instanceMatrix.needsUpdate = shade.instanceMatrix.needsUpdate = true;
        });
      } else { growing(shade.material, '0.0'); yielding(shade.material, '0.0'); mesh.geometry.setAttribute('aOn', new T.InstancedBufferAttribute(Float32Array.from(list, (q) => q.on), 1)); }
      mesh.name = core ? 'socal-downtowns' : 'socal-towers'; mesh.frustumCulled = false; statewideGroup.add(shade, mesh); made.push(mesh, shade);
    }
    metrics.socalTowers = keep.length; grown = -1;
    applyNight(currentNight);
    for (const m of made) m.visible = false;
    return made;
  }

  // Initialize night state (daytime default)
  applyNight(0);

  return {
    group,
    ensureSacramentoLoaded,
    update,
    settle,
    setNight: applyNight,
    getMetrics: () => ({
      ...metrics,
      visible: group.visible,
      statewideVisible: statewideGroup.visible,
      sacVisible: sacDetailGroup.visible,
      sacAssetsLoaded: [...metrics.sacAssetsLoaded],
    }),
  };
}
