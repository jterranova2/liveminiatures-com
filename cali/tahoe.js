import * as T from './vendor/three.module.js';
import { around, wideLook, moonRelief, moonlit, townGlow, quietLakes } from './surround.js?v=pass32-dec25';

// The Nevada half of Lake Tahoe. The state ends mid-lake, so without this the cut edge runs through the water as a wall.
// Real heights and a picture matched to the California side (tools/cali/bake_tahoe.py); past the ridge it sinks into the land next door.
const X0 = -60, Z0 = -250, W = 34, H = 80, CELL = 0.5, GW = 69, GH = 161, BASE = -0.74;
const ease = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

// topAt: the height of the state's own cut edge; line: the state line, in hundredths of a unit
export async function createTahoe({ scene, topAt, line, frame, dusk, state }) {
  const [res, map] = await Promise.all([fetch('./tahoe-dec25.bin?v=pass32-dec25'), new T.TextureLoader().loadAsync('./tahoe-dec25.webp?v=pass32-dec25')]);
  const raw = new Int16Array(await res.arrayBuffer()), n = GW * GH;
  if (!res.ok || raw.length !== n * 2) throw new Error('tahoe-dec25.bin');
  map.flipY = false; map.colorSpace = T.SRGBColorSpace; map.anisotropy = 4;

  const runs = [];
  for (let q = 0; q + 3 < line.length; q += 2) {
    const [ax, az, bx, bz] = [line[q] / 100, line[q + 1] / 100, line[q + 2] / 100, line[q + 3] / 100];
    if (Math.max(ax, bx) > X0 - 4 && Math.min(ax, bx) < X0 + W + 4 && Math.max(az, bz) > Z0 - 4 && Math.min(az, bz) < Z0 + H + 4) runs.push([ax, az, bx, bz]);
  }
  // how far past the line a point is (below 0: inside California), and the nearest place on it
  const past = (x, z) => {
    let best = Infinity, at = [x, z], side = 1;
    for (const [ax, az, bx, bz] of runs) {
      const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz))), px = ax + dx * t, pz = az + dz * t, d = Math.hypot(x - px, z - pz);
      if (d < best - 1e-6) { best = d; at = [px, pz]; side = dx * (z - az) - dz * (x - ax) < 0 ? 1 : -1; }
    }
    return [best * side, at];
  };

  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 4), uv = new Float32Array(n * 2), out = new Float32Array(n), keep = new Float32Array(n), cells = [];
  const hAt = (i, j) => raw[Math.max(0, Math.min(GH - 1, j)) * GW + Math.max(0, Math.min(GW - 1, i))];
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
    const k = j * GW + i, x = X0 + i * CELL, z = Z0 + j * CELL, m = raw[k], [d, at] = past(x, z);
    keep[k] = raw[n + k] / 10000; out[k] = d;
    const own = m * frame.elevScale - 0.05, y = d <= 0 ? topAt(x, z) + (d > -2.4 ? 0.3 : -0.12) : topAt(...at) + 0.3 + (own - topAt(...at) - 0.3) * ease(d / 3);
    pos.set([x, BASE + (y - BASE) * keep[k], z], k * 3);
    // lit like the state's own ground: slopes read over the same distance
    const g = frame.elevScale * 1.52 / (6 * CELL), nx = -(hAt(i + 3, j) - hAt(i - 3, j)) * g, nz = -(hAt(i, j + 3) - hAt(i, j - 3)) * g, len = Math.hypot(nx, 1, nz);
    nor.set([nx / len, 1 / len, nz / len], k * 3);
    const granite = ease((m - 1350) / 1100), snow = ease((m - 2350) / 1100), forest = ease((m - 260) / 460) * (1 - ease((m - 1750) / 700)), slope = 1 - 1 / len;
    col.set([1 - forest * 0.08 + granite * 0.06 + snow * 0.08 + slope * 0.12, 1 + forest * 0.02 + granite * 0.07 + snow * 0.09 + slope * 0.10, 1 - forest * 0.04 + granite * 0.11 + snow * 0.11 + slope * 0.08, ease((d + 2.3) / 1.0)], k * 4);      // laid 1.5 km over the line, over the pale rim of the state's picture
    uv.set([i * CELL / W, j * CELL / H], k * 2);
  }
  for (let j = 0; j < GH - 1; j++) for (let i = 0; i < GW - 1; i++) {
    const a = j * GW + i, b = a + 1, c = a + GW, d = c + 1;
    if (Math.max(out[a], out[b], out[c], out[d]) > -2.4 && Math.max(keep[a], keep[b], keep[c], keep[d]) > 0.002) cells.push(a, c, b, b, c, d);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(nor, 3));
  geo.setAttribute('color', new T.BufferAttribute(col, 4)); geo.setAttribute('uv', new T.BufferAttribute(uv, 2)); geo.setIndex(cells);
  const mat = new T.MeshStandardMaterial({ map, vertexColors: true, roughness: 0.94, metalness: 0.01, transparent: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 });
  // a point's place in the state picture, from its place in this one
  const f = (v) => v.toFixed(6);
  townGlow(mat, dusk, `(vMapUv * vec2(${f(W / frame.texW)}, ${f(H / frame.texH)}) + vec2(${f((X0 - frame.x) / frame.texW)}, ${f((Z0 - frame.z) / frame.texH)}))`);
  moonlit(mat, dusk, moonRelief); quietLakes(mat, dusk);
  const mesh = new T.Mesh(geo, mat);
  mesh.name = 'tahoe'; mesh.renderOrder = 1.2; mesh.visible = false;
  scene.add(mesh);

  // North of the lake, in the closer views, the hills run down past the line for some 11 km instead of ending in a cut wall. Made up, not mapped:
  // it is California's own ground mirrored across the line, sinking and fading into the plain land next door.
  const S0 = -528, S1 = -230, AT = [-2.4, -1.4, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], OUT = AT.length - 1, RIM = 1.5, rows = S1 - S0 + 1, sp = [], sn = [], sc = [], su = [], si = [], seam = line.length ? (z) => {
    for (let q = 0; q + 3 < line.length; q += 2) { const az = line[q + 1] / 100, bz = line[q + 3] / 100, ax = line[q] / 100, bx = line[q + 2] / 100; if (Math.min(az, bz) <= z && Math.max(az, bz) >= z && az !== bz && ax < -45 && ax > -60) return ax + (bx - ax) * (z - az) / (bz - az); } return null; } : () => null;
  const wave = (z) => 0.78 + 0.13 * Math.sin(z * 0.21) + 0.09 * Math.sin(z * 0.53 + 1.3), high = (x0, z, d) => { const t = topAt(x0 - Math.max(Math.abs(d), 0.6), z); return BASE + 0.012 + (t + 0.3 - BASE) * (1 - ease(Math.max(0, d) / (11 * wave(z)))); };
  let from = -52.9;
  for (let j = 0; j < rows; j++) { const z = S0 + j, x0 = seam(z) ?? from; from = x0;
    for (let i = 0; i <= OUT; i++) {
      const d = AT[i], g = 1.4, nx = -(high(x0, z, d + 1) - high(x0, z, d - 1)) / 2 * g, nz = -(high(x0, z + 1, d) - high(x0, z - 1, d)) / 2 * g, l = Math.hypot(nx, 1, nz);
      sp.push(x0 + d, high(x0, z, d), z); sn.push(nx / l, 1 / l, nz / l); su.push((x0 - (d < -RIM ? -d : RIM + Math.max(0, d)) - frame.x) / frame.texW, (z - frame.z) / frame.texH);
      sc.push(1, 1, 1, (1 - ease((d / (11 * wave(z)) - 0.22) / 0.74)) * ease((S1 - z) / 8) * ease((z - S0) / 10) * (i ? 1 : 0));
      if (i < OUT && j < rows - 1) { const a = j * (OUT + 1) + i, c = a + OUT + 1; si.push(a, c, a + 1, a + 1, c, c + 1); }
    } }
  let hills = null;
  if (state) {
    const hg = new T.BufferGeometry(); hg.setAttribute('position', new T.Float32BufferAttribute(sp, 3)); hg.setAttribute('normal', new T.Float32BufferAttribute(sn, 3)); hg.setAttribute('uv', new T.Float32BufferAttribute(su, 2)); hg.setAttribute('color', new T.Float32BufferAttribute(sc, 4)); hg.setIndex(si);
    const hm = new T.MeshStandardMaterial({ map: state, vertexColors: true, roughness: 0.94, metalness: 0.01, transparent: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6 }); moonlit(hm, dusk, moonRelief);
    hills = new T.Mesh(hg, hm); hills.name = 'tahoe-hills'; hills.renderOrder = 1.15; hills.visible = false; scene.add(hills);
  }
  return { update(tint) { if (hills) { hills.material.color.copy(tint); hills.material.opacity = around.value * (1 - wideLook.value); hills.visible = hills.material.opacity > 0.002; } mat.color.copy(tint); mat.opacity = around.value; mesh.visible = around.value > 0.002; } };
}
