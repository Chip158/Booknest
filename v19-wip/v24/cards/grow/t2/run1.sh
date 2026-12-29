#!/bin/bash
# run.sh PORT NAME [file] : com1.js + file, output o_NAME.txt ; waits at most 110 s, then says WAIT (look again with w.sh NAME)
cd $(dirname $0);rm -f o_$2.txt;(sed "s,^const ST=.*,," com1.js ${3:-$2.js} | curl -s --max-time 3000 --data-binary @- http://127.0.0.1:$1/ > o_$2.tmp;mv o_$2.tmp o_$2.txt) >/dev/null 2>&1 &
exec bash ./w.sh $2
