# Pictures of the web page, cut to size from the originals of the game:
# python3 -I appstore/strona/obrazy.py
from PIL import Image
import os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../');O=R+'docs/img/'
def put(i,n,w,q):
    if i.width>w:i=i.resize((w,round(i.height*w/i.width)),Image.LANCZOS)
    i.save(O+n+'.webp',quality=q,method=6)
for n in 'dotyk wies tunel derby puchar2 zlota2 slonce burza snieg mgla portret okienko'.split():
    i=Image.open(R+'appstore/art/'+n+'.webp').convert('RGB');put(i,n+'-m',760,70);put(i,n,1152,72)
put(Image.open(R+'appstore/art/trofea3.webp').convert('RGB'),'trofea',1600,70)
for n in 'swieta-rodzina kolacja slowo-igora analiza-z-trenerem glos-szatni obietnica-9 wywiad-zwyciestwo nieruchomosci'.split():
    put(Image.open(R+'assets/a36-'+n+'.webp').convert('RGB'),'z-'+n,762,76)
for n in 'krysztal puchar gwiazda but globus kometa laur misa siatka szklana tarcza pierscienie strzala kwiat'.split():
    put(Image.open(R+'assets/t52-'+n+'.webp').convert('RGB'),'t-'+n,320,74)
Image.open(R+'assets/logo.webp').save(O+'logo.webp',quality=90,method=6)
Image.open(R+'assets/logo-pion.webp').save(O+'logo-pion.webp',quality=90,method=6)
k=Image.open(R+'appstore/logo/ikona.png').convert('RGB');k.resize((180,180),Image.LANCZOS).save(O+'ikona-180.png',optimize=True);k.resize((512,512),Image.LANCZOS).save(O+'ikona.webp',quality=86)
k.resize((48,48),Image.LANCZOS).save(R+'docs/favicon.png',optimize=True)
