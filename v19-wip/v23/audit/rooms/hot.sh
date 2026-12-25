#!/bin/bash
# hot.sh NAME : (stdin = steps) reload s1/block.js into the running daemon, then the steps
cd /tmp/claude-0/s/506499491324/scratchpad/v23/audit/rooms
{ [ -z "$NOBLK" ] && { echo "!(window.__rl||RLT).on=0;(window.__rl||RLT).tick();(window.__rl||RLT).im.visible=false;1"; cp s1/block.js w/blk.js; echo ";1" >> w/blk.js; echo "@w/blk.js"; }; cat; } > q/.$1.tmp; mv q/.$1.tmp q/$1.txt
