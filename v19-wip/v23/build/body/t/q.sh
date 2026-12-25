#!/bin/bash
# q.sh : a queue of my own, one browser after the other. Lines of f/queue.txt
cd /tmp/claude-0/s/506499491324/scratchpad/v23/build/body; touch f/queue.txt; echo $$ > f/q.pid
while [ -f f/q.pid ]; do L=$(head -1 f/queue.txt); if [ -z "$L" ]; then sleep 3; continue; fi; sed -i 1d f/queue.txt; echo "$(date +%T) $L" >> f/q.log; timeout 900 bash -c "$L"; echo "$(date +%T) done" >> f/q.log; done
