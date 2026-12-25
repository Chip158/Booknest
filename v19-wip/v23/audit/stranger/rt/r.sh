#!/bin/bash
# r.sh < js : runs in the background, prints the result when it ends or after 100 s says so (then: w.sh)
cd "$(dirname $0)"; cat > job.js; rm -f done.txt; (curl -s -m 1500 --data-binary @job.js http://127.0.0.1:${PORT:-9620}/ > done.tmp; mv done.tmp done.txt) & 
exec ./w.sh
