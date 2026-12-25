#!/bin/bash
# build.sh NAME : my sample -> NAME/{test,site,pack}
H=/tmp/claude-0/s/506499491324/scratchpad/v23/audit/look; rm -rf $H/$1; bash $H/../../mk.sh $H/$1 $H/edits.py 2>&1 | grep -E "syntax|MB raw|NOT ONCE|Error" | cut -c1-300
