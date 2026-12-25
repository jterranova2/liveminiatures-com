import * as T from './vendor/three.module.js';
import { around, moonRelief, moonlit, townGlow, quietLakes } from './surround.js?v=pass29-dec25';

// The Nevada half of Lake Tahoe. The state ends mid-lake, so without this the cut edge runs through the water as a wall.
// Real heights and a picture matched to the California side (tools/cali/bake_tahoe.py); past the ridge it sinks into the land next door.
const X0 = -60, Z0 = -250, W = 34, H = 80, CELL = 0.5, GW = 69, GH = 161, BASE = -0.74;
const ease = (t) => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };

// topAt: the height of the state's own cut edge; line: the state line, in hundredths of a unit
export async function createTahoe({ scene, topAt, line, frame, dusk }) {
  const [res, map] = await Promise.all([fetch('./tahoe-dec25.bin?v=pass29-dec25'), new T.TextureLoader().loadAsync('./tahoe-dec25.webp?v=pass29-dec25')]);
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

  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Float32Array(n * 3), uv = new Float32Array(n * 2), out = new Float32Array(n), keep = new Float32Array(n), cells = [];
  const hAt = (i, j) => raw[Math.max(0, Math.min(GH - 1, j)) * GW + Math.max(0, Math.min(GW - 1, i))];
  for (let j = 0; j < GH; j++) for (let i = 0; i < GW; i++) {
    const k = j * GW + i, x = X0 + i * CELL, z = Z0 + j * CELL, m = raw[k], [d, at] = past(x, z);
    keep[k] = raw[n + k] / 10000; out[k] = d;
    const own = m * frame.elevScale - 0.05, y = d <= 0 ? topAt(x, z) - 0.12 : topAt(...at) + 0.03 + (own - topAt(...at) - 0.03) * ease(d / 3);
    pos.set([x, BASE + (y - BASE) * keep[k], z], k * 3);
    // lit like the state's own ground: slopes read over the same distance
    const g = frame.elevScale * 1.52 / (6 * CELL), nx = -(hAt(i + 3, j) - hAt(i - 3, j)) * g, nz = -(hAt(i, j + 3) - hAt(i, j - 3)) * g, len = Math.hypot(nx, 1, nz);
    nor.set([nx / len, 1 / len, nz / len], k * 3);
    const granite = ease((m - 1350) / 1100), snow = ease((m - 2350) / 1100), forest = ease((m - 260) / 460) * (1 - ease((m - 1750) / 700)), slope = 1 - 1 / len;
    col.set([1 - forest * 0.08 + granite * 0.06 + snow * 0.08 + slope * 0.12, 1 + forest * 0.02 + granite * 0.07 + snow * 0.09 + slope * 0.10, 1 - forest * 0.04 + granite * 0.11 + snow * 0.11 + slope * 0.08], k * 3);
    uv.set([i * CELL / W, j * CELL / H], k * 2);
  }
  for (let j = 0; j < GH - 1; j++) for (let i = 0; i < GW - 1; i++) {
    const a = j * GW + i, b = a + 1, c = a + GW, d = c + 1;
    if (Math.max(out[a], out[b], out[c], out[d]) > -0.35 && Math.max(keep[a], keep[b], keep[c], keep[d]) > 0.002) cells.push(a, c, b, b, c, d);
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setAttribute('normal', new T.BufferAttribute(nor, 3));
  geo.setAttribute('color', new T.BufferAttribute(col, 3)); geo.setAttribute('uv', new T.BufferAttribute(uv, 2)); geo.setIndex(cells);
  const mat = new T.MeshStandardMaterial({ map, vertexColors: true, roughness: 0.94, metalness: 0.01, transparent: true });
  // a point's place in the state picture, from its place in this one
  const f = (v) => v.toFixed(6);
  townGlow(mat, dusk, `(vMapUv * vec2(${f(W / frame.texW)}, ${f(H / frame.texH)}) + vec2(${f((X0 - frame.x) / frame.texW)}, ${f((Z0 - frame.z) / frame.texH)}))`);
  moonlit(mat, dusk, moonRelief); quietLakes(mat, dusk);
  const mesh = new T.Mesh(geo, mat);
  mesh.name = 'tahoe'; mesh.renderOrder = 1.2; mesh.visible = false;
  scene.add(mesh);
  return { update(tint) { mat.color.copy(tint); mat.opacity = around.value; mesh.visible = around.value > 0.002; } };
}
