#!/bin/bash
# d.sh FILE.js : play script in my kept browser
timeout ${2:-90} curl -s --data-binary @/tmp/claude-0/s/506499491324/scratchpad/v23/audit/play/t2/$1 localhost:9480 || { echo "(still running)"; tail -6 /tmp/claude-0/s/506499491324/scratchpad/v23/audit/play/t2/dm.log; }
