#!/bin/bash
# last.sh : all final checks, one browser at a time
cd /tmp/v21/streets4; tests/chk.sh
echo "== trees in spring"; timeout 300 node /tmp/v21/tools/cmp.js t0 t1 2027-04-20 | cut -c1-300
for d in 2026-10-20 2027-04-20; do for i in 1 2; do for t in town0 town1; do echo "$t $d $(timeout 200 node tests/meas.js $t 13 $d)"; done; done; done
echo ALLDONE
