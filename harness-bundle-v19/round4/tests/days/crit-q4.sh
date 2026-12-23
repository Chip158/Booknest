#!/bin/bash
cd /tmp/r4/d/tests; K=/tmp/r4/d/runs/k
while [ ! -f $K/q3.done ]; do sleep 30; done
t(){ s=$(date +%s); "$@"; echo "$(date +%H:%M) $(( $(date +%s)-s ))s $*" >> $K/q.times; }
t timeout 1500 node crit-acct.js $K/fin $K/acct60 30 2026-12-23 4 /tmp/r4/saves/save60.json > $K/acct60.log 2>&1
echo done > $K/q4.done
