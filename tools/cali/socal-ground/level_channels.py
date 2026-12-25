"""Put river channels in the Los Angeles basin back on the ground, in the heights bake.py wrote (height.bin.gz, height-phone.bin.gz).
   python level_channels.py <cache> <ground-socal folder>
   bake.py used to lay every inland water flat at its lower end, which cut trenches up to 110 m deep along the Los Angeles River and Tujunga Wash.
   Only cells of those channels (RIVERS) that stand well off the cached elevation tiles change; lakes and reservoirs stay flat, and every other cell keeps its number exactly."""
import sys, os, json, glob, gzip, math
import numpy as np, cv2
from scipy import ndimage as ndi
from PIL import Image
cache, out = sys.argv[1] + '/socal', sys.argv[2]; f32 = np.float32
S, N, W, E = 32.33, 35.65, -120.15, -115.25; BOX = 33.60, 34.40, -118.75, -117.70
# south, north, west, east of each stretch: Tujunga Wash, the river in the Valley, Verdugo Wash, the river past Griffith Park, downtown to the harbour, Rio Hondo, Whittier, Ballona Creek, Santa Ana River, San Diego Creek
RIVERS = [(34.19, 34.275, -118.45, -118.36), (34.148, 34.19, -118.51, -118.405), (34.14, 34.20, -118.33, -118.20), (34.107, 34.14, -118.285, -118.17), (33.90, 34.107, -118.25, -118.17), (34.06, 34.115, -118.03, -117.96), (33.92, 34.05, -118.17, -118.04), (34.00, 34.05, -118.41, -118.34), (33.80, 33.85, -117.90, -117.84), (33.66, 33.70, -117.87, -117.77)]
n11 = 2 ** 11; fs = [tuple(map(int, os.path.basename(p)[:-4].split('_'))) for p in glob.glob(cache + '/dem11/*.png')]
ax, ay = min(f[0] for f in fs), min(f[1] for f in fs); bx, by = max(f[0] for f in fs), max(f[1] for f in fs)
mos = np.zeros(((by - ay + 1) * 256, (bx - ax + 1) * 256), f32)
for x, y in fs:
    a = np.asarray(Image.open(f'{cache}/dem11/{x}_{y}.png').convert('RGB')).astype(f32); mos[(y - ay) * 256:(y - ay + 1) * 256, (x - ax) * 256:(x - ax + 1) * 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
mos[mos < -400] = 0; mos = cv2.GaussianBlur(mos, (0, 0), 1.6); m = json.load(open(out + '/meta.json'))
for nm, w, h in (('height.bin.gz', m['hw'], m['hh']), ('height-phone.bin.gz', m['phw'], m['phh'])):
    q = np.cumsum(np.frombuffer(gzip.open(f'{out}/{nm}').read(), '<i2').reshape(h, w).astype(np.int32), 1)
    lo = W + np.arange(w) / (w - 1) * (E - W); la = N - np.arange(h) / (h - 1) * (N - S)
    tx = (lo + 180) / 360 * n11 * 256 - ax * 256 - .5; ty = (1 - np.arcsinh(np.tan(np.radians(la))) / math.pi) / 2 * n11 * 256 - ay * 256 - .5
    gx, gy = np.meshgrid(tx.astype(f32), ty.astype(f32)); true = cv2.GaussianBlur(np.maximum(cv2.remap(mos, gx, gy, cv2.INTER_CUBIC), 1.5), (0, 0), .7)
    LA, LO = np.meshgrid(la, lo, indexing='ij'); box = (LA > BOX[0]) & (LA < BOX[1]) & (LO > BOX[2]) & (LO < BOX[3]); off = true - q * m['q']
    sea = ndi.binary_dilation(ndi.binary_opening(q == 0, np.ones((5, 5))), np.ones((9, 9))); box &= ~sea & np.any([(LA > a) & (LA < b) & (LO > c) & (LO < d) for a, b, c, d in RIVERS], 0)      # the shore, its cliffs and every lake stay as they are
    lab, n = ndi.label((np.abs(off) > 7) & box, np.ones((3, 3))); fix = np.zeros(q.shape, bool); big = 0
    for i, s in enumerate(ndi.find_objects(lab), 1):
        c = lab[s] == i; a = np.abs(off[s][c])
        if a.max() > 14: fix[s] |= c; big += c.sum() > 20
    fix |= ndi.binary_dilation(fix, np.ones((3, 3))) & box & (np.abs(off) > 3)
    new = np.where(fix, np.round(true / m['q']).astype(np.int32), q); print(nm, 'longer channels', big, 'changed', (new != q).sum(), 'of', q.size, 'outside the box', ((new != q) & ~box).sum())
    open(f'{out}/{nm}', 'wb').write(gzip.compress(np.diff(new, axis=1, prepend=0).astype('<i2').tobytes(), 9, mtime=0))
