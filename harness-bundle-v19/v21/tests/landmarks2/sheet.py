import sys
from PIL import Image
o=sys.argv[1];im=[Image.open(f).convert('RGB') for f in sys.argv[2:]]
W=Image.new('RGB',(sum(i.width+10 for i in im)-10,max(i.height for i in im)));x=0
for i in im:W.paste(i,(x,0));x+=i.width+10
W.save(o)
