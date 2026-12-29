#!/bin/bash
# rel.sh : takes the working copy w/ to the others: copy, whole build with it, only when dup and tdz are right the link "live" turns to it
C=$(cd $(dirname $0);pwd);N=$C/../..;D=$C/live-$(date -u +%H%M%S);mkdir $D;cp $C/w/*.js $C/w/*.py $D/;rm -f $D/all.js
bash $N/build.sh /dev/shm/grow/rel grow=$D > /dev/shm/grow/rel.log 2>&1;tail -15 /dev/shm/grow/rel.log
grep -q "done 1" /dev/shm/grow/rel.log && grep -q "n 4" /dev/shm/grow/rel.log && ls /dev/shm/grow/rel/pack/far-grow-*.js >/dev/null 2>&1 || { echo "NOT RELEASED";exit 1; }
ln -sfn $D $C/live.new;mv -T $C/live.new $C/live;echo "released $(readlink $C/live)"
