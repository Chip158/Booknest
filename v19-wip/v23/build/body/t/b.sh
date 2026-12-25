#!/bin/bash
# b.sh OUT : joined game quietly
cd /tmp/claude-0/s/506499491324/scratchpad/v23/build/body; bash ../../with23.sh $PWD/$1 body=$PWD 2>&1 | grep -i "not once\|syntax\|error\|proven" 
