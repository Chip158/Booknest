# three-column sheets: before | builder | critic final -> /tmp/r2/feel/shots/final-<tag>-<state>.png
import os
from PIL import Image,ImageDraw,ImageFont
R='/tmp/r2/feel/shots/raw/';O='/tmp/r2/feel/shots/'
try:F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',22)
except Exception:F=ImageFont.load_default()
J={'d1':['map','me','md1'],'p14':['map','map-pick','me','me2','letters','set','set2','set3','md3','md-showme'],'l14':['map','map-pick','me','set','md3','md-showme'],'w14':['map','map-pick','me']}
for tag,sts in J.items():
  for st in sts:
    fs=[R+f'{tag}-{n}-{st}.png' for n in ['before','builder-final','index']]
    if not os.path.exists(fs[2]):print('missing',fs[2]);continue
    ims=[Image.open(f).convert('RGB') if os.path.exists(f) else None for f in fs];w,h=ims[2].size
    ims=[i if i else Image.new('RGB',(w,h),(60,50,46)) for i in ims]
    pad=16;top=44;S=Image.new('RGB',(w*3+pad*4,h+top+pad),(38,30,28));d=ImageDraw.Draw(S)
    for k,(i,l) in enumerate(zip(ims,['before','builder','after (critic)']+[])):S.paste(i,(pad+k*(w+pad),top));d.text((pad+k*(w+pad),10),l+('' if os.path.exists(fs[k]) else ' (no such view)'),fill=(255,214,160) if k==2 else (240,226,200),font=F)
    S.save(O+f'final-{tag}-{st}.png');print('sheet',O+f'final-{tag}-{st}.png')
