#!/bin/bash
# ball.sh NAME : like b.sh, but with everybody's folder of the second round, READY or not
V=/tmp/claude-0/s/506499491324/scratchpad/v23;T=$V/two;rm -rf /dev/shm/town/$1;bash $V/with24.sh /dev/shm/town/$1 body=/dev/shm/town/w/body rooms=/dev/shm/town/w/rooms look=$T/look air=$T/air hands=$T/hands sound=$T/sound flow=$T/flow $([ -f $T/safe/edits.py ]&&echo safe=$T/safe) 2>&1|grep -vE "^(kit|people|v23|proven)"|tail -8;rm -rf /dev/shm/town/$1/pack /dev/shm/town/$1/site
