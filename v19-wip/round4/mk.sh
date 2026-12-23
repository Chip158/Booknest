#!/bin/bash
# mk.sh GAME.html OUTDIR : a test copy with window.__ev(code) that runs code inside the game. Never ship that copy.
python3 -I - "$1" "$2" <<'P'
import sys,os,shutil
s=open(sys.argv[1],encoding='utf8').read();i=s.rfind('\n})();\n</script>');assert i>0
os.makedirs(sys.argv[2],exist_ok=True);open(sys.argv[2]+'/index.html','w',encoding='utf8').write(s[:i]+'\nwindow.__ev=x=>eval(x);'+s[i:])
shutil.copy('/tmp/claude-0/s/506499491324/scratchpad/v20/three.min.js',sys.argv[2]+'/three.min.js')
P
