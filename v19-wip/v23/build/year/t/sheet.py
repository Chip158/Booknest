# sheet.py OUT.jpg COLS WIDTH files... : contact sheet
import sys
from PIL import Image
o,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);F=sys.argv[4:]
I=[Image.open(f).convert('RGB') for f in F];I=[i.resize((w,int(i.height*w/i.width)),Image.LANCZOS) for i in I];h=max(i.height for i in I);r=(len(I)+c-1)//c
S=Image.new('RGB',(c*w+(c-1)*4,r*h+(r-1)*4),(255,255,255))
for k,i in enumerate(I):S.paste(i,((k%c)*(w+4),(k//c)*(h+4)))
S.save(o,quality=88)
