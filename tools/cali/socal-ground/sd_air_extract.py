"""Pull San Diego's runways, taxiways, aprons and parking lots out of the OpenStreetMap extract (ODbL) for sd_near.py.
   python sd_air_extract.py <cache> <work folder>      after sd_extract.py, whose node files it reuses; writes <cache>/socal/sd-air-osm.npz"""
import sys, os, glob, time
import numpy as np
from multiprocessing import Pool
import close_extract as C
from extract import blobs
def init(p): C.KEYS = (b'aeroway', b'amenity'); C.init(p)
def ways(j): return [(t, s, p) for _, t, s, p in C.ways(j)[0] if t and (t.get('aeroway') in KIND or t.get('amenity') == 'parking')]
KIND = {'runway': 1, 'taxiway': 2, 'taxilane': 2, 'apron': 3, 'helipad': 5}
if __name__ == '__main__':
    c = sys.argv[1] + '/socal'; src = sorted(glob.glob(c + '/*.osm.pbf'))[-1]; dst = c + '/sd-air-osm.npz'; t0 = time.time(); K, N, W, P = [], [], [], []
    if os.path.exists(dst): sys.exit('already there: ' + dst)
    with Pool(2, init, (sys.argv[2] + '/sd-nodes',)) as pool:
        for o in pool.imap_unordered(ways, blobs(src), 8):
            for t, shut, p in o:
                p = p[~np.isnan(p[:, 0])]
                if len(p) < 2: continue
                try: w = float(str(t.get('width', 0)).split()[0])
                except Exception: w = 0
                K.append(KIND.get(t.get('aeroway'), 4)); N.append(len(p)); W.append(w); P.append(p)
    np.savez_compressed(dst, kind=np.array(K, 'u1'), n=np.array(N, 'i4'), width=np.array(W, 'f4'), xy=np.vstack(P)); print(f'{time.time()-t0:.0f}s', np.bincount(K))
