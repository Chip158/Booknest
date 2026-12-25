#!/bin/bash
# run.sh NAME [maxsec]: sends s/NAME.js to the lab (starts it if needed), waits for the end, prints the output
W=/tmp/claude-0/s/506499491324/scratchpad/v23/audit/heart/w; pgrep -f "rig/lab.js" >/dev/null || (cd $W/rig; nohup node $W/rig/lab.js >/dev/null 2>$W/log/lab.err &)
rm -f $W/cmd/$1.out; cp $W/s/$1.js $W/cmd/$1.js; for i in $(seq 1 ${2:-105}); do sleep 1; grep -q "^END" $W/cmd/$1.out 2>/dev/null && break; done; cut -c1-${3:-700} $W/cmd/$1.out 2>/dev/null
