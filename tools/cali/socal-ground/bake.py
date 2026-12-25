"""Paint the Southern California ground sheet (Los Angeles basin to San Diego) from the cached public data.
   python -I bake.py <cache> <out folder> core|wide|tall      needs numpy, scipy, opencv, pillow; run fetch.py dem, fetch.py cover and extract.py first
   Same method and palette as ../norcal-ground/bake.py. Two pictures painted by the same rules, so one runs into the other:
   core   the cities, Ventura to the border, about 60 m a pixel: day.webp, night.webp and phone sizes
   wide   Santa Cruz Island to the Salton Sea, Bakersfield to the border, about 125 m a pixel: wide-*.webp, and the heights for
          everything: height.bin.gz, height-phone.bin.gz (int16 steps of q metres, row deltas), meta.json
   tall   every real building of 22 m or more"""
import sys, os, json, math, glob, gzip, time
import numpy as np, cv2
from scipy import ndimage as ndi
from PIL import Image
cache, out = sys.argv[1] + '/socal', sys.argv[2]; TALL = 'tall' in sys.argv; WIDE = 'wide' in sys.argv
os.makedirs(out, exist_ok=True); t0 = time.time(); log = lambda *a: print(f'{time.time()-t0:5.1f}s', *a, flush=True); cv2.setNumThreads(2)
G = 32.33, 35.65, -120.15, -115.25; S, N, W, E = G if WIDE or TALL else (32.33, 34.70, -119.35, -116.55)
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57          # the page's own world frame, 1 unit = 1 km
X0, X1, Z0, Z1 = (W + 119.4) * KX, (E + 119.4) * KX, (37.2 - N) * KY, (37.2 - S) * KY
TW = 3584 if WIDE else 4096; PX = (X1 - X0) / TW; SC = .0606 / PX; TH = round((Z1 - Z0) / PX); SH = (TH, TW); km = lambda k: k / PX
lon = (X0 + (np.arange(TW) + .5) * PX) / KX - 119.4; lat = 37.2 - (Z0 + (np.arange(TH) + .5) * PX) / KY
f32 = np.float32; blur = lambda a, s: cv2.GaussianBlur(a.astype(f32), (0, 0), s) if s > .2 else a.astype(f32)
sm = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)).astype(f32)
def hx(h): return np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], f32)
rng = np.random.default_rng(7)
if TALL:                                                          # tall.bin.gz: every building of 22 m or more, real place, footprint box and height
    t = np.load(cache + '/osm-wide.npz')['tall']; t = t[(t[:, 5] < 345) & ((t[:, 5] < 130) | (np.hypot((t[:, 0] + 118.255) * KX, (t[:, 1] - 34.05) * KY) < 25) | (np.hypot((t[:, 0] + 117.163) * KX, (t[:, 1] - 32.717) * KY) < 12))]
    t = t[(t[:, 1] > 32.54) & (t[:, 1] < N) & (t[:, 0] > W) & (t[:, 0] < E) & (np.minimum(t[:, 2], t[:, 3]) > .008)]; t = t[np.argsort(-t[:, 5])]
    raw = np.round((t[:, 0] - W) / (E - W) * 65535).astype('<u2').tobytes() + np.round((N - t[:, 1]) / (N - S) * 65535).astype('<u2').tobytes()
    for v in (t[:, 2] * 500, t[:, 3] * 500, (t[:, 4] % math.pi) / math.pi * 255, t[:, 5] / 1.5): raw += np.clip(np.round(v), 0, 255).astype('u1').tobytes()
    open(out + '/tall.bin.gz', 'wb').write(gzip.compress(raw, 9, mtime=0)); log('tall', len(t), os.path.getsize(out + '/tall.bin.gz')); sys.exit()

