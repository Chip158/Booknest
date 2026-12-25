import sys
from PIL import Image,ImageDraw
P='/dev/shm/town/p/';pre,out,cols,w,crop=sys.argv[1],sys.argv[2],int(sys.argv[3]),int(sys.argv[4]),float(sys.argv[5]);L=sys.argv[6].split()
import os
L=[n for n in L if os.path.exists(P+pre+n+'.png')]
ims=[Image.open(P+pre+n+'.png').convert('RGB') for n in L];ims=[m.crop((0,0,m.width,int(m.height*crop))) for m in ims];ims=[m.resize((w,m.height*w//m.width),Image.LANCZOS) for m in ims];h=ims[0].height
o=Image.new('RGB',((w+4)*cols,(h+4)*(-(-len(ims)//cols))))
for i,m in enumerate(ims):ImageDraw.Draw(m).text((4,4),L[i],fill='yellow');o.paste(m,((i%cols)*(w+4),(i//cols)*(h+4)))
o.save(P+out,quality=88)
