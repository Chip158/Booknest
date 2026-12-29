#!/bin/bash
# hb.sh NAME [FROM] : a copy of the last full build with this card anew
D=/dev/shm/keep/$1;rm -rf $D;mkdir -p $D;cp -r ${2:-/dev/shm/keep/a}/test $D/test;python3 -I $(dirname $0)/hot.py $D
