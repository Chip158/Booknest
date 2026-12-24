# basheet.py : BA-gum.png out of pics/BA-b-* (before) and pics/BA-a-* (after)
from PIL import Image
P='/tmp/claude-0/s/506499491324/scratchpad/v21/build/gum/'
n=['1arch','1close','2east','3west','4walk','5prom'];g=10
s=Image.new('RGB',(g+6*(390+g),g+2*(844+g)),(246,236,214))
for r,k in enumerate('ba'):
    for i,x in enumerate(n): s.paste(Image.open(P+'pics/BA-%s-%s.png'%(k,x)).convert('RGB').resize((390,844)),(g+i*(390+g),g+r*(844+g)))
s.save(P+'BA-gum.png');print(s.size)
