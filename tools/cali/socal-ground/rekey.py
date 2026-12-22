"""Rebuild the sea key (alpha: 255 land and lakes, 170 open sea, 0 across the border) of baked sheets without a full bake.
   python -I rekey.py <in day.webp> <out day.webp> <quality>"""
import sys, os, numpy as np, cv2
from PIL import Image
src, dst, q = sys.argv[1], sys.argv[2], int(sys.argv[3])
a = np.asarray(Image.open(src).convert('RGBA')).copy(); H, W = a.shape[:2]
lon = -119.35 + (np.arange(W) + .5) / W * 2.8; lat = 34.70 - (np.arange(H) + .5) / H * 2.37
gone = a[..., 3] < 100; west = gone & (lon[None] < -117.16)          # the Coronado Islands sit in the sea south of the border: close the hole
west = cv2.dilate(west.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0; west &= (lat[:, None] < 32.5)
a[west, :3] = (98, 163, 174); a[west, 3] = 255; gone &= ~west
blue = (a[..., 2].astype(int) > a[..., 0].astype(int) + 14) & ~gone
n, lab = cv2.connectedComponents(blue.astype(np.uint8), connectivity=4); sea = lab == lab[int(H * .75), 4]
a[..., 3] = np.where(gone, 0, np.where(sea, 170, 255))
Image.fromarray(a).save(dst, quality=q, method=5, alpha_quality=100); print(dst, a.shape, sea.mean(), os.path.getsize(dst) / 1e6)
