"""The strip south of the border beside San Diego (cali/sd-city.js): calm land, a low town tone and a few real roads.
   python sd_south.py <ground cache> <folder with roads-main.json and roads-towns.json from bake_baja.py> <repo>/cali/ground-socal
   sd-south.webp     red: how built-up (ESA WorldCover), green: relief lit from the south (AWS Terrain Tiles), blue: water
   sd-south.bin.gz   motorways, trunk, primary and secondary roads (OpenStreetMap), joined, straightened by up to 25 m, in 10 m steps"""
import sys, os, json, math, gzip
import numpy as np, cv2
from PIL import Image
cache, src, out = sys.argv[1:4]; f32 = np.float32
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57; X0, X1, Z0, Z1 = 189.0, 277.0, 507.0, 566.0; PX = .055; W, H = round((X1 - X0) / PX), round((Z1 - Z0) / PX)
lon = (X0 + (np.arange(W) + .5) * PX) / KX - 119.4; lat = 37.2 - (Z0 + (np.arange(H) + .5) * PX) / KY; blur = lambda a, s: cv2.GaussianBlur(a.astype(f32), (0, 0), s)
sm = lambda a, b, t: (lambda q: q * q * (3 - 2 * q))(np.clip((t - a) / (b - a), 0, 1)).astype(f32)
cov = np.zeros((H, W), np.uint8)
for o in (120, 117):
    a = np.load(f'{cache}/socal/cover-wide-N30W{o}.npy', mmap_mode='r'); h, w = a.shape; ix = ((lon + o) / 3 * w).astype(int); iy = ((33 - lat) / 3 * h).astype(int); m = (ix >= 0) & (ix < w); cov[:, m] = np.asarray(a[iy.min():iy.max() + 1])[np.ix_(iy - iy.min(), ix[m])]
def dem(z, folder, name):
    n = 2 ** z * 256; tx = (lon + 180) / 360 * n - .5; ty = (1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n - .5; x0, y0, x1, y1 = int(tx[0] // 256), int(ty[0] // 256), int(tx[-1] // 256) + 1, int(ty[-1] // 256) + 1
    m = np.full(((y1 - y0) * 256, (x1 - x0) * 256), np.nan, f32); got = 0
    for x in range(x0, x1):
        for y in range(y0, y1):
            p = next((q for q in (f'{folder}/{name(x, y)}', f'{src}/{z}_{x}_{y}.png') if os.path.exists(q)), None)
            if p: a = np.asarray(Image.open(p).convert('RGB')).astype(f32); m[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768; got += 1
    print('z', z, 'tiles', got, 'of', (x1 - x0) * (y1 - y0)); gx, gy = np.meshgrid((tx - x0 * 256).astype(f32), (ty - y0 * 256).astype(f32)); return cv2.remap(m, gx, gy, cv2.INTER_LINEAR, borderValue=float('nan'))
e = dem(11, cache + '/socal/dem11', lambda x, y: f'{x}_{y}.png'); lo = dem(10, src, lambda x, y: f'10_{x}_{y}.png'); print('fine heights', np.isfinite(e).mean()); e = np.where(np.isfinite(e), e, lo); print('missing', (~np.isfinite(e)).sum()); e = np.nan_to_num(e)
n, lab = cv2.connectedComponents(((e <= .5) & ((cov == 80) | (cov == 0))).astype(np.uint8)); size = np.bincount(lab.ravel()); big = size > (6 / PX) ** 2; big[0] = False; sea = big[lab]
water = sm(.35, .65, blur(sea | (cov == 80), .7)); town = np.clip(blur(cov == 50, 1.6) * .75 + blur(cov == 50, 7) * .45, 0, 1) * (1 - water)
gy, gx = np.gradient(blur(np.maximum(e, 0), 2.0), PX * 1000); shade = np.clip(.5 + (gy * .62 - gx * .18) * -1.25 - np.hypot(gx, gy) * .18, 0, 1)
im = np.dstack([town, shade, water]); im = np.clip(im * 255 + .5, 0, 255).astype(np.uint8); Image.fromarray(im).save(out + '/sd-south.webp', quality=int(os.environ.get('Q', 30)), method=6)
kind = {'motorway': 3, 'trunk': 3, 'primary': 1, 'secondary': 0}; L = []
for f in ('main', 'towns'):
    for c, g in json.load(open(f'{src}/roads-{f}.json')):
        g = np.array(g); p = np.c_[(g[:, 0] + 119.4) * KX, (37.2 - g[:, 1]) * KY]; ok = (p[:, 0] > X0) & (p[:, 0] < X1) & (p[:, 1] > Z0) & (p[:, 1] < Z1); d = np.diff(np.r_[0, ok, 0]); L += [[kind[c], p[a:b]] for a, b in zip(np.flatnonzero(d == 1), np.flatnonzero(d == -1)) if b - a > 1]
again = True
while again:      # join pieces that meet end to start
    again = False; start = {}
    for i, (k, p) in enumerate(L):
        if p is not None: start.setdefault((k, *np.round(p[0], 3)), []).append(i)
    for i, (k, p) in enumerate(L):
        if p is None: continue
        c = [j for j in start.get((k, *np.round(p[-1], 3)), []) if j != i and L[j][1] is not None]
        if c: L[i][1] = np.r_[p, L[c[0]][1][1:]]; L[c[0]][1] = None; again = True
    L = [q for q in L if q[1] is not None]
K, N, P = [], [], []
for k, p in L:
    q = cv2.approxPolyDP((p * 1000).astype(f32)[:, None], 25, False)[:, 0] / 1000
    if len(q) < 2 or np.hypot(*np.diff(q, axis=0).T).sum() < .4: continue
    K.append(k); N.append(len(q)); P.append(np.round((q - [X0, Z0]) / .01).astype(int))
P = np.concatenate(P); st = np.diff(P, axis=0, prepend=[[0, 0]]); zz = lambda a: (lambda v: np.r_[(v & 255).astype(np.uint8), (v >> 8).astype(np.uint8)].tobytes())(((a << 1) ^ (a >> 31)) & 65535)
u8 = lambda a: np.array(a, np.uint8).tobytes(); assert max(N) < 256; arr = {}; body = b''
for name, t, a in (('wayK', 'u8', K), ('wayN', 'u8', N), ('wayX', 'i16', st[:, 0]), ('wayZ', 'i16', st[:, 1])): arr[name] = [t, len(a), len(body)]; body += u8(a) if t == 'u8' else zz(a)
head = json.dumps({'meta': dict(x0=X0, x1=X1, z0=Z0, z1=Z1), 'arrays': arr}).encode(); open(out + '/sd-south.bin.gz', 'wb').write(gzip.compress(len(head).to_bytes(4, 'little') + head + body, 9, mtime=0))
print(W, H, 'roads', len(K), 'points', len(P), [os.path.getsize(out + '/' + f) for f in ('sd-south.webp', 'sd-south.bin.gz')])
if len(sys.argv) > 4: cv2.imwrite(sys.argv[4], im[..., ::-1])
