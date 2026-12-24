#!/bin/bash
cd /tmp/claude-0/s/506499491324/scratchpad/v21/build/gum; node src/paint.js ${1:-2048} w/g.raw && S=${1:-2048} python3 - <<'P'
from PIL import Image
import os
p='/tmp/claude-0/s/506499491324/scratchpad/v21/build/gum/w/';S=int(os.environ['S'])
i=Image.frombytes('RGBA',(S,S//2),open(p+'g.raw','rb').read());bg=Image.new('RGBA',i.size,(40,40,60,255));bg.alpha_composite(i);i=bg.convert('RGB');i.save(p+'g.png');i.crop((300*S//2048,420*S//2048,1100*S//2048,1024*S//2048)).save(p+'gc.png');i.crop((0,0,S,237*S//2048)).save(p+'gs.png')
P
