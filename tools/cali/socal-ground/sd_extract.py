"""Pull San Diego's building outlines, piers and marinas out of the OpenStreetMap extract (ODbL) for sd_bake.py; streets, parks and water come from extract.py.
   python sd_extract.py <cache> <work folder>      reads <cache>/socal/*.osm.pbf, writes <cache>/socal/sd-close-osm.npz; under 1 GB, numpy only."""
import sys, os, glob, time
import numpy as np
from multiprocessing import Pool
import close_extract as C
from extract import blobs
KEYS = (b'building', b'man_made', b'leisure', b'historic', b'type'); BOX = (32.53, 32.93, -117.31, -116.88)      # south, north, west, east
def nodes(j): C.S, C.N, C.W, C.E = BOX; return C.nodes(j)
def init(p): C.KEYS = KEYS; C.init(p)
def ways(j): return C.ways(j)
def num(t):
    try: return float(str(t).split()[0].replace('m', '').replace("'", ''))
    except Exception: return 0.
WORKS = {'industrial', 'warehouse', 'hangar', 'manufacture', 'storage_tank', 'silo', 'service'}; SHOPS = {'commercial', 'retail', 'office', 'school', 'university', 'college', 'hospital', 'hotel', 'public', 'civic', 'church', 'government', 'supermarket', 'parking', 'stadium', 'military', 'train_station'}
if __name__ == '__main__':
    c = sys.argv[1] + '/socal'; src = sorted(glob.glob(c + '/*.osm.pbf'))[-1]; dst = c + '/sd-close-osm.npz'; tmp = sys.argv[2] + '/sd-nodes'; t0 = time.time()
    if os.path.exists(dst): sys.exit('already there: ' + dst)
    rest, ii, xx = [], [], []; js = blobs(src)
    with Pool(3) as P:
        for j, (ty, o, _) in zip(js, P.imap(nodes, js, 8)):
            if ty & 6: rest.append(j)
            for i, x, y in o: ii.append(i); xx.append(np.stack([x, y], 1))
    i, x = np.concatenate(ii), np.concatenate(xx); q = np.argsort(i); np.save(tmp + '-i.npy', i[q]); np.save(tmp + '-x.npy', x[q]); print(f'{time.time()-t0:.0f}s nodes', len(i), flush=True)
    kind, n, hgt, foot, pts, member, rels = [], [], [], [], [], {}, []; names = []
    def put(t, p):
        b, m, l = t.get('building'), t.get('man_made'), t.get('leisure'); p = p[~np.isnan(p[:, 0])]
        if len(p) < 2: return
        k = 1 if b in WORKS else 2 if b in SHOPS else 0 if b and b != 'no' else 5 if m == 'pier' else 6 if m in ('breakwater', 'groyne') else 7 if l == 'marina' else 8 if t.get('historic') == 'ship' else None
        if k is None: return
        kind.append(k); n.append(len(p)); h = num(t.get('height', 0)); hgt.append(h if h > 2 else num(t.get('building:levels', 0)) * 3.4); foot.append(num(t.get('min_height', 0))); pts.append(p); names.append(t.get('name', ''))
    with Pool(3, init, (tmp,)) as P:
        for o, r in P.imap_unordered(ways, rest, 4):
            for a, t, shut, p in o:
                if t: put(t, p)
                else: member[a] = p
            rels += r
    for _, t, m in rels:      # outlines in one piece only
        for i, role in m:
            if role in ('outer', '') and i in member and np.allclose(member[i][0], member[i][-1]): put(t, member[i])
    np.savez_compressed(dst, kind=np.array(kind, 'u1'), n=np.array(n, 'i4'), h=np.array(hgt, 'f4'), foot=np.array(foot, 'f4'), xy=np.vstack(pts), name=np.array(names)); print(f'{time.time()-t0:.0f}s', np.bincount(kind), 'with a height', (np.array(hgt) > 0).sum(), os.path.getsize(dst) / 1e6)
