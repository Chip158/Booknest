#!/bin/bash
# mkall.sh OUT : the game with everybody's WORKING folders (READY or not) and my layer; counted copy -> /dev/shm/safe/inst
S=/tmp/claude-0/s/506499491324/scratchpad; V=$S/v23; A=""; for c in look rooms body air hands lamp corner sound year flow; do A="$A $c=$V/two/$c"; done; cd $V; rm -rf $1; bash with24.sh $1 safe=$V/two/safe $A 2>&1 | grep -v "kit\|people" | tail -${2:-6}; node $S/v22/join/fix2/break/w/dup.js $1/town.html; node $S/v22/join/fix2/break/w/tdz.js $1/town.html | tail -1
python3 -I $V/two/safe/t/br/inst.py $1/test/index.html /dev/shm/safe/inst/i.html /dev/shm/safe/inst/map.json && mv /dev/shm/safe/inst/i.html /dev/shm/safe/inst/index.html
