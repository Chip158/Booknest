#!/bin/bash
# puts src/a.js and src/b.js (and src/ed.py line edits) into base2.html -> index.html, then t/
D=/tmp/claude-0/s/506499491324/scratchpad/v21/build/fronts
python3 -I $D/src/join.py && node --check $D/src/a.js && node --check $D/src/b.js && /tmp/claude-0/s/506499491324/scratchpad/v21/mk.sh $D/index.html $D/t
