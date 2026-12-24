#!/bin/bash
# before (tb) and after (t): the same "Take me there", 1.4 s later
cd /tmp/v21/play/tests
run(){ ID=$3 OUT=/tmp/v21/play/shots/ba-$1-$3-$4.png RAIN=$6 timeout 200 node run.js $2 ba.js $5 $4 >/dev/null 2>&1; }
for d in tb:b t:a; do D=${d%%:*};K=${d##*:}
 run $K $D market 2026-12-22 13
 run $K $D needle 2026-10-20 13
 run $K $D wheel 2027-04-20 13
 run $K $D home 2026-12-22 17
 run $K $D library 2026-12-22 20 1
 run $K $D troll 2026-12-22 13
done
echo BA done
