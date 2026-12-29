import sys
from PIL import Image
P='/tmp/claude-0/s/506499491324/scratchpad/v24/cards/grow/t2/pic/';B='/tmp/claude-0/s/506499491324/scratchpad/v24/cards/grow/best/'
def mk(name,L,w=420):
    I=[Image.open(P+f+'.jpg').convert('RGB') for f in L];h=max(int(i.height*w/i.width) for i in I);S=Image.new('RGB',(len(I)*(w+6)-6,h),'white')
    for n,i in enumerate(I):S.paste(i.resize((w,int(i.height*w/i.width)),Image.LANCZOS),(n*(w+6),0))
    S.save(B+name+'.jpg',quality=86);print(name,S.size)
for a in sys.argv[1:]:
    n,l=a.split('=');mk(n,l.split(','))
