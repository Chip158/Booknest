#!/bin/bash
# try.sh OUT : the joined build with my newest version, without touching what the others build with
C=/tmp/claude-0/s/506499491324/scratchpad/v24/cards/tales;K=/dev/shm/tales5/card/tales;mkdir -p $K/far;cp $C/edits.py $C/0-page.js $K/;cp $C/far/new.js $K/far/tales.js
bash /tmp/claude-0/s/506499491324/scratchpad/v24/build.sh $1 tales=$K 2>&1 | grep -v "ok$" | tail -${2:-26};rm -rf $1/site $1/town.html
