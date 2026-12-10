// Lazy-loaded, in-scene public-data Bay Area detail for the unified California miniature.
// Reuses ONLY public OpenStreetMap & AWS Terrain assets baked in bay-area-mini:
//   - bay-public-data/sf-map.json     (OSM 2026-12-04 primary/secondary/tertiary roads + tall footprints)
//   - bay-public-data/sf-terrain.bin  (50 m shoreline SDF + park/wood/industrial land cover + DEM)
//   - bay-public-data/sf-blocks.bin   (OSM San Francisco low/mid building rectangles, desktop only)
// Projects directly into California's exact WGS84 world space (1 unit = 1 km, latLonToWorld + sampleElev)
// with zero page reload, zero private grid data, and synchronized astronomical day/night lighting.
import * as T from './vendor/three.module.js';

const DEG = Math.PI / 180;
const BAY_LAT0 = 37.775;
const BAY_LON0 = -122.175;
const BAY_KX = 111.32 * Math.cos(BAY_LAT0 * DEG);
const BAY_KY = 110.57;

function bayKmToLatLon(bx, by) {
  return [BAY_LAT0 + by / BAY_KY, BAY_LON0 + bx / BAY_KX];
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
  grd.addColorStop(0.42, 'rgba(255,255,255,0.45)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return new T.CanvasTexture(c);
}

export function createBayDetailController({
  scene,
  latLonToWorld,
  sampleElev,
  isPhone,
  onDirty,
}) {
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

  const nightAddMats = [];
  const buildingMats = [];
  const streetMats = [];
  let bayWaterMat = null;

  function bayKmToCal(bx, by) {
    const [lat, lon] = bayKmToLatLon(bx, by);
    return latLonToWorld(lat, lon);
  }

  function applyNight(n) {
    currentNight = n;
    for (const item of nightAddMats) {
      item.mat.opacity = n * item.k;
      item.mat.visible = n > 0.02;
    }
    for (const mat of buildingMats) {
      mat.emissive.set('#465066');
      mat.emissiveIntensity = n * 0.16;
    }
    for (const mat of streetMats) {
      mat.emissive.set('#ffbe70');
      mat.emissiveIntensity = n * 0.14;
    }
    if (bayWaterMat) {
      bayWaterMat.color.set('#ffffff').lerp(new T.Color('#1c3a4c'), n * 0.62);
      bayWaterMat.emissive.set('#143548');
      bayWaterMat.emissiveIntensity = 0.18 + (1 - n) * 0.08;
    }
  }

  function buildGeometry(sfMap, sfTerrainBuf, bayMap, bayTerrainBuf, sfBlocksBuf) {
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

    const inSfBlocks = (bx, by) => (
      bx > -30.55 && bx < -15.85 && by > -8.42 && by < 6.3 && !(by > 4.75 && bx < -26.4)
    );
    const inPortOakland = (bx, by) => bx > -12.8 && bx < -10.4 && by > 1.8 && by < 4.9;

    const bayLightPts = [];
    const bridgeDeckLights = [];
    const bridgeBeacons = [];

    // ---- 0. Matte San Francisco Bay / San Pablo Bay / Suisun Bay water mask from public OSM bay-terrain.bin (250 m)
    // California's statewide land.webp paints SF Bay as flat beige lowland; draping ONLY inland Bay estuary cells
    // (sdf <= 0 east of the open Pacific coast) reveals the crisp Bay shoreline seamlessly on California's terrain!
    if (bayMap && bayTerrainBuf) {
      const bg = bayMap.meta.grid;
      const bn = bg.nx * bg.ny;
      const bSdf = new Int8Array(bayTerrainBuf, bn * 2, bn);
      const bX = (i) => bg.x0 + i * bg.cell;
      const bY = (j) => bg.y0 + j * bg.cell;
      // Keep strictly inside the Bay estuary (inset 3 cells from grid border, east of Pacific coast, and at lowland sea-level elevation)
      const isInlandBayWater = (i, j) => {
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
      const wp = [], wc = [], wi = [];
      const vmap = new Int32Array(bn).fill(-1);
      const cAbyss = new T.Color('#133c50'), cDeep = new T.Color('#1d566d'), cMid = new T.Color('#30768b'), cShal = new T.Color('#589ea3');
      const col = new T.Color();
      const getV = (i, j) => {
        const k = j * bg.nx + i;
        if (vmap[k] >= 0) return vmap[k];
        const bx = bX(i), by = bY(j);
        const [wx, wz] = bayKmToCal(bx, by);
        const wy = Math.max(0.06, sampleElev(wx, wz)) + 0.08;
        const off = Math.min(508, Math.max(0, -bSdf[k] * 4));
        const near = 1 - Math.min(1, off / 440);
        const deep = Math.min(1, off / 480);
        col.copy(cMid).lerp(cDeep, deep * 0.85).lerp(cAbyss, deep * deep * 0.45).lerp(cShal, near * near * 0.55);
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
          if (cnt < 2) continue;
          const a = getV(i, j), b = getV(i + 1, j), c = getV(i + 1, j + 1), d = getV(i, j + 1);
          wi.push(a, c, b, a, d, c);
        }
      }
      if (wi.length) {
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

    // ---- 1. Real public OSM motorways (bay-map.json) + streets (sf-map.json primary/secondary/tertiary) draped on California terrain
    const buildOsmStreets = (lines, widthKm, colorHex, liftY, maxPerSeg, checkSfLand = true) => {
      const pos = [];
      let segCount = 0;
      for (const line of lines) {
        for (let q = 2; q < line.length; q += 2) {
          const ax = line[q - 2] / 1000, ay = line[q - 1] / 1000;
          const bx = line[q] / 1000, by = line[q + 1] / 1000;
          if (checkSfLand) {
            const sa = sfSample(ax, ay), sb = sfSample(bx, by);
            if (sa.sdf <= 0 && sb.sdf <= 0) continue;
          }
          const [wax, waz] = bayKmToCal(ax, ay);
          const [wbx, wbz] = bayKmToCal(bx, by);
          const dx = wbx - wax, dz = wbz - waz;
          const len = Math.hypot(dx, dz);
          if (len < 0.02) continue;
          const steps = Math.max(1, Math.min(maxPerSeg, Math.ceil(len / 0.45)));
          const nx = (-dz / len) * (widthKm * 0.5);
          const nz = (dx / len) * (widthKm * 0.5);
          for (let s = 0; s < steps; s++) {
            const u0 = s / steps, u1 = (s + 1) / steps;
            const p0x = wax + dx * u0, p0z = waz + dz * u0;
            const p1x = wax + dx * u1, p1z = waz + dz * u1;
            const e0 = sampleElev(p0x, p0z), e1 = sampleElev(p1x, p1z);
            if (!checkSfLand && (e0 <= 0.05 || e1 <= 0.05)) continue;
            const y0 = Math.max(0.14, e0, sampleElev(p0x + nx, p0z + nz), sampleElev(p0x - nx, p0z - nz)) + liftY;
            const y1 = Math.max(0.14, e1, sampleElev(p1x + nx, p1z + nz), sampleElev(p1x - nx, p1z - nz)) + liftY;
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
      mesh.renderOrder = 3;
      group.add(mesh);
      return segCount;
    };

    let totalStreets = 0;
    if (bayMap?.roads?.motorway) {
      totalStreets += buildOsmStreets(bayMap.roads.motorway, 0.21, '#686259', 0.30, 4, false);
    }
    totalStreets += buildOsmStreets(sfMap.roads.primary || [], 0.105, '#868077', 0.24, 4, true);
    metrics.streetSegments = totalStreets;

    // ---- 2. Real public SF blocks (desktop: spatial-cell thinned from sf-blocks.bin + tall footprints)
    const sfKeep = [
      [37.7952, -122.4028, 0.25], // Transamerica Pyramid
      [37.7897, -122.3968, 0.26], // Salesforce Tower
      [37.7923, -122.4038, 0.22], // 555 California
      [37.8024, -122.4058, 0.16], // Coit Tower
    ].map(([lat, lon, r]) => [...latLonToWorld(lat, lon), r]);
    const clearSfHero = (wx, wz) => sfKeep.every(([kx, kz, kr]) => Math.hypot(wx - kx, wz - kz) > kr);

    const allBlocks = []; // { wx, wz, w, d, h, rot, tone }
    const TONES_HIGH = ['#f2ede2', '#e4dfd4', '#d8d9d6', '#ece5d6', '#cfd4d6'];
    const TONES_MID = ['#f5f1e7', '#ebe4d6', '#e2ddd2', '#dad5cb', '#eee7da'];
    const TONES_LOW = ['#f3eee4', '#eae3d6', '#e3dcd0', '#dcd5c8', '#efe8db', '#e6dfd3'];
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
        const cellSz = hM >= 30 ? 0.055 : 0.105;
        const key = `${Math.floor(bx / cellSz)},${Math.floor(by / cellSz)}`;
        if (sfGrid.has(key)) continue;
        sfGrid.add(key);
        const [wx, wz] = bayKmToCal(bx, by);
        if (!clearSfHero(wx, wz)) continue;
        const rawW = dv.getUint8(nB * 4 + i) / 2000;
        const rawD = dv.getUint8(nB * 5 + i) / 2000;
        const ang = (dv.getUint8(nB * 6 + i) / 256) * Math.PI;
        const w = Math.max(0.065, Math.min(0.18, rawW * 1.45));
        const d = Math.max(0.055, Math.min(0.16, rawD * 1.45));
        const h = Math.max(0.09, Math.min(1.65, hM * 0.0072 + (hM < 18 ? 0.04 : 0.08)));
        const pal = hM >= 40 ? TONES_HIGH : hM >= 18 ? TONES_MID : TONES_LOW;
        allBlocks.push({ wx, wz, w, d, h, rot: ang, tone: pal[Math.floor(rMain() * pal.length)] });
        if (hM >= 26 || rMain() < 0.07) {
          bayLightPts.push(new T.Vector3(wx, Math.max(0.08, sampleElev(wx, wz)) + h + 0.06, wz));
        }
      }
      // Also include SF tall towers from sf-map.json
      for (const t of sfMap.tall || []) {
        if (!t.p || t.p.length < 6) continue;
        let cx = 0, cy = 0;
        const m = t.p.length / 2;
        for (let q = 0; q < t.p.length; q += 2) { cx += t.p[q] / 1000; cy += t.p[q + 1] / 1000; }
        cx /= m; cy /= m;
        const [wx, wz] = bayKmToCal(cx, cy);
        if (!clearSfHero(wx, wz)) continue;
        const h = Math.max(0.18, Math.min(1.85, (t.h || 35) * 0.0072));
        const pal = t.h >= 40 ? TONES_HIGH : TONES_MID;
        allBlocks.push({ wx, wz, w: 0.11, d: 0.10, h, rot: 0.14, tone: pal[Math.floor(rMain() * pal.length)] });
        if (t.h >= 35) {
          bayLightPts.push(new T.Vector3(wx, Math.max(0.08, sampleElev(wx, wz)) + h + 0.06, wz));
        }
      }
    }
    metrics.sfBlocks = allBlocks.length;

    // ---- 3. Real public OSM street-aligned East Bay, Peninsula & Marin massing (same Pass 2 algorithm!)
    const startEastCount = allBlocks.length;
    const HUBS = [
      [-8.4, 3.3, 2.8, 0.34],    // Downtown / Uptown Oakland
      [-10.2, 6.4, 1.8, 0.22],   // Emeryville
      [-8.3, 10.5, 2.5, 0.26],   // Downtown Berkeley / UC Berkeley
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
      if (!clearSfHero(wx, wz)) return;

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
      const pal = h > 0.24 ? TONES_MID : TONES_LOW;
      allBlocks.push({ wx, wz, w, d, h, rot: ang, tone: pal[Math.floor(rStreet() * pal.length)] });
      if (rStreet() < (hubBoost > 0.08 ? 0.16 : 0.055)) {
        bayLightPts.push(new T.Vector3(wx, Math.max(0.08, sampleElev(wx, wz)) + h + 0.05, wz));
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
      { at: [37.560, -122.320], r: 4.2, n: 165, rot: 0.56 }, // San Mateo
      { at: [37.486, -122.228], r: 3.9, n: 130, rot: 0.58 }, // Redwood City
      { at: [37.440, -122.140], r: 4.0, n: 130, rot: 0.58 }, // Palo Alto
      { at: [37.335, -121.890], r: 5.8, n: 210, rot: 0.48 }, // San Jose
      { at: [37.550, -121.980], r: 4.2, n: 120, rot: 0.44 }, // Fremont
      { at: [37.905, -122.065], r: 3.6, n: 115, rot: 0.15 }, // Walnut Creek
      { at: [38.104, -122.256], r: 3.2, n: 85, rot: 0.10 },  // Vallejo
    ];
    const rOut = makeRng(51923);
    for (const c of OUTER_CORES) {
      const [cx, cz] = latLonToWorld(c.at[0], c.at[1]);
      const cnt = isPhone ? Math.round(c.n * 0.55) : c.n;
      for (let i = 0; i < cnt; i++) {
        const a = rOut() * Math.PI * 2;
        const dd = Math.pow(rOut(), 0.72) * c.r;
        const wx = cx + Math.cos(a) * dd, wz = cz + Math.sin(a) * dd * 0.85;
        const elev = sampleElev(wx, wz);
        // Stay off Bay water (elev < 0.04) and hillsides (elev > 0.65)
        if (elev < 0.035 || elev > 0.65) continue;
        const core = Math.max(0, 1 - dd / (c.r * 0.55));
        const h = 0.075 + rOut() * 0.09 + core * core * (0.28 + rOut() * 0.35);
        const pal = core > 0.45 ? TONES_MID : TONES_LOW;
        allBlocks.push({
          wx, wz,
          w: 0.11 + rOut() * 0.12,
          d: 0.09 + rOut() * 0.10,
          h,
          rot: c.rot + (rOut() < 0.5 ? 0 : Math.PI / 2),
          tone: pal[Math.floor(rOut() * pal.length)],
        });
        if (rOut() < 0.08) bayLightPts.push(new T.Vector3(wx, elev + h + 0.05, wz));
      }
    }
    metrics.eastBayPeninsulaBlocks = allBlocks.length - startEastCount;

    if (allBlocks.length) {
      const blockMat = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.90, metalness: 0.02 });
      buildingMats.push(blockMat);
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
      group.add(mesh);
    }

    // ---- 5. Iconic SF, Oakland & UC Berkeley silhouettes + Port of Oakland waterfront cranes
    const heroGroup = new T.Group();
    const mIvory = new T.MeshStandardMaterial({ color: '#f3eee3', roughness: 0.88, metalness: 0.03 });
    const mGlass = new T.MeshStandardMaterial({ color: '#b4c4cb', roughness: 0.82, metalness: 0.06 });
    const mDark = new T.MeshStandardMaterial({ color: '#7a7571', roughness: 0.90, metalness: 0.04 });
    const mWarm = new T.MeshStandardMaterial({ color: '#dfd1b8', roughness: 0.88, metalness: 0.02 });
    const mSlate = new T.MeshStandardMaterial({ color: '#8f9ea6', roughness: 0.86, metalness: 0.04 });
    const mCopper = new T.MeshStandardMaterial({ color: '#6f9687', roughness: 0.85, metalness: 0.05 });
    const mRed = new T.MeshStandardMaterial({ color: '#c8553a', roughness: 0.85, metalness: 0.03 });
    buildingMats.push(mIvory, mGlass, mDark, mWarm, mSlate, mCopper);

    const addHeroBox = (lat, lon, w, h, d, rot, mat, lit = true) => {
      const [wx, wz] = latLonToWorld(lat, lon);
      const g0 = Math.max(0.06, sampleElev(wx, wz)) - 0.16;
      const m = new T.Mesh(new T.BoxGeometry(w, h + 0.16, d), mat);
      m.position.set(wx, g0 + (h + 0.16) * 0.5, wz);
      m.rotation.y = rot;
      heroGroup.add(m);
      if (lit) bayLightPts.push(new T.Vector3(wx, g0 + h + 0.22, wz));
      return { wx, wz, g0 };
    };
    const addHeroCyl = (lat, lon, rTop, rBot, h, segs, mat, rot = 0) => {
      const [wx, wz] = latLonToWorld(lat, lon);
      const g0 = Math.max(0.06, sampleElev(wx, wz)) - 0.16;
      const m = new T.Mesh(new T.CylinderGeometry(rTop, rBot, h + 0.16, segs), mat);
      m.position.set(wx, g0 + (h + 0.16) * 0.5, wz);
      m.rotation.y = rot;
      heroGroup.add(m);
      bayLightPts.push(new T.Vector3(wx, g0 + h + 0.22, wz));
      return { wx, wz, g0 };
    };

    // San Francisco hero silhouettes
    addHeroCyl(37.7897, -122.3968, 0.09, 0.20, 2.35, 12, mGlass);               // Salesforce Tower
    addHeroCyl(37.7952, -122.4028, 0.015, 0.21, 2.02, 4, mIvory, Math.PI / 4);  // Transamerica Pyramid
    addHeroBox(37.7923, -122.4038, 0.30, 1.55, 0.26, 0.14, mDark);              // 555 California
    addHeroBox(37.7945, -122.3970, 0.38, 1.12, 0.22, 0.14, mIvory);             // Embarcadero Center
    addHeroBox(37.7905, -122.4015, 0.28, 1.28, 0.24, 0.14, mGlass);             // FiDi core
    addHeroBox(37.7868, -122.3985, 0.28, 1.18, 0.24, 0.14, mIvory);             // SoMa core
    addHeroCyl(37.8024, -122.4058, 0.055, 0.068, 0.56, 10, mIvory);             // Coit Tower
    const sutro = addHeroCyl(37.7552, -122.4528, 0.028, 0.095, 1.75, 3, mRed);  // Sutro Tower
    bridgeBeacons.push(new T.Vector3(sutro.wx, sutro.g0 + 1.94, sutro.wz));

    // Oakland hero silhouettes
    addHeroBox(37.8086, -122.2642, 0.28, 1.48, 0.24, 0.25, mIvory);             // Ordway Building
    addHeroBox(37.8098, -122.2618, 0.64, 1.05, 0.18, 0.42, mWarm);              // Kaiser Center crescent
    const trib = addHeroBox(37.8035, -122.2712, 0.22, 0.96, 0.22, 0.36, mWarm); // Tribune Tower
    const tribTop = new T.Mesh(new T.CylinderGeometry(0.018, 0.095, 0.54, 4).rotateY(Math.PI / 4), mCopper);
    tribTop.position.set(trib.wx, trib.g0 + 1.12 + 0.27, trib.wz);
    heroGroup.add(tribTop);
    bridgeBeacons.push(new T.Vector3(trib.wx, trib.g0 + 1.70, trib.wz));
    addHeroBox(37.8048, -122.2748, 0.21, 1.22, 0.20, 0.36, mSlate);             // Federal Building N
    addHeroBox(37.8040, -122.2735, 0.21, 1.22, 0.20, 0.36, mSlate);             // Federal Building S
    addHeroBox(37.8032, -122.2730, 0.27, 1.28, 0.24, 0.36, mSlate);             // 1111 Broadway
    addHeroBox(37.8058, -122.2716, 0.25, 1.14, 0.22, 0.36, mIvory);             // City Center

    // UC Berkeley Campanile (Sather Tower) + Downtown Berkeley
    const camp = addHeroBox(37.8721, -122.2578, 0.13, 0.92, 0.13, 0.18, mIvory);
    const campCap = new T.Mesh(new T.CylinderGeometry(0.01, 0.072, 0.25, 4).rotateY(Math.PI / 4), mIvory);
    campCap.position.set(camp.wx, camp.g0 + 1.08 + 0.125, camp.wz);
    heroGroup.add(campCap);
    bridgeBeacons.push(new T.Vector3(camp.wx, camp.g0 + 1.38, camp.wz));
    addHeroBox(37.8703, -122.2682, 0.24, 0.66, 0.20, 0.20, mWarm);
    addHeroBox(37.8686, -122.2672, 0.22, 0.60, 0.18, 0.20, mSlate);

    // Port of Oakland container stacks + 8 gantry cranes
    const rPort = makeRng(37812);
    const boxTones = ['#c47b63', '#6b828e', '#d6cbb5', '#83998c', '#b3715c', '#e0d8c8'];
    const yardSpecs = [
      { lat: 37.8135, lon: -122.3075, rows: 3, cols: 5, stepX: 0.26, stepY: 0.15, rot: 0.68 },
      { lat: 37.8045, lon: -122.3135, rows: 3, cols: 4, stepX: 0.26, stepY: 0.15, rot: 0.05 },
      { lat: 37.7985, lon: -122.3025, rows: 3, cols: 5, stepX: 0.28, stepY: 0.14, rot: -0.10 },
    ];
    const stacks = [];
    for (const ys of yardSpecs) {
      const [cx, cz] = latLonToWorld(ys.lat, ys.lon);
      const cs = Math.cos(ys.rot), sn = Math.sin(ys.rot);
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
      const smat = new T.MeshStandardMaterial({ color: '#ffffff', roughness: 0.90, metalness: 0.02 });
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
    const craneSlate = new T.MeshStandardMaterial({ color: '#6c7f89', roughness: 0.86, metalness: 0.04 });
    const craneTerra = new T.MeshStandardMaterial({ color: '#bf7059', roughness: 0.86, metalness: 0.04 });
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
    group.add(heroGroup);

    // ---- 6. All 6 Grounded Bay Bridges (exact WGS84 coordinates seated into California terrain)
    const bridges = new T.Group();
    const deckMat = new T.MeshStandardMaterial({ color: '#e5dcc8', roughness: 0.88, metalness: 0.03 });
    const pierMat = new T.MeshStandardMaterial({ color: '#cec3ae', roughness: 0.90, metalness: 0.02 });
    const towerMat = new T.MeshStandardMaterial({ color: '#dad0bc', roughness: 0.88, metalness: 0.04 });
    const cableMat = new T.MeshStandardMaterial({ color: '#c5bba8', roughness: 0.86, metalness: 0.04 });
    const ggMat = new T.MeshStandardMaterial({ color: '#c8553a', roughness: 0.84, metalness: 0.04 });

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
          if (q % 2 === 0) bridgeDeckLights.push(new T.Vector3(p.x, p.y + deckH + 0.05, p.z));
        }
      }
    };

    const addPortal = (at, yaw, deckW, topY, legW = 0.055, mat = towerMat) => {
      const side = new T.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
      const h = topY - pierBase;
      for (const s of [-1, 1]) {
        const leg = new T.Mesh(new T.BoxGeometry(legW, h, legW * 1.15), mat);
        leg.position.set(at.x + side.x * s * (deckW * 0.58), pierBase + h * 0.5, at.z + side.z * s * (deckW * 0.58));
        leg.rotation.y = yaw;
        bridges.add(leg);
      }
      for (const f of [0.62, 0.94]) {
        const beam = new T.Mesh(new T.BoxGeometry(deckW * 1.24 + legW, legW * 0.72, legW * 0.85), mat);
        beam.position.set(at.x, at.y + (topY - at.y) * f, at.z);
        beam.rotation.y = yaw;
        bridges.add(beam);
      }
      bridgeBeacons.push(new T.Vector3(at.x, topY + 0.05, at.z));
    };

    const addCables = (anchors, yaw, deckW, mat = cableMat) => {
      const side = new T.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
      const sag = (p, q, drop, n = 10) => Array.from({ length: n + 1 }, (_, i) => {
        const u = i / n;
        return p.clone().lerp(q, u).add(new T.Vector3(0, -4 * drop * u * (1 - u), 0));
      });
      for (const s of [-1, 1]) {
        const off = side.clone().multiplyScalar(s * deckW * 0.56);
        const curvePts = [];
        for (let i = 0; i < anchors.length - 1; i++) {
          const p = anchors[i].clone().add(off), q = anchors[i + 1].clone().add(off);
          const midSpan = i === 1 && anchors.length === 4;
          const drop = midSpan ? (Math.max(p.y, q.y) - 0.65) * 0.68 : 0.06;
          const seg = sag(p, q, drop);
          curvePts.push(...(i ? seg.slice(1) : seg));
        }
        const tube = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(curvePts), 36, 0.016, 5), mat);
        bridges.add(tube);
      }
    };

    // 1. Golden Gate Bridge (Presidio -> Marin Headlands)
    {
      const gS0 = [37.8058, -122.4766], gS = [37.8105, -122.4775], gN = [37.8265, -122.4790], gN0 = [37.8328, -122.4800];
      const GS0 = to3(gS0, groundY(gS0)), GS = to3(gS, 0.72), GN = to3(gN, 0.72), GN0 = to3(gN0, groundY(gN0));
      addRibbon([GS0, GS, GN, GN0], 0.19, 0.065, 0.65, ggMat, ggMat);
      const yaw = Math.atan2(GN.x - GS.x, GN.z - GS.z);
      const t1 = GS.clone().lerp(GN, 0.24), t2 = GS.clone().lerp(GN, 0.76);
      addPortal(t1, yaw, 0.19, 2.05, 0.072, ggMat);
      addPortal(t2, yaw, 0.19, 2.05, 0.072, ggMat);
      addCables([GS.clone().setY(0.75), t1.clone().setY(2.03), t2.clone().setY(2.03), GN.clone().setY(0.75)], yaw, 0.19, ggMat);
    }

    // 2. SF-Oakland Bay Bridge (SoMa -> Yerba Buena Island -> Oakland Mole)
    {
      const bW0 = [37.7835, -122.3960], bW = [37.7890, -122.3890], bY = [37.8125, -122.3655], bE = [37.8240, -122.3150], bE0 = [37.8248, -122.2995];
      const BW0 = to3(bW0, groundY(bW0)), BW = to3(bW, 0.72), BY = to3(bY, 0.74), BE = to3(bE, 0.68), BE0 = to3(bE0, groundY(bE0));
      addRibbon([BW0, BW, BY, BE, BE0], 0.18, 0.06, 0.85);
      const wYaw = Math.atan2(BY.x - BW.x, BY.z - BW.z);
      const wt1 = BW.clone().lerp(BY, 0.26), wt2 = BW.clone().lerp(BY, 0.74);
      addPortal(wt1, wYaw, 0.18, 1.68, 0.056);
      addPortal(wt2, wYaw, 0.18, 1.68, 0.056);
      addCables([BW.clone().setY(0.75), wt1.clone().setY(1.66), wt2.clone().setY(1.66), BY.clone().setY(0.76)], wYaw, 0.18);
      const eYaw = Math.atan2(BE.x - BY.x, BE.z - BY.z);
      addPortal(BY.clone().lerp(BE, 0.18), eYaw, 0.18, 1.78, 0.058);
    }

    // 3. Richmond-San Rafael Bridge
    {
      const aLand = [37.9412, -122.4908], aShore = [37.9372, -122.4795];
      const b = [37.9324, -122.4112], cShore = [37.9317, -122.3855], cLand = [37.9312, -122.3755];
      const pts = [
        to3(aLand, groundY(aLand)), to3(aShore, 0.56), to3(lerpLL(aShore, b, 0.28), 0.76),
        to3(lerpLL(aShore, b, 0.52), 0.62), to3(lerpLL(aShore, b, 0.76), 0.74),
        to3(b, 0.58), to3(cShore, 0.56), to3(cLand, groundY(cLand)),
      ];
      addRibbon(pts, 0.17, 0.055, 0.80);
      const yaw = Math.atan2(pts[5].x - pts[1].x, pts[5].z - pts[1].z);
      addPortal(pts[2], yaw, 0.17, 1.05, 0.048);
      addPortal(pts[4], yaw, 0.17, 1.04, 0.048);
    }

    // 4. San Mateo-Hayward Bridge
    {
      const aLand = [37.5670, -122.2768], aShore = [37.5718, -122.2625];
      const b = [37.5844, -122.2508], cShore = [37.6132, -122.1445], cLand = [37.6195, -122.1265];
      addRibbon([
        to3(aLand, groundY(aLand)), to3(aShore, 0.54), to3(lerpLL(aShore, b, 0.65), 0.76),
        to3(b, 0.74), to3(lerpLL(b, cShore, 0.16), 0.56), to3(cShore, 0.54), to3(cLand, groundY(cLand)),
      ], 0.17, 0.055, 0.95);
    }

    // 5. Dumbarton Bridge
    {
      const aLand = [37.4898, -122.1455], aShore = [37.4955, -122.1327];
      const b = [37.5042, -122.1213], cShore = [37.5150, -122.0942], cLand = [37.5218, -122.0780];
      addRibbon([
        to3(aLand, groundY(aLand)), to3(aShore, 0.52), to3(lerpLL(aShore, b, 0.55), 0.64),
        to3(b, 0.70), to3(lerpLL(b, cShore, 0.35), 0.62), to3(cShore, 0.52), to3(cLand, groundY(cLand)),
      ], 0.15, 0.05, 0.85);
    }

    // 6. Carquinez Bridge
    {
      const aLand = [38.0510, -122.2275], a = [38.0566, -122.2266], b = [38.0663, -122.2254], bLand = [38.0715, -122.2248];
      const AL = to3(aLand, groundY(aLand)), A = to3(a, 0.72), B = to3(b, 0.72), BL = to3(bLand, groundY(bLand));
      addRibbon([AL, A, B, BL], 0.16, 0.055, 0.65);
      const yaw = Math.atan2(B.x - A.x, B.z - A.z);
      addPortal(A.clone().lerp(B, 0.27), yaw, 0.16, 1.24, 0.048);
      addPortal(A.clone().lerp(B, 0.73), yaw, 0.16, 1.24, 0.048);
    }

    group.add(bridges);
    metrics.bridges = 6;

    // ---- 7. Synchronized Night Lights (bridge decks, aviation beacons, SF/Oakland/Berkeley street sparkle)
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
      nightAddMats.push({ mat, k });
      const mesh = new T.InstancedMesh(new T.SphereGeometry(radius, 6, 4), mat, pts.length);
      const o = new T.Object3D();
      pts.forEach((p, i) => { o.position.copy(p); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.frustumCulled = false;
      mesh.renderOrder = 6;
      group.add(mesh);
    };
    addPoints(bayLightPts, 0.068, '#ffc67a', 0.86);
    addPoints(bridgeDeckLights, 0.052, '#ffbe62', 0.92);
    addPoints(bridgeBeacons, 0.072, '#ff5640', 0.98);

    // Subtle warm pools under Oakland, Berkeley & SF when zoomed into Bay Area at night
    const glowTex = makeGlowTexture();
    for (const [lat, lon, rad, k] of [
      [37.791, -122.402, 4.2, 0.34],
      [37.805, -122.271, 3.8, 0.30],
      [37.870, -122.270, 2.5, 0.22],
      [37.560, -122.320, 2.4, 0.18],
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
        buildGeometry(sfMap, sfTerrainBuf, bayMap, bayTerrainBuf, sfBlocksBuf || null);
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
    getMetrics: () => ({ ...metrics, visible: group.visible }),
  };
}
