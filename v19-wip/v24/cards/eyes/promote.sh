#!/bin/bash
# copies the tested working state w/ to the place the joined build reads, and keeps it as last-good
C=/tmp/claude-0/s/506499491324/scratchpad/v24/cards/eyes
for d in $C $C/last-good; do mkdir -p $d/far; cp $C/w/far/*.js $d/far/; cp $C/w/hat.js $C/w/flake.js $d/; sed "s#'w/far/#'far/#g" $C/w/edits.py > $d/edits.py; done; ls $C/far $C/last-good
