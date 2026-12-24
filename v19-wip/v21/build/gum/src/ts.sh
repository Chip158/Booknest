#!/bin/bash
# ts.sh : test copy with the new people in it -> ts/ (never put that into index.html)
S=/tmp/claude-0/s/506499491324/scratchpad;cd $S/v21/build/gum;node $S/b/char2/swapkit.js --base $PWD/index.html --out $PWD/ts --test --quiet 2>&1|tail -1
