#!/bin/bash
# puts the pieces together: happen.js = into the page (engine, small things, when) · far/ = second file (the three big ones) · all.js = everything in one piece, for a running page (tests)
cd $(dirname $0);H=..;cat 1-hap.js 5-small.js 7-when.js 9-end.js > $H/happen.js;cat 2-ball.js 3-wash.js 4-whale.js > /tmp/hap-far.$$
{ echo "const H=window.HAP,PX_=()=>window.__PX;";cat /tmp/hap-far.$$;echo "return {ok:1};"; } > $H/far/big.js;rm /tmp/hap-far.$$
cat 1-hap.js 2-ball.js 3-wash.js 4-whale.js 5-small.js 7-when.js 9-end.js > $H/all.js;node --check $H/happen.js&&node --check $H/all.js
