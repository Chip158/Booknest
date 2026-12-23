#!/bin/bash
# full set on one snapshot: unit checks, refill (plain and with the integrator's two core lines), once a day, three fresh ghosts, the v18 save, the replay
cd /tmp/r4/d/tests; R=/tmp/r4/d/runs; C=$1
timeout 600 node test-r4.js $R/$C > $R/test-r4-$C.txt 2>&1
timeout 600 node test-refill.js $R/$C > $R/refill-$C.txt 2>&1
timeout 600 node test-refill.js $R/${C}integ > $R/refill-${C}integ.txt 2>&1
timeout 600 node test-refill.js $R/b4integ > $R/refill-b4integ.txt 2>&1
timeout 1800 node once.js $R/$C $R/${C}o21 - 2026-11-29 21 > $R/${C}o21.log 2>&1
for i in 1 2 3; do timeout 1800 node sim.js $R/$C $R/${C}f$i 34 2026-11-22 > $R/${C}f$i.log 2>&1; done
timeout 1800 node sim.js $R/$C $R/${C}v18 15 2026-12-11 4 /tmp/r4/saves/save-v18.json > $R/${C}v18.log 2>&1
timeout 600 node test-replay.js $R/${C}ev $R/b4f1/day28.save.json > $R/replay-$C.txt 2>&1
echo done > $R/q4-$C.done
