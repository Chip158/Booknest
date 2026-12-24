#!/bin/bash
# build index.html from base2.html + src, check syntax, make the test copy t1
set -e;cd /tmp/v21/streets2;python3 src/patch.py;node -e "const s=require('fs').readFileSync('index.html','utf8');require('fs').writeFileSync('/tmp/claude-0/s/572950046746/scratchpad/c-s2.js',[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n;\n'))";node --check /tmp/claude-0/s/572950046746/scratchpad/c-s2.js&&echo syntax ok;/tmp/v21/tools/mk.sh index.html t1
