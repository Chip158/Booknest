# python3 -I sheet.py OUT cols width files... : contact sheet with names
import sys
from PIL import Image,ImageDraw
out,cols,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);fs=sys.argv[4:]
ims=[]
for f in fs:
    im=Image.open(f).convert('RGB');h=int(im.height*w/im.width);im=im.resize((w,h),Image.LANCZOS);d=ImageDraw.Draw(im);t=f.split('/')[-1].rsplit('.',1)[0];d.rectangle([0,0,7*len(t)+6,14],fill=(0,0,0));d.text((3,2),t,fill=(255,255,255));ims.append(im)
rows=[ims[i:i+cols] for i in range(0,len(ims),cols)]
W=cols*(w+4);H=sum(max(i.height for i in r)+4 for r in rows);S=Image.new('RGB',(W,H),(30,30,30));y=0
for r in rows:
    x=0
    for i in r:S.paste(i,(x,y));x+=w+4
    y+=max(i.height for i in r)+4
S.save(out,quality=88)
