"""San Diego from close by (cali/sd-near.js): fetched only on zooming in.
   python sd_near.py <cache> <repo>/cali/ground-socal [picture folder]      after sd_bake.py and sd_air_extract.py; under 1 GB
   sd-near.bin.gz       the smaller buildings within 4.8 km of downtown, tree cover, taxiways, aprons and parking lots: all a phone gets
   sd-near-more.bin.gz  the smaller buildings from there to 8 km, desktop only
   sd-hills.webp        relief of the hills round the city: red is light and shade finer than the wide picture has, green and blue the fall of the land
   Real: every building's place, size and turn (OpenStreetMap, place to 3 m, size to 3 m), airfields and parking (OpenStreetMap), trees (ESA
   WorldCover, share of each 25 m square), relief (AWS Terrain Tiles, about 64 m). Heights of these buildings are not mapped; sd-near.js draws one or two floors."""
import sys, os, json, math, gzip
import numpy as np, cv2
from PIL import Image
cache, out = sys.argv[1:3]; KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57; FX, FZ = lambda lo: (lo + 119.4) * KX, lambda la: (37.2 - la) * KY; f32 = np.float32
def write(name, meta, arrays):
    raw, d = b'', {}
    for k, a in arrays.items():
        a = np.asarray(a); d[k] = ['u8' if a.dtype == np.uint8 else 'i16', len(a), len(raw)]
        if a.dtype != np.uint8: v = a.astype(int); v = ((v << 1) ^ (v >> 15)).astype('<u2'); raw += (v & 255).astype('u1').tobytes() + (v >> 8).astype('u1').tobytes()
        else: raw += a.tobytes()
    j = json.dumps(dict(meta=meta, arrays=d), separators=(',', ':')); open(f'{out}/{name}.bin.gz', 'wb').write(gzip.compress(len(j).to_bytes(4, 'little') + j.encode() + raw, 9, mtime=0))
    print(name, os.path.getsize(f'{out}/{name}.bin.gz'), {k: (len(a), len(gzip.compress(np.asarray(a).tobytes(), 9))) for k, a in arrays.items()}, flush=True)
C = np.array([FX(-117.1625), FZ(32.7160)]); CELL, R0, R1 = .2, 4.8, 8.0; X0, Z0 = C - 8.2; N = 82
B = np.load(cache + '/socal/sd-close-osm.npz'); n = B['n']; e = np.cumsum(n); xy = np.c_[FX(B['xy'][:, 0]), FZ(B['xy'][:, 1])]; mid = np.add.reduceat(xy, e - n) / n[:, None]; far = np.hypot(*(mid - C).T); K = B['kind']; H = B['h']
# what the wider picture (sd-city.bin.gz) and the towers already have
b = gzip.open(out + '/sd-city.bin.gz').read(); m = int.from_bytes(b[:4], 'little'); J = json.loads(b[4:4 + m]); arr = lambda k: (lambda t, c, o: (lambda lo, hi: lo + hi * 256)(np.frombuffer(b, 'u1', c, 4 + m + o).astype(int), np.frombuffer(b, 'u1', c, 4 + m + o + c).astype(int)))(*J['arrays'][k])
un = lambda v: (v >> 1) ^ -(v & 1); have = set(zip(np.cumsum(un(arr('bX'))) & 65535, np.cumsum(un(arr('bZ'))) & 65535)); bx0, bz0 = J['meta']['x0'], J['meta']['z0']
rows = []; dup = 0
for i in np.flatnonzero((far < R1 + .3) & (K <= 2) & (H < 22)):
    p = xy[e[i] - n[i]:e[i]]; a = abs(np.dot(p[:, 0] - p[0, 0], np.roll(p[:, 1], -1) - p[0, 1]) - np.dot(np.roll(p[:, 0], -1) - p[0, 0], p[:, 1] - p[0, 1])) / 2 * 1e6
    if a < 45: continue
    c, (w, d), t = cv2.minAreaRect(((p - C) * 1000).astype(f32)); r = math.radians(t); f = math.sqrt(min(1, a / max(1, w * d)))
    if w < d: w, d, r = d, w, r + math.pi / 2
    x, z = c[0] / 1000 + C[0], c[1] / 1000 + C[1]; q = (round((x - bx0) / .005), round((z - bz0) / .005))
    if any((q[0] + s, q[1] + t_) in have for s in (-1, 0, 1) for t_ in (-1, 0, 1)): dup += 1; continue
    rows.append((x, z, w * f, d * f, r % math.pi, math.hypot(x - C[0], z - C[1])))
