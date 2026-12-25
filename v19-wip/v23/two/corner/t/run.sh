#!/bin/bash
# run.sh NAME [maxsec] [lab] : sends s/NAME.js to the lab (starts it when needed), waits for END, prints the output
T=/dev/shm/corner/t;B=${3:-a};mkdir -p $T/cmd/$B;P=$(cat $T/cmd/$B/pid 2>/dev/null);[ -n "$P" ]&&kill -0 $P 2>/dev/null||{ rm -f $T/cmd/$B/*.js;(cd $T;nohup node $T/lab.js $B >/dev/null 2>$T/cmd/$B/err &); }
rm -f $T/cmd/$B/$1.out;cp $T/s/$1.js $T/cmd/$B/$1.tmp;mv $T/cmd/$B/$1.tmp $T/cmd/$B/$1.js;for i in $(seq 1 ${2:-100});do sleep 1;grep -q "^END" $T/cmd/$B/$1.out 2>/dev/null&&break;done;cut -c1-900 $T/cmd/$B/$1.out 2>/dev/null
