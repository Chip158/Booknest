#!/bin/bash
# all hand-in pictures, one browser at a time: before (tests/evb) and after (tests/ev)
cd /tmp/r4/e/tests; S=/tmp/r4/e/shots; SV=/tmp/r4/saves/save14.json
for v in b a; do d=ev; [ $v = b ] && d=evb
 OUT=$S/$v-p timeout 600 node run.js $d 9 2027-01-03 $SV 390 844 s1.js
 OUT=$S/$v-l timeout 600 node run.js $d 9 2027-01-03 $SV 844 390 s1.js
 OUT=$S/$v-d timeout 600 node run.js $d 9 2027-01-03 $SV 1280 760 s1.js
 OUT=$S/$v-cinp CD=24 DSF=1 timeout 600 node run.js $d 20.5 2026-12-26 $SV 390 844 cin.js
 OUT=$S/$v-cinl CD=13 timeout 600 node run.js $d 20.5 2026-12-26 $SV 844 390 cin.js
 OUT=$S/$v-cind CD=13 timeout 600 node run.js $d 20.5 2026-12-26 $SV 1280 760 cin.js
done
