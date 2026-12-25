# pair.py OUT COND H v1 v2 ... : p/D/be above, p/D/af below
import sys
from PIL import Image,ImageDraw,ImageFont
out,c,h=sys.argv[1],sys.argv[2],int(sys.argv[3]);V=sys.argv[4:];B='/tmp/claude-0/s/506499491324/scratchpad/v23/audit/look/p/D/'
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15);R=[]
for d in ('be','af'):
    R.append([ (lambda i:i.resize((round(i.width*h/i.height),h),Image.LANCZOS))(Image.open(f'{B}{d}/{c}-{v}.png').convert('RGB')) for v in V])
w=R[0][0].width;M=Image.new('RGB',(len(V)*(w+6)-6,2*(h+24)),(22,22,26));D=ImageDraw.Draw(M)
for r,t in enumerate(('BEFORE','AFTER')):
    D.text((4,r*(h+24)+3),t+'   '+c,fill=(255,226,160),font=F)
    for k,i in enumerate(R[r]):M.paste(i,(k*(w+6),r*(h+24)+22))
M.save(out,quality=91);print(M.size)
