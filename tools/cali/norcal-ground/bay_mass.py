"""Input for the Bay Area's city blocks (../socal-ground/blocks.py, area bay): streets and land use in the Southern California format, and
   how much building stands on each 50 m cell.
   python -I bay_mass.py <cache> <cali folder> <tall.json> <out folder>      writes bay-osm.npz and bay-mass.npz; under 1.5 GB
   cache: the norcal-ground cache (fetch.py). tall.json: Overpass, every Bay building of 6 floors or 20 m and up, with its outline.
   Real: streets, uses, San Francisco's buildings with their heights (bay-public-data/sf-blocks.bin) and the tall ones everywhere.
   Estimated: all other buildings. They are not in the cache, so their share of the land comes from the satellite's built-up cover and how
   closely the real home streets lie, and their height from use (homes 6 m, shops 9 m, works 9 m, more between a downtown's towers)."""
import sys, os, json, glob, math, gc
import numpy as np, cv2
cache, cali, tall_, out = sys.argv[1:5]; f32 = np.float32
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57; C = .05; LX, LZ = (-119.00 + 119.4) * KX, (37.2 - 34.42) * KY      # the Los Angeles grid, shared by every block file
BOX = S, N, W, E = 37.12, 38.52, -122.90, -121.12
X0, Z0 = LX + math.floor(((W + 119.4) * KX - LX) / C + 1e-6) * C, LZ + math.floor(((37.2 - N) * KY - LZ) / C + 1e-6) * C
GW, GH = int(((E + 119.4) * KX - X0) / C) + 1, int(((37.2 - S) * KY - Z0) / C) + 1; SH = (GH, GW)
f_osm = out + '/bay-osm.npz'
if not os.path.exists(f_osm):
    P = {}; seen = set(); ll = lambda g: np.array([(q['lon'], q['lat']) for q in g if q], np.float64)
    def put(k, a):
        if len(a) > 1 and a[:, 0].max() > W and a[:, 0].min() < E and a[:, 1].max() > S and a[:, 1].min() < N: P.setdefault(k, []).append(a)
    for p in sorted(sum((glob.glob(f'{cache}/osm/{n}-*.json') for n in ('land', 'landsw', 'minor', 'main')), [])):
        with open(p, encoding='utf-8') as f: els = json.load(f)['elements']
        for e in els:
            i = (e['type'], e['id'])
            if i in seen: continue
            seen.add(i); t = e.get('tags', {}); h = t.get('highway'); g = e.get('geometry')
            if h:
                if g and t.get('tunnel') != 'yes': put('link' if h.endswith('_link') else h if h in ('motorway', 'trunk', 'primary', 'secondary', 'tertiary') else 'minor', ll(g))
                continue
            k = {'park': 'park', 'golf_course': 'golf', 'nature_reserve': 'reserve'}.get(t.get('leisure')) or {'industrial': 'ind', 'commercial': 'com', 'retail': 'com', 'cemetery': 'cem', 'salt_pond': 'salt'}.get(t.get('landuse')) or ('water' if t.get('natural') == 'water' else None) or t.get('aeroway')
            if not k or t.get('intermittent') == 'yes': continue
            if g: put(k, ll(g))
            else: [put(k, ll(m['geometry'])) for m in e.get('members', []) if m.get('geometry') and m.get('role') != 'inner' and m['geometry'][0] == m['geometry'][-1]]
        del els; gc.collect(); print(os.path.basename(p), {k: len(v) for k, v in P.items()}, flush=True)
    np.savez_compressed(f_osm, **{k + '_xy': np.concatenate(v) for k, v in P.items()}, **{k + '_n': np.array([len(a) for a in v]) for k, v in P.items()})
