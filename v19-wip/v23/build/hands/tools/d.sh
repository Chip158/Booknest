#!/bin/bash
# d.sh start | d.sh FILE.js [timeout] : stepped player on port 9481 (real touches, clock by hand)
D=/tmp/claude-0/s/506499491324/scratchpad/v23/build/hands/dm
if [ "$1" = start ];then cd $D; nohup node dm.js > dm.out 2>&1 & sleep 1; exit; fi
timeout ${2:-105} curl -s --data-binary @$1 localhost:9481 || { echo "(still running)"; tail -5 $D/dm.log; }
