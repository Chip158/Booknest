#!/bin/bash
# join.sh OUTDIR FILE... : joins job files onto base2 in the given order, runs post-play, checks syntax, puts the new people in (OUTDIR/site and OUTDIR/test)
S=/tmp/claude-0/s/506499491324/scratchpad; O=$1; shift; mkdir -p $O; cd $O; cp $S/v21/base2.html q0.html; i=0
for f in "$@"; do A=$S/v21/base2.html; case $f in *::*) A=${f##*::}; f=${f%%::*};; esac
 python3 /tmp/harness/merge3.py $A q$i.html $f q.m.html > ml 2>&1; python3 -I $S/m1/union.py q.m.html q$((i+1)).html > ul; echo "$(echo $f | sed 's#.*/\(v21\|build\)/##') | $(head -1 ml | cut -c1-90) | $(grep '^left' ul)"; i=$((i+1)); done
if grep -q "function p21Dis" q$i.html && ! grep -q "unaliv" q$i.html; then python3 -I $S/m13/post-play.py q$i.html town.html; else cp q$i.html town.html; fi
python3 -I - <<'P'
import re,subprocess
s=open('town.html',encoding='utf8').read();open('c.js','w').write('\n;\n'.join(re.findall(r'<script>(.*?)</script>',s,re.S)));print('syntax',subprocess.run(['node','--check','c.js'],capture_output=True).returncode,'bytes',len(s.encode()),'ev','__ev' in s,'marks','<<<<<<<' in s,'done-lines',s.count('BOOT.done();'))
P
cd $S/b/char2; node swapkit.js --base $O/town.html --out $O/site 2>&1 | tail -1 | cut -c1-30; node swapkit.js --base $O/town.html --out $O/test --test 2>&1 | tail -1 | cut -c1-10
