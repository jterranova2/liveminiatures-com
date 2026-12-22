"""Fetch public source data for the Southern California ground sheet (Los Angeles to San Diego) into a cache folder (not in git).
   Everything lands in <cache>/socal ; files already there are kept, never fetched twice.
   python fetch.py <cache> dem|cover|osm
   dem    AWS Terrain Tiles (terrarium), zoom 11
   cover  ESA WorldCover 2021 v200, 40 m overview, read by HTTP range (CC BY 4.0)
   osm    OpenStreetMap roads, water, parks (ODbL) through Overpass, one small box at a time"""
import sys, os, math, struct, zlib, json, time, urllib.request, urllib.parse
from concurrent.futures import ThreadPoolExecutor
S, N, W, E = 32.28, 35.70, -120.20, -115.20
UA = {'user-agent': 'miniature-map-build/0.2'}
cache, what = sys.argv[1] + '/socal', sys.argv[2]
os.makedirs(cache, exist_ok=True)
def get(u, hdr=None, data=None, t=60):
    for k in range(4):
        try: return urllib.request.urlopen(urllib.request.Request(u, data=data, headers={**UA, **(hdr or {})}), timeout=t).read()
        except Exception as e:
            err = e; time.sleep(1 + 2 * k)
    raise err
if what == 'dem':
    Z = 11; n = 2 ** Z; os.makedirs(cache + '/dem11', exist_ok=True)
    tx = lambda lo: int((lo + 180) / 360 * n); ty = lambda la: int((1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * n)
    jobs = [(x, y) for x in range(tx(W), tx(E) + 1) for y in range(ty(N), ty(S) + 1)]
    def one(j):
        p = f'{cache}/dem11/{j[0]}_{j[1]}.png'
        if not os.path.exists(p): open(p, 'wb').write(get(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{j[0]}/{j[1]}.png'))
    with ThreadPoolExecutor(4) as ex: list(ex.map(one, jobs))
    print('dem', len(jobs))
if what == 'cover':
    import numpy as np
    for name in ('N30W120', 'N33W120', 'N30W117', 'N33W117', 'N33W123', 'N30W123'):
        out = f'{cache}/cover-wide-{name}.npy'          # only the part inside the box is read, so a new box needs a new name
        if os.path.exists(out): continue
        u = f'https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_{name}_Map.tif'
        rng = lambda a, b: get(u, {'range': f'bytes={a}-{b}'})
        try: head = rng(0, 1 << 20)
        except Exception as e: print(name, 'none', e); continue
        assert head[:4] == b'II*\0', head[:8]
        def rd(a, l): return head[a:a + l] if a + l <= len(head) else rng(a, a + l - 1)
        off = struct.unpack('<I', head[4:8])[0]; ifds = []
        while off:
            c = struct.unpack('<H', rd(off, 2))[0]; b = rd(off + 2, c * 12 + 4); d = {}
            for i in range(c):
                tag, ty_, cnt, val = struct.unpack('<HHII', b[i * 12:i * 12 + 12]); sz = {1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 12: 8}.get(ty_, 1)
                if ty_ in (3, 4):
                    raw = b[i * 12 + 8:i * 12 + 12] if cnt * sz <= 4 else rd(val, cnt * sz); d[tag] = struct.unpack('<' + str(cnt) + ('H' if ty_ == 3 else 'I'), raw[:cnt * sz])
            ifds.append(d); off = struct.unpack('<I', b[-4:])[0]
        lv = min(ifds, key=lambda d: abs(d[256][0] - 9000)); w, h, tw, th = lv[256][0], lv[257][0], lv[322][0], lv[323][0]
        print(name, [d[256][0] for d in ifds], 'use', w, h, 'comp', lv[259], 'pred', lv.get(317))
        img = np.zeros((h, w), np.uint8); nx = -(-w // tw)
        def tile(k):
            o, l = lv[324][k], lv[325][k]
            if not l: return
            a = np.frombuffer(zlib.decompress(rng(o, o + l - 1)), np.uint8).reshape(th, tw)
            if lv.get(317, (1,))[0] == 2: a = np.cumsum(a, 1, dtype=np.uint8)
            y, x = (k // nx) * th, (k % nx) * tw; img[y:y + th, x:x + tw] = a[:h - y, :w - x]
        lon0 = -float(name[4:]); ks = []
        for k in range(len(lv[324])):
            y, x = (k // nx) * th, (k % nx) * tw
            if lon0 + (x + tw) / w * 3 > W and lon0 + x / w * 3 < E: ks.append(k)
        with ThreadPoolExecutor(4) as ex: list(ex.map(tile, ks))
        np.save(out, img); print(np.unique(img, return_counts=True))
if what == 'osm':
    os.makedirs(cache + '/osm', exist_ok=True)
    HOSTS = ['https://overpass-api.de/api/interpreter', 'https://lz4.overpass-api.de/api/interpreter', 'https://z.overpass-api.de/api/interpreter', 'https://overpass.private.coffee/api/interpreter']
    jobs = [('main', 2, 'way["highway"~"^(motorway|trunk|primary|secondary|tertiary)(_link)?$"]({b});way["railway"="rail"]["service"!~"."]({b});'),
            ('land', 4, 'way["leisure"~"^(park|golf_course|nature_reserve)$"]({b});way["natural"="water"]({b});relation["natural"="water"]({b});way["waterway"="river"]({b});way["landuse"~"^(industrial|commercial|retail|salt_pond|cemetery)$"]({b});way["aeroway"~"^(runway|aerodrome)$"]({b});'),
            ('minor', 6, 'way["highway"~"^(residential|unclassified|living_street)$"]({b});')]
    todo = []
    for nm, m, q in jobs:
        for i in range(m):
            for j in range(m):
                b = f'{S + (N - S) * j / m:.4f},{W + (E - W) * i / m:.4f},{S + (N - S) * (j + 1) / m:.4f},{W + (E - W) * (i + 1) / m:.4f}'
                p = f'{cache}/osm/{nm}-{i}{j}.json'
                if not os.path.exists(p): todo.append((p, f'[out:json][timeout:180][maxsize:900000000];({q.format(b=b)});out tags geom qt;'))
    def one(a):
        k0, (p, q) = a
        for k in range(10):
            try:
                t = urllib.request.urlopen(urllib.request.Request(HOSTS[(k + k0) % 4], data=urllib.parse.urlencode({'data': q}).encode(), headers=UA), timeout=200).read()
                j = json.loads(t)
                if j.get('remark'): raise ValueError(j['remark'][:80])
                open(p, 'wb').write(t); print(os.path.basename(p), len(j['elements']), f'{len(t)/1e6:.1f}MB', flush=True); return
            except Exception as e: print(os.path.basename(p), HOSTS[(k + k0) % 4][8:20], str(e)[:80], flush=True); time.sleep(6 + 6 * k)
        print('GAVE UP', p, flush=True)
    with ThreadPoolExecutor(2) as ex: list(ex.map(one, enumerate(todo)))
    print('osm done')
