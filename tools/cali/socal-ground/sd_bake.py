"""Bake the San Diego close-up (cali/sd-city.js): La Jolla to Imperial Beach, Point Loma to El Cajon.
   python sd_bake.py <cache> <repo>/cali/ground-socal [picture.png]      reads what extract.py, buildings.py and sd_extract.py left in <cache>; under 1 GB
   sd-city.bin.gz       the land's outline, freeways, ramps and main streets, runways, rail, piers, parks, water, works and shops, how built-up
                        (250 m squares) and how leafy (500 m squares, ESA WorldCover trees) the land is, and the larger buildings: all a phone gets
   sd-city-more.bin.gz  the small streets, desktop only
   Real (OpenStreetMap): every line and outline; every building's place, size, turn and use. Pieces of one street are joined and straightened by up
   to 10 m. Buildings are drawn as the box that fits them best, corrected to their true area. Estimated: a building's height where none is mapped
   (3 in 4), from its use, its size and the mapped heights around it; road widths, from the kind of road (sd-city.js).
   Same file layout as basin_bake.py; points in 5 m steps."""
import sys, os, json, math, gzip, collections
import numpy as np, cv2
cache, out = sys.argv[1], sys.argv[2]
S, N, W, E = 32.535, 32.915, -117.300, -116.905; UNIT = 5
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57; FX, FZ = lambda lo: (lo + 119.4) * KX, lambda la: (37.2 - la) * KY
X0, X1, Z0, Z1 = FX(W), FX(E), FZ(N), FZ(S); WM, HM = (X1 - X0) * 1000, (Z1 - Z0) * 1000
D = np.load(cache + '/socal/osm-wide.npz'); B = np.load(cache + '/socal/sd-close-osm.npz')
metres = lambda xy: np.c_[(FX(xy[:, 0]) - X0) * 1000, (FZ(xy[:, 1]) - Z0) * 1000]
def ways(K):          # the pieces of a kind that lie in the box, in metres
    n = D[K + '_n']; e = np.cumsum(n); p = metres(D[K + '_xy']); m = (p > 0).all(1) & (p[:, 0] < WM) & (p[:, 1] < HM); c = np.r_[0, np.cumsum(m)]
    for a, b in zip(e - n, e):
        if c[b] - c[a]: yield p[a:b], m[a:b]
def runs(p, ok):
    c = np.flatnonzero(np.diff(np.r_[0, ok.astype(int), 0]))
    for a, b in zip(c[::2], c[1::2]):
        if b - a > 1: yield p[a:b]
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


def lines(K, tol, least): return order([l for l in (thin(c, tol) for c in chain([r for p, m in ways(K) for r in runs(p, m)])) if length(l) > least])
BN = np.cumsum(B['n']); BP = metres(B['xy']); parts = [BP[a:b] for a, b in zip(BN - B['n'], BN)]; BK, BH = B['kind'], B['h']
inbox = lambda p: (p > 0).all() and (p[:, 0] < WM).all() and (p[:, 1] < HM).all()

