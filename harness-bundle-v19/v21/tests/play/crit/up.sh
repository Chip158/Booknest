#!/bin/bash
# up.sh HOUR DATE SAVE W H : rebuild test copy and hold one browser
cd /tmp/v21/play/tests/crit; python3 q.py '[{"quit":1}]' 2>/dev/null; sleep 1
bash /tmp/v21/tools/mk.sh ${GAME:-/tmp/v21/play/index.html} ${DIR:-/tmp/v21/play/tests/t}
nohup timeout 5400 node repl.js ${DIR:-/tmp/v21/play/tests/t} "$@" > repl.log 2>&1 &
for i in $(seq 90); do grep -q 'ready\|DEAD' repl.log 2>/dev/null && break; sleep 1; done; cat repl.log
