"""Pull the streets, water, parks and tall buildings the Southern California sheet needs out of a Geofabrik
   OpenStreetMap extract (ODbL), with nothing but numpy. Used because the live Overpass servers were full.
   python extract.py <cache>      reads <cache>/socal/*.osm.pbf, writes <cache>/socal/osm-wide.npz (kept if there)"""
import sys, os, glob, struct, zlib, math, time
import numpy as np
from multiprocessing import Pool
S, N, W, E = 32.28, 35.70, -120.20, -115.20
HW = {'motorway', 'trunk', 'primary', 'secondary', 'tertiary'}; MIN = {'residential', 'unclassified', 'living_street'}

def fields(b, p=0, e=None):
    e = len(b) if e is None else e
    while p < e:
        k = b[p]; p += 1
        if k > 127:
            s = 7; k &= 127
            while True:
                c = b[p]; p += 1; k |= (c & 127) << s; s += 7
                if c < 128: break
        w = k & 7
        if w == 0 or w == 2:
            v = b[p]; p += 1
            if v > 127:
                s = 7; v &= 127
                while True:
                    c = b[p]; p += 1; v |= (c & 127) << s; s += 7
                    if c < 128: break
            if w == 2: yield k >> 3, b[p:p + v]; p += v
            else: yield k >> 3, v
        elif w == 5: yield k >> 3, b[p:p + 4]; p += 4
        else: yield k >> 3, b[p:p + 8]; p += 8
def small(b):
    o, v, s = [], 0, 0
    for c in b:
        v |= (c & 127) << s
        if c < 128: o.append(v); v = s = 0
        else: s += 7
    return o
def packed(b, zig=True):
    a = np.frombuffer(b, np.uint8); end = np.flatnonzero(a < 128)
    if not len(end): return np.zeros(0, np.int64)
    st = np.r_[0, end[:-1] + 1]; L = end - st + 1; v = np.zeros(len(end), np.uint64)
    for i in range(int(L.max())):
        m = L > i; v[m] |= (a[st[m] + i].astype(np.uint64) & np.uint64(127)) << np.uint64(7 * i)
    if zig: return (v >> np.uint64(1)).astype(np.int64) ^ -(v & np.uint64(1)).astype(np.int64)
    return v.astype(np.int64)
def blobs(path):
    out = []; f = open(path, 'rb'); f.seek(0, 2); n = f.tell(); p = 0
    while p < n:
        f.seek(p); hl = struct.unpack('>I', f.read(4))[0]; h = dict(fields(f.read(hl)))
        if h[1] == b'OSMData': out.append((path, p + 4 + hl, h[3]))
        p += 4 + hl + h[3]
    return out
def raw(j):
    with open(j[0], 'rb') as f: f.seek(j[1]); d = dict(fields(f.read(j[2])))
    b = zlib.decompress(d[3]) if 3 in d else d[1]
    st, groups, meta = [], [], {17: 100, 19: 0, 20: 0}
    for k, v in fields(b):
        if k == 1: st = [s for _, s in fields(v)]
        elif k == 2: groups.append(v)
        elif k in meta: meta[k] = v
    return st, groups, meta
def num(t):
    try: return float(t.split()[0].replace('m', '').replace("'", ''))
    except Exception: return 0.0
