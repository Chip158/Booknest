#!/bin/bash
# build.sh OUT : everything joined, with the judge's repaired copies
cd /tmp/claude-0/s/506499491324/scratchpad/v24;C=$PWD/cards;J=$C/judge
bash with25.sh $1 mind=${MIND:-$J/jmind} happen=${HAPPEN:-$J/jhappen} play=${PLAY:-$J/jplay} ghost=$J/jghost across=$C/across grow=$J/jgrow 2>&1 | grep -v "^v23\|^flow\|^kit\|people\|^from\|^$"
node player/dup.js $1/test/index.html|tail -1; node player/tdz.js $1/test/index.html | tail -1
