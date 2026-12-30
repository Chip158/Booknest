#!/bin/bash
# mk.sh : far/tales.js = the second file; all.js = the same in one piece for a running page (tests)
cd $(dirname $0);export LC_ALL=C;H=..;mkdir -p $H/far;F=$(ls [1-8]*-*.js);{ cat $F;echo "TL.ok=1;return {ok:1};"; } > $H/far/new.js
{ echo "(()=>{";cat $F;echo "TL.ok=1;return 'loaded';})()"; } > $H/all.js;node --check $H/all.js&&wc -c $H/far/new.js&&gzip -9c $H/far/new.js|wc -c
