#!/bin/bash
cd /tmp/r4/d/tests; K=/tmp/r4/d/runs/k
for r in o2 o3; do s=$(date +%s); timeout 3600 node crit-once.js $K/fin $K/$r - 2026-11-29 21 > $K/$r.log 2>&1; echo "$r $(( $(date +%s)-s ))s" >> $K/q.times; done
echo done > $K/q2.done
