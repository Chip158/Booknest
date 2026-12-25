#!/bin/bash
# b2.sh NAME : joined build of round two into /dev/shm/air/NAME, keeps test (and pack with KEEP=1)
V=/tmp/claude-0/s/506499491324/scratchpad/v23; O=/dev/shm/air/$1; rm -rf $O; bash $V/with24.sh $O air=$V/two/air 2>&1 | grep -v " ok$\|kit \|people\|proven" ; [ -n "$KEEP" ] || rm -rf $O/site $O/pack; node $V/../v22/join/fix2/break/w/dup.js $O/test/index.html
