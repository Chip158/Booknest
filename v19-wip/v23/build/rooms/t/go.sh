#!/bin/bash
# go.sh NAME [QD] < commands : puts a job in the queue and waits until it is done (at most 100 s)
cd "$(dirname "$0")"; Q=${2:-q}; cat > $Q/.$1.tmp; rm -f $Q/$1.txt.done; mv $Q/.$1.tmp $Q/$1.txt; for i in $(seq 1 190); do grep -q "^done $1.txt\|^closed\|^FAIL" w/$Q.log && break; sleep .5; done; tail -${3:-12} w/$Q.log | cut -c1-420
