# share of the picture that is flat: 12x12 css-pixel blocks whose brightness varies less than 4 of 255; and sky share (upper blue blocks) ; per file or mean over a glob
import sys,numpy as np
from PIL import Image
R=[]
for f in sys.argv[1:]:
    a=np.asarray(Image.open(f).convert('L').resize((390,844),Image.LANCZOS),float);b=a[:840,:384].reshape(70,12,32,12).transpose(0,2,1,3).reshape(70,32,144);s=b.std(2)<4;R.append((s.mean()*100,s[:35].mean()*100,s[35:].mean()*100))
r=np.array(R);print(len(R),'pictures: flat %.0f%% (upper half %.0f%%, lower half %.0f%%)'%tuple(r.mean(0)))
