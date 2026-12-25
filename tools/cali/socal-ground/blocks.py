"""Cut Southern California's cities into the solid city blocks cali/socal-blocks.js stands on the ground: the land between the real
   main streets and freeways, each piece as tall as the real buildings on it are massive.
   python -I blocks.py <area>-mass.npz <cache> <cali/ground-socal> <area>      mass from buildings.py; writes <area>-blocks.bin.gz
   Areas: la (Los Angeles basin, Riverside, Temecula), sd (San Diego County), cv (Coachella Valley), av (Lancaster and Palmdale), and
   bay (the Bay Area to Stockton): mass and streets from ../norcal-ground/bay_mass.py, kept in the cache, and cali/ground as the folder.
   The Bay is seen from twice as close, so its cuts are narrower and its pieces smaller, and it climbs its hills.
   Real: outlines (OpenStreetMap streets, parks, airfields, shore), where the city is (measured building footprints), what a block is
   (homes, works, offices) and the order of the heights. Drawn for the view: the height itself. A block's mass is its building volume
   spread over its land, in metres; it is stored as RISE x mass ^ BEND km, far taller than life, and the page bends that again (stand in
   socal-blocks.js), so a dense district stands over a loose one."""
import sys, json, gzip, math, os
import numpy as np, cv2
mass_, cache, out, area = sys.argv[1:5]; LA = area == 'la'; BAY = area == 'bay'; M = np.load(mass_)
S, N, W, E = 33.38, 34.42, -119.00, -117.00; KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57
X0, X1, Z0, Z1 = (W + 119.4) * KX, (E + 119.4) * KX, (37.2 - N) * KY, (37.2 - S) * KY; C = .05
RISE, BEND, TOP = .27, .58, 1.6; MID = 33.95; SHIFT = np.zeros(2, int)
if not LA:          # another area: its cells lie on the Los Angeles grid, SHIFT cells from its corner
    S, N, W, E = M['box']; MID = (S + N) / 2; SHIFT = np.array([math.floor(((W + 119.4) * KX - X0) / C + 1e-6), math.floor(((37.2 - N) * KY - Z0) / C + 1e-6)]); X0 += SHIFT[0] * C; Z0 += SHIFT[1] * C
GH, GW = M['area'].shape; SH = (GH, GW); f32 = np.float32; A = C * C * math.cos(math.radians(MID)) / math.cos(math.radians(37.2))
blur = lambda a, km: cv2.GaussianBlur(a.astype(f32), (0, 0), km / C); rng = np.random.default_rng(23)
Q = np.load(cache + ('/bay-osm.npz' if BAY else '/socal/osm-wide.npz'))
def get(k):
    a = Q[k + '_xy']; a = np.stack([((a[:, 0] + 119.4) * KX - X0) / C, ((37.2 - a[:, 1]) * KY - Z0) / C], 1).astype('f4')
    return [q for q in np.split(a, np.cumsum(Q[k + '_n'])[:-1]) if q[:, 0].max() > -9 and q[:, 0].min() < GW + 9 and q[:, 1].max() > -9 and q[:, 1].min() < GH + 9]
def fill(ks, least=0):
    m = np.zeros(SH, np.uint8)
    for k in ks:
        for a in get(k):
            if cv2.contourArea(a - a[0]) * C * C >= least: cv2.fillPoly(m, [np.round(a * 16).astype(np.int32)], 1, cv2.LINE_8, 4)
    return m > 0
def lines(ks, km):
    m = np.zeros(SH, np.uint8)
    for k in ks: cv2.polylines(m, [np.round(a * 16).astype(np.int32) for a in get(k)], False, 1, max(1, round(km / C)), cv2.LINE_8, 4)
    return m > 0
