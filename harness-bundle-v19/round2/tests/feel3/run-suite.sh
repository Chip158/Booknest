#!/bin/bash
# the whole FEEL-3 suite, one browser at a time. Output: /tmp/r2/feel/tests/out-suite.txt
cd /tmp/r2/feel/tests; S=/tmp/r2/feel/save14.json
{
echo "== contrast day one";timeout 900 node test-contrast.js index.html -
echo "== contrast two-week";timeout 900 node test-contrast.js index.html $S
echo "== map 390 day one";timeout 900 node test-map.js index.html - 15 390 844
echo "== map 390 two-week";timeout 900 node test-map.js index.html $S 15 390 844
echo "== map 844 day one";timeout 900 node test-map.js index.html - 15 844 390
echo "== map 844 two-week";timeout 900 node test-map.js index.html $S 15 844 390
echo "== map 1280 day one";timeout 900 node test-map.js index.html - 15 1280 760
echo "== map 1280 two-week";timeout 900 node test-map.js index.html $S 15 1280 760
echo "== moving day";timeout 900 node test-moving.js index.html -
echo "== words two-week";timeout 900 node test-words.js index.html $S
echo "== words day one";timeout 900 node test-words.js index.html -
echo "== tabs two-week";timeout 900 node test-tabs.js index.html $S
echo "== tabs day one";timeout 900 node test-tabs.js index.html -
echo "== tabs 1280";timeout 900 node test-tabs.js index.html $S 15 1280 760
echo "== small two-week";timeout 900 node test-small.js index.html $S
echo "== budget";timeout 1500 node test-budget.js
echo "== saves";timeout 900 node test-saves.js /tmp/r2/save60.json;timeout 900 node test-saves.js /tmp/r2/save-v18.json
for h in 9 15 21 1; do echo "== smoke $h";(cd /home/user/Booknest/ghost-town/tools/test && timeout 900 node smoke.js /tmp/r2/feel $h /tmp/r2/feel/shots/smoke-$h.png 2>&1 | tail -2); done
} 2>&1 | grep -v "^  chips {" > out-suite.txt
echo SUITE DONE >> out-suite.txt
