#!/bin/bash
S=/tmp/claude-0/s/506499491324/scratchpad; V=$S/v23; T=$V/two/safe/t; cd $T/sv; export MY=${D:-$V/j3/test} LIMIT=520000
S14=$S/wt-feat/harness-bundle-v19/round2/tests/feel3/save14.json; B12=$S/look/build-sys/out-base/B12.save.json; B11=$S/look/build-sys/out-base/B11.save.json; LV=$S/v22/join/fix/save/w/lived.json
P=$1
for t in $2; do case $t in
rt18) $T/r.sh $P-rt18 node rt23.js v18 $S14 acct 50;;
rtc4) $T/r.sh $P-rtc4 node rt23.js c4 $S14 acct 50;;
rtb) $T/r.sh $P-rtb node rt23.js v18,c4 $B12 noacct 40;;
rtl) $T/r.sh $P-rtl node rt23.js v18 $LV acct 50;;
dl14) $T/r.sh $P-dl14 node $S/m7/dl2.js $MY $S14;;
dl12) $T/r.sh $P-dl12 node $S/m7/dl2.js $MY $B12;;
dl11) $T/r.sh $P-dl11 node $S/m7/dl2.js $MY $B11;;
two22) $T/r.sh $P-two22 node two22.js;;
two23) $T/r.sh $P-two23 node two23.js;;
tabs18) $T/r.sh $P-tabs18 node tabs18.js acct vis;;
pclate) $T/r.sh $P-pclate node two.js pclate;;
live) $T/r.sh $P-live node two.js live;;
crash) $T/r.sh $P-crash node dead2.js crash;;
un) $T/r.sh $P-un node un.js $MY $S14;;
un23) $T/r.sh $P-un23 node un23.js $MY $S14;;
dmg) $T/r.sh $P-dmg node dmg.js $MY $LV;;
dmg23) $T/r.sh $P-dmg23 node dmg23.js $MY $LV;;
full) $T/r.sh $P-full node full.js r3-b12.json fill 1000;;
deny) $T/r.sh $P-deny node deny.js new;;
big) $T/r.sh $P-big node big.js 1;;
cut) $T/r.sh $P-cut node cut.js r3-14a.json 900,2500,5000,9000,-300,-4000;;
old) $T/r.sh $P-old node old18.js ;;
esac; done; echo "DONE $P $2" >> /dev/shm/safe/log/ALL.txt
