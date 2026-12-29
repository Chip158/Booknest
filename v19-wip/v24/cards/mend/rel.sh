#!/bin/bash
# rel.sh : whole build with my five working copies; only when dup, tdz, syntax are right they go into the card folders (the state before: cards/mend/orig)
M=$(cd $(dirname $0);pwd);C=$M/..;N=$C/..;R=$M/rel-$(date -u +%H%M);rm -rf $R;cp -r $M/w $R
bash $N/build.sh /dev/shm/mend/D play=$R/play ghost=$R/ghost across=$R/across grow=$R/grow inside=$R/inside "$@" > $M/rel.log 2>&1;tail -22 $M/rel.log
grep -q "done 1" $M/rel.log && grep -q "^n 4" $M/rel.log && grep -q "syntax 0" $M/rel.log && [ $(ls /dev/shm/mend/D/pack/far-*.js | wc -l) -ge 8 ] || { echo "NOT RELEASED";exit 1; }
cp $R/play/*.js $R/play/edits.py $C/play/
for d in $C/ghost $C/ghost/w;do cp $R/ghost/*.js $R/ghost/edits.py $d/;done;rm -f $C/ghost/w/strip.js
cp $R/across/*.js $R/across/*.py $C/across/;cp $R/across/far/*.js $C/across/far/
D=$C/grow/live-$(date -u +%H%M%S);mkdir $D;cp $R/grow/*.js $R/grow/*.py $D/;cp $R/grow/*.js $R/grow/*.py $C/grow/w/;ln -sfn $D $C/grow/live.new;mv -T $C/grow/live.new $C/grow/live
cp $R/inside/*.js $R/inside/edits.py $C/inside/;cp $R/inside/src/*.js $C/inside/src/;cp $R/inside/far/inside.js $C/inside/far/inside.js;cp $R/inside/far/inside.js $C/inside/far/new.js
echo "released $(basename $R)"
