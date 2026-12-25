#!/bin/bash
# b.sh [OUT] : syntax + joined build
V=/tmp/claude-0/s/506499491324/scratchpad/v23; O=${1:-/dev/shm/winter/b}
for f in $V/two/hands/src/*.js;do node -e "const fs=require('fs');new Function('return async()=>{'+fs.readFileSync('$f','utf8')+'}')" || exit 1;done
bash $V/with24.sh $O hands=$V/two/hands look=$V/two/look 2>&1 | grep -v "kit\|people\|proven\|^v23 [a-z]* ok$\|^syntax 0"
