"""Cut the statewide land picture along California's real inland border (Oregon to Mexico) and paint Lake Tahoe's shore.
   python -I bake_state_edge.py <z9 tile folder> <Census boundary geojson> <cali folder>
   Boundary: US Census TIGERweb State_County layer 0, STATE='06', geojson, EPSG:4326. Tiles: fetch_tiles.py.
   Reads land-coast-dec10.webp; writes land-coast-dec22.webp and state-line.json (page units, for the cut-board edge)."""
import sys, json, math, os
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi
tiles, bnd, cali = sys.argv[1:4]
Z, X0, X1, Y0, Y1 = 9, 78, 94, 189, 207; n = 2 ** Z
mos = np.zeros(((Y1 - Y0 + 1) * 256, (X1 - X0 + 1) * 256), np.float32)
for x in range(X0, X1 + 1):
    for y in range(Y0, Y1 + 1):
        a = np.asarray(Image.open(f'{tiles}/{Z}_{x}_{y}.png').convert('RGB')).astype(np.float32)
        mos[(y - Y0) * 256:(y - Y0 + 1) * 256, (x - X0) * 256:(x - X0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
TW, TH, PX, FX, FZ = 3584, 4096, 0.2636, -460.0, -548.0
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57
lon = (FX + (np.arange(TW) + .5) * PX) / KX - 119.4; lat = 37.2 - (FZ + (np.arange(TH) + .5) * PX) / KY
tx = ((lon + 180) / 360 * n * 256 - X0 * 256 - .5).astype(np.float32)
ty = ((1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n * 256 - Y0 * 256 - .5).astype(np.float32)
gx, gy = np.meshgrid(tx, ty); elev = cv2.remap(mos, gx, gy, cv2.INTER_LINEAR)
P = json.load(open(bnd))['features'][0]['geometry']['coordinates']
ring = np.array(max((p[0] for p in P), key=len))
# the land part of the ring: from the Oregon corner at the sea, round by Nevada and Arizona, to the Mexican corner at the sea
i = int(np.argmin(np.hypot(ring[:, 0] + 124.21, ring[:, 1] - 41.998))); j = int(np.argmin(np.hypot(ring[:, 0] + 117.125, ring[:, 1] - 32.534)))
a1 = ring[min(i, j):max(i, j) + 1]; a2 = np.concatenate([ring[max(i, j):-1], ring[:min(i, j) + 1]])
arc = a1 if a1[:, 0].max() > -115 else a2
if arc[0, 1] < arc[-1, 1]: arc = arc[::-1]
W = lambda q: np.stack([(q[:, 0] + 119.4) * KX, (37.2 - q[:, 1]) * KY], 1)
pix = lambda w: ((w - (FX, FZ)) / PX - .5)
SUB = 16
poly = np.zeros((TH, TW), np.uint8)
for p in P: cv2.fillPoly(poly, [np.round(pix(W(np.array(p[0]))) * SUB).astype(np.int32)], 255, cv2.LINE_AA, 4)
line = np.full((TH, TW), 255, np.uint8); cv2.polylines(line, [np.round(pix(W(arc)) * SUB).astype(np.int32)], False, 0, 1, cv2.LINE_8, 4)
dist = cv2.distanceTransform(line, cv2.DIST_L2, 5) * PX
src = np.asarray(Image.open(f'{cali}/land-coast-dec10.webp').convert('RGBA')); rgb = src[..., :3].astype(np.float32); A = src[..., 3].astype(np.float32)
LON, LAT = np.meshgrid(lon, lat)
dry = (elev > -.5) | (LON > -116.9)
tahoe = (LAT > 38.9) & (LAT < 39.3) & (LON > -120.2) & (LON < -119.85)
fill = (poly > 0) & (((dist < 9) & dry) | tahoe)
A = np.where(fill, 255, A)
near = (dist < 14) & (LON > -124.6)
seaend = (poly == 0) & near; A = np.where(poly < 255, np.minimum(A, poly.astype(np.float32)), A)
# texels the old picture never covered take the colour of the nearest one it did
old = src[..., 3] > 200
idx = ndi.distance_transform_edt(~old, return_distances=False, return_indices=True)
take = near & ~old; rgb[take] = rgb[idx[0], idx[1]][take]
# Lake Tahoe: the flat 1,897 m surface, deep in the middle with a pale shore
flat = tahoe & (np.abs(elev - np.median(elev[(np.abs(LAT - 39.09) < .02) & (np.abs(LON + 120.04) < .02)])) < 1.5)
lab, k = ndi.label(flat); lake = lab == 1 + np.argmax(ndi.sum(flat, lab, range(1, k + 1))); lake = ndi.binary_closing(lake, iterations=2)
m = cv2.GaussianBlur(lake.astype(np.float32), (0, 0), .8)[..., None]
d = np.clip(cv2.distanceTransform(lake.astype(np.uint8), cv2.DIST_L2, 5) * PX / 3.0, 0, 1)[..., None]
rgb += ((np.array([112, 170, 182]) + (np.array([44, 98, 136]) - np.array([112, 170, 182])) * d) - rgb) * m
print('tahoe km2', lake.sum() * PX * PX, 'filled', fill.mean(), 'opaque', (A > 128).mean(), 'was', (src[..., 3] > 128).mean())
Image.fromarray(np.dstack([np.clip(rgb, 0, 255), A]).round().astype(np.uint8), 'RGBA').save(f'{cali}/land-coast-dec22.webp', quality=90, method=5, exact=True)
w = W(arc); s = cv2.approxPolyDP(np.round(w * 100).astype(np.int32), 12, False)[:, 0]
json.dump(s.ravel().tolist(), open(f'{cali}/state-line.json', 'w'), separators=(',', ':'))
print('line', len(arc), '->', len(s), os.path.getsize(f'{cali}/state-line.json'), os.path.getsize(f'{cali}/land-coast-dec22.webp'))
