#!/bin/bash
cd /tmp/r4/d/tests; K=/tmp/r4/d/runs/k
t(){ s=$(date +%s); "$@"; echo "$(date +%H:%M) $(( $(date +%s)-s ))s $*" >> $K/q.times; }
t timeout 3600 node crit-once.js $K/fin $K/o2 - 2026-11-29 21 > $K/o2.log 2>&1
t timeout 3600 node crit-once.js $K/fin $K/o3 - 2026-11-29 21 > $K/o3.log 2>&1
t timeout 1500 node crit-sim.js $K/fin $K/f34 34 2026-11-22 > $K/f34.log 2>&1
t timeout 900 node crit-sim.js $K/fin $K/finv18b 15 2026-12-11 4 /tmp/r4/saves/save-v18.json > $K/finv18b.log 2>&1
t timeout 900 node crit-sim.js $K/gw $K/gwv18a 15 2026-12-11 4 /tmp/r4/saves/save-v18.json > $K/gwv18a.log 2>&1
t timeout 1500 node crit-sim.js $K/gw $K/gwf34 34 2026-11-22 > $K/gwf34.log 2>&1
echo done > $K/q3.done
