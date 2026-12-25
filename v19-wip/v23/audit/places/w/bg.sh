#!/bin/bash
# bg.sh NAME DIR DATE HOUR VIEWS [dsf w h] : one picture run in the background, log w/NAME.log
cd /tmp/claude-0/s/506499491324/scratchpad/v23/audit/places; n=$1; shift
( timeout 2700 node w/shots.js "$1" pic/$n "${@:2}" > w/$n.log 2>&1 & )
