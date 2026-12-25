#!/bin/bash
# mk.sh N : the whole game with my layer -> /dev/shm/safe/bN, and a counted copy -> /dev/shm/safe/inst
S=/tmp/claude-0/s/506499491324/scratchpad; V=$S/v23; cd $V; O=/dev/shm/safe/b$1; bash with24.sh $O safe=$V/two/safe 2>&1 | grep -v "kit\|people" | tail -4; node $S/v22/join/fix2/break/w/dup.js $O/town.html; node $S/v22/join/fix2/break/w/tdz.js $O/town.html | tail -1
python3 -I $V/two/safe/t/br/inst.py $O/test/index.html /dev/shm/safe/inst/i.html /dev/shm/safe/inst/map.json && mv /dev/shm/safe/inst/i.html /dev/shm/safe/inst/index.html; ls -d /dev/shm/safe/b* | tr '\n' ' '
