#!/bin/bash
# shots (before/after), saves, smoke - one browser at a time
cd /tmp/r3/c/tests
for f in before.html index.html; do timeout 1200 node shots.js $f 390 844 p; done > out-shots.txt 2>&1
for f in before.html index.html; do timeout 900 node shots.js $f 844 390 l sil,fn,cat-seat,cat-lite,cat-wall; timeout 900 node shots.js $f 1280 760 w sil,fn,cat-seat,cat-lite,cat-wall; done >> out-shots.txt 2>&1
for s in save60 save14 save-v18; do timeout 600 node test-saves.js /tmp/r3/$s.json; done > out-saves.txt 2>&1
cd /home/user/Booknest/ghost-town/tools/test; for h in 9 15 21 1; do echo "== hour $h"; timeout 600 node smoke.js /tmp/r3/c $h /tmp/r3/c/shots/raw/smoke-$h.png 2>&1 | tail -2; done > /tmp/r3/c/tests/out-smoke.txt 2>&1
echo done > /tmp/r3/c/tests/rest.done