# ---- the lie of the land, from the sheet's own heights
q = json.load(open(out + '/meta.json')); h = np.frombuffer(gzip.open(out + '/height.bin.gz').read(), '<i2').reshape(q['hh'], q['hw']).astype('i4').cumsum(1) * q['q']
bx0, bx1, bz0, bz1 = (q['x0'], q['x1'], q['z0'], q['z1']) if BAY else ((-120.15 + 119.4) * KX, (-115.25 + 119.4) * KX, (37.2 - 35.65) * KY, (37.2 - 32.33) * KY)
gx, gy = np.meshgrid(((X0 + (np.arange(GW) + .5) * C) - bx0) / (bx1 - bx0) * (q['hw'] - 1), ((Z0 + (np.arange(GH) + .5) * C) - bz0) / (bz1 - bz0) * (q['hh'] - 1))
elev = cv2.remap(h.astype(f32), gx.astype(f32), gy.astype(f32), cv2.INTER_LINEAR); del gx, gy, h
a, b = np.gradient(blur(elev, .25), C * 1000); steep = blur(np.hypot(a, b), .3)
# ---- what stands there
cover = M['area'] / A; tallness = M['vol'] / np.maximum(M['known'], 1e-9); known = blur(M['known'], .4) / np.maximum(blur(M['area'], .4), 1e-9)
mass = M['vol'] / A + (M['area'] - M['known']) / A * 5.0      # a building with no height in the survey counts as 5 m
if BAY: mass = M['vol'] / A + (M['area'] - M['known']) / A * M['high']      # estimated where not measured (bay_mass.py)
elif not LA:          # elsewhere few buildings have a height, so the rest take what Los Angeles' survey found: homes 6.2 m, shops and works 10 m, more where they stand wall to wall, and in a centre where a quarter or more are measured, at least half their measured neighbours' height
    wall = blur(M['area'], .2) / A; got = blur(M['known'], .2); by = np.where(got > .25 * blur(M['area'], .2), .5 * blur(M['vol'], .2) / np.maximum(got, 1e-9), 0) * (wall > .28) * (area == 'sd')
    mass = M['vol'] / A + (M['area'] - M['known']) / A * np.maximum(by, 6.2 + 3.8 * blur(M['work'], .2) / np.maximum(blur(M['area'], .2), 1e-9) + 8 * np.clip((wall - .3) / .15, 0, 1)); del wall, got, by
works = M['work'] / A
# some inland towns have few buildings mapped: there the satellite's built-up cover (ESA WorldCover) stands in, as a loose suburb
sat = np.zeros(SH, f32); sea = np.zeros(SH, f32); tree = np.zeros(SH, f32); lat = 37.2 - (Z0 + (np.arange(GH) + .5) * C) / KY; lon = (X0 + (np.arange(GW) + .5) * C) / KX - 119.4
for o_, n_ in [(123, 36)] if BAY else ((o, n) for n in (33, 30) for o in (120, 117)):
    a = np.load(f'{cache}/{"" if BAY else "socal/"}cover-{"wide-" if area == "cv" else ""}N{n_}W{o_}.npy', mmap_mode='r'); ix = ((lon + o_) / 3 * a.shape[1]).astype(int); iy = np.clip(((n_ + 3 - lat) / 3 * a.shape[0]).astype(int), 0, a.shape[0] - 1); X = (ix >= 0) & (ix < a.shape[1]); Y = (lat > n_) & (lat <= n_ + 3)
    if X.any() and Y.any(): v = np.asarray(a[iy[Y].min():iy[Y].max() + 1])[iy[Y] - iy[Y].min()][:, ix[X]]; sat[np.ix_(Y, X)] = v == 50; sea[np.ix_(Y, X)] = v == 80; tree[np.ix_(Y, X)] = v == 10
bare = blur(sat, .3) > (.30 if area in ('cv', 'av') else 9 if BAY else .55); bare &= blur(cover, .4) < .10;      # the desert towns are the least mapped
mass = np.where(bare, np.maximum(mass, 1.0), mass); cover = np.where(bare, np.maximum(cover, .16), cover)
wet = fill(['water'], .05); land = np.ones(SH, bool)
park = fill(['park', 'golf', 'cem'], .10); air = fill(['aerodrome'], .8); reserve = fill(['reserve'], .3)
city = (blur(cover, .22) > (.07 if BAY else .085)) & (steep < (.13 if BAY else .07)) & ~wet & ~park & ~air & ~reserve
if not LA:          # San Diego is cut by canyons and bays: where neither buildings nor built-up land show close by, no block; nor on the satellite's water, nor over the border
    city &= ((blur(cover, .12) > .05) | (blur(sat, .12) > .45)) & (blur(sea, .06) < .3); wet |= sea > 0
