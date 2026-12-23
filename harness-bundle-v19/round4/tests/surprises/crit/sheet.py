import sys
from PIL import Image,ImageDraw
def sheet(rows,out,scale=1.0):
    # rows: list of (label, [paths]) ; each cell labelled
    ims=[[Image.open(p).convert('RGB') for p in ps] for _,ps in rows]
    W=max(sum(int(i.size[0]*scale)+6 for i in r) for r in ims);H=sum(max(int(i.size[1]*scale) for i in r)+22 for r in ims)
    c=Image.new('RGB',(W,H),'white');d=ImageDraw.Draw(c);y=0
    for (lab,ps),r in zip(rows,ims):
        x=0;h=max(int(i.size[1]*scale) for i in r)
        for p,i in zip(ps,r):
            i=i.resize((int(i.size[0]*scale),int(i.size[1]*scale)));d.text((x+4,y+5),('before (base4): ' if '/b-' in p else 'after (critic final): ')+lab+'  '+p.split('/')[-1],fill=(0,0,0));c.paste(i,(x,y+20));x+=i.size[0]+6
        y+=h+22
    c.save(out);print(out,c.size)
