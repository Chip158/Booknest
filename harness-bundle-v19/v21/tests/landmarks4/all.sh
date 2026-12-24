cd /tmp/v21/landmarks4/tests; rm -f all.done
bash ba.sh summer 13 2027-07-15; bash ba.sh fall 13 2026-10-20; bash ba.sh winter 13 2026-12-22; bash ba.sh spring 13 2027-04-20; bash ba.sh dusk 17 2026-10-20; bash ba.sh night 21 2026-10-20
for q in "fall 13 2026-10-20" "winter 13 2026-12-22" "spring 13 2027-04-20" "summer 13 2027-07-15"; do set -- $q; for b in tj tn; do DIR=$PWD/$b timeout 170 node ar.js p/$b-$1-ar $2 $3 wheel ferry | grep "cam\|errs" | cut -c1-200; done; done
DIR=$PWD/tn timeout 220 node beh4.js
touch all.done
