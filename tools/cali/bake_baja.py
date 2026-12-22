"""The corner of Baja California seen below San Diego in the SoCal view, finer than the wide picture (about 0.2 km a pixel).
   python -I bake_baja.py <z10 tile folder> <cali folder>      fetches any missing AWS Terrain Tiles (terrarium), then bakes
   Real relief and shoreline, broad natural colour only. Alpha is land (1) or sea (0). Writes baja-dec22.webp; its box is repeated in cali/surround.js."""
import sys, os, math, urllib.request
import numpy as np, cv2
from PIL import Image
t10, cali = sys.argv[1:3]; os.makedirs(t10, exist_ok=True); f32 = np.float32
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57; X0, X1, Z0, Z1 = 170.0, 400.0, 490.0, 650.0; W, H = 1150, 800; PX = (X1 - X0) / W
lon = (X0 + (np.arange(W) + .5) * PX) / KX - 119.4; lat = 37.2 - (Z0 + (np.arange(H) + .5) * PX) / KY
n = 2 ** 10 * 256; tx = (lon + 180) / 360 * n - .5; ty = (1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n - .5
x0, x1, y0, y1 = int(tx[0] // 256), int(tx[-1] // 256) + 1, int(ty[0] // 256), int(ty[-1] // 256) + 1
m = np.zeros(((y1 - y0) * 256, (x1 - x0) * 256), f32)
for x in range(x0, x1):
    for y in range(y0, y1):
        p = f'{t10}/10_{x}_{y}.png'
        if not os.path.exists(p): urllib.request.urlretrieve(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/10/{x}/{y}.png', p)
        a = np.asarray(Image.open(p).convert('RGB')).astype(f32); m[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
gx, gy = np.meshgrid((tx - x0 * 256).astype(f32), (ty - y0 * 256).astype(f32)); e = cv2.remap(cv2.GaussianBlur(m, (0, 0), .7), gx, gy, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
LON, LAT = np.meshgrid(lon, lat); blur = lambda a, s: cv2.GaussianBlur(a.astype(f32), (0, 0), s); v = lambda s: s[..., None]
sm = lambda a, b, t: (lambda q: q * q * (3 - 2 * q))(np.clip((t - a) / (b - a), 0, 1)).astype(f32); hx = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], f32)
# sea: at or below sea level and joined to the Pacific (the dry basins inland stay land)
k, lab = cv2.connectedComponents(((e <= 0.5) & (LON < -116.3)).astype(np.uint8)); size = np.bincount(lab.ravel()); ok = size > 3000; ok[0] = False; sea = ok[lab]
def shade(h, z):
    gy, gx = np.gradient(h, PX * 1000); gx, gy = gx * z, gy * z; L = np.array([-.55, -.60, .58]); L /= np.linalg.norm(L)
    return ((-gx * L[0] - gy * L[1] + L[2]) / np.sqrt(1 + gx * gx + gy * gy) - L[2]).astype(f32)
d = np.maximum(0, -.45 * blur(np.minimum(e, 0), 4) - .55 * blur(np.minimum(e, 0), 34)); stops = [(0, '#2b7689'), (60, '#256c86'), (180, '#1f5f80'), (700, '#1a5278'), (1500, '#17476d'), (2600, '#133d60'), (3600, '#0e304f')]      # deeper than the wide picture near shore: a clean coast, no milky strip
water = np.stack([np.interp(np.sqrt(d), [math.sqrt(s[0]) for s in stops], [hx(s[1])[i] for s in stops]) for i in range(3)], -1); water += v(sm(3.5, 0, cv2.distanceTransform(sea.astype(np.uint8), cv2.DIST_L2, 5) * PX)) * np.array([22, 34, 30], f32)
# land: tan by the coast, olive on the mountains, sand on the desert side
be = blur(e, 5); land = hx('#92875c') + v(sm(250, 1000, be)) * (hx('#737a4b') - hx('#92875c')); land = land + v(sm(900, 250, be) * sm(-116.1, -115.75, LON)) * (hx('#a48f66') - land)
land = land * v(1 + np.clip(.95 * shade(e, 2.6) + .3 * shade(blur(e, 6), 5), -.6, .5) * 1.05) * .92
A = v(np.clip(blur(sea, .8), 0, 1)); img = np.dstack([np.clip(land + (water - land) * A, 0, 255), 255 * (1 - A)]).round().astype(np.uint8)
f = f'{cali}/baja-dec22.webp'; Image.fromarray(img, 'RGBA').save(f, quality=58, method=6, alpha_quality=50, exact=True); print(W, H, os.path.getsize(f) / 1e3, 'KB')
