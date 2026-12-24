import sys
from PIL import Image
o=sys.argv[1];h=int(sys.argv[2]);im=[]
for x in sys.argv[3:]:
    i=Image.open(x).convert('RGB');im.append(i.resize((round(i.width*h/i.height),h),Image.LANCZOS) if h else i)
O=Image.new('RGB',(sum(i.width for i in im)+6*(len(im)-1),max(i.height for i in im)),(20,20,20));x=0
for i in im:O.paste(i,(x,0));x+=i.width+6
O.save(o)
