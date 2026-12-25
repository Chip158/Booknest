#!/bin/bash
cd $(dirname $0)/nwa; export TZ=America/Los_Angeles; N=20 SECS=18 STEP=1 LD_LIBRARY_PATH=$PWD/lib timeout 110 node fx.js ../snd/c-year @../tl-year.json 2>&1 | grep -v "^ *at " | cut -c1-200; cd ..; ../../../audit/engine/venv/bin/python st.py snd/c-year/fx; python3 -c "
import json;print(json.load(open('snd/c-year/t.json')))"
