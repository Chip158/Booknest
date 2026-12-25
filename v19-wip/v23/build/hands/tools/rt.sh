#!/bin/bash
# rt.sh start | rt.sh FILE.js [timeout] : my real-time player on port 9470
D=/tmp/claude-0/s/506499491324/scratchpad/v23/build/hands/rt
if [ "$1" = start ];then cd $D; nohup node rt.js 9470 > rt.log 2>&1 & sleep 1; cat $D/rt.log; exit; fi
timeout ${2:-105} curl -s --data-binary @$1 localhost:9470 || { echo "(still running)"; tail -5 $D/run.log; }