if not LA and not BAY:
    la_, lo_ = np.meshgrid(lat, lon, indexing='ij'); city &= la_ > 32.5343 + (lo_ + 117.1236) * (32.7187 - 32.5343) / (117.1236 - 114.7196) + .004; del la_, lo_
if BAY:          # the town centres stand clear of their suburbs, each at its real place. Drawn for the view: how high; the order among them follows the volume of the mapped buildings of 20 m and more within 0.9 km
    CENTRES = {'San Francisco': (37.7925, -122.3995), 'Oakland': (37.8050, -122.2705), 'San Jose': (37.3350, -121.8895), 'Berkeley': (37.8703, -122.2680), 'Emeryville': (37.8385, -122.2925), 'Walnut Creek': (37.9030, -122.0635), 'Concord': (37.9765, -122.0335), 'San Mateo': (37.5655, -122.3235), 'Palo Alto': (37.4445, -122.1610),
        'Hayward': (37.6725, -122.0855), 'Fremont': (37.5500, -121.9800), 'Redwood City': (37.4860, -122.2290), 'Mountain View': (37.3935, -122.0790), 'Sunnyvale': (37.3765, -122.0305), 'San Rafael': (37.9735, -122.5300), 'Richmond': (37.9360, -122.3480), 'San Leandro': (37.7250, -122.1560),
        'Santa Clara': (37.3520, -121.9500), 'Pleasanton': (37.6620, -121.8750), 'Livermore': (37.6820, -121.7680), 'Vallejo': (38.1015, -122.2575), 'Napa': (38.2975, -122.2865), 'Stockton': (37.9545, -121.2900)}
    zz, xx = np.mgrid[0:GH, 0:GW].astype(f32) * C; found = []; centre = np.zeros(SH, f32)
    for name, (la, lo) in CENTRES.items():
        d2 = (xx - ((lo + 119.4) * KX - X0)) ** 2 + (zz - ((37.2 - la) * KY - Z0)) ** 2; v = float(M['vol'][d2 < .81].sum()) * 1000; v = 44189 if name == 'San Francisco' else v; q = (v / 44189) ** .5      # thousand cubic metres; San Francisco's from the same list of tall buildings (tall.json), as its own building boxes here are measured another way
        peak, r = 5.8 + 13.2 * q, .75 + .35 * q; found.append((round(v), name, round(peak, 1))); centre = np.maximum(centre, peak * np.exp(-(d2 / r ** 2) ** 1.4))
    print('centres', sorted(found, reverse=True)); west = xx < (-122.355 + 119.4) * KX - X0; mass = np.maximum(np.where(west, mass, np.minimum(mass, 13)), centre); del zz, xx, d2
