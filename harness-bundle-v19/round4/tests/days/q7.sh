#!/bin/bash
cd /tmp/r4/d/tests; R=/tmp/r4/d/runs; T=/tmp/r4/tools
timeout 1200 node sim.js $R/c9 $R/c9s8 8 2026-12-12 > $R/c9s8.log 2>&1
for h in 1 9 15 21; do timeout 400 node $T/smoke.js /tmp/r4/d $h /tmp/r4/d/shots/smoke$h.png > $R/smoke$h.txt 2>&1; done
timeout 600 node test-r4.js $R/c9 > $R/test-r4-c9.txt 2>&1
timeout 600 node test-refill.js $R/c9integ > $R/refill-c9integ.txt 2>&1
timeout 600 node test-refill.js $R/c9 > $R/refill-c9.txt 2>&1
timeout 900 node $T/tour.js /tmp/r4/d $R/tour 390 844 15 - > $R/tour.txt 2>&1
for f in diary-week evenings-once-A evenings-once-B; do timeout 300 node htmlshot.js /tmp/r4/d/shots/$f.html /tmp/r4/d/shots/$f.png 1500 > /dev/null 2>&1; done
timeout 600 node shot-replay.js $R/c9 $R/b4f1/day28.save.json 2026-12-16T22:00:00 2026-12-17T12:00:00 /tmp/r4/d/shots/replay-after > $R/shot-replay-after.txt 2>&1
timeout 600 node shot-replay.js $R/b4 $R/b4f1/day28.save.json 2026-12-16T22:00:00 2026-12-17T12:00:00 /tmp/r4/d/shots/replay-before > $R/shot-replay-before.txt 2>&1
echo done > $R/q7.done
