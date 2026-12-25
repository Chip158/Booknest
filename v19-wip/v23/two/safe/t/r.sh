#!/bin/bash
# r.sh NAME cmd... : one test with its log
n=$1;shift;L=/dev/shm/safe/log;echo "== $n $(date -u +%H:%M:%S)">>$L/ALL.txt;timeout ${TL:-560} "$@" >$L/$n.txt 2>&1;echo "$n rc $? pass $(grep -c '^PASS' $L/$n.txt) fail $(grep -c '^FAIL' $L/$n.txt) $(date -u +%H:%M:%S)">>$L/ALL.txt
