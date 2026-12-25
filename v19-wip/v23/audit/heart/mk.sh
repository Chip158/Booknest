#!/bin/bash
cd /tmp/claude-0/s/506499491324/scratchpad/v23/audit/heart; cat build/a-corner.js build/b-scenes.js build/c-line.js > block.js; bash ../../mk.sh $PWD/o $PWD/edits.py 2>&1 | grep -E "syntax|MB raw|rror" 
