#!/bin/bash
# go.sh NAME < js : sends the job in the background, result in NAME.txt
cd "$(dirname $0)"; cat > job-$1.js; rm -f $1.txt; (curl -s -m 1500 --data-binary @job-$1.js http://127.0.0.1:9780/ > $1.tmp; mv $1.tmp $1.txt) > /dev/null 2>&1 &
