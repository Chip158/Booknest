#!/bin/bash
D=/tmp/claude-0/s/506499491324/scratchpad/v23/two/winter/r3
if [ "$1" = start ];then cd $D; nohup node dm.js > dm.out 2>&1 & echo $! > $D/dm.pid; sleep 1; exit; fi
cat $D/dpre2.js $D/s1.js $1 > $D/_run.js; timeout ${2:-108} curl -s --data-binary @$D/_run.js localhost:9482 || { echo "(still running)"; tail -5 $D/dm.log; }