DRY = 'dry' in sys.argv; SHEDS = 'sheds' in sys.argv
HOMES = {'house', 'detached', 'residential', 'garage', 'garages', 'apartments', 'semidetached_house', 'terrace', 'shed', 'roof', 'carport', 'static_caravan', 'mobile_home', 'hut', 'bungalow', 'no'}
def kind(t):
    if SHEDS: return 'shed' if t.get('building', 'no') not in HOMES else None      # third run, big low buildings only: python extract.py <cache> sheds
    if DRY:                                      # second run, dry lakes only: python extract.py <cache> dry
        n, w = t.get('natural'), t.get('water', '')
        return 'dry' if (n == 'water' and (t.get('intermittent') == 'yes' or t.get('seasonal', 'no') != 'no' or 'dry' in w)) or n in ('mud', 'salt_flat', 'salt_pan', 'playa', 'dry_lake') or t.get('desert') == 'playa' or t.get('geological') == 'playa' or t.get('landform') in ('dry_lake', 'playa') or 'playa' in w else None
    if t.get('tunnel') == 'yes': return None
    h = t.get('highway')
    if h: return h if h in HW else 'link' if h.endswith('_link') and h[:-5] in HW else 'minor' if h in MIN else None
    if t.get('railway') == 'rail': return None if t.get('service') else 'rail'
    if t.get('aeroway') in ('runway', 'aerodrome'): return t['aeroway']
    if t.get('waterway') == 'river': return 'river'
    if t.get('natural') == 'water' or t.get('landuse') == 'salt_pond':
        return None if t.get('intermittent') == 'yes' else 'salt' if 'salt_pond' in (t.get('landuse'), t.get('water')) else 'water'
    if t.get('natural') == 'coastline': return 'coast'
    if t.get('leisure') in ('park', 'nature_reserve', 'golf_course'): return {'park': 'park', 'golf_course': 'golf', 'nature_reserve': 'reserve'}[t['leisure']]
    if t.get('landuse') in ('industrial', 'commercial', 'retail', 'cemetery'): return {'industrial': 'ind', 'commercial': 'com', 'retail': 'com', 'cemetery': 'cem'}[t['landuse']]
    if 'building' in t:
        z = max(num(t.get('height', '0')), num(t.get('building:levels', '0')) * 3.6)
        if z >= 22: return f'tall{z:.0f}'
    return None
KEYS = {b'highway', b'railway', b'aeroway', b'waterway', b'natural', b'landuse', b'leisure', b'building'}
def scan(j):                                     # ways and water relations of one block
    st, groups, _ = raw(j); ways, rels, typ = [], [], 0; ks = {i for i, s in enumerate(st) if s in KEYS}
    for g in groups:
        for k, v in fields(g):
            if k in (1, 2): typ |= 1; break
            if k == 3:
                typ |= 2; d = dict(fields(v)); tk = small(d.get(2, b''))
                wid = d[1]; refs = d.get(8, b'')
                if ks.isdisjoint(tk): ways.append((wid, None, refs)) if len(refs) > (15 if DRY else 60) and not SHEDS else None; continue
                tv = small(d[3]); K = kind({st[a].decode(): st[b].decode('utf-8', 'ignore') for a, b in zip(tk, tv)}); ways.append((wid, K, refs)) if K or (len(refs) > 90 and not SHEDS) else None
            if k == 4:
                typ |= 4; d = dict(fields(v)); t = {st[a].decode(): st[b].decode('utf-8', 'ignore') for a, b in zip(small(d.get(2, b'')), small(d.get(3, b'')))}; K = kind(t)
                if K in ('dry', 'water', 'park', 'golf', 'salt'):
                    rels.append((K, np.cumsum(packed(d[9]))[np.frombuffer(d[10], np.uint8) == 1]))
    return typ, ways, rels
need = None
def init(p): global need; need = np.load(p, mmap_mode='r')
def nodes(j):
    st, groups, m = raw(j); out = []
    for g in groups:
        for k, v in fields(g):
            if k != 2: continue
            d = dict(fields(v)); i = np.cumsum(packed(d[1])); q = np.searchsorted(need, i); q[q == len(need)] = 0; ok = need[q] == i
            if ok.any(): out.append((q[ok], (m[20] + m[17] * np.cumsum(packed(d[9]))[ok]) * 1e-9, (m[19] + m[17] * np.cumsum(packed(d[8]))[ok]) * 1e-9))
    return out
