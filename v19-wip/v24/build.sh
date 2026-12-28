#!/bin/bash
# build.sh OUT [key=folder|key=-] : the whole joined game: v23 + every card in N/cards with a file READY (order: door mind ghost play happen grow inside across). About 50 s.
N=/tmp/claude-0/s/506499491324/scratchpad/v24;O=$1;shift
bash $N/with25.sh $O "$@" 2>&1 | grep -v "^v23\|^flow\|^kit\|people\|^from\|^$"
[ -f $O/test/index.html ]||{ echo "BUILD FAILED";exit 1;}
node $N/player/dup.js $O/test/index.html|tail -1;node $N/player/tdz.js $O/test/index.html|tail -1
ls -l $O/pack | awk '{print $5,$9}';echo "first file gzip: $(gzip -9c $O/pack/town-*.js | wc -c) + page $(gzip -9c $O/pack/index.html | wc -c) + three $(gzip -9c $O/pack/three.min.js | wc -c)"
