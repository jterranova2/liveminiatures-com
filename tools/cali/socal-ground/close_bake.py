"""Bake the central Los Angeles close-up (cali/la-city.js) from close_extract.py's OpenStreetMap cut, the cached heights and land cover.
   python close_bake.py <cache> <repo>/cali/ground-socal [picture.png]      needs numpy, opencv, pillow; under 1 GB
   la-close.bin.gz       hills, land cover, streets, parks and lots, rail, single trees, and the outlines of large and tall buildings
   la-homes.bin.gz       smaller buildings as turned boxes: everything downtown first; all a phone gets
   la-homes-more.bin.gz  the rest, desktop only
   Real: every outline, place, size, mapped height (93 in 100 buildings have one) and street. Estimated: a height where none is mapped, from the
   mapped storeys, else from what the building is; street widths from the mapped lanes. Buildings under 60 square metres (sheds, garages) are left out.
   File layout: u32 length of a JSON directory, the directory { meta, arrays: { name: [type, count, offset] } }, then the arrays:
   u8 as is; u16 its low bytes and then its high bytes; i16 the same after a zigzag (0, -1, 1, -2 ...)."""
import sys, os, json, math, gzip, glob, pickle, heapq, collections
import numpy as np, cv2
from PIL import Image
cache, out = sys.argv[1] + '/socal', sys.argv[2]; cv2.setNumThreads(1)
S, N, W, E = 34.003, 34.150, -118.355, -118.205; KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57
X0, X1, Z0, Z1 = (W + 119.4) * KX, (E + 119.4) * KX, (37.2 - N) * KY, (37.2 - S) * KY; REAL = math.cos(math.radians(34.06)) / math.cos(math.radians(37.2))      # real metres east-west per drawn metre
M = lambda p: np.c_[(p[:, 0] + 119.4) * KX - X0, (37.2 - p[:, 1]) * KY - Z0] * 1000          # metres in the page's own frame, from the box corner
WM, HM = (X1 - X0) * 1000, (Z1 - Z0) * 1000; at = lambda la, lo: M(np.array([[lo, la]]))[0]
D = pickle.load(open(cache + '/la-close-osm.pkl', 'rb')); ways, rels = D['ways'], D['rels']; core = at(34.0500, -118.2560)
def write(name, meta, arrays):
    raw, d = b'', {}
    for k, a in arrays.items():
        a = np.asarray(a); d[k] = [{'uint8': 'u8', 'uint16': 'u16', 'int16': 'i16'}[a.dtype.name], len(a), len(raw)]
        if a.dtype.name == 'int16': v = a.astype(int); a = ((v << 1) ^ (v >> 15)).astype('<u2')          # small steps either way become small numbers
        raw += a.tobytes() if a.dtype.name == 'uint8' else (a & 255).astype('u1').tobytes() + (a >> 8).astype('u1').tobytes()          # low bytes, then high bytes: far easier to compress
    j = json.dumps(dict(meta=meta, arrays=d), separators=(',', ':')); j += ' ' * (-len(j) % 4)
    open(f'{out}/{name}.bin.gz', 'wb').write(gzip.compress(len(j).to_bytes(4, 'little') + j.encode() + raw, 9, mtime=0))
    print(name, round(os.path.getsize(f'{out}/{name}.bin.gz') / 1000), 'KB', {k: len(a) for k, a in arrays.items()})
def steps(pts, unit):          # points as wrapped steps, lines in map order so the steps stay short
    q = np.round(np.vstack(pts) / unit).clip(0, 65535).astype(np.int64); d = np.diff(q, axis=0, prepend=0).astype(np.int16); return d[:, 0], d[:, 1]
