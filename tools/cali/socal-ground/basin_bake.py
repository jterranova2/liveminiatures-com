"""Bake the ground around the Los Angeles close-up (cali/la-basin.js): the San Fernando Valley to Long Beach, Santa Monica to Whittier.
   python basin_bake.py <cache> <repo>/cali/ground-socal [picture.png]      reads what extract.py and buildings.py left in <cache>; numpy only, under 1 GB
   la-basin.bin.gz       freeways, ramps and main streets, runways, rail, rivers, the shore, parks, water, works and shops, how built-up the land
                         is (250 m squares), how leafy (500 m squares, ESA WorldCover trees), the small streets nearest the close-up, and the
                         longest ones farther out: all a phone gets
   la-basin-more.bin.gz  the other small streets, desktop only
   Real (OpenStreetMap): every line and outline, and the share of each square that buildings cover. Pieces of one street are joined and straightened by up
   to 10 m (14 m for the long far ones). Estimated: road widths, from the kind of road (la-basin.js). The middle is left out: the close-up's own files have it.
   Same file layout as close_bake.py; points in 5 m steps."""
import sys, os, json, math, gzip, collections
import numpy as np
cache, out = sys.argv[1], sys.argv[2]
S, N, W, E = 33.70, 34.32, -118.68, -117.90; CS, CN, CW, CE = 34.003, 34.150, -118.355, -118.205; UNIT = 5
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57; FX, FZ = lambda lo: (lo + 119.4) * KX, lambda la: (37.2 - la) * KY
X0, X1, Z0, Z1 = FX(W), FX(E), FZ(N), FZ(S); WM, HM = (X1 - X0) * 1000, (Z1 - Z0) * 1000
C0, C1 = np.array([(FX(CW) - X0), (FZ(CN) - Z0)]) * 1000, np.array([(FX(CE) - X0), (FZ(CS) - Z0)]) * 1000
D = np.load(cache + '/socal/osm-wide.npz')
def rim(p):          # metres in from the close-up's edge (rimKm in la-city.js)
    h = (C1 - C0) / 2; q = np.abs(p - C0 - h) - h + 4000; return 4000 - np.hypot(*np.maximum(q, 0).T) - np.minimum(q.max(1), 0)
def ways(K):          # the pieces of a kind that lie in the box, in metres
    xy, n = D[K + '_xy'], D[K + '_n']; e = np.cumsum(n); p = np.c_[(FX(xy[:, 0]) - X0) * 1000, (FZ(xy[:, 1]) - Z0) * 1000]
    m = (p > 0).all(1) & (p[:, 0] < WM) & (p[:, 1] < HM); c = np.r_[0, np.cumsum(m)]
    for a, b in zip(e - n, e):
        if c[b] - c[a]: yield p[a:b], m[a:b]
def runs(p, ok):
    c = np.flatnonzero(np.diff(np.r_[0, ok.astype(int), 0]))
    for a, b in zip(c[::2], c[1::2]):
        if b - a > 1: yield p[a:b]
def outside(L):          # the part of each line outside the close-up, cut to about 40 m
    for l in L:
        r = rim(l)
        if r.max() < -400: yield l; continue
        q = [l[:1]]
        for u, v in zip(l, l[1:]): k = max(1, math.ceil(math.dist(u, v) / 40)); q.append(u + (v - u) * (np.arange(1, k + 1) / k)[:, None])
        q = np.vstack(q); yield from runs(q, rim(q) < 20)
def chain(L):          # join pieces that carry straight on
    L = [np.round(l, 1) for l in L]; ends = collections.defaultdict(list); mate = {}; seen = set(); res = []
    for i, l in enumerate(L):
        for s in (0, 1): d = l[1] - l[0] if s == 0 else l[-2] - l[-1]; ends[tuple(l[0 if s == 0 else -1])].append((i, s, d / (np.hypot(*d) + 1e-9)))
    for q in ends.values():
        used = set()
        for d, x, y in sorted((float(a[2] @ b[2]), x, y) for x, a in enumerate(q) for y, b in enumerate(q) if x < y):
            if d > -.9 or x in used or y in used or q[x][0] == q[y][0]: continue
            used |= {x, y}; mate[q[x][:2]] = q[y][:2]; mate[q[y][:2]] = q[x][:2]
    def walk(i, s):
        pts = []
        while i not in seen:
            seen.add(i); l = L[i] if s == 0 else L[i][::-1]; pts.append(l if not pts else l[1:]); n = mate.get((i, 1 - s))
            if n is None: break
            i, s = n
        res.append(np.vstack(pts))
    for i in range(len(L)):
        for s in (0, 1):
            if i not in seen and (i, s) not in mate: walk(i, s)
    for i in range(len(L)):
        if i not in seen: walk(i, 0)
    return res
