#!/bin/bash
# row.sh OUT.png H files... : pictures side by side at height H
python3 -I - "$@" <<'P'
import sys
from PIL import Image
o,h=sys.argv[1],int(sys.argv[2]);I=[Image.open(f).convert('RGB') for f in sys.argv[3:]];I=[i.resize((round(i.width*h/i.height),h),Image.LANCZOS) for i in I]
s=Image.new('RGB',(sum(i.width+8 for i in I)-8,h),(20,20,20));x=0
for i in I: s.paste(i,(x,0));x+=i.width+8
s.save(o);print(s.size)
P