def order(items, key): return sorted(items, key=lambda t: (int(key(t)[1] // 500), int(key(t)[0] // 100) * (1 if int(key(t)[1] // 500) % 2 else -1)))
def thin(p, tol, S_=(1, 1)):
    a = np.asarray(p, float); s = a[:, :len(S_)] * S_; keep = np.zeros(len(a), bool); keep[[0, -1]] = True; todo = [(0, len(a) - 1)]
    while todo:
        i, j = todo.pop()
        if j - i < 2: continue
        d = s[j] - s[i]; t = np.clip((s[i + 1:j] - s[i]) @ d / max(1e-12, d @ d), 0, 1); e = np.linalg.norm(s[i + 1:j] - s[i] - t[:, None] * d, axis=1); m = int(e.argmax())
        if e[m] > tol: keep[i + 1 + m] = True; todo += [(i, i + 1 + m), (i + 1 + m, j)]
    return a[keep]
def ring_thin(p, tol):
    p = p[:-1] if len(p) > 3 and np.allclose(p[0], p[-1]) else p
    if len(p) < 4: return p
    k = int(np.argmax(np.hypot(*(p - p[0]).T))); return np.vstack([thin(p[:k + 1], tol), thin(np.vstack([p[k:], p[:1]]), tol)[1:-1]])
area = lambda p: abs(np.dot(p[:, 0], np.roll(p[:, 1], -1)) - np.dot(np.roll(p[:, 0], -1), p[:, 1])) / 2 * REAL
def num(t):
    try: return float((t or '0').split()[0].replace('m', ''))
    except ValueError: return 0.0
def edge(q, r=4000):          # metres in from the rim, a rectangle with round corners (rimKm in la-city.js)
    x, z = abs(q[0] - WM / 2) - WM / 2 + r, abs(q[1] - HM / 2) - HM / 2 + r; return r - math.hypot(max(x, 0), max(z, 0)) - min(max(x, z), 0)
def inside(q, pad=0): return edge(q) > pad
def outlines():          # every closed outline with its tags: single ways, and the outer rings of relations joined end to end
    for a, (t, shut, p) in ways.items():
        if t and shut: yield a, t, p
    for a, t, mem in rels:
        seg = [ways[i][2] for i, ro in mem if ro != 'inner' and i in ways]
        while seg:
            r = seg.pop()
            while not np.array_equal(r[0], r[-1]):
                for n_, s in enumerate(seg):
                    if np.array_equal(s[0], r[-1]): r = np.vstack([r, s[1:]]); break
                    if np.array_equal(s[-1], r[-1]): r = np.vstack([r, s[::-1][1:]]); break
                else: break
                seg.pop(n_)
            if len(r) > 3: yield -a, t, r

closed = lambda _=list(outlines()): _

# ---- hills: 90 m grid, half metre steps; the fine part is calmed so a real bank does not become a cliff at the map's tall scale
n11 = 2048 * 256; hw, hh = round(WM / 90) + 1, round(HM / 90) + 1; lon, lat = np.linspace(W, E, hw), np.linspace(N, S, hh)
tx, ty = (lon + 180) / 360 * n11 - .5, (1 - np.arcsinh(np.tan(np.radians(lat))) / math.pi) / 2 * n11 - .5; ax, ay = int(tx[0] // 256), int(ty[0] // 256)
mos = np.zeros(((int(ty[-1] // 256) - ay + 1) * 256, (int(tx[-1] // 256) - ax + 1) * 256), np.float32)
for j in range(mos.shape[0] // 256):
    for i in range(mos.shape[1] // 256): a = np.asarray(Image.open(f'{cache}/dem11/{ax + i}_{ay + j}.png').convert('RGB')).astype(np.float32); mos[j * 256:j * 256 + 256, i * 256:i * 256 + 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
mos = cv2.GaussianBlur(mos, (0, 0), .9); broad = cv2.GaussianBlur(mos, (0, 0), 4); mos = broad + (mos - broad) * .7
gx, gy = np.meshgrid((tx - ax * 256).astype(np.float32), (ty - ay * 256).astype(np.float32)); dem = np.round(cv2.remap(mos, gx, gy, cv2.INTER_LINEAR).clip(0) * 2).astype(int); print('dem', dem.min() / 2, dem.max() / 2, dem.shape)
# ---- satellite land cover, about 28 x 37 m a cell: 1 trees, 2 grass, 3 scrub
c = np.load(cache + '/cover-wide-N33W120.npy', mmap_mode='r'); n = c.shape[0] / 3; cw, ch = round((E - W) * n), round((N - S) * n); ix = ((np.linspace(W, E, cw, endpoint=False) + .5 * (E - W) / cw + 120) * n).astype(int); iy = ((36 - np.linspace(N, S, ch, endpoint=False) + .5 * (N - S) / ch) * n).astype(int)
s = np.array(c[iy[0]:iy[-1] + 1, ix[0]:ix[-1] + 1])[np.ix_(iy - iy[0], ix - ix[0])]; cover = np.select([s == 10, s == 30, s == 20], [1, 2, 3], 0).astype(np.uint8)

# ---- streets, as in ../norcal-ground/sac_ways.py: 0 main street, 1 avenue, 2 ramp, 3 freeway, with raised decks where OpenStreetMap has a bridge
KIND = {'motorway': 3, 'trunk': 3, 'motorway_link': 2, 'trunk_link': 2, 'primary': 1, 'primary_link': 0, 'secondary': 0, 'secondary_link': 0, 'tertiary': 0}; MINI = {'residential', 'unclassified', 'living_street', 'tertiary_link'}
def width(t, k): l = t.get('lanes', ''); l = int(l) if l.isdigit() else {3: 4, 2: 1, 1: 4, 0: 3 if t['highway'] == 'secondary' else 2}[k]; return min(l, 7) * (3.7 if k > 1 else 3.3) + (5.5 if k == 3 else 3.0 if k == 2 else 2.5)
def runs(p):
    ok = ~np.isnan(p[:, 0]); q = M(p); ok &= (q > 0).all(1) & (q[:, 0] < WM) & (q[:, 1] < HM); i = 0
    while i < len(q):
        j = i
        while j < len(q) and ok[j]: j += 1
        if j - i > 1: yield q[i:j]
        i = max(j, i + 1)
W_, mini, rail = [], [], []
for a, (t, shut, p) in ways.items():
    if not t or t.get('tunnel') == 'yes' or t.get('area') == 'yes': continue
    h = t.get('highway'); k = KIND.get(h)
    if k is None:
        if h in MINI: mini += [thin(q, 3) for q in runs(p)]
        elif t.get('railway') == 'rail': rail += [thin(q, 1.5) for q in runs(p)]
        continue
    for q in runs(p):
        r = [tuple(q[0])]
        for u, v in zip(q, q[1:]):
            m = max(1, math.ceil(math.dist(u, v) / 45)) if k > 1 else 1; r += [tuple(u + (v - u) * i / m) for i in range(1, m + 1)]
        r = [(round(x, 2), round(z, 2)) for x, z in r]; L = sum(math.dist(u, v) for u, v in zip(r, r[1:])); lay = t.get('layer', '1'); lay = int(lay) if lay.lstrip('-').isdigit() else 1
        W_.append(dict(k=k, p=r, w=width(t, k), h=.0125 * max(1, min(3, lay)) * min(1, L / 50) if t.get('bridge') not in (None, 'no') else 0))
H, adj = {}, {}
for w in W_:
    if w['h']:
        for p in w['p']: H[p] = max(H.get(p, 0), w['h'])
    if w['k'] > 1:
        for u, v in zip(w['p'], w['p'][1:]): d = math.dist(u, v) / 1000; adj.setdefault(u, []).append((v, d)); adj.setdefault(v, []).append((u, d))
fixed = set(H); pq = [(-h, p) for p, h in H.items()]; heapq.heapify(pq)
while pq:
    h, p = heapq.heappop(pq); h = -h
    if h < H.get(p, 0): continue
    for b, d in adj.get(p, ()):
        q = h - d * .085
        if b not in fixed and q > H.get(b, 0): H[b] = q; heapq.heappush(pq, (-q, b))
lines = []
for k in (0, 1, 2, 3):
    Q = [w for w in W_ if w['k'] == k]; st, en = {}, {}
    for i, w in enumerate(Q): st.setdefault(w['p'][0], []).append(i); en.setdefault(w['p'][-1], []).append(i)
    nxt = lambda i: (lambda c: c[0] if len(c) == 1 and len(en[Q[i]['p'][-1]]) == 1 else None)(st.get(Q[i]['p'][-1], [])); has = {nxt(i) for i in range(len(Q))}; used = set()
    for i in [i for i in range(len(Q)) if i not in has] + list(range(len(Q))):
        pts = []
        while i is not None and i not in used: used.add(i); w = Q[i]; pts += [(x, z, w['w'], H.get((x, z), 0) if k > 1 or w['h'] else 0) for x, z in w['p'][1 if pts else 0:]]; i = nxt(i)
        if len(pts) > 1: lines.append((k, thin(pts, 1.0 if k > 1 else 1.6, (1, 1, .6, 350))))
main = [l for k in (0, 1, 2, 3) for l in order([l for l in lines if l[0] == k], lambda l: l[1][0])]; mini = order(mini, lambda p: p[0]); rail = order(rail, lambda p: p[0])

# ---- parks, lots and water
def ground_kind(t):
    if t.get('natural') == 'water' or t.get('waterway') == 'riverbank': return 10 if t.get('water') == 'river' or t.get('waterway') == 'riverbank' or 'River' in t.get('name', '') else 9
    l, u = t.get('leisure'), t.get('landuse')
    if l in ('pitch', 'track'): return 4
    if l in ('park', 'garden', 'nature_reserve', 'dog_park'): return 1
    if l == 'golf_course': return 2
    if u == 'cemetery' or t.get('amenity') == 'grave_yard': return 3
    if u in ('grass', 'recreation_ground', 'village_green', 'meadow'): return 1
    if t.get('amenity') == 'parking' and 'building' not in t and t.get('parking', 'surface') == 'surface': return 5
    if u in ('industrial', 'railway', 'construction', 'depot'): return 6
    if u in ('commercial', 'retail'): return 7
    if t.get('amenity') in ('school', 'university', 'college', 'hospital'): return 8
    return 11 if t.get('natural') in ('wood', 'scrub') else 0
RANK = {11: 0, 8: 1, 7: 1, 6: 1, 1: 2, 2: 2, 3: 2, 5: 3, 4: 4, 9: 5, 10: 5}; polys = []
for a, t, p in closed():
    k = ground_kind(t)
    if not k: continue
    q = M(p[~np.isnan(p[:, 0])])
    if len(q) < 4 or q[:, 0].max() < 0 or q[:, 1].max() < 0 or q[:, 0].min() > WM or q[:, 1].min() > HM: continue
    q = q.clip(0, [WM, HM]); A = area(q)
    if A < {5: 2200, 4: 900, 9: 600, 10: 600}.get(k, 2500): continue
    q = ring_thin(q, 3.5 if A < 40000 else 6)
    if len(q) > 2: polys.append((k, q))
polys = [p for r in range(6) for p in order([p for p in polys if RANK[p[0]] == r], lambda p: p[1][0])]

# ---- the bowls, as reach in metres every 5 degrees from the middle of the field: inner edge (field) and outer edge (stand)
def reach(p, c):
    p = np.vstack([p, p[:1]]) - c; r = []
    for i in range(72):
        an = i * math.pi / 36; d = np.array([math.cos(an), math.sin(an)]); best = 0
        for u, v in zip(p, p[1:]):
            e = v - u; k = d[0] * -e[1] + d[1] * e[0]
            if abs(k) < 1e-9: continue
            s_ = (u[0] * -e[1] + u[1] * e[0]) / k; q = (d[0] * u[1] - d[1] * u[0]) / k * 1
            if s_ > 0 and -1e-6 <= ((s_ * d - u) @ e) / (e @ e) <= 1 + 1e-6: best = max(best, s_)
        r.append(round(best, 1))
    return r
def pitch(la, lo, sport, big):
    c = at(la, lo); g = [(area(M(p)), M(p)) for a, t, p in closed() if t.get('leisure') in ('pitch', 'track') and not np.isnan(p).any() and math.dist(M(p).mean(0), c) < 160 and (sport in t.get('sport', '') or not sport)]
    return max(g, key=lambda x: x[0])[1] if g else None
bowls = {}
def bowl(name, outer, field):
    if field is None: print('no field', name); return
    c = field.mean(0); bowls[name] = dict(x=round(c[0], 1), z=round(c[1], 1), field=reach(field, c), rim=reach(outer, c)); print(name, 'field', min(bowls[name]['field']), max(bowls[name]['field']), 'rim', min(bowls[name]['rim']), max(bowls[name]['rim']))
bowl('dodger', M(ways[1353249584][2]), pitch(34.0738, -118.2400, 'baseball', 1)); bowl('coliseum', M(ways[443675312][2]), pitch(34.01394, -118.28813, '', 1)); bowl('bmo', M(ways[727710251][2]), M(ways[727710252][2]))
rings = {k: [round(float(v), 1) for v in ring_thin(M(ways[i][2]), .6).ravel()] for k, i in dict(arena=428021739, disney=425993488, observatory=422130705).items()}


def in_bowl(m): return any((lambda d: math.hypot(*d) < .9 * b['rim'][round(math.degrees(math.atan2(d[1], d[0])) / 5) % 72])((m[0] - b['x'], m[1] - b['z'])) for b in bowls.values())

# ---- buildings
WORKS, SHOPS = {'industrial', 'warehouse', 'factory', 'service', 'hangar', 'storage_tank', 'parking', 'garages', 'transportation'}, {'retail', 'commercial', 'office', 'hotel', 'church', 'school', 'university', 'hospital', 'apartments', 'college', 'civic', 'government', 'museum', 'public', 'dormitory'}
SKIP = {422130705, 422141102, 428021739, 425993505, 6333150, 10070751}          # landmarks la-landmarks.js draws: observatory, Capitol Records, arena, Disney Hall, BMO Stadium
# the mapped height is the clock tower's or the spire's, so the roof gets its own (metres)
ROOF = {-1483140: 13, 496246723: 283}; TONE = {-6333145: 3, 23973401: 3, 496246723: 4}          # Union Station, Wilshire Grand; City Hall and U.S. Bank Tower are pale stone, Wilshire Grand blue glass
def height(t, A):
    h = num(t.get('height')) or num(t.get('building:levels')) * (3.0 if t.get('building') == 'parking' else 3.6 if t.get('building') in SHOPS and t.get('building') != 'apartments' else 3.2)
    if h: return h
    b = t.get('building', ''); return 9.0 if b in ('apartments', 'office', 'hotel') else 8.0 if b in WORKS | SHOPS else 5.0 if A < 300 else 7.0
B, parts = [], []
for a, t, p in closed():
    if 'building' not in t and 'building:part' not in t: continue
    if np.isnan(p).any(): continue
    q = M(p); m = q.mean(0)
    if not inside(m, 250) or abs(a) in SKIP or in_bowl(m) or t.get('building') in ('no', 'roof', 'construction', 'ruins', 'carport', 'shed') and num(t.get('height')) < 20: continue
    A = area(q); (B if 'building' in t else parts).append(dict(id=a, t=t, q=q, m=m, A=A, h=ROOF.get(a) or height(t, A) if 'building' in t else num(t.get('height')) or num(t.get('building:levels')) * 3.6, lo=num(t.get('min_height'))))
print('buildings in the box', len(B), 'parts', len(parts))
# a building drawn in parts: the parts carry its shape, and the whole outline is only the low base between them
grid = collections.defaultdict(list)
for i, b in enumerate(B):
    if b['A'] > 300:
        for cx in range(int(b['q'][:, 0].min() // 200), int(b['q'][:, 0].max() // 200) + 1):
            for cz in range(int(b['q'][:, 1].min() // 200), int(b['q'][:, 1].max() // 200) + 1): grid[cx, cz].append(i)
for p in parts:
    if p['h'] < 6 or p['A'] < 60: continue
    c = cv2.minAreaRect(p['q'].astype(np.float32))[0]
    for i in grid[int(c[0] // 200), int(c[1] // 200)]:
        if cv2.pointPolygonTest(B[i]['q'].astype(np.float32).reshape(-1, 1, 2), c, False) >= 0: B[i].setdefault('parts', []).append(p); break
tall, small = [], []; rng = np.random.default_rng(5)
for b in B:
    t, A, h = b['t'], b['A'], b['h']; k = t['building']; use = 2 if k in WORKS else 1 if k in SHOPS and not (A < 260 and h < 9 and k == 'apartments') or A >= 300 or h >= 12 else 0
    ps = [p for p in b.get('parts', []) if p['h'] > 0]
    use = TONE.get(b['id'], use)
    if ps:
        if b['id'] in ROOF:
            for p in ps: p['h'] = min(p['h'], ROOF[b['id']]) if p['A'] > 100 else p['h']
        for p in ps:          # a pointed roof starts where the part under it ends
            if p['t'].get('roof:shape') == 'pyramidal': p['lo'] = max((o['h'] for o in ps if o['h'] < p['h']), default=0); p['tip'] = 1
        cov = sum(p['A'] for p in ps if not p['lo']) / A; low = min((p['h'] for p in ps if not p['lo']), default=h)
        if max(p['h'] for p in ps) >= .7 * h or h <= 25:
            for p in ps: tall.append((p['q'], p['h'], 0 if p['h'] < p['lo'] + 1 else p['lo'], use, b['id'], 2 if p.get('tip') else 1))
            if cov > .9: continue
            h = min(h, low, 20) if h > 25 else h
        tall.append((b['q'], h, 0, use, b['id'], 1)); continue
    if A < 60: continue
    if h >= 20 or A >= 3000 or (A >= 1500 and A / REAL < .72 * np.prod(cv2.minAreaRect(b['q'].astype(np.float32))[1])): tall.append((b['q'], h, 0, use, b['id'], 0)); continue
    if A < 78 and use == 0: continue
    # the outer blocks thin out toward the rim, so the detail does not end in a line
    e = edge(b['m'])
    if e < 1700 and rng.random() > ((e - 250) / 1450) ** .8: continue
    (cx, cz), (w, d), r = cv2.minAreaRect(b['q'].astype(np.float32)); f = min(1, math.sqrt(A / REAL / max(1, w * d)))
    small.append((cx, cz, w * f, d * f, (-math.radians(r)) % math.pi, h, use))
def tall_ring(q, big): r = ring_thin(q, 1.6 if not big else 3.0); return r if len(r) > 2 else q[:-1]
tall = [(tall_ring(q, area(q) > 6000), h, lo, u, g, p) for q, h, lo, u, g, p in tall]; tall = order(tall, lambda t: t[0][0]); gid = {g: i for i, g in enumerate(dict.fromkeys(t[4] for t in tall))}
print('outlines', len(tall), 'points', sum(len(t[0]) for t in tall), 'boxes', len(small), collections.Counter(s[6] for s in small))

tr = D['trees']; tr = M(tr); tr = tr[[inside(q, 100) for q in tr]]; tr = np.array(order(list(tr), lambda q: q))
P = {}; q16 = lambda v: np.array(v, '<u2'); u8 = lambda v: np.round(np.array(v, float)).clip(0, 255).astype('u1')
P['dem'] = np.diff(dem, axis=1, prepend=0).astype('<i2').ravel(); P['cover'] = cover.ravel()
P['wayK'] = u8([k for k, _ in main]); P['wayN'] = q16([len(p) for _, p in main]); P['wayX'], P['wayZ'] = steps([p[:, :2] for _, p in main], 1); a = np.vstack([p for _, p in main]); P['wayW'], P['wayH'] = u8(a[:, 2] * 4), u8(a[:, 3] * 5000)
P['miniN'] = q16([len(p) for p in mini]); P['miniX'], P['miniZ'] = steps(mini, 2); P['railN'] = q16([len(p) for p in rail]); P['railX'], P['railZ'] = steps(rail, 2)
P['polyK'] = u8([k for k, _ in polys]); P['polyN'] = q16([len(p) for _, p in polys]); P['polyX'], P['polyZ'] = steps([p for _, p in polys], 2)
P['tallN'] = q16([len(t[0]) for t in tall]); P['tallX'], P['tallZ'] = steps([t[0] for t in tall], 1); P['tallH'] = q16([round(t[1] * 4) for t in tall]); P['tallB'] = q16([round(t[2] * 4) for t in tall]); P['tallU'] = u8([t[3] for t in tall]); P['tallG'] = q16([gid[t[4]] for t in tall]); P['tallP'] = u8([t[5] for t in tall])
P['treeX'], P['treeZ'] = steps([tr], 2)
write('la-close', dict(x0=X0, x1=X1, z0=Z0, z1=Z1, hw=hw, hh=hh, cw=cw, ch=ch, bowls=bowls, rings=rings), P)
side = lambda v, use: u8(np.where(use == 0, np.round(v / 1.5) * 1.5, v))          # houses to the nearest metre and a half
def homes(name, L):
    C = 128; nw = math.ceil(WM / C); nh = math.ceil(HM / C); L = sorted(L, key=lambda b: (int(b[1] // C) * nw + int(b[0] // C), b[1])); per = np.zeros(nw * nh, 'u1'); z, last, was = [], -1, 0
    for b in L:
        c_ = int(b[1] // C) * nw + int(b[0] // C); per[c_] += 1; v = int(b[1] % C); z.append(v - was if c_ == last else v); last, was = c_, v
    a = np.array(L, float); write(name, dict(nw=nw), dict(per=per, x=u8(np.floor(a[:, 0] % C)), z=u8(z), w=side(a[:, 2], a[:, 6]), d=side(a[:, 3], a[:, 6]), r=(np.round(a[:, 4] / math.pi * 64).astype(int) % 64).astype('u1'), h=u8(a[:, 5] * 2 // 2 * 2), use=u8(a[:, 6])))
dist = lambda b: math.dist(b[:2], core); pick = lambda b: b[2] * b[3] > 500 or b[5] >= 11 or dist(b) < 1300; first = [b for b in small if pick(b)]; rest = [b for b in small if not pick(b)]
rest.sort(key=dist); near = max(0, int(os.environ.get('NEAR', 14500)) - len(first)); first += rest[:near]; rest = rest[near:]; rest = rest[:int(os.environ.get('REST', 95500))]
homes('la-homes', first); homes('la-homes-more', rest); print('near', len(first), 'more', len(rest), 'main', len(main), len(a), 'mini', len(mini), sum(map(len, mini)), 'polys', len(polys), collections.Counter(k for k, _ in polys), 'trees', len(tr), 'cover', np.bincount(cover.ravel()))
if len(sys.argv) > 3:
    k = 2400 / WM; im = np.full((round(HM * k), 2400, 3), 225, np.uint8); f = lambda p: np.round(np.asarray(p)[:, :2] * k * 8).astype(np.int32)
    for q, p in polys: cv2.fillPoly(im, [f(p)], {1: (120, 190, 140), 9: (190, 130, 60), 10: (190, 130, 60), 5: (190, 190, 200)}.get(q, (200, 215, 215)), cv2.LINE_AA, 3)
    for p in mini: cv2.polylines(im, [f(p)], False, (180, 180, 180), 1, cv2.LINE_AA, 3)
    for q, p in main: cv2.polylines(im, [f(p)], False, [(120, 120, 120), (60, 130, 60), (200, 100, 0), (0, 0, 200)][q], 2 if q > 2 else 1, cv2.LINE_AA, 3)
    for b in first + rest: cv2.fillPoly(im, [np.round(cv2.boxPoints(((b[0], b[1]), (b[2], b[3]), -math.degrees(b[4]))) * k * 8).astype(np.int32)], (120, 90, 90) if b[6] else (90, 120, 160), cv2.LINE_AA, 3)
    for t in tall: cv2.fillPoly(im, [f(t[0])], (60, 60, min(255, int(t[1]))), cv2.LINE_AA, 3)
    cv2.imwrite(sys.argv[3], im)
