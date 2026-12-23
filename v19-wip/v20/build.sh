#!/bin/bash
# build.sh OUTDIR LOOK LIFE FEEL WONDER BASE : the whole merge, in order. Leaves OUTDIR/site (ship) and OUTDIR/test (with __ev)
set -e; S=/tmp/claude-0/s/506499491324/scratchpad; O=$1; mkdir -p $O; cd $O; cp $6 x0.html; i=0
for t in $2 $3 $4 $5; do python3 /tmp/harness/merge3.py $S/base/index.html x$i.html $t m.html > mlog 2>&1 || true; echo "$(basename $t): $(head -1 mlog)"; python3 -I $S/m1/union.py m.html x$((i+1)).html | tail -1; i=$((i+1)); done
python3 $S/look/build-feel/moved3/seams.py x4.html s.html; python3 $S/m4/join.py s.html j.html
(cd $S/b/char && node integrate.js --base $O/j.html --out $O/site --quiet && node integrate.js --base $O/j.html --out $O/test --test --quiet)
python3 -I -c "
import re;s=open('$O/site/index.html',encoding='utf8').read();assert '<<<<<<<' not in s and '__ev' not in s;open('$O/chk.js','w').write('\n;\n'.join(re.findall(r'<script>(.*?)</script>',s,re.S)));print('bytes',len(s.encode()))"
node --check chk.js && echo BUILD_OK
