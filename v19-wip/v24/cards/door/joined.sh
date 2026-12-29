#!/bin/bash
# joined.sh NAME : builds everything that is READY into /dev/shm/door/NAME; if it builds, dup says "done 1" and tdz "n 4", N/JOINED names it
N=/tmp/claude-0/s/506499491324/scratchpad/v24;O=/dev/shm/door/$1;shift
bash $N/build.sh $O "$@" > $O.log 2>&1;tail -22 $O.log
grep -q "^done 1" $O.log&&grep -q "^n 4" $O.log&&[ -f $O/pack/index.html ]&&{ echo $O > $N/JOINED;echo "JOINED $O $(date -u +%H:%M)";}||echo "NOT JOINED"
