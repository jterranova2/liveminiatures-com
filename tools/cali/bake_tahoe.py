"""The Nevada side of Lake Tahoe, so the lake is whole: a small ground picture and a height grid, read by cali/tahoe.js.
   Its colours are learned from the California side of the state picture (same land cover, same light), so the two halves match.
   python -I bake_tahoe.py <z9 tile folder> <cache> <cali folder>        Heights: AWS Terrain Tiles, zoom 9. Cover: ESA WorldCover (coverstate files)."""
import sys, os, math
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi
tiles, cache, cali = sys.argv[1:4]; f32 = np.float32; blur = lambda a, s: cv2.GaussianBlur(a.astype(f32), (0, 0), s)
sm = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1)).astype(f32)
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57
X0, X1, Z0, Z1, CELL = -60.0, -26.0, -250.0, -170.0, 0.5      # the box and the height step are repeated in cali/tahoe.js
A, AX0, AZ0, AW, AH = .125, -130.0, -290.0, 840, 1240           # the wider sheet the colours are learned on
x = AX0 + (np.arange(AW) + .5) * A; z = AZ0 + (np.arange(AH) + .5) * A; lon = x / KX - 119.4; lat = 37.2 - z / KY
tx0, ty0, n = 83, 189, 512; m = np.zeros((14 * 256, 7 * 256), f32)
for i in range(7):
    for j in range(14):
        a = np.asarray(Image.open(f'{tiles}/9_{tx0 + i}_{ty0 + j}.png').convert('RGB')).astype(f32); m[j * 256:j * 256 + 256, i * 256:i * 256 + 256] = a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
def dem(la, lo):
    gx, gy = np.meshgrid(((lo + 180) / 360 * n * 256 - tx0 * 256 - .5).astype(f32), ((1 - np.arcsinh(np.tan(np.radians(la))) / math.pi) / 2 * n * 256 - ty0 * 256 - .5).astype(f32)); return cv2.remap(m, gx, gy, cv2.INTER_CUBIC)
el = dem(lat, lon); spot = np.ix_(np.abs(lat - 39.2366) < .012, np.abs(lon + 120) < .015); q = el[spot].copy(); print('spike', q.min(), q.max())
for _ in range(6): q = cv2.medianBlur(q, 5)      # one bad height in the tiles, on the north shore
el[spot] = q; print('after', q.min(), q.max()); cov = np.zeros((AH, AW), np.uint8)
for a in (36, 39):
    for o in (123, 120):
        c = np.load(f'{cache}/coverstate-N{a}W{o}.npy'); h, w = c.shape; ix = ((lon + o) / 3 * w).astype(int); iy = ((a + 3 - lat) / 3 * h).astype(int); X = (ix >= 0) & (ix < w); Y = (iy >= 0) & (iy < h); cov[np.ix_(Y, X)] = c[np.ix_(iy[Y], ix[X])]
flat = (np.abs(el - np.median(el[(np.abs(lat - 39.1) < .03)][:, np.abs(lon + 120.03) < .03])) < 4); lab, _ = ndi.label(flat); lake = lab == lab[np.argmin(abs(lat - 39.1)), np.argmin(abs(lon + 120.03))]
lake = blur(ndi.binary_fill_holes(ndi.binary_opening(lake, iterations=3)), 1.6) > .5; inside = ndi.distance_transform_edt(lake) * A
print('lake km2', lake.sum() * A * A, 'level', np.median(el[lake]), 'lon', lon[lake.any(0)].min(), lon[lake.any(1 - 1)].max(), 'lat', lat[lake.any(1)].min(), lat[lake.any(1)].max())
def shade(h, k):
    gy, gx = np.gradient(h, A * 1000); q = np.sqrt(1 + (gx * k) ** 2 + (gy * k) ** 2); return ((gx * k * .55 + gy * k * .6 + .58) / q / 1.0).astype(f32)
