#!/bin/bash
cd /tmp/r4/d/tests; K=/tmp/r4/d/runs/k
s=$(date +%s); timeout 2400 node crit-once.js $K/fin $K/o1 - 2026-11-29 21 > $K/o1.log 2>&1; echo "o1 $(( $(date +%s)-s ))s" >> $K/q1.times
s=$(date +%s); timeout 2400 node crit-once.js $K/fin $K/o2 - 2026-11-29 21 > $K/o2.log 2>&1; echo "o2 $(( $(date +%s)-s ))s" >> $K/q1.times
echo done > $K/q1.done
