#!/bin/bash
cd /tmp/r4/d/tests; R=/tmp/r4/d/runs; C=${1:-c1}
timeout 600 node test-refill.js $R/b4 > $R/refill-b4.txt 2>&1
timeout 600 node test-refill.js $R/$C > $R/refill-$C.txt 2>&1
timeout 1800 node once.js $R/$C $R/${C}o21 - 2026-11-29 21 > $R/${C}o21.log 2>&1
timeout 1800 node sim.js $R/$C $R/${C}f1 34 2026-11-22 > $R/${C}f1.log 2>&1
timeout 1800 node sim.js $R/$C $R/${C}v18 15 2026-12-11 4 /tmp/r4/saves/save-v18.json > $R/${C}v18.log 2>&1
echo done > $R/q2-$C.done
