import sys,glob
from PIL import Image,ImageDraw
o=sys.argv[1];F=sys.argv[2:];s=.72;im=[(f.split('/')[-1][:-4],Image.open(f).convert('RGB')) for f in F]
w,h=int(390*s),int(844*s);c=min(7,len(im));S=Image.new('RGB',(w*c,h*((len(im)+c-1)//c)))
for i,(n,q) in enumerate(im):
    S.paste(q.resize((w,h),Image.LANCZOS),((i%c)*w,(i//c)*h));ImageDraw.Draw(S).text(((i%c)*w+6,(i//c)*h+4),n,fill=(255,0,255))
S.save(o,quality=88)
