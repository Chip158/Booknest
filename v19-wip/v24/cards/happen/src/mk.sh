#!/bin/bash
# mk.sh [OUT]: puts the pieces together: happen.js = into the page (engine, when) · far/big.js = second file (stage and small things, the three big ones) · far/new.js = third file, later (the twelve new ones) · small.js = both small parts, to be put into a running page (tests)
cd $(dirname $0);H=${1:-.};mkdir -p $H/far;cat 1-hap.js 7-when.js 9-end.js > $H/happen.js
{ echo "const H=window.HAP,PX_=()=>window.__PX;";cat 2-ball.js 3-wash.js 4-whale.js 4b-stage.js 5-small.js 5b-small.js 5c-small.js 5d-fish.js 5e-thin.js;echo "return {ok:1};"; } > $H/far/big.js
{ echo "const H=window.HAP;";cat 6a-new.js 6b-new.js 6c-new.js 6d-new.js 6e-new.js 2>/dev/null;echo "}";echo "return {ok:1};"; } > $H/far/new.js
{ echo "(()=>{const H=window.HAP,PX_=()=>window.__PX;";cat 4b-stage.js 5-small.js 5b-small.js 5c-small.js 5d-fish.js 5e-thin.js;echo "})();(()=>{const H=window.HAP;";cat 6a-new.js 6b-new.js 6c-new.js 6d-new.js 6e-new.js 2>/dev/null;echo "}})();"; } > $H/small.js
{ echo "(()=>{const H=window.HAP;";cat 6a-new.js 6b-new.js 6c-new.js 6d-new.js 6e-new.js 2>/dev/null;echo "}})();"; } > $H/new.js
for f in happen small new;do node --check $H/$f.js||exit 1;done;echo "mk ok $(wc -c < $H/happen.js) $(wc -c < $H/far/big.js) $(wc -c < $H/far/new.js) gz $(gzip -9c $H/far/big.js|wc -c) $(gzip -9c $H/far/new.js|wc -c)"
