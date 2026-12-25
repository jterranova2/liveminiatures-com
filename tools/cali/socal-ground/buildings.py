"""Measure the real building mass of Southern California's cities: every OpenStreetMap building's footprint area and height
   (Los Angeles County's survey put heights on nearly all of its buildings), summed on a 50 m grid. Input to blocks.py.
   python buildings.py <cache> <work folder> <area> ...      reads <cache>/socal/*.osm.pbf, writes <work>/<area>-mass.npz; about 1 GB at most.
   Areas asked for together share one read of the extract, which is most of the time. Use a fresh work folder for another set."""
import sys, os, glob, math, time
import numpy as np
from multiprocessing import Pool
from extract import fields, small, packed, blobs, raw
AREAS = {'la': (33.38, 34.42, -119.00, -117.00), 'sd': (32.52, 33.38, -117.62, -116.70), 'cv': (33.55, 34.02, -116.68, -116.00),      # south, north, west, east
         'av': (34.42, 34.82, -118.45, -117.75), 'hemet': (33.55, 34.02, -117.00, -116.75), 'victor': (34.42, 34.65, -117.55, -117.10)}
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57          # the page's own frame, 1 unit = 1 km
CELL = .05; LX, LZ = (AREAS['la'][2] + 119.4) * KX, (37.2 - AREAS['la'][1]) * KY
def grid(a):          # every area's cells lie on the Los Angeles grid, so all block files share one origin
    S, N, W, E = a; x0, z0 = LX + math.floor(((W + 119.4) * KX - LX) / CELL + 1e-6) * CELL, LZ + math.floor(((37.2 - N) * KY - LZ) / CELL + 1e-6) * CELL
    return x0, z0, int(((E + 119.4) * KX - x0) / CELL) + 1, int(((37.2 - S) * KY - z0) / CELL) + 1
TRUE = lambda a: math.cos(math.radians((a[0] + a[1]) / 2 if a != AREAS['la'] else 33.95)) / math.cos(math.radians(37.2))      # the frame is drawn for 37.2 N; real metres east-west are a little longer here
HOMES = {b'house', b'detached', b'residential', b'garage', b'garages', b'semidetached_house', b'terrace', b'shed', b'carport', b'static_caravan', b'mobile_home', b'hut', b'bungalow', b'roof', b'yes'}

def nodes(job):
    j, boxes = job; st, groups, m = raw(j); out = []; ways = False
    for g in groups:
        for k, v in fields(g):
            if k == 3: ways = True; break
            if k != 2: break
            d = dict(fields(v)); la = (m[19] + m[17] * np.cumsum(packed(d[8]))) * 1e-9; lo = (m[20] + m[17] * np.cumsum(packed(d[9]))) * 1e-9
            q = np.logical_or.reduce([(la > S) & (la < N) & (lo > W) & (lo < E) for S, N, W, E in boxes])
            if q.any(): out.append((np.cumsum(packed(d[1]))[q], ((lo[q] + 119.4) * KX).astype('f4'), ((37.2 - la[q]) * KY).astype('f4')))
    return ways, out
I = P = None
def init(w):
    global I, P; I = np.memmap(w + '/ids.bin', '<i8', 'r'); P = np.memmap(w + '/xz.bin', '<f4', 'r').reshape(-1, 2)
def num(t):
    try: return float(t.split()[0].replace(b'm', b'').replace(b"'", b''))
    except Exception: return 0.0
def scan(j):
    st, groups, _ = raw(j); ix = {s: i for i, s in enumerate(st)}; kb = ix.get(b'building')
    if kb is None: return None
    kh, kl = ix.get(b'height'), ix.get(b'building:levels'); R, L, H, B = [], [], [], []
    for g in groups:
        for k, v in fields(g):
            if k != 3: break
            d = dict(fields(v)); tk = small(d.get(2, b''))
            if kb not in tk: continue
            t = dict(zip(tk, small(d[3]))); r = d.get(8, b'')
            h = num(st[t[kh]]) if kh in t else 0
            if not h and kl in t: h = num(st[t[kl]]) * 3.4
            R.append(r); H.append(h); B.append(st[t[kb]] not in HOMES)
    if not R: return None
    q = [packed(r) for r in R]; n = np.array([len(a) for a in q]); s = np.r_[0, np.cumsum(n)[:-1]]
    ids = np.concatenate([np.cumsum(a) for a in q]); at = np.minimum(np.searchsorted(I, ids), len(I) - 1); ok = np.logical_and.reduceat(I[at] == ids, s) & (n > 3)
    p = np.asarray(P[at], 'f8'); o = np.repeat(p[s], n, 0); p -= o; c = p[:-1, 0] * p[1:, 1] - p[1:, 0] * p[:-1, 1]; c = np.r_[c, 0]; c[s[1:] - 1] = 0
    area = np.abs(np.add.reduceat(c, s)) / 2; mid = np.add.reduceat(p, s) / n[:, None] + o[s]
    return np.column_stack([mid, area, H, B])[ok].astype('f4')
if __name__ == '__main__':
    w = sys.argv[2]; want = {k: AREAS[k] for k in sys.argv[3:]}; os.makedirs(w, exist_ok=True); t0 = time.time(); js = blobs(sorted(glob.glob(sys.argv[1] + '/socal/*.osm.pbf'))[-1]); wj = []
    if not os.path.exists(w + '/nodes.ok'):
        with Pool(2) as p, open(w + '/ids.bin', 'wb') as a, open(w + '/xz.bin', 'wb') as b:
            for j, (ways, out) in zip(js, p.imap(nodes, [(j, list(want.values())) for j in js], 4)):
                if ways: wj.append(j)
                for i, x, z in out: a.write(i.astype('<i8').tobytes()); b.write(np.stack([x, z], 1).astype('<f4').tobytes())
        np.save(w + '/wj.npy', [js.index(j) for j in wj]); open(w + '/nodes.ok', 'w').close()
    wj = [js[i] for i in np.load(w + '/wj.npy')]; print(f'{time.time()-t0:.0f}s nodes', os.path.getsize(w + '/ids.bin') // 8, 'way blocks', len(wj), flush=True)
    G = {a: {k: np.zeros(grid(b)[2] * grid(b)[3], 'f8') for k in ('area', 'known', 'vol', 'work')} for a, b in want.items()}; n = dict.fromkeys(want, 0); hn = dict.fromkeys(want, 0)
    with Pool(2, init, (w,)) as p:
        for got in p.imap_unordered(scan, wj, 4):
            if got is None: continue
            for name, box in want.items():
                x0, z0, gw, gh = grid(box); i, j = ((got[:, 0].astype('f8') - x0) / CELL), ((got[:, 1].astype('f8') - z0) / CELL); me = (i >= 0) & (i < gw) & (j >= 0) & (j < gh)
                if not me.any(): continue
                ar, h, big = got[me, 2:].T.astype('f8'); ar *= TRUE(box); h[(h < 2) | (h > 345)] = 0; c = j[me].astype(int) * gw + i[me].astype(int); m = h > 0; n[name] += len(c); hn[name] += m.sum()
                for k, v in (('area', ar), ('known', ar * m), ('vol', ar * h), ('work', ar * (big > 0))): np.add.at(G[name][k], c, v)      # km2, and km2 x metres
    for name, box in want.items():
        np.savez_compressed(f'{w}/{name}-mass.npz', box=box, **{k: v.reshape(grid(box)[3], grid(box)[2]).astype('f4') for k, v in G[name].items()}); print(f'{time.time()-t0:.0f}s {name}: buildings {n[name]}, with a height {hn[name]}', flush=True)
