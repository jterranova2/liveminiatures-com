"""The corner of Baja California seen below San Diego in the SoCal view: real relief, land cover, town footprints and main roads, unlabelled.
   python -I bake_baja.py <ground cache> <work folder> <cali folder> [preview.png]      needs numpy, opencv, pillow
   Reads WorldCover and z11 heights from <ground cache>/socal (never writes there); fetches missing AWS Terrain Tiles and two small OpenStreetMap
   queries (main roads only, ODbL) into <work folder>. Painted by the rules of socal-ground/bake.py, then lit here by the page's own lamps
   (model.js, noon and night), because this ground is drawn flat: so it carries on the lit colour of California beside it.
   Writes baja-dec24.webp (alpha: land 1, sea 0) and baja-night-dec24.webp. The box and the squeeze are repeated in cali/surround.js."""
import sys, os, math, json, time, urllib.request, urllib.parse
import numpy as np, cv2
from PIL import Image
cache, work, cali = sys.argv[1] + '/socal', sys.argv[2], sys.argv[3]; os.makedirs(work, exist_ok=True); f32 = np.float32; cv2.setNumThreads(2); rng = np.random.default_rng(7)
UA = {'user-agent': 'miniature-map-build/0.2'}; QUIET = .82                                        # towns and roads a step below California's
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57; X0, X1, Z0, Z1 = 170.0, 400.0, 490.0, 650.0; PX = .08; W, H = round((X1 - X0) / PX), round((Z1 - Z0) / PX); SH = (H, W); km = lambda k: k / PX
OW, OH = 1536, 1088                                                                                 # the picture: twice as fine along the border and the coast as far inland
lon = (X0 + (np.arange(W) + .5) * PX) / KX - 119.4; lat = 37.2 - (Z0 + (np.arange(H) + .5) * PX) / KY; LON, LAT = np.meshgrid(lon.astype(f32), lat.astype(f32))
blur = lambda a, s: cv2.GaussianBlur(a.astype(f32), (0, 0), s) if s > .2 else a.astype(f32)
sm = lambda a, b, t: (lambda q: q * q * (3 - 2 * q))(np.clip((t - a) / (b - a), 0, 1)).astype(f32); hx = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], f32)
lin = lambda c: np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4).astype(f32); srgb = lambda c: np.where(c <= .0031308, c * 12.92, 1.055 * np.maximum(c, 1e-6) ** (1 / 2.4) - .055).astype(f32)

