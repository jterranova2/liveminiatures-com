"""California after dark, from built-up land (ESA WorldCover 2021, CC BY 4.0): every town as small warm lamps.
   python -I state-night.py <cache> <out folder>      the picture lines up with land-coast-dec10.webp"""
import sys, os, math, numpy as np, cv2
from PIL import Image
cache, out = sys.argv[1:3]
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57
W, H = 2048, 2341; TX, TZ = 3584 * .2636, 4096 * .2636
lon = (-460 + (np.arange(W) + .5) / W * TX) / KX - 119.4; lat = 37.2 - (-548 + (np.arange(H) + .5) / H * TZ) / KY
b = np.zeros((H, W), np.float32)
for a in (30, 33, 36, 39, 42):
    for o in (126, 123, 120, 117):
        p = f'{cache}/coverstate-N{a}W{o}.npy'
        if not os.path.exists(p): continue
        c = np.load(p); h, w = c.shape; c = cv2.GaussianBlur((c == 50).astype(np.float32), (0, 0), .6)
        ix = ((lon + o) / 3 * w).astype(int); iy = ((a + 3 - lat) / 3 * h).astype(int); X = (ix >= 0) & (ix < w); Y = (iy >= 0) & (iy < h)
        if X.any() and Y.any(): b[np.ix_(Y, X)] = c[np.ix_(iy[Y], ix[X])]
rng = np.random.default_rng(5); bl = lambda a, s: cv2.GaussianBlur(a, (0, 0), s)
core = bl(b, 6); dots = (rng.random(b.shape) < .05 + .42 * b * (.35 + core)).astype(np.float32) * (b > .12) * (.35 + .9 * rng.random(b.shape).astype(np.float32)) * (.45 + core)
v = bl(dots, .55) * 1.25 + bl(dots, 2) * .55 + bl(b * core, 7) * .16
land = np.asarray(Image.open(os.path.join(out, '../land-coast-dec10.webp')).convert('RGBA').resize((W, H)))[..., 3] > 100
# light follows how much town is around each lamp, so a big city glows to a small bright core and its edges stay amber
den = np.clip(bl(b, 11), 0, 1); v = (1 - np.exp(-v * (.42 + 1.0 * den ** 1.6))) * land; warm = np.array([255, 190, 112], np.float32); hot = np.array([255, 232, 196], np.float32)
tex = bl(rng.random(b.shape).astype(np.float32), .9); tex = np.clip(.62 + .22 * (tex - tex.mean()) / tex.std(), .12, 1.1); v = v * tex * (1.0 + .25 * den)   # blocks of brighter and dimmer streets, never a solid patch
img = v[..., None] * (warm + (hot - warm) * np.clip(v * 1.5 * den - .25, 0, 1)[..., None])
Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).save(out + '/state-night.webp', quality=76, method=6); print(b.mean(), os.path.getsize(out + '/state-night.webp') / 1e6)
