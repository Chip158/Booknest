#!/bin/bash
# tm.sh : market's finished copy + mine + the new people -> tm/ (test copy, only to look at; never merged from here)
cd /tmp/claude-0/s/506499491324/scratchpad/v21/build/gum; B=../../base2.html; mkdir -p tm
cp ../market/index.html tm/m.html; git merge-file -L market -L base -L gum tm/m.html $B index.html; echo "conflicts $?"
node /tmp/claude-0/s/506499491324/scratchpad/b/char2/swapkit.js --base $PWD/tm/m.html --out $PWD/tm --test --quiet | tail -1; rm -f tm/m.html
