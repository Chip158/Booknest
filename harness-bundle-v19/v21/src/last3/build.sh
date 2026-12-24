#!/bin/bash
set -e;cd /tmp/v21/last3;python3 src/build.py;C=/tmp/claude-0/s/572950046746/scratchpad/c-l3.js;node -e "const s=require('fs').readFileSync('index.html','utf8');require('fs').writeFileSync('$C',[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n;\n'))";node --check $C&&echo syntax ok;bash /tmp/v21/tools/mk.sh index.html t1
