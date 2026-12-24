"""Land cover and land use around downtown Sacramento, one byte per WorldCover cell (about 29 x 37 m).
   python -I sac_cover.py <cache> <repo>/cali
   Writes ground/sac-cover.bin.gz and ground/sac-cover.json. Needs numpy, opencv.
   bits: 1 tree cover (kept off the main roads), 2 grass, 4 industrial land, 8 shops and offices, 16 park or golf, 32 bare ground
   Sources: ESA WorldCover 2021 (CC BY 4.0), OpenStreetMap (ODbL), both from fetch.py's cache."""
import sys, os, json, gzip, glob
import numpy as np, cv2
cache, cali = sys.argv[1], sys.argv[2]
S, N, W, E = 38.485, 38.668, -121.612, -121.368
c = np.load(cache + '/cover-N36W123.npy', mmap_mode='r'); n = c.shape[0] / 3
i0, i1, j0, j1 = round((39 - N) * n), round((39 - S) * n), round((W + 123) * n), round((E + 123) * n)
s = np.array(c[i0:i1, j0:j1]); N, S, W, E = 39 - i0 / n, 39 - i1 / n, j0 / n - 123, j1 / n - 123
h, w = s.shape
px = lambda la, lo: ((lo - W) * n - .5, (N - la) * n - .5)
F = 4; fix = lambda p: np.round(np.array(p) * 16).astype(np.int32)
use = {4: np.zeros((h, w), np.uint8), 8: np.zeros((h, w), np.uint8), 16: np.zeros((h, w), np.uint8)}
seen = set()
for f in glob.glob(cache + '/osm/land-*.json'):
    for e in json.load(open(f, encoding='utf8'))['elements']:
        t, g = e.get('tags', {}), e.get('geometry')
        if e['type'] != 'way' or not g or e['id'] in seen: continue
        seen.add(e['id'])
        k = 4 if t.get('landuse') == 'industrial' else 8 if t.get('landuse') in ('commercial', 'retail') else 16 if t.get('leisure') in ('park', 'golf_course') or t.get('landuse') == 'cemetery' else 0
        if not k: continue
        p = [px(q['lat'], q['lon']) for q in g]
        if max(x for x, _ in p) < 0 or min(x for x, _ in p) > w or max(y for _, y in p) < 0 or min(y for _, y in p) > h: continue
        cv2.fillPoly(use[k], [fix(p)], 1, cv2.LINE_8, F)
road = np.zeros((h, w), np.uint8)
m = json.load(open(cali + '/sac-public-data/map.json', encoding='utf8'))
KX, KY = 111.32 * np.cos(np.radians(38.575)), 110.57
for k, th in (('motorway', 2), ('primary', 1)):
    for l in m['roads'][k]:
        a = np.array(l, float).reshape(-1, 2) / 1000
        cv2.polylines(road, [fix([px(38.575 + y / KY, -121.49 + x / KX) for x, y in a])], False, 1, th, cv2.LINE_8, F)
out = ((s == 10) & (road == 0)).astype(np.uint8) + 2 * (s == 30) + 32 * (s == 60)
for k, v in use.items(): out = out + k * v
out = out.astype(np.uint8)
open(cali + '/ground/sac-cover.bin.gz', 'wb').write(gzip.compress(out.tobytes(), 9, mtime=0))
json.dump(dict(w=w, h=h, n=N, s=S, west=W, e=E), open(cali + '/ground/sac-cover.json', 'w'))
print(w, h, os.path.getsize(cali + '/ground/sac-cover.bin.gz'), {k: round(float((out & k > 0).mean()), 3) for k in (1, 2, 4, 8, 16, 32)})
cv2.imwrite(cali + '/../../cover-debug.png', np.dstack([out & 4, (out & 1) * 4, (out & 24)]).astype(np.uint8) * 40)