rows = np.array(rows); print('small buildings', len(rows), 'already drawn', dup)
def homes(q):
    i, j = ((q[:, 0] - X0) / CELL).astype(int), ((q[:, 1] - Z0) / CELL).astype(int); ox, oz = np.floor((q[:, 0] - X0 - i * CELL) / CELL * 64).astype(int), np.floor((q[:, 1] - Z0 - j * CELL) / CELL * 64).astype(int)
    o = np.lexsort((oz, ox, j * N + i)); cell = (j * N + i)[o]; ox, oz = ox[o], oz[o]; dx = np.where(np.diff(cell, prepend=-1) == 0, np.diff(ox, prepend=0), ox); cnt = np.bincount(cell, minlength=N * N); assert cnt.max() < 256
    s = lambda v: np.clip(np.round(v / 3) - 2, 0, 15).astype(int); u = lambda v: np.asarray(v, np.uint8); return dict(hN=u(cnt), hX=u(dx), hZ=u(oz), hS=u(s(q[o, 2]) * 16 + s(q[o, 3])), hR=u(np.round(q[o, 4] / math.pi * 32) % 32))
near = rows[rows[:, 5] < R0]; more = rows[(rows[:, 5] >= R0) & (rows[:, 5] < R1)]
# trees: a quarter at a time
G = int(round(2 * 8.2 / .025)); cov = np.load(cache + '/socal/cover-N30W120.npy', mmap_mode='r'); s = cov.shape[0] / 3; gx = X0 + (np.arange(G * 3) + .5) * .025 / 3; gz = Z0 + (np.arange(G * 3) + .5) * .025 / 3
v = np.asarray(cov[((33 - (37.2 - gz / KY)) * s).astype(int)][:, ((gx / KX - 119.4 + 120) * s).astype(int)] == 10).reshape(G, 3, G, 3).mean((1, 3)); tree = np.round(v * 3).astype(np.uint8); pad = np.pad(tree, (0, -G % 3)) if G % 3 else tree
g3 = pad.shape[0]; packed = (pad.reshape(-1, 3) * [1, 4, 16]).sum(1).astype(np.uint8); print('trees', np.bincount(tree.ravel()), G, g3)
# squares where hardly a home is mapped although the land is built up and is no park, works or shops: sd-near.js puts stand-in homes along the real streets there
real = np.bincount(((rows[:, 1] - Z0) / CELL).astype(int) * N + ((rows[:, 0] - X0) / CELL).astype(int), minlength=N * N).reshape(N, N); D = np.load(cache + '/socal/osm-wide.npz'); used = np.zeros((N * 8, N * 8), np.uint8)
for k in ('ind', 'com', 'park', 'golf', 'cem', 'aerodrome', 'water', 'reserve'):
    c_ = np.cumsum(D[k + '_n']); p_ = np.c_[FX(D[k + '_xy'][:, 0]) - X0, FZ(D[k + '_xy'][:, 1]) - Z0]
    for a_, b_ in zip(c_ - D[k + '_n'], c_):
        if b_ - a_ > 3 and (np.abs(p_[a_:b_] - 8.2).min(0) < 8.2).all(): cv2.fillPoly(used, [np.round(p_[a_:b_] / CELL * 8).astype(np.int32)], 1)
hx = X0 + (np.arange(N * 8) + .5) * CELL / 8; hz = Z0 + (np.arange(N * 8) + .5) * CELL / 8; made = np.asarray(cov[((33 - (37.2 - hz / KY)) * s).astype(int)][:, ((hx / KX - 119.4 + 120) * s).astype(int)] == 50)
m8 = lambda v: v.reshape(N, 8, N, 8).mean((1, 3)); bare = ((real < 6) & (m8(made & (used == 0)) > .42)).astype(np.uint8); print('squares for stand-in homes', bare.sum())
# airfields and parking: 2 taxiway, 3 apron, 4 parking; points in 4 m steps
A = np.load(cache + '/socal/sd-air-osm.npz'); an = A['n']; ae = np.cumsum(an); axy = np.c_[FX(A['xy'][:, 0]), FZ(A['xy'][:, 1])]; L = []; area = lambda p: abs(np.dot(p[:, 0], np.roll(p[:, 1], -1)) - np.dot(np.roll(p[:, 0], -1), p[:, 1])) / 2 * 1e6
for i in range(len(an)):
    k = A['kind'][i]; p = axy[ae[i] - an[i]:ae[i]]
    if k not in (2, 3, 4) or np.hypot(*(p.mean(0) - C)) > (R1 if k != 4 else R0 + 1.5): continue
    shut = np.allclose(p[0], p[-1]) and k != 2
    if k == 4 and (not shut or area(p - C) < 3500) or k == 3 and not shut: continue
    q = cv2.approxPolyDP(((p - [X0, Z0]) * 1000).astype(f32)[:, None], 3 if k == 2 else 5, bool(shut))[:, 0]
    if len(q) > 1: L.append((int(k), np.round(q / 4).astype(int)))
