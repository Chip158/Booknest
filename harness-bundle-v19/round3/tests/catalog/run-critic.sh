#!/bin/bash
# critic pass: every builder test again on the final file (no shots), then smoke. One browser at a time.
cd /tmp/r3/c/tests; rm -f critic-tests.done
timeout 1500 node test-pictures.js > out-pictures.txt 2>&1
timeout 900 node test-hints.js > out-hints.txt 2>&1
timeout 600 node test-words.js > out-words.txt 2>&1
timeout 900 node test-access.js 390 844 > out-access-390.txt 2>&1
timeout 900 node test-access.js 844 390 > out-access-844.txt 2>&1
timeout 900 node test-access.js 1280 760 > out-access-1280.txt 2>&1
for s in save60 save14 save-v18; do timeout 600 node test-saves.js /tmp/r3/$s.json; done > out-saves.txt 2>&1
cd /home/user/Booknest/ghost-town/tools/test; for h in 9 15 21 1; do echo "== hour $h"; timeout 600 node smoke.js /tmp/r3/c $h /tmp/r3/c/shots/raw/smoke-$h.png 2>&1 | grep -E "errs|hook"; done > /tmp/r3/c/tests/out-smoke.txt 2>&1
echo done > /tmp/r3/c/tests/critic-tests.done
