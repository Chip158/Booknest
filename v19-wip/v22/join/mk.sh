#!/bin/bash
# mk.sh OUT [edits.py ...] : the joined v22 town + the given edit scripts in order (each: python3 -I edits.py IN OUT) + the speed patch + the new people.
# makes OUT/test (with window.__ev), OUT/site (as shipped, one file) and, with PACK=1, OUT/pack (as shipped, game code in its own town.js). TOWN=<file> takes another joined town.
set -e
S=/tmp/claude-0/s/506499491324/scratchpad; J=$S/v22/join; O=$1; shift; mkdir -p "$O"; O=$(readlink -f "$O"); cp "${TOWN:-$J/town.html}" $O/a.html
for e in "$@"; do python3 -I "$e" $O/a.html $O/b.html; mv $O/b.html $O/a.html; done
cp $O/a.html $O/town.html
BASE=$O/a.html python3 $J/mk-speed.py $O/s.html; rm $O/a.html
python3 -I - $O/s.html <<'P'
import re,subprocess,sys
s=open(sys.argv[1],encoding='utf8').read();f=sys.argv[1]+'.chk.js';open(f,'w').write('(async()=>{\n'+'\n;\n'.join(re.findall(r'<script>(.*?)</script>',s,re.S))+'\n})');q=subprocess.run(['node','--check',f],capture_output=True,text=True);print('syntax',q.returncode,q.stderr[:400]);import os;os.remove(f);sys.exit(q.returncode)
P
cd $S/b/char2; for k in test site; do mkdir -p $O/$k; EXTRA=$J/ex node swapkit.js --base $O/s.html --out $O/$k $([ $k = test ] && echo --test) --quiet 2>&1 | tail -1; cp $S/m24/test/three.min.js $O/$k/; python3 $J/post.py $O/$k/index.html; done; rm $O/s.html
if [ -n "$PACK" ]; then node $S/v22/audit/speed/pack.js $O/site $O/pack ext; fi
