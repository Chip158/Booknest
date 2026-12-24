for t in "town0 B" "town1 A"; do set -- $t; tests/ba.sh $1 shots/w/$2-; tests/snow.sh $1 shots/w/$2; done
tests/chk.sh
for q in "town0 2026-12-22" "town1 2026-12-22" "town0 2026-10-20" "town1 2026-10-20"; do echo "$q $(timeout 170 node tests/meas.js ${q% *} 13 ${q#* })"; done
for t in town0 town1; do timeout 90 node tests/ev.js $t 13 2026-10-20 @tests/exact.js wait:1500 "window.__cnt()" > tests/exact-$t.txt; echo "$t exact $(sed -n 2p tests/exact-$t.txt | cut -c1-14)"; done; echo ALLDONE
