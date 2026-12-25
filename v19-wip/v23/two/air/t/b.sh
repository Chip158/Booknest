#!/bin/bash
# b.sh OUTNAME : joined build into /dev/shm/air/OUTNAME, keeps only what is needed
V=/tmp/claude-0/s/506499491324/scratchpad/v23; O=/dev/shm/air/$1; rm -rf $O; bash $V/with23.sh $O air=$V/build/air 2>&1 | grep -v "ok$\|kit \|people\|proven" ; [ -n "$KEEP" ] || rm -rf $O/site $O/town.html
