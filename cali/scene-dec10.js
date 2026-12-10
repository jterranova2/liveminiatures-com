import * as T from './vendor/three.module.js';

// Statewide scene from the Dec. 9 visual pass. Offshore contours and city glow are illustrative.
const DEG = Math.PI / 180;
const SUN_LAT = 36.8;
const SUN_LON = -119.5;
// Matches height.bin (541x618 Int16) and land.webp statewide projection exactly
const FRAME = {
  step: 1.75,
  w: 541,
  h: 618,
  x: -460,
  z: -548,
  texW: 3584 * 0.2636,
  texH: 4096 * 0.2636,
  elevScale: 0.0112,
};

const latLonToWorld = (lat, lon) => [
  (lon + 119.4) * 111.32 * Math.cos(37.2 * DEG),
  (37.2 - lat) * 110.57,
];

const smoothstep = (edge0, edge1, x) => {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

function parsePreviewTime() {
  const raw = new URLSearchParams(location.search).get('time');
  if (!raw) return null;
  const clean = raw.trim().replace(':', '');
  if (!/^\d{3,4}$/.test(clean)) return null;
  const padded = clean.padStart(4, '0');
  const hour = Number(padded.slice(0, 2));
  const minute = Number(padded.slice(2, 4));
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  return { hour, minute, label: `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}` };
}

function getPacificClock(overrideTime) {
  const now = new Date();
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZoneName: 'short',
  });
  const parts = Object.fromEntries(fmt.formatToParts(now).map((p) => [p.type, p.value]));
  const year = Number(parts.year);
  const month = Number(parts.month);
  const day = Number(parts.day);
  let hour = Number(parts.hour) % 24;
  let minute = Number(parts.minute);
  const tzName = parts.timeZoneName || 'PST';
  const tzOffsetHours = tzName.includes('DT') ? -7 : -8;

  if (overrideTime) {
    hour = overrideTime.hour;
    minute = overrideTime.minute;
  }

  const startOfYear = Date.UTC(year, 0, 1);
  const currentDay = Date.UTC(year, month - 1, day);
  const dayOfYear = Math.floor((currentDay - startOfYear) / 86400000) + 1;

  const h12 = hour % 12 || 12;
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayTime = `${h12}:${String(minute).padStart(2, '0')} ${ampm} ${tzName}`;

  return { year, month, day, hour, minute, dayOfYear, tzOffsetHours, tzName, displayTime };
}

function computeSolarPosition(clock, latDeg, lonDeg) {
  const gamma = (2 * Math.PI / 365) * (clock.dayOfYear - 1 + (clock.hour - 12) / 24);
  const eqTime = 229.18 * (
    0.000075
    + 0.001868 * Math.cos(gamma)
    - 0.032077 * Math.sin(gamma)
    - 0.014615 * Math.cos(2 * gamma)
    - 0.040849 * Math.sin(2 * gamma)
  );
  const decl = 0.006918
    - 0.399912 * Math.cos(gamma)
    + 0.070257 * Math.sin(gamma)
    - 0.006758 * Math.cos(2 * gamma)
    + 0.000907 * Math.sin(2 * gamma)
    - 0.002697 * Math.cos(3 * gamma)
    + 0.00148 * Math.sin(3 * gamma);

  const timeOffset = eqTime + 4 * lonDeg - 60 * clock.tzOffsetHours;
  const tst = clock.hour * 60 + clock.minute + timeOffset;
  const haDeg = tst / 4 - 180;
  const ha = haDeg * DEG;
  const lat = latDeg * DEG;

  const cosZenith = Math.max(-1, Math.min(1,
    Math.sin(lat) * Math.sin(decl) + Math.cos(lat) * Math.cos(decl) * Math.cos(ha)
  ));
  const zenith = Math.acos(cosZenith);
  const alt = Math.PI / 2 - zenith;
  const altDeg = alt / DEG;

  const denom = Math.cos(lat) * Math.sin(zenith);
  let azDeg = 180;
  if (Math.abs(denom) > 1e-6) {
    const cosAz = Math.max(-1, Math.min(1,
      (Math.sin(decl) - Math.sin(lat) * cosZenith) / denom
    ));
    azDeg = Math.acos(cosAz) / DEG;
    if (haDeg > 0) azDeg = 360 - azDeg;
  }

  return { alt, altDeg, az: azDeg * DEG, azDeg };
}


