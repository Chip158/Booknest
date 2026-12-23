#!/bin/bash
# node --check of the big inline script of a game file
python3 -I - "$1" <<'P'
import sys,re
s=open(sys.argv[1],encoding='utf8').read()
L=[m for m in re.finditer(r'<script>(.*?)</script>',s,re.S)]
b=max(L,key=lambda m:len(m.group(1)))
open('/tmp/claude-0/s/572950046746/scratchpad/chk.js','w').write(b.group(1))
P
node --check /tmp/claude-0/s/572950046746/scratchpad/chk.js && echo CHECK-OK
