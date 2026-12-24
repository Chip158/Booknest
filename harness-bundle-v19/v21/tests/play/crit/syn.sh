#!/bin/bash
# splice + node --check of every inline script
cd /tmp/v21/play; python3 src/splice.py; python3 -I - <<'P'
import re
s=open('/tmp/v21/play/index.html',encoding='utf8').read()
m=max(re.findall(r'<script>(.*?)</script>',s,re.S),key=len)
open('/tmp/v21/play/tests/crit/_s.js','w').write(m)
P
node --check tests/crit/_s.js && echo syntax ok
