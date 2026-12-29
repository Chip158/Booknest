#!/bin/bash
# puts the pieces together: far/inside.js = the second file; all.js = the same in one piece for a running page (tests)
cd $(dirname $0);H=..;mkdir -p $H/far;F=$(ls [1-8]-*.js);cat $F 9-end.js > /tmp/ins.$$ && mv /tmp/ins.$$ $H/far/new.js
{ echo "(()=>{";cat $F;echo "I.ok=1;return 'loaded';})()"; } > $H/all.js;node --check $H/all.js&&{ echo "function _x(){";cat $H/far/new.js;echo "}"; } | node --check - && wc -c $H/far/new.js
