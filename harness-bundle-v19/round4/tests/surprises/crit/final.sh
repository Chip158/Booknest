cd /tmp/r4/e/tests; F=/tmp/r4/e/tests/crit/final
for h in 1 9 15 21; do timeout 400 node /tmp/r4/tools/smoke.js /tmp/r4/e $h $F/smoke-$h.png > $F/smoke-$h.log 2>&1; done
timeout 900 node /tmp/r4/tools/multi.js /tmp/r4/e $F/multi- 9:/tmp/r4/saves/save14.json 9:/tmp/r4/saves/save60.json 9:/tmp/r4/saves/save-v18.json > $F/multi.log 2>&1
timeout 900 node /tmp/r4/tools/multi.js /tmp/r4/e/tests/evb $F/multib- 9:/tmp/r4/saves/save14.json 9:/tmp/r4/saves/save60.json 9:/tmp/r4/saves/save-v18.json > $F/multib.log 2>&1
timeout 1200 node /tmp/r4/tools/tour.js /tmp/r4/e/tests/cev $F/tour 390 844 9 /tmp/r4/saves/save14.json > $F/tour.log 2>&1
timeout 600 node run.js cev 9 2027-01-03 /tmp/r4/saves/save14.json 390 844 bud.js > $F/bud.log 2>&1
timeout 400 node run.js cev 14 2026-12-15 /tmp/r4/saves/save14.json 390 844 crit/nosnow.js > $F/nosnow.log 2>&1
echo DONE > $F/done
