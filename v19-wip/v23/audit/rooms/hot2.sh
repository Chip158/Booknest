#!/bin/bash
cd /tmp/claude-0/s/506499491324/scratchpad/v23/audit/rooms
{ echo "!(window.__rl||RLT).on=0;(window.__rl||RLT).tick();(window.__rl||RLT).im.visible=false;window.__rdx&&__rdx.drop();1"; cp s1/block.js w/blk.js; echo ";1" >> w/blk.js; echo "@w/blk.js"; { cat s2/block.js; echo ";1"; } > w/blk2.js; echo "@w/blk2.js"; cat; } > q/.$1.tmp; mv q/.$1.tmp q/$1.txt
