"""Paint the Northern California ground sheet (Bay Area, Delta, Sacramento) from the cached public data.
   python -I bake.py <cache> <out folder> [scale | sac | blocks | south]     needs numpy, scipy, opencv, pillow
   Writes day.webp, night.webp (street lights), their phone sizes, height.bin.gz (int16 steps of meta.q metres, row deltas), meta.json.
   crop=S,N,W,E: only the day paint of that box at full size, as crop.png, for trying colours (its left edge must be open sea)
   south: the strip around Monterey Bay under the main sheet's lower edge, same brush and pixel size, as south-*.* (needs fetch.py dem|osm south)."""
import sys, os, json, math, glob, gzip, time
import numpy as np, cv2
from scipy import ndimage as ndi
from PIL import Image
cache, out = sys.argv[1], sys.argv[2]; SAC = 'sac' in sys.argv; BLK = 'blocks' in sys.argv; SOU = 'south' in sys.argv; CROP = next((a[5:] for a in sys.argv if a.startswith('crop=')), None); SC = float(sys.argv[3]) if len(sys.argv) > 3 and not SAC and not BLK and not SOU and not CROP else 1
os.makedirs(out, exist_ok=True); t0 = time.time(); log = lambda *a: print(f'{time.time()-t0:5.1f}s', *a, flush=True)
S, N, W, E = (38.435, 38.715, -121.69, -121.285) if SAC else (36.64, 37.22, -122.50, -121.15) if SOU else (36.95, 38.90, -123.20, -120.90)
if CROP: S, N, W, E = map(float, CROP.split(','))
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57          # the page's own world frame, 1 unit = 1 km
X0, X1, Z0, Z1 = (W + 119.4) * KX, (E + 119.4) * KX, (37.2 - N) * KY, (37.2 - S) * KY
TW = 4096 if SAC else round((E - W) / 2.30 * 4096) if SOU or CROP else int(4096 * SC); PX = (X1 - X0) / TW; TH = round((Z1 - Z0) / PX); SH = (TH, TW); km = lambda k: k / PX
lon = (X0 + (np.arange(TW) + .5) * PX) / KX - 119.4; lat = 37.2 - (Z0 + (np.arange(TH) + .5) * PX) / KY
if SAC: SC = 0.050 / PX                                          # brush sizes below are for a 50 m pixel
RW = 1.0 if not SAC else .30                                    # road widths: real ones, not the wide-view ones
cv2.setNumThreads(2); f32 = np.float32; blur = lambda a, s: cv2.GaussianBlur(a.astype(f32), (0, 0), s) if s > .2 else a.astype(f32)
sm = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)).astype(f32)
def hx(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], f32)
rng = np.random.default_rng(7)

