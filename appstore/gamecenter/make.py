# The 44 pictures of the Game Center achievements, 1024 x 1024, each a different photo.
# python3 appstore/gamecenter/make.py   (Apple shows them in a circle)
from PIL import Image
import os
here=os.path.dirname(os.path.abspath(__file__));root=os.path.join(here,'..','..')
sheets={1:(3,3,'tarcza puchar misa kolumna zagle kompas piramida gwiazda krysztal'),2:(3,3,'but siatka strzala strzaly lisc opaska jedenastka gwizdek schody'),3:(4,3,'pierscienie laur obelisk kwiat szklana kometa szalik skala kintsugi dlonie globus klucz')}
statue={n:(k,c,r,i) for k,(c,r,names) in sheets.items() for i,n in enumerate(names.split())}
# achievement: statue, or photo with the middle of the square (share of the height)
use={'debiut':('tunel',.62),'gol':('okienko',.42),'asysta':'strzala','gole-100':('dotyk',.5),'gole-500':('karny',.62),'gole-1000':'kometa',
'asysty-100':'strzaly','asysty-300':'kompas','mecze-100':('szatnia',.55),'mecze-500':'obelisk','hat-trick':'laur','piatka':'kwiat','z-daleka':('deszcz',.5),
'glowa':('glowa',.4),'wolej':('wolej',.45),'wolne':('wolny',.5),'karne':('bramkarz',.35),'zawodnik-meczu':'szklana','derby':('derby',.5),'podania':'jedenastka',
'dryblingi':('mgla',.5),'odbiory':('wslizg',.5),'awans':'schody','mistrz':'tarcza','mistrz-5':('tytul',.45),'puchar':'puchar','liga-elity':'kolumna','korona':'pierscienie',
'strzelec':'siatka','krysztal':'krysztal','krysztal-3':('galawin',.4),'kadra':('swiat',.6),'kadra-100':'globus','swiat':'piramida','europa':'gwiazda','opaska':'opaska',
'wiernosc':'szalik','slub':'dlonie','album':('rodzina',.6),'dom':'klucz','powrot':'kintsugi','komplet':'skala','gwiazda':'but','pozegnanie':'gwizdek'}
if __name__=='__main__':
    assert len(use)==44 and len({v if isinstance(v,str) else v[0] for v in use.values()})==44
    for name,v in use.items():
        if isinstance(v,str):
            k,cols,rows,i=statue[v];im=Image.open(os.path.join(root,'appstore','art','trofea%d.webp'%k)).convert('RGB');w=im.width/cols;h=im.height/rows
            im=im.crop(tuple(round(x) for x in (i%cols*w+3,i//cols*h+3,(i%cols+1)*w-3,(i//cols+1)*h-3)))
        else:
            im=Image.open(os.path.join(root,'appstore','art',v[0]+'.webp')).convert('RGB');w=im.width;top=min(max(0,round(im.height*v[1]-w/2)),im.height-w);im=im.crop((0,top,w,top+w))
        im.resize((1024,1024),Image.LANCZOS).save(os.path.join(here,name+'.jpg'),quality=88,dpi=(72,72))
