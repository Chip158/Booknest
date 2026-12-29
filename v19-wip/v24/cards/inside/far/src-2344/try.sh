#!/bin/bash
# try.sh OUT : the joined build with my newest version, without touching what the others build with
C=/tmp/claude-0/s/506499491324/scratchpad/v24/cards/inside;K=/dev/shm/inside/card/inside;rm -rf /dev/shm/inside/card;mkdir -p $K/far;cp $C/edits.py $C/0-page.js $K/;cp $C/far/new.js $K/far/inside.js
bash /tmp/claude-0/s/506499491324/scratchpad/v24/build.sh $1 inside=$K 2>&1 | grep -v "^far [^i]\|ok$" | tail -${2:-16}
