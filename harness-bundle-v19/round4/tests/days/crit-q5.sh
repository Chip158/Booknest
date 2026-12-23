#!/bin/bash
# critic final queue, one browser at a time, on the frozen final build (runs/k/fin = index.html)
cd /tmp/r4/d/tests; K=/tmp/r4/d/runs/k; T=/tmp/r4/tools
t(){ s=$(date +%s); "$@"; echo "$(date +%H:%M) $(( $(date +%s)-s ))s $*" >> $K/q5.times; }
t timeout 2400 node crit-once.js $K/fin $K/o4 - 2026-11-29 21 > $K/o4.log 2>&1
t timeout 2400 node crit-once.js $K/fin $K/o5 - 2026-11-29 21 > $K/o5.log 2>&1
t timeout 1800 node crit-sim.js $K/fin $K/f34 34 2026-11-22 > $K/f34.log 2>&1
t timeout 900 node crit-sim.js $K/fin $K/finv18b 15 2026-12-11 4 /tmp/r4/saves/save-v18.json > $K/finv18b.log 2>&1
t timeout 900 node crit-sim.js $K/fin $K/finv18c 15 2026-12-11 4 /tmp/r4/saves/save-v18.json > $K/finv18c.log 2>&1
t timeout 900 node crit-sim.js $K/gw $K/gwv18a 15 2026-12-11 4 /tmp/r4/saves/save-v18.json > $K/gwv18a.log 2>&1
t timeout 900 node crit-sim.js $K/gw $K/gwv18b 15 2026-12-11 4 /tmp/r4/saves/save-v18.json > $K/gwv18b.log 2>&1
t timeout 1800 node crit-sim.js $K/gw $K/gwf34 34 2026-11-22 > $K/gwf34.log 2>&1
t timeout 1800 node crit-acct.js $K/fin $K/acct60 30 2026-12-23 4 /tmp/r4/saves/save60.json > $K/acct60.log 2>&1
t timeout 600 node test-r4.js $K/fin > $K/test-r4.txt 2>&1
t timeout 600 node crit-pay.js $K/fin > $K/crit-pay.txt 2>&1
for d in "2026-12-23 19" "2026-12-24 10" "2026-12-26 8"; do set -- $d; t timeout 600 node crit-refill.js $K/integ /tmp/r4/saves/save60.json $1 $2 > $K/refill-integ-$1.txt 2>&1; done
t timeout 600 node crit-refill.js $K/integ /tmp/r4/saves/save14.json 2026-12-24 19 > $K/refill-integ-s14.txt 2>&1
t timeout 600 node crit-refill.js $K/finev /tmp/r4/saves/save60.json 2026-12-24 10 > $K/refill-fin.txt 2>&1
for h in 1 9 15 21; do t timeout 400 node $T/smoke.js /tmp/r4/d $h /tmp/r4/d/shots/smoke$h.png > $K/smoke$h.txt 2>&1; done
t timeout 1500 node test-saves.js > $K/test-saves.txt 2>&1
mkdir -p $K/tour; t timeout 900 node $T/tour.js /tmp/r4/d $K/tour 390 844 15 - > $K/tour.txt 2>&1
t timeout 400 node programs.js $K/b4ev 15 > $K/programs.txt 2>&1
t timeout 400 node programs.js $K/finev 15 >> $K/programs.txt 2>&1
echo done > $K/q5.done
