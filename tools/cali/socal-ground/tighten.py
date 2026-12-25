"""Pack the Los Angeles close-up tighter than gzip can, without losing anything: python tighten.py <folder with la-*.bin.gz from close_bake.py and basin_bake.py> <repo>/cali/ground-socal
   Writes la-close.bin, la-homes.bin, la-homes-more.bin, la-basin.bin and la-basin-more.bin; cali/la-pack.js reads them. Needs numpy and scipy.
   How: an adaptive binary range coder (as in LZMA) that knows what it is packing. A wall tends to stand square to the one before it, a street to run
   with or across the last, and a home to sit in line with its neighbour, so only the small difference from that guess is stored.
   Homes are walked from neighbour to neighbour; the reader puts them back in map order.
   File: u32 length of a JSON directory { meta, parts: [[type, names, count, extra]] }, the directory, then one coded stream."""
import sys, os, json, gzip, math
import numpy as np
from scipy.spatial import cKDTree

class Coder:
    def __init__(s): s.low, s.range, s.cache, s.size, s.out, s.a, s.b = 0, 0xffffffff, 0, 1, bytearray(), {}, {}
    def shift(s):
        if s.low < 0xff000000 or s.low > 0xffffffff:
            c = s.cache; carry = s.low >> 32
            while s.size: s.out.append((c + carry) & 255); c = 255; s.size -= 1
            s.cache = (s.low >> 24) & 255
        s.size += 1; s.low = (s.low & 0xffffff) << 8
    def bit(s, k, v):
        a, b = s.a.get(k, 32768), s.b.get(k, 32768); m = (s.range >> 12) * ((a + b) >> 5 | 1)
        if v: s.low += m; s.range -= m; s.a[k] = a - (a >> 4); s.b[k] = b - (b >> 7)
        else: s.range = m; s.a[k] = a + ((65536 - a) >> 4); s.b[k] = b + ((65536 - b) >> 7)
        while s.range < 1 << 24: s.range = (s.range << 8) & 0xffffffff; s.shift()
    def tree(s, c, bits, v):          # a value of a few bits, 256 places to a context
        n = 1
        for i in range(bits - 1, -1, -1): b = v >> i & 1; s.bit(c * 256 + n, b); n = n * 2 + b
    def num(s, c, v):          # 0 and up: how many bits it has, then the bits, the first three of them learnt by what came before
        k = v.bit_length(); s.tree(c, 5, k); n = 1
        for i in range(k - 2, -1, -1):
            b = v >> i & 1; s.bit(c * 256 + 32 + (k * 8 + n if n < 8 else 136 + i), b); n = n * 2 + b
        return k
    def signed(s, c, v, sc=0):
        k = s.num(c, abs(v))
        if v: s.bit(c * 256 + 252 + sc, int(v < 0))
        return k
    def done(s):
        for _ in range(5): s.shift()
        return bytes(s.out[1:])

rnd = lambda x: math.floor(x + .5)
def step(c, base, first, st, dx, dz):          # one step, guessed to run with or across the last direction st[0:2]
    u, v = st[0], st[1]; best = None
    for mode, (p, q) in enumerate(((u, v), (-v, u))):
        x = abs(p) >= abs(q); m, o = (dx, dz) if x else (dz, dx); r = o - (rnd(m * q / p) if x else rnd(m * p / q))
        if best is None or abs(r) < abs(best[2]): best = (mode, m, r)
    mode, m, r = best; f = first * 64
    c.bit(base * 256 + f + st[2], mode); k = c.signed(base + 1 + first * 32 + mode * 16 + min(st[3], 15), m, first * 2 + mode); j = c.signed(base + 80 + first * 64 + min(k, 15) * 4 + min(st[4], 3), r)
    st[2], st[3], st[4] = mode, k, j
    if (dx or dz) and not (abs(r) <= 2 and dx * dx + dz * dz < u * u + v * v): st[0], st[1] = dx, dz
BASE = 512          # contexts set aside for each part

