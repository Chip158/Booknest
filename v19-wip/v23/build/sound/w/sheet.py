import sys;from PIL import Image
o,c,w=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);I=[Image.open(f).convert('RGB') for f in sys.argv[4:]];I=[i.resize((w,int(i.height*w/i.width)),Image.LANCZOS) for i in I];h=max(i.height for i in I);r=(len(I)+c-1)//c;S=Image.new('RGB',(c*w+(c-1)*6,r*(h+6)),'white')
for k,i in enumerate(I):S.paste(i,((k%c)*(w+6),(k//c)*(h+6)))
S.save(o,quality=88);print(S.size)
