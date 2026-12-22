"""Heights and sea depths for bake_surround.py: AWS Terrain Tiles (terrarium), zoom 7, over the whole picture (about 1 km a pixel).
   python -I fetch_surround_tiles.py <folder>"""
import math, os, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
out = sys.argv[1]; Z = 7; n = 2 ** Z; os.makedirs(out, exist_ok=True)
def xy(lat, lon): return int((lon + 180) / 360 * n), int((1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n)
x0, y0 = xy(48.0, -133.7); x1, y1 = xy(27.9, -105.8)
def get(j):
    p = f'{out}/{Z}_{j[0]}_{j[1]}.png'
    for k in range(4):
        if os.path.exists(p) and os.path.getsize(p) > 500: return 1
        try: urllib.request.urlretrieve(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{j[0]}/{j[1]}.png', p)
        except Exception as e: print(j, e)
    return 0
with ThreadPoolExecutor(12) as ex: r = list(ex.map(get, [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]))
print(len(r), sum(r), x0, x1, y0, y1)
