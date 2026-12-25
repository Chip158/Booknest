import sys
from PIL import Image
o=sys.argv[1];c=int(sys.argv[2]);im=[Image.open(x).convert('RGB') for x in sys.argv[3:]]
s=min(1,390/im[0].size[0]);W,H=int(im[0].size[0]*s),int(im[0].size[1]*s);r=-(-len(im)//c);O=Image.new('RGB',(W*c,H*r))
for i,x in enumerate(im):O.paste(x.resize((W,H)),(i%c*W,i//c*H))
O.save(o)
