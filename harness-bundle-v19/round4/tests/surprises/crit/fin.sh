#!/bin/bash
# critic final pictures, one browser at a time: before = base4 (tests/evb), after = final (tests/cev)
cd /tmp/r4/e/tests; F=/tmp/r4/e/tests/crit/fin; SV=/tmp/r4/saves/save14.json
for s in save14 save60 save-v18; do CUT=5000000 timeout 400 node run.js cev 20.5 2026-12-26 /tmp/r4/saves/$s.json 390 844 crit/reel2.js > crit/reel3-$s.raw 2>&1; done
for v in b a; do d=cev; [ $v = b ] && d=evb
 OUT=$F/$v-p timeout 600 node run.js $d 9 2027-01-03 $SV 390 844 crit/look.js > $F/$v-p.log 2>&1
 OUT=$F/$v-l timeout 600 node run.js $d 9 2027-01-03 $SV 844 390 crit/look.js > $F/$v-l.log 2>&1
 OUT=$F/$v-d timeout 600 node run.js $d 9 2027-01-03 $SV 1280 760 crit/look.js > $F/$v-d.log 2>&1
 OUT=$F/$v-cinp CD=24 timeout 600 node run.js $d 20.5 2026-12-26 $SV 390 844 cin.js > $F/$v-cinp.log 2>&1
 OUT=$F/$v-cinl CD=13 timeout 600 node run.js $d 20.5 2026-12-26 $SV 844 390 cin.js > $F/$v-cinl.log 2>&1
 OUT=$F/$v-cind CD=13 timeout 600 node run.js $d 20.5 2026-12-26 $SV 1280 760 cin.js > $F/$v-cind.log 2>&1
 OUT=$F/$v-tv timeout 600 node run.js $d 21.3 2026-12-27 $SV 390 844 tv.js > $F/$v-tv.log 2>&1
done
OUT=$F/a-fill timeout 600 node run.js cev 18.5 2027-01-02 $SV 390 844 crit/fill2.js > $F/a-fill.log 2>&1
timeout 700 node run.js cev 9.5 2027-01-03 $SV 390 844 crit/s3c.js > $F/a-follow.log 2>&1
echo DONE > $F/done
