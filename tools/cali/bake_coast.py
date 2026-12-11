import math, numpy as np, sys
from PIL import Image
Image.MAX_IMAGE_PIXELS=None
SRC=r'C:/Users/jterr/AppData/Local/Temp/jt-california-visual/cali/'
Z=9; n=2**Z; X0,X1,Y0,Y1=78,94,189,207
mos=np.zeros(((Y1-Y0+1)*256,(X1-X0+1)*256),np.float32)
for x in range(X0,X1+1):
    for y in range(Y0,Y1+1):
        a=np.asarray(Image.open(f'tiles/{Z}_{x}_{y}.png').convert('RGB')).astype(np.float32)
        mos[(y-Y0)*256:(y-Y0+1)*256,(x-X0)*256:(x-X0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
TW,TH=3584,4096; PX=0.2636; FX,FZ=-460.0,-548.0
KX=111.32*math.cos(math.radians(37.2)); KY=110.57
wx=FX+(np.arange(TW)+0.5)*PX; wz=FZ+(np.arange(TH)+0.5)*PX
lon=wx/KX-119.4; lat=37.2-wz/KY
tx=(lon+180)/360*n*256-X0*256-0.5
ty=(1-np.arcsinh(np.tan(np.radians(lat)))/math.pi)/2*n*256-Y0*256-0.5
from scipy import ndimage as ndi
gy,gx=np.meshgrid(ty,tx,indexing='ij')
elev=ndi.map_coordinates(mos,[gy,gx],order=1,mode='nearest').astype(np.float32)
np.save('elev.npy',elev)
LON,LAT=np.meshgrid(lon,lat)
low=elev<=float(sys.argv[1]) if len(sys.argv)>1 else elev<=-0.5
# ocean-connected only: label components, keep the one touching the west edge mid-state
lab,nl=ndi.label(low)
ocean=lab==lab[TH//2,5]
print('labels',nl,'ocean frac',ocean.mean())
# keep the Delta's below-sea-level farm islands dry
ocean&=~((LON>-121.80)&(LAT>37.6)&(LAT<38.7))
old=np.asarray(Image.open(SRC+'land.webp'))
oa=old[...,3]>127
# state mask grown a little toward the sea so the true shore, not the old blocks, decides the edge
grown=ndi.binary_dilation(oa,iterations=7)
land=grown&~ocean
# drop specks: tiny islands of land or water
ll,nn=ndi.label(land); sz=ndi.sum(land,ll,range(1,nn+1)); land&=~np.isin(ll,1+np.where(sz<12)[0])
wl,wn=ndi.label(~land&grown); sz=ndi.sum(~land&grown,wl,range(1,wn+1)); land|=np.isin(wl,1+np.where(sz<10)[0])
print('old land',oa.mean(),'new land',land.mean(),'removed',(oa&~land).mean(),'added',(land&~oa).mean())
# colours: keep the old picture; fill everything it didn't cover from the nearest old land texel
idx=ndi.distance_transform_edt(~oa,return_distances=False,return_indices=True)
rgb=old[...,:3][idx[0],idx[1]].astype(np.float32)
# light relief on the newly exposed strip so it isn't a flat smear
gyv,gxv=np.gradient(ndi.gaussian_filter(elev,1.0),PX*1000)
sh=np.clip(1+ (-gxv-gyv)*1.6,0.72,1.22)
new=land&~oa
rgb[new]*=sh[new][:,None]
# a thin pale shore line: sand where land meets the sea
dsea=ndi.distance_transform_edt(land)
beach=np.clip(1-(dsea-0.5)/1.6,0,1)*(elev<25)*0.42
sand=np.array([226,214,184],np.float32)
rgb=rgb*(1-beach[...,None])+sand*beach[...,None]
# soft alpha edge for clean filtering
alpha=np.clip(ndi.gaussian_filter(land.astype(np.float32),0.6),0,1)
out=np.dstack([np.clip(rgb,0,255).astype(np.uint8),(alpha*255).astype(np.uint8)])
Image.fromarray(out,'RGBA').save('land-new.webp',quality=88,method=6,exact=True)
Image.fromarray(out[1500:2300,300:1300]).save('land-new-bay.png')
Image.fromarray(out[::8,::8]).save('land-new-small.png')
import os; print(os.path.getsize('land-new.webp'))
