# arkusze.py [size regexp] [language regexp]: contact sheets arkusze/<size>-<language>.jpg, ten pictures in two rows, about 2300 px wide
import sys,os,re
from PIL import Image
G=os.path.dirname(os.path.abspath(__file__));J='pl en de es fr it pt nl tr id'.split()
R,L=[re.compile('^('+a+')$') for a in (sys.argv[1:]+['.*','.*'])[:2]]
DIR={'tel':'','pad':'pad','duo':'duo','play':'play','play2':'play2'};w,g=456,5;os.makedirs(G+'/arkusze',exist_ok=True)
for s,d in DIR.items():
    for l in J:
        if not(R.match(s) and L.match(l)):continue
        ims=[]
        for n in range(1,11):
            f=f'{G}/{d}/{l}/{n:02d}.jpg'
            if not os.path.exists(f):print('no',f);continue
            im=Image.open(f).convert('RGB');ims.append(im.resize((w,round(im.height*w/im.width)),Image.LANCZOS))
        if not ims:continue
        h=ims[0].height;o=Image.new('RGB',(5*w+4*g,2*h+g),'#fff')
        for i,im in enumerate(ims):o.paste(im,(i%5*(w+g),i//5*(h+g)))
        o.save(f'{G}/arkusze/{s}-{l}.jpg',quality=88)
if R.match('szerokie'):
    for l in J:
        if not L.match(l):continue
        a,b,c=[Image.open(f'{G}/szerokie/{f}').convert('RGB') for f in (f'naglowek-{l}.png',f'szukaj-{l}.png',f'baner-{l}.jpg')]
        W=2300;b=b.resize((1150,767),Image.LANCZOS);c=c.resize((1145,round(500*1145/1024)),Image.LANCZOS);a=a.resize((W,round(1646*W/3840)),Image.LANCZOS)
        o=Image.new('RGB',(W,a.height+5+767),'#fff');o.paste(a,(0,0));o.paste(b,(0,a.height+5));o.paste(c,(1155,a.height+5));o.save(f'{G}/arkusze/szerokie-{l}.jpg',quality=88)
