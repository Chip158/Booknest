#!/bin/bash
# seq.sh PORT NAME.. : one script after the other in the same player
cd $(dirname $0);P=$1;shift;for n in "$@";do rm -f o_$n.txt;done;for n in "$@";do sed "s,^const ST=.*,," com.js $n.js | curl -s --max-time 3000 --data-binary @- http://127.0.0.1:$P/ > o_$n.tmp;mv o_$n.tmp o_$n.txt;done
