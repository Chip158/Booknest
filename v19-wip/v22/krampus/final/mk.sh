#!/bin/sh
# ./mk.sh : town.html -> test/ and site/ (new people come in last)
set -e
C=$(cd "$(dirname "$0")" && pwd);cd "$C"
node -e "const fs=require('fs');const s=fs.readFileSync('$C/town.html','utf8');for(const m of s.matchAll(/<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/g)){try{new Function('return async()=>{'+m[1]+'}')}catch(e){try{new Function(m[1])}catch(e2){console.log('SYNTAX',e.message);process.exit(1)}}}const b=s.slice(s.indexOf('KRAMPUS CORE'),s.lastIndexOf('BOOT.done();//'));if(/[\u2014\u2013]/.test(b.replace(/\\\\u201[34]/g,'')))console.log('LONG DASH in block');for(const w of ['G.act=','G.target=','G.mode='])for(const m of b.matchAll(new RegExp('(?<![\\\\w\$])'+w.replace('.','\\\\.')+'(?!=)','g')))console.log('WRITES',w,b.slice(m.index-40,m.index+40));console.log('syntax ok',s.split('BOOT.done();').length-1)"
cd /tmp/claude-0/s/506499491324/scratchpad/b/char2
EXTRA=$C/x node swapkit.js --base $C/town.html --out $C/test --test --quiet
EXTRA=$C/x node swapkit.js --base $C/town.html --out $C/site --quiet
