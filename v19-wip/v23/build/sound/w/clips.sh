#!/bin/bash
cd $(dirname $0)/nwa; export TZ=America/Los_Angeles
for q in snow:6 ball:3 reel:2 lamp:5; do k=${q%%:*}; N=${q##*:} SECS=17 LD_LIBRARY_PATH=$PWD/lib timeout 110 node fx.js ../snd/c-$k @../tl-$k.json 2>&1 | grep -v "^ *at " | cut -c1-200; done
