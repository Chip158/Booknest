#!/bin/bash
# mk.sh : sources -> ../index.html -> test copy t1, with sizes and syntax
cd /tmp/v21/landmarks4/tests; python3 -I apply.py && bash ../../tools/mk.sh ../index.html t1
node -e "const s=require('fs').readFileSync('../index.html','utf8');require('fs').writeFileSync('c.js',[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n;\n'))";node --check c.js&&echo syntax ok
python3 - <<'P'
import re
for f in ('before','index'):
    s=open('/tmp/v21/landmarks4/%s.html'%f,encoding='utf8').read();t=0
    for m in 'AB':
        a=s.index('// ==== V21 LANDMARKS %s ===='%m);t+=len(s[s.index('\n',a):s.index('// ==== V21 LANDMARKS %s END'%m)].encode())
    print(f,'blocks',t,'file',len(s.encode()))
P
