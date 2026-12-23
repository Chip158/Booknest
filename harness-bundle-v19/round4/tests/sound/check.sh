#!/bin/bash
# node --check of every inline script in the given html
python3 -I - "$1" <<'P'
import sys,re,subprocess,os
s=open(sys.argv[1],encoding='utf8').read();bl=re.findall(r'<script>(.*?)</script>',s,re.S);ok=True
for i,b in enumerate(bl):
    f='/tmp/claude-0/s/572950046746/scratchpad/chk%d.js'%i;open(f,'w').write(b);r=subprocess.run(['node','--check',f],capture_output=True,text=True)
    if r.returncode:ok=False;print('block',i,r.stderr[:600])
print('scripts',len(bl),'ok' if ok else 'FAIL')
P
