#!/bin/bash
# syn.sh: apply + syntax check + test copy in tests/t1
cd /tmp/v21/landmarks2/tests && python3 -I apply.py || exit 1
node -e "const s=require('fs').readFileSync('../index.html','utf8');require('fs').writeFileSync('c.js',[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n;\n'))" && node --check c.js && echo syntax ok && bash /tmp/v21/tools/mk.sh ../index.html t1
