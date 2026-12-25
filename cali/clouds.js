// The sky over the map by default: a few soft, separate clouds, more of them where the weather stations report more cloud, none
// where they report clear sky. How much is covered comes from the live readings; where each cloud sits is illustrative.
// They thin out by getting fewer and smaller beyond the state and the coast, so no edge follows the border.
import * as T from './vendor/three.module.js';

const BOX = { x0: -660, x1: 700, z0: -740, z1: 720 };
const N = 512, C = 40;
const ease = (a, b, v) => { const q = Math.max(0, Math.min(1, (v - a) / (b - a))); return q * q * (3 - 2 * q); };

// one fixed field of soft lumps, each value replaced by its rank, so "the top fifth" really covers a fifth of the map
let field = null, puff = null;
function lumps() {
  if (field) return field;
  let seed = 966118;      // chosen so every region gets its fair share of the clouds
  const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const G = 256, grid = Float32Array.from({ length: G * G }, rnd);
  const at = (x, y) => {
    const ix = Math.floor(x), iy = Math.floor(y); let u = x - ix, v = y - iy; u = u * u * u * (u * (u * 6 - 15) + 10); v = v * v * v * (v * (v * 6 - 15) + 10);
    const a = (iy & 255) * G, b = ((iy + 1) & 255) * G, i = ix & 255, j = (ix + 1) & 255;
    return (grid[a + i] * (1 - u) + grid[a + j] * u) * (1 - v) + (grid[b + i] * (1 - u) + grid[b + j] * u) * v;
  };
  const raw = new Float32Array(N * N), kx = (BOX.x1 - BOX.x0) / N / 104, kz = (BOX.z1 - BOX.z0) / N / 104;
  // each finer layer is turned, so nothing lines up with the grid
  const turn = (x, y, f, c, d, o) => at((x * c - y * d) * f + o, (x * d + y * c) * f + o * 1.7);
  puff = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x = i * kx * 0.80 + j * kz * 0.20, y = j * kz * 1.08 - i * kx * 0.16, k = j * N + i;      // drawn out a little along the usual west wind
    const wx = x + 0.26 * (at(x * 2.1 + 31.2, y * 2.1 + 8.1) - 0.5), wy = y + 0.26 * (at(x * 2.1 + 77.7, y * 2.1 + 51.3) - 0.5);
    const fine = 0.5 * turn(wx, wy, 4.3, 0.6, 0.8, 9) + 0.3 * turn(wx, wy, 9.1, 0.28, 0.96, 3) + 0.2 * turn(wx, wy, 18.7, 0.9, 0.44, 21);
    puff[k] = fine; raw[k] = turn(wx, wy, 1, 0.8, 0.6, 40) + 0.40 * turn(wx, wy, 2.1, 0.35, 0.94, 5) + 0.42 * fine;
  }
  const order = Float32Array.from(raw).sort(), M = 1024, cut = Float32Array.from({ length: M + 1 }, (_, i) => order[Math.min(N * N - 1, Math.floor(i / M * (N * N - 1)))]);
  field = raw.map((v) => { let a = 0, b = M; while (b - a > 1) { const m = (a + b) >> 1; if (cut[m] <= v) a = m; else b = m; } return (a + Math.min(1, (v - cut[a]) / (cut[b] - cut[a] + 1e-9))) / M; });
  return field;
}

