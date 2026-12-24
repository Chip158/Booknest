#!/bin/bash
# tim.sh : milliseconds of my builders at the start
cd /tmp/claude-0/s/506499491324/scratchpad/v21/build/gum; python3 -I - <<'P'
import os,shutil
p='/tmp/claude-0/s/506499491324/scratchpad/v21/build/gum/'
s=open(p+'index.html',encoding='utf8').read()
i=s.index("// ==== V21 STAND-INS ==== drawn only")
s=s[:i]+"""{const L=window.__tim={},W=(o,k)=>{const f=o[k];if(!f)return;o[k]=function(){const a=performance.now(),r=f.apply(this,arguments);L[k]=(L[k]||0)+performance.now()-a;return r}};for(const k of ['floor','posters','court','shed','lights'])W(GUM,k);W(V21.build,'gumwall');W(V21.build,'ghostlight')}\n"""+s[i:]
s=s.replace("// ==== V21 GUM A ====","window.__t0=performance.now();\n// ==== V21 GUM A ====",1).replace("// ==== V21 GUM A END ====","window.__tA=performance.now()-window.__t0;\n// ==== V21 GUM A END ====",1).replace("// ==== V21 GUM B ====","window.__t1=performance.now();{const G=K.goods,w=window;}\n// ==== V21 GUM B ====",1).replace("// ==== V21 GUM B END ====","window.__tB=performance.now()-window.__t1;\n// ==== V21 GUM B END ====",1)
s=s.replace("K.goods(g=>{const A=[['jar:jam","const tg=performance.now();K.goods(g=>{const A=[['jar:jam",1).replace("q?y+h*.52:y+.01,-.20,t?{t}:{})}})});","q?y+h*.52:y+.01,-.20,t?{t}:{})}});window.__tg=(window.__tg||0)+performance.now()-tg});",1)
os.makedirs(p+'ti',exist_ok=True);i=s.rfind('\n})();\n</script>');open(p+'ti/index.html','w',encoding='utf8').write(s[:i]+'\nwindow.__ev=x=>eval(x);'+s[i:]);shutil.copy(p+'three.min.js',p+'ti/three.min.js')
P
for i in 1 2 3; do MOCHA_SLOTS=7 timeout 60 node src/cr.js ti 13 2026-12-22 cr/a/ "ev JSON.stringify([window.__tim,'A',window.__tA,'B',window.__tB,'goods',window.__tg])" | head -1; done
