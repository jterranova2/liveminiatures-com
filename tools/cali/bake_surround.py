"""What lies round California in the two widest views: the real Pacific floor and the real shape of the land next door,
   painted quietly so the state stays the subject.
   python -I bake_surround.py <z9 tile folder> <z4 tile folder> <cache> <cali folder> [quality]
   Heights and sea depths: AWS Terrain Tiles (terrarium). z9 is fetch_tiles.py; z4 is three tiles, 4/2/5, 4/2/6 and 4/3/6
   (292 KB), saved as 4_2_5.png and so on. Boundary: state-boundary-census.json (see bake_state_edge.py).
   Writes surround-dec22.webp and a half-size surround-dec22-phone.webp; the alpha is 0 well inside the state, where the page's own lakes show instead."""
import sys, os, json, math
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi
t9, t4, cache, cali = sys.argv[1:5]; Q = int(sys.argv[5]) if len(sys.argv) > 5 else 80
f32 = np.float32; blur = lambda a, s: cv2.GaussianBlur(a.astype(f32), (0, 0), s)
sm = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)).astype(f32)
hx = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], f32)
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57
X0, X1, Z0, Z1 = -1250.0, 1190.0, -1180.0, 1010.0; W = 3072; U = W / 2048; H = round(W * (Z1 - Z0) / (X1 - X0)); PX = (X1 - X0) / W      # km per pixel; the box is repeated in cali/surround.js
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
m4 = mosaic(t4, 4, 2, 3, 5, 6); hole = np.isnan(m4); m4[hole] = 1500; far = look(blur(m4, .7), 4, 2, 5)[0]            # the missing north-east tile is faded out in the page
m9 = mosaic(t9, 9, 78, 94, 189, 207); near, gx, gy = look(blur(m9, 1.2), 9, 78, 189)
e = np.minimum(np.minimum(gx, m9.shape[1] - gx), np.minimum(gy, m9.shape[0] - gy)); 
LON, LAT = np.meshgrid(lon.astype(f32), lat.astype(f32))
gone = (LON > -112.5) & (LAT > 40.98); calm = sm(10, 260, cv2.distanceTransform((~gone).astype(np.uint8), cv2.DIST_L2, 5) * PX); calm = np.maximum(calm, (LON < -114.5)); far = 1500 + (far - 1500) * calm      # no line where that tile is missing

P = json.load(open(cache + '/state-boundary-census.json'))['features'][0]['geometry']['coordinates']
poly = np.zeros((H, W), np.uint8)
for p in P: q = np.array(p[0]); cv2.fillPoly(poly, [np.round(np.stack([((q[:, 0] + 119.4) * KX - X0) / PX - .5, ((37.2 - q[:, 1]) * KY - Z0) / PX - .5], 1) * 16).astype(np.int32)], 255, cv2.LINE_8, 4)
# full detail along the border, easing into the coarser heights well before the finer tiles run out
k = sm(4, 190, e) * sm(480, 260, cv2.distanceTransform((poly == 0).astype(np.uint8), cv2.DIST_L2, 5) * PX); elev = far + (near - far) * k
# the state picture's own shoreline decides what is sea along California
A = np.asarray(Image.open(f'{cali}/land-coast-dec22b.webp').convert('RGBA'))[..., 3].astype(f32)
S = .2636; gx = ((X0 + (np.arange(W) + .5) * PX) + 460) / S - .5; gy = ((Z0 + (np.arange(H) + .5) * PX) + 548) / S - .5
gx, gy = np.meshgrid(gx.astype(f32), gy.astype(f32)); a = cv2.remap(blur(A, 2.5), gx, gy, cv2.INTER_LINEAR, borderValue=0)
wet = cv2.morphologyEx(((poly > 0) & (a <= 127)).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)) > 0; wet &= (LON < -116.9) & ~((LON > -124) & (LAT > 41.9)) & ~((LON > -121.5) & (LAT > 35.2)); own = (poly > 0) & ~wet
# the Pacific and the Gulf of California: at or below sea level and joined to the open water, so dry basins stay land
low = ((elev < 0) & ~own & ~((poly == 0) & (LON > -116.4) & (LAT > 31.9))).astype(np.uint8); n, lab = cv2.connectedComponents(low); size = np.bincount(lab.ravel()); ok = size > 900 * U * U; ok[0] = False; sea = ok[lab] | wet
seaA = np.clip(blur(sea, .7), 0, 1)
dist = cv2.distanceTransform(sea.astype(np.uint8), cv2.DIST_L2, 5) * PX

