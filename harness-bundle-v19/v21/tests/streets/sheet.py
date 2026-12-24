import sys,glob
from PIL import Image
# sheet.py OUT img... (rows of 5 at native size, or scale)
out=sys.argv[1];fs=sys.argv[2:];sc=1
ims=[Image.open(f).convert('RGB') for f in fs];w,h=ims[0].size;n=min(5,len(ims));rows=(len(ims)+n-1)//n
s=Image.new('RGB',(w*n,h*rows),'white')
for k,i in enumerate(ims):s.paste(i,((k%n)*w,(k//n)*h))
s.save(out)
