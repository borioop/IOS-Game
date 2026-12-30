import sys
from PIL import Image
out,w=sys.argv[1],int(sys.argv[2]);fs=sys.argv[3:]
ims=[]
for f in fs:
    im=Image.open(f).convert('RGB');ims.append(im.resize((w,round(im.height*w/im.width)),Image.LANCZOS))
s=Image.new('RGB',(len(ims)*(w+6),max(i.height for i in ims)),'#222')
for i,im in enumerate(ims): s.paste(im,(i*(w+6),0))
s.save(out,quality=88)
