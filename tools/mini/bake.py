"""Bake a small table model of a map for the homepage turntable.

Reads a map's own data (the same map.json the map page uses) and writes, for one crop of it:
  assets/mini-<key>-<hash>.webp   the painted ground, seen from straight above (north up)
  assets/mini-<key>-<hash>.json   buildings (footprint + height), a coarse land/water height grid,
                                  runways and lanes for the moving pieces, and how to place a lat/lon on it

Run:  python -I tools/mini/bake.py <key>          (keys are in CROPS below)
The turntable finds the model through the tile's data-mini attribute; update it in index.html after a bake.
"""
import base64, hashlib, json, math, os, sys
from PIL import Image, ImageDraw, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PROJ = os.path.dirname(ROOT)

# crop: x0, y0, x1, y1 in map metres (x east, y north). One per homepage model.
CROPS = {
    'ewr': dict(src=os.path.join(PROJ, 'Peaxy-EWR', 'public', 'data', 'map.json'), box=(-2900, -2900, 3700, 2200)),
    'sjc': dict(src=os.path.join(PROJ, 'Tiny-SJC', 'public', 'data', 'map.json'), box=(-3000, -2300, 3000, 2300)),
    'port': dict(src=os.path.join(ROOT, 'port', 'data', 'map.json'), box=(-500, -4300, 4300, -600),
                 # ship lanes and terminals from the Port's own source (harbor-v4 src/sailing.ts, src/extras.ts)
                 ships=[[[10200, -6400], [9300, -5300], [7800, -4800], [6400, -5000], [5000, -5200], [3800, -5400], [2800, -5450], [2000, -5000], [1500, -4450], [1750, -3950], [2050, -3650], [1500, -3580], [950, -3560]],
                        [[1600, -4400], [2300, -3450], [2800, -2600], [3200, -1800], [3550, -1000], [3600, -350], [3000, -150], [2400, 250]]],
                 terminals=[[350, -4300, 3700, 1300]], yard_angle=-0.6),
    'charleston': dict(src=os.path.join(ROOT, 'charleston', 'data', 'map.json'), box=(-1900, 50, 3700, 4500),
                 # ship routes from harbor-charleston src/sailing.ts; the yards are the map's own terminal outlines
                 ships=[[[-620, -300], [-400, 600], [-250, 1700], [350, 2300], [900, 2900], [1300, 3400], [1450, 3750]],
                        [[-620, -300], [-400, 600], [-740, 1750], [-1650, 2420], [-1850, 3000], [-1850, 3600], [-1900, 4150]]],
                 terminals='map', yard_angle=1.203, small=True, open_land=(170, 180, 118),
                 # Ravenel Bridge: deck ends, colour, towers at 575 ft
                 bridge=((469.9, 182.1), (-1842.6, 543.1), 0xb9b3a6, ((-241.8, 288.4), (-706.0, 360.2)), 175)),
}

C = dict(land=(227, 210, 173), marsh=(152, 166, 108), green=(145, 168, 86), airfield=(151, 171, 88), lots=(166, 163, 158),
         water=(47, 142, 166), shallow=(111, 192, 192), apron=(211, 203, 189), taxi=(95, 98, 106), runway=(70, 72, 78),
         minor=(195, 186, 171), major=(120, 121, 128), rail=(110, 96, 84), industrial=(196, 188, 174), pier=(211, 202, 188),
         mark=(246, 239, 223), lead=(233, 171, 34), shore=(233, 220, 188), foot=(150, 140, 126))

TEX_W = 2048          # final ground texture width
SS = 2                # supersampling while painting
GRID = 160            # height grid columns


def load(key):
    cfg = CROPS[key]
    with open(cfg['src'], encoding='utf-8') as f:
        return cfg, json.load(f)


