"""Repaint the statewide land picture from real land cover, and add the Channel Islands to the picture and the height grid.
   python -I bake_state_ground.py <z9 tile folder> <cache> <cali folder> [quality]
   Cache files: fetch_state_cover.py (crops, rivers), norcal-ground/fetch.py coverstate, and the Census boundary (see bake_state_edge.py).
   Reads land-coast-dec22.webp (its shoreline, state border and Lake Tahoe are kept exactly) and height.bin.
   Writes land-coast-dec22b.webp and height-dec22b.bin."""
import sys, os, json, math, time
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi
tiles, cache, cali = sys.argv[1:4]; Q = int(sys.argv[4]) if len(sys.argv) > 4 else 86
t0 = time.time(); log = lambda *a: print(f'{time.time() - t0:5.1f}s', *a, flush=True)
f32 = np.float32; blur = lambda a, s: cv2.GaussianBlur(a.astype(f32), (0, 0), s)
sm = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)).astype(f32)
hx = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], f32)
rng = np.random.default_rng(12)
TW, TH, PX, FX, FZ = 3584, 4096, 0.2636, -460.0, -548.0
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57
half = lambda a: cv2.resize(a.astype(f32), (TW, TH), interpolation=cv2.INTER_AREA)
noise = lambda s: (lambda a: (a - a.mean()) / a.std())(cv2.resize(blur(rng.standard_normal((max(8, int(TH * PX / s * 3)), max(8, int(TW * PX / s * 3)))), 1.5), (TW, TH), interpolation=cv2.INTER_CUBIC))