# ---- height
n11 = 2 ** 11; fs = [tuple(map(int, os.path.basename(p)[:-4].split('_'))) for p in glob.glob(cache + '/dem11/*.png')]
ax, ay = min(f[0] for f in fs), min(f[1] for f in fs); bx, by = max(f[0] for f in fs), max(f[1] for f in fs)
mos = np.zeros(((by - ay + 1) * 256, (bx - ax + 1) * 256), f32)
for x, y in fs:
    a = np.asarray(Image.open(f'{cache}/dem11/{x}_{y}.png').convert('RGB')).astype(f32)
    mos[(y - ay) * 256:(y - ay + 1) * 256, (x - ax) * 256:(x - ax + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
if SOU: mos = np.maximum(mos, -300)                             # a few broken sea-floor samples in the source
def dem(la, lo):
    tx = (lo + 180) / 360 * n11 * 256 - ax * 256 - .5; ty = (1 - np.arcsinh(np.tan(np.radians(la))) / math.pi) / 2 * n11 * 256 - ay * 256 - .5
    gx, gy = np.meshgrid(tx.astype(f32), ty.astype(f32)); return cv2.remap(mos, gx, gy, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
elev = dem(lat, lon); log('dem', elev.min(), elev.max())

# ---- land cover -> class weights
cov = np.full(SH, 0, np.uint8)
for name, lw in (('N36W126', -126), ('N36W123', -123)):
    a = np.load(f'{cache}/cover-{name}.npy'); h, w = a.shape
    ix = ((lon - lw) / 3 * w).astype(int); ok = (ix >= 0) & (ix < w); iy = np.clip(((39 - lat) / 3 * h).astype(int), 0, h - 1)
    cov[:, ok] = a[np.ix_(iy, ix[ok])]
wet = ((cov == 80) | (cov == 0)).astype(f32)

# ---- OpenStreetMap
def load(nm):
    seen = set()
    for p in sorted(glob.glob(f'{cache}/osm/{nm}-*.json')):
        for e in json.load(open(p, encoding='utf-8'))['elements']:
            k = (e['type'], e['id'])
            if k not in seen: seen.add(k); yield e
def xy(g, s=1.0):
    a = np.array([(q['lon'], q['lat']) for q in g if q], np.float64)
    return np.stack([((a[:, 0] + 119.4) * KX - X0) / PX * s, ((37.2 - a[:, 1]) * KY - Z0) / PX * s], 1)
F = 4; SS = 2                                                   # sub-pixel bits; roads are drawn at twice the size
roads = {k: [] for k in ('motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'minor', 'link', 'rail')}
for e in list(load('main')) + list(load('minor')) + (list(load('minorsac')) if SAC else list(load('southmain')) + list(load('southminor')) if SOU else []):
    t, g = e.get('tags', {}), e.get('geometry')
    if not g or t.get('tunnel') == 'yes': continue
    h = t.get('highway', ''); k = 'rail' if t.get('railway') else 'link' if h.endswith('_link') else h if h in roads else 'minor'
    a = xy(g)
    if a[:, 0].max() > -9 and a[:, 0].min() < TW + 9 and a[:, 1].max() > -9 and a[:, 1].min() < TH + 9: roads[k].append(a)
log('roads', {k: len(v) for k, v in roads.items()})
polys = {k: [] for k in ('park', 'golf', 'salt', 'ind', 'river', 'water', 'cem', 'aero', 'shop')}; rivers = []
for e in list(load('land')) + list(load('landsw')) + (list(load('southland')) if SOU else []):
    t = e.get('tags', {})
    k = ('golf' if t.get('leisure') == 'golf_course' else 'park' if t.get('leisure') else 'salt' if t.get('landuse') == 'salt_pond' or t.get('water') == 'salt_pond' else 'cem' if t.get('landuse') == 'cemetery'
         else 'ind' if t.get('landuse') else 'water' if t.get('natural') == 'water' else 'aero' if t.get('aeroway') else None)
    if t.get('waterway') == 'river' and e.get('geometry'): rivers.append(xy(e['geometry'])); continue
    if t.get('intermittent') == 'yes' or k is None: continue
    if e['type'] == 'way' and e.get('geometry'):
        polys[k].append([xy(e['geometry'])])
        if t.get('landuse') in ('commercial', 'retail'): polys['shop'].append(polys[k][-1])
    elif e['type'] == 'relation':
        # closed member ways only; WorldCover already carries the big open water
        r = [xy(m['geometry']) for m in e.get('members', []) if m.get('geometry') and m['geometry'][0] == m['geometry'][-1]]
        if r: polys[k].append(r)
def fill(k):
    m = np.zeros((TH, TW), np.uint8)
    for r in polys[k]: cv2.fillPoly(m, [np.round(a * 16).astype(np.int32) for a in r], 255, cv2.LINE_AA, F)
    return m.astype(f32) / 255
def lines(ks, w, ss=SS):
    m = np.zeros((TH * ss, TW * ss), np.uint8)
    for k in ks:
        L = [np.round(a * 16 * ss).astype(np.int32) for a in (roads[k] if isinstance(k, str) else k)]
        if L: cv2.polylines(m, L, False, 255, max(1, round(w * ss * SC * RW)), cv2.LINE_AA, F)
    return cv2.resize(m, (TW, TH), interpolation=cv2.INTER_AREA).astype(f32) / 255

# ---- water: one smooth shore, shaded by distance from it
wmask = np.maximum(sm(.38, .62, blur(wet, 1.15 * SC)), fill('water'))
wmask = np.maximum(wmask, lines([rivers], 1.2) * (elev < 60))
if SAC:                                                          # close up: the mapped shore itself (sac-public-data's 40 m distance grid), so the banks are sharp and sac_ways.py's bank line fits them
    G = json.load(open(out + '/../sac-public-data/map.json', encoding='utf8'))['meta']['grid']; n = G['nx'] * G['ny']
    g = np.frombuffer(open(out + '/../sac-public-data/terrain.bin', 'rb').read(), np.int8, n, n * 2).reshape(G['ny'], G['nx']).astype(f32)
    gx = ((lon + 121.49) * 111.32 * math.cos(math.radians(38.575)) - G['x0']) / G['cell']; gy = ((lat - 38.575) * KY - G['y0']) / G['cell']
    mx, my = np.meshgrid(gx.astype(f32), gy.astype(f32)); fine = blur(cv2.remap(g, mx, my, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE), .8)
    ins = sm(0, 12, np.minimum(np.minimum(mx, G['nx'] - 1 - mx), np.minimum(my, G['ny'] - 1 - my))); wmask += (sm(.8, -.8, fine) - wmask) * ins
lab, nl = ndi.label(wmask > .5); sz = np.bincount(lab.ravel()); big = sz >= km(.10 if SAC else .45) ** 2; big[0] = False
wmask *= blur(big[lab], 1) > .02
# sea rocks such as the Farallones keep a thin shore, not a wide pale halo
ll, nn = ndi.label(wmask <= .5); rock = np.bincount(ll.ravel()) < km(2.5) ** 2; rock[0] = False; rock = rock[ll]
dist = lambda m: cv2.distanceTransform(m.astype(np.uint8), cv2.DIST_L2, 5) * PX
dsh = dist((wmask > .5) | rock); near = dist(wmask > .5); dsh = np.where(near < .6, near, dsh)
LON, LAT = np.meshgrid(lon.astype(f32), lat.astype(f32))
seaL = (lab == lab[int(TH * .75), 4]) & (not SAC); d = dsh
ocean = sm(0, 5, (-122.53 - .26 * np.clip(37.72 - LAT, 0, 1.2) * -1 - LON) * KX) * seaL     # west of the Golden Gate
cs, cm, cd, co = hx('#98c6c0'), hx('#62a3ae'), hx('#46849b'), hx('#336488')
if SAC: cs, cm, cd = hx('#5f909a'), hx('#4a7f93'), hx('#3c6f88')     # a river has no pale beach shelf
if SAC: d = d * 16                                              # rivers get the same deep middle as the bays
wcol = cs + (cm - cs) * sm(0, .75, d)[..., None]; wcol += (cd - wcol) * sm(.6, 4.2, d)[..., None]
wcol += (co - wcol) * (sm(2, 26, d) * ocean)[..., None]
noise = lambda s: (lambda a: (a - a.mean()) / a.std())(cv2.resize(blur(rng.standard_normal((max(8, int(TH / s * 3)), max(8, int(TW / s * 3)))), 1.5), (TW, TH), interpolation=cv2.INTER_CUBIC))
wcol *= (1 + .022 * noise(km(3)) + .012 * noise(km(.7)))[..., None]
salt = fill('salt'); sid = np.zeros(SH, np.int32)
pal = [hx(c) for c in ('#b9836f', '#c7a67f', '#8fb7a8', '#a9b98d', '#c9b9a0', '#9a7f86')]
for i, r in enumerate(polys['salt']): cv2.fillPoly(sid, [np.round(a).astype(np.int32) for a in r], i + 1)
scol = np.array([[0, 0, 0]] + [pal[(i * 7) % 6] for i in range(len(polys['salt']))], f32)[sid]
log('water', wmask.mean(), 'salt', len(polys['salt']))

# ---- land colours
C = {10: '#66825a', 20: '#96975f', 30: '#b9ae74', 40: '#a5ae67', 50: '#cfc5b1', 60: '#c3b28d', 70: '#ffffff', 90: '#8f9f70', 95: '#8f9f70', 100: '#a8a878'}
col = np.zeros(SH + (3,), f32); wsum = np.zeros(SH, f32)
for c, h in C.items():
    m = blur(cov == c, .85 * SC); col += m[..., None] * hx(h); wsum += m
near = ndi.distance_transform_edt(wsum < .05, return_distances=False, return_indices=True)
col = np.where((wsum < .05)[..., None], (col / np.maximum(wsum, .05)[..., None])[near[0], near[1]], col / np.maximum(wsum, .05)[..., None])
built = blur(cov == 50, 1.2 * SC); crop = blur(cov == 40, 1.0 * SC); tree = blur(cov == 10, 1.0 * SC)
if BLK:
    # one building per stretch of real street in the towns around the Bay (placement is real streets, size and height are illustrative)
    IND, COM = fill('ind') > .5, blur(fill('ind'), 3); P = []
    for kind, ks in ((0, ('minor', 'tertiary')), (1, ('secondary', 'primary'))):
        for k in ks:
            for a in roads[k]:
                seg = np.hypot(*np.diff(a, axis=0).T); L = np.r_[0, np.cumsum(seg)]
                if L[-1] < 1.2: continue
                s = np.arange(rng.random() * 1.5, L[-1], 1.7); i = np.clip(np.searchsorted(L, s) - 1, 0, len(seg) - 1); t = (np.diff(a, axis=0) / np.maximum(seg, 1e-6)[:, None])[i]
                x, y = np.interp(s, L, a[:, 0]), np.interp(s, L, a[:, 1]); sd = rng.choice([-1, 1], len(s)); off = 1.25 + .35 * kind
                P.append(np.stack([x - t[:, 1] * off * sd, y + t[:, 0] * off * sd, np.arctan2(-t[:, 1], t[:, 0]) % math.pi, np.full(len(s), kind)], 1))
    P = np.concatenate(P); P = P[rng.permutation(len(P))]; ix, iy = P[:, 0].astype(int), P[:, 1].astype(int); ok = (ix > 2) & (iy > 2) & (ix < TW - 3) & (iy < TH - 3); P, ix, iy = P[ok], ix[ok], iy[ok]
    la, lo = LAT[iy, ix], LON[iy, ix]; ok = (la > 37.05) & (la < 38.35) & (lo > -122.85) & (lo < -121.62) & (built[iy, ix] > .45) & (wmask[iy, ix] < .1) & (elev[iy, ix] < 260); P, ix, iy, la, lo = P[ok], ix[ok], iy[ok], la[ok], lo[ok]
    hub = np.zeros(len(P))
    for hla, hlo, r, k in ((37.335, -121.89, 2.2, 1), (37.805, -122.27, 1.6, .9), (37.871, -122.268, 1.2, .5), (37.56, -122.322, 1.3, .45), (37.486, -122.232, 1.2, .45), (37.446, -122.162, 1.2, .4), (37.905, -122.062, 1.2, .55), (37.977, -122.031, 1.2, .5), (37.67, -122.083, 1.2, .35), (37.55, -121.985, 1.3, .35), (37.39, -122.08, 1.3, .35), (37.368, -122.035, 1.4, .4), (37.973, -122.53, 1, .35), (38.44, -122.714, 1.3, .35), (37.40, -121.94, 2.2, .3)):
        hub = np.maximum(hub, k * np.clip(1 - np.hypot((la - hla) * KY, (lo - hlo) * KX) / r, 0, 1))
    cell = np.where(hub > .05, .10, .24) / PX; seen = set(); keep = []
    for i, (a, b, c) in enumerate(zip(P[:, 0], P[:, 1], cell)):
        q = (int(a / c), int(b / c), c > 3)
        if q not in seen: seen.add(q); keep.append(i)
    P, ix, iy, hub = P[keep], ix[keep], iy[keep], hub[keep]; n = len(P); ind = IND[iy, ix]
    h = .045 + .035 * rng.random(n) + (P[:, 3] == 1) * .03 * rng.random(n) + hub ** 1.6 * (.25 + .85 * rng.random(n)) * .75
    X = np.round(P[:, 0] * PX * 100).astype('<u2'); Z = np.round(P[:, 1] * PX * 100).astype('<u2')
    raw = X.tobytes() + Z.tobytes() + (P[:, 2] / math.pi * 255).astype('u1').tobytes() + np.clip(h * 200, 1, 255).astype('u1').tobytes() + ind.astype('u1').tobytes()
    open(out + '/bay-blocks.bin.gz', 'wb').write(gzip.compress(raw, 9, mtime=0)); log('blocks', n, 'ind', ind.sum(), 'tall', (h > .2).sum(), os.path.getsize(out + '/bay-blocks.bin.gz') / 1e6); sys.exit()
# farm fields: a quiet patchwork on the half-mile survey grid, only where WorldCover says cropland
fx = (np.arange(TW) * PX / .80).astype(int); fz = (np.arange(TH) * PX / .40).astype(int)
FX, FZ = np.meshgrid(fx, fz); tab = rng.random((997,)); r1 = tab[(FX * 131 + FZ * 71) % 997]; r2 = tab[(FX * 17 + FZ * 331 + 5) % 997]
fpal = np.stack([hx(c) for c in ('#8ea257', '#a9b268', '#c4b679', '#7d9550', '#b5a56c', '#98a95f', '#d0c48c')])
fc = fpal[(r1 * 7).astype(int)] * (.95 + .1 * r2)[..., None]
col += (fc - col) * (np.clip(crop * 1.1, 0, 1) * .78)[..., None]
# hills: golden grass on the sun side of things, darker oak and redwood in the folds
lap = blur(elev, 2.2 * SC) - blur(elev, 9 * SC); fold = np.clip(-lap / 45, -1, 1)
gy, gx = np.gradient(blur(elev, 1.4 * SC), PX * 1000); slope = np.hypot(gx, gy)
col *= (1 - .20 * np.clip(fold, 0, 1) + .15 * np.clip(-fold, 0, 1) - .10 * sm(.12, .5, slope))[..., None]
col *= (1 + .030 * noise(km(6)) + .028 * noise(km(.8)))[..., None]; col += rng.normal(0, 2.2, SH + (1,)).astype(f32) * (1 + tree[..., None])
def mix(m, h, k=1.0):
    global col; m = np.clip(m * k, 0, 1)[..., None]; col = col + ((hx(h) if isinstance(h, str) else h) - col) * m      # h: one colour, or a picture of them
if not SAC:
    # towns: a warm, even stone. Single tree and grass pixels melt together, so greenery shows as larger quiet areas
    town = sm(.30, .62, blur(built, km(.22))) * (1 - np.clip(wmask, 0, 1)); soft = np.stack([blur(col[..., i], km(.30)) for i in range(3)], -1)
    col += (soft - col) * (town * .80)[..., None]; mix(town, '#cfc0a2', .42)
mix(fill('ind') * built, '#b9b4ab', .8); mix(fill('park') * sm(.0, .5, built + .25), '#7fa35c', .42 if SAC else .72); mix(fill('golf'), '#7fae62', .75); mix(fill('cem'), '#93b071', .6)
# homes: a fine roof grain inside the built-up area
gr = rng.random((TH, TW)).astype(f32); gr = blur(gr, .55 * SC); gr = (gr - gr.mean()) / gr.std()
roof = np.stack([hx(c) for c in ('#e4dccb', '#c98f72', '#a9a39a', '#d6c3a2', '#8e9aa3', '#dfd2bb')])[(rng.random(SH) * 6).astype(int)]
roof = np.stack([blur(roof[..., i], .5 * SC) for i in range(3)], -1); col += (roof - col) * (np.clip(built * 1.25 - .15, 0, 1) * (0 if SAC else 1) * (.07 + .035 * np.clip(gr, -2, 2)))[..., None]
if not SAC:
    # each neighbourhood leans to its own roofs (clay, cream, slate), only just, with street trees in broad soft patches and a trace of block shading for close views
    home = np.clip(built * 1.3 - .2, 0, 1) * (1 - fill('ind')); hood = noise(km(3.2)) + .5 * noise(km(1.1))
    mix(home * sm(.1, 1.8, hood), '#c79a76', .22); mix(home * sm(.1, 1.8, -hood), '#b3b1a4', .20)
    mix(home * sm(-.4, 1.4, .25 * noise(km(.6)) + noise(km(2.4))), '#83995f', .62)
    bl = noise(km(.22)); col *= (1 + np.clip(built, 0, 1) * .028 * np.clip(bl - np.roll(bl, (2, 2), (0, 1)), -1.6, 1.6))[..., None]
if not SAC and not SOU:
    # Bay and Delta towns, the same way and in the same colours as ../socal-ground/bake.py: the real blocks between the main streets, each one
    # tone of its own made of what really stands there (trees, shops, works), then real downtowns, parks and the ground's own light and shade.
    # rng is left alone here, so the open country, the night picture and Sacramento are painted exactly as before.
    # each edge of the area lies in open country: past Manteca, in Coyote Valley, by Healdsburg, between Vacaville and Dixon, between Lodi and Galt
    bay = sm(-121.13, -121.17, LON) * sm(37.15, 37.20, LAT) * sm(38.62, 38.56, LAT) * (1 - sm(-121.93, -121.87, LON) * sm(38.17, 38.22, LAT)); R2 = np.random.default_rng(11)
    def noise2(k): a = cv2.resize(blur(R2.standard_normal((max(8, int(TH / km(k) * 3)), max(8, int(TW / km(k) * 3)))), 1.5), (TW, TH), interpolation=cv2.INTER_CUBIC); return (a - a.mean()) / a.std()
    grid = blur(lines(['minor', 'tertiary'], 1.0, 1), km(.32)); urban = np.maximum(sm(.30, .62, blur(built, km(.22))), sm(.08, .20, grid) * sm(.08, .28, blur(built, km(.6)))) * (1 - np.clip(wmask, 0, 1)) * bay
    net = lines(['motorway', 'trunk', 'primary', 'secondary'], 1.6, 1) > .22; bk, nb = ndi.label(~net); ar = np.bincount(bk.ravel(), minlength=nb + 1) * PX * PX; small_ = ((ar > .02) & (ar < 9))[bk] & ~net
    def per(m, k):                                               # the block's own average; a big open area keeps its local value
        v = np.bincount(bk.ravel(), m.ravel(), nb + 1) / np.maximum(np.bincount(bk.ravel(), minlength=nb + 1), 1); return np.where(small_, v[bk].astype(f32), blur(m, km(k)))
    green = (cov == 10) | (cov == 20) | (cov == 30); leaf = per(green.astype(f32), .7); SH_ = fill('shop'); works = per(np.clip(fill('ind') - SH_, 0, 1), .5); shops = per(SH_, .5)
    def even_(k): v = per(noise2(k), .8); w = v[small_ & (urban > .5)]; return np.clip((v - w.mean()) / w.std(), -2, 2)
    t1, t2 = even_(1.5), even_(1.2)
    clay = hx('#c08d62') + (hx('#d9ae7f') - hx('#c08d62')) * np.clip(.5 + .44 * t1, 0, 1)[..., None]; clay += (hx('#b07b56') - clay) * (np.clip(t2 - .35, 0, 1) * .62 * sm(.14, .05, blur(slope, km(.4))))[..., None]
    clay += (hx('#8c9a58') - clay) * (sm(.20, .62, leaf) * .62)[..., None]
    clay += (hx('#e8c792') - clay) * (sm(.18, .6, shops) * .62)[..., None]
    clay += (hx('#a8967e') - clay) * (sm(.12, .55, works) * .84)[..., None]      # no roof outlines here as in the south, so works read by a cooler stone
    core = np.zeros(SH, f32)                                     # real downtowns: place, reach in km, strength
    for la, lo, r, k in ((37.7885, -122.4035, 1.7, 1), (37.7650, -122.4190, 1.3, .5), (37.8060, -122.2700, 1.5, 1), (37.8702, -122.2680, .9, .7), (37.3350, -121.8900, 1.7, 1), (37.5635, -122.3235, .9, .7), (37.4860, -122.2290, .9, .7), (37.4450, -122.1610, .8, .6),
                         (37.9040, -122.0620, 1.0, .8), (37.9770, -122.0330, .9, .7), (37.6720, -122.0840, .9, .6), (37.7250, -122.1560, .8, .6), (37.9735, -122.5290, .8, .7), (38.4400, -122.7140, 1.0, .7), (38.1020, -122.2560, .8, .6), (37.9360, -122.3480, .8, .5), (37.3900, -122.0810, .7, .5), (37.3700, -122.0360, .8, .5)):
        core = np.maximum(core, k * np.exp(-(((LAT - la) * KY) ** 2 + ((LON - lo) * KX) ** 2) / r ** 2))
    clay += (hx('#9a7660') - clay) * (core * .60)[..., None]
    mix(urban, clay, .90); mix(urban * np.clip(blur(green, .9 * SC) * 1.2 - .1, 0, 1), '#82934f', .34); del clay      # real tree-lined streets and yards still show inside a block
    gr = blur(R2.random(SH), .7 * SC); gr = np.clip((gr - gr.mean()) / gr.std(), -2, 2); col *= (1 + .055 * gr * urban)[..., None]
    mix(fill('aero') * bay, '#b9b79f', .55); mix(fill('park') * bay * sm(.0, .5, blur(built, km(.3)) + .15), '#5f9340', .90)
    hy, hx2 = np.gradient(blur(elev, km(.16)), PX * 1000); hs = (hx2 * 5 * .55 + hy * 5 * .60 + .58) / np.sqrt(1 + 25 * (hx2 ** 2 + hy ** 2)) - .58
    col *= (1 + urban * np.clip(hs, -.24, .24) * .80)[..., None]
beach = np.clip(1 - cv2.distanceTransform((wmask < .5).astype(np.uint8), cv2.DIST_L2, 5) / (.32 * SC if SAC else 2.2 * SC), 0, 1)
mix(beach, '#e6d9b8', .62)
# compose land, ponds, water, roads
col += (scol - col) * (salt * .72)[..., None]; w3 = np.clip(wmask, 0, 1)[..., None]; col += (wcol - col) * w3
if SAC:
    # calmer ground so streets and roofs read, then one small roof (with its shadow) per lot along the real home streets
    b2 = np.clip(blur(built, 3) * 1.3, 0, 1); mix(b2, '#86a068', .80)
    P = []
    for a in roads['minor'] + roads['tertiary']:
        seg = np.hypot(*np.diff(a, axis=0).T); L = np.r_[0, np.cumsum(seg)]
        if L[-1] < 5: continue
        s = np.arange(2.0, L[-1] - 1.5, 2.9); x = np.interp(s, L, a[:, 0]); y = np.interp(s, L, a[:, 1])
        k = np.clip(np.searchsorted(L, s) - 1, 0, len(seg) - 1); tx, ty = (np.diff(a, axis=0) / np.maximum(seg, 1e-6)[:, None])[k].T
        for sd in (-1, 1): P.append(np.stack([x - ty * 3.1 * sd, y + tx * 3.1 * sd, tx, ty], 1))
    P = np.concatenate(P); ix, iy = P[:, 0].astype(int), P[:, 1].astype(int); ok = (ix > 3) & (iy > 3) & (ix < TW - 4) & (iy < TH - 4); P, ix, iy = P[ok], ix[ok], iy[ok]
    # inside the building file's own area every roof is a real one, in its real place; the page stands a solid house on each
    bb = open(out + '/../sac-public-data/blocks.bin', 'rb').read(); nb = len(bb) // 9; g = lambda t, o: np.frombuffer(bb, t, nb, o * nb).astype(np.float64)
    SKX, SKY = 111.32 * math.cos(math.radians(38.575)), KY; bla, blo = 38.575 + g('<i2', 2) / 1000 / SKY, -121.49 + g('<i2', 0) / 1000 / SKX; ba = g('u1', 6) / 256 * math.pi
    R = np.stack([((blo + 119.4) * KX - X0) / PX, ((37.2 - bla) * KY - Z0) / PX, np.cos(ba), -np.sin(ba), g('u1', 4) / 2000 / PX * .55, g('u1', 5) / 2000 / PX * .55, g('<u2', 7) / 10], 1)
    R = R[(R[:, 0] > 3) & (R[:, 1] > 3) & (R[:, 0] < TW - 4) & (R[:, 1] < TH - 4)]; R = R[np.maximum(wmask, lines(['motorway', 'trunk', 'link'], 1.0))[R[:, 1].astype(int), R[:, 0].astype(int)] < .5]; have = np.zeros(SH, f32); np.add.at(have, (R[:, 1].astype(int), R[:, 0].astype(int)), 1)
    have = blur(have, 9); inb = np.zeros(SH, bool); inb[int(R[:, 1].min()):int(R[:, 1].max()), int(R[:, 0].min()):int(R[:, 0].max())] = True
    ok = ~inb[iy, ix] | (have[iy, ix] < .0045); P, ix, iy = P[ok], ix[ok], iy[ok]
    street = np.maximum(lines(['minor', 'tertiary', 'secondary'], 1.6), lines(['primary', 'motorway', 'trunk', 'link'], 4)) + wmask
    ok = (street[iy, ix] < .25) & (built[iy, ix] > .3) & (rng.random(len(P)) < .9); P = P[ok]
    # streets with homes on them but no footprints in the building file: a stand-in house per lot for the page to stand up
    g3 = P[inb[P[:, 1].astype(int), P[:, 0].astype(int)]]; g3 = g3[rng.permutation(len(g3))]
    raw = np.round(g3[:, 0] * PX * 1000).astype('<u2').tobytes() + np.round(g3[:, 1] * PX * 1000).astype('<u2').tobytes() + (np.arctan2(-g3[:, 3], g3[:, 2]) % math.pi / math.pi * 255).astype('u1').tobytes()
    open(out + '/sac-lots.bin.gz', 'wb').write(gzip.compress(raw, 9, mtime=0)); log('lots', len(g3), os.path.getsize(out + '/sac-lots.bin.gz') / 1e6)
    RF = [(np.clip(hx(c), 0, 255)).tolist() for c in ('#e6dfd0', '#d8cdb9', '#c79f86', '#c2bdb2', '#a5abab', '#dccbab', '#b98a74', '#ebe5d9')]
    big = np.clip(col, 0, 255).astype(np.uint8).repeat(2, 0).repeat(2, 1); 
    # each neighbourhood keeps to its own few roof colours and its own share of street trees
    nb, nt = noise(km(1.6))[P[:, 1].astype(int), P[:, 0].astype(int)], noise(km(1.1))[P[:, 1].astype(int), P[:, 0].astype(int)]
    ks = np.where(rng.random(len(P)) < .82, np.array([[1, 5, 1], [3, 4, 3], [2, 6, 1]])[np.digitize(nb, (-.45, .45)), rng.integers(0, 3, len(P))], rng.integers(0, len(RF), len(P))); hw, hh2 = 1.05 + .35 * rng.random(len(P)), .85 + .25 * rng.random(len(P))
    t, nrm = P[:, 2:4], np.stack([-P[:, 3], P[:, 2]], 1); cen = P[:, :2]
    t = np.concatenate([t, R[:, 2:4]]); nrm = np.stack([-t[:, 1], t[:, 0]], 1); cen = np.concatenate([cen, R[:, :2]]); hw = np.r_[hw, R[:, 4]]; hh2 = np.r_[hh2, R[:, 5]]; ks = np.r_[ks, rng.choice([0, 1, 1, 3, 5, 5, 2], len(R))]; P = np.concatenate([P, np.c_[R[:, :2] + rng.normal(0, 1.6, (len(R), 2)), R[:, 2:4]]]); nt = np.r_[nt, noise(km(1.1))[R[:, 1].astype(int), R[:, 0].astype(int)]]
    quad = np.stack([cen + t * hw[:, None] * a + nrm * hh2[:, None] * b for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))], 1) * 32
    cv2.fillPoly(big, list(np.round(quad + 30).astype(np.int32)), [74, 82, 60], cv2.LINE_AA, F)
    for c in range(len(RF)): cv2.fillPoly(big, list(np.round(quad[ks == c]).astype(np.int32)), RF[c], cv2.LINE_AA, F)
    for x, y in P[rng.random(len(P)) < np.clip(.50 + .3 * nt, .10, .9), :2]:
        cv2.circle(big, (int((x + rng.normal(0, 1.1)) * 32), int((y + rng.normal(0, 1.1)) * 32)), int(16 * (1.3 + .9 * rng.random())), ([92, 122, 72], [108, 136, 80], [80, 108, 68])[int(rng.integers(3))], -1, cv2.LINE_AA, F)
    # where the page stands a solid house on every lot the painted roofs only tint the ground, or each house would show twice
    kr = .42 + .58 * sm(4.6, 7.8, np.hypot((LON + 121.4975) * KX, (LAT - 38.575) * KY)); under = col
    col = cv2.resize(big, (TW, TH), interpolation=cv2.INTER_AREA).astype(f32); col = under + (col - under) * kr[..., None]; log('roofs', len(P))
if SAC or SOU: bay = np.zeros(SH, f32)                           # in the Bay and Delta the street lines are the Southern California ones
dry = 1 - wmask; near_ = .42 + .58 * np.clip(blur(built, km(.5)) * 1.6, 0, 1); far_ = 1 - bay
def road(ks, w, h, k, bh, bk_, on=1):                            # one set of lines: width, colour, strength; then colour and strength inside the Bay
    m = lines(ks, w); mix(m * far_ * on, h, k)
    if not SAC and not SOU: mix(m * bay * on, bh, bk_)
if SAC:                                                          # real widths and real asphalt: the page lays the crisp roads (sac_ways.py) on top of these
    mm = lines(['minor'], .5); mix(mm * (1 - wmask), '#b7b1a2' if SAC else '#ded3bd', .70 if SAC else .34)
    mix(lines(['tertiary'], .8) * (1 - wmask), '#ddd6c6' if SAC else '#e6dbc3', .72 if SAC else .40); mix(lines(['secondary'], .9 if SAC else .95), '#d6d1c4' if SAC else '#f1e6cd', .84 if SAC else .62)
    mix(lines(['rail'], .5), '#6f6860', .55)
    mix(lines(['primary'], 1.0), '#b9b5aa', .95); mix(lines(['motorway', 'trunk'], 2.6), '#8f9468', .50); mix(lines(['link'], 1.2), '#8f9468', .40); mix(lines(['link'], .6), '#98958e', 1); mix(lines(['motorway', 'trunk'], 1.5), '#94918a', 1)
else:
    road(['minor'], .5, '#b7b1a2' if SAC else '#ded3bd', .70 if SAC else .34, '#ecd9b6', .24, dry)
    road(['tertiary'], .8, '#ddd6c6' if SAC else '#e6dbc3', .72 if SAC else .40, '#f0dfbc', .42, dry)
    if not SAC and not SOU: mix(lines(['secondary'], 1.7) * dry * near_ * bay, '#7a5c46', .26)
    road(['secondary'], 1.1 if SAC else .95, '#fbf5e6' if SAC else '#f1e6cd', .84 if SAC else .62, '#fbe8c2', near_ * .70)
    mix(lines(['rail'], .5), '#6f6860', .55)
    road(['primary'], 2.4, '#8f8069', .5, '#8f8069', near_ * .42); road(['primary'], 1.5 if SAC else 1.3, '#fff3d3' if SAC else '#f8e4b6', .95 if SAC else .85, '#ffe9b8', near_ * .90)
    mix(lines(['link'], .6), '#f0cf90', .7); mix(lines(['motorway', 'trunk'], 4.4), '#6b563b', .66); mix(lines(['motorway', 'trunk'], 2.8), '#ecd6a4' if SAC else '#ffcb70', 1)
if CROP: Image.fromarray(np.clip(col, 0, 255).astype(np.uint8)).save(out + '/crop.png'); sys.exit()
log('painted')
# alpha: 255 on land and in the bays; over the open sea it carries how far out it is, for the wide views
alpha = 255 - (127 * sm(.5, 13, blur(d, km(.6))) * (seaL if SOU else sm(.15, .75, ocean)) * (wmask > .5))
day = np.dstack([np.clip(col, 0, 255), alpha]).astype(np.uint8)

# ---- night: one lamp at a time, along the real streets
nl = np.zeros(SH + (3,), f32)
town = np.clip(blur(built, km(.45)) * 2.2, 0, 1)                 # country roads stay dark, streets in town are lit
def lamps(ks, step, amp, c, base=.05, j=.12):
    P = []
    for k in ks:
        for a in roads[k]:
            seg = np.hypot(*np.diff(a, axis=0).T); L = np.r_[0, np.cumsum(seg)]; 
            if L[-1] < .2: continue
            s = np.arange(rng.random() * step, L[-1], step); P.append(np.stack([np.interp(s, L, a[:, 0]), np.interp(s, L, a[:, 1])], 1))
    if not P: return
    P = np.concatenate(P) + rng.normal(0, .3 if SAC else j, (sum(map(len, P)), 2)); ix, iy = P[:, 0].astype(int), P[:, 1].astype(int)
    ok = (ix > 0) & (iy > 0) & (ix < TW - 1) & (iy < TH - 1); a = amp * (.55 + .9 * rng.random(ok.sum())); m = np.zeros(SH, f32); a *= base + (1 - base) * town[iy[ok], ix[ok]]; np.add.at(m, (iy[ok], ix[ok]), a)
    nl[...] += np.minimum(m, amp * 3.2)[..., None] * (hx(c) / 255)
u = 1 / PX / 1000
# close sheet: each lamp is a small point with its own pool of light on the street
core_k, tight_k, glow_k, cs1, ts1, gs1 = (13, 20, 26, 1.05, 3.6, 24) if SAC else (1.25, .75, .60, .55 * SC, 1.6 * SC, 9 * SC)
lamps(['minor'], 150 * u, .17 if SAC else .46, '#ffcf94'); lamps(['tertiary'], 110 * u, .50, '#ffc583'); lamps(['secondary'], 85 * u, .66 if SAC else .52, '#ffbd74')
lamps(['primary'], 65 * u, .80 if SAC else .70, '#ffb566', .14); hwy = .20 if SAC else .85                                          # close up, the freeways must not outshine downtown
lamps(['motorway', 'trunk'], 52 * u, .95 * hwy, '#ffa84f', .42); lamps(['link'], 90 * u, .6 * hwy, '#ffb060')
glow = np.stack([blur(nl[..., i], gs1) for i in range(3)], -1); tight = np.stack([blur(nl[..., i], ts1) for i in range(3)], -1); core = np.stack([blur(nl[..., i], cs1) for i in range(3)], -1)
ngt = core * core_k + tight * tight_k + glow * glow_k; ngt = 1 - np.exp(-ngt * 1.25)
if SAC:                                                          # the light gathers downtown and thins out toward the edges
    r = np.hypot((LON + 121.493) * KX, (LAT - 38.578) * KY); ngt *= (.42 + .58 * np.exp(-(r / 3.4) ** 2))[..., None]
night = np.clip(ngt * 255, 0, 255).astype(np.uint8); log('night')

def save(a, nm, q): Image.fromarray(a).save(f'{out}/{nm}', quality=q, method=4, exact=True); log(nm, a.shape, f'{os.path.getsize(out+"/"+nm)/1e6:.2f}MB')
if SAC:
    half = lambda a: cv2.resize(a, (TW // 2, TH // 2), interpolation=cv2.INTER_AREA)
    save(day[..., :3], 'sac-day.webp', 80); save(night, 'sac-night.webp', 74); save(half(day[..., :3]), 'sac-day-phone.webp', 80); save(half(night), 'sac-night-phone.webp', 74)
    json.dump(dict(x0=X0, x1=X1, z0=Z0, z1=Z1), open(out + '/sac-meta.json', 'w')); sys.exit()
PRE = 'south-' if SOU else ''
if SC == 1:
    half = lambda a: cv2.resize(a, (TW // 2, TH // 2), interpolation=cv2.INTER_AREA)
    save(day, PRE + 'day.webp', 80); save(half(day), PRE + 'day-phone.webp', 80); save(night, PRE + 'night.webp', 74); save(half(night), PRE + 'night-phone.webp', 76)
else: Image.fromarray(day).save(out + '/day.png'); Image.fromarray(night).save(out + '/night.png')
# height: sea at zero, below-sea farmland flat and dry
HW = round(1024 * TW / 4096) if SOU else 1024; HH = round(HW * TH / TW); hlon = (X0 + np.arange(HW) / (HW - 1) * (X1 - X0)) / KX - 119.4; hlat = 37.2 - (Z0 + np.arange(HH) / (HH - 1) * (Z1 - Z0)) / KY
mos = blur(mos, 1.6); hh = np.maximum(dem(hlat, hlon), 1.5); ww = cv2.resize(wmask, (HW, HH), interpolation=cv2.INTER_AREA); hh = np.where((ww > .5) & (hh < 60), 0, hh)
hh = blur(hh, .7); lk, nk = ndi.label(ww > .3, np.ones((3, 3)))
for i in range(1, nk + 1):                                       # reservoirs lie flat at their own level instead of running up the banks
    m = lk == i; lv = np.percentile(hh[m], 12)
    if lv > 20: hh[ndi.binary_dilation(m)] = lv; ww[m] = 0
q = np.round(np.where(ww > .5, 0, hh) / 2).astype(np.int32); dl = np.diff(q, axis=1, prepend=0).astype(np.int16); open(f'{out}/{PRE}height.bin.gz', 'wb').write(gzip.compress(dl.tobytes(), 9, mtime=0))
json.dump(dict(x0=X0, x1=X1, z0=Z0, z1=Z1, hw=HW, hh=HH, q=2, tw=TW, th=TH), open(f'{out}/{PRE}meta.json', 'w')); log('height', os.path.getsize(f'{out}/{PRE}height.bin.gz') / 1e6)