# ---- height: z10 everywhere, z11 along the border
def dem(z, y_last=None):
    n = 2 ** z * 256; tx = (lon + 180) / 360 * n - .5; ty = (1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n - .5
    x0, x1, y0, y1 = int(tx[0] // 256), int(tx[-1] // 256) + 1, int(ty[0] // 256), int(ty[-1] // 256) + 1
    if y_last: y1 = y_last + 1
    m = np.full(((y1 - y0) * 256, (x1 - x0) * 256), np.nan, f32)
    for x in range(x0, x1):
        for y in range(y0, y1):
            p = f'{cache}/dem11/{x}_{y}.png' if z == 11 else ''
            if not os.path.exists(p):
                if z == 11 and x > 364: continue
                p = f'{work}/{z}_{x}_{y}.png'
            if not os.path.exists(p): open(p, 'wb').write(urllib.request.urlopen(urllib.request.Request(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png', headers=UA), timeout=60).read())
            a = np.asarray(Image.open(p).convert('RGB')).astype(f32); m[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
    gx, gy = np.meshgrid((tx - x0 * 256).astype(f32), (ty - y0 * 256).astype(f32)); return cv2.remap(m, gx, gy, cv2.INTER_LINEAR if z == 11 else cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT if z == 11 else cv2.BORDER_REPLICATE, borderValue=float('nan'))
e = dem(10); deep = np.minimum(e, 0); fine = dem(11, 831); ok = np.isfinite(fine); near = np.clip(cv2.distanceTransform(cv2.copyMakeBorder(ok.astype(np.uint8), 0, 1, 0, 1, cv2.BORDER_CONSTANT, value=0), cv2.DIST_L2, 5)[:-1, :-1] / km(4), 0, 1); e += np.where(ok, fine - e, 0) * near; del fine
k, lab = cv2.connectedComponents(((e <= .5) & (LON < -116.3)).astype(np.uint8)); size = np.bincount(lab.ravel()); big = size > km(8) ** 2; big[0] = False; sea = big[lab]; del lab

# ---- land cover and roads
cov = np.zeros(SH, np.uint8)
for o_ in (120, 117):
    a = np.load(f'{cache}/cover-wide-N30W{o_}.npy', mmap_mode='r'); h, w = a.shape; ix = ((lon + o_) / 3 * w).astype(int); iy = ((33 - lat) / 3 * h).astype(int); X = (ix >= 0) & (ix < w)
    cov[:, X] = np.asarray(a[iy.min():iy.max() + 1])[np.ix_(iy - iy.min(), ix[X])]
Q = {'main': 'way["highway"~"^(motorway|trunk|primary)$"](31.3,-117.3,32.75,-114.85);', 'towns': '(way["highway"="secondary"](32.3,-117.15,32.56,-116.75);way["highway"="secondary"](32.5,-116.7,32.59,-116.55);way["highway"="secondary"](31.75,-116.75,31.95,-116.5);way["highway"="secondary"](32.5,-115.6,32.7,-115.25););'}
roads = {}
for name, q in Q.items():
    p = f'{work}/roads-{name}.json'
    if not os.path.exists(p):
        d = json.loads(urllib.request.urlopen(urllib.request.Request('https://overpass-api.de/api/interpreter', data=urllib.parse.urlencode({'data': f'[out:json][timeout:60];{q}out geom;'}).encode(), headers=UA), timeout=90).read())
        json.dump([[r['tags']['highway'], [[round(c['lon'], 5), round(c['lat'], 5)] for c in r['geometry']]] for r in d['elements']], open(p, 'w'))
    for cls, g in json.load(open(p)):
        g = np.array(g); roads.setdefault(cls, []).append(np.stack([((g[:, 0] + 119.4) * KX - X0) / PX, ((37.2 - g[:, 1]) * KY - Z0) / PX], 1))
def lines(ks, w):                                # w in km
    m = np.zeros((H * 2, W * 2), np.uint8)
    for k in ks: cv2.polylines(m, [np.round(a * 32).astype(np.int32) for a in roads[k]], False, 255, max(1, round(w * 2 / PX)), cv2.LINE_AA, 4)
    return cv2.resize(m, (W, H), interpolation=cv2.INTER_AREA).astype(f32) / 255
def noise(k):
    c = k / 3; a = blur(rng.standard_normal((int(H * PX / c) + 8, int(W * PX / c) + 8)), 1.5); a = (a - a.mean()) / a.std()
    return cv2.warpAffine(a, np.array([[PX / c, 0, 3], [0, PX / c, 3]]), (W, H), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)

# ---- paint: the same land colours as socal-ground/bake.py
east = sm(-.12, .30, blur((LON + 116.62) * 1.2, km(6)) + .03 * noise(9))
C = {10: '#5f7c53', 20: '#8b9059', 30: '#b7ab71', 40: '#9fab63', 50: '#cfc5b1', 60: '#c6b48c', 90: '#8f9f70'}; D = {20: '#b5a578', 30: '#c4b080', 60: '#cdb68a'}
col = np.zeros(SH + (3,), f32); ws = np.full(SH, 1e-3, f32); col += hx('#a79f6d') * 1e-3
for c, h in C.items():
    m = blur(cov == c, .9); p = hx(h) if c not in D else hx(h) + (hx(D[c]) - hx(h)) * east[..., None]; col += m[..., None] * p; ws += m
col /= ws[..., None]; del ws
def mix(m, h, k=1.0):
    global col; m = np.clip(m * k, 0, 1)[..., None]; col += ((hx(h) if isinstance(h, str) else h) - col) * m
built = blur(cov == 50, .9); crop = blur(cov == 40, 1.0); tree = blur(cov == 10, 1.0); lake = sm(.4, .6, blur((cov == 80) & ~sea, 1.0)) * (e > 2)
fx, fz = (np.arange(W) * PX / .8).astype(int), (np.arange(H) * PX / .4).astype(int); tab = rng.random(997); r1 = tab[(fx[None] * 131 + fz[:, None] * 71) % 997]
mix(crop, np.stack([hx(c) for c in ('#8ea257', '#a9b268', '#c4b679', '#7d9550', '#b5a56c', '#98a95f', '#d0c48c')])[(r1 * 7).astype(int)], .78); del r1
land = np.maximum(e, 0); lap = blur(land, 1.5) - blur(land, 6); fold = np.clip(-lap / 45, -1, 1); gy, gx = np.gradient(blur(land, 1), PX * 1000); slope = np.hypot(gx, gy)
col *= (1 - .22 * np.clip(fold, 0, 1) + .15 * np.clip(-fold, 0, 1) - .10 * sm(.12, .5, slope))[..., None]
wild = 1 - np.clip(built * 1.6, 0, 1); rock = east * sm(.07, .24, blur(slope, km(.25))) * wild * (1 - np.clip(tree, 0, 1)) * sm(2300, 1500, land); band = noise(11) + .5 * noise(3.4)
mix(east * wild * (1 - np.clip(crop, 0, 1)), '#cfa36e', .34); mix(rock * sm(-1.6, .6, band), '#9d6143', .60); mix(rock * sm(.1, 1.8, -band), '#7a5847', .52); mix(rock * np.clip(fold, 0, 1), '#5f4032', .40)
mix(sm(900, 1900, land) * (1 - east * .8) * wild, '#5d7650', .42); col *= (1 + .030 * noise(6) + .028 * noise(.8))[..., None]
# towns: the real footprint in California's town clay, leafier and paler parts, a fine roof grain; then the main roads
urban = np.clip(np.maximum(sm(.30, .62, blur(built, km(.22))), built * .5), 0, 1) * (1 - lake) * ~sea
clay = hx('#c08d62') + (hx('#d9ae7f') - hx('#c08d62')) * np.clip(.5 + .36 * noise(1.5), 0, 1)[..., None]; clay += (hx('#b07b56') - clay) * (np.clip(noise(1.2) - .35, 0, 1) * .35)[..., None]
clay += (hx('#8c9a58') - clay) * (sm(.20, .62, blur(np.isin(cov, (10, 20, 30)), km(.3))) * .62)[..., None]
mix(urban, clay, QUIET); del clay; mix(urban, '#ecd9b6', .26);       # the pale of its small streets, which are not drawn
gr = blur(rng.random(SH), .9); gr = np.clip((gr - gr.mean()) / gr.std(), -2, 2); col *= (1 + .04 * gr * urban)[..., None]
mix(np.clip(1 - cv2.distanceTransform((~sea).astype(np.uint8), cv2.DIST_L2, 5) * PX / .15, 0, 1), '#ecdfbd', .6); mix(lake, '#62a3ae')
calm = (.45 + .55 * np.clip(blur(built, km(.6)) * 1.8, 0, 1)) * QUIET
mix(lines(['secondary'], .06) * calm, '#fbe8c2', .62); mix(lines(['primary'], .13) * calm, '#8f8069', .40); mix(lines(['primary'], .075) * calm, '#ffe9b8', .85); mix(lines(['motorway', 'trunk'], .25) * calm, '#6b563b', .6); mix(lines(['motorway', 'trunk'], .14) * (.4 + .6 * calm), '#ffcb70', .95)

# ---- light: the page's own lamps on the page's own exaggerated relief, then its film curve
gy, gx = np.gradient(blur(np.maximum(land, 1.5), km(.13)), PX); s = .0112 * .62 * .86; N = np.dstack([-gx * s, np.ones(SH, f32), -gy * s]); N /= np.linalg.norm(N, axis=2, keepdims=True); del gx, gy
unit = lambda v: np.array(v, f32) / np.linalg.norm(v)
def lit(alb, sun, fill, hemi):                   # each lamp: (direction, colour, strength); hemi: (sky, ground, strength)
    up = (.5 + .5 * N[..., 1:2]); L = (lin(hx(hemi[1]) / 255) * (1 - up) + lin(hx(hemi[0]) / 255) * up) * hemi[2]
    for d, c, i in (sun, fill): L += np.maximum(N @ unit(d), 0)[..., None] * lin(hx(c) / 255) * i
    c = alb * L / math.pi * (1.04 / .6)
    c = c @ np.array([[.59719, .35458, .04823], [.07600, .90834, .01566], [.02840, .13383, .83777]], f32).T; c = (c * (c + .0245786) - .000090537) / (c * (.983729 * c + .4329510) + .238081)
    return np.clip(c @ np.array([[1.60475, -.53108, -.07367], [-.10208, 1.10813, -.00605], [-.00327, -.07276, 1.07602]], f32).T, 0, 1)
def rig(night): return (((-640, 400, -420), '#b4c4de', .78), ((480, 520, 400), '#86bce2', .16), ('#7186a6', '#182433', .34)) if night else (((-.12, .50, .86), '#fff0d6', 1.9), ((.08, .5, -.6), '#86bce2', .30), ('#eaf4fc', '#5a5446', 1.06))
alb = lin(np.clip(col, 0, 255) / 255); day = lit(alb, *rig(0)); moon = lit(alb * np.array([1.22, 1.12, 1.20], f32), *rig(1))

# ---- sea: as before, clean at the shore
d = np.maximum(0, -.45 * blur(deep, 10) - .55 * blur(deep, 85)); stops = [(0, '#2b7689'), (60, '#256c86'), (180, '#1f5f80'), (700, '#1a5278'), (1500, '#17476d'), (2600, '#133d60'), (3600, '#0e304f')]
water = np.stack([np.interp(np.sqrt(d), [math.sqrt(q[0]) for q in stops], [hx(q[1])[i] for q in stops]) for i in range(3)], -1).astype(f32); water += sm(3.5, 0, cv2.distanceTransform(sea.astype(np.uint8), cv2.DIST_L2, 5) * PX)[..., None] * np.array([22, 34, 30], f32)

# ---- town lights: lamps along the real main roads, small ones scattered where the town really stands; kept under San Diego's
nl = np.zeros(SH + (3,), f32); lamp = np.clip(blur(built, km(.45)) * 2.2, 0, 1) * ~sea; hub = np.zeros(SH, f32)
for la, lo, r, k in ((32.525, -117.03, 6, .75), (32.50, -116.95, 8, .5), (32.35, -117.05, 4, .35), (32.57, -116.63, 4, .35), (31.86, -116.61, 5, .5), (32.64, -115.47, 9, .6)): hub = np.maximum(hub, k * np.exp(-(((LON - lo) * KX) ** 2 + ((LAT - la) * KY) ** 2) / (r * r)))
def put(ix, iy, a, c):
    ok = (ix > 0) & (iy > 0) & (ix < W - 1) & (iy < H - 1); ix, iy, a = ix[ok], iy[ok], a[ok]; m = np.zeros(SH, f32); np.add.at(m, (iy, ix), a * (.03 + .97 * lamp[iy, ix])); nl[...] += np.minimum(m, 2.2)[..., None] * (hx(c) / 255)
for ks, step, amp, c in ((['secondary'], .085, .42, '#ffbd74'), (['primary'], .065, .55, '#ffb566'), (['motorway', 'trunk'], .052, .62, '#ffa84f')):
    P = []
    for k in ks:
        for a in roads[k]:
            L = np.r_[0, np.cumsum(np.hypot(*np.diff(a, axis=0).T))]; t = np.arange(rng.random() * km(step), L[-1], km(step)); P.append(np.stack([np.interp(t, L, a[:, 0]), np.interp(t, L, a[:, 1])], 1))
    P = np.concatenate(P); P += rng.normal(0, .15, P.shape); put(P[:, 0].astype(int), P[:, 1].astype(int), amp * (.55 + .9 * rng.random(len(P))), c)
iy, ix = np.nonzero(rng.random(SH) < urban * .20); put(ix, iy, .42 * (.4 + 1.2 * rng.random(len(ix))), '#ffcf94')
nl *= (.56 + .95 * hub)[..., None]; g = lambda s: np.stack([blur(nl[..., i], s) for i in range(3)], -1); glow = 1 - np.exp(-(g(.6) * 1.1 + g(1.5) * .6 + g(8) * .36)); del nl
moon = np.clip(moon + lin(glow) * .75, 0, 1)

# ---- squeeze and save
A = np.clip(blur(sea, km(.12)), 0, 1); out = (srgb(day) * 255); out += (water - out) * A[..., None]
q = lambda n: (lambda t: .5 * t + .5 * t * t)((np.arange(n) + .5) / n); mx, my = np.meshgrid((q(OW) * W - .5).astype(f32), (q(OH) * H - .5).astype(f32)); warp = lambda a: cv2.remap(cv2.GaussianBlur(a, (0, 0), .45), mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
u8 = lambda a: np.clip(np.round(a), 0, 255).astype(np.uint8); night = srgb(moon) * 255 * (cv2.distanceTransform(sea.astype(np.uint8), cv2.DIST_L2, 5) < km(1))[..., None]
def save(a, name, **o): p = f'{cali}/{name}'; Image.fromarray(a).save(p, method=6, **o); print(name, a.shape, os.path.getsize(p) / 1e3, 'KB')
save(np.dstack([u8(warp(out)), u8(warp(1 - A) * 255)]), 'baja-dec24.webp', quality=int(os.environ.get('Q', 50)), alpha_quality=50, exact=True); save(u8(warp(night)), 'baja-night-dec24.webp', quality=int(os.environ.get('QN', 40)))
if len(sys.argv) > 4: c = (slice(0, 1000), slice(200, 1500)); Image.fromarray(np.vstack([u8(out[c]), u8(night[c])])).save(sys.argv[4])
