#!/bin/bash
# four starts in other seasons with the plain harness: errors, FL.err, programs
cd /tmp/claude-0/s/506499491324/scratchpad/v23/audit/heart/w/rig; for a in "2026-10-20 19 s14" "2027-07-20 21.5 b12" "2026-12-24 19.5 s14" "2027-02-10 18.5 new"; do set -- $a; timeout 300 node st.js $1 $2 $3 >> ../log/starts.txt 2>&1; done; echo DONE >> ../log/starts.txt
