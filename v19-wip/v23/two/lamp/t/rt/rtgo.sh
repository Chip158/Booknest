#!/bin/bash
# rtgo.sh NAME : runs job-NAME.js in its own real time player, result NAME.txt
cd "$(dirname $0)"; port=$((9700+RANDOM%80)); (node rt.js $port > rt.log 2>&1 & echo $! > rt.pid.$1; sleep 1.5; curl -s -m 2400 --data-binary @job-$1.js http://127.0.0.1:$port/ > $1.tmp; mv $1.tmp $1.txt; kill $(cat rt.pid.$1)) > /dev/null 2>&1 &