def main(key):
    cfg, m = load(key)
    x0, y0, x1, y1 = cfg['box']
    sw, sh = x1 - x0, y1 - y0
    W = TEX_W * SS
    H = round(W * sh / sw)
    s = W / sw                                   # pixels per metre

    def P(x, y):
        return ((x - x0) * s, (y1 - y) * s)

    def ring(r):
        return [P(r[i], r[i + 1]) for i in range(0, len(r) - 1, 2)]

    def ok(r):
        return len(r) >= 6

    img = Image.new('RGB', (W, H), C['land'])
    d = ImageDraw.Draw(img)
    hmask = Image.new('L', (W // 8, H // 8), 255)    # land 255, water 0 (for the height grid)
    hd = ImageDraw.Draw(hmask)

    def poly(layer, col, mask=None):
        for p in m.get(layer, []) or []:
            rings = p if p and isinstance(p[0], list) else [p]
            for i, r in enumerate(rings):
                if not ok(r):
                    continue
                pts = ring(r)
                d.polygon(pts, fill=col if i == 0 else C['land'])
                if mask is not None:
                    hd.polygon([(a / 8, b / 8) for a, b in pts], fill=mask if i == 0 else 255 - mask)

    def lines(items, col, width_m, min_px=1.0):
        for it in items:
            p = it['p'] if isinstance(it, dict) else it
            w = (it.get('w', width_m) if isinstance(it, dict) else width_m) * s
            if len(p) < 4:
                continue
            d.line(ring(p), fill=col, width=max(int(round(max(w, min_px * SS))), 1), joint='curve')

    poly('water', C['water'], mask=0)
    poly('islands', C['land'], mask=255)
    if cfg.get('open_land'):                       # unbuilt land is meadow; town ground only near the streets, never on the water
        town = Image.new('L', (W // 8, H // 8), 0); od = ImageDraw.Draw(town)
        for k in ('minor', 'mid', 'major'):
            for r in (m.get('roads', {}) or {}).get(k, []) or []:
                if len(r['p']) >= 4:
                    od.line([(a / 8, b / 8) for a, b in ring(r['p'])], fill=255, width=max(2, int(110 * s / 8)), joint='curve')
        from PIL import ImageChops
        town = town.filter(ImageFilter.GaussianBlur(3)); meadow = ImageChops.multiply(ImageChops.invert(town), hmask)
        img.paste(Image.new('RGB', (W, H), cfg['open_land']), (0, 0), meadow.resize((W, H), Image.BILINEAR))
        poly('water', C['water'])
        poly('islands', cfg['open_land'])
    poly('marsh', C['marsh'])
    poly('green', C['green'])
    poly('airfield', C['airfield'])
    poly('industrial', C['industrial'])
    poly('lots', C['lots'])
    poly('apron', C['apron'])
    poly('piers', C['pier'], mask=255)
    for r in m.get('rivers', []) or []:
        pts = ring(r['p'])
        d.line(pts, fill=C['water'], width=max(int(r['w'] * 2.2 * s), 2), joint='curve')
        hd.line([(a / 8, b / 8) for a, b in pts], fill=0, width=max(int(r['w'] * 2.2 * s / 8), 1))
    lines(m.get('taxi', []), C['taxi'], 23, 1.4)
    lines(m.get('taxi', []), C['lead'], 0.6, .5)
    roads = m.get('roads', {}) or {}
    for k, col, extra in (('minor', C['minor'], 1.0), ('mid', C['major'], 1.1), ('major', C['major'], 1.2)):
        for r in roads.get(k, []) or []:
            if len(r['p']) >= 4:
                d.line(ring(r['p']), fill=col, width=max(int(round(r.get('w', 7) * extra * 1.5 * s)), SS), joint='curve')
    lines(m.get('rail', []), C['rail'], 4, 1.0)

    rw_out = []
    for rw in m.get('runways', []) or []:
        a, b = rw['ends']
        wm = rw.get('widthM', 45)
        d.line([P(a['x'], a['y']), P(b['x'], b['y'])], fill=C['runway'], width=max(int(wm * 1.25 * s), 3))
        # centre line dashes and threshold bars
        n = 22
        for i in range(n):
            if i % 2:
                continue
            t0, t1 = .08 + .84 * i / n, .08 + .84 * (i + .6) / n
            d.line([P(a['x'] + (b['x'] - a['x']) * t0, a['y'] + (b['y'] - a['y']) * t0),
                    P(a['x'] + (b['x'] - a['x']) * t1, a['y'] + (b['y'] - a['y']) * t1)], fill=C['mark'], width=max(int(2.5 * s), 1))
        rw_out.append([a['x'], a['y'], b['x'], b['y'], wm])

    # building footprints, a shade darker on the ground so a roof never floats on bare grass
    blds = []
    for bl in m.get('buildings', []) or []:
        rings = bl['p']
        r0 = rings[0]
        if not ok(r0):
            continue
        xs, ys = r0[0::2], r0[1::2]
        if min(xs) < x0 + 15 or max(xs) > x1 - 15 or min(ys) < y0 + 15 or max(ys) > y1 - 15:
            continue                                # whole buildings only: nothing hangs over the cut
        area = 0
        for i in range(0, len(r0) - 2, 2):
            j = (i + 2) % len(r0)
            area += r0[i] * r0[j + 1] - r0[j] * r0[i + 1]
        area = abs(area) / 2
        if area < 160:
            continue
        d.polygon(ring(r0), fill=C['foot'])
        blds.append((bl.get('k', 'other'), bl.get('h', 8), r0, area))
    for i in range(0, len((m.get('tanks') or [])) - 2, 3):
        tx, ty, tr = m['tanks'][i:i + 3]
        if x0 < tx < x1 and y0 < ty < y1 and tr >= 6:
            blds.append(('tank', 12, [tx, ty, tr], math.pi * tr * tr))

    # keep the biggest ones (the model is small), at most this many
    blds.sort(key=lambda b: -b[3])
    blds = blds[:1400]

    img = img.resize((TEX_W, round(TEX_W * sh / sw)), Image.LANCZOS)
    hm = hmask.filter(ImageFilter.GaussianBlur(2.2)).resize((GRID, max(2, round(GRID * sh / sw))), Image.LANCZOS)

    def nx(x):
        return round((x - x0) / sw - .5, 5)

    def nz(y):
        return round((y1 - y) / sw - .5 * sh / sw, 5)       # z grows southward, same scale as x

    out = dict(
        key=key, aspect=round(sh / sw, 5), metres=sw,
        origin=m['meta']['origin'], box=[x0, y0, x1, y1],
        grid=dict(w=hm.size[0], h=hm.size[1], b64=base64.b64encode(hm.tobytes()).decode()),
        runways=[[nx(a), nz(b), nx(c), nz(e), round(w / sw, 6)] for a, b, c, e, w in rw_out],
        buildings=[],
        lanes={},
    )
    for k, h, r, area in blds:
        if k == 'tank':
            out['buildings'].append(['t', round(h, 1), nx(r[0]), nz(r[1]), round(r[2] / sw, 5)])
            continue
        pts = []
        for i in range(0, len(r) - 1, 2):
            pts += [nx(r[i]), nz(r[i + 1])]
        if len(pts) >= 4 and pts[0] == pts[-2] and pts[1] == pts[-1]:
            pts = pts[:-2]
        out['buildings'].append([k[0], round(h, 1)] + pts)

    taxi = sorted((t for t in (m.get('taxi') or []) if len(t) >= 8), key=lambda t: -sum(math.hypot(t[i + 2] - t[i], t[i + 3] - t[i + 1]) for i in range(0, len(t) - 3, 2)))
    out['lanes']['taxi'] = [[v for i in range(0, len(t) - 1, 2) for v in (nx(t[i]), nz(t[i + 1]))] for t in taxi[:24]]
    parked = []
    for st in m.get('stands') or []:
        if len(st) == 4 and x0 < st[0] < x1 and y0 < st[1] < y1:
            parked.append([nx(st[0]), nz(st[1]), nx(st[2]), nz(st[3])])
    out['parked'] = parked[:90]
    # trees: scattered in parks and wooded land, never on the airfield or in the water
    import random
    tr = random.Random(5)
    tmask = Image.new('L', (W // 8, H // 8), 0); tdraw = ImageDraw.Draw(tmask)
    for layer in ('green',):
        for p in m.get(layer, []) or []:
            r = p[0]
            if ok(r):
                tdraw.polygon([(a / 8, b / 8) for a, b in ring(r)], fill=255)
    for p in m.get('airfield', []) or []:
        r = p[0]
        if ok(r):
            tdraw.polygon([(a / 8, b / 8) for a, b in ring(r)], fill=0)
    TM, HM = tmask.load(), hmask.load()
    trees = []
    for _ in range(60000):
        if len(trees) >= 2600:
            break
        x, y = tr.uniform(x0 + 20, x1 - 20), tr.uniform(y0 + 20, y1 - 20)
        px, py = int((x - x0) * s / 8), int((y1 - y) * s / 8)
        if 0 <= px < tmask.size[0] and 0 <= py < tmask.size[1] and TM[px, py] and HM[px, py] > 200:
            trees.append([nx(x), nz(y), tr.randrange(3)])
    out['trees'] = trees
    out['lanes']['ships'] = [[v for x, y in pts for v in (nx(x), nz(y))] for pts in cfg.get('ships', [])]

    if cfg.get('small'):
        out['blocks'] = small_blocks(cfg, m, sw, sh)
    if cfg.get('bridge'):
        (ax, ay), (bx, by), col, towers, tall = cfg['bridge']
        L2 = (bx - ax) ** 2 + (by - ay) ** 2
        out['bridges'] = [[nx(ax), nz(ay), nx(bx), nz(by), col, [round(((tx - ax) * (bx - ax) + (ty - ay) * (by - ay)) / L2, 4) for tx, ty in towers], tall]]

    if cfg.get('terminals'):
        port_extras(cfg, m, out, nx, nz, sw)

    blob = json.dumps(out, separators=(',', ':')).encode()
    buf = __import__('io').BytesIO()
    img.save(buf, 'WEBP', quality=86, method=6)
    tex = buf.getvalue()
    hsh = hashlib.md5(blob + tex).hexdigest()[:8]
    for f in os.listdir(os.path.join(ROOT, 'assets')):
        if f.startswith(f'mini-{key}-'):
            os.remove(os.path.join(ROOT, 'assets', f))
    out['tex'] = f'mini-{key}-{hsh}.webp'
    blob = json.dumps(out, separators=(',', ':')).encode()
    open(os.path.join(ROOT, 'assets', f'mini-{key}-{hsh}.webp'), 'wb').write(tex)
    open(os.path.join(ROOT, 'assets', f'mini-{key}-{hsh}.json'), 'wb').write(blob)
    print(f'assets/mini-{key}-{hsh}.json', len(blob) // 1024, 'KB json,', len(tex) // 1024, 'KB tex,', len(out['buildings']), 'buildings')


def small_blocks(cfg, m, sw, sh):
    """The map's packed small buildings (see decode in harbor-charleston src/houses.ts), as the table's packed blocks."""
    import struct
    x0, y0, x1, y1 = cfg['box']
    raw = base64.b64decode(m['small']); mx0, my0, mx1, my1 = m['meta']['box']; out = bytearray()
    for i in range(0, len(raw) - 7, 8):
        a, b, w, d, ang, kind = struct.unpack_from('<HHBBBB', raw, i)
        x, y = mx0 + a / 65535 * (mx1 - mx0), my0 + b / 65535 * (my1 - my0)
        if not (x0 + 15 < x < x1 - 15 and y0 + 15 < y < y1 - 15):
            continue
        out += struct.pack('<hhBBBB', round(((x - x0) / sw - .5) * 30000), round(((y1 - y) / sw - .5 * sh / sw) * 30000), min(255, round(w / 2)), min(255, round(d / 2)), ang, 6)
    return base64.b64encode(bytes(out)).decode()


def port_extras(cfg, m, out, nx, nz, sw):
    """Container stacks on the yards, cranes on the quays and ships at the berths, all inside the terminals."""
    import random
    rnd = random.Random(7)
    x0, y0, x1, y1 = cfg['box']
    R = 6                                          # metres per mask cell
    Wm, Hm = int((x1 - x0) / R), int((y1 - y0) / R)
    yard = Image.new('L', (Wm, Hm), 0); yd = ImageDraw.Draw(yard)
    wet = Image.new('L', (Wm, Hm), 0); wd = ImageDraw.Draw(wet)
    Q = lambda x, y: ((x - x0) / R, (y1 - y) / R)
    if cfg['terminals'] == 'map':                  # the map's own outlines, a little wide so the quay edge counts
        tm = Image.new('L', (Wm, Hm), 0); td = ImageDraw.Draw(tm)
        for t in m['terminals']:
            r = t['p']; pp = [Q(r[i], r[i + 1]) for i in range(0, len(r) - 1, 2)]
            td.polygon(pp, fill=255); td.line(pp + pp[:1], fill=255, width=9)
        TL = tm.load()
        inT = lambda x, y: x0 < x < x1 and y0 < y < y1 and TL[min(Wm - 1, int((x - x0) / R)), min(Hm - 1, max(0, int((y1 - y) / R)))] > 0
    else:
        inT = lambda x, y: any(a < x < c and b < y < d for a, b, c, d in cfg['terminals'])
    yd.rectangle([0, 0, Wm, Hm], fill=255)
    for layer, dr, val in (('green', yd, 0), ('marsh', yd, 0), ('airfield', yd, 0), ('apron', yd, 0)):
        for p in m.get(layer, []) or []:
            r = p[0]
            if len(r) >= 6:
                dr.polygon([Q(r[i], r[i + 1]) for i in range(0, len(r) - 1, 2)], fill=val)
    for b in m.get('buildings', []) or []:
        r = b['p'][0]
        if len(r) >= 6:
            yd.polygon([Q(r[i], r[i + 1]) for i in range(0, len(r) - 1, 2)], fill=0)
    for p in m.get('water', []) or []:
        r = p[0]
        if len(r) >= 6:
            wd.polygon([Q(r[i], r[i + 1]) for i in range(0, len(r) - 1, 2)], fill=255)
    for k in ('major', 'mid', 'minor'):
        for r in (m.get('roads', {}) or {}).get(k, []) or []:
            pp = r['p']
            if len(pp) >= 4:
                yd.line([Q(pp[i], pp[i + 1]) for i in range(0, len(pp) - 1, 2)], fill=0, width=3)
    for pp in m.get('rail', []) or []:
        if len(pp) >= 4:
            yd.line([Q(pp[i], pp[i + 1]) for i in range(0, len(pp) - 1, 2)], fill=0, width=3)
    Y, Wt = yard.load(), wet.load()
    def at(img, x, y):
        a, b = Q(x, y); a, b = int(a), int(b)
        return img[a, b] if 0 <= a < Wm and 0 <= b < Hm else 0
    a = cfg['yard_angle']; ca, sa = math.cos(a), math.sin(a)
    # rows of stacks along the yard angle: blocks 48 m long, 11 m wide, rows 17 m apart, lanes every 4 blocks
    stacks = []
    for i in range(-400, 400):
        for j in range(-200, 200):
            u, v = i * 56 + (j % 2) * 10, j * 17
            x, y = 1800 + u * ca - v * sa, -3000 + u * sa + v * ca
            if not (x0 < x < x1 and y0 < y < y1) or not inT(x, y) or i % 5 == 4:
                continue
            ok = all(at(Y, x + du * ca - dv * sa, y + du * sa + dv * ca) and not at(Wt, x + du * ca - dv * sa, y + du * sa + dv * ca)
                     for du in (-26, 0, 26) for dv in (-8, 8))
            if not ok or rnd.random() < .12:
                continue
            tiers = rnd.choice((1, 2, 2, 3, 3, 3, 4))
            stacks.append([nx(x), nz(y), round(-a, 4), round(48 / sw, 5), round(11 / sw, 5), tiers, rnd.randrange(8)])
    out['stacks'] = stacks
    # quays: long water edges inside the terminals; cranes every ~110 m set just inland, ships alongside some
    cranes, berths = [], []
    for p in m.get('water', []) or []:
        r = p[0]
        for i in range(0, len(r) - 1, 2):
            j = (i + 2) % len(r)
            ax, ay, bx, by = r[i], r[i + 1], r[j], r[j + 1]
            L = math.hypot(bx - ax, by - ay)
            if L < 260:
                continue
            ux, uy = (bx - ax) / L, (by - ay) / L
            mx, my = (ax + bx) / 2, (ay + by) / 2
            if not inT(mx, my) or not (x0 < mx < x1 and y0 < my < y1):
                continue
            nx_, ny_ = -uy, ux                      # one side is land, the other water
            if at(Wt, mx + nx_ * 30, my + ny_ * 30):
                nx_, ny_ = -nx_, -ny_
            if at(Wt, mx + nx_ * 30, my + ny_ * 30) or not at(Wt, mx - nx_ * 30, my - ny_ * 30):
                continue
            ang = math.atan2(-ny_, nx_)            # model angle of the inland normal (z grows south)
            k = 60
            while k < L - 60:
                cx, cy = ax + ux * k + nx_ * 14, ay + uy * k + ny_ * 14
                cranes.append([nx(cx), nz(cy), round(ang, 4), rnd.randrange(2)])
                k += 105 + rnd.random() * 30
            k = 150
            while k < L - 150:
                if rnd.random() < .55:
                    sx, sy = ax + ux * k - nx_ * 26, ay + uy * k - ny_ * 26
                    berths.append([nx(sx), nz(sy), round(math.atan2(-uy, ux), 4), round(rnd.uniform(250, 340) / sw, 5), rnd.randrange(1000)])
                k += 360
    out['cranes'] = cranes
    out['berths'] = berths


def run(keys):
    for k in keys:
        {'sf': bake_sf, 'sacramento': bake_sacramento}.get(k, lambda: main(k))()
    point_page()


def point_page():
    """Point each tile's data-mini in index.html at the newest bake."""
    import glob, re
    p = os.path.join(ROOT, 'index.html')
    html = open(p, encoding='utf-8', newline='').read()
    for f in glob.glob(os.path.join(ROOT, 'assets', 'mini-*-*.json')):
        name = os.path.basename(f); key = name.split('-')[1]
        if name.count('-') != 2:                    # mini-port-ships-<hash>.json is the ships' recording, not a model
            continue
        html = re.sub(r'assets/mini-%s-[0-9a-f]{8}\.json' % key, 'assets/' + name, html)
        html = re.sub(r'assets/mini-%s-[0-9a-f]{8}\.webp' % key, 'assets/' + name[:-4] + 'webp', html)      # the first model's preload
    open(p, 'w', encoding='utf-8', newline='').write(html)



def bake_sf():
    """San Francisco: real hills from the SF map's terrain grid, shore from its distance field, land cover, roads,
    the city's small blocks (as rotated boxes) and its towers, and the two bridges."""
    import io, numpy as np
    A = os.path.join(ROOT, 'sf', 'assets')
    meta = json.load(open(os.path.join(A, 'map-50dc618c.json'), encoding='utf-8'))
    G = meta['meta']['grid']; gnx, gny, cell = G['nx'], G['ny'], G['cell'] * 1000
    gx0, gy0 = G['x0'] * 1000, G['y0'] * 1000
    raw = open(os.path.join(A, 'terrain-a9793abe.bin'), 'rb').read(); n = gnx * gny
    Hm = np.frombuffer(raw[:2 * n], '<i2').reshape(gny, gnx) / 10.0          # metres; row 0 is the south edge
    sdf = np.frombuffer(raw[2 * n:3 * n], np.int8).reshape(gny, gnx).astype(np.float32)
    cover = np.frombuffer(raw[3 * n:4 * n], np.uint8).reshape(gny, gnx)
    lat0, lon0 = 37.775, -122.175
    kx, ky = 111.32 * math.cos(math.radians(lat0)) * 1000, 110.57 * 1000
    X = lambda lon: (lon - lon0) * kx
    Y = lambda lat: (lat - lat0) * ky
    x0, x1, y0, y1 = X(-122.522), X(-122.362), Y(37.738), Y(37.836)
    sw, sh = x1 - x0, y1 - y0
    W = TEX_W * SS; H = round(W * sh / sw); s = W / sw
    P = lambda x, y: ((x - x0) * s, (y1 - y) * s)
    # grid cells covering the crop, flipped north-up
    def sub(a):
        c0, c1 = int((x0 - gx0) / cell) - 1, int((x1 - gx0) / cell) + 2
        r0, r1 = int((y0 - gy0) / cell) - 1, int((y1 - gy0) / cell) + 2
        return a[r0:r1, c0:c1][::-1], (gx0 + c0 * cell, gy0 + r1 * cell)
    sdfc, (ox, oy) = sub(sdf); Hc, _ = sub(Hm); cov, _ = sub(cover)
    def to_tex(a, size, resample):
        im = Image.fromarray(a.astype(np.float32), 'F')
        # place the sub-grid so its cells line up with the crop
        sc = cell * s
        big = im.resize((round(im.size[0] * sc), round(im.size[1] * sc)), resample)
        ox_px, oy_px = round((ox - x0) * s), round((y1 - oy) * s)
        out = Image.new('F', size, float(a.min())); out.paste(big, (ox_px, oy_px)); return out
    sd_img = np.asarray(to_tex(sdfc, (W, H), Image.BICUBIC))
    land = sd_img >= 0
    COV = {0: (221, 214, 198), 1: (156, 178, 114), 2: (111, 144, 88), 3: (169, 189, 124), 4: (236, 225, 198), 5: (210, 205, 195)}
    rgb = np.zeros((cov.shape[0], cov.shape[1], 3), np.float32)
    for k, c in COV.items():
        rgb[cov == k] = c
    cov_img = np.stack([np.asarray(to_tex(rgb[..., i], (W, H), Image.BILINEAR)) for i in range(3)], -1)
    depth = np.clip(-sd_img / 40, 0, 1)[..., None]
    water = np.array((111, 192, 192)) * (1 - depth) + np.array((47, 142, 166)) * depth
    img_a = np.where(land[..., None], cov_img, water)
    img = Image.fromarray(np.clip(img_a, 0, 255).astype(np.uint8), 'RGB'); d = ImageDraw.Draw(img)
    RW = {'minor': (6, (189, 182, 169)), 'tertiary': (9, (169, 164, 155)), 'secondary': (11, (150, 148, 146)), 'primary': (14, (130, 130, 134)), 'motorway': (20, (110, 111, 118))}
    for k in ('minor', 'tertiary', 'secondary', 'primary', 'motorway'):
        w, col = RW[k]
        for p in meta['roads'].get(k, []):
            pts = [P(p[i], p[i + 1]) for i in range(0, len(p) - 1, 2)]
            if len(pts) > 1:
                d.line(pts, fill=col, width=max(int(w * s), SS), joint='curve')
    tex = img.resize((TEX_W, round(TEX_W * sh / sw)), Image.LANCZOS)
    # height grid: land mask and elevation, 200 columns
    GW = 200; GH = round(GW * sh / sw)
    lm = Image.fromarray((land * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3)).resize((GW, GH), Image.LANCZOS)
    el = np.asarray(to_tex(np.clip(Hc, 0, None), (W, H), Image.BICUBIC))
    el = np.where(land, el, 0); emax = float(el.max())
    elg = Image.fromarray((np.clip(el / emax, 0, 1) * 255).astype(np.uint8)).resize((GW, GH), Image.BILINEAR)
    nx = lambda x: round((x - x0) / sw - .5, 5); nz = lambda y: round((y1 - y) / sw - .5 * sh / sw, 5)
    out = dict(key='sf', aspect=round(sh / sw, 5), metres=sw, origin=dict(lat=lat0, lon=lon0), box=[x0, y0, x1, y1],
               grid=dict(w=GW, h=GH, b64=base64.b64encode(lm.tobytes()).decode(), elev=base64.b64encode(elg.tobytes()).decode(), emax=round(emax, 1)),
               runways=[], buildings=[], lanes={'taxi': [], 'ships': [[v for x, y in pts for v in (nx(x), nz(y))] for pts in (
                   [(X(-122.52), Y(37.812)), (X(-122.478), Y(37.818)), (X(-122.44), Y(37.818)), (X(-122.41), Y(37.815)), (X(-122.385), Y(37.8)), (X(-122.37), Y(37.775)), (X(-122.37), Y(37.74))],
                   [(X(-122.372), Y(37.836)), (X(-122.385), Y(37.81)), (X(-122.39), Y(37.796)), (X(-122.365), Y(37.79))])]})
    for t in meta['tall']:
        r = [v / 1.0 for v in t['p']]
        xs, ys = r[0::2], r[1::2]
        if min(xs) < x0 + 10 or max(xs) > x1 - 10 or min(ys) < y0 + 10 or max(ys) > y1 - 10:
            continue
        pts = []
        for i in range(0, len(r) - 1, 2):
            pts += [nx(r[i]), nz(r[i + 1])]
        out['buildings'].append(['o', t['h']] + pts)
    # small blocks: int16 x, z (normalised * 30000), uint8 w, d (0.5 m), angle, height (m)
    bl = open(os.path.join(A, 'blocks-DfE8YjHf.bin'), 'rb').read(); nb = meta['meta']['blocks']
    bx = np.frombuffer(bl[:2 * nb], '<i2') / 1.0; by = np.frombuffer(bl[2 * nb:4 * nb], '<i2') / 1.0
    bw = np.frombuffer(bl[4 * nb:5 * nb], np.uint8); bd = np.frombuffer(bl[5 * nb:6 * nb], np.uint8)
    ba = np.frombuffer(bl[6 * nb:7 * nb], np.uint8); bh = np.frombuffer(bl[7 * nb:9 * nb], '<u2') / 10
    keep = (bx > x0 + 10) & (bx < x1 - 10) & (by > y0 + 10) & (by < y1 - 10) & (bh < 60)
    idx = np.nonzero(keep)[0]
    if len(idx) > 28000:
        # the same share of every 200 m square, its largest first, so the west side fills in as well as downtown
        cid = ((bx[idx] - x0) // 200 * 1000 + (by[idx] - y0) // 200).astype(int); area = bw[idx].astype(int) * bd[idx]
        o = np.lexsort((-area, cid)); st = np.searchsorted(cid[o], cid[o]); _, inv, cnt = np.unique(cid[o], return_inverse=True, return_counts=True)
        idx = idx[o[np.argsort((np.arange(len(o)) - st) / cnt[inv], kind='stable')[:28000]]]
    pk = np.zeros((len(idx), 8), np.uint8)
    xs = np.round(((bx[idx] - x0) / sw - .5) * 30000).astype('<i2'); zs = np.round(((y1 - by[idx]) / sw - .5 * sh / sw) * 30000).astype('<i2')
    pk[:, 0:2] = xs.view(np.uint8).reshape(-1, 2); pk[:, 2:4] = zs.view(np.uint8).reshape(-1, 2)
    pk[:, 4] = bw[idx]; pk[:, 5] = bd[idx]; pk[:, 6] = ba[idx]; pk[:, 7] = np.clip(np.round(bh[idx]), 1, 255)
    out['blocks'] = base64.b64encode(pk.tobytes()).decode()
    # the bridges: deck ends and tower positions (fraction along), colour
    out['bridges'] = [
        [nx(X(-122.4783)), nz(Y(37.8077)), nx(X(-122.4796)), nz(Y(37.8355)), 0xc0362c, [.115, .72], 227],
        [nx(X(-122.3885)), nz(Y(37.7886)), nx(X(-122.3665)), nz(Y(37.8085)), 0x9aa3a8, [.2, .43, .64, .86], 160],
    ]
    import random
    tr = random.Random(5); T = []                  # trees in the parks and woods the map marks
    while len(T) < 1500:
        x, y = tr.uniform(x0 + 40, x1 - 40), tr.uniform(y0 + 40, y1 - 40); c, r = int((x - gx0) / cell), int((y - gy0) / cell)
        if sdf[r, c] > 1 and (cover[r, c] == 2 or (cover[r, c] == 1 and tr.random() < .22)):
            T.append([nx(x), nz(y), tr.randrange(3)])
    out['trees'] = T; out['cap'] = .14             # the tallest tower stands above the next two
    blob = json.dumps(out, separators=(',', ':')).encode()
    buf = io.BytesIO(); tex.save(buf, 'WEBP', quality=86, method=6); tb = buf.getvalue()
    hsh = hashlib.md5(blob + tb).hexdigest()[:8]
    for f in os.listdir(os.path.join(ROOT, 'assets')):
        if f.startswith('mini-sf-'):
            os.remove(os.path.join(ROOT, 'assets', f))
    out['tex'] = f'mini-sf-{hsh}.webp'
    open(os.path.join(ROOT, 'assets', out['tex']), 'wb').write(tb)
    blob = json.dumps(out, separators=(',', ':')).encode()
    open(os.path.join(ROOT, 'assets', f'mini-sf-{hsh}.json'), 'wb').write(blob)
    print(f'assets/mini-sf-{hsh}.json', len(blob) // 1024, 'KB json,', len(tb) // 1024, 'KB tex,', len(idx), 'blocks,', len(out['buildings']), 'towers, peak', round(emax), 'm')
    point_page()



def bake_sacramento():
    """Sacramento: downtown, the Capitol park and both banks of the river, from the Sacramento map's own files (the
    same formats as San Francisco's). The page's script names the files in use, so a new map build is picked up."""
    import io, re, numpy as np
    A = os.path.join(ROOT, 'sacramento', 'assets')
    page = open(os.path.join(ROOT, 'sacramento', 'index.html'), encoding='utf-8').read()
    js = open(os.path.join(A, re.search(r'assets/(sacramento-[\w-]+\.js)', page)[1]), encoding='utf-8').read()
    use = lambda stem, ext: os.path.join(A, re.search(stem + r'-[\w-]+\.' + ext, js)[0])
    meta = json.load(open(use('map', 'json'), encoding='utf-8'))
    G = meta['meta']['grid']; gnx, gny, cell = G['nx'], G['ny'], G['cell'] * 1000
    gx0, gy0 = G['x0'] * 1000, G['y0'] * 1000; n = gnx * gny
    raw = open(use('terrain', 'bin'), 'rb').read()
    sdf = np.frombuffer(raw[2 * n:3 * n], np.int8).reshape(gny, gnx).astype(np.float32)
    cover = np.frombuffer(raw[3 * n:4 * n], np.uint8).reshape(gny, gnx)
    lat0, lon0 = 38.575, -121.49
    x0, y0, x1, y1 = -2900, -1450, 1700, 2000
    sw, sh = x1 - x0, y1 - y0
    W = TEX_W * SS; H = round(W * sh / sw); s = W / sw
    P = lambda x, y: ((x - x0) * s, (y1 - y) * s)
    # sample the map's grids at every texture pixel (row 0 of a grid is its south edge)
    gx = (x0 + (np.arange(W) + .5) / s - gx0) / cell; gy = (y1 - (np.arange(H) + .5) / s - gy0) / cell
    def smooth(a):
        c = np.clip(gx.astype(int), 0, gnx - 2); r = np.clip(gy.astype(int), 0, gny - 2)
        fx = np.clip(gx - c, 0, 1)[None, :].astype(np.float32); fy = np.clip(gy - r, 0, 1)[:, None].astype(np.float32)
        q = lambda i, j: a[np.ix_(r + i, c + j)]
        return (q(0, 0) * (1 - fx) + q(0, 1) * fx) * (1 - fy) + (q(1, 0) * (1 - fx) + q(1, 1) * fx) * fy
    sd = smooth(sdf); land = sd >= 0
    # the Sacramento map's own land types: ground, park, wood, beach, golf, works, homes, lots, yard, grass, shops, school, bare, farm
    COV = dict(enumerate(((206, 188, 150), (136, 164, 82), (92, 128, 66), (236, 225, 198), (145, 172, 92), (186, 180, 168), (190, 186, 138),
                          (160, 158, 153), (176, 160, 136), (160, 176, 104), (208, 190, 160), (152, 172, 98), (190, 172, 138), (168, 168, 100),
                          (150, 176, 96), (172, 166, 156))))       # the last two: dry grass and bare ground
    assert int(cover.max()) < len(COV), 'the map has a new land type: give it a colour here'
    # each spot takes the colour of its strongest type, so edges stay crisp instead of blending over a 40 m cell
    ground = np.zeros((H, W, 3), np.float32); best = np.zeros((H, W), np.float32)
    for k, c in COV.items():
        w = smooth((cover == k).astype(np.float32)); hit = w > best; best[hit] = w[hit]; ground[hit] = c
    depth = np.clip(-sd / 18, 0, 1)[..., None]
    water = np.array((94, 176, 182), np.float32) * (1 - depth) + np.array((44, 128, 150), np.float32) * depth
    img = Image.fromarray(np.clip(np.where(land[..., None], ground, water), 0, 255).astype(np.uint8), 'RGB'); d = ImageDraw.Draw(img)
    pairs = lambda p: [P(p[i], p[i + 1]) for i in range(0, len(p) - 1, 2)]
    RW = {'minor': (8, (189, 182, 169)), 'tertiary': (11, (169, 164, 155)), 'secondary': (13, (150, 148, 146)), 'primary': (15, (130, 130, 134)), 'motorway': (20, (110, 111, 118))}
    for k in ('minor', 'tertiary', 'secondary', 'primary', 'motorway'):
        w, col = RW[k]
        for p in meta['roads'].get(k, []):
            if len(p) >= 4:
                d.line(pairs(p), fill=col, width=max(int(w * s), SS), joint='curve')
    for p in meta['lines'].get('rail', []):
        if len(p) >= 4:
            d.line(pairs(p), fill=C['rail'], width=max(int(5 * s), SS), joint='curve')
    for b in meta.get('bridges', []):              # river crossings and overpasses, kept apart in the map's data
        if len(b['p']) >= 4:
            w, col = RW.get(b['c'], RW['secondary'])
            d.line(pairs(b['p']), fill=col, width=max(int(w * 1.15 * s), SS), joint='curve')
    nx = lambda x: round((x - x0) / sw - .5, 5); nz = lambda y: round((y1 - y) / sw - .5 * sh / sw, 5)
    inside = lambda xs, ys, e=12: min(xs) > x0 + e and max(xs) < x1 - e and min(ys) > y0 + e and max(ys) < y1 - e
    GW = 200; GH = round(GW * sh / sw)
    lm = Image.fromarray((land * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(3)).resize((GW, GH), Image.LANCZOS)
    out = dict(key='sacramento', cap=.17, exag=2.6, aspect=round(sh / sw, 5), metres=sw, origin=dict(lat=lat0, lon=lon0), box=[x0, y0, x1, y1],
               grid=dict(w=GW, h=GH, b64=base64.b64encode(lm.tobytes()).decode()), runways=[], buildings=[], lanes={'taxi': [], 'ships': []})
    caps = 0
    for t in meta['tall']:
        r = t['p']
        if not inside(r[0::2], r[1::2]):
            continue
        d.polygon(pairs(r), fill=C['foot'])
        cx, cy = sum(r[0::2]) / (len(r) // 2), sum(r[1::2]) / (len(r) // 2)
        kind = 'C' if abs(cx + 311) < 40 and abs(cy - 181) < 40 and t['h'] == 64 else ('G' if int(abs(cx)) % 3 else 'B') if t['h'] >= 60 else 'o'
        caps += kind == 'C'
        out['buildings'].append([kind, t['h']] + [v for i in range(0, len(r) - 1, 2) for v in (nx(r[i]), nz(r[i + 1]))])
    assert caps == 1, f'the Capitol should be found once, not {caps} times'
    nb = meta['meta']['blocks']; bl = open(use('blocks', 'bin'), 'rb').read(); assert len(bl) == 9 * nb
    bx = np.frombuffer(bl[:2 * nb], '<i2').astype(float); by = np.frombuffer(bl[2 * nb:4 * nb], '<i2').astype(float)
    bw, bd, ba = (np.frombuffer(bl[i * nb:(i + 1) * nb], np.uint8) for i in (4, 5, 6)); bh = np.frombuffer(bl[7 * nb:9 * nb], '<u2') / 10
    idx = np.nonzero((bx > x0 + 12) & (bx < x1 - 12) & (by > y0 + 12) & (by < y1 - 12))[0]
    idx = idx[np.argsort(-(bw[idx].astype(int) * bd[idx]))[:16000]]
    pk = np.zeros((len(idx), 8), np.uint8)
    pk[:, 0:2] = np.round(((bx[idx] - x0) / sw - .5) * 30000).astype('<i2').view(np.uint8).reshape(-1, 2)
    pk[:, 2:4] = np.round(((y1 - by[idx]) / sw - .5 * sh / sw) * 30000).astype('<i2').view(np.uint8).reshape(-1, 2)
    pk[:, 4] = bw[idx]; pk[:, 5] = bd[idx]; pk[:, 6] = ba[idx]; pk[:, 7] = np.clip(np.round(bh[idx]), 1, 255)
    out['blocks'] = base64.b64encode(pk.tobytes()).decode()
    import random
    tr = random.Random(5); tl = meta['trees']; T = [(tl[i], tl[i + 1]) for i in range(0, len(tl) - 1, 2) if inside([tl[i]], [tl[i + 1]])]
    tr.shuffle(T); out['trees'] = [[nx(x), nz(y), tr.randrange(3)] for x, y in T[:2600]]
    # Tower Bridge, in its gold
    out['bridges'] = [[nx(-1713), nz(656), nx(-1509), nz(587), 0xc79a3a, [.475, .75], 49]]
    tex = img.resize((TEX_W, round(TEX_W * sh / sw)), Image.LANCZOS)
    blob = json.dumps(out, separators=(',', ':')).encode()
    buf = io.BytesIO(); tex.save(buf, 'WEBP', quality=84, method=6); tb = buf.getvalue()
    hsh = hashlib.md5(blob + tb).hexdigest()[:8]
    for f in os.listdir(os.path.join(ROOT, 'assets')):
        if f.startswith('mini-sacramento-'):
            os.remove(os.path.join(ROOT, 'assets', f))
    out['tex'] = f'mini-sacramento-{hsh}.webp'
    open(os.path.join(ROOT, 'assets', out['tex']), 'wb').write(tb)
    blob = json.dumps(out, separators=(',', ':')).encode()
    open(os.path.join(ROOT, 'assets', f'mini-sacramento-{hsh}.json'), 'wb').write(blob)
    print(f'assets/mini-sacramento-{hsh}.json', len(blob) // 1024, 'KB json,', len(tb) // 1024, 'KB tex,', len(idx), 'blocks,', len(out['buildings']), 'towers,', len(out['trees']), 'trees')


if __name__ == '__main__':
    run(sys.argv[1:] or list(CROPS) + ['sf', 'sacramento'])
