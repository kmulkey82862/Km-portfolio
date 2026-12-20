"""Cut the Japonica pieces out of the two rail photos.

usage: python3 scripts/japonica-cutouts.py <upload folder> <work folder>
Writes <work>/lab.npy (one label per garment in the side-view rail photo, c5ae4962) and
<work>/ringer_cut.png (the ringer's front, from the rail photo with it pulled forward, 15f1ca28).
Seed positions are hand-placed for those two photos.
"""
import sys, numpy as np
from PIL import Image
from scipy import ndimage as ndi
U = sys.argv[1].rstrip('/') + '/'
O = sys.argv[2].rstrip('/') + '/'

# ---- side views: watershed from one seed strip per garment, then tidy the borders by colour
a=np.asarray(Image.open(U+'c5ae4962-image.png').convert('RGBA')).astype(float)
H,W=a.shape[:2]
al=a[...,3]
slugs=['navy-tee','black-box-tee','orchid-crop','olive-tee','white-ringer','midnight-box-tee','olive-hoodie','black-dog-park','gold-dog-park']
cx=[120,290,455,600,750,900,1085,1265,1430]
hx=[133,297,462,617,761,906,1069,1253,1416]
# gradient of smoothed colour
sm=np.stack([ndi.gaussian_filter(a[...,c],1.2) for c in range(3)],-1)
g=np.zeros((H,W))
for c in range(3):
    g+=ndi.sobel(sm[...,c],0)**2+ndi.sobel(sm[...,c],1)**2
g=np.sqrt(g); g=np.clip(g/g.max()*4*65535,0,65535).astype(np.uint16)
mk=np.zeros((H,W),np.int16)
for i,(c,h) in enumerate(zip(cx,hx)):
    mk[260:880,c-6:c+6]=i+1
    mk[80:170,h-2:h+3]=i+1
extra={4:[(588,600,195,245)],5:[(728,736,215,250),(760,790,190,200)],7:[(1005,1025,280,820),(1040,1060,170,230)],6:[(850,870,200,260)]}
for i,rs in extra.items():
    for x0,x1,y0,y1 in rs: mk[y0:y1,x0:x1]=i
g[al<100]=65535
lab=ndi.watershed_ift(g,mk)
lab[al<100]=99
lab[:76]=99
np.save(O+'lab.npy',lab)
# refine borders by colour: near a boundary, a pixel goes to whichever of the two neighbours it matches
rgb = a[..., :3]
med = {}
for i in range(1, 10):
    core = ndi.binary_erosion(lab == i, iterations=6)
    med[i] = np.median(rgb[core], axis=0)
Y, X = np.mgrid[0:H, 0:W]
for i in range(1, 9):
    j = i + 1
    pair = (lab == i) | (lab == j)
    bi = ndi.binary_dilation(lab == i, iterations=22) & ndi.binary_dilation(lab == j, iterations=22) & pair
    if i == 5:  # ringer trim and midnight are both navy: leave the sleeve band alone
        bi &= ~((Y > 495) & (Y < 600))
    bi &= Y > 215
    di = np.abs(rgb - med[i]).sum(-1); dj = np.abs(rgb - med[j]).sum(-1)
    for src_l, dst_l, cand in ((j, i, bi & (lab == j) & (di < dj - 60) & (di < 55)), (i, j, bi & (lab == i) & (dj < di - 60) & (dj < 55))):
        cl, cn = ndi.label(cand)
        if not cn: continue
        touch = ndi.binary_dilation(lab == dst_l, iterations=1)
        ok_ids = np.unique(cl[touch & cand]); ok_ids = ok_ids[ok_ids > 0]
        lab[np.isin(cl, ok_ids)] = dst_l
np.save(O + 'lab.npy', lab)

# ---- ringer front
a=np.asarray(Image.open(U+'15f1ca28-image.png').convert('RGBA')).astype(float)
H,W=a.shape[:2]; al=a[...,3]
sm=np.stack([ndi.gaussian_filter(a[...,c],1.2) for c in range(3)],-1)
g=sum(ndi.sobel(sm[...,c],0)**2+ndi.sobel(sm[...,c],1)**2 for c in range(3))**0.5
g=np.clip(g/g.max()*4*65535,0,65535).astype(np.uint16)
mk=np.zeros((H,W),np.int16)
mk[300:800,880:890]=1; mk[90:160,885:889]=1; mk[200:230,870:900]=1
mk[300:800,560:580]=2; mk[300:800,1180:1200]=3
mk[445:455,640:660]=1; mk[450:460,1090:1110]=1
g[:48]=65535; al=al.copy(); al[:48]=0

g[al<100]=65535
lab=ndi.watershed_ift(g,mk); lab[al<100]=0
Y,X=np.mgrid[0:H,0:W]
row=np.nonzero(al[66:70,820:950].sum(0)>0)[0]; HX=820+row.mean(); print('hook x',HX)
reg=(X>600)&((Y<500)|(X>668))&((X<1105)|((Y>290)&(Y<515)&(X<1146)))&(Y>=48)
m=(al>100)&reg&ndi.binary_closing(lab==1,iterations=3)
R,G,B=a[...,0],a[...,1],a[...,2]
olive=(G>B+12)&(R<190)
right=(X>1100)&~((B>170)&(R>170))&~((Y>=397+(X-1080)*0.28)&(Y<=474-(X-1090)*0.5))
pole=(Y<72)&(np.abs(X-HX)>9)
m=m&~olive&~right&~pole
m=ndi.binary_opening(m,iterations=1)|(m&(Y<140))
lab2,n=ndi.label(m); sz=ndi.sum(m,lab2,range(1,n+1)); m=lab2==(sz.argmax()+1)
ys,xs=np.nonzero(m); print('bbox',xs.min(),ys.min(),xs.max(),ys.max())
out=np.dstack([a[...,:3],al*m]).astype(np.uint8)
Image.fromarray(out).crop((xs.min()-5,ys.min()-5,xs.max()+6,ys.max()+6)).save(O+'ringer_cut.png')
