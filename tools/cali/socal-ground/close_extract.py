"""Pull everything the Los Angeles close-up needs (buildings with their parts and heights, streets, parks, parking, rail, water) out of
   the OpenStreetMap extract (ODbL) that extract.py uses. Only what lies in the box below is kept.
   python close_extract.py <cache> <work folder>      reads <cache>/socal/*.osm.pbf, writes <cache>/socal/la-close-osm.pkl; under 1 GB, numpy only."""
import sys, os, glob, time, pickle
import numpy as np
from multiprocessing import Pool
from extract import fields, small, packed, blobs, raw
S, N, W, E = 33.985, 34.165, -118.455, -118.195
KEYS = (b'building', b'building:part', b'highway', b'leisure', b'landuse', b'amenity', b'natural', b'railway', b'waterway', b'type')
def tags(st, d): return {st[a].decode('utf-8', 'ignore'): st[b].decode('utf-8', 'ignore') for a, b in zip(small(d.get(2, b'')), small(d.get(3, b'')))}
def nodes(j):
    st, groups, m = raw(j); out = []; typ = 0; kt = {i for i, s in enumerate(st) if s == b'natural'}; vt = {i for i, s in enumerate(st) if s == b'tree'}; trees = []
    for g in groups:
        for k, v in fields(g):
            if k == 3: typ |= 2; break
            if k == 4: typ |= 4; break
            if k != 2: break
            typ |= 1; d = dict(fields(v)); la = (m[19] + m[17] * np.cumsum(packed(d[8]))) * 1e-9; lo = (m[20] + m[17] * np.cumsum(packed(d[9]))) * 1e-9
            q = (la > S) & (la < N) & (lo > W) & (lo < E)
            if not q.any(): continue
            out.append((np.cumsum(packed(d[1]))[q], lo[q], la[q]))
            if kt and vt and 10 in d:                                # mapped single trees
                kv = packed(d[10], False); i = 0; at = 0
                while at < len(kv):
                    if kv[at] == 0: i += 1; at += 1; continue
                    if kv[at] in kt and kv[at + 1] in vt and q[i]: trees.append((lo[i], la[i]))
                    at += 2
    return typ, out, trees
I = X = None
def init(p): global I, X; I = np.load(p + '-i.npy', mmap_mode='r'); X = np.load(p + '-x.npy', mmap_mode='r')
def ways(j):
    st, groups, _ = raw(j); ks = {i for i, s in enumerate(st) if s in KEYS}; out, rel = [], []
    for g in groups:
        D = []
        for k, v in fields(g):
            if k == 3:
                d = dict(fields(v))
                if len(d.get(8, b'')) > 1: D.append(d)
            elif k == 4:
                d = dict(fields(v))
                if ks.isdisjoint(small(d.get(2, b''))): continue
                t = tags(st, d)
                if t.get('type') not in ('multipolygon', 'building'): continue
                r = packed(d.get(8, b''), False); rel.append((d[1], t, [(int(i), st[q].decode()) for i, q, y in zip(np.cumsum(packed(d[9])), r, np.frombuffer(d[10], np.uint8)) if y == 1]))
            else: break
        if not D: continue
        # all node lists of the group in one go: unpack together, then run the sums way by way
        B = b''.join(d[8] for d in D); L = np.cumsum([0] + [len(d[8]) for d in D]); q = np.cumsum(np.r_[0, np.frombuffer(B, np.uint8) < 128])[L]
        c = np.r_[0, np.cumsum(packed(B))]; ids = c[1:] - np.repeat(c[q[:-1]], np.diff(q)); at = np.minimum(np.searchsorted(I, ids), len(I) - 1); ok = I[at] == ids; n = np.r_[0, np.cumsum(ok)][q]
        for w in np.flatnonzero(np.diff(n)):
            d = D[w]; a, b = q[w], q[w + 1]; t = tags(st, d) if not ks.isdisjoint(small(d.get(2, b''))) else None
            p = np.array(X[at[a:b]]); p[~ok[a:b]] = np.nan; out.append((d[1], t, bool(ids[a] == ids[b - 1]), p))
    return out, rel
if __name__ == '__main__':
    c = sys.argv[1] + '/socal'; src = sorted(glob.glob(c + '/*.osm.pbf'))[-1]; dst = c + '/la-close-osm.pkl'; tmp = sys.argv[2] + '/close-nodes'; t0 = time.time()
    if os.path.exists(dst): sys.exit('already there: ' + dst)
    js = blobs(src); rest, ii, xx, trees = [], [], [], []
    if os.path.exists(tmp + '-rest.pkl'): rest, trees = pickle.load(open(tmp + '-rest.pkl', 'rb'))
    else:
      with Pool(3) as P:
        for j, (ty, o, tr) in zip(js, P.imap(nodes, js, 8)):
            if ty & 6: rest.append(j)
            trees += tr
            for i, x, y in o: ii.append(i); xx.append(np.stack([x, y], 1))
      i = np.concatenate(ii); x = np.concatenate(xx); q = np.argsort(i); np.save(tmp + '-i.npy', i[q]); np.save(tmp + '-x.npy', x[q]); print(f'{time.time()-t0:.0f}s nodes {len(i)} trees {len(trees)} blocks left {len(rest)}', flush=True); pickle.dump((rest, trees), open(tmp + '-rest.pkl', 'wb'))
    W_, R = {}, []
    with Pool(3, init, (tmp,)) as P:
        for o, r in P.imap_unordered(ways, rest, 4):
            for a, t, shut, p in o: W_[a] = (t, shut, p)
            R += r
    R = [r for r in R if any(m in W_ for m, _ in r[2])]; used = {m for r in R for m, _ in r[2]}
    W_ = {a: v for a, v in W_.items() if v[0] or a in used}
    pickle.dump(dict(ways=W_, rels=R, trees=np.array(trees)), open(dst, 'wb'), 4); print(f'{time.time()-t0:.0f}s ways {len(W_)} rels {len(R)}', os.path.getsize(dst) / 1e6)