# ---- height
n11 = 2 ** 11; fs = [tuple(map(int, os.path.basename(p)[:-4].split('_'))) for p in glob.glob(cache + '/dem11/*.png')]
ax, ay = min(f[0] for f in fs), min(f[1] for f in fs); bx, by = max(f[0] for f in fs), max(f[1] for f in fs)
mos = np.zeros(((by - ay + 1) * 256, (bx - ax + 1) * 256), f32)
for x, y in fs:
    a = np.asarray(Image.open(f'{cache}/dem11/{x}_{y}.png').convert('RGB')).astype(f32)
    mos[(y - ay) * 256:(y - ay + 1) * 256, (x - ax) * 256:(x - ax + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
mos[mos < -400] = 0
def dem(la, lo):
    tx = (lo + 180) / 360 * n11 * 256 - ax * 256 - .5; ty = (1 - np.arcsinh(np.tan(np.radians(la))) / math.pi) / 2 * n11 * 256 - ay * 256 - .5
    gx, gy = np.meshgrid(tx.astype(f32), ty.astype(f32)); return cv2.remap(mos, gx, gy, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
elev = dem(lat, lon); log('dem', elev.min(), elev.max(), SH)

# ---- land cover
cov = np.zeros(SH, np.uint8)
for a_, o_ in ((30, 123), (33, 123), (30, 120), (33, 120), (30, 117), (33, 117)):
    if not os.path.exists(f'{cache}/cover-wide-N{a_}W{o_}.npy'): continue
    a = np.load(f'{cache}/cover-wide-N{a_}W{o_}.npy'); h, w = a.shape; ix = ((lon + o_) / 3 * w).astype(int); iy = ((a_ + 3 - lat) / 3 * h).astype(int)
    X = (ix >= 0) & (ix < w); Y = (iy >= 0) & (iy < h)
    if X.any() and Y.any(): cov[np.ix_(Y, X)] = a[np.ix_(iy[Y], ix[X])]
wet = ((cov == 80) | (cov == 0)).astype(f32)
LON, LAT = np.meshgrid(lon.astype(f32), lat.astype(f32))
# south of the line from the beach at Border Field to the Colorado River the page draws nothing
mexico = LAT < 32.5343 + (LON + 117.1236) * (32.7187 - 32.5343) / (117.1236 - 114.7196)
nevada = LAT > 35.0018 + (-114.6336 - LON) * .7450

# ---- OpenStreetMap
Q = {**np.load(cache + '/osm-wide.npz'), **np.load(cache + '/osm-dry.npz'), **np.load(cache + '/osm-sheds.npz')}
def get(k):
    if k + '_n' not in Q: return []
    a = Q[k + '_xy']; a = np.stack([((a[:, 0] + 119.4) * KX - X0) / PX, ((37.2 - a[:, 1]) * KY - Z0) / PX], 1)
    return [q for q in np.split(a, np.cumsum(Q[k + '_n'])[:-1]) if q[:, 0].max() > -9 and q[:, 0].min() < TW + 9 and q[:, 1].max() > -9 and q[:, 1].min() < TH + 9]
F = 4; SS = 2
roads = {k: get(k) for k in ('motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'minor', 'link', 'rail', 'runway')}; log('roads', {k: len(v) for k, v in roads.items()})
def fill(*ks, least=0):                          # least: leave out anything under so many square km
    m = np.zeros(SH, np.uint8)
    for k in ks:
        for a in get(k):
            if least and cv2.contourArea((a - a[0]).astype(f32)) * PX * PX < least: continue
            cv2.fillPoly(m, [np.round(a * 16).astype(np.int32)], 255, cv2.LINE_AA, F)
    return m.astype(f32) / 255
def lines(ks, w, ss=SS):
    m = np.zeros((TH * ss, TW * ss), np.uint8)
    for k in ks:
        L = [np.round(a * 16 * ss).astype(np.int32) for a in roads[k]]
        if L: cv2.polylines(m, L, False, 255, max(1, round(w * ss * SC)), cv2.LINE_AA, F)
    return cv2.resize(m, (TW, TH), interpolation=cv2.INTER_AREA).astype(f32) / 255

# ---- water: one smooth shore, shaded by distance from it
wmask = np.maximum(sm(.38, .62, blur(wet, 1.0 * SC)), fill('water', least=.07) * (elev < 2200))      # a golf course's many small ponds would run together into a lake that is not there
lab, nl = ndi.label(wmask > .5); sz = np.bincount(lab.ravel()); big = sz >= km(.32) ** 2; big[0] = False
wmask *= blur(big[lab], 1) > .02
dist = lambda m: cv2.distanceTransform(m.astype(np.uint8), cv2.DIST_L2, 5) * PX
d = dist(wmask > .5); sea = lab == lab[int(TH * .75), 4]; ocean = sm(.8, 9, d) * sea
cs, cm, cd, co = hx('#98c6c0'), hx('#62a3ae'), hx('#46849b'), hx('#336488')
wcol = cs + (cm - cs) * sm(0, .75, d)[..., None]; wcol += (cd - wcol) * sm(.6, 4.2, d)[..., None]; wcol += (co - wcol) * (sm(2, 30, d) * ocean)[..., None]
NR = np.random.default_rng(11); GX0, GZ0, GW, GH = (G[2] + 119.4) * KX, (37.2 - G[1]) * KY, (G[3] - G[2]) * KX, (G[1] - G[0]) * KY
def noise(k):                                    # k km across; tied to the place, not the picture, so both pictures agree
    c = k / 3; a = blur(NR.standard_normal((int(GH / c) + 8, int(GW / c) + 8)).astype(f32), 1.5); a = (a - a.mean()) / a.std()
    return cv2.warpAffine(a, np.array([[PX / c, 0, (X0 - GX0) / c + 3], [0, PX / c, (Z0 - GZ0) / c + 3]]), (TW, TH), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)
wcol *= (1 + .022 * noise(5) + .010 * noise(1.2))[..., None]; log('water', wmask.mean(), 'sea', sea.mean())

# ---- land colours: chaparral hills by the coast, sand and creosote past the mountains
inland = (LON + 116.62) * 1.2                    # past the San Jacintos; and north of the San Gabriels, the Mojave
north = np.minimum((LAT - 34.42) * 1.3, (LON + 118.75 - np.maximum(0, LAT - 34.9) * 1.1) * .8) * sm(300, 800, blur(elev, km(4)))
east = sm(-.12, .30, blur(np.maximum(inland, north), km(6)) + .03 * noise(9))
C = {10: '#5f7c53', 20: '#8b9059', 30: '#b7ab71', 40: '#9fab63', 50: '#cfc5b1', 60: '#c6b48c', 70: '#ffffff', 90: '#8f9f70', 95: '#8f9f70', 100: '#a8a878'}
D = {20: '#b5a578', 30: '#c4b080', 60: '#cdb68a'}
col = np.zeros(SH + (3,), f32); wsum = np.zeros(SH, f32)
for c, h in C.items():
    m = blur(cov == c, .85 * SC); p = hx(h)[None, None] if c not in D else hx(h) + (hx(D[c]) - hx(h)) * east[..., None]
    col += m[..., None] * p; wsum += m
nr = ndi.distance_transform_edt(wsum < .05, return_distances=False, return_indices=True); base = col / np.maximum(wsum, .05)[..., None]
col = np.where((wsum < .05)[..., None], base[nr[0], nr[1]], base); del base, nr
# the Mojave's real dry lakes: bare ground that is dead level (they lie flat to a metre), and the mapped ones
m1 = blur(elev, km(.35)); lev = np.sqrt(np.maximum(blur((elev - m1) ** 2, km(.35)), 0)); gy, gx = np.gradient(m1, PX * 1000); lean = np.hypot(gx, gy); bare = blur(cov == 60, km(.25))
where = (LAT > 34.2) & (LON > -118.6); lk, nk = ndi.label((lev < .8) & (lean < .0016) & (bare > .8) & where); keep = np.bincount(lk.ravel()) * PX * PX > 2; keep[0] = False
playa = np.maximum(blur(ndi.binary_dilation(keep[lk], iterations=max(1, round(km(.2)))), km(.16)), blur(fill('dry', least=1), km(.12)) * where * (lean < .006) * (bare > .5) * (wmask < .5)); del m1, lev, lean, bare, lk
built = blur(cov == 50, 1.2 * SC); crop = blur(cov == 40, 1.0 * SC); tree = blur(cov == 10, 1.0 * SC)
fx = ((np.arange(TW) * PX + X0 - GX0) / .80).astype(int); fz = ((np.arange(TH) * PX + Z0 - GZ0) / .40).astype(int)
FX, FZ = np.meshgrid(fx, fz); tab = rng.random((997,)); r1 = tab[(FX * 131 + FZ * 71) % 997]; r2 = tab[(FX * 17 + FZ * 331 + 5) % 997]
fpal = np.stack([hx(c) for c in ('#8ea257', '#a9b268', '#c4b679', '#7d9550', '#b5a56c', '#98a95f', '#d0c48c')])
fc = fpal[(r1 * 7).astype(int)] * (.95 + .1 * r2)[..., None]; col += (fc - col) * (np.clip(crop * 1.1, 0, 1) * .78)[..., None]; del FX, FZ, r1, r2, fc
lap = blur(elev, 2.0 * SC) - blur(elev, 8 * SC); fold = np.clip(-lap / 45, -1, 1)
gy, gx = np.gradient(blur(elev, 1.3 * SC), PX * 1000); slope = np.hypot(gx, gy)
col *= (1 - .22 * np.clip(fold, 0, 1) + .15 * np.clip(-fold, 0, 1) - .10 * sm(.12, .5, slope))[..., None]
def mix(m, h, k=1.0):                            # h: one colour, or a picture of them
    global col; m = np.clip(m * k, 0, 1)[..., None]; col = col + ((hx(h) if isinstance(h, str) else h) - col) * m
wild = 1 - np.clip(built * 1.6, 0, 1)
# past the mountains the steep ground is bare rock: rust and dark desert varnish, over warmer sand on the fans below
rock = east * sm(.07, .24, blur(slope, km(.25))) * wild * (1 - np.clip(tree, 0, 1)) * sm(2300, 1500, elev) * np.maximum(sm(-118.35, -117.7, LON), LAT < 34.2); band = noise(11) + .5 * noise(3.4)
mix(east * wild * (1 - np.clip(crop, 0, 1)) * sm(.5, 0, playa), '#cfa36e', .34)
mix(rock * sm(-1.6, .6, band), '#9d6143', .60); mix(rock * sm(.1, 1.8, -band), '#7a5847', .52); mix(rock * np.clip(fold, 0, 1), '#5f4032', .40)
mix(sm(900, 1900, elev) * (1 - east * .8) * wild, '#5d7650', .42)     # pine belts on the San Gabriels, San Bernardinos and Palomar
mix(sm(2450, 2950, elev + 60 * noise(1.2)), '#cfc8b6', .55)      # bare rock on the highest tops
col *= (1 + .030 * noise(6) + .028 * noise(.8))[..., None]; col += rng.normal(0, 2.0, SH + (1,)).astype(f32) * (1 + tree[..., None])
playa = blur(playa, km(.55)); shore = noise(2.2)                  # a dry lake fades into the sand around it and is streaked, never a cut-out
mix(sm(.05, 1.0, playa + .10 * shore * (4 * playa * (1 - playa))) * (1 + .10 * shore), '#ddccab', .62); log('dry lakes', (playa > .5).sum() * PX * PX, 'sq km')
# ---- the city: districts first, then neighbourhoods, then a fine roof grain
dryland = 1 - np.clip(wmask, 0, 1); ind, com = fill('ind'), fill('com'); park = fill('park', 'golf'); res_ = fill('reserve')
town = np.clip(built * 1.3 - .15, 0, 1)
# where people live: what the satellite calls built, plus wherever the streets run close together, so leafy and canyon suburbs count too
grid = blur(lines(['minor', 'tertiary'], 1.0, 1), km(.32)); urban = np.clip(np.maximum(sm(.30, .62, blur(built, km(.22))), sm(.08, .20, grid) * sm(.08, .28, blur(built, km(.6)))), 0, 1) * (1 - np.clip(wmask, 0, 1))
town = np.maximum(town, urban * .9)
# the real blocks between the main streets, each one tone of its own, made of what really stands there
net = lines(['motorway', 'trunk', 'primary', 'secondary'], 1.6, 1) > .22; bk, nb = ndi.label(~net); ar = np.bincount(bk.ravel(), minlength=nb + 1) * PX * PX; small_ = ((ar > .02) & (ar < 9))[bk] & ~net
def per(m, k, div=None):                         # the block's own average; a big open area keeps its local value
    d_ = np.ones(SH, f32) if div is None else div
    v = np.bincount(bk.ravel(), (m * d_).ravel(), nb + 1) / np.maximum(np.bincount(bk.ravel(), d_.ravel(), nb + 1), 1e-3)
    return np.where(small_, v[bk].astype(f32), blur(m * d_, km(k)) / np.maximum(blur(d_, km(k)), .04))
green = (cov == 10) | (cov == 20) | (cov == 30); leaf = per(green.astype(f32), .7); works = per(np.clip(ind, 0, 1), .5); shops = per(np.clip(com, 0, 1), .5)
def even_(k): v = per(noise(k), .8); w = v[small_]; return np.clip((v - w.mean()) / w.std(), -2, 2)
t1, t2 = even_(1.5), even_(1.2)
clay = hx('#c08d62') + (hx('#d9ae7f') - hx('#c08d62')) * np.clip(.5 + .36 * t1, 0, 1)[..., None]; clay += (hx('#b07b56') - clay) * (np.clip(t2 - .35, 0, 1) * .62 * sm(.14, .05, blur(slope, km(.4))))[..., None]
clay += (hx('#8c9a58') - clay) * (sm(.20, .62, leaf) * .62)[..., None]
clay += (hx('#e8c792') - clay) * (sm(.18, .6, shops) * .62)[..., None]
clay += (hx('#b0906f') - clay) * (sm(.12, .55, works) * .84)[..., None]
T_ = np.load(cache + '/osm-wide.npz')['tall']; T_ = T_[(T_[:, 5] >= 40) & (T_[:, 5] < 345) & (np.minimum(T_[:, 2], T_[:, 3]) > .012)]; core = np.zeros(SH, f32); q = np.stack([((T_[:, 0] + 119.4) * KX - X0) / PX, ((37.2 - T_[:, 1]) * KY - Z0) / PX], 1).astype(int); q = q[(q[:, 0] >= 0) & (q[:, 1] >= 0) & (q[:, 0] < TW) & (q[:, 1] < TH)]
np.add.at(core, (q[:, 1], q[:, 0]), 1 / PX ** 2); core = blur(core, km(.8)); clay += (hx('#9a7660') - clay) * (sm(1, 7, core) * .60)[..., None]
keep_ = np.clip(blur(green, .9 * SC) * 1.2 - .1, 0, 1)            # real tree-lined streets and yards still show inside a block
mix(urban, clay, .90); mix(urban * keep_, '#82934f', .34); del clay
gr = blur(rng.random(SH), .7 * SC); gr = np.clip((gr - gr.mean()) / gr.std(), -2, 2); col *= (1 + .055 * gr * urban)[..., None]
mix(ind * (1 - urban) * town, '#a58c74', .5)
# big roofs, one by one: warehouses, malls, hangars. A cream roof, its own short shade, and the yard around it
S_ = [np.round(a * 32).astype(np.int32) for a in get('shed')]; m2 = np.zeros((TH * 2, TW * 2), np.uint8)
for a in S_: cv2.fillPoly(m2, [a], 255, cv2.LINE_AA, F)
shed = cv2.resize(m2, (TW, TH), interpolation=cv2.INTER_AREA).astype(f32) / 255; del m2; log('sheds', len(S_))
off = max(1, round(1.0 * SC)); mix(np.roll(shed, (off, off), (0, 1)) * (1 - shed) * dryland, '#5d4a3f', .55)
mix(shed * dryland, np.where((t2 > 1.4)[..., None], hx('#d8dcd6'), hx('#f7ead0')), .88)
mix(park * (.35 + .65 * np.clip(town * 2 + (slope < .12), 0, 1)), '#5f9340', .90); mix(fill('cem'), '#93b071', .6)
mix(np.clip(1 - cv2.distanceTransform((wmask < .5).astype(np.uint8), cv2.DIST_L2, 5) / (2.4 * SC), 0, 1) * (blur(sea, 3) > .02), '#ecdfbd', .75)
air = fill('aerodrome') * (elev < 1500); mix(air, '#b9b79f', .55)
w3 = np.clip(wmask, 0, 1)[..., None]; col += (wcol - col) * w3; dry = 1 - wmask
near_ = .42 + .58 * np.clip(blur(town, km(.5)) * 1.6, 0, 1)      # country roads stay quieter than city ones
mix(lines(['minor'], .5) * dry, '#ecd9b6', .24); mix(lines(['tertiary'], .8) * dry, '#f0dfbc', .42); mix(lines(['secondary'], 1.7) * dry * near_, '#7a5c46', .26); mix(lines(['secondary'], 1.05) * near_, '#fbe8c2', .70)
mix(lines(['rail'], .5), '#6f6860', .5); mix(lines(['runway'], 2.0) * dry * (LAT < 34.75), '#5f6365', .9)
mix(lines(['primary'], 2.2) * near_, '#8f8069', .42); mix(lines(['primary'], 1.3) * near_, '#ffe9b8', .90)
mix(lines(['link'], .6), '#f0cf90', .6); mix(lines(['motorway', 'trunk'], 4.6), '#6b563b', .66); mix(lines(['motorway', 'trunk'], 2.8), '#ffcb70', 1)
log('painted')
# alpha is a plain three-way key, so it packs small and never bands: 255 land and lakes, 170 open sea, 0 across the border
alpha = np.where((mexico & ~sea & (LON > -117.16)) | nevada, 0, np.where(sea, 170, 255)).astype(np.uint8)
day = np.dstack([np.clip(col, 0, 255), alpha]).astype(np.uint8); del col, wcol

# ---- night: one lamp at a time, along the real streets
nl = np.zeros(SH + (3,), f32); lit = np.clip(blur(built, km(.45)) * 2.2, 0, 1) * ~(mexico | nevada)
def lamps(ks, step, amp, c, base=.05, j=.12):
    P = []
    for k in ks:
        for a in roads[k]:
            L = np.r_[0, np.cumsum(np.hypot(*np.diff(a, axis=0).T))]
            if L[-1] < .2: continue
            s = np.arange(rng.random() * step, L[-1], step); P.append(np.stack([np.interp(s, L, a[:, 0]), np.interp(s, L, a[:, 1])], 1))
    P = np.concatenate(P); P += rng.normal(0, j, P.shape); ix, iy = P[:, 0].astype(int), P[:, 1].astype(int); ok = (ix > 0) & (iy > 0) & (ix < TW - 1) & (iy < TH - 1)
    amp *= SC ** .95                              # a coarser pixel gathers more lamps
    a = amp * (.55 + .9 * rng.random(ok.sum())); m = np.zeros(SH, f32); a *= base + (1 - base) * lit[iy[ok], ix[ok]]; np.add.at(m, (iy[ok], ix[ok]), a)
    nl[...] += np.minimum(m, amp * 3.2)[..., None] * (hx(c) / 255) * (~(mexico | nevada))[..., None]
u = 1 / PX / 1000
lamps(['minor'], 170 * u, .36, '#ffcf94'); lamps(['tertiary'], 110 * u, .42, '#ffc583'); lamps(['secondary'], 85 * u, .50, '#ffbd74'); lamps(['primary'], 65 * u, .70, '#ffb566', .14)
lamps(['motorway', 'trunk'], 52 * u, .80, '#ffa84f', .42); lamps(['link'], 90 * u, .5, '#ffb060')
# the light gathers in the real centres and thins toward the suburbs, so a big flat city keeps its shape
hub = np.zeros(SH, f32)
for la, lo, r, k in ((34.05, -118.255, 9, 1.25), (34.06, -118.30, 7, 1), (34.06, -118.36, 8, .9), (34.10, -118.33, 5, .7), (34.02, -118.48, 5, .7), (33.77, -118.19, 6, .75), (34.146, -118.145, 5, .6), (34.16, -118.30, 6, .6), (34.17, -118.45, 9, .5), (33.82, -117.91, 8, .65), (33.69, -117.86, 8, .65), (33.98, -117.37, 6, .55), (34.10, -117.29, 6, .5), (34.06, -117.6, 8, .5), (32.72, -117.16, 6, 1), (32.78, -117.13, 7, .6), (32.87, -117.21, 5, .6), (32.64, -117.08, 6, .5), (33.13, -117.12, 6, .5), (33.18, -117.33, 6, .45), (33.80, -116.50, 9, .50), (33.72, -116.33, 10, .50), (34.90, -117.02, 6, .7), (34.58, -118.12, 7, .7), (33.68, -116.18, 7, .45), (35.37, -119.02, 8, .7), (34.42, -119.70, 5, .6), (34.69, -118.14, 7, .8), (34.50, -117.30, 9, .8), (32.80, -115.56, 7, .8), (34.20, -119.18, 6, .5)):
    hub = np.maximum(hub, k * np.exp(-(((LON - lo) * KX) ** 2 + ((LAT - la) * KY) ** 2) / (r * r)))
dim = 1 - .20 * east * (LAT < 34.2); pool = sm(.4, 7, core) * urban; nl *= (1 + pool[..., None] * np.array([.60, .34, .08], f32)) * dim[..., None] * (.50 + .95 * hub + .10 * np.clip(noise(7), -2, 2))[..., None]
g = lambda s: np.stack([blur(nl[..., i], s) for i in range(3)], -1)
ngt = 1 - np.exp(-(g(.55 * SC) * 1.15 + g(1.6 * SC) * .62 + g(9 * SC) * .42) * 1.15); ngt += (1 - ngt) * (pool[..., None] * hx('#ff9a38') / 255 * .15); night = np.clip(ngt * 255, 0, 255).astype(np.uint8); log('night')

def save(a, nm, q): Image.fromarray(a).save(f'{out}/{nm}', quality=q, method=5, exact=False, alpha_quality=100); log(nm, a.shape, f'{os.path.getsize(out+"/"+nm)/1e6:.2f}MB')
half = lambda a: cv2.resize(a, (a.shape[1] // 2, a.shape[0] // 2), interpolation=cv2.INTER_AREA)
pre = 'wide-' if WIDE else ''
save(day, pre + 'day.webp', 72 if WIDE else 76); save(half(day), pre + 'day-phone.webp', 66 if WIDE else 70); save(night, pre + 'night.webp', 60 if WIDE else 66); save(half(night), pre + 'night-phone.webp', 62)
if not WIDE: sys.exit()
mos = blur(mos, 1.6)
RIVERS = [(34.19, 34.275, -118.45, -118.36), (34.148, 34.19, -118.51, -118.405), (34.14, 34.20, -118.33, -118.20), (34.107, 34.14, -118.285, -118.17), (33.90, 34.107, -118.25, -118.17), (34.06, 34.115, -118.03, -117.96), (33.92, 34.05, -118.17, -118.04), (34.00, 34.05, -118.41, -118.34), (33.80, 33.85, -117.90, -117.84), (33.66, 33.70, -117.87, -117.77)]
def heights(HW, nm):
    HH = round(HW * TH / TW); hlon = (X0 + np.arange(HW) / (HW - 1) * (X1 - X0)) / KX - 119.4; hlat = 37.2 - (Z0 + np.arange(HH) / (HH - 1) * (Z1 - Z0)) / KY
    hh = np.maximum(dem(hlat, hlon), 1.5); ww = cv2.resize(wmask, (HW, HH), interpolation=cv2.INTER_AREA); hh = np.where((ww > .5) & (hh < 60), 0, hh); hh = blur(hh, .7)
    lk, nk = ndi.label(ww > .3, np.ones((3, 3))); bx_ = ndi.find_objects(lk)
    for i, s in enumerate(bx_, 1):                                # reservoirs lie flat at their own level
        s = tuple(slice(max(0, q.start - 1), q.stop + 1) for q in s); m = lk[s] == i; v = np.percentile(hh[s][m], 12)
        # a river runs downhill: laid flat, it became a trench. Mountain lakes spread as much on this coarse grid, so the channels are named (level_channels.py, which mended the shipped files, has the same list)
        a_, o_ = hlat[s[0]].mean(), hlon[s[1]].mean()
        if np.percentile(hh[s][m], 90) - v > 12 and any(a < a_ < b and c < o_ < d for a, b, c, d in RIVERS): ww[s][m] = 0; continue
        if v > 20: hh[s][ndi.binary_dilation(m)] = v; ww[s][m] = 0
    q = np.round(np.where(ww > .5, 0, hh) / 4).astype(np.int32); dl = np.diff(q, axis=1, prepend=0).astype(np.int16)
    open(f'{out}/{nm}', 'wb').write(gzip.compress(dl.tobytes(), 9, mtime=0)); log(nm, HW, HH, os.path.getsize(f'{out}/{nm}') / 1e6); return HH
HH = heights(1536, 'height.bin.gz'); PH = heights(800, 'height-phone.bin.gz')
json.dump(dict(hw=1536, hh=HH, phw=800, phh=PH, q=4), open(out + '/meta.json', 'w'))
