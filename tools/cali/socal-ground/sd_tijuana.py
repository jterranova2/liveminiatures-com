"""Low blocks for Tijuana (cali/sd-border.js), so the city stands up from the ground: python sd_tijuana.py <repo>/cali/ground-socal     reads only files already there
   tj-blocks.bin.gz  place, size, turn and height of each block, mixed so that the first ones alone (a phone) still cover the whole city
   Real: the main roads they line and turn with (OpenStreetMap, from sd-south.bin.gz), and where the land is built up (ESA WorldCover, from sd-south.webp).
   Illustrative: every block. None is a mapped building; heights are made up, tallest in Zona Rio and the old centre."""
import sys, json, gzip, math
import numpy as np, cv2
from PIL import Image
D = sys.argv[1]; raw = gzip.open(D + '/sd-south.bin.gz').read(); n = int.from_bytes(raw[:4], 'little'); head = json.loads(raw[4:4 + n]); body = raw[4 + n:]; m = head['meta']; rng = np.random.default_rng(5)
def arr(k):
    t, c, o = head['arrays'][k]
    if t == 'u8': return np.frombuffer(body, np.uint8, c, o).astype(int)
    v = np.frombuffer(body, np.uint8, c, o).astype(int) | np.frombuffer(body, np.uint8, c, o + c).astype(int) << 8; v = (v >> 1) ^ -(v & 1); return v
def points():
    x, z = np.cumsum(arr('wayX')), np.cumsum(arr('wayZ')); return np.c_[(x + 32768) % 65536 - 32768, (z + 32768) % 65536 - 32768] * .01 + [m['x0'], m['z0']]
P, N, K = points(), arr('wayN'), arr('wayK'); e = np.cumsum(N); ways = [P[b - c:b] for b, c in zip(e, N)]
f = np.asarray(Image.open(D + '/sd-south.webp').convert('RGB')).astype(np.float32) / 255; FH, FW = f.shape[:2]
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57; W = lambda la, lo: np.array([(lo + 119.4) * KX, (37.2 - la) * KY])
at = lambda x, z: f[min(FH - 1, max(0, int((z - m['z0']) / (m['z1'] - m['z0']) * FH))), min(FW - 1, max(0, int((x - m['x0']) / (m['x1'] - m['x0']) * FW)))]
h = np.cumsum(np.frombuffer(gzip.open(D + '/sd-border.bin.gz').read(), np.int8).astype(int)[:649 * 125].reshape(125, 649), 1) * 8.; gy, gx = np.gradient(h, 250.); steep = np.hypot(gx, gy)
a_, b_ = W(32.5343, -117.1236), W(32.7187, -114.7196); south = lambda x, z: z - (a_[1] + (x - a_[0]) * (b_[1] - a_[1]) / (b_[0] - a_[0]))
def slope(x, z): return steep[min(124, max(0, int(round((south(x, z) + 1) / 31 * 124)))), min(648, max(0, int(round((x - 198) / 162 * 648))))]
C = [(W(32.5265, -117.0200), 1.0, 1.5), (W(32.5330, -117.0390), .75, .9), (W(32.5320, -116.9650), .45, 1.1)]
Q = .012; X0, Z0 = 200., 511.; G = np.zeros((round(34 / Q), round(44 / Q)), np.uint8); pix = lambda p: np.round((np.asarray(p) - [X0, Z0]) / Q).astype(np.int32)
for w, k in zip(ways, K): cv2.polylines(G, [pix(w)], False, 1, 5 if k == 3 else 3)
out = []
def put(x, z, w, d, r, side):
    if south(x, z) < .25 or south(x, z) > 24 or not (X0 + 1 < x < X0 + 43 and Z0 < z < Z0 + 33): return False
    c = at(x, z)
    if c[0] < .42 or c[2] > .2 or slope(x, z) > .17: return False
    u, v = np.array([math.cos(r), math.sin(r)]), np.array([-math.sin(r), math.cos(r)]); box = lambda g: pix([[x, z] + u * a * (w / 2 + g) + v * b * (d / 2 + g) for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))])
    q = box(.010); lo, hi = np.maximum(q.min(0), 0), q.max(0) + 1; t = np.zeros((hi[1] - lo[1], hi[0] - lo[0]), np.uint8); cv2.fillConvexPoly(t, q - lo, 1); g = G[lo[1]:hi[1], lo[0]:hi[0]]
    if g.shape != t.shape or (g & t).any(): return False
    cv2.fillConvexPoly(G, box(0), 1); near = max(s * math.exp(-((x - p[0]) ** 2 + (z - p[1]) ** 2) / R / R) for p, s, R in C)
    tall = .034 + .026 * rng.random() + (.016 if side == 0 else 0) + near * (.050 + .170 * rng.random() ** 1.5); out.append([x, z, w, d, r % math.pi, tall]); return True
