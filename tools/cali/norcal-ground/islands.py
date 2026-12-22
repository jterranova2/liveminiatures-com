"""Angel Island, Yerba Buena and Treasure Island at their real shape: 12 m paint and 36 m heights for the Bay view.
   python -I islands.py <cache> <cali/ground folder>      needs numpy, opencv, pillow; same cache as bake.py
   Writes islands.webp (the two squares side by side, alpha is land) and islands.bin.gz (97 x 97 heights each, one byte, 1 m steps). Boxes are repeated in cali/bay-detail.js."""
import sys, os, math, glob, gzip
import numpy as np, cv2
from PIL import Image
cache, out = sys.argv[1:3]; f32 = np.float32; KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57
BOXES = [(37.8625, -122.4315, 3.4), (37.8185, -122.3690, 3.4)]; N, G = 288, 97                    # middle, size in km
blur = lambda a, s: cv2.GaussianBlur(a.astype(f32), (0, 0), s); hx = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], f32)
sm = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)).astype(f32)
n11 = 2 ** 11 * 256
def dem(la, lo):
    tx = (lo + 180) / 360 * n11 - .5; ty = (1 - np.arcsinh(np.tan(np.radians(la))) / math.pi) / 2 * n11 - .5; ax, ay = int(tx.min() // 256), int(ty.min() // 256); m = np.zeros((512, 512), f32)
    for x in (0, 1):
        for y in (0, 1):
            p = f'{cache}/dem11/{ax + x}_{ay + y}.png'
            if os.path.exists(p): a = np.asarray(Image.open(p).convert('RGB')).astype(f32); m[y * 256:y * 256 + 256, x * 256:x * 256 + 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    gx, gy = np.meshgrid((tx - ax * 256).astype(f32), (ty - ay * 256).astype(f32)); return cv2.remap(m, gx, gy, cv2.INTER_CUBIC)
cv = np.load(f'{cache}/cover-N36W123.npy'); ch, cw = cv.shape
def cover(la, lo, c):
    gx, gy = np.meshgrid(((lo + 123) / 3 * cw - .5).astype(f32), ((39 - la) / 3 * ch - .5).astype(f32)); x0, y0 = int(gx.min()) - 4, int(gy.min()) - 4
    a = np.isin(cv[y0:int(gy.max()) + 6, x0:int(gx.max()) + 6], c).astype(f32); return cv2.remap(blur(a, .7), gx - x0, gy - y0, cv2.INTER_CUBIC)
C = {10: '#587848', 20: '#8d9156', 30: '#aaa562', 40: '#a5ae67', 50: '#c3b596', 60: '#b8a57f', 90: '#8f9f70', 95: '#8f9f70'}
P, H = [], []
for la, lo, km in BOXES:
    e = lambda n, h=0: ((np.arange(n) + (.5 if not h else 0)) / (n - (1 if h else 0)) - .5) * km
    lat, lon = la - e(N) / KY, lo + e(N) / KX; land = 1 - cover(lat, lon, (80, 0)); k, lab = cv2.connectedComponents((land > .5).astype(np.uint8)); mid = np.bincount(lab[N // 4:3 * N // 4, N // 4:3 * N // 4].ravel(), minlength=k); mid[0] = 0; own = lab == mid.argmax()
    if la < 37.84: own = cv2.morphologyEx((lab > 0).astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (13, 13))) > 0      # the bridges are mapped as land too
    land = np.clip(blur(own, 1.6), 0, 1); w = {c: np.clip(cover(lat, lon, (c,)), 0, 1) for c in C}; s = np.maximum(sum(w.values()), .05); col = sum(w[c][..., None] * hx(C[c]) for c in C) / s[..., None]
    far = (sum(w.values()) < .3); col[far] = hx('#b8a57f'); col = np.stack([blur(col[..., i], 1.4) for i in range(3)], -1)
    z = dem(lat, lon); lap = blur(z, 3) - blur(z, 12); col *= (1 + .22 * np.clip(lap / 14, -1, 1))[..., None]                     # pale ridges, dark ravines
    d = cv2.distanceTransform(own.astype(np.uint8), cv2.DIST_L2, 5) * km / N; col += (hx('#dcc99c') - col) * (sm(.075, .02, d) * .75)[..., None]      # sand and bluffs along the shore
    P.append(np.dstack([np.clip(col, 0, 255), land * 255]).round().astype(np.uint8))
    lat, lon = la - e(G, 1) / KY, lo + e(G, 1) / KX; H.append(np.clip(np.round(dem(lat, lon)), 0, 255).astype(np.uint8)); print(la, 'land km2', own.mean() * km * km, 'top m', H[-1].max())
f = f'{out}/islands.webp'; Image.fromarray(np.concatenate(P, 1), 'RGBA').save(f, quality=82, method=6, exact=True); g = f'{out}/islands.bin.gz'; open(g, 'wb').write(gzip.compress(b''.join(h.tobytes() for h in H), 9, mtime=0)); print(os.path.getsize(f), os.path.getsize(g))
