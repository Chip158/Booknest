#!/bin/bash
# far/new.js = the second file; all.js = the same in one piece for a running page (tests)
cd $(dirname $0);H=..;F=$(ls [1-8]-*.js);cat $F 9-end.js > $H/far/new.js
{ echo "(()=>{";cat $F;echo "N.ok=1;return 'loaded';})()"; } > $H/all.js;node --check $H/all.js&&wc -c $H/far/new.js&&gzip -9c $H/far/new.js|wc -c
