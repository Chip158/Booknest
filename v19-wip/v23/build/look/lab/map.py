# python3 -I map.py RAWPREFIX OUT.png : lawn + tall pictures (448 x 504, row 0 = south) -> one small picture, row 0 = north: 0 no lawn, 128 lawn, 255 lawn within 1.6 units of something that stands
import sys,numpy as np
from PIL import Image,ImageFilter
W,H=448,504
a=np.frombuffer(open(sys.argv[1]+'-lawn.raw','rb').read(),np.uint8).reshape(H,W)[::-1]
t=np.frombuffer(open(sys.argv[1]+'-tall.raw','rb').read(),np.uint8).reshape(H,W)[::-1]
lawn=(a>150)
# single stray points out, so the picture packs well and no tuft stands in a crack
m=Image.fromarray((lawn*255).astype(np.uint8)).filter(ImageFilter.MedianFilter(3));lawn=(np.array(m)>128)
tall=Image.fromarray(((t<170)*255).astype(np.uint8));near=np.array(tall.filter(ImageFilter.MaxFilter(7)))>128
o=np.where(lawn,np.where(near,2,1),0).astype(np.uint8)
im=Image.fromarray(o,'P');im.putpalette([0,0,0,128,128,128,255,255,255]);im.save(sys.argv[2],bits=2,optimize=True)
import os;print('lawn %.1f%% edge %.1f%%'%(lawn.mean()*100,(o==2).mean()*100),os.path.getsize(sys.argv[2]))
Image.fromarray((o*127).astype(np.uint8)).resize((W*2,H*2)).save(sys.argv[2][:-4]+'-look.png')
