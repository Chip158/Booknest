#!/bin/bash
cd /tmp/v21/streets/tests
echo "== trees (cmp t0 t1)";timeout 300 node /tmp/v21/tools/cmp.js /tmp/v21/streets/t0 /tmp/v21/streets/t1 2>&1 | cut -c1-600
echo "== smoke";RUN=9000 timeout 400 node /tmp/v21/tools/multi.js /tmp/v21/streets/t1 chk/n 1 9 15 21 2>&1
echo "== saves";timeout 300 node /tmp/v21/tools/saves.js /tmp/v21/streets/t1 /tmp/v21/saves/save14.json /tmp/v21/saves/save60.json /tmp/v21/saves/save-v18.json 2>&1 | cut -c1-500
echo "== tour";timeout 400 node /tmp/v21/tools/tour.js /tmp/v21/streets/t1 chk/tour 390 844 13 /tmp/v21/saves/save14.json 2>&1 | tail -15
