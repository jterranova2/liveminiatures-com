"""The strip of Mexico along California's border beside the SoCal sheet, painted by the very rules of bake.py so the land runs on across the line.
   python sd_border.py <ground cache> <repo>/cali/ground-socal        (cali/sd-city.js draws it; it comes with the San Diego close-up)
   sd-border.webp    colour, and in alpha land; the picture leans with the border: across is x, down is km south of the line
   sd-border.bin.gz  heights in the same leaning grid, 250 m apart, in steps of 8 m, then the Coronado Islands' in a plain grid, in steps of 2 m
   sd-islands.webp   the Coronado Islands: colour, and in alpha land"""
import sys, os, gzip
here = os.path.dirname(os.path.abspath(__file__)); dest = sys.argv[2]; src = open(here + '/bake.py', encoding='utf8').read().split('# alpha is a plain three-way key')[0]
def swap(a, b):
    global src; assert src.count(a) == 1, a; src = src.replace(a, b)
swap("else (32.33, 34.70, -119.35, -116.55)", "else (32.252, 32.765, -117.36, -115.31)"); swap("TW = 3584 if WIDE else 4096", "TW = 3000"); swap("lab[int(TH * .75), 4]", "lab[int(TH * .3), 4]")
for road in ("mix(lines(['primary'], 2.2) * near_, '#8f8069', .42); mix(lines(['primary'], 1.3) * near_, '#ffe9b8', .90)", "mix(lines(['link'], .6), '#f0cf90', .6); mix(lines(['motorway', 'trunk'], 4.6), '#6b563b', .66); mix(lines(['motorway', 'trunk'], 2.8), '#ffcb70', 1)"): swap(road, 'pass')      # California's roads by the line would leave stubs
argv = sys.argv; sys.argv = ['bake.py', argv[1], dest, 'core']; exec(compile(src, 'bake.py', 'exec')); sys.argv = argv
land = np.clip(1 - wmask, 0, 1); lakes = 1 - blur(sea, 1); col = np.clip(col, 0, 255)
ax, az, bx, bz = (-117.1236 + 119.4) * KX, (37.2 - 32.5343) * KY - .3, (-114.7196 + 119.4) * KX, (37.2 - 32.7187) * KY - .3; line = lambda x: az + (x - ax) * (bz - az) / (bx - ax)
B = dict(x0=198.0, x1=360.0, d0=-1.0, d1=30.0)
def lean(a, w, h, flat=None, interp=cv2.INTER_AREA):
    s = 3 if interp == cv2.INTER_AREA else 1; x = B['x0'] + (np.arange(w * s) + .5) / (w * s) * (B['x1'] - B['x0']); dd = B['d0'] + (np.arange(h * s) + .5) / (h * s) * (B['d1'] - B['d0'])
    if s == 1: x = np.linspace(B['x0'], B['x1'], w); dd = np.linspace(B['d0'], B['d1'], h)
    if flat: x = np.linspace(flat[0], flat[1], w * s); z = np.linspace(flat[2], flat[3], h * s); gx, gz = np.meshgrid(x, z)
    else: gx = np.repeat(x[None], h * s, 0); gz = line(gx) + dd[:, None]
    o = cv2.remap(a.astype(f32), ((gx - X0) / PX - .5).astype(f32), ((gz - Z0) / PX - .5).astype(f32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); return cv2.resize(o, (w, h), interpolation=cv2.INTER_AREA) if s > 1 else o
def picture(nm, w, h, q, flat=None, al=lakes):
    m = lean(al, w, h, flat); c = lean(col * al[..., None], w, h, flat) / np.maximum(lean(al, w, h, flat), .04)[..., None]; im = np.dstack([c, m * 255]).clip(0, 255).astype(np.uint8)
    e = m < .02; near = cv2.inpaint(im[..., :3], e.astype(np.uint8), 4, cv2.INPAINT_TELEA) if flat else im[..., :3]; im[..., :3] = near; Image.fromarray(im).save(f'{dest}/{nm}', quality=q, method=6, exact=False, alpha_quality=60); log(nm, w, h, os.path.getsize(f'{dest}/{nm}'))
picture('sd-border.webp', 2048, 400, int(os.environ.get('Q', 74)))
I = (183.0, 197.0, 522.0, 537.0); picture('sd-islands.webp', 448, 480, 70, I)
hh = np.where(sea, 0, np.maximum(elev, 1.5)); W2, H2 = 649, 125
a = np.round(lean(blur(hh, 1.6), W2, H2, interp=cv2.INTER_LINEAR) / 8).clip(0, 255).astype(np.int16); b = np.round(lean(blur(hh, .6), 113, 121, I, cv2.INTER_LINEAR) / 2).clip(0, 255).astype(np.int16)
raw = b''.join(np.diff(m, axis=1, prepend=0).astype(np.int8).tobytes() for m in (a, b)); assert np.abs(np.diff(a, axis=1)).max() < 128 and np.abs(np.diff(b, axis=1)).max() < 128
open(dest + '/sd-border.bin.gz', 'wb').write(gzip.compress(raw, 9, mtime=0)); log('heights', a.max() * 8, b.max() * 2, os.path.getsize(dest + '/sd-border.bin.gz'))
