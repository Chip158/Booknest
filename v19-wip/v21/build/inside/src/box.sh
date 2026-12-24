#!/bin/bash
# box.sh : measures every piece of INFILL in the running game and writes a9.js (run after changing INFILL)
cd "$(dirname "$0")" && python3 build.py || exit 1
cd ../w; DIR=$PWD/t timeout 100 node shot.js 13 390 844 $PWD/a/z- js:@box.js | grep '^BOX' | sed 's/^BOX/const INBOX=/;s/$/;/' > a9.tmp
[ -s a9.tmp ] && cp a9.tmp ../src/a9.js; cd ../src && python3 build.py