heart = blur(mass, .55) > (8 if LA else 4.8 if BAY else 4.2); core = blur(mass, .5) > 2.7; tight = blur(mass, .5) > 2.4      # downtown the streets are closer, so the cuts are finer
big = lines(['motorway', 'trunk'], .20 if BAY else .30); prim = lines(['primary'], .15 if BAY else .22) & ~core | lines(['primary'], .10) & core; sec = lines(['secondary'], .10 if BAY else .20) & ~core | lines(['secondary'], .05 if BAY else .10) & core
prim = prim & ~heart | (lines(['primary'], .05) & heart if BAY else False); sec &= ~heart                        # every downtown street is a main one: there the freeways alone cut, and the steps show the mass
n3 = np.ones((3, 3), np.uint8)
def pieces(m): n, l, s, _ = cv2.connectedComponentsWithStats(m.astype(np.uint8), connectivity=4); return n, l, s[:, 4] * C * C
first = city & ~big & ~prim; n, l, ar = pieces(first); split = ((ar > (2.6 if LA else .6 if BAY else 1.0))[l] | core) & first      # only the largest pieces are cut again, along the secondary streets
city = first & ~(split & sec)
if BAY: n, l, ar = pieces(city); city &= ~((ar > 1.3)[l] & lines(['tertiary'], .05) & ~heart)      # and what is still large along the smaller ones
if BAY:          # leafy hills keep their green and the last blocks before open hills break up: both are cut along every street, and the denser the trees or the nearer the edge, the more pieces are left out
    leafy = np.clip((blur(tree, .14) - .20) / .32, 0, 1) * np.clip((steep - .022) / .045, 0, 1); inside = blur(city, .22) / np.maximum(blur(~wet, .22), .05); hills = np.clip(blur(steep > .06, .4) * 4, 0, 1)
    thin = np.maximum(leafy * 1.15, np.clip((.72 - inside) / .45, 0, 1) * hills * .8) * ~core; thin = np.where((centre > 2) | (known > .9), 0, thin); city &= ~((thin > .30) & lines(['minor', 'tertiary'], .05))
city = city.astype(np.uint8); wide = cv2.morphologyEx(city, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)); city = np.where(tight | BAY, cv2.morphologyEx(city, cv2.MORPH_OPEN, n3), wide) > 0
recs = []; ind = fill(['ind']); com = fill(['com'])
def rings(m, eps, least):
    cs, hi = cv2.findContours(m.astype(np.uint8), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    for i, c in enumerate(cs):
        if hi[0][i][3] >= 0 or cv2.contourArea(c) * C * C < least: continue
        r = [cv2.approxPolyDP(c, eps / C, True)[:, 0]]; k = hi[0][i][2]
        while k >= 0:
            if cv2.contourArea(cs[k]) * C * C > .12: r.append(cv2.approxPolyDP(cs[k], eps / C, True)[:, 0])
            k = hi[0][k][0]
        if len(r[0]) > 2: yield [p for p in r if len(p) > 2]
def put(kind, tone, km, m, eps=.075, least=.015 if BAY else .03, base=0, at=(0, 0)):
    for r in rings(m, eps, least): recs.append((kind, tone, km, base, [p + at + SHIFT for p in r]))
n, l, ar = pieces(city); near = blur(mass, .20)
sums = lambda v: np.bincount(l.ravel(), v.ravel().astype('f8'), n); px = np.maximum(sums(np.ones(SH)), 1)
mm, ww, cc, ii = sums(mass) / px, sums(works) / px, sums(cover) / px, sums(ind) / px
if not LA: ar_ = np.clip(ar / 1.0, .15, 1); mm = ar_ * mm + (1 - ar_) * np.minimum(mm, sums(blur(mass, .9)) / px)      # one big hospital or mall on a scrap of land does not stand up like a downtown
if BAY: mm = np.maximum(mm, sums(centre) / px)
_, _, st, _ = cv2.connectedComponentsWithStats(city.astype(np.uint8), connectivity=4); rise = lambda m: min(TOP, RISE * m ** BEND)
print('blocks', n, 'mass pct', np.percentile(mm[1:][ar[1:] > .1], [5, 25, 50, 75, 90, 97, 100]).round(1), 'height known', (M['known'].sum() / M['area'].sum()).round(2))
KINDS = np.zeros(9, int); sums_thin = sums(thin) / px if BAY else np.zeros(n); gone = (rng.random(n) < sums_thin) if BAY else np.zeros(n, bool); lone = sums(blur(cover, 1.2)) / px < .085; lanes = sums(lines(['minor', 'tertiary'], .05)) / px      # a scrap of houses alone in the hills stays painted
for i in range(1, n):
    if ar[i] < (.018 if BAY and (mm[i] > 4 or sums_thin[i] > .2) else .035 if mm[i] > 4 or BAY else .07) or (lone[i] and mm[i] < 3) or gone[i]: continue
    x, y, w, h_, _ = st[i]; box = (slice(max(0, y - 1), y + h_ + 1), slice(max(0, x - 1), x + w + 1)); me = l[box] == i; nr = near[box]
    kind = 2 if mm[i] > 6.5 else 3 if ii[i] > .42 or (ww[i] > .6 * cc[i] and cc[i] > .22 and mm[i] < 6 and lanes[i] < .36) else 1 if mm[i] > 2.15 else 0 if mm[i] > 1.3 else 7
    up = me & (nr > max((1.6 if mm[i] < 6.5 else 1.15) * mm[i], 2.6)); up = cv2.morphologyEx(up.astype(np.uint8), cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)) > 0 if kind != 3 else up & False
    lo = mm[i] if not up.any() or up.sum() > .8 * me.sum() else nr[me & ~up].mean(); tone = int(rng.integers(0, 256)); KINDS[kind] += 1
    at = (box[1].start, box[0].start); put(kind, tone, rise(lo), me, at=at)
    if not up.any() or lo >= mm[i]: continue
    # the denser middle of a block stands on it as a step, and a real downtown as two
    for m, under in ((up, lo), (up & (nr > 14), max(lo, 9))):
        nn, ll, aa = pieces(m)
        for j in range(1, nn):
            m1 = nr[ll == j]; m1 = m1[m1 < 14].mean() if under == lo and (m1 < 14).any() else m1.mean(); put(2 if m1 > 6.5 else 1, tone, rise(m1), ll == j, .06, .06, rise(under), at); KINDS[8] += 1
