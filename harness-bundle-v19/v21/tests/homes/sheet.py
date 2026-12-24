# python3 sheet.py OUT row1prefix row2prefix names... : before above, after below
import sys
from PIL import Image
out,a,b=sys.argv[1:4];N=sys.argv[4:]
ims=[[Image.open(p+n+'.png').convert('RGB') for n in N] for p in (a,b)]
w,h=ims[0][0].size;m=Image.new('RGB',(w*len(N),h*2))
for r,row in enumerate(ims):
  for i,im in enumerate(row):m.paste(im,(i*w,r*h))
m.save(out);print(out,m.size)