for w, k in zip(ways, K):
    if k == 3: continue
    for p, q in zip(w[:-1], w[1:]):
        L = np.hypot(*(q - p)); u = (q - p) / max(L, 1e-9); v = np.array([-u[1], u[0]]); r = math.atan2(u[1], u[0])
        for s in (-1, 1):
            for row in (0, 1):
                t = .03
                while t < L:
                    a, b = .095 + .100 * rng.random(), .075 + .045 * rng.random()
                    if rng.random() < (.86 if row == 0 else .6): put(*(p + u * (t + a / 2) + v * s * (.032 + b / 2 + row * .150)), a, b, r, row)
                    t += a + .022 + (.05 * rng.random() if row else 0)
main = len(out)
# the centre's small gaps between streets take slimmer, taller blocks
for p, s, R in C:
    for k in range(int(900 * s)):
        a = rng.random() * 2 * math.pi; q = p + np.array([math.cos(a), math.sin(a)]) * R * .95 * math.sqrt(rng.random()); g = min((np.hypot(*((w[:-1] + w[1:]) / 2 - q).T).min(), math.atan2(*(w[1:] - w[:-1])[np.hypot(*((w[:-1] + w[1:]) / 2 - q).T).argmin()][::-1])) for w, k_ in zip(ways, K) if k_ != 3)[1]
        put(q[0], q[1], .055 + .035 * rng.random(), .050 + .030 * rng.random(), g, 0)
# between the main roads: looser and lower, turned like the nearest road
S = np.concatenate([np.c_[(p[:-1] + p[1:]) / 2, np.arctan2(*(p[1:] - p[:-1]).T[::-1])] for p, k in zip(ways, K) if k != 3])
for z in np.arange(Z0, Z0 + 33, .26):
    for x in np.arange(X0 + 1, X0 + 43, .29):
        if rng.random() < .55 and at(x, z)[0] > .55: i = np.argmin((S[:, 0] - x) ** 2 + (S[:, 1] - z) ** 2); put(x + .08 * rng.random(), z + .08 * rng.random(), .090 + .08 * rng.random(), .075 + .04 * rng.random(), S[i, 2], 1)
o = np.array(out); tall = o[:, 5] > .10; order = np.r_[np.flatnonzero(tall), rng.permutation(np.flatnonzero(~tall))]; o = o[order]; i16 = lambda v: v.astype('<u2').tobytes()
lo8 = lambda v: (v & 255).astype(np.uint8).tobytes() + (v >> 8).astype(np.uint8).tobytes(); X, Z = (np.round((o[:, i] - q) / .001).astype(int) for i, q in ((0, X0), (1, Z0)))
b = len(o).to_bytes(4, 'little') + lo8(X) + lo8(Z) + b''.join(np.round(v).clip(0, 255).astype(np.uint8).tobytes() for v in (o[:, 2] / .001, o[:, 3] / .001, o[:, 4] / math.pi * 255, o[:, 5] / .001))
open(D + '/tj-blocks.bin.gz', 'wb').write(gzip.compress(b, 9, mtime=0)); import os; print('along the roads', main, 'between', len(o) - main, 'tall', tall.sum(), os.path.getsize(D + '/tj-blocks.bin.gz'))
if len(sys.argv) > 2: cv2.imwrite(sys.argv[2], G * 255)
