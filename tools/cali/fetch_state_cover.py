"""Fetch the public data behind the statewide land picture into the shared cache folder (not in git; adds files only).
   python -I fetch_state_cover.py <cache> crops|rivers
   crops   USDA NASS Cropland Data Layer 2023 (public domain): what grows in each field, plus towns, woods, scrub and open water,
           sampled at twice the size of land-coast (132 m), lined up with its frame
   rivers  OpenStreetMap waterway=river lines for California (ODbL), through Overpass"""
import sys, os, io, math, json, time, urllib.request, urllib.parse
from concurrent.futures import ThreadPoolExecutor
import numpy as np
from PIL import Image
cache, what = sys.argv[1:3]; UA = {'user-agent': 'miniature-map-build/0.2'}
KX, KY = 111.32 * math.cos(math.radians(37.2)), 110.57
TW, TH, PX, FX, FZ = 3584, 4096, 0.2636, -460.0, -548.0
def get(u, data=None, t=120):
    for k in range(5):
        try: return urllib.request.urlopen(urllib.request.Request(u, data=data, headers=UA), timeout=t).read()
        except Exception as e: err = e; time.sleep(2 + 3 * k)
    raise err
if what == 'crops':
    out = cache + '/crops2023-frame2x.npy'
    if os.path.exists(out): sys.exit('already there')
    img = np.zeros((TH * 2, TW * 2), np.uint8); S = 1024; lon = lambda i: (FX + i * PX / 2) / KX - 119.4; lat = lambda j: 37.2 - (FZ + j * PX / 2) / KY
    def one(q):
        i, j = q
        u = f'https://nassgeodata.gmu.edu/CropScapeService/wms_cdlall.cgi?service=wcs&version=1.0.0&request=getcoverage&coverage=cdl_2023&crs=epsg:4326&bbox={lon(i):.7f},{lat(j + S):.7f},{lon(i + S):.7f},{lat(j):.7f}&width={S}&height={S}&format=gtiff'
        for k in range(4):
            d = get(u)
            try: img[j:j + S, i:i + S] = np.asarray(Image.open(io.BytesIO(d))); print(i, j, flush=True); return
            except Exception as e: print('retry', i, j, d[:200], flush=True); time.sleep(3)
        print('MISSING', i, j, flush=True)
    with ThreadPoolExecutor(3) as ex: list(ex.map(one, [(i, j) for j in range(0, TH * 2, S) for i in range(0, TW * 2, S)]))
    np.save(out, img); print(out, (img > 0).mean())
if what == 'rivers':
    out = cache + '/rivers-state.json'
    if os.path.exists(out): sys.exit('already there')
    q = '[out:json][timeout:170];(way["waterway"="river"](32.5,-124.5,37.2,-114.1);way["waterway"="river"](37.2,-124.5,42.0,-117.8););out tags geom qt;'
    for h in ['https://overpass-api.de/api/interpreter', 'https://lz4.overpass-api.de/api/interpreter', 'https://z.overpass-api.de/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter'] * 2:
        try:
            t = urllib.request.urlopen(urllib.request.Request(h, data=urllib.parse.urlencode({'data': q}).encode(), headers=UA), timeout=200).read(); j = json.loads(t)
            if j.get('remark'): raise ValueError(j['remark'][:80])
            open(out, 'wb').write(t); print(len(j['elements']), len(t) / 1e6, 'MB'); break
        except Exception as e: print(h, str(e)[:90], flush=True); time.sleep(8)