Q = np.load(f_osm); blur = lambda a, km: cv2.GaussianBlur(a.astype(f32), (0, 0), km / C)
cell = lambda a: np.stack([((a[:, 0] + 119.4) * KX - X0) / C, ((37.2 - a[:, 1]) * KY - Z0) / C], 1)
get = lambda k: np.split(cell(Q[k + '_xy']), np.cumsum(Q[k + '_n'])[:-1])
def fill(k): m = np.zeros(SH, np.uint8); [cv2.fillPoly(m, [np.round(a * 16).astype(np.int32)], 1, cv2.LINE_8, 4) for a in get(k)]; return m > 0
def lines(k): m = np.zeros(SH, np.uint8); cv2.polylines(m, [np.round(a * 16).astype(np.int32) for a in get(k)], False, 1, 1, cv2.LINE_8, 4); return m
lat = 37.2 - (Z0 + (np.arange(GH) + .5) * C) / KY; lon = (X0 + (np.arange(GW) + .5) * C) / KX - 119.4
cv = np.load(f'{cache}/cover-N36W123.npy', mmap_mode='r'); iy = ((39 - lat) / 3 * cv.shape[0]).astype(int); ix = ((lon + 123) / 3 * cv.shape[1]).astype(int)
built = blur(np.asarray(cv[iy.min():iy.max() + 1])[iy - iy.min()][:, ix] == 50, .06)
lanes = blur(lines('minor') | lines('tertiary'), .22); built = np.maximum(built, .8 * np.clip((lanes - .13) / .15, 0, 1))      # leafy towns such as Palo Alto look like woods from above: there the streets tell                         # 0.12 loose hills, 0.3 a usual suburb, 0.45 a tight old grid
ind, com, air = fill('ind'), fill('com'), fill('aerodrome')
A = C * C; share = built * np.where(ind, .36, np.where(com, .30, .06 + .60 * np.clip(lanes, 0, .5))) * ~air; high = np.where(ind | com, 9., 6.2)
area = np.zeros(SH, 'f8'); vol = np.zeros(SH, 'f8'); works = np.zeros(SH, 'f8')
def add(m, x, z, v):
    i, j = ((x - X0) / C).astype(int), ((z - Z0) / C).astype(int); ok = (i >= 0) & (j >= 0) & (i < GW) & (j < GH); np.add.at(m, (j[ok], i[ok]), v[ok])
# San Francisco: every building's box and height
m = json.load(open(cali + '/bay-public-data/sf-map.json'))['meta']; n = m['blocks']; b = open(cali + '/bay-public-data/sf-blocks.bin', 'rb').read(); g = lambda t, o: np.frombuffer(b, t, n, o * n).astype('f8')
bx, by, w, d, h = g('<i2', 0) / 1000, g('<i2', 2) / 1000, g('u1', 4) / 2000, g('u1', 5) / 2000, g('<u2', 7) / 10
x, z = (-122.175 + bx / (111.32 * math.cos(math.radians(37.775))) + 119.4) * KX, (37.2 - 37.775 - by / KY) * KY
sf = np.zeros(SH, 'f8'); add(sf, x, z, w * d); sv = np.zeros(SH, 'f8'); add(sv, x, z, w * d * h); own = blur(sf, .25) / A > .02; print('San Francisco', n, 'height pct', np.percentile(h, [5, 50, 95, 99.9]), 'land km2', own.sum() * A)
# the tall ones everywhere else
ta, tv, seen = np.zeros(SH, 'f8'), np.zeros(SH, 'f8'), 0
for e in json.load(open(tall_, encoding='utf-8'))['elements']:
    t = e['tags']; q = lambda k: float(t.get(k, '0').split()[0].replace('m', '').replace("'", '')) if t.get(k) else 0.
    try: hh = q('height') or q('building:levels') * 3.4
    except ValueError: continue
    if not e.get('geometry') or not 18 < hh < 330: continue
    p = cell(np.array([(v['lon'], v['lat']) for v in e['geometry']])) * C; c = p.mean(0); o = p - c; s = abs(np.dot(o[:-1, 0], o[1:, 1]) - np.dot(o[1:, 0], o[:-1, 1])) / 2
    if s < .05: add(ta, np.array([c[0] + X0]), np.array([c[1] + Z0]), np.array([s])); add(tv, np.array([c[0] + X0]), np.array([c[1] + Z0]), np.array([s * hh])); seen += 1
centre = np.clip(blur(ta, .34) / A / .07, 0, 1)                               # between a downtown's tall buildings the unmapped rest stands closer and higher
share += (np.maximum(share, .42 * built) - share) * centre; high = high + 6 * centre
area = np.where(own, sf, ta + share * A); known = np.where(own, sf, ta); vol = np.where(own, sv, tv + 0); work = np.where(ind | com, area, 0) * ~own
# blocks.py wants the estimate as mass on its own, so nothing estimated is ever counted as measured
np.savez_compressed(out + '/bay-mass.npz', box=np.array(BOX), area=area.astype('f4'), known=known.astype('f4'), vol=vol.astype('f4'), work=work.astype('f4'), high=np.where(own, 6.2, high).astype('f4'))
print('grid', SH, 'tall', seen, 'measured share', known.sum() / area.sum(), 'built km2', (built > .5).sum() * A)
