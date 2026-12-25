"""The Delta's and the San Joaquin's real fields for the Bay view, over the main sheet's drawn checkerboard (bake.py, "farm fields").
   python -I delta_fields.py <cache> <cali/ground folder>      writes delta-fields.webp; its box is repeated in cali/ground.js
   Every field is where the USDA's 2023 crop map (about 130 m) has it, in a quiet colour for what grows there; alpha is how much farmland it is."""
import sys, math, os
import numpy as np, cv2
from PIL import Image
cache, out = sys.argv[1:3]; f32 = np.float32; KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57
S, N, W, E = 37.30, 38.34, -122.02, -120.92; PX, FX, FZ = .2636 / 2, -460.0, -548.0       # the statewide frame, as in ../bake_state_ground.py
hx = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], f32); blur = lambda a, s: cv2.GaussianBlur(a.astype(f32), (0, 0), s)
i0, i1 = round(((W + 119.4) * KX - FX) / PX), round(((E + 119.4) * KX - FX) / PX); j0, j1 = round(((37.2 - N) * KY - FZ) / PX), round(((37.2 - S) * KY - FZ) / PX)
a = np.load(cache + '/crops2023-frame2x.npy', mmap_mode='r')[j0:j1, i0:i1]
# what looks alike from the air is one colour: grain and hay, green row crops, alfalfa and pasture, orchards, vines, fallow
G = {'#c2b478': (21, 23, 24, 27, 28, 205, 33, 6, 4), '#93a55c': (1, 2, 36, 37, 41, 53, 58, 59, 225, 226, 236), '#a3ac64': (54, 42, 43, 47, 48, 49, 50, 206, 209, 213, 216, 221, 222, 227, 229, 242, 243, 246),
     '#7d9355': (75, 76, 204, 71, 74, 211, 66, 67, 68, 72, 77, 212, 218, 220, 223), '#98a066': (69,), '#b9ae78': (61,), '#a8ab68': (176,)}
cls = np.zeros(a.shape, np.uint8)
for k, v in enumerate(G.values()): cls[np.isin(a, v)] = k + 1
nat = np.isin(a, (0, 81, 83, 111, 92, 87, 190, 195, 121, 122, 123, 124, 82, 141, 142, 143, 63, 152, 64, 131, 65, 88, 112)); cls[(cls == 0) & ~nat] = 3
votes = np.stack([cv2.boxFilter((cls == k).astype(f32), -1, (3, 3)) for k in range(len(G) + 1)]); votes[1:] += .02 * np.stack([(cls == k) for k in range(1, len(G) + 1)]); cls = votes.argmax(0)      # stray pixels join the field around them
farm = np.clip(blur((cls > 0) & (cls < 7), 3) * 1.9 - .45, 0, 1)
col = np.stack([hx('#a8ab68')] + [hx(c) for c in G])[cls]; mean = np.stack([blur(col[..., k] * (cls > 0), 14) / np.maximum(blur(cls > 0, 14), .02) for k in range(3)], -1); col += (mean - col) * .30
col = np.where((cls > 0)[..., None], col, np.clip(mean, 90, 200)); up = lambda m: cv2.resize(m, None, fx=1.1, fy=1.1, interpolation=cv2.INTER_CUBIC)
im = np.dstack([up(col.astype(f32)), up(farm.astype(f32)) * 255]).clip(0, 255).round().astype(np.uint8); f = out + '/delta-fields.webp'
Image.fromarray(im, 'RGBA').save(f, quality=44, alpha_quality=40, method=6, exact=False); print(im.shape, os.path.getsize(f), 'farm', farm.mean(), 'box', [round(v, 4) for v in (FX + i0 * PX, FZ + j0 * PX, FX + i1 * PX, FZ + j1 * PX)], np.bincount(cls.ravel()))
