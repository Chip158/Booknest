#!/bin/bash
# full.sh OUTDIR [skip-list] : the whole town. Collisions left after union.py are settled for the side that is already in (ours) and printed.
S=/tmp/claude-0/s/506499491324/scratchpad; L=$S/wt-feat/harness-bundle-v19/v21; B=$S/v21/build; O=$1; SK=" $2 "; mkdir -p $O/test $O/site; cd $O; cp $S/v21/base2.html x.html; BA=$S/v21/base2.html
st(){ case "$SK" in *" $1 "*) echo "skip $1"; return;; esac; python3 /tmp/harness/merge3.py $2 x.html $3 m.html > ml 2>&1; python3 -I $S/m1/union.py m.html u.html > ul 2>&1; r=$(grep '^left' ul | cut -d' ' -f2); if [ "$r" != "0" ]; then echo "$1: $r collisions"; python3 -I $S/v21/pick.py u.html x.html ours; else echo "$1: ok ($(grep -o 'char level: [0-9]*' ml | head -1))"; cp u.html x.html; fi; }
st market $BA $B/market/index.html; st gum $BA $B/gum/index.html; st inside $BA $B/inside/index.html; st fronts $BA $B/fronts/index.html; st homes $BA $L/homes.html; st streets $BA $L/streets.html; st landmarks $BA $L/landmarks.html; st play $BA $L/play.html
python3 -I $S/m13/post-play.py x.html y.html && cp y.html x.html
st landmarks2 $L/landmarks.html $L/landmarks2.html; st streets2 $L/streets.html $L/streets2.html; st landmarks3 $L/landmarks2.html $L/landmarks3.html; st streets3 $L/streets2.html $L/streets3.html; st last3 $S/v21/snap-last3-ancestor.html $L/last3.html; st streets4 $L/streets3.html $L/streets4.html; st landmarks4 $L/landmarks3.html $L/landmarks4.html; [ -f $L/landmarks5.html ] && st landmarks5 $L/landmarks4.html $L/landmarks5.html
for k in looks-t saves player days; do st $k $S/m14/town.html $S/m15/$k/town.html; done
python3 -I $S/m17/post-town.py x.html town.html
python3 -I - <<'P'
import re,subprocess
s=open('town.html',encoding='utf8').read();open('c.js','w').write('\n;\n'.join(re.findall(r'<script>(.*?)</script>',s,re.S)));print('syntax',subprocess.run(['node','--check','c.js'],capture_output=True).returncode,'bytes',len(s.encode()),'ev','__ev' in s,'marks','<<<<<<<' in s,'done-lines',s.count('BOOT.done();'),'removeFromParent',s.count('removeFromParent('),'help',s.count('unaliv'))
P
cd $S/b/char2; node swapkit.js --base $O/town.html --out $O/site 2>&1 | tail -1 | cut -c1-20; node swapkit.js --base $O/town.html --out $O/test --test 2>&1 | tail -1 | cut -c1-10
