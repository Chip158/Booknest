#!/bin/bash
# wait.sh NAME [seconds]
cd /tmp/claude-0/s/506499491324/scratchpad/v23/two/winter/r3; for i in $(seq 1 ${2:-100});do grep -q ^DONE $1.out 2>/dev/null && break;sleep 1;done;cat $1.out
