#!/bin/bash
# check.sh : the brief's "finished" list for /tmp/v21/homes/index.html (paths of this machine), one browser at a time
H=/tmp/v21/homes/index.html;W=/tmp/v21/homes/tests/chk;mkdir -p $W/tour;rm -rf $W/t;/tmp/v21/tools/mk.sh "$H" $W/t
node -e "const s=require('fs').readFileSync('$H','utf8');require('fs').writeFileSync('$W/c.js',[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(x=>x[1]).join('\n;\n'))";node --check $W/c.js&&echo "syntax ok";echo "__ev in file: $(grep -c __ev "$H")";tail -c 400 "$H"|grep -q 'BOOT.done();'&&echo "BOOT.done last ok"
RUN=9000 timeout 400 node /tmp/v21/tools/multi.js $W/t $W/n 1 9 15 21
timeout 400 node /tmp/v21/tools/saves.js $W/t /tmp/v21/saves/save14.json /tmp/v21/saves/save60.json /tmp/v21/saves/save-v18.json
timeout 300 node /tmp/v21/tools/tour.js $W/t $W/tour 390 844 13 /tmp/v21/saves/save14.json
