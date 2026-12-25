"""What lies round California in the two widest views: the real Pacific floor and the real shape of the land next door,
   painted quietly so the state stays the subject.
   python -I bake_surround.py <z7 tile folder> <cache> <cali folder> [quality]
   Heights and sea depths: AWS Terrain Tiles (terrarium). fetched by fetch_surround_tiles.py. Boundary: state-boundary-census.json (see bake_state_edge.py).
   Writes surround-dec25.webp and a smaller surround-dec25-phone.webp; the alpha is 0 well inside the state, where the page's own lakes show instead."""
import sys, os, json, math
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from baja_palette import southern
t7, cache, cali = sys.argv[1:4]; Q = int(sys.argv[4]) if len(sys.argv) > 4 else 46
f32 = np.float32; blur = lambda a, s: cv2.GaussianBlur(a.astype(f32), (0, 0), s)
sm = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)).astype(f32)
hx = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], f32)
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57
X0, X1, Z0, Z1 = -1250.0, 1190.0, -1180.0, 1010.0; W = 2560; U = W / 2048; H = round(W * (Z1 - Z0) / (X1 - X0)); PX = (X1 - X0) / W      # km per pixel; the box is repeated in cali/surround.js
lon = (X0 + (np.arange(W) + .5) * PX) / KX - 119.4; lat = 37.2 - (Z0 + (np.arange(H) + .5) * PX) / KY
def mosaic(folder, z, x0, x1, y0, y1):
    m = np.full(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), np.nan, f32)
    for x in range(x0, x1 + 1):
        for y in range(y0, y1 + 1):
            p = f'{folder}/{z}_{x}_{y}.png'
            if not os.path.exists(p): continue
            a = np.asarray(Image.open(p).convert('RGB')).astype(f32); m[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    return m
def look(m, z, x0, y0):
    n = 2 ** z * 256; tx = (lon + 180) / 360 * n - x0 * 256 - .5; ty = (1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n - y0 * 256 - .5
    gx, gy = np.meshgrid(tx.astype(f32), ty.astype(f32)); return cv2.remap(m, gx, gy, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE), gx, gy
m7 = mosaic(t7, 7, 16, 26, 44, 53); elev = look(m7, 7, 16, 44)[0]      # one source at one detail from edge to edge, so there is no seam
LON, LAT = np.meshgrid(lon.astype(f32), lat.astype(f32))

P = json.load(open(cache + '/state-boundary-census.json'))['features'][0]['geometry']['coordinates']
poly = np.zeros((H, W), np.uint8)
for p in P: q = np.array(p[0]); cv2.fillPoly(poly, [np.round(np.stack([((q[:, 0] + 119.4) * KX - X0) / PX - .5, ((37.2 - q[:, 1]) * KY - Z0) / PX - .5], 1) * 16).astype(np.int32)], 255, cv2.LINE_8, 4)
# the state picture's own shoreline decides what is sea along California
A = np.asarray(Image.open(f'{cali}/land-coast-dec22b.webp').convert('RGBA'))[..., 3].astype(f32)
S = .2636; gx = ((X0 + (np.arange(W) + .5) * PX) + 460) / S - .5; gy = ((Z0 + (np.arange(H) + .5) * PX) + 548) / S - .5
gx, gy = np.meshgrid(gx.astype(f32), gy.astype(f32)); a = cv2.remap(blur(A, 2.5), gx, gy, cv2.INTER_LINEAR, borderValue=0)
wet = cv2.morphologyEx(((poly > 0) & (a <= 127)).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)) > 0; wet &= (LON < -116.9) & ~((LON > -124) & (LAT > 41.9)) & ~((LON > -121.5) & (LAT > 35.2)); own = (poly > 0) & ~wet
# the Pacific and the Gulf of California: at or below sea level and joined to the open water, so dry basins stay land
low = ((elev < 0) & ~own & ~((poly == 0) & (LON > -116.4) & (LAT > 31.9))).astype(np.uint8); n, lab = cv2.connectedComponents(low); size = np.bincount(lab.ravel()); ok = size > 900 * U * U; ok[0] = False; sea = ok[lab] | wet
seaA = np.clip(blur(sea, .7), 0, 1)
# the Farallon rocks and the banks round them are too small to draw here, and only showed as pale blotches: open water instead
bank = (LON < -122.75) & (LON > -124.2) & (LAT > 37.2) & (LAT < 38.35); n, lab = cv2.connectedComponents((~sea).astype(np.uint8)); size = np.bincount(lab.ravel()); rock = (size < 150)[lab] & ~sea & bank
sea |= rock; own &= ~rock; seaA = np.clip(blur(sea, .7), 0, 1)
dist = cv2.distanceTransform(sea.astype(np.uint8), cv2.DIST_L2, 5) * PX

def shade(h, z):
    gy, gx = np.gradient(h, PX * 1000); gx, gy = gx * z, gy * z; q = np.sqrt(1 + gx * gx + gy * gy); L = np.array([-.55, -.60, .58]); L /= np.linalg.norm(L)
    return ((-gx * L[0] - gy * L[1] + L[2]) / q - L[2]).astype(f32)
v = lambda s: s[..., None]
# ---- sea floor: real depth, pale over the shelf, one step down over the borderland round the Channel Islands, then the deep
depth = np.maximum(0, -blur(np.minimum(elev, 0), .8 * U)); broad = np.maximum(0, -blur(np.minimum(elev, 0), 7 * U)); d = .45 * depth + .55 * broad
soft = blur(bank * sm(5, 14, dist), 5 * U); wide = np.maximum(0, -blur(np.minimum(elev, -45), 16 * U)); d += (np.maximum(d, wide) - d) * soft
stops = [(0, '#357d95'), (60, '#2f7391'), (180, '#29698b'), (700, '#235d83'), (1500, '#1b4e74'), (2600, '#133d60'), (3600, '#0e304f'), (4800, '#0a2541')]
xs = np.sqrt([s[0] for s in stops]); col = np.stack([np.interp(np.sqrt(d), xs, [hx(s[1])[i] for s in stops]) for i in range(3)], -1).astype(f32)
rng = np.random.default_rng(3); uneven = sum(k * cv2.resize(blur(rng.standard_normal((int(H / c) + 2, int(W / c) + 2)), 1.0), (W, H), interpolation=cv2.INTER_CUBIC) for c, k in ((14, 2.4), (5, 1.5)))
calm = 1 - .8 * soft; hs = calm * (.55 * shade(blur(elev, 1.0 * U), 5) + .5 * shade(blur(elev, 4 * U), 9)); col *= v(1 + np.clip(hs, -.5, .5) * .62)
# pale water only where the floor really is shallow, so it is narrow off a steep coast and broad on the flats; no even band along every shore
col += v(sm(32, 2, depth) * sm(26, 0, dist) * (.35 + .65 * sm(-1.2, 1.4, uneven))) * np.array([20, 30, 25], f32)
# ---- land next door: one muted earth colour, real relief, darker close to the state so its raised edge stands clear
e1 = blur(elev, .45); hl = 1.0 * shade(e1, 4.2) + .22 * shade(blur(elev, 4.5), 7)
# broad natural colour only, by climate: green and wet west of the Cascades, sage and tan in the Great Basin, California's own desert sand in the south
tan = hx('#857a5a') + v(sm(1300, 2300, elev)) * (hx('#737556') - hx('#857a5a')) + v(sm(2300, 3100, elev)) * (hx('#9a9482') - hx('#737556'))
wet = sm(-120.6, -122.0, LON) * sm(41.0, 42.2, LAT); land = tan + v(wet) * (hx('#4f6644') - tan)
dry = sm(36.6, 34.2, LAT); land = land + v(dry) * (southern(LON, blur(elev, 1.5), sm) * .80 - land)
land = land + v(np.full((H, W), .06, f32)) * (v(land @ np.array([.30, .58, .12], f32)) - land)      # calmer than the state itself
land = land * v(1 + np.clip(hl, -.6, .6) * 1.0); shore = cv2.distanceTransform((~sea).astype(np.uint8), cv2.DIST_L2, 5) * PX; land += v(sm(5, 0, shore)) * 12
# the sea runs on a little under California's own shore, so a steep coast never shows a dark gap at its foot
idx = ndi.distance_transform_edt(~sea, return_distances=False, return_indices=True); under = own * sm(16, 12, shore)
out = land + (col - land) * v(seaA); out += (col[idx[0], idx[1]] - out) * v(under)
under = np.maximum(under, seaA); gap = cv2.distanceTransform((poly == 0).astype(np.uint8), cv2.DIST_L2, 5) * PX; out *= v(1 - .40 * np.exp(-gap / 9) * (1 - under))
# ---- alpha: gone 9 km inside the coast and border
inn = cv2.distanceTransform(own.astype(np.uint8), cv2.DIST_L2, 5) * PX; alpha = 1 - sm(8, 13, inn)
img = np.dstack([np.clip(out, 0, 255), alpha * 255]).round().astype(np.uint8); f = f'{cali}/surround-dec25.webp'
Image.fromarray(img, 'RGBA').save(f, quality=Q, method=6, alpha_quality=60); print(W, H, os.path.getsize(f) / 1e3, 'KB')
f = f.replace('.webp', '-phone.webp'); Image.fromarray(img, 'RGBA').resize((1408, round(1408 * H / W)), Image.LANCZOS).save(f, quality=Q, method=6, alpha_quality=60); print('phone', os.path.getsize(f) / 1e3, 'KB')
