#!/bin/bash
# snap.sh NAME: copy index.html to runs/NAME (+ NAMEev with the eval hook, + NAMEinteg with the integrator's two core lines, test only)
R=/tmp/r4/d/runs;N=$1;mkdir -p $R/$N $R/${N}integ;cp /tmp/r4/d/index.html /tmp/r4/d/three.min.js $R/$N/;/tmp/r4/tools/mk.sh $R/$N/index.html $R/${N}ev >/dev/null
python3 -I /tmp/r4/d/tests/integ.py $R/$N/index.html $R/${N}integ/index.html;cp /tmp/r4/d/three.min.js $R/${N}integ/
