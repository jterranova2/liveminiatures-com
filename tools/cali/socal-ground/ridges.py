"""The real ridges of the mountains around Los Angeles, for the zoom in (cali/ground-socal/la-ridges*.webp).

The page's own heights are about 300 m apart, so from close by every slope is one smooth fold. This is what they leave
out: AWS Terrain Tiles (zoom 11, about 63 m to a pixel) less the same heights smoothed, as one gray picture.
Mid gray is no difference, white 140 m above its surroundings, black 140 m below. Flat land is left plain gray.

  python ridges.py <tile folder> <output folder>
"""
import math, os, sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, map_coordinates
SRC, OUT = sys.argv[1:3]
LON, LAT, SPAN = (-119.10, -117.35), (34.70, 33.60), 140.0      # the same box and span as RIDGE in ground-socal.js
N = 2048
tx = lambda lo: (lo + 180) / 360 * N
ty = lambda la: (1 - np.arcsinh(np.tan(np.radians(la))) / math.pi) / 2 * N
x0, x1, y0, y1 = int(tx(LON[0])), int(tx(LON[1])), int(ty(LAT[0])), int(ty(LAT[1]))
dem = np.zeros(((y1 - y0 + 1) * 256, (x1 - x0 + 1) * 256), np.float32)
for y in range(y0, y1 + 1):
    for x in range(x0, x1 + 1):
        p = np.asarray(Image.open(os.path.join(SRC, f'{x}_{y}.png')).convert('RGB')).astype(np.float32)
        dem[(y - y0) * 256:(y - y0 + 1) * 256, (x - x0) * 256:(x - x0 + 1) * 256] = p[..., 0] * 256 + p[..., 1] + p[..., 2] / 256 - 32768
dem = np.maximum(dem, 0); fine = dem - gaussian_filter(dem, 3.4)      # what a 300 m grid cannot hold
gy, gx = np.gradient(gaussian_filter(dem, 3.0), 63.0); steep = np.clip((np.hypot(gx, gy) - 0.05) / 0.13, 0, 1); fine *= gaussian_filter(steep, 2.0)
print('metres left out: ', np.percentile(np.abs(fine[steep > .5]), [50, 90, 99]).round(1))
for name, w, q in (('la-ridges', 1792, 62), ('la-ridges-phone', 1408, 54)):
    h = round(w * (LAT[0] - LAT[1]) * 110.57 / ((LON[1] - LON[0]) * 111.32 * math.cos(math.radians(37.2))))
    lon = LON[0] + (np.arange(w) + .5) / w * (LON[1] - LON[0]); lat = LAT[0] + (np.arange(h) + .5) / h * (LAT[1] - LAT[0])
    yy, xx = np.meshgrid((ty(lat) - y0) * 256 - .5, (tx(lon) - x0) * 256 - .5, indexing='ij')
    src = gaussian_filter(fine, 0.35 * dem.shape[1] / w / 1.0) if w < 1500 else fine
    img = np.clip(127.5 + map_coordinates(src, [yy, xx], order=1) / SPAN * 127.5, 0, 255).round().astype(np.uint8)
    Image.fromarray(img).convert('RGB').save(os.path.join(OUT, name + '.webp'), quality=q, method=6)
    print(name, img.shape, os.path.getsize(os.path.join(OUT, name + '.webp')))