# ---- elevation
Z, X0, X1, Y0, Y1 = 9, 78, 94, 189, 207; n = 2 ** Z
mos = np.zeros(((Y1 - Y0 + 1) * 256, (X1 - X0 + 1) * 256), f32)
for x in range(X0, X1 + 1):
    for y in range(Y0, Y1 + 1):
        a = np.asarray(Image.open(f'{tiles}/{Z}_{x}_{y}.png').convert('RGB')).astype(f32)
        mos[(y - Y0) * 256:(y - Y0 + 1) * 256, (x - X0) * 256:(x - X0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
def dem(la, lo, m=mos):
    tx = (lo + 180) / 360 * n * 256 - X0 * 256 - .5; ty = (1 - np.arcsinh(np.tan(np.radians(la))) / math.pi) / 2 * n * 256 - Y0 * 256 - .5
    gx, gy = np.meshgrid(tx.astype(f32), ty.astype(f32)); return cv2.remap(m, gx, gy, cv2.INTER_CUBIC)
lon = (FX + (np.arange(TW) + .5) * PX) / KX - 119.4; lat = 37.2 - (FZ + (np.arange(TH) + .5) * PX) / KY
elev = dem(lat, lon); LON, LAT = np.meshgrid(lon.astype(f32), lat.astype(f32))
old = np.asarray(Image.open(f'{cali}/land-coast-dec22.webp').convert('RGBA')); A = old[..., 3].copy()

# ---- land cover
crop2 = np.load(cache + '/crops2023-frame2x.npy')
WATER = np.isin(crop2, (83, 111)); inl = np.zeros(256, bool)
frac = lambda *c: half(np.isin(crop2, c))
bare = np.zeros((TH, TW), f32)                                   # ESA WorldCover, about 300 m: how sparse the plants are
for a in (30, 33, 36, 39, 42):
    for o in (126, 123, 120, 117):
        p = f'{cache}/coverstate-N{a}W{o}.npy'
        if not os.path.exists(p): continue
        c = np.load(p); h, w = c.shape; c = np.isin(c, (60,)).astype(f32)
        ix = ((lon + o) / 3 * w).astype(int); iy = ((a + 3 - lat) / 3 * h).astype(int); X = (ix >= 0) & (ix < w); Y = (iy >= 0) & (iy < h)
        if X.any() and Y.any(): bare[np.ix_(Y, X)] = c[np.ix_(iy[Y], ix[X])]
log('loaded')

# ---- the Channel Islands: shore from the same land cover, cut per pixel like the mainland's
polys = [np.array(p[0]) for p in json.load(open(cache + '/state-boundary-census.json'))['features'][0]['geometry']['coordinates']]
polys = sorted(polys, key=len)[:-1]; polys = [p for p in polys if p[:, 1].max() < 34.5]
isl = np.zeros((TH, TW), np.uint8)
pix = lambda q: np.stack([((q[:, 0] + 119.4) * KX - FX) / PX - .5, ((37.2 - q[:, 1]) * KY - FZ) / PX - .5], 1)
for p in polys: cv2.fillPoly(isl, [np.round(pix(p) * 16).astype(np.int32)], 255, cv2.LINE_8, 4)
isl = cv2.dilate(isl, np.ones((9, 9), np.uint8)) > 0
ys, xs = np.where(isl); sy, sx = slice(ys.min() - 4, ys.max() + 5), slice(xs.min() - 4, xs.max() + 5)
dry2 = (~WATER & (crop2 > 0))[sy.start * 2:sy.stop * 2, sx.start * 2:sx.stop * 2].astype(f32)
ll, k = ndi.label(dry2 > 0); dry2 *= (np.bincount(ll.ravel()) > 40)[ll]
ia = cv2.resize(blur(dry2, 1.1), None, fx=.5, fy=.5, interpolation=cv2.INTER_AREA); ia = np.clip((ia - .5) * 1.7 + .5, 0, 1) * isl[sy, sx]
A[sy, sx] = np.maximum(A[sy, sx], np.round(ia * 255).astype(np.uint8)); ISL = np.zeros((TH, TW), bool); ISL[sy, sx] = ia > .5
log('islands km2', ISL.sum() * PX * PX)

# ---- colours
land = A > 127
C = {1: '#a8aa58', 2: '#cbc391', 3: '#9ab96c', 24: '#d2bd78', 21: '#d2bd78', 23: '#cdb873', 27: '#cdb873', 28: '#c2b872', 36: '#83a955', 37: '#b1b56c', 54: '#b89a6c',
     61: '#c8b489', 69: '#96a062', 72: '#66854c', 212: '#66854c', 75: '#7f9757', 76: '#6f8c50', 204: '#91a068', 71: '#7f9757', 74: '#7f9757', 211: '#8c9a6a', 33: '#c4b070', 6: '#c9a95e',
     225: '#a3ae60', 226: '#a9b066', 236: '#b3b468', 237: '#b3b468', 59: '#98b060', 41: '#7fa25a', 53: '#8cab5e', 190: '#7e9a6e', 195: '#8fa57c', 87: '#8fa57c'}
lut = np.tile(hx('#9bab62'), (256, 1))
for c, h in C.items(): lut[c] = hx(h)
NAT = {'tree': (141, 142, 143, 63), 'shrub': (152, 64), 'grass': (176, 62), 'bare': (131, 65, 88), 'ice': (112,), 'd1': (121,), 'd2': (122,), 'd3': (123,), 'd4': (124, 82), 'water': (83, 111, 92), 'none': (0, 81)}
F = {k: frac(*v) for k, v in NAT.items()}
iscrop = ~np.isin(crop2, sum(NAT.values(), ()))
crop = half(iscrop); ccol = np.stack([half(lut[:, i][crop2] * iscrop) for i in range(3)], -1)        # each field in its own crop's colour
log('fields', crop.mean())
# the desert starts at the crest of the mountains that keep the rain off it: Tehachapis, San Gabriels, San Jacintos, the Sierra's east foot
DL = np.array([(32.4, -116.12), (33.0, -116.42), (33.4, -116.52), (33.8, -116.62), (33.95, -116.80), (34.05, -116.72), (34.22, -116.70), (34.32, -117.15), (34.42, -117.75), (34.55, -118.25), (34.72, -118.72), (34.85, -118.72),
               (35.02, -118.42), (35.4, -118.02), (36.0, -117.97), (36.6, -118.08), (37.1, -118.22), (37.6, -118.35), (38.2, -118.6)])
edge = np.interp(lat, DL[:, 0], DL[:, 1]).astype(f32)[:, None] + .035 * noise(9)
desert = sm(-.07, .11, LON - edge) * sm(38.0, 36.9, LAT) * (1 - .8 * sm(1500, 2300, elev)); desert = np.maximum(desert, .35 * sm(-120.9, -120.2, LON) * sm(40.2, 40.8, LAT) * bare)
wetcoast = sm(38.0, 40.6, LAT) * sm(-121.8, -123.2, LON)
e1, e2, e3 = blur(elev, 1.0), blur(elev, 3), blur(elev, 11); gy, gx = np.gradient(e1, PX * 1000); slope = np.hypot(gx, gy)
v = lambda s: s[..., None]; lerp = lambda a, b, t: a + (b - a) * v(np.clip(t, 0, 1))
n1, n2, n3 = noise(26), noise(7), noise(1.6)
tree = lerp(hx('#69855a'), hx('#53734f'), wetcoast * .8 + .22 * n2); tree = lerp(tree, hx('#7f9468'), sm(2300, 3100, elev) * .7 + .10 * n3)
grass = lerp(hx('#c8bb86'), hx('#a9ad6c'), wetcoast * .8 + sm(500, 1400, elev) * .35 + .16 * n2)
shrub = lerp(hx('#989a64'), hx('#a9a077'), .3 * n2 + sm(1200, 2000, elev) * .5)
# the deserts: pale sand on the flats, russet and umber on the ranges, white where a dry lake lies
sand = lerp(hx('#d5bf94'), hx('#c9ab7c'), .45 + .35 * n1 + .22 * n2); rock = lerp(hx('#ae8b68'), hx('#8f7663'), .4 + .45 * n1)
dsoil = lerp(sand, rock, sm(.045, .24, blur(slope, 1.5)))
shrub = lerp(shrub, dsoil, desert); grass = lerp(grass, dsoil * .97 + 6, desert * .8)
flat = sm(.012, .004, blur(slope, 2)); barec = lerp(lerp(hx('#cbb893'), hx('#c9c4b8'), sm(1900, 2700, elev)), lerp(dsoil, hx('#eae0cb'), flat), desert)
# towns: pale stone, brighter toward the middle; a lone farm road stays a faint line
dev2 = np.isin(crop2, (121, 122, 123, 124)); core2 = np.isin(crop2, (122, 123, 124)); town = np.clip(blur(half(core2), 3.2) * 1.9 - .12, 0, 1)
rural = lerp(np.broadcast_to(hx('#b3ae7e'), (TH, TW, 3)), dsoil, desert)
yard = lerp(rural, np.broadcast_to(hx('#a3ab7c'), (TH, TW, 3)), town)
d2, d3, d4 = (lerp(rural * .4 + hx(c) * .6, np.broadcast_to(hx(c), (TH, TW, 3)), town) for c in ('#c8bca4', '#d9cdb7', '#eae0cd'))
if True:
    hood = noise(5); d2 = lerp(d2, hx('#a9b08a'), .28 * sm(.2, 1.6, hood)); d3 = lerp(d3, hx('#d3b79c'), .45 * sm(.2, 1.6, -hood))
col = ccol.copy(); w = crop.copy()
for k, c in (('tree', tree), ('shrub', shrub), ('grass', grass), ('bare', barec), ('ice', hx('#f4f5f5')), ('d1', yard), ('d2', d2), ('d3', d3), ('d4', d4)):
    col += c * v(F[k]); w += F[k]
near = ndi.distance_transform_edt(w < .25, return_distances=False, return_indices=True); col /= v(np.maximum(w, .02)); fill = w < .25; col[fill] = col[near[0], near[1]][fill]
# fine grain is calmed a little, field and town shapes stay
soft = np.stack([blur(col[..., i], .75) for i in range(3)], -1); wide = np.stack([blur(col[..., i], 5) for i in range(3)], -1)
col = soft + (wide - soft) * v(.16 * crop + .10 * (1 - crop)); log('painted')

# ---- relief: a north-west light on every ridge, darker folds, snow on the high Sierra and Shasta
def shade(e, z):
    gy, gx = np.gradient(e, PX * 1000); gx, gy = gx * z, gy * z; q = np.sqrt(1 + gx * gx + gy * gy); L = np.array([-.55, -.60, .58]); L /= np.linalg.norm(L)
    return ((-gx * L[0] - gy * L[1] + L[2]) / q - L[2]).astype(f32)
hs = .62 * shade(e1, 3.2) + .5 * shade(e2, 4.0); fold = np.clip((blur(elev, 2.0) - blur(elev, 8)) / 90, -1, 1)
snow = sm(3150, 3750, e1 + 130 * n3 + 260 * np.clip(-fold, 0, 1)) * sm(35.8, 36.3, LAT) * sm(.95, .45, slope); snow = np.maximum(snow, sm(2750, 3300, elev) * (LAT > 40.5))
col = lerp(col, hx('#c6c1b8'), sm(2700, 3250, e1) * sm(.2, .5, slope) * (1 - desert) * .55); col = lerp(col, hx('#ecedeb'), snow * .85)
col *= v(1 + np.clip(hs, -.55, .5) * .50 + .11 * fold); col *= v(1 + .018 * n2 + .012 * n3)
warm = np.clip(hs, -.4, .4); col += v(warm) * np.array([9, 4, -9], f32)
col = lerp(col, v(col @ np.array([.30, .58, .12], f32)), np.full((TH, TW), .15, f32)); col = lerp(col, col * 1.12 + 8, blur(isl, 1))      # calm; the small islands a touch lighter so they read

# ---- water: lakes and reservoirs from the land cover, the Salton Sea included; rivers from OpenStreetMap
lab, k = ndi.label(WATER); size = np.bincount(lab.ravel()); sea = lab[TH, 10]; ok = size > 14; ok[[0, sea]] = False
seaside = half(lab == sea) > .02; lake = np.clip(half(blur(ok[lab], .8)) * 1.35 - .12, 0, 1); del lab
inside = cv2.distanceTransform((A > 127).astype(np.uint8), cv2.DIST_L2, 5); lake *= sm(3, 6, inside)
dl = cv2.distanceTransform((lake > .5).astype(np.uint8), cv2.DIST_L2, 5) * PX
lakec = lerp(np.broadcast_to(np.array([112, 170, 182], f32) * .93, (TH, TW, 3)), np.array([44, 98, 136], f32), sm(0, 3.2, dl))
MAJOR = ('Sacramento River', 'San Joaquin River', 'Feather River', 'American River', 'Kings River', 'Kern River', 'Tuolumne River', 'Merced River', 'Stanislaus River', 'Colorado River', 'Klamath River', 'Salinas River', 'Pit River', 'Eel River', 'Trinity River', 'Mokelumne River', 'Yuba River', 'Russian River')
mj, mn = np.zeros((TH * 2, TW * 2), np.uint8), np.zeros((TH * 2, TW * 2), np.uint8)
for e in json.load(open(cache + '/rivers-state.json', encoding='utf-8'))['elements']:
    t = e.get('tags', {}); g = e.get('geometry')
    if not g or t.get('tunnel') == 'yes': continue
    a = pix(np.array([(q['lon'], q['lat']) for q in g])) * 2 + .5; big = t.get('name') in MAJOR
    if t.get('intermittent') == 'yes' and not big: continue
    cv2.polylines(mj if big else mn, [np.round(a * 16).astype(np.int32)], False, 255, 2 if big else 1, cv2.LINE_AA, 4)
for g in ([(1288, 2090), (1318, 2098), (1347, 2116)], [(1582, 2448), (1596, 2428), (1620, 2418)]):      # two short gaps the map data leaves in the San Joaquin and the Kings
    cv2.polylines(mj, [np.round(np.array(g) * 32.).astype(np.int32)], False, 255, 2, cv2.LINE_AA, 4)
mj, mn = half(mj) / 255, half(mn) / 255; low = sm(700, 250, e2)
bank = np.clip(blur(mj, 2.2) * 2.2, 0, 1) * low * (1 - town); col = lerp(col, hx('#6f8d57') * (1 - .1 * v(desert)), bank * .42)
col = lerp(col, hx('#6d9aa2'), mn * (.25 + .35 * low)); col = lerp(col, hx('#4f8ba0'), np.clip(mj * 1.35, 0, 1) * (.25 + .62 * low))
col = lerp(col, lakec, lake)
# a thin pale beach along the sea
beach = sm(2.6, .4, inside) * (seaside | (blur(seaside, 2) > .05)); col = lerp(col, hx('#e4d8b9'), beach * .5)
# Lake Tahoe exactly as it was
tah = ((LAT > 38.88) & (LAT < 39.3) & (LON > -120.2) & (LON < -119.85)).astype(f32); o3 = old[..., :3].astype(f32)
lk = tah * ((o3[..., 2] > o3[..., 0] + 18) & (A > 0)); lk = ndi.binary_dilation(ndi.binary_opening(lk > 0, iterations=2), iterations=3); col = lerp(col, o3, np.maximum(lk, blur(lk, .8) * .9))
# hidden colour past the shore follows the nearest land, so the wide blends and mipmaps never pick up a fringe
idx = ndi.distance_transform_edt(A < 60, return_distances=False, return_indices=True); far = np.stack([cv2.resize(cv2.resize(col[idx[0], idx[1], i], (TW // 16, TH // 16), interpolation=cv2.INTER_AREA), (TW, TH)) for i in range(3)], -1)
col = np.where(v(A < 60), np.where(v(cv2.distanceTransform((A < 60).astype(np.uint8), cv2.DIST_L2, 3) < 4), col[idx[0], idx[1]], far), col)
out = np.dstack([np.clip(col, 0, 255), A]).round().astype(np.uint8)
Image.fromarray(out, 'RGBA').save(f'{cali}/land-coast-dec22b.webp', quality=Q, method=5, exact=True)
back = np.asarray(Image.open(f'{cali}/land-coast-dec22b.webp'))[..., 3]
log('picture MB', os.path.getsize(f'{cali}/land-coast-dec22b.webp') / 1e6, 'alpha same away from the islands', bool((back[~isl] == old[..., 3][~isl]).all()))

# ---- heights: the islands join the grid with two cells of sea-level shelf round them (the picture cuts the real shore out of it)
H = np.fromfile(f'{cali}/height.bin', '<i2').reshape(618, 541).copy(); S = 1.75
glon = (FX + np.arange(541) * S) / KX - 119.4; glat = 37.2 - (FZ + np.arange(618) * S) / KY; g = dem(glat, glon, blur(mos, 1.6))
im = cv2.remap(ISL.astype(f32), *np.meshgrid((np.arange(541) * S / PX - .5).astype(f32), (np.arange(618) * S / PX - .5).astype(f32)), cv2.INTER_LINEAR)
big = cv2.dilate(ISL.astype(np.uint8), np.ones((29, 29), np.uint8)); shelf = cv2.remap(big.astype(f32), *np.meshgrid((np.arange(541) * S / PX - .5).astype(f32), (np.arange(618) * S / PX - .5).astype(f32)), cv2.INTER_LINEAR) > .2
new = shelf & (H == -32768); H[new] = np.where(im[new] > .3, np.maximum(4, g[new]), np.clip(g[new], 0, 30)).round().astype(np.int16)
ll, k = ndi.label(H == -32768); sz = np.bincount(ll.ravel()); H[(sz < 400)[ll] & (H == -32768) & (glat[:, None] < 34.4) & (glon[None] < -118)] = 0      # no pockets shut off from the sea between islands
# the Salton Sea is in the picture now, so its bed sits just above the level at which the page paints its own water there
box = (glat[:, None] > 32.9) & (glat[:, None] < 33.7) & (glon[None] > -117.05); m = box & (H != -32768) & (H < -66); H[m] = -66
H.astype('<i2').tofile(f'{cali}/height-dec22b.bin'); log('new cells', new.sum(), 'island top m', H[new].max(), 'salton cells', m.sum())
