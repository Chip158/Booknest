cd /tmp/v21/landmarks4/tests; T=/tmp/v21/tools; S=/tmp/v21/saves; mkdir -p tour; rm -f fin.done
for h in 1 9 15 21; do timeout 150 node $T/smoke.js $PWD/tn $h p/smoke$h.png 2>&1 | grep errs | sed "s/^/smoke $h /"; done
timeout 300 node $T/saves.js $PWD/tn $S/save14.json $S/save60.json $S/save-v18.json 2>&1
timeout 400 node $T/tour.js $PWD/tn tour 390 844 13 $S/save14.json 2>&1 | tail -4
for r in 1 2; do for q in "13 2026-12-22" "13 2026-10-20"; do for b in tj tn; do echo "meas $b $q"; timeout 150 node meas.js $PWD/$b $q; done; done; done
for q in "13 2027-04-20" "21 2026-12-22"; do for b in tj tn; do echo "meas $b $q"; timeout 150 node meas.js $PWD/$b $q; done; done
timeout 700 node $T/cpu.js 5 $PWD/tj $PWD/tn
touch fin.done
