#!/bin/bash
cd /tmp/r4/d/tests; K=/tmp/r4/d/runs/k
t(){ s=$(date +%s); "$@"; echo "$(date +%H:%M) $(( $(date +%s)-s ))s $*" >> $K/q7.times; }
t timeout 2400 node crit-once.js $K/fin $K/o8 - 2026-11-29 21 > $K/o8.log 2>&1
t timeout 2400 node crit-once.js $K/fin $K/o9 - 2026-11-29 21 > $K/o9.log 2>&1
echo done > $K/q7.done