# flat, crisp ground: parks, airfields and their runways
flat = steep < .05
lawn = cv2.morphologyEx((fill(['park', 'golf', 'cem'], .22) & flat & ~wet & ~big).astype(np.uint8), cv2.MORPH_OPEN, n3) > 0; put(4, 128, .10, lawn, .06, .20)
field = air & flat & ~wet; put(5, 128, .09, field, .06, .6)
if BAY:          # every runway at its own line and about its own width
    for a in get('runway'):
        p, e = a[0], a[np.argmax(((a - a[0]) ** 2).sum(1))]; u = e - p; long = np.hypot(*u); mid = ((p + e) / 2).astype(int)
        if long * C < .7 or not (0 <= mid[0] < GW and 0 <= mid[1] < GH) or not field[mid[1], mid[0]] or np.hypot(*(a[0] - a[-1])) < .5 * long: continue
        o = np.round(np.array([-u[1], u[0]]) / long * 1.4).astype(int); p, e = np.round(p - o / 2).astype(int), np.round(e - o / 2).astype(int); recs.append((6, 128, .13, 0, [np.array([p, e, e + o, p + o]) + SHIFT]))
strip = np.zeros(SH, bool) if BAY else lines(['runway'], .16) & cv2.dilate(field.astype(np.uint8), n3).astype(bool); put(6, 128, .13, strip, .03, .10)
o = [len(recs).to_bytes(2, 'little')]; o.append(bytes(r[0] for r in recs)); o.append(bytes(r[1] for r in recs))
for f in (2, 3): o.append(np.clip(np.round([r[f] * 80 for r in recs]), 0, 255).astype('u1').tobytes())
o.append(bytes(len(r[4]) for r in recs)); R = [p for r in recs for p in r[4]]; o.append(np.array([len(p) for p in R], '<u2').tobytes()); P = np.concatenate(R).astype('<i4')
d = np.diff(P, axis=0, prepend=[[0, 0]]).astype('<i2'); o += [d[:, 0].tobytes(), d[:, 1].tobytes()]
o.insert(0, b''); raw = b''.join(o); g = gzip.compress(raw, 9, mtime=0); open(f'{out}/{"bay-land" if BAY else area}-blocks.bin.gz', 'wb').write(g)
print('pieces', len(recs), 'kinds', KINDS, 'points', len(P), 'bytes', len(g))
