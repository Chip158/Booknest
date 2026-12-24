#!/bin/bash
# final.sh : all final checks, one browser at a time
cd /tmp/v21/streets4;tests/chk.sh
for d in 2026-10-20 2027-04-20 2027-07-20;do echo "== trees $d $(timeout 300 node /tmp/v21/tools/cmp.js t0 t1 $d 2>&1 | grep '^trees')";done
echo "== joined smoke";RUN=9000 timeout 400 node /tmp/v21/tools/multi.js /tmp/v21/streets4/town1 tests/chk/j 1 9 15 21 2>&1
echo "== joined saves";timeout 300 node /tmp/v21/tools/saves.js /tmp/v21/streets4/town1 /tmp/v21/saves/save14.json /tmp/v21/saves/save60.json /tmp/v21/saves/save-v18.json 2>&1 | cut -c1-400
echo "== base saves";timeout 300 node /tmp/v21/tools/saves.js /tmp/v21/streets4/town0 /tmp/v21/saves/save60.json /tmp/v21/saves/save-v18.json 2>&1 | cut -c1-400
for d in 2026-12-22 2027-04-20 2027-07-20;do echo "sgn $d $(timeout 100 node tests/ev.js town1 13 $d 'JSON.stringify(SGN.full)' | tr '\n' ' ')";done
for d in 2026-10-20 2026-12-22 2027-04-20 2027-07-20;do for t in town0 town1;do tests/bud.sh $t $d;done;done
echo ALLDONE
