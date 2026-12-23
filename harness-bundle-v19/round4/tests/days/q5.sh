#!/bin/bash
cd /tmp/r4/d/tests; R=/tmp/r4/d/runs; C=$1
while [ ! -f $R/q4-c6.done ]; do sleep 10; done
timeout 600 node test-r4.js $R/$C > $R/test-r4-$C.txt 2>&1
timeout 1800 node once.js $R/$C $R/${C}o21 - 2026-11-29 21 > $R/${C}o21.log 2>&1
timeout 1800 node once.js $R/$C $R/${C}o21b - 2026-11-29 21 > $R/${C}o21b.log 2>&1
echo done > $R/q5-$C.done
