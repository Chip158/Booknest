#!/bin/bash
# job.sh ID JSON : hands a job to the lab (starts it if needed) and waits up to 105 s for its end
cd /tmp/claude-0/s/506499491324/scratchpad/v23/audit/look/t; export NODE_PATH=$(npm root -g); mkdir -p q; [ -n "$2" ] && echo "$2" > q/$1.json
pgrep -f "node lab.js" >/dev/null || { nohup node lab.js > lab.log 2>&1 & }
for i in $(seq 1 44); do sleep 2; grep -q '^END' q/$1.json.log 2>/dev/null && break; done; cat q/$1.json.log 2>/dev/null; true
