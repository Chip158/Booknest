#!/bin/bash
# hotq.sh SAVE NAME [lines] < job : starts the browser if needed, runs the job
cd "$(dirname "$0")"; al(){ ! tail -1 w/q.log | grep -q "^closed\|^FAIL" && ps -o args= -p "$(cat w/q.pid 2>/dev/null)" 2>/dev/null | grep -q "d.js"; }
al && [ "$(cat w/q.sv 2>/dev/null)" = "$1" ] || { ./start.sh ${DIR:-/dev/shm/rooms/j5/test} $1 ${IDLE:-110} >/dev/null; echo $1 > w/q.sv; }; ./go.sh $2 q ${3:-10}
