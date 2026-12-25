import sys
from PIL import Image
o=sys.argv[1];n=int(sys.argv[2]);w=int(sys.argv[3]);fs=sys.argv[4:]
I=[Image.open(f).convert('RGB') for f in fs];h=round(I[0].height*w/I[0].width);R=(len(I)+n-1)//n
S=Image.new('RGB',(n*w+(n-1)*6,R*h+(R-1)*6),(20,20,20))
for i,im in enumerate(I):S.paste(im.resize((w,h),Image.LANCZOS),((i%n)*(w+6),(i//n)*(h+6)))
S.save(o,quality=88)
