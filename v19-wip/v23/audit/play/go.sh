#!/bin/bash
# go.sh : build; prints only trouble
P=/tmp/claude-0/s/506499491324/scratchpad/v23/audit/play; bash $P/../../mk.sh $P/t $P/edits.py 2>&1 | grep -v "kit\|people\|proven"