L.sort(key=lambda q: -q[0]); P = np.concatenate([p for _, p in L]); st = np.diff(P, axis=0, prepend=[[0, 0]]).astype(np.int16); print('airfield', np.bincount([k for k, _ in L]), len(P))
write('sd-near', dict(x0=X0, z0=Z0, cell=CELL, n=N, tg=g3, tc=.025), dict(**homes(near), tree=packed, bare=np.packbits(bare.ravel(), bitorder='little'), airK=np.array([k for k, _ in L], np.uint8), airN=np.array([len(p) for _, p in L], np.uint8), airX=st[:, 0], airZ=st[:, 1])); assert max(len(p) for _, p in L) < 256
write('sd-near-more', {}, homes(more)); print('near', len(near), 'more', len(more))
# ---- relief
HX0, HX1, HZ0, HZ1 = 186.0, 254.0, 458.0, 516.0; PX = .05; W, Hh = round((HX1 - HX0) / PX), round((HZ1 - HZ0) / PX); lon = (HX0 + (np.arange(W) + .5) * PX) / KX - 119.4; lat = 37.2 - (HZ0 + (np.arange(Hh) + .5) * PX) / KY
nt = 2 ** 11 * 256; tx = (lon + 180) / 360 * nt - .5; ty = (1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * nt - .5; a0, b0, a1, b1 = int(tx[0] // 256), int(ty[0] // 256), int(tx[-1] // 256) + 1, int(ty[-1] // 256) + 1; M = np.zeros(((b1 - b0) * 256, (a1 - a0) * 256), f32); miss = 0
for x in range(a0, a1):
    for y in range(b0, b1):
        f = f'{cache}/socal/dem11/{x}_{y}.png'
        if not os.path.exists(f): miss += 1; continue
        a = np.asarray(Image.open(f).convert('RGB')).astype(f32); M[(y - b0) * 256:(y - b0 + 1) * 256, (x - a0) * 256:(x - a0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
gx, gy = np.meshgrid((tx - a0 * 256).astype(f32), (ty - b0 * 256).astype(f32)); E = np.maximum(cv2.remap(M, gx, gy, cv2.INTER_CUBIC), 0); print('relief tiles missing', miss); bl = lambda a, s: cv2.GaussianBlur(a, (0, 0), s)
dz, dx = np.gradient(bl(E, .8), PX * 1000); sh = -(dx * .8 + dz * -.45) / np.sqrt(1 + dx * dx + dz * dz); fine = sh - bl(sh, 7) * .75; sz, sx = np.gradient(bl(E, 2.2), PX * 1000); dip = (bl(E, 5) - E) / 60      # dip: valleys darker, ridges lighter
low = np.clip((bl(E, 3) - 10) / 25, 0, 1); lo_, la_ = np.meshgrid(lon, lat); low[(lo_ > -117.235) & (lo_ < -117.165) & (la_ > 32.670) & (la_ < 32.7125)] = 0      # the flats by the water stay plain, and so does North Island, where the tiles have a false peak
im = np.dstack([.5 + (fine * .85 - np.clip(dip, -.25, .25) * .7) * low, .5 + sx * .9 * low, .5 + sz * .9 * low]); im = np.clip(im * 255 + .5, 0, 255).astype(np.uint8); Image.fromarray(im).save(out + '/sd-hills.webp', quality=int(os.environ.get('Q', 40)), method=6); print('hills', W, Hh, os.path.getsize(out + '/sd-hills.webp'))
if len(sys.argv) > 3: Image.fromarray(im).save(sys.argv[3] + '/hills.png'); Image.fromarray(tree * 80).save(sys.argv[3] + '/trees.png')
