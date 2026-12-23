# before/after sheets: python3 sheet.py <tag> <state> [<state> ...]  -> /tmp/r2/feel/shots/<tag>-<state>.png (before left, after right, labelled)
import sys,os
from PIL import Image,ImageDraw,ImageFont
R='/tmp/r2/feel/shots/raw/';O='/tmp/r2/feel/shots/'
tag=sys.argv[1]
try:F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
except Exception:F=ImageFont.load_default()
for st in sys.argv[2:]:
    a=R+f'{tag}-before-{st}.png';b=R+f'{tag}-index-{st}.png'
    if not os.path.exists(b):print('missing',b);continue
    B=Image.open(b).convert('RGB');A=Image.open(a).convert('RGB') if os.path.exists(a) else Image.new('RGB',B.size,(60,50,46))
    pad=16;top=44;W=A.width+B.width+pad*3;H=max(A.height,B.height)+top+pad
    S=Image.new('RGB',(W,H),(38,30,28));d=ImageDraw.Draw(S)
    S.paste(A,(pad,top));S.paste(B,(pad*2+A.width,top))
    d.text((pad,10),'before'+('' if os.path.exists(a) else ' (no such page)'),fill=(240,226,200),font=F);d.text((pad*2+A.width,10),'after',fill=(255,214,160),font=F)
    S.save(O+f'{tag}-{st}.png');print('sheet',O+f'{tag}-{st}.png')
