#!/bin/bash
# node --check of every inline script in the given html
python3 -I - "$1" <<'P'
import sys,re,subprocess
s=open(sys.argv[1],encoding='utf8').read()
L=re.findall(r'<script(?![^>]*src)[^>]*>(.*?)</script>',s,re.S)
for i,b in enumerate(L):
  f='/tmp/r4/e/tests/_chk%d.js'%i;open(f,'w').write(b)
  r=subprocess.run(['node','--check',f],capture_output=True,text=True);print(i,len(b),'OK' if r.returncode==0 else r.stderr[:800])
P
