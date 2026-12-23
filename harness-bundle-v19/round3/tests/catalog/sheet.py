# before | after sheets: python3 sheet.py <tag> <view,view,...>  -> /tmp/r3/c/shots/<tag>-<view>.png
import sys
from PIL import Image,ImageDraw,ImageFont
tag=sys.argv[1];views=sys.argv[2].split(',')
R='/tmp/r3/c/shots/raw/';O='/tmp/r3/c/shots/'
try:F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',18)
except Exception:F=ImageFont.load_default()
for v in views:
  try:a=Image.open(f'{R}{tag}-before-{v}.png').convert('RGB');b=Image.open(f'{R}{tag}-index-{v}.png').convert('RGB')
  except Exception as e:print('skip',v,e);continue
  w,h=a.size;S=Image.new('RGB',(w*2+12,h+34),(58,36,32));d=ImageDraw.Draw(S)
  S.paste(a,(0,34));S.paste(b,(w+12,34));d.text((10,7),f'BEFORE · {v}',fill=(247,235,211),font=F);d.text((w+22,7),f'AFTER · {v}',fill=(247,235,211),font=F)
  S.save(f'{O}{tag}-{v}.png');print('sheet',f'{O}{tag}-{v}.png')
