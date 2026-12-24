#!/bin/bash
# all4.sh PREFIX hour date [WX] : the 18 fixed cameras, sheet shots/PREFIX.png
cd /tmp/claude-0/s/506499491324/scratchpad/v21/build/fronts; export MOCHA_SLOTS=7; mapfile -t A < src/fronts.txt; rm -f shots/$1-*.png
export WX="$4";W=600 H=600 WT=1500 timeout 118 node src/shots.js ${T:-t} shots/$1- $2 $3 "${A[@]}" | grep "errs\|wx" | cut -c1-160; python3 src/sheet.py shots/$1.png 420 6 shots/$1-*.png
