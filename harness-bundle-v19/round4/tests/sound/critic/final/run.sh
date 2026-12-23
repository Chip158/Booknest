set -x
cd /tmp/r4/f/tests/critic
bash /tmp/r4/f/tests/check.sh /tmp/r4/f/index.html
for h in 1 9 15 21; do timeout 300 node /tmp/r4/tools/smoke.js /tmp/r4/f $h /tmp/r4/f/tests/critic/final/smoke-$h.png 2>&1 | tail -2; done
timeout 500 node /tmp/r4/tools/multi.js /tmp/r4/f /tmp/r4/f/tests/critic/final/save- 13:/tmp/r4/saves/save14.json 13:/tmp/r4/saves/save60.json 13:/tmp/r4/saves/save-v18.json
timeout 600 node /tmp/r4/tools/tour.js /tmp/claude-0/s/572950046746/scratchpad/tt/crit /tmp/r4/f/tests/critic/final/tour 390 844 13 /tmp/r4/saves/save14.json
