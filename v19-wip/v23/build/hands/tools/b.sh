#!/bin/bash
# b.sh : syntax, joined build to /dev/shm/hands/all ; prints only trouble
cd /tmp/claude-0/s/506499491324/scratchpad/v23/build/hands
for f in src/*.js;do node -e "const fs=require('fs');new Function('return async()=>{'+fs.readFileSync('$f','utf8')+'}')" || exit 1;done
bash ../../with23.sh /dev/shm/hands/all hands=$PWD 2>&1 | grep -v "kit\|people\|proven\|^v23 [a-z]* ok$\|^syntax 0\|^MB raw"
