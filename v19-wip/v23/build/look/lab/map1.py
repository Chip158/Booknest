# python3 -I map1.py RAW OUT.png : 1 bit, 448 x 504, row 0 = north
import sys,os,numpy as np
from PIL import Image,ImageFilter
W,H=448,504
a=np.frombuffer(open(sys.argv[1]+'-lawn.raw','rb').read(),np.uint8).reshape(H,W)[::-1]
m=Image.fromarray(((a>150)*255).astype(np.uint8)).filter(ImageFilter.MedianFilter(3));o=np.array(m)>128
im=Image.fromarray((o*255).astype(np.uint8)).convert('1',dither=0);im.save(sys.argv[2],optimize=True);print(o.mean(),os.path.getsize(sys.argv[2]))
import zlib,struct
b=np.packbits(o,axis=1);r=b'';prev=np.zeros(b.shape[1],np.uint8)
for y in range(H):r+=b'\x02'+(b[y]-prev).astype(np.uint8).tobytes();prev=b[y]
best=min((zlib.compressobj(9,8,15,9,s) for s in (0,1,2,3)),key=lambda c:0)
Z=min(((lambda c:c.compress(r)+c.flush())(zlib.compressobj(9,8,15,9,s)) for s in (0,1,2,3)),key=len)
ch=lambda t,d:struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
open(sys.argv[2],'wb').write(b'\x89PNG\r\n\x1a\n'+ch(b'IHDR',struct.pack('>IIBBBBB',W,H,1,0,0,0,0))+ch(b'IDAT',Z)+ch(b'IEND',b''))
print('png',os.path.getsize(sys.argv[2]),(np.array(Image.open(sys.argv[2]))==o).all())