export function buildCaliforniaScene(scene, height, land) {
  const previewTime = parsePreviewTime();
  const readCell = (ix, iz) => height[
    Math.min(FRAME.h - 1, Math.max(0, iz)) * FRAME.w + Math.min(FRAME.w - 1, Math.max(0, ix))
  ];

  const sampleElev = (wx, wz) => {
    const gx = (wx - FRAME.x) / FRAME.step;
    const gz = (wz - FRAME.z) / FRAME.step;
    const x0 = Math.max(0, Math.min(FRAME.w - 1, Math.floor(gx)));
    const z0 = Math.max(0, Math.min(FRAME.h - 1, Math.floor(gz)));
    const x1 = Math.min(FRAME.w - 1, x0 + 1);
    const z1 = Math.min(FRAME.h - 1, z0 + 1);
    const tx = Math.max(0, Math.min(1, gx - x0));
    const tz = Math.max(0, Math.min(1, gz - z0));
    const v00 = readCell(x0, z0);
    const v10 = readCell(x1, z0);
    const v01 = readCell(x0, z1);
    const v11 = readCell(x1, z1);
    const h00 = v00 === -32768 ? 0 : v00;
    const h10 = v10 === -32768 ? 0 : v10;
    const h01 = v01 === -32768 ? 0 : v01;
    const h11 = v11 === -32768 ? 0 : v11;
    const top = h00 + (h10 - h00) * tx;
    const bot = h01 + (h11 - h01) * tx;
    return Math.max(-0.7, (top + (bot - top) * tz) * FRAME.elevScale);
  };

  // --- Exact Pacific Ocean Flood-Fill Mask (keeps Oregon/Nevada/Arizona/Mexico dark mat board!) ---
  const totalCells = FRAME.w * FRAME.h;
  const isPacific = new Uint8Array(totalCells);
  {
    const queue = new Int32Array(totalCells);
    let head = 0;
    let tail = 0;
    const canFlood = (x, y) => {
      if (x < 0 || x >= FRAME.w || y < 0 || y >= FRAME.h) return false;
      const idx = y * FRAME.w + x;
      if (isPacific[idx] || height[idx] !== -32768) return false;
      // Seal Oregon land continuation north of 42°N and Baja/Mexico land south of San Diego
      if (y <= 14 && x >= 17) return false;
      if (y >= 603 && x >= 375) return false;
      return true;
    };
    if (canFlood(0, 300)) {
      isPacific[300 * FRAME.w] = 1;
      queue[tail++] = 300 * FRAME.w;
    }
    while (head < tail) {
      const cur = queue[head++];
      const cx = cur % FRAME.w;
      const cy = (cur / FRAME.w) | 0;
      if (canFlood(cx + 1, cy)) { const ni = cur + 1; isPacific[ni] = 1; queue[tail++] = ni; }
      if (canFlood(cx - 1, cy)) { const ni = cur - 1; isPacific[ni] = 1; queue[tail++] = ni; }
      if (canFlood(cx, cy + 1)) { const ni = cur + FRAME.w; isPacific[ni] = 1; queue[tail++] = ni; }
      if (canFlood(cx, cy - 1)) { const ni = cur - FRAME.w; isPacific[ni] = 1; queue[tail++] = ni; }
    }
  }

  // --- Smooth Coastal Distance Field (Chamfer transform) ---
  const distToLand = new Float32Array(totalCells);
  for (let k = 0; k < totalCells; k++) {
    distToLand[k] = height[k] === -32768 ? 999 : 0;
  }
  const relaxChamfer = (idx, nIdx, stepCost) => {
    const cand = distToLand[nIdx] + stepCost;
    if (cand < distToLand[idx]) distToLand[idx] = cand;
  };
  for (let y = 0; y < FRAME.h; y++) {
    const rowOff = y * FRAME.w;
    for (let x = 0; x < FRAME.w; x++) {
      const idx = rowOff + x;
      if (distToLand[idx] === 0) continue;
      if (x > 0) relaxChamfer(idx, idx - 1, 1);
      if (y > 0) {
        relaxChamfer(idx, idx - FRAME.w, 1);
        if (x > 0) relaxChamfer(idx, idx - FRAME.w - 1, 1.414);
        if (x + 1 < FRAME.w) relaxChamfer(idx, idx - FRAME.w + 1, 1.414);
      }
    }
  }
  for (let y = FRAME.h - 1; y >= 0; y--) {
    const rowOff = y * FRAME.w;
    for (let x = FRAME.w - 1; x >= 0; x--) {
      const idx = rowOff + x;
      if (distToLand[idx] === 0) continue;
      if (x + 1 < FRAME.w) relaxChamfer(idx, idx + 1, 1);
      if (y + 1 < FRAME.h) {
        relaxChamfer(idx, idx + FRAME.w, 1);
        if (x + 1 < FRAME.w) relaxChamfer(idx, idx + FRAME.w + 1, 1.414);
        if (x > 0) relaxChamfer(idx, idx + FRAME.w - 1, 1.414);
      }
    }
  }

  // Adaptive resolution: full stride=1 on desktop for razor-smooth coastlines, stride=2 on phones/light devices
  const lowPowerDevice = window.innerWidth < 820 || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
  const stride = lowPowerDevice ? 2 : 1;
  const cols = Math.ceil(FRAME.w / stride);
  const rows = Math.ceil(FRAME.h / stride);
  const ids = new Int32Array(cols * rows).fill(-1);
  const cellKind = new Uint8Array(cols * rows); // 0 = inland empty, 1 = land, 2 = tucked Pacific coastal fringe

  const verts = [];
  const uvs = [];
  const colors = [];
  const normals = [];
  const cells = [];

  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;

  // High-resolution central-difference surface normal from full 541x618 heightfield
  const computeTerrainNormal = (gx, gz, centerRaw) => {
    const readClamped = (ix, iz) => {
      const v = readCell(ix, iz);
      return v === -32768 ? centerRaw : v;
    };
    const hL = readClamped(gx - 1, gz);
    const hR = readClamped(gx + 1, gz);
    const hU = readClamped(gx, gz - 1);
    const hD = readClamped(gx, gz + 1);
    const reliefGain = 1.52;
    const dhdx = ((hR - hL) * FRAME.elevScale * reliefGain) / (2 * FRAME.step);
    const dhdz = ((hD - hU) * FRAME.elevScale * reliefGain) / (2 * FRAME.step);
    const invLen = 1 / Math.hypot(dhdx, 1, dhdz);
    return [-dhdx * invLen, invLen, -dhdz * invLen];
  };

  const KX_INV = 1 / (111.32 * Math.cos(37.2 * DEG));
  const KY_INV = 1 / 110.57;

  // Pass 1: Classify California land cells & 1-cell tucked Pacific coastal fringe
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const gx = Math.min(FRAME.w - 1, i * stride);
      const gz = Math.min(FRAME.h - 1, j * stride);
      const raw = readCell(gx, gz);
      const gridIdx = j * cols + i;

      if (raw !== -32768) {
        cellKind[gridIdx] = 1;
        const wx = FRAME.x + gx * FRAME.step;
        // Keep below-sea-level basins (Death Valley / Salton Trough) visibly recessed without dipping under the ocean plane (-0.82)
        const wy = Math.max(-0.58, raw * FRAME.elevScale);
        const wz = FRAME.z + gz * FRAME.step;
        if (wx < minX) minX = wx;
        if (wx > maxX) maxX = wx;
        if (wz < minZ) minZ = wz;
        if (wz > maxZ) maxZ = wz;

        ids[gridIdx] = verts.length / 3;
        verts.push(wx, wy, wz);
        uvs.push((gx * FRAME.step) / FRAME.texW, (gz * FRAME.step) / FRAME.texH);

        // Distinct California regional biome shading: Central Valley alluvial warmth, Sierra granite & snow,
        // Mojave/Colorado sandstone deserts, and cool redwood/coastal mountain forests.
        const lat = 37.2 - wz * KY_INV;
        const lon = -119.4 + wx * KX_INV;
        const [nx, ny, nz] = computeTerrainNormal(gx, gz, raw);
        const slope = 1 - ny;

        // 1. Central Valley alluvial basin (warm sunlit golden-wheat / fertile lowland contrast)
        const valleyCenterLon = -121.75 + (40.0 - lat) * 0.62;
        const inValleySpan = smoothstep(34.9, 35.4, lat) * (1 - smoothstep(39.9, 40.5, lat));
        const valleyWidth = 1 - smoothstep(0.45, 0.95, Math.abs(lon - valleyCenterLon));
        const valleyMask = inValleySpan * valleyWidth * (1 - smoothstep(130, 290, raw));

        // 2. Southern & Eastern Deserts (Mojave, Death Valley, Colorado Desert — sun-baked ochre/sandstone)
        const eastOfDivide = smoothstep(-118.2 + (36.8 - lat) * 0.42, -117.1 + (36.8 - lat) * 0.42, lon);
        const desertSouth = 1 - smoothstep(35.8, 37.1, lat);
        const desertMask = Math.min(1, desertSouth * eastOfDivide * (1 - smoothstep(1350, 2150, raw)));
        const saltFlat = desertMask * (1 - smoothstep(-20, 95, raw)) * smoothstep(35.6, 36.2, lat);

        // 3. Sierra Nevada & Cascade alpine granite + bright snowcaps
        const granite = smoothstep(1350, 2450, raw) * smoothstep(35.2, 36.2, lat);
        const snow = smoothstep(2350, 3450, raw);

        // 4. Cool coastal forest & redwood mountain depth (North/Central Coast Ranges & mid-Sierra conifer belt)
        const forestBand = smoothstep(36.0, 38.6, lat) * smoothstep(260, 720, raw) * (1 - smoothstep(1750, 2450, raw));

        // 5. Crisp alpine/inland lake accents (Lake Tahoe & Salton Sea)
        const isTahoe = lat > 38.92 && lat < 39.26 && lon > -120.17 && lon < -119.92 && raw < 1940;
        const isSalton = lat > 33.08 && lat < 33.54 && lon > -116.08 && lon < -115.56 && raw < -45;

        let r = 1.0;
        let g = 1.0;
        let b = 1.0;

        // Apply Central Valley golden alluvial warmth
        r += valleyMask * 0.14;
        g += valleyMask * 0.06;
        b -= valleyMask * 0.12;

        // Apply Mojave / Colorado Desert terracotta-sandstone warmth + pale Death Valley salt basins
        r += desertMask * 0.22 + saltFlat * 0.10;
        g += desertMask * 0.04 + saltFlat * 0.10;
        b -= desertMask * 0.17 - saltFlat * 0.14;

        // Apply deep coastal/Sierra conifer contrast
        r -= forestBand * 0.08;
        g += forestBand * 0.02;
        b -= forestBand * 0.04;

        // Apply Sierra granite & high-elevation snowcap lift + crisp slope rock highlight
        r += granite * 0.06 + snow * 0.24 + slope * 0.12;
        g += granite * 0.07 + snow * 0.26 + slope * 0.10;
        b += granite * 0.11 + snow * 0.30 + slope * 0.08;

        if (isTahoe) { r = 0.42; g = 0.72; b = 0.94; }
        else if (isSalton) { r = 0.46; g = 0.76; b = 0.80; }

        colors.push(r, g, b);
        normals.push(nx, ny, nz);
      } else if (isPacific[gz * FRAME.w + gx]) {
        // Check if this Pacific cell immediately borders coastal land
        let nearGx = gx;
        let nearGz = gz;
        let bestDist = 99;
        let foundLand = false;
        for (let dz = -1; dz <= 1; dz++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (!dx && !dz) continue;
            const ngx = Math.min(FRAME.w - 1, Math.max(0, (i + dx) * stride));
            const ngz = Math.min(FRAME.h - 1, Math.max(0, (j + dz) * stride));
            if (readCell(ngx, ngz) !== -32768) {
              foundLand = true;
              const d = dx * dx + dz * dz;
              if (d < bestDist) {
                bestDist = d;
                nearGx = ngx;
                nearGz = ngz;
              }
            }
          }
        }
        if (foundLand) {
          cellKind[gridIdx] = 2;
          const wx = FRAME.x + gx * FRAME.step;
          const wz = FRAME.z + gz * FRAME.step;
          ids[gridIdx] = verts.length / 3;
          // Tuck fringe cleanly below the ocean plane (-0.92) for a silky coastline intersection
          verts.push(wx, -1.14, wz);
          uvs.push((nearGx * FRAME.step) / FRAME.texW, (nearGz * FRAME.step) / FRAME.texH);
          colors.push(0.54, 0.71, 0.76);
          normals.push(0, 1, 0);
        }
      }
    }
  }

  // Pass 2: 2-pass tangential Laplacian smoothing on Pacific coastal boundary vertices
  const coastalBoundaryVerts = [];
  for (let j = 1; j < rows - 1; j++) {
    for (let i = 1; i < cols - 1; i++) {
      const idx = j * cols + i;
      if (cellKind[idx] !== 1) continue;
      const hasFringe = cellKind[idx - 1] === 2
        || cellKind[idx + 1] === 2
        || cellKind[idx - cols] === 2
        || cellKind[idx + cols] === 2;
      if (!hasFringe) continue;
      const vid = ids[idx];
      if (verts[vid * 3 + 1] <= 1.25) {
        coastalBoundaryVerts.push([i, j, vid]);
      }
    }
  }
  for (let pass = 0; pass < 2; pass++) {
    const nextPos = [];
    for (const [i, j, vid] of coastalBoundaryVerts) {
      let sx = verts[vid * 3] * 2;
      let sz = verts[vid * 3 + 2] * 2;
      let w = 2;
      const neighbors = [
        ids[j * cols + (i - 1)],
        ids[j * cols + (i + 1)],
        ids[(j - 1) * cols + i],
        ids[(j + 1) * cols + i],
      ];
      for (const nvid of neighbors) {
        if (nvid >= 0) {
          sx += verts[nvid * 3];
          sz += verts[nvid * 3 + 2];
          w += 1;
        }
      }
      nextPos.push([vid, sx / w, sz / w]);
    }
    for (const [vid, nx, nz] of nextPos) {
      verts[vid * 3] = nx;
      verts[vid * 3 + 2] = nz;
    }
  }

  for (let j = 0; j < rows - 1; j++) {
    for (let i = 0; i < cols - 1; i++) {
      const idx = j * cols + i;
      const A = ids[idx];
      const B = ids[idx + 1];
      const C = ids[idx + cols];
      const D = ids[idx + cols + 1];
      if (A >= 0 && B >= 0 && C >= 0 && D >= 0) {
        if (cellKind[idx] === 1 || cellKind[idx + 1] === 1 || cellKind[idx + cols] === 1 || cellKind[idx + cols + 1] === 1) {
          cells.push(A, C, B, B, C, D);
        }
      }
    }
  }

  const terrainGeo = new T.BufferGeometry();
  terrainGeo.setAttribute('position', new T.Float32BufferAttribute(verts, 3));
  terrainGeo.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
  terrainGeo.setAttribute('color', new T.Float32BufferAttribute(colors, 3));
  terrainGeo.setAttribute('normal', new T.Float32BufferAttribute(normals, 3));
  terrainGeo.setIndex(cells);

  const terrainMat = new T.MeshStandardMaterial({
    map: land,
    vertexColors: true,
    roughness: 0.94,
    metalness: 0.01,
  });
  const terrainMesh = new T.Mesh(terrainGeo, terrainMat);
  scene.add(terrainMesh);

  // Clean architectural cut-board terrain skirt ONLY along inland borders (Oregon/Nevada/Arizona/Mexico)
  const skirtVerts = [];
  const skirtBaseY = -1.25;
  const pushSkirtQuad = (i1, i2) => {
    const x1 = verts[i1 * 3], y1 = verts[i1 * 3 + 1], z1 = verts[i1 * 3 + 2];
    const x2 = verts[i2 * 3], y2 = verts[i2 * 3 + 1], z2 = verts[i2 * 3 + 2];
    skirtVerts.push(
      x1, y1, z1, x2, y2, z2, x1, skirtBaseY, z1,
      x2, y2, z2, x2, skirtBaseY, z2, x1, skirtBaseY, z1
    );
  };
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const idx = j * cols + i;
      if (cellKind[idx] !== 1) continue;
      const a = ids[idx];
      if (i + 1 < cols && cellKind[idx + 1] === 1) {
        const b = ids[idx + 1];
        const northInland = j === 0 || cellKind[(j - 1) * cols + i] === 0 || cellKind[(j - 1) * cols + i + 1] === 0;
        const southInland = j === rows - 1 || cellKind[(j + 1) * cols + i] === 0 || cellKind[(j + 1) * cols + i + 1] === 0;
        if (northInland || southInland) pushSkirtQuad(a, b);
      }
      if (j + 1 < rows && cellKind[(j + 1) * cols + i] === 1) {
        const c = ids[(j + 1) * cols + i];
        const westInland = i === 0 || cellKind[j * cols + i - 1] === 0 || cellKind[(j + 1) * cols + i - 1] === 0;
        const eastInland = i === cols - 1 || cellKind[j * cols + i + 1] === 0 || cellKind[(j + 1) * cols + i + 1] === 0;
        if (westInland || eastInland) pushSkirtQuad(a, c);
      }
    }
  }
  if (skirtVerts.length) {
    const skirtGeo = new T.BufferGeometry();
    skirtGeo.setAttribute('position', new T.Float32BufferAttribute(skirtVerts, 3));
    skirtGeo.computeVertexNormals();
    const skirtMat = new T.MeshStandardMaterial({
      color: '#2c3534',
      roughness: 0.96,
      metalness: 0.0,
      side: T.DoubleSide,
    });
    scene.add(new T.Mesh(skirtGeo, skirtMat));
  }

  // --- Procedural 512x512 Continental-Shelf Pacific Bathymetry + Dark Archival Mat Board ---
  const boardCenterX = (minX + maxX) / 2;
  const boardCenterZ = (minZ + maxZ) / 2;
  const boardW = (maxX - minX) + 56;
  const boardD = (maxZ - minZ) + 56;

  function buildBathymetryTexture() {
    const size = 512;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(size, size);
    const data = img.data;

    for (let py = 0; py < size; py++) {
      const wz = boardCenterZ - boardD / 2 + (py / (size - 1)) * boardD;
      const gz = (wz - FRAME.z) / FRAME.step;
      const iz0 = Math.max(0, Math.min(FRAME.h - 1, Math.floor(gz)));
      const iz1 = Math.min(FRAME.h - 1, iz0 + 1);
      const tz = Math.max(0, Math.min(1, gz - iz0));

      for (let px = 0; px < size; px++) {
        const wx = boardCenterX - boardW / 2 + (px / (size - 1)) * boardW;
        const gx = (wx - FRAME.x) / FRAME.step;
        const ix0 = Math.max(0, Math.min(FRAME.w - 1, Math.floor(gx)));
        const ix1 = Math.min(FRAME.w - 1, ix0 + 1);
        const tx = Math.max(0, Math.min(1, gx - ix0));

        const i00 = iz0 * FRAME.w + ix0;
        const i10 = iz0 * FRAME.w + ix1;
        const i01 = iz1 * FRAME.w + ix0;
        const i11 = iz1 * FRAME.w + ix1;

        const dTop = distToLand[i00] + (distToLand[i10] - distToLand[i00]) * tx;
        const dBot = distToLand[i01] + (distToLand[i11] - distToLand[i01]) * tx;
        const distCells = dTop + (dBot - dTop) * tz;

        const pTop = isPacific[i00] + (isPacific[i10] - isPacific[i00]) * tx;
        const pBot = isPacific[i01] + (isPacific[i11] - isPacific[i01]) * tx;
        let oceanMask = pTop + (pBot - pTop) * tz;

        // Soft feather right along the Oregon/Pacific and Baja/Pacific outer margin lines
        if (gz <= 15) {
          oceanMask = 1 - smoothstep(14.5, 19.5, gx);
        } else if (gz >= 602) {
          oceanMask = 1 - smoothstep(372.5, 377.5, gx);
        }

        // Luminous matte Pacific continental shelf (shallow coastal turquoise -> mid shelf -> deep oceanic indigo)
        // distinctly separated from the warm matte charcoal archival mat board east of Oregon/Nevada/Arizona/Mexico.
        const shallow = 1 - smoothstep(0.0, 9.0, distCells);
        const shelf = 1 - smoothstep(4.5, 34.0, distCells);
        const midSlope = 1 - smoothstep(20.0, 82.0, distCells);
        const contourBand = (Math.abs(distCells - 10.0) < 0.7 || Math.abs(distCells - 26.0) < 0.85 || Math.abs(distCells - 50.0) < 0.95) ? 16 : 0;

        const edgeX = Math.abs(px / (size - 1) - 0.5) * 2;
        const edgeY = Math.abs(py / (size - 1) - 0.5) * 2;
        const edgeFade = 1 - smoothstep(0.80, 1.0, Math.max(edgeX, edgeY)) * 0.24;

        const oceanR = 22 + midSlope * 20 + shelf * 34 + shallow * 46 + contourBand;
        const oceanG = 58 + midSlope * 36 + shelf * 48 + shallow * 54 + contourBand;
        const oceanB = 82 + midSlope * 40 + shelf * 46 + shallow * 44 + contourBand;

        // Warm matte archival charcoal mat board along Oregon, Nevada, Arizona & Mexico borders
        const inlandHalo = 1 - smoothstep(0.0, 12.0, distCells);
        const landMatR = 21 + inlandHalo * 6;
        const landMatG = 23 + inlandHalo * 6;
        const landMatB = 24 + inlandHalo * 5;

        const r = Math.round((landMatR + (oceanR - landMatR) * oceanMask) * edgeFade);
        const g = Math.round((landMatG + (oceanG - landMatG) * oceanMask) * edgeFade);
        const b = Math.round((landMatB + (oceanB - landMatB) * oceanMask) * edgeFade);

        const o = (py * size + px) * 4;
        data[o] = Math.min(255, r);
        data[o + 1] = Math.min(255, g);
        data[o + 2] = Math.min(255, b);
        data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    tex.minFilter = T.LinearFilter;
    tex.magFilter = T.LinearFilter;
    tex.wrapS = T.ClampToEdgeWrapping;
    tex.wrapT = T.ClampToEdgeWrapping;
    tex.needsUpdate = true;
    return tex;
  }

  const oceanTex = buildBathymetryTexture();
  const oceanMat = new T.MeshStandardMaterial({
    map: oceanTex,
    emissiveMap: oceanTex,
    emissive: new T.Color('#5a92ac'),
    emissiveIntensity: 0.24,
    color: '#eef5f7',
    roughness: 0.90,
    metalness: 0.02,
  });
  const oceanPlane = new T.Mesh(new T.PlaneGeometry(boardW, boardD), oceanMat);
  oceanPlane.rotateX(-Math.PI / 2);
  oceanPlane.position.set(boardCenterX, -0.82, boardCenterZ);
  oceanPlane.renderOrder = 1;
  const board = new T.Group();
  board.visible = false;
  scene.add(board);
  board.add(oceanPlane);

  const plinthThickness = 26;
  const plinthGeo = new T.BoxGeometry(boardW + 24, plinthThickness, boardD + 24);
  const plinthMat = new T.MeshStandardMaterial({
    color: '#222828',
    roughness: 0.94,
    metalness: 0.02,
    polygonOffset: true,
    polygonOffsetFactor: 2,
    polygonOffsetUnits: 2,
  });
  const plinthMesh = new T.Mesh(plinthGeo, plinthMat);
  plinthMesh.position.set(boardCenterX, -1.25 - plinthThickness / 2, boardCenterZ);
  board.add(plinthMesh);

  const rimMat = new T.LineBasicMaterial({ color: '#586460', transparent: true, opacity: 0.65 });
  const rimLines = new T.LineSegments(new T.EdgesGeometry(plinthGeo), rimMat);
  rimLines.position.copy(plinthMesh.position);
  board.add(rimLines);

  const innerFramePts = [
    new T.Vector3(boardCenterX - boardW / 2, -0.76, boardCenterZ - boardD / 2),
    new T.Vector3(boardCenterX + boardW / 2, -0.76, boardCenterZ - boardD / 2),
    new T.Vector3(boardCenterX + boardW / 2, -0.76, boardCenterZ + boardD / 2),
    new T.Vector3(boardCenterX - boardW / 2, -0.76, boardCenterZ + boardD / 2),
  ];
  const innerRimMat = new T.LineBasicMaterial({ color: '#6b7873', transparent: true, opacity: 0.42 });
  board.add(new T.LineLoop(new T.BufferGeometry().setFromPoints(innerFramePts), innerRimMat));

  const tableShadow = new T.Mesh(
    new T.PlaneGeometry(boardW + 76, boardD + 76),
    new T.MeshBasicMaterial({ color: '#040607', transparent: true, opacity: 0.72 })
  );
  tableShadow.rotateX(-Math.PI / 2);
  tableShadow.position.set(boardCenterX + 6, -1.25 - plinthThickness - 0.5, boardCenterZ + 10);
  board.add(tableShadow);

  // --- Statewide Night City Glow (subtle warm metropolitan illumination after dark; hidden by day) ---
  const nightCityGroup = new T.Group();
  const nightCityMats = [];
  {
    const glowC = document.createElement('canvas');
    glowC.width = glowC.height = 64;
    const gctx = glowC.getContext('2d');
    const grd = gctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,244,210,1)');
    grd.addColorStop(0.28, 'rgba(255,194,104,0.72)');
    grd.addColorStop(0.62, 'rgba(255,152,66,0.22)');
    grd.addColorStop(1, 'rgba(255,140,60,0)');
    gctx.fillStyle = grd;
    gctx.fillRect(0, 0, 64, 64);
    const glowTex = new T.CanvasTexture(glowC);

    const METROS = [
      // [lat, lon, radiusKm, intensity, clusterDots]
      [34.05, -118.24, 54, 0.92, 26], // Los Angeles Basin
      [33.85, -117.75, 42, 0.72, 16], // Orange County / Inland Empire
      [37.78, -122.34, 38, 0.88, 18], // SF / Oakland Bay Core
      [37.34, -121.89, 34, 0.80, 14], // San Jose / Silicon Valley
      [32.74, -117.15, 36, 0.82, 14], // San Diego
      [38.58, -121.49, 30, 0.76, 12], // Sacramento
      [36.74, -119.79, 24, 0.64,  8], // Fresno
      [35.37, -119.02, 22, 0.60,  7], // Bakersfield
      [37.96, -121.29, 20, 0.56,  6], // Stockton / Modesto
      [34.42, -119.70, 18, 0.52,  5], // Santa Barbara
      [36.60, -121.89, 17, 0.48,  5], // Monterey Bay
      [40.59, -122.39, 18, 0.50,  5], // Redding
      [39.73, -121.84, 15, 0.46,  4], // Chico
      [38.44, -122.71, 18, 0.52,  5], // Santa Rosa
      [33.83, -116.54, 20, 0.52,  5], // Palm Springs / Coachella
      [40.80, -124.16, 14, 0.42,  4], // Eureka
    ];
    let nSeed = 90210;
    const nrnd = () => ((nSeed = (nSeed * 16807) % 2147483647) / 2147483647);

    for (const [lat, lon, rad, k, nDots] of METROS) {
      const [mx, mz] = latLonToWorld(lat, lon);
      const my = sampleElev(mx, mz) + 1.15;
      const mat = new T.MeshBasicMaterial({
        map: glowTex,
        color: '#ffb862',
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: T.AdditiveBlending,
        toneMapped: false,
      });
      nightCityMats.push({ mat, k });
      const pool = new T.Mesh(new T.PlaneGeometry(rad * 2.1, rad * 2.1), mat);
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(mx, my, mz);
      pool.renderOrder = 3;
      nightCityGroup.add(pool);

      for (let q = 0; q < nDots; q++) {
        const a = nrnd() * Math.PI * 2;
        const rr = Math.pow(nrnd(), 0.75) * rad * 0.72;
        const px = mx + Math.cos(a) * rr;
        const pz = mz + Math.sin(a) * rr * 0.85;
        const gx = Math.round((px - FRAME.x) / FRAME.step);
        const gz = Math.round((pz - FRAME.z) / FRAME.step);
        if (gx < 0 || gx >= FRAME.w || gz < 0 || gz >= FRAME.h || readCell(gx, gz) === -32768) continue;
        const sz = 4.5 + nrnd() * 5.5;
        const dot = new T.Mesh(new T.PlaneGeometry(sz, sz), mat);
        dot.rotation.x = -Math.PI / 2;
        dot.position.set(px, sampleElev(px, pz) + 1.45, pz);
        dot.renderOrder = 4;
        nightCityGroup.add(dot);
      }
    }
    nightCityGroup.visible = false;
    scene.add(nightCityGroup);
  }

  // --- Astronomical Pacific Lighting Rig (36.8°N, 119.5°W) ---
  const hemiLight = new T.HemisphereLight('#eef5fa', '#4a5248', 1.10);
  scene.add(hemiLight);

  const sunLight = new T.DirectionalLight('#ffefd6', 1.92);
  sunLight.target.position.set(boardCenterX, 0, boardCenterZ);
  scene.add(sunLight);
  scene.add(sunLight.target);

  const fillLight = new T.DirectionalLight('#86bce2', 0.34);
  fillLight.target.position.set(boardCenterX, 0, boardCenterZ);
  scene.add(fillLight);
  scene.add(fillLight.target);

  const cDaySun = new T.Color('#fff0d6');
  const cGoldenSun = new T.Color('#ff984e');
  const cNightSun = new T.Color('#7caee2');

  const cDaySky = new T.Color('#eaf4fc');
  const cGoldenSky = new T.Color('#e8c3a2');
  const cNightSky = new T.Color('#6496cc');

  const cDayGround = new T.Color('#5a5446');
  const cNightGround = new T.Color('#182433');

  const cDayOceanTint = new T.Color('#f4fafc');
  const cGoldenOceanTint = new T.Color('#e0cab8');
  const cNightOceanTint = new T.Color('#5c7c9c');

  const cDayPlinth = new T.Color('#242b2a');
  const cNightPlinth = new T.Color('#151c22');

  const cDayRim = new T.Color('#62706b');
  const cNightRim = new T.Color('#344858');

  function applyAstronomicalLighting() {
    const clock = getPacificClock(previewTime);
    const solar = computeSolarPosition(clock, SUN_LAT, SUN_LON);

    const dayFactor = smoothstep(-3, 18, solar.altDeg);
    const goldenFactor = Math.exp(-Math.pow((solar.altDeg - 4) / 8.5, 2));
    const twilightFactor = smoothstep(-8, 4, solar.altDeg);

    const sunDist = 1300;
    if (solar.altDeg > -4) {
      // Sculptural raking afternoon angle so Sierra Nevada, Cascades & desert ranges cast crisp relief contrast
      const clampedAlt = Math.max(solar.alt, 10 * DEG) * 0.78;
      const sx = boardCenterX + sunDist * Math.cos(clampedAlt) * Math.sin(solar.az);
      const sy = sunDist * Math.sin(clampedAlt);
      const sz = boardCenterZ - sunDist * Math.cos(clampedAlt) * Math.cos(solar.az);
      sunLight.position.set(sx, sy, sz);
      fillLight.position.set(
        boardCenterX - (sx - boardCenterX) * 0.7,
        560,
        boardCenterZ - (sz - boardCenterZ) * 0.7
      );
    } else {
      sunLight.position.set(boardCenterX - 540, 680, boardCenterZ - 380);
      fillLight.position.set(boardCenterX + 480, 520, boardCenterZ + 400);
    }

    sunLight.color.copy(cNightSun).lerp(cDaySun, dayFactor).lerp(cGoldenSun, goldenFactor * 0.80);
    sunLight.intensity = 0.52 + dayFactor * 1.38 + goldenFactor * 0.16;

    hemiLight.color.copy(cNightSky).lerp(cDaySky, dayFactor).lerp(cGoldenSky, goldenFactor * 0.45);
    hemiLight.groundColor.copy(cNightGround).lerp(cDayGround, dayFactor);
    hemiLight.intensity = 0.72 + dayFactor * 0.34;

    fillLight.intensity = 0.38 - dayFactor * 0.08;

    const nightGlow = 1 - smoothstep(-6, 3, solar.altDeg);
    nightCityGroup.visible = nightGlow > 0.02;
    for (const item of nightCityMats) {
      item.mat.opacity = nightGlow * item.k;
    }

    oceanMat.color.copy(cNightOceanTint).lerp(cDayOceanTint, twilightFactor).lerp(cGoldenOceanTint, goldenFactor * 0.50);
    oceanMat.emissiveIntensity = 0.14 + dayFactor * 0.18;
    plinthMat.color.copy(cNightPlinth).lerp(cDayPlinth, twilightFactor);
    rimMat.color.copy(cNightRim).lerp(cDayRim, twilightFactor);


    return solar.altDeg <= -3 ? 'night' : (solar.altDeg < 13 ? 'golden' : 'day');
  }

  const framingPoints = [];
  for (const x of [boardCenterX - boardW / 2 - 32, boardCenterX + boardW / 2 + 44]) {
    for (const z of [boardCenterZ - boardD / 2 - 28, boardCenterZ + boardD / 2 + 48]) {
      for (const y of [-28, 0]) framingPoints.push(x, y, z);
    }
  }
  return { board, framingPoints, terrainPositions: terrainGeo.attributes.position.array, sampleElev, applyAstronomicalLighting };
}
