#!/bin/bash
# mk.sh [OUT]: puts the pieces together: happen.js = into the page (engine, when) · far/big.js = second file (stage and small things, the three big ones) · small.js = only the small part, to be put into a running page (tests)
cd $(dirname $0);H=${1:-.};mkdir -p $H/far;cat 1-hap.js 7-when.js 9-end.js > $H/happen.js;{ echo "const H=window.HAP,PX_=()=>window.__PX;";cat 2-ball.js 3-wash.js 4-whale.js 4b-stage.js 5-small.js 5b-small.js 5c-small.js 2>/dev/null;echo "return {ok:1};"; } > $H/far/big.js
{ echo "(()=>{const H=window.HAP,PX_=()=>window.__PX;";cat 4b-stage.js 5-small.js 5b-small.js 5c-small.js 2>/dev/null;echo "})();"; } > $H/small.js;node --check $H/happen.js&&node --check $H/small.js&&echo "mk ok $(wc -c < $H/happen.js) $(wc -c < $H/far/big.js)"
