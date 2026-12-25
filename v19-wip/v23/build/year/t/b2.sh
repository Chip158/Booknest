#!/bin/bash
# b.sh OUT : the joined game with my card
cd /tmp/claude-0/s/506499491324/scratchpad/v23;bash with23.sh $1 lamp=$PWD/build/lamp air=$PWD/build/air sound=$PWD/build/sound year=$PWD/build/year 2>&1 | grep -v "^people\|kit \|proven"
