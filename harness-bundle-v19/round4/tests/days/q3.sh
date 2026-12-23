#!/bin/bash
cd /tmp/r4/d/tests; R=/tmp/r4/d/runs; C=${1:-c2}
while [ ! -f $R/q2-c1.done ]; do sleep 10; done
timeout 600 node test-replay.js $R/b4ev $R/b4f1/day28.save.json > $R/replay-b4.txt 2>&1
timeout 600 node test-replay.js $R/${C}ev $R/b4f1/day28.save.json > $R/replay-$C.txt 2>&1
timeout 1800 node once.js $R/$C $R/${C}o21 - 2026-11-29 21 > $R/${C}o21.log 2>&1
for i in 1 2 3; do timeout 1800 node sim.js $R/$C $R/${C}f$i 34 2026-11-22 > $R/${C}f$i.log 2>&1; done
timeout 1800 node sim.js $R/$C $R/${C}v18 15 2026-12-11 4 /tmp/r4/saves/save-v18.json > $R/${C}v18.log 2>&1
echo done > $R/q3-$C.done
