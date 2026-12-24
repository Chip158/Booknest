# sheet.py OUT H cols files... : contact sheet
import sys
from PIL import Image
out,h,c,*F=sys.argv[1:];h=int(h);c=int(c);im=[Image.open(f).convert('RGB') for f in F];im=[m.resize((round(m.width*h/m.height),h),Image.LANCZOS) for m in im];rows=[im[i:i+c] for i in range(0,len(im),c)];W=max(sum(m.width+4 for m in r) for r in rows)-4;S=Image.new('RGB',(W,len(rows)*(h+4)-4),(18,18,20))
for j,r in enumerate(rows):
    x=0
    for m in r:S.paste(m,(x,j*(h+4)));x+=m.width+4
S.save(out);print(out,S.size)
