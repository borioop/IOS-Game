# lista.py: every final picture with its size in pixels and bytes -> lista.txt, and the checks of the shops
import os,sys
from PIL import Image
G=os.path.dirname(os.path.abspath(__file__));J='pl en de es fr it pt nl tr id'.split();rows=[];bad=[]
def one(f,size,limit,k):
    p=os.path.join(G,f)
    if not os.path.exists(p):bad.append('missing '+f);return
    im=Image.open(p);im.load();b=os.path.getsize(p);rows.append((f,'%dx%d'%im.size,b,im.mode,im.format))
    if im.size!=size:bad.append(f'{f} {im.size} instead of {size}')
    if im.mode!='RGB' or 'transparency' in im.info:bad.append(f'{f} {im.mode}: alpha or other colours')
    if im.format!=k:bad.append(f'{f} is {im.format}')
    if b>limit:bad.append(f'{f} {b} bytes, more than {limit}')
    if not f.startswith('szerokie'):                 # a capture that was missing leaves a bare navy field: no message of zrob.cjs says so
        w,h=im.size;t=im.crop((0,int(h*.3),w,h)).resize((60,80),Image.BOX);n=sum(max(abs(a-c) for a,c in zip(q,(5,16,41)))<10 for q in (t.get_flattened_data() if hasattr(t,"get_flattened_data") else t.getdata()))/4800
        if n>.45:bad.append(f'{f} looks empty: {n:.0%} bare navy')
for d,size in (('',(1320,2868)),('pad',(2064,2752)),('duo',(2007,2853)),('play',(1080,1920)),('play2',(1620,2880))):
    for l in J:
        for n in range(1,11):one(os.path.join(d,l,f'{n:02d}.jpg'),size,8*2**20 if d.startswith('play') else 10*2**20,'JPEG')
for l in J:
    one(f'szerokie/baner-{l}.jpg',(1024,500),2**20,'JPEG');one(f'szerokie/naglowek-{l}.png',(3840,1646),50*2**20,'PNG');one(f'szerokie/szukaj-{l}.png',(3840,2560),50*2**20,'PNG')
with open(G+'/lista.txt','w') as o:
    for f,s,b,m,k in rows:o.write(f'{f}\t{s}\t{b}\t{k} {m}\n')
    o.write(f'# {len(rows)} files, {sum(r[2] for r in rows)/2**20:.0f} MB, errors: {len(bad)}\n');[o.write('# '+b+'\n') for b in bad]
print(len(rows),'files',len(bad),'errors');print('\n'.join(bad[:40]))
