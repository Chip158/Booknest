import sys
from PIL import Image,ImageDraw
# mont.py out height cols img...
out,h,cols=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);I=[]
for f in sys.argv[4:]:
    im=Image.open(f).convert('RGB');im=im.resize((round(im.width*h/im.height),h),Image.LANCZOS);ImageDraw.Draw(im).text((4,3),f.split('/')[-1][:-4],fill=(255,0,90));I.append(im)
w=max(i.width for i in I);rows=(len(I)+cols-1)//cols;M=Image.new('RGB',(cols*(w+6)-6,rows*(h+6)-6),(255,255,255))
for k,i in enumerate(I):M.paste(i,((k%cols)*(w+6),(k//cols)*(h+6)))
M.save(out,quality=90);print(M.size)
