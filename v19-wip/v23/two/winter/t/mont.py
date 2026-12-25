# mont.py OUT COLS WIDTH files...   (x0,y0,x1,y1 crop in env CROP as fractions)
import sys,os
from PIL import Image,ImageDraw
o,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);F=sys.argv[4:];cr=os.environ.get('CROP');I=[]
for f in F:
    if not os.path.exists(f):print('missing',f);continue
    i=Image.open(f).convert('RGB')
    if cr:a=[float(x) for x in cr.split(',')];i=i.crop((int(a[0]*i.width),int(a[1]*i.height),int(a[2]*i.width),int(a[3]*i.height)))
    i=i.resize((w,int(i.height*w/i.width)),Image.LANCZOS);d=ImageDraw.Draw(i);d.text((5,3),os.path.basename(f)[:-4],fill=(255,255,0),stroke_width=2,stroke_fill=(0,0,0));I.append(i)
h=max(i.height for i in I);r=(len(I)+c-1)//c;M=Image.new('RGB',(c*(w+4),r*(h+4)))
for k,i in enumerate(I):M.paste(i,((k%c)*(w+4),(k//c)*(h+4)))
M.save(o,quality=90)
