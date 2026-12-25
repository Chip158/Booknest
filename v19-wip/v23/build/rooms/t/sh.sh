#!/bin/bash
# sh.sh OUT cols width name... : a sheet of pictures from /dev/shm/rooms/p
o=$1;c=$2;w=$3;shift 3;cd /dev/shm/rooms/p;f=();for n in "$@";do f+=("$n.png");done;python3 /tmp/claude-0/s/506499491324/scratchpad/v23/build/rooms/t/sheet.py $o $c $w "${f[@]}"
