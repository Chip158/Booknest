#!/bin/bash
# final set on the final build (c8 = index.html)
cd /tmp/r4/d/tests; R=/tmp/r4/d/runs; C=c8; T=/tmp/r4/tools
timeout 600 node test-r4.js $R/$C > $R/test-r4-$C.txt 2>&1
timeout 1800 node once.js $R/$C $R/${C}o21 - 2026-11-29 21 > $R/${C}o21.log 2>&1
timeout 1800 node once.js $R/$C $R/${C}o21b - 2026-11-29 21 > $R/${C}o21b.log 2>&1
timeout 600 node test-refill.js $R/${C}integ > $R/refill-${C}integ.txt 2>&1
timeout 600 node test-refill.js $R/$C > $R/refill-$C.txt 2>&1
mkdir -p /tmp/r4/d/tests/out
for h in 1 9 15 21; do timeout 400 node $T/smoke.js /tmp/r4/d $h /tmp/r4/d/shots/smoke$h.png > $R/smoke$h.txt 2>&1; done
timeout 1500 node test-saves.js > $R/test-saves.txt 2>&1
mkdir -p $R/tour; timeout 900 node $T/tour.js /tmp/r4/d $R/tour 390 844 15 - > $R/tour.txt 2>&1
timeout 1200 node sim.js $R/$C $R/${C}s8 8 2026-12-12 > $R/${C}s8.log 2>&1
echo done > $R/q6.done
timeout 400 node programs.js $R/b4ev 15 > $R/programs.txt 2>&1
timeout 400 node programs.js $R/c8ev 15 >> $R/programs.txt 2>&1
