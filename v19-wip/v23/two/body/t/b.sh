#!/bin/bash
# b.sh NAME : build with my two folders into /dev/shm/town/NAME
V=/tmp/claude-0/s/506499491324/scratchpad/v23;rm -rf /dev/shm/town/$1;bash $V/with24.sh /dev/shm/town/$1 body=$V/two/body rooms=$V/two/rooms $2 2>&1|grep -vE "^(kit|people|v23|proven)"|tail -8
