# sheet.py OUT COLS W files... : a contact sheet with the names
import sys
from PIL import Image,ImageDraw
out,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);F=sys.argv[4:];I=[]
for f in F:
    try:i=Image.open(f).convert('RGB')
    except Exception as e:print(f,e);continue
    i=i.resize((w,round(i.height*w/i.width)));d=ImageDraw.Draw(i);n=f.split('/')[-1].rsplit('.',1)[0];d.rectangle([0,0,7*len(n)+6,13],fill=(0,0,0));d.text((3,1),n,fill=(255,255,120));I.append(i)
h=max(i.height for i in I);R=(len(I)+c-1)//c;S=Image.new('RGB',(c*(w+4),R*(h+4)),(40,40,40))
for k,i in enumerate(I):S.paste(i,((k%c)*(w+4),(k//c)*(h+4)))
S.save(out,quality=86);print(out,S.size)
