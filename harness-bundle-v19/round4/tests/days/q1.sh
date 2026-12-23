#!/bin/bash
# baseline queue, one browser at a time
cd /tmp/r4/d/tests; R=/tmp/r4/d/runs
timeout 1800 node sim.js $R/b4 $R/b4f1 34 2026-11-22 > $R/b4f1.log 2>&1
timeout 1800 node sim.js $R/gw $R/gwf1 34 2026-11-22 > $R/gwf1.log 2>&1
timeout 1800 node once.js $R/b4 $R/b4o21 - 2026-11-29 21 > $R/b4o21.log 2>&1
timeout 1800 node sim.js $R/b4 $R/b4v18 15 2026-12-11 4 /tmp/r4/saves/save-v18.json > $R/b4v18.log 2>&1
timeout 1800 node sim.js $R/gw $R/gwf2 34 2026-11-22 > $R/gwf2.log 2>&1
echo done > $R/q1.done
