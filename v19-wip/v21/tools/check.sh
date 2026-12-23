#!/bin/bash
# check.sh YOUR.html : what "finished" means: script syntax, no __ev, smoke at 1 9 15 21, three saves, tour on a phone. About 4 minutes, one browser at a time
H=$(realpath "$1");S=/tmp/claude-0/s/506499491324/scratchpad;W=$(dirname "$H")/chk;mkdir -p $W/t $W/tour;$S/v21/mk.sh "$H" $W/t
node -e "const s=require('fs').readFileSync('$H','utf8');require('fs').writeFileSync('$W/c.js',[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n;\n'))";node --check $W/c.js&&echo "syntax ok";echo "__ev in file: $(grep -c __ev "$H")";tail -c 400 "$H"|grep -q 'BOOT.done();'||grep -n 'BOOT.done();' "$H"|tail -1
RUN=9000 timeout 170 node $S/v21/multi.js $W/t $W/n 1 9 15 21
timeout 170 node $S/v21/tools/saves.js $W/t $S/wt-feat/harness-bundle-v19/round2/tests/feel3/save14.json $S/look/build-sys/out-base/B12.save.json $S/look/build-sys/atk/out-a/B12.save.json
timeout 200 node $S/v21/tour.js $W/t $W/tour 390 844 13 $S/wt-feat/harness-bundle-v19/round2/tests/feel3/save14.json
