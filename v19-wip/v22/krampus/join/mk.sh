#!/bin/sh
# ./mk.sh [clean] : town.html -> test/index.html (test door); with "clean" also site/index.html
set -e
C=$(cd "$(dirname "$0")" && pwd);cd "$C";python3 build.py
node -e "const fs=require('fs');const s=fs.readFileSync('$C/town.html','utf8');for(const m of s.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)){try{new Function('return async()=>{'+m[1]+'}')}catch(e){try{new Function(m[1])}catch(e2){console.log('SYNTAX',e.message);process.exit(1)}}}console.log('syntax ok, BOOT.done lines',s.split('BOOT.done();').length-1)"
cd /tmp/claude-0/s/506499491324/scratchpad/b/char2
EXTRA=$C/x node swapkit.js --base $C/town.html --out $C/${OUT:-test} --test --quiet
[ "$1" = clean ] && EXTRA=$C/x node swapkit.js --base $C/town.html --out $C/site --quiet || true
