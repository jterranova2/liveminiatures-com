"""The fine relief of the Baja hills below San Diego, the same layer sd_near.py makes for San Diego's own hills (cali/sd-near.js draws both).
   python sd_hills_south.py <ground cache> <folder with the height tiles from bake_baja.py> <repo>/cali/ground-socal
   sd-hills-south.webp  red: light and shade finer than the wide picture has, green and blue the fall of the land
   Real: relief (AWS Terrain Tiles, about 64 m near the border, 130 m further down). Plain gray north of the line and at sea."""
import sys, os, math
import numpy as np, cv2
from PIL import Image
cache, src, out = sys.argv[1:4]; f32 = np.float32; KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57
X0, X1, Z0, Z1, PX = 192.0, 268.0, 503.0, 560.0, .07; W, H = round((X1 - X0) / PX), round((Z1 - Z0) / PX); xs = X0 + (np.arange(W) + .5) * PX; zs = Z0 + (np.arange(H) + .5) * PX; lon = xs / KX - 119.4; lat = 37.2 - zs / KY
def dem(z):
    n = 2 ** z * 256; tx = (lon + 180) / 360 * n - .5; ty = (1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n - .5; x0, y0, x1, y1 = int(tx[0] // 256), int(ty[0] // 256), int(tx[-1] // 256) + 1, int(ty[-1] // 256) + 1; m = np.full(((y1 - y0) * 256, (x1 - x0) * 256), np.nan, f32)
    for x in range(x0, x1):
        for y in range(y0, y1):
            p = next((q for q in (f'{cache}/socal/dem{z}/{x}_{y}.png', f'{src}/{z}_{x}_{y}.png') if os.path.exists(q)), None)
            if p: a = np.asarray(Image.open(p).convert('RGB')).astype(f32); m[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    gx, gy = np.meshgrid((tx - x0 * 256).astype(f32), (ty - y0 * 256).astype(f32)); o = cv2.remap(m, gx, gy, cv2.INTER_CUBIC, borderValue=float('nan')); print('z', z, 'covered', round(float(np.isfinite(o).mean()), 3)); return o
E = dem(11); E = np.where(np.isfinite(E), E, dem(10)); print('missing', (~np.isfinite(E)).sum()); E = np.maximum(np.nan_to_num(E), 0); k = .05 / PX; bl = lambda a, s: cv2.GaussianBlur(a, (0, 0), s * k)
dz, dx = np.gradient(bl(E, .9), PX * 1000); sh = -(dx * .8 + dz * -.45) / np.sqrt(1 + dx * dx + dz * dz); fine = sh - bl(sh, 7) * .75; sz, sx = np.gradient(bl(E, 2.2), PX * 1000); dip = (bl(E, 5) - E) / 60
line = 37.2 - (32.5343 + (lon + 117.1236) / 2.404 * .1844); low = np.clip((bl(E, 3) - 10) / 25, 0, 1) * np.clip((zs[:, None] - line[None] * KY + 1.5) / 1.0, 0, 1)
im = np.dstack([.5 + (fine * .85 - np.clip(dip, -.25, .25) * .7) * low, .5 + sx * .9 * low, .5 + sz * .9 * low]); im = np.clip(im * 255 + .5, 0, 255).astype(np.uint8); f = out + '/sd-hills-south.webp'; Image.fromarray(im).save(f, quality=int(os.environ.get('Q', 40)), method=6); print(W, H, os.path.getsize(f))
