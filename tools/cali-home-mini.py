"""Bake the homepage table model for the California Miniature (assets/mini-cali-<hash>.json + .webp).

Same file shape as the other table models (tools/mini/bake.py), so assets/mini-*.js draws it on the thin board
with no script change. Inputs, all public: the California land picture with its per-pixel shoreline
(cali/land-coast-dec10.webp), AWS Terrain elevations resampled onto it (elev.npy, made by tools/cali/bake_coast.py)
and the Tier 1 highways listed in cali/model.js.

  python tools/cali-home-mini.py <land-coast webp> <elev.npy> <cali/model.js> <out assets dir>
"""
import base64, hashlib, io, json, math, os, random, re, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as ndi
Image.MAX_IMAGE_PIXELS = None
LAND, ELEV, MODEL, OUT = sys.argv[1:5]
DEG = math.pi / 180
LAT0, LON0 = 37.2, -119.4
KX, KY = 111.32 * math.cos(LAT0 * DEG), 110.57
PX, FX, FZ = 0.2636, -460.0, -548.0            # land picture: km per pixel and its north-west corner (world km)
ll = lambda lat, lon: ((lon - LON0) * KX, (LAT0 - lat) * KY)
# wider than the state on purpose: the board must cover the stand's dark foot (aspect under about .95), so there is open Pacific to the west
LON_W, LON_E, LAT_S, LAT_N = -127.05, -113.45, 32.25, 42.25
TEX_W, GW, TABLE_METRES = 1500, 200, 17000.0

