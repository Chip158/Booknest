#!/bin/bash
# start.sh DIR SAVE [idle] [QD] : closes my own older browser of this queue, starts a new one and waits until it is ready
cd "$(dirname "$0")"; Q=${4:-q}; mkdir -p $Q; if [ -f w/$Q.pid ] && ps -o args= -p $(cat w/$Q.pid) 2>/dev/null | grep -q d.js; then echo quit > $Q/zzz.txt; for i in $(seq 1 60); do kill -0 $(cat w/$Q.pid) 2>/dev/null && ps -o args= -p $(cat w/$Q.pid) | grep -q d.js || break; sleep .3; done; fi
: > w/$Q.log; QD=$Q setsid nohup node d.js "$1" "$2" "${3:-100}" > w/$Q.out 2>&1 & echo $! > w/${4:-q}.pid; for i in $(seq 1 190); do grep -q "^ready\|^FAIL" w/${4:-q}.log && break; sleep .5; done; cat w/${4:-q}.log
