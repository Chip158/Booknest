# critic final sheets: python3 sheet-final.py -> /tmp/r3/c/shots/final-<size>-<view>.png (before | after)
from PIL import Image,ImageDraw,ImageFont
R='/tmp/r3/c/shots/raw/';O='/tmp/r3/c/shots/'
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',18)
J=[('p','c-before','c-index',v) for v in 'sil,cat-seat,cat-rug,cat-wall,cat-lite,cat-clo,cat-toy,cat-kit,cat-rec,tap,fn,fn-pier,fn-sky,fn2,shop,toast'.split(',')]
J+=[('l','l-before','cl-index',v) for v in 'sil,cat-seat,cat-lite,cat-wall,fn'.split(',')]+[('l','cl-index','cl-index',v) for v in ['tap','fn-pier']]
J+=[('w','w-before','cw-index',v) for v in 'sil,cat-seat,cat-lite,cat-wall,fn'.split(',')]
for sz,b,a,v in J:
  try:A=Image.open(f'{R}{b}-{v}.png').convert('RGB');B=Image.open(f'{R}{a}-{v}.png').convert('RGB')
  except Exception as e:print('skip',sz,v,e);continue
  w,h=A.size;S=Image.new('RGB',(w*2+12,h+34),(58,36,32));d=ImageDraw.Draw(S);S.paste(A,(0,34));S.paste(B,(w+12,34))
  d.text((10,7),('AFTER' if b==a else 'BEFORE')+f' · {v}',fill=(247,235,211),font=F);d.text((w+22,7),f'AFTER (critic) · {v}',fill=(247,235,211),font=F)
  if b==a:S=B  # no before frame for this view: the after alone
  S.save(f'{O}final-{sz}-{v}.png');print('sheet',f'{O}final-{sz}-{v}.png')
