#!/bin/bash
# tri.sh : triangles each part of the job puts into the shared batches
cd /tmp/claude-0/s/506499491324/scratchpad/v21/build/gum; python3 -I - <<'P'
import os,shutil
p='/tmp/claude-0/s/506499491324/scratchpad/v21/build/gum/'
s=open(p+'index.html',encoding='utf8').read()
s=s.replace("const PB=Batcher(36),","const PB=(()=>{const B=Batcher(36),r=B.raw,S=new Set();B.raw=(k,x,z)=>{const b=r(k,x,z);S.add(b);return b};B.tri=()=>{const o={};for(const b of S)o[b.key]=(o[b.key]||0)+b.i.length/3;return o};return B})(),",1)
i=s.index("// ==== V21 STAND-INS ==== drawn only")
s=s[:i]+"""{const L=window.__tri=[],W=(o,k)=>{const f=o[k];if(!f)return;o[k]=function(){const a=PB.tri(),r=f.apply(this,arguments),b=PB.tri(),d={};for(const q in b)if(b[q]-(a[q]||0))d[q]=Math.round(b[q]-(a[q]||0));L.push(k+' '+JSON.stringify(d));return r}};for(const k of ['make','floor','posters','court','shed'])W(GUM,k);W(V21.build,'gumwall');W(V21.build,'ghostlight')}\n"""+s[i:]
os.makedirs(p+'ti',exist_ok=True);i=s.rfind('\n})();\n</script>');open(p+'ti/index.html','w',encoding='utf8').write(s[:i]+'\nwindow.__ev=x=>eval(x);'+s[i:]);shutil.copy(p+'three.min.js',p+'ti/three.min.js')
P
timeout 100 node ../../tools/ev.js ti 13 2026-12-22 "window.__tri.join('  ')+'  gum '+GUM.n+' '+GUM.M.map(m=>m.name+m.geometry.index.count/3)+' ms '+GUM.ms" "wait:3000" "GUM.ms+' '+renderer.info.programs.length" | head -5
