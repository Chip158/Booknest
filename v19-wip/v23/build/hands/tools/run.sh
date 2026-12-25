#!/bin/bash
# run.sh NAME : pre.js + NAME.js in the background, output in j/NAME.out
cd /tmp/claude-0/s/506499491324/scratchpad/v23/build/hands; cat j/pre.js j/$1.js > j/_$1.js; nohup tools/rt.sh j/_$1.js 400 > j/$1.out 2>&1 &
