#!/bin/bash
# run.sh PORT : (re)start the player
cd $(dirname $0);P=${1:-9641};[ -f d$P.pid ]&&kill $(cat d$P.pid) 2>/dev/null;sleep .4;IDLE=${IDLE:-100} nohup node d.js $P > d$P.log 2>&1 & echo $! > $(dirname $0)/d$P.pid;sleep 1;cat $(dirname $0)/d$P.log
