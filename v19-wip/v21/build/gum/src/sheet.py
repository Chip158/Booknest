# sheet.py OUT H pics... : pictures side by side
import sys
from PIL import Image
o,h,*p=sys.argv[1:];h=int(h);I=[Image.open(x).convert('RGB') for x in p];I=[i.resize((round(i.width*h/i.height),h),Image.LANCZOS) for i in I]
W=sum(i.width+8 for i in I)-8;s=Image.new('RGB',(W,h),(246,236,214));x=0
for i in I: s.paste(i,(x,0));x+=i.width+8
s.save(o)
