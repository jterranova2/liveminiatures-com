// Reads the tightly packed Los Angeles files, written by tools/cali/socal-ground/tighten.py (which says how they are laid out). Nothing is lost:
// the numbers that come out are the ones close_bake.py and basin_bake.py wrote, only homes and small streets may stand in another order.
// The work runs off the page's own thread, so arriving never waits on it; on the page only where a browser cannot.
const V = '?v=pass34-dec25', DIR = './ground-socal/';

function unpack(buf) {
  const n0 = new DataView(buf).getUint32(0, true), dir = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n0))), B = new Uint8Array(buf, 4 + n0), out = { ...dir.meta };
  const N = (dir.parts.length + 1) * 512 * 256, a = new Uint16Array(N), b = new Uint16Array(N); let at = 4, range = 0xffffffff, code = ((B[0] << 24) | (B[1] << 16) | (B[2] << 8) | B[3]) >>> 0;
  const bit = (k) => {          // two running guesses for each place, a quick and a slow one; 0 stands for even odds
    const p = a[k] ^ 32768, q = b[k] ^ 32768, m = (range >>> 12) * ((p + q) >>> 5 | 1); let v = 0;
    if (code < m) { range = m; a[k] = (p + ((65536 - p) >> 4)) ^ 32768; b[k] = (q + ((65536 - q) >> 7)) ^ 32768; }
    else { v = 1; code -= m; range -= m; a[k] = (p - (p >> 4)) ^ 32768; b[k] = (q - (q >> 7)) ^ 32768; }
    while (range < 16777216) { range = (range << 8) >>> 0; code = ((code << 8) | (at < B.length ? B[at] : 0)) >>> 0; at++; }
    return v;
  };
  const tree = (c, bits) => { let n = 1; for (let i = 0; i < bits; i++) n = n * 2 + bit(c * 256 + n); return n - (1 << bits); };
  let len = 0;          // how many bits the last number had
  const num = (c) => { const k = len = tree(c, 5); if (!k) return 0; let n = 1; for (let i = k - 2; i >= 0; i--) n = n * 2 + bit(c * 256 + 32 + (n < 8 ? k * 8 + n : 136 + i)); return n; };
  const signed = (c, sc) => { const v = num(c); return v && bit(c * 256 + 252 + sc) ? -v : v; };
  const near = (x) => Math.floor(x + 0.5), bitsOf = (v) => 32 - Math.clz32(v); let u = 1, v = 0, s2 = 0, s3 = 0, s4 = 0, dx = 0, dz = 0;
  const step = (base, first) => {
    const mode = bit(base * 256 + first * 64 + s2), p = mode ? -v : u, q = mode ? u : v, m = signed(base + 1 + first * 32 + mode * 16 + Math.min(s3, 15), first * 2 + mode), k = len;
    const r = signed(base + 80 + first * 64 + Math.min(k, 15) * 4 + Math.min(s4, 3), 0), x = Math.abs(p) >= Math.abs(q), o = r + (x ? near(m * q / p) : near(m * p / q));
    dx = x ? m : o; dz = x ? o : m; s2 = mode; s3 = k; s4 = len;
    if ((dx || dz) && !(Math.abs(r) <= 2 && dx * dx + dz * dz < u * u + v * v)) { u = dx; v = dz; }
  };
  dir.parts.forEach(([type, names, count, w, bits], part) => {
    const c = part * 512, name = names.split(' '); u = 1; v = s2 = s3 = s4 = 0;
    if (type === 'n') { const o = out[name[0]] = new Int32Array(count); let k = 0; for (let i = 0; i < count; i++) { o[i] = num(c + k); k = len; } }
    else if (type === 'd') { const o = out[name[0]] = new Int32Array(count); let k = 0, l = 0; for (let i = 0; i < count; i++) { l = o[i] = l + signed(c + k, 0); k = len; } }
    else if (type === 'g') {
      const g = out[name[0]] = new Uint8Array(count);
      for (let i = 0; i < count; i++) { const l = i % w ? g[i - 1] : 0, t = i >= w ? g[i - w] : 0, tl = i >= w && i % w ? g[i - w - 1] : 0; g[i] = tree(c + (bits === 2 ? l * 16 + t * 4 + tl : l + t + 32 * (1 + (l > t) - (l < t))), bits); }
    } else if (type === 's') {
      const o = out[name[0]] = new Int16Array(count); let up = new Int32Array(w), row = new Int32Array(w), k = 0;
      for (let i = 0; i < count; i++) {
        const x = i % w, j = i >= w; if (!x && i) [up, row] = [row, up];
        const l = x ? row[x - 1] : j ? up[0] : 0, t = j ? up[x] : l, tl = j ? (x ? up[x - 1] : t) : l;
        const h = row[x] = l + t - tl + signed(c + Math.min(k, 12) + 16 * Math.min(3, bitsOf(Math.abs(l - tl)) >> 1), 0); k = len; o[i] = x ? h - row[x - 1] : h;
      }
    } else if (type === 'l') {
      const X = out[name[0]] = new Int16Array(count), Z = out[name[1]] = new Int16Array(count), L = out[name[2]] || [count]; let i = 0;
      for (const n of L) for (let e = 0; e < n; e++, i++) { step(c, e ? 0 : 1); X[i] = dx; Z[i] = dz; }
    } else if (type === 'h') {
      const TURN = Array.from({ length: 64 }, (_, r) => [near(Math.cos(r / 64 * Math.PI) * 1000), -near(Math.sin(r / 64 * Math.PI) * 1000)]), all = Array.from({ length: 7 }, () => new Int32Array(count)); let x = 0, z = 0, W = 0, D = 0, R = 0, H = 0, U = 0;
      for (let i = 0; i < count; i++) {
        step(c, 0); x += dx; z += dz; const by = s3 < 7 && s4 < 4 ? 1 : 0, kind = tree(c + 200 + by, 2); R = kind === 0 ? R : kind === 1 ? (R + 32) & 63 : (R + tree(c + 202 + by, 6)) & 63;
        U = tree(c + 204 + Math.min(2, U) + 3 * by, 2); const big = U ? 1 : 0, f = (q) => Math.min(15, Math.floor(q / (big ? 6 : 3))), pw = kind === 1 ? D : W, pd = kind === 1 ? W : D;
        W = tree(c + 210 + 32 * big + f(pw), 8); D = tree(c + 280 + 128 * big + f(pd) + 16 * Math.min(7, big ? W >> 3 : Math.abs(W - pw) >> 1), 8); H = tree(c + 480 + Math.min(15, Math.floor(H / 3)) + 16 * big, 8);
        [u, v] = TURN[R]; all[0][i] = x; all[1][i] = z; all[2][i] = W; all[3][i] = D; all[4][i] = R; all[5][i] = H; all[6][i] = U;
      }
      // back into map order: square by square, north to south
      const [ax, az] = all, key = new Float64Array(count); let cells = 0; for (let i = 0; i < count; i++) { const cell = (az[i] >> 7) * w + (ax[i] >> 7); cells = Math.max(cells, cell + 1); key[i] = ((cell * 128 + (az[i] & 127)) * 128 + (ax[i] & 127)) * 262144 + i; }
      key.sort(); const per = out.per = new Int32Array(cells), o = name.slice(1).map((n) => (out[n] = new Uint8Array(count))); let was = -1, lz = 0;
      for (let i = 0; i < count; i++) { const e = key[i] % 262144, cell = (az[e] >> 7) * w + (ax[e] >> 7), q = az[e] & 127; if (cell !== was) { was = cell; lz = 0; } per[cell]++; o[0][i] = ax[e] & 127; o[1][i] = q - lz; lz = q; for (let j = 2; j < 7; j++) o[j][i] = all[j][e]; }
    }
  });
  return out;
}

export async function tight(name) {
  const r = await fetch(`${DIR}${name}.bin${V}`); if (!r.ok) throw new Error(`${name}: ${r.status}`); const buf = await r.arrayBuffer(); let url = '', worker = null;
  try {
    url = URL.createObjectURL(new Blob([`${unpack}\nonmessage = (e) => { const o = unpack(e.data); postMessage(o, [...new Set(Object.values(o).filter(ArrayBuffer.isView).map((v) => v.buffer))]); };`], { type: 'text/javascript' }));
    worker = new Worker(url); return await new Promise((ok, no) => { worker.onmessage = (e) => ok(e.data); worker.onerror = no; setTimeout(no, 15000); worker.postMessage(buf); });
  } catch { return unpack(buf); } finally { worker?.terminate(); if (url) URL.revokeObjectURL(url); }
}
