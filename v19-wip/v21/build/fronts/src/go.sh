#!/bin/bash
# go.sh PREFIX H COLS 'lines of fronts.txt' [hour date] : build, shoot the chosen fronts, one sheet shots/s.png
cd /tmp/claude-0/s/506499491324/scratchpad/v21/build/fronts; export MOCHA_SLOTS=7; src/mk.sh || exit 1; rm -f shots/$1-*.png
W=${W:-760} H=${HH:-700} timeout 110 node src/shots.js t shots/$1- ${5:-13} ${6:-2026-12-22} $(sed -n "$4" src/fronts.txt) $EXTRA | cut -c1-600 && python3 src/sheet.py shots/$1.png $2 $3 shots/$1-*.png
