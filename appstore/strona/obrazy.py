# Pictures of the web page, cut to size from the real screens of the game:
# python3 -I appstore/strona/obrazy.py <folder of galeria/screens.cjs> <folder of kadry.cjs>
from PIL import Image,ImageFilter
import os,sys,json
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../');O=R+'docs/img/';UI,K=sys.argv[1:3];os.makedirs(O+'ui',exist_ok=True)
def put(i,n,w,q):
    if i.width>w:i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)
    i.save(O+n+'.webp',quality=q,method=6);return i.height
for lang in ('pl','en'):
    for n in 'szatnia plakat-szczyt start rola plakat-derby puchar galawin zycie relacje rozmowa trening wywiad sklep tabela gablota'.split():
        put(Image.open(UI+'/'+lang+'/'+n+'.png').convert('RGB'),'ui/'+n+'-'+lang,640,80)
    # The top of the question about the envelope, down to the line under its title.
    i=Image.open(UI+'/'+lang+'/decyzja-nieznajomy.png').convert('RGB');w=i.width
    h=next(y for y in range(int(w*.4),int(w*.9)) if (lambda p:p[0]>200 and 60<p[1]<130 and p[2]<90)(i.getpixel((w//2,y))))+int(w*.006)
    h=put(i.crop((0,0,w,h)),'ui/pytanie-'+lang,640,82)
json.dump({'h':h},open(O+'ui/pytanie.json','w'))
for n in 'noc burza zachod snieg wies miasto'.split():put(Image.open(K+'/'+n+'.png').convert('RGB'),'k-'+n,1600,70)
Image.open(R+'assets/logo.webp').save(O+'logo.webp',quality=90,method=6)
Image.open(R+'assets/logo-pion.webp').save(O+'logo-pion.webp',quality=90,method=6)
k=Image.open(R+'appstore/logo/ikona.png').convert('RGB');k.resize((180,180),Image.LANCZOS).save(O+'ikona-180.png',optimize=True);k.resize((512,512),Image.LANCZOS).save(O+'ikona.webp',quality=86)
k.resize((48,48),Image.LANCZOS).save(R+'docs/favicon.png',optimize=True)
