#!/bin/bash
# n.sh scenes secs old,new picture-prefix : the sound engine alone, no browser
cd $(dirname $0); export TZ=America/Los_Angeles LD_LIBRARY_PATH=$PWD/lib; timeout ${T:-110} node sc.js $1 $2 $3 2>&1 | grep -v "^ *at " | cut -c1-360
for w in ${3//,/ }; do ../../../../audit/engine/venv/bin/python ../an.py ../snd/n$w $1 ../pic/$4$w.png; done
