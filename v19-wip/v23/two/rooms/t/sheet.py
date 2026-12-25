import sys
from PIL import Image,ImageDraw,ImageFont
# sheet.py OUT cols cellw file[:label] ...
out,cols,cw=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);fs=sys.argv[4:]
F=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',max(11,cw//16))
I=[]
for f in fs:
    p,_,l=f.partition(':');
    try: im=Image.open(p).convert('RGB')
    except Exception as e: im=Image.new('RGB',(390,844),'#400')
    im=im.resize((cw,int(im.height*cw/im.width)),Image.LANCZOS);I.append((im,l or p.split('/')[-1][:-4]))
rows=(len(I)+cols-1)//cols;hs=[max(i[0].height for i in I[r*cols:r*cols+cols])+22 for r in range(rows)]
S=Image.new('RGB',(cols*(cw+6),sum(hs)),'#222');d=ImageDraw.Draw(S);y=0
for r in range(rows):
    for c,(im,l) in enumerate(I[r*cols:r*cols+cols]):S.paste(im,(c*(cw+6),y+20));d.text((c*(cw+6)+3,y+2),l,fill='#fff',font=F)
    y+=hs[r]
S.save(out);print(out,S.size)
