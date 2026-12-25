#!/bin/bash
cd /tmp/claude-0/s/506499491324/scratchpad/v23/build/hands; for f in r0 r4 r5 x;do cat j/pre.js j/$f.js > j/_$f.js;echo "== $f";timeout 400 curl -s --data-binary @j/_$f.js localhost:9470;done
