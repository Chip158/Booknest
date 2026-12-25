# ab.py OUT a.png b.png : before over after, with labels
import sys
from PIL import Image,ImageDraw,ImageFont
o,a,b=sys.argv[1:4];A=Image.open(a).convert('RGB');B=Image.open(b).convert('RGB');W=max(A.width,B.width);p=26
O=Image.new('RGB',(W,A.height+B.height+2*p),(40,34,52));d=ImageDraw.Draw(O)
try:f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',16)
except Exception:f=None
d.text((8,4),'BEFORE',fill=(255,230,200),font=f);O.paste(A,(0,p));d.text((8,A.height+p+4),'AFTER',fill=(180,255,200),font=f);O.paste(B,(0,A.height+2*p));O.save(o,quality=88)
