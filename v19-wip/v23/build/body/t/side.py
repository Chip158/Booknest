import sys
from PIL import Image
o=sys.argv[1];s=float(sys.argv[2]);L=[Image.open(f).convert('RGB') for f in sys.argv[3:]];h=min(m.height for m in L);L=[m.resize((m.width*h//m.height,h)) for m in L];O=Image.new('RGB',(sum(m.width for m in L),h));x=0
for m in L:O.paste(m,(x,0));x+=m.width
O.resize((int(O.width*s),int(O.height*s)),Image.LANCZOS).save(o,quality=88)
