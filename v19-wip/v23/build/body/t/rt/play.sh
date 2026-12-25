#!/bin/bash
# play.sh DIR : one evening by touch, real time
cd /tmp/claude-0/s/506499491324/scratchpad/v23/build/body/t/rt; node rt.js 9571 > rt.log 2>&1 & P=$!; sleep 2
sed "s#@DIR#$1#" play1.js | curl -s --noproxy '*' --max-time 700 --data-binary @- http://127.0.0.1:9571/ ; kill $P
