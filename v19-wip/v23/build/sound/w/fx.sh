#!/bin/bash
# fx.sh OUT STEP names : sounds of all cards alone, measured
cd $(dirname $0)/nwa; export TZ=America/Los_Angeles LD_LIBRARY_PATH=$PWD/lib; STEP=$2 timeout ${T:-110} node fx.js ../snd/$1 $3 2>&1 | grep -v "^ *at "|cut -c1-300; cd ..; ../../../audit/engine/venv/bin/python fxm.py snd/$1 $2 $3