def small(raw):
    n = int.from_bytes(raw[:4], 'little'); d = json.loads(raw[4:4 + n]); o = {}
    for k, (t, c, at) in d['arrays'].items():
        lo = np.frombuffer(raw, 'u1', c, 4 + n + at).astype(int)
        if t != 'u8': lo = lo | np.frombuffer(raw, 'u1', c, 4 + n + at + c).astype(int) << 8
        o[k] = ((lo >> 1) ^ -(lo & 1) if t == 'i16' else lo).tolist()
    return d['meta'], o

def pack(meta, A, spec, path):
    c, parts, size = Coder(), [], {}
    for q, (t, names, *x) in enumerate(spec):
        base, was = q * BASE, len(c.out); names = names.split(); a = [A[n] for n in names]
        if t == 'n':          # plain numbers, each guessed from the size of the one before
            k = 0
            for v in a[0]: k = c.num(base + k, v)
        elif t == 'd':          # numbers near the one before
            k, w = 0, 0
            for v in a[0]: k = c.signed(base + k, v - w); w = v
        elif t == 'g':          # a map of small values, guessed from the squares to the left and above
            w, bits = x; g = a[0]
            for i, v in enumerate(g): l = g[i - 1] if i % w else 0; u = g[i - w] if i >= w else 0; ul = g[i - w - 1] if i >= w and i % w else 0; c.tree(base + (l * 16 + u * 4 + ul if bits == 2 else l + u + 32 * (1 + (l > u) - (l < u))), bits, v)
        elif t == 's':          # heights, stored as steps along each row, guessed from the row above
            w = x[0]; g = np.cumsum(np.array(a[0]).reshape(-1, w), 1); g = g.tolist(); k = 0
            for j, r in enumerate(g):
                for i, v in enumerate(r):
                    l = r[i - 1] if i else (g[j - 1][0] if j else 0); u = g[j - 1][i] if j else l; ul = (g[j - 1][i - 1] if i else u) if j else l
                    k = c.signed(base + min(k, 12) + 16 * min(3, abs(l - ul).bit_length() // 2), v - (l + u - ul))
        elif t == 'l':          # lines and outlines
            i, st = 0, [1, 0, 0, 0, 0]
            for n in A[names[2]]:
                for e in range(n): step(c, base, int(e == 0), st, a[0][i], a[1][i]); i += 1
        elif t == 'h':          # homes, from neighbour to neighbour
            nw = x[0]; per, X, Z, W, D, R, H, U = a; at, i = [], 0
            for cell, n in enumerate(per):
                z = 0
                for _ in range(n): z += Z[i]; at.append((cell % nw * 128 + X[i], cell // nw * 128 + z)); i += 1
            order, st, w = walk(np.array(at, float)), [1, 0, 0, 0, 0], (0, 0, 0, 0, 0)
            px = pz = 0
            for i in order:
                step(c, base, 0, st, at[i][0] - px, at[i][1] - pz); px, pz = at[i]; near = int(st[3] < 7 and st[4] < 4); r = R[i]; pr = w[2]; turn = (r - pr) % 64
                # the same turn as the neighbour, a quarter more, or another
                kind = 0 if turn == 0 else 1 if turn == 32 else 2; c.tree(base + 200 + near, 2, kind)
                if kind == 2: c.tree(base + 202 + near, 6, turn)
                c.tree(base + 204 + min(2, w[4]) + 3 * near, 2, U[i]); g = 8 * (U[i] > 0)
                pw, pd = (w[1], w[0]) if kind == 1 else (w[0], w[1])
                f = lambda v: min(15, v // 3 if U[i] == 0 else v // 6)
                c.tree(base + 210 + 32 * (U[i] > 0) + f(pw), 8, W[i]); c.tree(base + 280 + 128 * (U[i] > 0) + f(pd) + 16 * min(7, abs(W[i] - pw) // 2 if U[i] == 0 else W[i] // 8), 8, D[i])
                c.tree(base + 212 + 16 + min(15, w[3] // 2) if False else base + 480 + min(15, w[3] // 3) + 16 * (U[i] > 0), 8, H[i])
                w = (W[i], D[i], r, H[i], U[i]); an = r / 64 * math.pi; st[0], st[1] = TURN[r]
        parts.append([t, ' '.join(names), len(a[0]) if t != 'h' else len(a[1]), *x]); size[names[0]] = len(c.out) - was
    j = json.dumps(dict(meta=meta, parts=parts), separators=(',', ':')).encode(); raw = len(j).to_bytes(4, 'little') + j + c.done()
    open(path, 'wb').write(raw); print(os.path.basename(path), len(raw), 'bytes', size, flush=True)

TURN = [(rnd(math.cos(r / 64 * math.pi) * 1000), -rnd(math.sin(r / 64 * math.pi) * 1000)) for r in range(64)]
def walk(p):          # from each home to the nearest not yet visited
    t, left, i, out, n = cKDTree(p), np.ones(len(p), bool), 0, [], len(p); jump = 0
    while True:
        out.append(i); left[i] = False
        if len(out) == n: return out
        for k in (8, 40, 200, 1000):
            d, j = t.query(p[i], min(k, n)); ok = left[j]
            if ok.any(): i = int(j[ok.argmax()]); break
        else:
            r = np.flatnonzero(left); jump += 1; i = int(r[((p[r] - p[i]) ** 2).sum(1).argmin()])
def chain(N, X, Z):          # street lines in an order, and a direction, that keeps the steps between them short (they are all painted alike)
    x, z, i, L = 0, 0, 0, []
    for n in N:
        l = []
        for _ in range(n): x = (x + X[i]) & 65535; z = (z + Z[i]) & 65535; l.append((x, z)); i += 1
        L.append(l)
    ends = np.array([l[0] for l in L] + [l[-1] for l in L], float); t, left, n, at, out = cKDTree(ends), np.ones(2 * len(L), bool), len(L), np.zeros(2), []
    while len(out) < n:
        for k in (8, 64, 512):
            d, j = t.query(at, min(k, 2 * n)); ok = left[j]
            if ok.any(): e = int(j[ok.argmax()]); break
        else: r = np.flatnonzero(left); e = int(r[((ends[r] - at) ** 2).sum(1).argmin()])
        q = e % n; left[q] = left[q + n] = False; l = L[q] if e < n else L[q][::-1]; out.append(l); at = np.array(l[-1], float)
    p = np.array([q for l in out for q in l]); d = np.diff(p, axis=0, prepend=0).astype(np.int16); return [len(l) for l in out], d[:, 0].tolist(), d[:, 1].tolist()

if __name__ == '__main__':
    src, out = sys.argv[1], sys.argv[2]; read = lambda n: small(gzip.open(f'{src}/{n}.bin.gz').read())
    m, a = read('la-close'); L = lambda n: [('n', n + 'N'), ('l', f'{n}X {n}Z {n}N')]
    pack(m, a, [('s', 'dem', m['hw']), ('g', 'cover', m['cw'], 2), ('n', 'wayK'), *L('way'), ('d', 'wayW'), ('d', 'wayH'), *L('mini'), *L('rail'), ('n', 'polyK'), *L('poly'), *L('tall'), ('d', 'tallH'), ('n', 'tallB'), ('n', 'tallU'), ('d', 'tallG'), ('n', 'tallP'), ('n', 'one'), ('l', 'treeX treeZ one')] if a.setdefault('one', [len(a['treeX'])]) else 0, f'{out}/la-close.bin')
    for n in ('la-homes', 'la-homes-more'): m, a = read(n); pack(m, a, [('h', 'per x z w d r h use', m['nw'])], f'{out}/{n}.bin')
    m, a = read('la-basin'); a['miniN'], a['miniX'], a['miniZ'] = chain(a['miniN'], a['miniX'], a['miniZ'])
    pack(m, a, [('n', 'wayK'), *L('way'), ('n', 'polyK'), *L('poly'), *L('mini'), ('g', 'cov', m['gw'], 4), ('g', 'work', m['gw'], 2), ('g', 'leaf', m['lw'], 4)], f'{out}/la-basin.bin')
    m, a = read('la-basin-more'); a['miniN'], a['miniX'], a['miniZ'] = chain(a['miniN'], a['miniX'], a['miniZ']); pack(m, a, L('mini'), f'{out}/la-basin-more.bin')
