# crop.py IN OUT x0,y0,x1,y1 [more boxes] : fractions of a strip, pasted side by side, enlarged
import sys
from PIL import Image
i=Image.open(sys.argv[1]).convert('RGB');L=[]
for b in sys.argv[3:]:
    a=[float(v) for v in b.split(',')];L.append(i.crop((int(a[0]*i.width),int(a[1]*i.height),int(a[2]*i.width),int(a[3]*i.height))))
h=max(c.height for c in L);L=[c.resize((int(c.width*h/c.height),h),Image.LANCZOS) for c in L];M=Image.new('RGB',(sum(c.width for c in L)+4*len(L),h));x=0
for c in L:M.paste(c,(x,0));x+=c.width+4
k=1200/M.width
if k>1:M=M.resize((1200,int(h*k)),Image.LANCZOS)
M.save(sys.argv[2])
