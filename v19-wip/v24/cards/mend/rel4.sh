#!/bin/bash
# rel4.sh : whole build with my eleven working copies (w4); only when dup, tdz, syntax are right they go into the card folders (the state of 11:55: cards/mend/orig4)
M=/tmp/claude-0/s/506499491324/scratchpad/v24/cards/mend;C=$M/..;N=$C/..;T=$(date -u +%H%M);R=$M/rel4-$T;[ -n "$ONLY" ]&&R=$ONLY;if [ -z "$ONLY" ];then rm -rf $R;cp -r $M/w4 $R;O=${OUT:-/dev/shm/mend/F};rm -rf $O;mkdir -p /dev/shm/mend
bash $R/inside/src/mk.sh >/dev/null&&cp $R/inside/far/new.js $R/inside/far/inside.js;bash $R/next/src/mk.sh >/dev/null&&cp $R/next/far/new.js $R/next/far/next.js;bash $R/happen/src/mk.sh .. >/dev/null
bash $N/build.sh $O mind=$R/mind play=$R/play ghost=$R/ghost across=$R/across grow=$R/grow inside=$R/inside next=$R/next keep=$R/keep ears=$R/ears happen=$R/happen phone=$R/phone "$@" > $M/rel4.log 2>&1;tail -24 $M/rel4.log
grep -q "done 1" $M/rel4.log && grep -q "^n 4" $M/rel4.log && grep -q "syntax 0" $M/rel4.log && [ $(ls $O/pack/far-*.js | wc -l) -ge 12 ] || { echo "NOT RELEASED";exit 1; }
fi
[ "$DRY" = 1 ] && { echo "dry, not released: $R";exit 0; }
cp $R/mind/{mind.js,end.js,edits.py} $C/mind/;cp $R/play/*.js $R/play/edits.py $C/play/
for d in $C/ghost $C/ghost/w;do cp $R/ghost/*.js $R/ghost/edits.py $d/;done;rm -f $C/ghost/w/strip.js
cp $R/across/*.js $R/across/*.py $C/across/;cp $R/across/far/*.js $C/across/far/
D=$C/grow/live-$(date -u +%H%M%S);mkdir $D;cp $R/grow/*.js $R/grow/*.py $D/;cp $R/grow/*.js $R/grow/*.py $C/grow/w/;ln -sfn $D $C/grow/live.new;mv -T $C/grow/live.new $C/grow/live
cp $R/inside/*.js $R/inside/edits.py $C/inside/;cp $R/inside/src/*.js $C/inside/src/;cp $R/inside/far/inside.js $C/inside/far/inside.js;cp $R/inside/far/inside.js $C/inside/far/new.js
cp $R/next/*.js $R/next/edits.py $C/next/;cp $R/next/src/*.js $C/next/src/;cp $R/next/far/next.js $C/next/far/next.js;cp $R/next/far/next.js $C/next/far/new.js
cp $R/keep/1-page.js $R/keep/edits.py $C/keep/;cp $R/keep/far/*.js $C/keep/far/;cp $R/ears/1-ears.js $R/ears/edits.py $C/ears/;cp $R/ears/far/*.js $C/ears/far/
cp $R/happen/{happen.js,new.js,small.js,edits.py} $C/happen/;cp $R/happen/src/* $C/happen/src/;cp $R/happen/far/{big.js,new.js} $C/happen/far/;cp $R/phone/phone.js $R/phone/edits.py $C/phone/
echo "released $R"
