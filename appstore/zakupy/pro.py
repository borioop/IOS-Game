# The square picture of One Touch Pro for the App Store (1024 x 1024, no words): the photograph
# from the shop in the game, with its dark floor and night carried on above and below.
from PIL import Image, ImageFilter
import numpy as np, os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../')
i=Image.open(R+'assets/a36-dwie-wyplaty.webp').convert('RGB').crop((372,0,972,378))
w=1024;h=round(378*w/600);i=i.resize((w,h),Image.LANCZOS).filter(ImageFilter.UnsharpMask(2,60,2))
a=np.asarray(i,float);top=230;out=np.zeros((1024,1024,3))
night=np.array([5,10,30.]);soft=lambda row:np.asarray(Image.fromarray(row.astype('uint8')[None]).resize((w,1)).filter(ImageFilter.GaussianBlur(1)),float)[0]
def smooth(row,s):
    k=np.exp(-np.linspace(-3,3,2*s+1)**2/2);k/=k.sum();return np.stack([np.convolve(np.pad(row[:,c],s,'edge'),k,'valid') for c in range(3)],1)
for y in range(top):                       # the night above
    t=(top-y)/top;out[y]=smooth(a[:6].mean(0),int(6+90*t))*(1-t)**1.4+night*(1-(1-t)**1.4)
out[top:top+h]=a
low=top+h
for y in range(low,1024):                  # the wet floor: a fading mirror of the picture
    t=(y-low)/(1024-low);src=a[max(0,h-1-int((y-low)*.55))];out[y]=smooth(src,int(3+30*t))*(1-t)**1.6*.9+night*(1-(1-t)**1.6)
n=26                                       # no seam where the parts meet
for e in (top,low):
    band=out[e-n:e+n].copy();b=np.stack([np.stack([np.convolve(np.pad(band[:,x,c],8,'edge'),np.ones(17)/17,'valid') for c in range(3)],1) for x in range(w)],1);k=(1-np.abs(np.linspace(-1,1,2*n)))[:,None,None];out[e-n:e+n]=band*(1-k)+b*k
Image.fromarray(out.clip(0,255).astype('uint8')).save(R+'appstore/zakupy/pro.png')