if __name__ == '__main__':
    c = sys.argv[1] + '/socal'; src = sorted(glob.glob(c + '/*.osm.pbf'))[-1]; dst = c + ('/osm-dry.npz' if DRY else '/osm-sheds.npz' if SHEDS else '/osm-wide.npz'); t0 = time.time()
    if os.path.exists(dst): sys.exit('already there: ' + dst)
    js = blobs(src); print(len(js), 'blocks', flush=True); ways, rels, dense = {}, [], []
    with Pool(5) as P:
        for j, (ty, w, r) in zip(js, P.imap(scan, js, 4)):
            if ty & 1: dense.append(j)
            for i, K, refs in w: ways[i] = (K, refs)
            rels += r
    print(f'{time.time()-t0:.0f}s ways {len(ways)} rels {len(rels)}', flush=True)
    L = [(K, np.cumsum(packed(r))) for K, r in ways.values() if K]
    miss = 0
    for K, ids in rels:                          # join a lake's member ways end to end into closed rings
        seg = []
        for i in ids:
            if int(i) in ways: seg.append(np.cumsum(packed(ways[int(i)][1])))
            else: miss += 1
        while seg:
            r = seg.pop()
            while r[0] != r[-1]:
                for n_, s in enumerate(seg):
                    if s[0] == r[-1]: r = np.r_[r, s[1:]]; break
                    if s[-1] == r[-1]: r = np.r_[r, s[::-1][1:]]; break
                else: break
                seg.pop(n_)
            if r[0] == r[-1] and len(r) > 3: L.append((K, r))
    print('member ways not kept', miss, flush=True)
    ids = np.unique(np.concatenate([r for _, r in L])); tmp = c + ('/need-nodes-dry.npy' if DRY else '/need-nodes-sheds.npy' if SHEDS else '/need-nodes-wide.npy'); np.save(tmp, ids); lon = np.full(len(ids), np.nan); lat = lon.copy()
    with Pool(5, init, (tmp,)) as P:
        for o in P.imap_unordered(nodes, dense, 4):
            for q, x, y in o: lon[q] = x; lat[q] = y
    print(f'{time.time()-t0:.0f}s nodes {len(ids)} missing {np.isnan(lon).sum()}', flush=True)
    G, tall = {}, []
    for K, r in L:
        q = np.searchsorted(ids, r); a = np.stack([lon[q], lat[q]], 1); a = a[~np.isnan(a[:, 0])]
        if len(a) < 2 or a[:, 0].max() < W or a[:, 0].min() > E or a[:, 1].max() < S or a[:, 1].min() > N: continue
        if K == 'shed':                          # a warehouse, mall or hangar of 3000 square metres or more
            b = (a - a[0]) * (111320 * math.cos(math.radians(a[0, 1])), 110570)
            if abs(np.dot(b[:-1, 0], b[1:, 1]) - np.dot(b[1:, 0], b[:-1, 1])) < 6000: continue
        if K.startswith('tall'): 
            kx = 111.32 * math.cos(math.radians(a[0, 1])); b = (a - a.mean(0)) * (kx, 110.57); e = np.diff(b, axis=0); e = e[np.argmax(np.hypot(*e.T))]; an = math.atan2(e[1], e[0]); co, si = math.cos(an), math.sin(an)
            u, v = b[:, 0] * co + b[:, 1] * si, -b[:, 0] * si + b[:, 1] * co; tall.append((a[:, 0].mean(), a[:, 1].mean(), np.ptp(u), np.ptp(v), an, float(K[4:]))); continue
        G.setdefault(K, []).append(a)
    z = {'tall': np.array(tall)}
    for K, v in G.items(): z[K + '_xy'] = np.concatenate(v).astype(np.float64); z[K + '_n'] = np.array([len(a) for a in v])
    np.savez(dst, **z); print(f'{time.time()-t0:.0f}s', {K: len(v) for K, v in G.items()}, 'tall', len(tall), os.path.getsize(dst) / 1e6)
