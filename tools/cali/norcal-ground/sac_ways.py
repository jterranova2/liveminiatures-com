"""Freeways, ramps, main streets and river banks around downtown Sacramento, as lines the page stands up itself.
   python -I sac_ways.py <cache> <repo>/cali
   Writes ground/sac-ways.bin.gz. Needs numpy, opencv. Sources: OpenStreetMap (ODbL), from fetch.py's cache; the banks are
   the zero line of the water distance grid in sac-public-data/terrain.bin (also OpenStreetMap).
   File: u16 lines, u16 0, then per line u8 kind, then u16 points per line (after a pad byte if needed), then for all points u16 x, u16 z
   (half metres from X0, Z0), u8 width (quarter metres), u8 deck height (0.2 m of drawn height).
   kinds: 0 main street, 1 avenue, 2 ramp, 3 freeway, 4 river bank (closed ring, water on its right-hand side is not promised)."""
import sys, os, json, math, gzip, heapq
import numpy as np, cv2
cache, cali = sys.argv[1], sys.argv[2]
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57
W = lambda la, lo: ((lo + 119.4) * KX, (37.2 - la) * KY)
CX, CZ = W(38.5790, -121.4945); R = 15.5; X0, Z0 = CX - 16.3, CZ - 16.3
KIND = {'motorway': 3, 'trunk': 3, 'motorway_link': 2, 'trunk_link': 2, 'primary': 1, 'primary_link': 0, 'secondary': 0}
REACH = {3: 15.5, 2: 15.5, 1: 11, 0: 9.5}
def width(t, k):                                     # carriageway in metres, from the mapped lanes
    n = t.get('lanes'); n = int(n) if n and n.isdigit() else {3: 3, 2: 1, 1: 2, 0: 2}[k]
    return n * 3.7 + (5.5 if k == 3 else 3.0 if k == 2 else 2.5)
ways, seen = [], set()
for e in json.load(open(cache + '/osm/main-00.json', encoding='utf8'))['elements']:
    t, g = e.get('tags', {}), e.get('geometry'); k = KIND.get(t.get('highway'))
    if k is None or not g or e['id'] in seen or t.get('tunnel') == 'yes': continue
    seen.add(e['id']); p = [W(q['lat'], q['lon']) for q in g if q]
    if min(math.hypot(x - CX, z - CZ) for x, z in p) > REACH[k]: continue
    q = [p[0]]
    for a, b in zip(p, p[1:]):                       # short steps, so a deck can rise and fall between mapped points
        n = max(1, math.ceil(math.hypot(b[0] - a[0], b[1] - a[1]) / .045)) if k > 1 else 1
        q += [(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n) for i in range(1, n + 1)]
    q = [(round(x, 5), round(z, 5)) for x, z in q]
    L = sum(math.dist(a, b) for a, b in zip(q, q[1:])); lay = t.get('layer', '1'); lay = int(lay) if lay.lstrip('-').isdigit() else 1
    ways.append(dict(k=k, p=q, w=width(t, k), h=.0125 * max(1, min(3, lay)) * min(1, L / .05) if t.get('bridge') not in (None, 'no') else 0))
# decks: full height on the mapped bridges, then down the approaches at an even grade
H, adj = {}, {}
for w in ways:
    if w['h']:
        for p in w['p']: H[p] = max(H.get(p, 0), w['h'])
    if w['k'] > 1:
        for a, b in zip(w['p'], w['p'][1:]): d = math.dist(a, b); adj.setdefault(a, []).append((b, d)); adj.setdefault(b, []).append((a, d))
fixed = set(H); pq = [(-h, p) for p, h in H.items()]; heapq.heapify(pq)
while pq:
    h, p = heapq.heappop(pq); h = -h
    if h < H.get(p, 0): continue
    for b, d in adj.get(p, ()):
        n = h - d * .085
        if b not in fixed and n > H.get(b, 0): H[b] = n; heapq.heappush(pq, (-n, b))
# join ways end to end so lamps and lane lines run on
lines = []
for k in (0, 1, 2, 3):
    W_ = [w for w in ways if w['k'] == k]; st = {}; en = {}
    for i, w in enumerate(W_): st.setdefault(w['p'][0], []).append(i); en.setdefault(w['p'][-1], []).append(i)
    nxt = lambda i: (lambda c: c[0] if len(c) == 1 and len(en[W_[i]['p'][-1]]) == 1 else None)(st.get(W_[i]['p'][-1], []))
    has_prev = {nxt(i) for i in range(len(W_))}; used = set()
    for i in [i for i in range(len(W_)) if i not in has_prev] + list(range(len(W_))):
        if i in used: continue
        pts = []
        while i is not None and i not in used:
            used.add(i); w = W_[i]; pts += [(x, z, w['w'], H.get((x, z), 0) if k > 1 or w['h'] else 0) for x, z in w['p'][1 if pts else 0:]]; i = nxt(i)
        lines.append((k, pts))
