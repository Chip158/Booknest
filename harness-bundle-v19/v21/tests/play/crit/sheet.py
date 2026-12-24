import sys
from PIL import Image
# sheet.py OUT COLS f1 f2 ... (names in sh/)
o,c,fs=sys.argv[1],int(sys.argv[2]),sys.argv[3:]
im=[Image.open(f if '/' in f else 'sh/%s.png'%f).convert('RGB') for f in fs];w=max(a.width for a in im);h=max(a.height for a in im);W=Image.new('RGB',(w*c,h*((len(im)+c-1)//c)),(40,40,40))
for i,a in enumerate(im):W.paste(a,(i%c*w,i//c*h))
W.save(o if '/' in o else 'sh/%s.png'%o)