def thin(a, tol):
    keep = np.zeros(len(a), bool); keep[[0, -1]] = True; todo = [(0, len(a) - 1)]
    while todo:
        i, j = todo.pop()
        if j - i < 2: continue
        d = a[j] - a[i]; t = np.clip((a[i + 1:j] - a[i]) @ d / max(1e-9, d @ d), 0, 1); e = np.linalg.norm(a[i + 1:j] - a[i] - t[:, None] * d, axis=1); m = int(e.argmax())
        if e[m] > tol: keep[i + 1 + m] = True; todo += [(i, i + 1 + m), (i + 1 + m, j)]
    return a[keep]
def ring(p, tol):
    if np.allclose(p[0], p[-1]): p = p[:-1]
    if len(p) < 4: return p
    k = int(np.argmax(np.hypot(*(p - p[0]).T))); return np.vstack([thin(p[:k + 1], tol), thin(np.vstack([p[k:], p[:1]]), tol)[1:-1]])
length = lambda l: np.hypot(*np.diff(l, axis=0).T).sum()
area = lambda p: abs(np.dot(p[:, 0], np.roll(p[:, 1], -1)) - np.dot(np.roll(p[:, 0], -1), p[:, 1])) / 2
def order(L): return sorted(L, key=lambda p: (int(p[0][1] // 1000), p[0][0] * (1 if int(p[0][1] // 1000) % 2 else -1)))
def lines(K, tol, least, cut=True): L = [r for p, m in ways(K) for r in runs(p, m)]; return order([l for l in (thin(c, tol) for c in chain(outside(L) if cut else L)) if length(l) > least])
def steps(L): q = np.round(np.vstack(L) / UNIT).clip(0, 65535).astype(np.int64); d = np.diff(q, axis=0, prepend=0).astype(np.int16); return d[:, 0], d[:, 1]
def write(name, meta, arrays):
    raw, d = b'', {}
    for k, a in arrays.items():
        a = np.asarray(a); d[k] = [{'uint8': 'u8', 'uint16': 'u16', 'int16': 'i16'}[a.dtype.name], len(a), len(raw)]
        if a.dtype.name == 'int16': v = a.astype(int); a = ((v << 1) ^ (v >> 15)).astype('<u2')
        raw += a.tobytes() if a.dtype.name == 'uint8' else (a & 255).astype('u1').tobytes() + (a >> 8).astype('u1').tobytes()
    j = json.dumps(dict(meta=meta, arrays=d), separators=(',', ':')); j += ' ' * (-len(j) % 4)
    open(f'{out}/{name}.bin.gz', 'wb').write(gzip.compress(len(j).to_bytes(4, 'little') + j.encode() + raw, 9, mtime=0))
    print(name, round(os.path.getsize(f'{out}/{name}.bin.gz') / 1000), 'KB', {k: len(a) for k, a in arrays.items()}, flush=True)

# ---- roads as in close_bake.py: 0 main street, 1 avenue, 2 ramp, 3 freeway; then 6 river, 7 shore, 8 rail, 9 runway
main = []
for k, K, tol, least in [(7, 'coast', 9, 60), (6, 'river', 9, 200), (8, 'rail', 7, 400), (9, 'runway', 3, 200), (0, 'tertiary', 10, 60), (0, 'secondary', 9, 60), (1, 'primary', 6, 60), (2, 'link', 6, 60), (3, 'trunk', 4, 60), (3, 'motorway', 4, 60)]:
    L = lines(K, tol, least, k != 9); main += [(k + (20 if K == 'secondary' else 0), l) for l in L]; print(K, len(L), sum(map(len, L)), flush=True)
mini = lines('minor', 9, 90); far = lambda l: -rim(l[[0, len(l) // 2, -1]]).max()
NEAR = float(os.environ.get('NEAR', 2200)); LONG = float(os.environ.get('LONG', 1200)); keep = [far(l) < NEAR or length(l) > LONG for l in mini]
near = [l if far(l) < NEAR else thin(l, 14) for l, k in zip(mini, keep) if k]; more = [l for l, k in zip(mini, keep) if not k]

# ---- parks and the like, in painting order; small ones left out
polys = []
for k, K, least in [(7, 'com', 25000), (6, 'ind', 25000), (12, 'aerodrome', 1e5), (1, 'park', 9000), (3, 'cem', 20000), (2, 'golf', 20000), (9, 'water', 9000)]:
    L = [p.clip(0, [WM, HM]) for p, _ in ways(K) if len(p) > 3 and math.dist(p[0], p[-1]) < 1]; L = [ring(p, 20 if K in ('com', 'ind') else 9 if area(p) < 3e5 else 14) for p in L if area(p) > least]      # works and shops are only a soft tint
    polys += [(k, p) for p in order([p for p in L if len(p) > 2])]

# a long thin water outline along a river is its concrete channel
course = np.vstack([l for k, l in main if k == 6]); course = np.vstack([a + (b - a) * np.linspace(0, 1, 12)[:, None] for a, b in zip(course, course[1:]) if math.dist(a, b) < 3000])
def channel(p): q = np.vstack([p, p[:1]]); return 4 * math.pi * area(p) / length(q) ** 2 < .22 and min(np.hypot(*(course - c).T).min() for c in p[::3]) < 60
polys = [(10 if k == 9 and channel(p) else k, p) for k, p in polys]; print('channels', sum(k == 10 for k, _ in polys))

# ---- how much of each 250 m square buildings cover, in sixteenths of 60 in 100, and how much of that is works
M = np.load(cache + '/la-mass.npz'); LX, LZ = 0.4 * KX, (37.2 - 34.42) * KY; gw, gh = math.ceil(WM / 250), math.ceil(HM / 250)
i0, j0 = round((X0 - LX) / .05), round((Z0 - LZ) / .05); cell = lambda a: np.nan_to_num(M[a][j0:j0 + gh * 5, i0:i0 + gw * 5]).reshape(gh, 5, gw, 5).sum((1, 3))
a, w = cell('area'), cell('work'); print('area per square', np.percentile(a, [5, 50, 90, 99]), 'work', w.max(), gw, gh)
cov = np.round(a / (.0625 * .6) * 15).clip(0, 15); wk = np.round(w / np.maximum(a, 1e-9) * 3).clip(0, 3) * (cov > 1)
# the share of each 500 m square that the satellite sees as trees, softened, in fifteenths of 45 in 100
c = np.load(cache + '/socal/cover-wide-N33W120.npy', mmap_mode='r'); n = c.shape[0] / 3; lw, lh = math.ceil(WM / 500), math.ceil(HM / 500); leaf = np.zeros((lh, lw))
for j in range(lh):
    for i in range(lw):
        lo, la = (X0 + i * .5) / KX - 119.4, 37.2 - (Z0 + j * .5) / KY; a_, b_ = int((36 - la) * n), int((lo + 120) * n); q = c[a_:a_ + round(.5 / KY * n), b_:b_ + round(.5 / KX * n)]; dry = (q != 80).mean() if q.size else 0
        leaf[j, i] = (q == 10).mean() if dry > .3 else 0
g = np.pad(leaf, 1, 'edge'); leaf = (g[1:-1, 1:-1] * 4 + g[:-2, 1:-1] + g[2:, 1:-1] + g[1:-1, :-2] + g[1:-1, 2:]) / 8; print('leaf', np.percentile(leaf, [10, 50, 80, 90, 97]))
leaf = np.round(leaf / .45 * 15).clip(0, 15)
u8, u16 = lambda v: np.array(v, 'u1'), lambda v: np.array(v, '<u2'); P = {}
P['wayK'] = u8([k for k, _ in main]); P['wayN'] = u16([len(l) for _, l in main]); P['wayX'], P['wayZ'] = steps([l for _, l in main])
P['polyK'] = u8([k for k, _ in polys]); P['polyN'] = u16([len(l) for _, l in polys]); P['polyX'], P['polyZ'] = steps([l for _, l in polys])
P['miniN'] = u16([len(l) for l in near]); P['miniX'], P['miniZ'] = steps(near); P['cov'] = u8(cov.ravel()); P['work'] = u8(wk.ravel()); P['leaf'] = u8(leaf.ravel())
write('la-basin', dict(x0=X0, x1=X1, z0=Z0, z1=Z1, gw=gw, gh=gh, lw=lw, lh=lh), P)
Q = dict(miniN=u16([len(l) for l in more])); Q['miniX'], Q['miniZ'] = steps(more); write('la-basin-more', {}, Q)
print('polys', collections.Counter(k for k, _ in polys), 'mini', len(near), len(more))
if len(sys.argv) > 3:
    import cv2
    k = 2600 / WM; im = np.zeros((round(HM * k), 2600, 3), np.uint8); im[:] = 225; f = lambda p: np.round(p * k * 8).astype(np.int32)
    g = cv2.resize(cov.astype(np.float32), (2600, im.shape[0]), interpolation=cv2.INTER_NEAREST); im = (im - g[..., None] * 5).astype(np.uint8).copy()
    for q, p in polys: cv2.fillPoly(im, [f(p)], {1: (120, 190, 140), 2: (100, 200, 120), 3: (150, 190, 150), 9: (190, 130, 60), 12: (200, 180, 180)}.get(q, (200, 215, 215)), cv2.LINE_AA, 3)
    for p in near + more: cv2.polylines(im, [f(p)], False, (170, 170, 170), 1, cv2.LINE_AA, 3)
    for q, p in main: cv2.polylines(im, [f(p)], False, {3: (0, 0, 200), 2: (200, 100, 0), 1: (60, 130, 60), 6: (220, 120, 0), 7: (0, 180, 220), 9: (0, 0, 0), 8: (200, 0, 200)}.get(q, (110, 110, 110)), 2 if q in (3, 9) else 1, cv2.LINE_AA, 3)
    cv2.imwrite(sys.argv[3], im)
