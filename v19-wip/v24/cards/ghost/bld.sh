#!/bin/bash
# builds this card alone into /dev/shm/ghost/a and checks it
cd /tmp/claude-0/s/506499491324/scratchpad/v24; bash with25.sh /dev/shm/ghost/a ghost=$PWD/cards/ghost > /dev/shm/ghost/build.txt 2>&1; tail -1 /dev/shm/ghost/build.txt | cut -c1-200; node player/dup.js /dev/shm/ghost/a/test/index.html | tail -3; node player/tdz.js /dev/shm/ghost/a/test/index.html | tail -1