# ---- the shore: the mapped coast closed against the box, sea and bay flooded from the open water, and the land's outline traced from that
R = 5; gw_, gh_ = int(WM / R) + 1, int(HM / R) + 1; g = np.zeros((gh_ + 2, gw_ + 2), np.uint8)
for p, _ in ways('coast'): cv2.polylines(g, [np.round((p / R + 1) * 16).astype(np.int32)], False, 1, 1, cv2.LINE_8, 4)
wall = g[1:-1, 1:-1].copy(); flood = np.zeros((gh_ + 2, gw_ + 2), np.uint8); flood[1:-1, 1:-1] = wall; seed = (3, gh_ // 2); img = np.zeros((gh_, gw_), np.uint8)
cv2.floodFill(img, flood, seed, 1); land = 1 - img
land = cv2.morphologyEx(land.astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
cs, _ = cv2.findContours(land, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE); shore = []
for c, h in zip(cs, _[0]):
    p = c[:, 0].astype(float) * R + R / 2
    if len(p) > 3 and area(p) > 2500: shore.append((13 if h[3] < 0 else 9, ring(p, 6)))
shore.sort(key=lambda q: q[0] != 13); print('shore', len(shore), sum(len(p) for _, p in shore), 'land share', land.mean().round(3), flush=True)
dry = lambda p: land[np.clip((p[:, 1] / R).astype(int), 0, gh_ - 1), np.clip((p[:, 0] / R).astype(int), 0, gw_ - 1)] > 0

# ---- roads: 0 main street (20 the wider ones), 1 avenue, 2 ramp, 3 freeway; then 8 rail, 9 runway, 10 pier
main = []
for k, K, tol, least in [(8, 'rail', 7, 400), (9, 'runway', 3, 200), (0, 'tertiary', 9, 80), (20, 'secondary', 9, 60), (1, 'primary', 6, 60), (2, 'link', 6, 60), (3, 'trunk', 4, 60), (3, 'motorway', 4, 60)]:
    L = lines(K, tol, least); main += [(k, l) for l in L]; print(K, len(L), sum(map(len, L)), flush=True)
piers = [p for p, k in zip(parts, BK) if k in (5, 6) and inbox(p) and not np.allclose(p[0], p[-1]) and length(p) > 40]; main += [(10, thin(p, 3)) for p in order(piers)]
mini = lines('minor', 10, 130)

# ---- parks and the like, in painting order; small ones left out. The land comes first.
polys = list(shore)
for k, K, least in [(7, 'com', 25000), (6, 'ind', 25000), (12, 'aerodrome', 1e5), (1, 'reserve', 2e5), (1, 'park', 9000), (3, 'cem', 20000), (2, 'golf', 20000), (9, 'water', 7000)]:
    L = [p.clip(0, [WM, HM]) for p, _ in ways(K) if len(p) > 3 and math.dist(p[0], p[-1]) < 1]; L = [ring(p, 18 if K in ('com', 'ind') else 9 if area(p) < 3e5 else 12) for p in L if area(p) > least]
    polys += [(k, p) for p in order([p for p in L if len(p) > 2])]
polys += [(14, ring(p, 3)) for p, k in zip(parts, BK) if k in (5, 6) and inbox(p) and np.allclose(p[0], p[-1]) and area(p) > 250]      # broad piers and wharves

# ---- the larger buildings, as boxes: middle, length, width, turn, height
bx = []; known = []
for p, k, h in zip(parts, BK, BH):
    if k > 2 or not inbox(p) or len(p) < 4: continue
    a = area(p)
    if a < 90: continue
    c, (w, d), t = cv2.minAreaRect(p.astype(np.float32)); f = math.sqrt(min(1, a / max(1, w * d))); r = math.radians(t)
    if w < d: w, d, r = d, w, r + math.pi / 2
    bx.append((c[0], c[1], w * f, d * f, r % math.pi, h, a, k))
bx = np.array(bx); print('buildings', len(bx), 'with a height', (bx[:, 5] > 0).sum(), flush=True)
np.save(cache + '/socal/sd-boxes.npy', bx) if os.environ.get('KEEP') else None
CORE = np.array([(FX(-117.1605) - X0) * 1000, (FZ(32.7160) - Z0) * 1000]); dist = np.hypot(*(bx[:, :2] - CORE).T) / 1000
least = float(os.environ.get('LEAST', 850)); near = float(os.environ.get('NEARLEAST', 260)); tall = bx[:, 5] >= 14
keep = (bx[:, 6] > np.where(dist < 2.6, near, np.where(dist < 6, least * .8, least * 1.6))) | tall | ((bx[:, 7] == 1) & (bx[:, 6] > least))
keep &= bx[:, 5] < 22      # those stand already, as the real towers of tall.bin (statewide-cities.js)
q = bx[keep]
# a height for the rest: homes and small shops 6 m, works 9 m, larger places 10 to 16 m; downtown, at least half of what is mapped within 200 m
from_ = bx[bx[:, 5] > 0]; h = q[:, 5].copy(); base = np.where(q[:, 7] == 1, 9, np.where(q[:, 7] == 2, 9 + 4 * np.clip(q[:, 6] / 6000, 0, 1), 6 + 4 * np.clip(q[:, 6] / 2500, 0, 1)))
for i in np.flatnonzero(h <= 0):
    m = np.hypot(*(from_[:, :2] - q[i, :2]).T) < 200; h[i] = max(base[i], .5 * np.average(from_[m, 5], weights=from_[m, 6]) if m.sum() > 2 else 0)
q[:, 5] = np.minimum(h, 160); print('kept', len(q), 'within 2.6 km', (dist[keep] < 2.6).sum(), 'tallest', np.sort(q[:, 5])[-5:], flush=True)
o = np.lexsort((q[:, 0], q[:, 1] // 600)); q = q[o]

# ---- how much of each 250 m square buildings cover, in sixteenths of 60 in 100, how much of that is works, and how leafy it is
M = np.load(cache + '/sd-mass.npz'); LX, LZ = .4 * KX, (37.2 - 34.42) * KY; s_, n_, w_, e_ = M['box']; MX = LX + math.floor(((w_ + 119.4) * KX - LX) / .05 + 1e-6) * .05; MZ = LZ + math.floor(((37.2 - n_) * KY - LZ) / .05 + 1e-6) * .05
gw, gh = math.ceil(WM / 250), math.ceil(HM / 250); i0, j0 = round((X0 - MX) / .05), round((Z0 - MZ) / .05)
def cell(a): v = np.nan_to_num(M[a][j0:j0 + gh * 5, i0:i0 + gw * 5]); v = np.pad(v, ((0, gh * 5 - v.shape[0]), (0, gw * 5 - v.shape[1]))); return v.reshape(gh, 5, gw, 5).sum((1, 3))
a, w = cell('area'), cell('work'); print('area per square', np.percentile(a, [5, 50, 90, 99]), gw, gh); cov = np.round(a / (.0625 * .6) * 15).clip(0, 15); wk = np.round(w / np.maximum(a, 1e-9) * 3).clip(0, 3) * (cov > 1)
lw, lh = math.ceil(WM / 500), math.ceil(HM / 500); leaf = np.zeros((lh, lw)); T_ = {(la, lo): np.load(f'{cache}/socal/cover-N{la}W{lo}.npy', mmap_mode='r') for la in (30,) for lo in (120,)}
for j in range(lh):
    for i in range(lw):
        lo, la = (X0 + i * .5) / KX - 119.4, 37.2 - (Z0 + j * .5) / KY; c = T_[30, 120]; n = c.shape[0] / 3; a_, b_ = int((33 - la) * n), int((lo + 120) * n); v = c[a_:a_ + round(.5 / KY * n), b_:b_ + round(.5 / KX * n)]
        leaf[j, i] = (v == 10).mean() if v.size and (v != 80).mean() > .3 else 0
g = np.pad(leaf, 1, 'edge'); leaf = (g[1:-1, 1:-1] * 4 + g[:-2, 1:-1] + g[2:, 1:-1] + g[1:-1, :-2] + g[1:-1, 2:]) / 8; print('leaf', np.percentile(leaf, [10, 50, 90, 97]).round(3)); leaf = np.round(leaf / .45 * 15).clip(0, 15)
u8, u16 = lambda v: np.array(v, 'u1'), lambda v: np.array(v, '<u2'); P = {}
P['wayK'] = u8([k for k, _ in main]); P['wayN'] = u16([len(l) for _, l in main]); P['wayX'], P['wayZ'] = steps([l for _, l in main])
P['polyK'] = u8([k for k, _ in polys]); P['polyN'] = u16([len(l) for _, l in polys]); P['polyX'], P['polyZ'] = steps([l for _, l in polys])
P['cov'], P['work'], P['leaf'] = u8(cov.ravel()), u8(wk.ravel()), u8(leaf.ravel())
P['bX'], P['bZ'] = steps([q[:, :2]]); P['bW'], P['bD'] = u16(np.round(q[:, 2] / 2)), u16(np.round(q[:, 3] / 2)); P['bR'] = u8(np.round(q[:, 4] / math.pi * 64) % 64); P['bH'] = u8(np.round(q[:, 5]).clip(3, 255)); P['bU'] = u8(q[:, 7])
write('sd-city', dict(x0=X0, x1=X1, z0=Z0, z1=Z1, gw=gw, gh=gh, lw=lw, lh=lh), P)
Q = dict(miniN=u16([len(l) for l in mini])); Q['miniX'], Q['miniZ'] = steps(mini); write('sd-city-more', {}, Q); print('polys', collections.Counter(k for k, _ in polys), 'mini', len(mini))
for k_ in ('way', 'poly', 'b'): print(k_, round(sum(len(gzip.compress((lambda a: ((a.astype(int) << 1) ^ (a.astype(int) >> 15)).astype('<u2') if a.dtype.name == 'int16' else a)(np.asarray(v)).tobytes(), 9)) for n, v in P.items() if n.startswith(k_)) / 1000), 'KB')
if len(sys.argv) > 3:
    k = 3600 / WM; im = np.zeros((round(HM * k), 3600, 3), np.uint8); im[:] = (170, 120, 60); f = lambda p: np.round(p * k * 8).astype(np.int32)
    for c, p in polys: cv2.fillPoly(im, [f(p)], {13: (225, 225, 225), 1: (120, 190, 140), 2: (100, 200, 120), 3: (150, 190, 150), 9: (190, 130, 60), 12: (200, 180, 180), 14: (120, 140, 160)}.get(c, (205, 215, 220)), cv2.LINE_AA, 3)
    for p in mini: cv2.polylines(im, [f(p)], False, (180, 180, 180), 1, cv2.LINE_AA, 3)
    for c, p in main: cv2.polylines(im, [f(p)], False, {3: (0, 0, 200), 2: (200, 100, 0), 1: (60, 130, 60), 9: (0, 0, 0), 8: (200, 0, 200), 10: (0, 120, 255)}.get(c, (110, 110, 110)), 2 if c in (3, 9) else 1, cv2.LINE_AA, 3)
    for x, z, w, d, r, h, a, u in q: b = cv2.boxPoints(((x, z), (w, d), math.degrees(r))); cv2.fillPoly(im, [f(b)], (60, 60, int(80 + min(170, h * 2))), cv2.LINE_AA, 3)
    cv2.imwrite(sys.argv[3], im)
