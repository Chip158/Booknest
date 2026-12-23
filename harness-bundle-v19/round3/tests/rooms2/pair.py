# python3 pair.py out.png labelA imgA labelB imgB ...  (side by side, labels on top)
import sys
from PIL import Image,ImageDraw,ImageFont
a=sys.argv[2:];out=sys.argv[1];ims=[(a[i],Image.open(a[i+1]).convert('RGB')) for i in range(0,len(a),2)]
W=sum(im.width for _,im in ims)+6*(len(ims)-1);H=max(im.height for _,im in ims)+30
S=Image.new('RGB',(W,H),'#2a201a');d=ImageDraw.Draw(S)
try:f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',18)
except:f=None
x=0
for l,im in ims:S.paste(im,(x,30));d.text((x+8,5),l,fill='#f4ead8',font=f);x+=im.width+6
S.save(out)