def thin(p, tol):                                    # keep shape, width and grade
    a = np.array(p); S = a * [1, 1, .0006, .35]; keep = np.zeros(len(p), bool); keep[[0, -1]] = True; todo = [(0, len(p) - 1)]
    while todo:
        i, j = todo.pop()
        if j - i < 2: continue
        d = S[j] - S[i]; t = np.clip((S[i + 1:j] - S[i]) @ d / max(1e-12, d @ d), 0, 1); e = np.linalg.norm(S[i + 1:j] - S[i] - t[:, None] * d, axis=1); m = int(e.argmax())
        if e[m] > tol: keep[i + 1 + m] = True; todo += [(i, i + 1 + m), (i + 1 + m, j)]
    return a[keep]
out = [(k, thin(p, .0010 if k > 1 else .0016)) for k, p in lines if len(p) > 1]
# river banks
G = json.load(open(cali + '/sac-public-data/map.json', encoding='utf8'))['meta']['grid']; n = G['nx'] * G['ny']; U = 6
s = np.frombuffer(open(cali + '/sac-public-data/terrain.bin', 'rb').read(), np.int8, n, n * 2).reshape(G['ny'], G['nx']).astype(np.float32)
u = cv2.GaussianBlur(cv2.resize(s, ((G['nx'] - 1) * U + 1, (G['ny'] - 1) * U + 1), interpolation=cv2.INTER_LINEAR) if 0 else cv2.warpAffine(s, np.float32([[1 / U, 0, 0], [0, 1 / U, 0]]), ((G['nx'] - 1) * U + 1, (G['ny'] - 1) * U + 1), flags=cv2.INTER_CUBIC | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE), (0, 0), 3)
SX, SY = 111.32 * math.cos(math.radians(38.575)), KY
for c in cv2.findContours((u < 0).astype(np.uint8), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)[0]:
    c = c[:, 0].astype(float)
    if abs(cv2.contourArea(c.astype(np.float32))) * (G['cell'] / U) ** 2 < .012 or len(c) < 30: continue
    for _ in range(3): c = (np.roll(c, 1, 0) + 2 * c + np.roll(c, -1, 0)) / 4     # the pixel steps come out, the bends stay
    la, lo = 38.575 + (G['y0'] + c[:, 1] / U * G['cell']) / SY, -121.49 + (G['x0'] + c[:, 0] / U * G['cell']) / SX
    p = [(*W(a, o), 0, 0) for a, o in zip(la, lo)]; half = len(p) // 2; r = np.vstack([thin(p[:half + 1], .0022), thin(p[half:] + p[:1], .0022)[1:]])
    edge = (c[:, 0].min() < 2) | (c[:, 1].min() < 2); out.append((4, r))
cnt = np.array([len(p) for _, p in out]); P = np.vstack([p for _, p in out]); q = lambda v: np.round(v * 2000)
x, z = q(P[:, 0] - X0), q(P[:, 1] - Z0); ok = (x >= 0) & (z >= 0) & (x < 65535) & (z < 65535); print('outside', (~ok).sum()); x, z = np.clip(x, 0, 65535), np.clip(z, 0, 65535)
raw = np.array([len(out), 0], '<u2').tobytes() + bytes(k for k, _ in out) + b'\0' * (len(out) % 2) + cnt.astype('<u2').tobytes() + x.astype('<u2').tobytes() + z.astype('<u2').tobytes() + np.round(P[:, 2] * 4).clip(0, 255).astype('u1').tobytes() + np.round(P[:, 3] * 5000).clip(0, 255).astype('u1').tobytes()
open(cali + '/ground/sac-ways.bin.gz', 'wb').write(gzip.compress(raw, 9, mtime=0))
print('X0 Z0', X0, Z0, 'lines', len(out), 'points', len(P), {k: int(sum(len(p) for q_, p in out if q_ == k)) for k in range(5)}, os.path.getsize(cali + '/ground/sac-ways.bin.gz'))
# picture to check by eye
im = np.full((1600, 1600, 3), 235, np.uint8); f = lambda p: np.round((p[:, :2] - [CX, CZ]) * 1600 / 14 + 800).astype(np.int32)
for k, p in out: cv2.polylines(im, [f(p)], False, [(170, 170, 170), (60, 150, 60), (200, 100, 0), (0, 0, 200), (160, 120, 0)][k], 2 if k > 2 else 1, cv2.LINE_AA)
for k, p in out:
    if k < 4:
        for (a, b, *_), h in zip(f(p), p[:, 3]):
            if h > .002: cv2.circle(im, (int(a), int(b)), 2, (0, int(h * 9000) % 256, 0), -1)
cv2.imwrite(sys.argv[3] if len(sys.argv) > 3 else cache + '/../sac-ways.png', im)
