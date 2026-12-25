"""Take the Coronado Islands out of the Baja pictures (cali/sd-border.js and the SoCal sheet draw them), and quiet the bright shallows of the day picture: python baja_islands.py <repo>/cali
   baja-dec24.webp -> baja-dec25.webp, baja-night-dec24.webp -> baja-night-dec25.webp; run after bake_baja.py"""
import sys, math
import numpy as np, cv2
from PIL import Image
cali = sys.argv[1]; squeeze = lambda u: (math.sqrt(1 + 8 * u) - 1) / 2
day, night = (np.asarray(Image.open(f'{cali}/{n}.webp')).copy() for n in ('baja-dec24', 'baja-night-dec24')); H, W = day.shape[:2]
x0, x1 = (int(squeeze((x - 170) / 230) * W) for x in (182, 198)); y0, y1 = (int(squeeze((z - 490) / 160) * H) for z in (519, 539))
a = day[y0:y1, x0:x1]; m = cv2.dilate((a[..., 3] > 8).astype(np.uint8), np.ones((5, 5)))
sea = cv2.GaussianBlur(cv2.inpaint(a[..., :3].copy(), m, 6, cv2.INPAINT_TELEA), (0, 0), 2.5); a[..., :3] = np.where((cv2.dilate(m, np.ones((3, 3))) > 0)[..., None], sea, a[..., :3]); a[..., 3] = 0; night[y0:y1, x0:x1] = 0
# by day the shallows along the coast glowed far brighter than San Diego's: most of what rises above the open water's own blue is taken back
rgb = day[..., :3].astype(np.float32); base = np.float32([31, 97, 129]); quiet = base + (rgb - base) * 0.22; k = (np.clip((rgb[..., :1] - 31) / 5, 0, 1) * (day[..., 3:] < 128)); day[..., :3] = np.clip(rgb + (quiet - rgb) * k + .5, 0, 255)
Image.fromarray(day).save(f'{cali}/baja-dec25.webp', quality=72, method=6, exact=True, alpha_quality=80); Image.fromarray(night).save(f'{cali}/baja-night-dec25.webp', quality=66, method=6)
