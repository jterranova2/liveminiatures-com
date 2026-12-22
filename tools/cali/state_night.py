"""California after dark, from built-up land (ESA WorldCover 2021, CC BY 4.0): every town as small warm lamps.
   python -I state_night.py <cache> <cali folder>      writes state-night-dec22.webp and state-towns-dec22b.webp (one grey channel, the widest views only), which line up with land-coast-dec22b.webp (the islands included)"""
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
LON, LAT = np.meshgrid(lon, lat); isle = (LAT < 34.12) & (LON < np.interp(LAT, [32.5, 33.6, 33.8, 34.12], [-118.25, -118.25, -118.8, -119.3]))      # Avalon and the few other built places on the islands: too small for the odds below, so every one gets its lamps
core = bl(b, 6); core = np.where(isle, np.maximum(core, .45), core); dots = (rng.random(b.shape) < .05 + .42 * b * (.35 + core) + isle * .5).astype(np.float32) * (b > .12) * (.35 + .9 * rng.random(b.shape).astype(np.float32)) * (.45 + core) * (1 + 1.6 * isle)
v = bl(dots, .55) * 1.25 + bl(dots, 2) * .55 + bl(b * core, 7) * .16
land = np.asarray(Image.open(os.path.join(out, 'land-coast-dec22b.webp')).convert('RGBA').resize((W, H)))[..., 3] > 100
# light follows how much town is around each lamp, so a big city glows to a small bright core and its edges stay amber
den = np.clip(bl(b, 11), 0, 1); v = (1 - np.exp(-v * (.42 + 1.0 * den ** 1.6))) * land; warm = np.array([255, 190, 112], np.float32); hot = np.array([255, 232, 196], np.float32)
tex = bl(rng.random(b.shape).astype(np.float32), .9); tex = np.clip(.62 + .22 * (tex - tex.mean()) / tex.std(), .12, 1.1); v = v * tex * (1.0 + .25 * den)   # blocks of brighter and dimmer streets, never a solid patch
img = v[..., None] * (warm + (hot - warm) * np.clip(v * 1.5 * den - .25, 0, 1)[..., None])
Image.fromarray(np.clip(img, 0, 255).astype(np.uint8)).save(out + '/state-night-dec22.webp', quality=76, method=6); print(b.mean(), os.path.getsize(out + '/state-night-dec22.webp') / 1e6)
# the two widest views: every real town, small ones lifted so they still read from far away; lone farms and roads left out
sm = lambda a, b, q: (lambda t: t * t * (3 - 2 * t))(np.clip((q - a) / (b - a), 0, 1))
# each town is its own real streets as separate small lights, brighter toward the middle; the page adds the soft halo from the smaller mips
mid = np.clip(bl(b, 2.2) * 1.5, 0, 1); lone = np.maximum(sm(.012, .07, bl(b, 7)), isle)
star = (rng.random(b.shape) < .20 + .30 * mid) * (.45 + .75 * rng.random(b.shape)); town = sm(.22, .62, b) * lone * (.16 + .30 * mid ** 2) + bl((star * sm(.18, .5, b)).astype(np.float32), .42) * lone * (.55 + .75 * mid)
town = town * land
town = np.where(isle & (LAT < 33.45) & (LON > -118.45), np.clip(bl(b, 1.6) * 20, 0, 1) * bl(land.astype(np.float32), .7), town)      # Avalon, the only real town out there
f = out + '/state-towns-dec22b.webp'
Image.fromarray(np.clip(town * 255, 0, 255).astype(np.uint8)).save(f, quality=62, method=6); print(os.path.getsize(f) / 1e6)
