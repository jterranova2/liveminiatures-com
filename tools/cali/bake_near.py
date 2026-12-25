"""One grey picture of real detail round California, about half a kilometre a pixel, read by cali/surround.js.
   Over the sea and the bays: how shallow it is (white at 0 m, black from 50 m), so pale water follows the real floor. Lakes and Delta channels are black.
   Over the land next door: the fine relief the broad surround picture is too coarse for, mid grey where there is none; it eases to nothing at the picture's edge.
   python -I bake_near.py <z9 tile folder> <cache> <cali folder>        Heights and depths: AWS Terrain Tiles (terrarium), zoom 9, files z_x_y.png"""
import sys, os, json, math
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi
tiles, cache, cali = sys.argv[1:4]
f32 = np.float32; blur = lambda a, s: cv2.GaussianBlur(a.astype(f32), (0, 0), s)
sm = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)).astype(f32)
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57
X0, X1, Z0, Z1 = -505.0, 545.0, -560.0, 590.0; W = 2048; PX = (X1 - X0) / W; H = round((Z1 - Z0) / PX)      # the box is repeated in cali/surround.js
lon = (X0 + (np.arange(W) + .5) * PX) / KX - 119.4; lat = 37.2 - (Z0 + (np.arange(H) + .5) * PX) / KY; LON, LAT = np.meshgrid(lon.astype(f32), lat.astype(f32))
x0, x1, y0, y1 = 78, 94, 189, 207; m = np.full(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), np.nan, f32)
for x in range(x0, x1 + 1):
    for y in range(y0, y1 + 1):
        p = f'{tiles}/9_{x}_{y}.png'
        if os.path.exists(p): a = np.asarray(Image.open(p).convert('RGB')).astype(f32); m[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
n = 512 * 256; tx = (lon + 180) / 360 * n - x0 * 256 - .5; ty = (1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n - y0 * 256 - .5
gx, gy = np.meshgrid(tx.astype(f32), ty.astype(f32)); has = cv2.remap(np.isfinite(m).astype(f32), gx, gy, cv2.INTER_LINEAR, borderValue=0) > .99
elev = cv2.remap(blur(np.nan_to_num(m), .8), gx, gy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); print(W, H, 'covered', has.mean())
P = json.load(open(cache + '/state-boundary-census.json'))['features'][0]['geometry']['coordinates']; poly = np.zeros((H, W), np.uint8)
for p in P: q = np.array(p[0]); cv2.fillPoly(poly, [np.round(np.stack([((q[:, 0] + 119.4) * KX - X0) / PX - .5, ((37.2 - q[:, 1]) * KY - Z0) / PX - .5], 1) * 16).astype(np.int32)], 255, cv2.LINE_8, 4)
# the sea and the bays: below sea level, joined to the open water; the Delta's sunken farmland and the desert basins are neither
low = ((elev < -.4) & has & ~((LON > -121.95) & (LAT > 37.4)) & ~((LON > -118) & (LAT > 34.2)) & ~((LON > -116.4) & (LAT > 31.9))).astype(np.uint8); lab, _ = ndi.label(low); size = np.bincount(lab.ravel()); ok = size > 3000; ok[0] = False; sea = ok[lab]
depth = blur(np.clip(-elev, 0, 400) * sea, .8) / np.maximum(blur(sea, .8), .05)
shoal = 1 - np.sqrt(np.clip(depth, 0, 50) / 50); idx = ndi.distance_transform_edt(~sea, return_distances=False, return_indices=True)
off = cv2.distanceTransform((~sea).astype(np.uint8), cv2.DIST_L2, 5) * PX; shoal = shoal[idx[0], idx[1]] * np.maximum(sm(3.0, .8, off), sm(9, 5, off) * sm(6, 2.5, elev))      # carried a little way ashore, further over tidal flats, so the painted shoreline always has a value under it
def shade(h, z):
    gy, gx = np.gradient(h, PX * 1000); gx, gy = gx * z, gy * z; q = np.sqrt(1 + gx * gx + gy * gy); L = np.array([-.55, -.60, .58]); L /= np.linalg.norm(L)
    return ((-gx * L[0] - gy * L[1] + L[2]) / q - L[2]).astype(f32)
hs = shade(elev, 4.2); fine = hs - blur(hs, 4)
bx, by = np.meshgrid(np.minimum(np.arange(W), W - 1 - np.arange(W)), np.minimum(np.arange(H), H - 1 - np.arange(H))); d = cv2.distanceTransform(np.pad(has.astype(np.uint8), 1), cv2.DIST_L2, 5)[1:-1, 1:-1]
fine *= sm(4, 170, np.minimum(np.minimum(bx, by), d))
land = ((poly == 0) & ~sea & (off > PX * 1.5)).astype(f32); land = blur(land, .6)
rim = cv2.distanceTransform((poly > 0).astype(np.uint8), cv2.DIST_L2, 5) * PX; land = np.maximum(land, (rim < 14) * sm(9, 12, off)); fine = fine * (poly == 0)      # neutral a little way in under the state, so its edge draws no line
out = shoal * (1 - land) + np.clip(.5 + .8 * fine, 0, 1) * land
print('fine', fine[land > .9].std(), 'shoal', shoal[sea].mean())
im = Image.fromarray(np.clip(out * 255, 0, 255).astype(np.uint8)); f = f'{cali}/near-dec25.webp'; im.save(f, quality=62, method=6); print(os.path.getsize(f) / 1e3, 'KB')
im.resize((1024, round(H / 2)), Image.LANCZOS).save(f.replace('.webp', '-phone.webp'), quality=66, method=6); print('phone', os.path.getsize(f.replace('.webp', '-phone.webp')) / 1e3, 'KB')