land_im = Image.open(LAND).convert('RGBA'); elev_full = np.load(ELEV)
wx0, wz0 = ll(LAT_N, LON_W); wx1, wz1 = ll(LAT_S, LON_E)
sw, sh = wx1 - wx0, wz1 - wz0; aspect = sh / sw
W = TEX_W; H = round(W * aspect)
box = [round((wx0 - FX) / PX), round((wz0 - FZ) / PX), round((wx1 - FX) / PX), round((wz1 - FZ) / PX)]
tex = np.asarray(land_im.crop(box).resize((W, H), Image.LANCZOS), np.float32)
ef = np.full((box[3] - box[1], box[2] - box[0]), 100.0, np.float32)   # past the picture: dry mat to the east...
ef[:, :max(0, -box[0]) + 2] = -100.0                                    # ...and open sea to the west
ys, xs = max(0, box[1]), max(0, box[0]); ye, xe = min(elev_full.shape[0], box[3]), min(elev_full.shape[1], box[2])
ef[ys - box[1]:ye - box[1], xs - box[0]:xe - box[0]] = elev_full[ys:ye, xs:xe]
elev = np.asarray(Image.fromarray(ef).resize((W, H), Image.BILINEAR), np.float32)
is_land = tex[..., 3] > 127
# sea: low ground joined to the Pacific; everything else that is not California is the dry mat (other states, Mexico)
low = (elev <= -0.5) & ~is_land
lab, _ = ndi.label(low)
sea = (lab == lab[H // 2, 3]) & ~is_land
sea = ndi.binary_dilation(sea, iterations=3) & ~is_land        # close the hairline between shore and sea
mat = ~is_land & ~sea
elev_m = np.where(is_land, np.clip(elev, 0, 4400), 0)

not_sea = ((~sea).astype(np.uint8) * 255)
shelf = np.asarray(Image.fromarray(not_sea).filter(ImageFilter.GaussianBlur(26)), np.float32) / 255
water = np.array((38., 104., 138.)) * (1 - shelf[..., None]) + np.array((104., 172., 182.)) * shelf[..., None]
land_rgb = np.clip((tex[..., :3] - 128) * 1.12 + 118, 0, 255)   # a little more contrast: the table light washes it out otherwise
alpine = np.clip((elev_m - 2300) / 1500, 0, 1)[..., None]
land_rgb = land_rgb * (1 - alpine * .3) + np.array((240., 238., 234.)) * (alpine * .3)
dry = np.where(is_land[..., None], land_rgb, np.array((196., 188., 172.), np.float32))
soft = np.asarray(Image.fromarray(not_sea).filter(ImageFilter.GaussianBlur(1.2)), np.float32)[..., None] / 255
img = Image.fromarray(np.clip(water * (1 - soft) + dry * soft, 0, 255).astype(np.uint8), 'RGB')
d = ImageDraw.Draw(img)
P = lambda wx, wz: ((wx - wx0) / sw * W, (wz - wz0) / sh * H)
nx = lambda wx: round((wx - wx0) / sw - .5, 5)
nz = lambda wz: round((wz - wz0) / sw - .5 * aspect, 5)
def on_land(wx, wz):
    px, py = int((wx - wx0) / sw * W), int((wz - wz0) / sh * H)
    return 4 <= px < W - 4 and 4 <= py < H - 4 and bool(is_land[py, px])

src = open(MODEL, encoding='utf-8').read()
tier1 = re.search(r'const ROAD_TIER_1 = \[([\s\S]*?)\n\];', src).group(1)
routes = []
for blk in re.split(r'\n  // ', tier1)[1:]:
    pts = [(float(a), float(b)) for a, b in re.findall(r'\[\s*(-?[0-9.]+)\s*,\s*(-?[0-9.]+)\s*\]', blk)]
    if len(pts) > 1: routes.append(pts)
for r in routes:                                   # highways stop at the state line
    run = []
    for lat, lon in r:
        w = ll(lat, lon)
        if on_land(*w) or (run and not mat[min(H - 1, max(0, int(P(*w)[1]))), min(W - 1, max(0, int(P(*w)[0])))]): run.append(P(*w))
        else:
            if len(run) > 1: d.line(run, fill=(92, 86, 78), width=4, joint='curve'); d.line(run, fill=(226, 198, 142), width=2, joint='curve')
            run = []
    if len(run) > 1: d.line(run, fill=(92, 86, 78), width=4, joint='curve'); d.line(run, fill=(226, 198, 142), width=2, joint='curve')

GH = round(GW * aspect)
lm = Image.fromarray(not_sea).filter(ImageFilter.GaussianBlur(1.6)).resize((GW, GH), Image.LANCZOS)
el = np.power(np.clip(elev_m / 4400.0, 0, 1), .8)
elg = Image.fromarray((el * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2)).resize((GW, GH), Image.BILINEAR)
Wm = min(1.86 if aspect < .62 else 1.74, 2.22 / math.hypot(1, aspect))
emax = round(.085 / ((Wm / TABLE_METRES) * 2.4), 1)   # the Sierra crest stands about .085 above the board
out = dict(key='cali', aspect=round(aspect, 5), metres=TABLE_METRES, origin=dict(lat=LAT0, lon=LON0),
           box=[round(wx0 * 1000, 1), round(-wz1 * 1000, 1), round(wx1 * 1000, 1), round(-wz0 * 1000, 1)],
           grid=dict(w=GW, h=GH, b64=base64.b64encode(lm.tobytes()).decode(), elev=base64.b64encode(elg.tobytes()).decode(), emax=emax),
           runways=[], buildings=[], lanes={'taxi': [], 'ships': []})

cities = [  # name, lat, lon, towers, tower radius km, height range, blocks, block radius km
    ('Los Angeles', 34.050, -118.250, 24, 11, (95, 230), 1500, 34), ('San Francisco', 37.786, -122.408, 20, 6.5, (95, 225), 800, 12),
    ('San Diego', 32.716, -117.161, 16, 8, (80, 185), 850, 20), ('San Jose', 37.338, -121.886, 16, 8.5, (70, 165), 900, 19),
    ('Sacramento', 38.580, -121.494, 16, 7.5, (80, 185), 850, 18), ('Oakland', 37.806, -122.264, 12, 6, (75, 170), 650, 14),
    ('Fresno', 36.738, -119.787, 10, 7.5, (60, 130), 600, 16), ('Long Beach', 33.770, -118.190, 10, 6, (65, 140), 600, 14),
    ('Anaheim', 33.836, -117.914, 8, 7, (55, 120), 700, 18), ('Riverside', 33.953, -117.396, 8, 7, (55, 115), 600, 18),
    ('Bakersfield', 35.373, -119.019, 8, 6, (55, 115), 440, 13), ('Stockton', 37.958, -121.291, 7, 5.5, (55, 110), 380, 12),
    ('Santa Barbara', 34.420, -119.698, 5, 4.5, (46, 90), 220, 9), ('Redding', 40.587, -122.392, 6, 5, (50, 100), 280, 10),
    ('Santa Rosa', 38.440, -122.714, 6, 5, (50, 100), 320, 11), ('Modesto', 37.639, -120.997, 6, 5, (50, 96), 300, 11),
    ('Eureka', 40.796, -124.155, 5, 4.5, (46, 90), 200, 9), ('Monterey', 36.598, -121.886, 5, 4.5, (46, 90), 220, 9),
    ('Palm Springs', 33.830, -116.545, 5, 5, (44, 84), 240, 11), ('Chico', 39.729, -121.838, 5, 4.8, (48, 96), 260, 10),
    ('San Luis Obispo', 35.283, -120.660, 4, 4, (44, 84), 180, 8), ('El Centro', 32.792, -115.563, 4, 4, (42, 80), 180, 9),
]
rng = random.Random(4207); K = 1.5; rows = []     # K: footprints drawn larger so towns read at state scale
for _, lat, lon, nt, trad, (h0, h1), nb, brad in cities:
    cx, cz = ll(lat, lon); made = 0
    for _ in range(nt * 14):
        if made >= nt: break
        a, rr = rng.uniform(0, math.tau), rng.random() ** .72 * trad
        wx, wz = cx + math.cos(a) * rr, cz + math.sin(a) * rr
        if not on_land(wx, wz): continue
        bw, bd, ang = rng.uniform(1.4, 2.6) * K, rng.uniform(1.3, 2.4) * K, rng.uniform(0, math.pi)
        ca, sa = math.cos(ang), math.sin(ang); pts = []
        for sx, sz in ((-bw, -bd), (bw, -bd), (bw, bd), (-bw, bd)): pts += [nx(wx + sx * ca - sz * sa), nz(wz + sx * sa + sz * ca)]
        fo = max(.3, 1 - rr / trad)
        out['buildings'].append(['o', round((h0 + (h1 - h0) * fo ** .65 * rng.uniform(.72, 1.05)) * .6, 1)] + pts); made += 1
    made = 0
    for _ in range(nb * 5):
        if made >= nb: break
        a, rr = rng.uniform(0, math.tau), rng.random() ** .78 * brad
        wx, wz = cx + math.cos(a) * rr, cz + math.sin(a) * rr
        if not on_land(wx, wz): continue
        fo = max(.15, 1 - rr / brad)
        rows.append((wx, wz, int(rng.uniform(22, 56)), int(rng.uniform(20, 50)), rng.randrange(256), min(255, max(7, int(round(8 + 23 * fo ** 1.1 * rng.uniform(.55, 1.15)))))))
        made += 1
for r in routes:                                   # sparse lights along the highways after dark
    for (a, b) in zip(r, r[1:]):
        ax, az = ll(*a); bx, bz = ll(*b); n = max(1, int(math.hypot(bx - ax, bz - az) / 9))
        for k in range(n):
            wx, wz = ax + (bx - ax) * k / n, az + (bz - az) * k / n
            if on_land(wx, wz): rows.append((wx, wz, 22, 22, 0, 8))
pk = np.zeros((len(rows), 8), np.uint8)
bx = np.array([r[0] for r in rows], np.float32); bz = np.array([r[1] for r in rows], np.float32)
pk[:, 0:2] = np.clip(np.round(((bx - wx0) / sw - .5) * 30000), -32000, 32000).astype('<i2').view(np.uint8).reshape(-1, 2)
pk[:, 2:4] = np.clip(np.round(((bz - wz0) / sw - .5 * aspect) * 30000), -32000, 32000).astype('<i2').view(np.uint8).reshape(-1, 2)
for c in (2, 3, 4, 5): pk[:, c + 2] = [r[c] for r in rows]
out['blocks'] = base64.b64encode(pk.tobytes()).decode()
g = [ll(37.795, -122.482), ll(37.848, -122.485)]
out['bridges'] = [[nx(g[0][0]), nz(g[0][1]), nx(g[1][0]), nz(g[1][1]), 0xc0362c, [.28, .72], 160]]
trees, tr = [], random.Random(71)
# no trees: at state scale a tree crown would be the size of a county
out['trees'] = trees
buf = io.BytesIO(); img.save(buf, 'WEBP', quality=84, method=6); tb = buf.getvalue()
h = hashlib.md5(json.dumps(out, separators=(',', ':')).encode() + tb).hexdigest()[:8]
for f in os.listdir(OUT):
    if f.startswith('mini-cali-'): os.remove(os.path.join(OUT, f))
out['tex'] = f'mini-cali-{h}.webp'
open(os.path.join(OUT, out['tex']), 'wb').write(tb)
blob = json.dumps(out, separators=(',', ':')).encode(); open(os.path.join(OUT, f'mini-cali-{h}.json'), 'wb').write(blob)
img.save(os.environ['CHECK']) if os.environ.get('CHECK') else None
print(f'mini-cali-{h}.json {len(blob)//1024} KB, webp {len(tb)//1024} KB, aspect {aspect:.3f}, {len(out["buildings"])} towers, {len(rows)} blocks, {len(trees)} trees, emax {emax}')
