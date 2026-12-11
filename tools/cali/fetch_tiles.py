import math, os, sys, urllib.request
from concurrent.futures import ThreadPoolExecutor
Z=9; n=2**Z
def xy(lat,lon):
    x=(lon+180)/360*n; y=(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n; return int(x),int(y)
x0,y0=xy(42.3,-125.0); x1,y1=xy(32.2,-113.9)
jobs=[(x,y) for x in range(x0,x1+1) for y in range(y0,y1+1)]
def get(j):
    x,y=j; p=f'tiles/{Z}_{x}_{y}.png'
    if os.path.exists(p) and os.path.getsize(p)>500: return 1
    for k in range(4):
        try:
            urllib.request.urlretrieve(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png',p); return 1
        except Exception as e: err=e
    print('fail',j,err); return 0
with ThreadPoolExecutor(12) as ex: r=list(ex.map(get,jobs))
print(len(jobs),sum(r),x0,x1,y0,y1)