def shade(h, z):
    gy, gx = np.gradient(h, PX * 1000); gx, gy = gx * z, gy * z; q = np.sqrt(1 + gx * gx + gy * gy); L = np.array([-.55, -.60, .58]); L /= np.linalg.norm(L)
    return ((-gx * L[0] - gy * L[1] + L[2]) / q - L[2]).astype(f32)
v = lambda s: s[..., None]
# ---- sea floor: real depth, pale over the shelf, one step down over the borderland round the Channel Islands, then the deep
depth = np.maximum(0, -blur(np.minimum(elev, 0), .8 * U)); broad = np.maximum(0, -blur(np.minimum(elev, 0), 7 * U)); d = .45 * depth + .55 * broad
stops = [(0, '#4d94a6'), (60, '#3d85a0'), (180, '#2f7194'), (700, '#235d83'), (1500, '#1b4e74'), (2600, '#133d60'), (3600, '#0e304f'), (4800, '#0a2541')]
xs = np.sqrt([s[0] for s in stops]); col = np.stack([np.interp(np.sqrt(d), xs, [hx(s[1])[i] for s in stops]) for i in range(3)], -1).astype(f32)
hs = .55 * shade(blur(elev, 1.0 * U), 5) + .5 * shade(blur(elev, 4 * U), 9); col *= v(1 + np.clip(hs, -.5, .5) * .62)
col += v(sm(9, 0, dist)) * np.array([22, 34, 30], f32)
# ---- land next door: one muted earth colour, real relief, darker close to the state so its raised edge stands clear
e1 = blur(elev, .8); hl = .85 * shade(e1, 4.2) + .45 * shade(blur(elev, 4.5), 7)
land = hx('#5d5e4e') + v(sm(300, 2400, elev)) * (hx('#76705f') - hx('#5d5e4e')); land = land + v(sm(.5, 3, LAT - 41.2) * .5) * (hx('#4c5847') - land)
land = land * v(1 + np.clip(hl, -.6, .55) * 1.05); shore = cv2.distanceTransform((~sea).astype(np.uint8), cv2.DIST_L2, 5) * PX; land += v(sm(5, 0, shore)) * 14
# the sea runs on a little under California's own shore, so a steep coast never shows a dark gap at its foot
idx = ndi.distance_transform_edt(~sea, return_distances=False, return_indices=True); under = own * sm(16, 12, shore)
out = land + (col - land) * v(seaA); out += (col[idx[0], idx[1]] - out) * v(under)
under = np.maximum(under, seaA); gap = cv2.distanceTransform((poly == 0).astype(np.uint8), cv2.DIST_L2, 5) * PX; out *= v(1 - .55 * np.exp(-gap / 11) * (1 - under))
# ---- alpha: gone 9 km inside the coast and border
inn = cv2.distanceTransform(own.astype(np.uint8), cv2.DIST_L2, 5) * PX; alpha = 1 - sm(8, 13, inn)
img = np.dstack([np.clip(out, 0, 255), alpha * 255]).round().astype(np.uint8); f = f'{cali}/surround-dec22.webp'
Image.fromarray(img, 'RGBA').save(f, quality=Q, method=6, alpha_quality=60); print(W, H, os.path.getsize(f) / 1e3, 'KB')
f = f.replace('.webp', '-phone.webp'); Image.fromarray(img, 'RGBA').resize((W // 2, H // 2), Image.LANCZOS).save(f, quality=Q, method=6, alpha_quality=60); print('phone', os.path.getsize(f) / 1e3, 'KB')
