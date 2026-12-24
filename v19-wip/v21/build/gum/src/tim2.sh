#!/bin/bash
# tri2.sh : triangles per kit call in this job's builders
cd /tmp/claude-0/s/506499491324/scratchpad/v21/build/gum; python3 -I - <<'P'
import os,shutil
p='/tmp/claude-0/s/506499491324/scratchpad/v21/build/gum/'
s=open(p+'index.html',encoding='utf8').read()
s=s.replace("const PB=Batcher(36),","const PB=(()=>{const B=Batcher(36),r=B.raw,S=new Set();B.raw=(k,x,z)=>{const b=r(k,x,z);S.add(b);return b};B.tri=()=>{let o=0;for(const b of S)o+=b.i.length/3;return o};return B})(),",1)
i=s.index("// ==== V21 GUM A ====")
s=s[:i]+"""window.__k={};window.__w='';{let dep=0;for(const k in K){const d=Object.getOwnPropertyDescriptor(K,k);if(!d||typeof d.value!=='function'||!d.writable||['at','sub','lit','glow','jit','dim','mix','col','R','rr','pk','seed','into','part','room','hole','arc'].includes(k))continue;const f=K[k];K[k]=function(){if(K.job!=='gum'||dep)return f.apply(this,arguments);dep=1;const a=performance.now();try{return f.apply(this,arguments)}finally{dep=0;const n=Math.round((performance.now()-a)*100)/100,q=(new Error().stack.split('\\n')[2]||'').replace(/.*:(\\d+):(\\d+)\\)?$/,'$1:$2');const e=window.__k[k+' '+q]||(window.__k[k+' '+q]=[0,0]);e[0]+=n;e[1]++}}}}\n"""+s[i:]
os.makedirs(p+'ti',exist_ok=True);i=s.rfind('\n})();\n</script>');open(p+'ti/index.html','w',encoding='utf8').write(s[:i]+'\nwindow.__ev=x=>eval(x);'+s[i:]);shutil.copy(p+'three.min.js',p+'ti/three.min.js')
P
MOCHA_SLOTS=7 timeout 100 node src/cr.js ti 13 2026-12-22 cr/a/ "ev Object.entries(window.__k).sort((a,b)=>b[1][0]-a[1][0]).slice(0,60).map(q=>q[0]+' '+q[1].join('/')).join('\n')" > cr/tim2.txt
python3 -I - <<'P'
import re
p='/tmp/claude-0/s/506499491324/scratchpad/v21/build/gum/'
L=open(p+'ti/index.html',encoding='utf8').read().split('\n')
for l in open(p+'cr/tim2.txt'):
    m=re.match(r"(?:ev )?(\w+) (\d+):(\d+) (.*)",l.strip())
    if m:
        ln=L[int(m[2])-1] if int(m[2])<=len(L) else ''
        c=int(m[3]);print(m[1],m[4],ln[max(0,c-1):c+90])
P
