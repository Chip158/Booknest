# sheet.py OUT COLS W file... : puts pictures side by side
import sys
from PIL import Image,ImageDraw
out,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);L=[Image.open(f).convert('RGB') for f in sys.argv[4:]]
h=max(int(i.height*w/i.width) for i in L);r=(len(L)+c-1)//c;S=Image.new('RGB',(c*(w+4),r*(h+4)),'white')
for n,i in enumerate(L):
    i=i.resize((w,int(i.height*w/i.width)),Image.LANCZOS);S.paste(i,((n%c)*(w+4),(n//c)*(h+4)));ImageDraw.Draw(S).text(((n%c)*(w+4)+4,(n//c)*(h+4)+4),str(n),fill=(255,60,60))
S.save(out)