cl = [blur(np.isin(cov, c), 1.5) for c in ((10,), (20, 95, 100), (30, 40, 90), (50,), (60, 70))]
tot = sum(cl); cl = [c / np.maximum(tot, .02) for c in cl]; far = tot < .1; idx = ndi.distance_transform_edt(far, return_distances=False, return_indices=True); cl = [c[idx[0], idx[1]] for c in cl]      # shores take the nearest dry ground's cover
s1, s2 = shade(blur(el, 1), 2.5), shade(blur(el, 5), 4); e = (el - 2000) / 1000
F = np.stack(cl + [s1 * cl[0], s1 * (1 - cl[0]), s2, e, e * e, blur(el, 1.5) / 100 - blur(el, 6) / 100], -1)
L = np.asarray(Image.open(f'{cali}/land-coast-dec22b.webp').convert('RGBA')).astype(f32); gx, gy = np.meshgrid(((x + 460) / .2636 - .5).astype(f32), ((z + 548) / .2636 - .5).astype(f32)); P = cv2.remap(L, gx, gy, cv2.INTER_LINEAR)
ca = P[..., 3] > 250; ca = ndi.binary_erosion(ca, iterations=4); wet = P[..., 2] > P[..., 0] + 8
t = ca & ~ndi.binary_dilation(wet, iterations=3) & ~ndi.binary_dilation(lake, iterations=5) & (x[None, :] > -115); co, *_ = np.linalg.lstsq(F[t], P[t][:, :3], rcond=None); F[..., -1] = np.clip(F[..., -1], *np.percentile(F[t][:, -1], [1, 99])); fit = F @ co
print('ground fit: spread of picture', P[t][:, :3].std(0), 'left over', (P[t][:, :3] - fit[t]).std(0))
bins = np.arange(0, 12, .25); w = ca & lake; mid = np.array([np.median(P[w & (np.abs(inside - b) < .25)][:, :3], 0) if (w & (np.abs(inside - b) < .25)).sum() > 30 else [np.nan] * 3 for b in bins]); ok = np.isfinite(mid[:, 0]); print(np.round(mid[ok][::3]))
water = np.stack([np.interp(inside, bins[ok], mid[ok][:, i]) for i in range(3)], -1); k = blur(lake, .8)[..., None]
out = np.clip(fit, 0, 255) * (1 - k) + water * k; pale = blur(cv2.medianBlur(np.clip(out, 0, 255).astype(np.uint8), 5), 1); out = np.where((pale.sum(-1) - out.sum(-1) > 90)[..., None], pale, out)      # no stray dark specks
near = blur(ndi.binary_erosion(ca, iterations=3), 1)[..., None]; out = out * (1 - near) + P[..., :3] * near      # the California half is the picture itself
off = ndi.distance_transform_edt(~lake) * A; rng = np.random.default_rng(5); wob = blur(rng.standard_normal((AH, AW)), 22); wob /= wob.std()
keep = 1 - sm(6.0, 19.0, off + wob * 1.0)                                              # 1 round the lake, 0 where it has sunk back to the land next door
sx, sy = slice(round((X0 - AX0) / A), round((X1 - AX0) / A)), slice(round((Z0 - AZ0) / A), round((Z1 - AZ0) / A)); print('at the box edge', keep[sy, sx][0].max(), keep[sy, sx][-1].max(), keep[sy, sx][:, -1].max())
hs = np.fromfile(f'{cali}/height-dec22b.bin', np.int16).reshape(618, 541); hd = hs.copy(); cx, cz = np.meshgrid(-460 + np.arange(541) * 1.75, -548 + np.arange(618) * 1.75)      # a pit in the state's own heights where the lake's north shore meets the line
el2 = blur(el, 5); true = cv2.remap(el2, ((cx - AX0) / A - .5).astype(f32), ((cz - AZ0) / A - .5).astype(f32), cv2.INTER_LINEAR); bad = (hs != -32768) & (cx > -72) & (cx < -48) & (cz > -262) & (cz < -186) & (np.abs(hs - true) > 260)
print('heights mended', bad.sum(), [(round(37.2 - cz[i, j] / KY, 2), round(cx[i, j] / KX - 119.4, 2), int(hs[i, j]), int(true[i, j])) for i, j in np.argwhere(bad)][:20]); hd[bad] = np.round(true[bad]); hd.tofile(f'{cali}/height-dec25.bin')
print('darkest', out[keep > .9].min(0)); rgba = np.dstack([out, keep * 255])[sy, sx]; Image.fromarray(np.clip(rgba, 0, 255).astype(np.uint8)).save(f'{cali}/tahoe-dec25.webp', quality=88, method=6, exact=True)
gw, gh = round((X1 - X0) / CELL) + 1, round((Z1 - Z0) / CELL) + 1; hx = X0 + np.arange(gw) * CELL; hz = Z0 + np.arange(gh) * CELL
g = lambda a: cv2.remap(a.astype(f32), *np.meshgrid(((hx - AX0) / A - .5).astype(f32), ((hz - AZ0) / A - .5).astype(f32)), cv2.INTER_LINEAR)
lev = np.median(el[lake]); H = np.where(lake, lev, blur(el, 3)); Hg = g(H); Hg[g(lake) > .5] = lev
np.concatenate([np.round(Hg).astype(np.int16).ravel(), np.round(g(keep) * 10000).astype(np.int16).ravel()]).tofile(f'{cali}/tahoe-dec25.bin'); print(gw, gh, Hg.min(), Hg.max(), [os.path.getsize(f'{cali}/tahoe-dec25.{q}') for q in ('webp', 'bin')])
