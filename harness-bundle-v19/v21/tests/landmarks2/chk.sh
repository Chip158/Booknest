#!/bin/bash
# chk.sh: what "finished" means, on tests/t1 (one browser at a time)
cd /tmp/v21/landmarks2/tests
echo "__ev in index.html: $(grep -c __ev ../index.html)"; tail -c 300 ../index.html | grep -c 'BOOT.done();'
RUN=9000 timeout 300 node /tmp/v21/tools/multi.js t1 ../shots/chk-n 1 9 15 21
timeout 300 node /tmp/v21/tools/saves.js t1 /tmp/v21/saves/save14.json /tmp/v21/saves/save60.json /tmp/v21/saves/save-v18.json
mkdir -p tour; timeout 300 node tour.js t1 tour 390 844 13 /tmp/v21/saves/save14.json