// px: RGBA bytes, N by N. stations: { wx, wz, cloud 0 to 100, precip, snow, tempF }. away(x, z): km outside the state.
export function drawClouds(px, stations, away) {
  const n = lumps(), share = new Float32Array((C + 1) ** 2), rain = new Float32Array((C + 1) ** 2);
  for (let j = 0, k = 0; j <= C; j++) for (let i = 0; i <= C; i++, k++) {
    const x = BOX.x0 + (BOX.x1 - BOX.x0) * i / C, z = BOX.z0 + (BOX.z1 - BOX.z0) * j / C;
    let w = 0, c = 0, r = 0;
    for (const s of stations) {
      const d2 = (x - s.wx) ** 2 + (z - s.wz) ** 2 + 2400, q = 1 / (d2 * Math.sqrt(d2)), snowy = s.snow > 0.002 || s.tempF <= 35;
      w += q; c += q * s.cloud; if (!snowy) r += q * ease(0.002, 0.14, s.precip);
    }
    share[k] = c / w > 12 ? 0.34 * Math.pow((c / w - 12) / 88, 1.15) * (1 - ease(35, 210, away(x, z))) : 0; rain[k] = r / w;
  }
  const read = (a, u, v) => { const x = Math.min(C - 1e-3, u * C), y = Math.min(C - 1e-3, v * C), i = x | 0, j = y | 0, s = x - i, t = y - j, k = j * (C + 1) + i; return (a[k] * (1 - s) + a[k + 1] * s) * (1 - t) + (a[k + C + 1] * (1 - s) + a[k + C + 2] * s) * t; };
  const body = new Float32Array(N * N);
  for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) { const f = read(share, i / N, j / N); if (f > 0.004) { const t = Math.max(0, (n[k] - 1 + f) / f); body[k] = (1 - Math.exp(-5 * t * t)) * (0.62 + 0.76 * Math.max(0, Math.min(1, puff[k] * 2 - 0.5)) * 0.5); } }
  for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) {
    const a = Math.min(1, body[k]) * 0.86, under = i > 5 && j > 5 ? body[k - 5 * N - 5] * 0.17 : 0, o = k * 4, all = a + under * (1 - a);
    if (all < 0.004) { px[o] = px[o + 1] = px[o + 2] = 215; px[o + 3] = 0; continue; }
    // lit from the north-west like the hills: that side of each cloud, and of each billow in it, is bright; the far side falls into soft blue-grey
    let slope = 0;
    if (i > 8 && j > 8 && i < N - 9 && j < N - 9) slope = 0.55 * (body[k + 8 * N + 8] - body[k - 8 * N - 8]) + 2.2 * (puff[k + 2 * N + 2] - puff[k - 2 * N - 2]);
    const lit = Math.max(0, Math.min(1, 0.62 + slope)), wet = read(rain, i / N, j / N), own = a / all;
    px[o] = Math.round((176 + 74 * lit - 50 * wet) * own + 18 * (1 - own)); px[o + 1] = Math.round((188 + 62 * lit - 38 * wet) * own + 26 * (1 - own)); px[o + 2] = Math.round((203 + 46 * lit - 26 * wet) * own + 32 * (1 - own));
    px[o + 3] = Math.round(all * 255);
  }
}

export function createClouds({ dusk, elev, away }) {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = N;
  const ctx = canvas.getContext('2d'), tex = new T.CanvasTexture(canvas); tex.colorSpace = T.SRGBColorSpace; tex.flipY = false;
  const S = 48, at = (i, j) => [BOX.x0 + (BOX.x1 - BOX.x0) * i / S, BOX.z0 + (BOX.z1 - BOX.z0) * j / S];
  let h = new Float32Array((S + 1) ** 2);
  for (let j = 0, k = 0; j <= S; j++) for (let i = 0; i <= S; i++, k++) { const v = away(...at(i, j)) > 40 ? 0 : elev(...at(i, j)); h[k] = Number.isFinite(v) ? Math.max(0, v) : 0; }
  for (let pass = 0; pass < 4; pass++) h = h.map((v, k) => { const i = k % (S + 1), j = (k / (S + 1)) | 0; let s = 0, c = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if (i + a >= 0 && i + a <= S && j + b >= 0 && j + b <= S) { s += h[k + b * (S + 1) + a]; c++; } return s / c; });
  const pos = [], uv = [], idx = [];
  for (let j = 0, k = 0; j <= S; j++) for (let i = 0; i <= S; i++, k++) {
    const [x, z] = at(i, j); pos.push(x, h[k] + 14, z); uv.push(i / S, j / S);
    if (i < S && j < S) { const c = k + S + 1; idx.push(k, c, k + 1, k + 1, c, c + 1); }
  }
  const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
  // always over the ground: a peak never cuts a hole in a cloud
  const mat = new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false, toneMapped: false });
  const mesh = new T.Mesh(geo, mat); mesh.renderOrder = 2.8; mesh.frustumCulled = false; mesh.name = 'clouds'; mesh.visible = false;
  const day = new T.Color('#ffffff'), night = new T.Color(0.145, 0.185, 0.27);
  // moonlit and fainter after dark; gone in the close views (Bay, Sacramento, SoCal), where one cloud would lie over everything as a pale veil
  mesh.onBeforeRender = (r, s, camera) => { mat.color.copy(day).lerp(night, dusk.value); mat.opacity = (0.92 - 0.44 * dusk.value) * (1 - ease(2.6, 6, camera.zoom)); };
  return { mesh, paint(stations) { const img = ctx.createImageData(N, N); drawClouds(img.data, stations, away); ctx.putImageData(img, 0, 0); tex.needsUpdate = true; } };
}
