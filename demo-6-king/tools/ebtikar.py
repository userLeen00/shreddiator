# The ebtikar ai mark from the robot's front plate, straightened. Prints the dots as clean circles.
import sys,json
import numpy as np
from PIL import Image,ImageOps,ImageFilter
im=Image.open('tools/new6/ebtikar-raw.png').convert('L')
W,H=1240,430
src=[(60,22),(1228,60),(1137,462),(3,424)]; dst=[(0,0),(W,0),(W,H),(0,H)]
A=[];B=[]
for (x,y),(u,v) in zip(src,dst):
    A+=[[u,v,1,0,0,0,-x*u,-x*v],[0,0,0,u,v,1,-y*u,-y*v]];B+=[x,y]
c=np.linalg.solve(np.array(A,float),np.array(B,float))
r=im.transform((W,H),Image.PERSPECTIVE,tuple(c),Image.BICUBIC); r.save(sys.argv[1])
a=np.asarray(r).astype(float); bg=np.asarray(r.filter(ImageFilter.GaussianBlur(45))).astype(float); d=np.clip(190-a,0,None)
m=(a<118); m[:,440:]=0
lab=np.zeros(m.shape,int);n=0;out=[]
for y,x in zip(*np.nonzero(m)):
    if lab[y,x]: continue
    n+=1;st=[(y,x)];lab[y,x]=n;p=[]
    while st:
        q=st.pop();p.append(q)
        for dy in(-1,0,1):
            for dx in(-1,0,1):
                e=(q[0]+dy,q[1]+dx)
                if 0<=e[0]<H and 0<=e[1]<440 and m[e] and not lab[e]: lab[e]=n;st.append(e)
    p=np.array(p); out.append((round(p[:,1].mean(),1),round(p[:,0].mean(),1),round((len(p)/3.1416)**.5,1),int(np.ptp(p[:,1])+1),int(np.ptp(p[:,0])+1)))
print(len(out));print(out)
# ---- the clean drawing: same dots as true circles (the photo is squeezed 1.28 in height), same letters as strokes
K=1.28; dots=[(float(x),float(y)*K,float(r)*1.13) for x,y,r,w,h in out if y>20 and r>2.5 and not (355<x<375 and 195<y<215)]
cx=233;cy=241.2*K
for x,y,r in list(dots):
    q=(2*cx-x,2*cy-y)
    if min((a-q[0])**2+(b-q[1])**2 for a,b,_ in dots)>120: dots.append((*q,r)); print('added',q)
L='''M566 313H598Q614 313 614 295C612 266 596 254 576 254C548 254 537 276 537 304C537 338 553 353 584 353H618M655 203L657 308Q659 353 706 353Q752 353 752 304Q752 254 706 254Q690 254 681 264M776 262L806 240V318Q806 353 838 353M792 259H842M885 254V353M938 200V353M1006 250L978 290Q969 301 944 301M960 301Q1006 303 1009 353M1048 254H1096Q1125 254 1125 284V353H1075Q1048 353 1048 327Q1048 300 1075 300H1102M1165 353V290Q1165 252 1200 252H1221'''
l2='M533 424H556Q572 424 572 440V476H546Q531 476 531 464Q531 452 546 452H557M602 424V476'
svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="20 95 1215 420"><g fill="#efe7db">'+''.join(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}"/>' for x,y,r in dots)+f'<circle cx="884" cy="217" r="12"/><circle cx="600" cy="403" r="6.5"/></g><g fill="none" stroke="#efe7db" stroke-linejoin="round"><path stroke-width="17" d="{L}"/><path stroke-width="9.5" d="{l2}"/></g></svg>'
open('assets/sponsors/ebtikar.svg','w').write(svg); print(len(dots))
