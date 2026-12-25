#!/bin/bash
# with.sh KEY TOWN OUT [site] : joins all start files (or ready ones, see below) in the merge order, with YOUR town.html in the place of the start file of KEY, then puts the new people in. KEY none = only the start files.
# A finished card is taken instead of its start file as soon as S/v22/build/<key>/READY exists (then S/v22/build/<key>/town.html is used).
S=/tmp/claude-0/s/506499491324/scratchpad; V=$S/v22; W=$V/plan-work; K=$1; T=$(readlink -f "$2" 2>/dev/null); [ -n "$KRTOWN" ] && KRTOWN=$(readlink -f "$KRTOWN"); mkdir -p "$3"; O=$(readlink -f "$3"); cd $O; cp $V/base.html x.html
for k in fixes crowd light yule eye glass hand door play kr; do f=/tmp/claude-0/s/506499491324/scratchpad/v22/eve2/snap15c/$k/town.html; [ $k = kr ] && [ -n "$KRTOWN" ] && f=$KRTOWN;  [ $k = "$K" ] && f=$T; case " $SKIP " in *" $k "*) continue;; esac
 [ -s "$f" ] || { echo "$k: FILE MISSING $f"; exit 1; }
 python3 /tmp/harness/merge3.py $V/base.html x.html $f m.html > ml 2>&1; python3 -I $S/m1/union.py m.html u.html > ul 2>&1; n=$(grep -c NOT ul); l=$(grep '^left' ul | cut -d' ' -f2); [ "$n$l" = 00 ] || { echo "$k: COLLISION not=$n left=$l"; grep -A1 "changed base" ul | cut -c1-200; }; cp u.html x.html; done
python3 -I /tmp/claude-0/s/506499491324/scratchpad/v22/eve2/lead-fix15.py x.html xf.html && mv xf.html x.html
python3 -I - <<'P'
import re,subprocess
s=open('x.html',encoding='utf8').read();open('c.js','w').write('(async()=>{\n'+'\n;\n'.join(re.findall(r'<script>(.*?)</script>',s,re.S))+'\n})');q=subprocess.run(['node','--check','c.js'],capture_output=True,text=True);print('syntax',q.returncode,q.stderr[:400],'marks','<<<<<<<' in s,'KB',len(s.encode())//1024)
P
mkdir -p ex; cp $V/krampus/body/ready/*.js $V/audit/eyes/kit/p-zz-eyes.js ex/ 2>/dev/null
cd $S/b/char2; EXTRA=$O/ex node swapkit.js --base $O/x.html --out $O/test --test --quiet 2>&1 | tail -2; [ -f $O/test/three.min.js ] || cp $S/m24/test/three.min.js $O/test/; [ "$4" = site ] && { EXTRA=$O/ex node swapkit.js --base $O/x.html --out $O/site --quiet; [ -f $O/site/three.min.js ] || cp $S/m24/test/three.min.js $O/site/; }; rm -f $O/m.html $O/u.html $O/u.html.chk.js; true
