#!/bin/bash
# run.sh PORT : (re)start the player
cd $(dirname $0);P=${1:-9641};[ -f e$P.pid ]&&kill $(cat e$P.pid) 2>/dev/null;sleep .4;IDLE=${IDLE:-100} nohup node e.js $P > e$P.log 2>&1 & echo $! > $(dirname $0)/e$P.pid;sleep 1;cat $(dirname $0)/e$P.log
