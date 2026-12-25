#!/bin/bash
# q.sh NAME < js : puts a job in the line, result in q_NAME.txt
cd "$(dirname $0)"; cat > q_$1.js; rm -f q_$1.txt; (curl -s -m 5000 --data-binary @q_$1.js http://127.0.0.1:9620/ > q_$1.tmp; mv q_$1.tmp q_$1.txt) >/dev/null 2>&1 &
