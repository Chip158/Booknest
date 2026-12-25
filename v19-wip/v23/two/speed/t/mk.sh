#!/bin/bash
# mk.sh NAME : builds /dev/shm/speed/NAME with my folder, and NAMEi = the same with a diary of the start
V=/tmp/claude-0/s/506499491324/scratchpad/v23; bash $V/with24.sh /dev/shm/speed/$1 speed=$V/two/speed 2>&1 | grep -v "^v23\|^kit\|^people\|^proven"; python3 -I $V/two/speed/t/inst2.py /dev/shm/speed/$1/test /dev/shm/speed/$1i
