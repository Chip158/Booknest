#!/bin/bash
# q.sh BASE OUT : only my second file and my lines in the page anew, in a build that is already joined (3 s)
B=$1;O=$2;W=$(cd $(dirname $0);pwd);python3 -I $W/mkall.py /dev/shm/grow/.all.js||exit 1;node $W/min.js /dev/shm/grow/.all.js||exit 1;mkdir -p $O/test;rm -rf $O/test $O/site;mkdir -p $O/test $O/site;for f in $B/test/*;do case $f in *index.html|*far-grow*);;*)ln $f $O/test/ 2>/dev/null||cp $f $O/test/;;esac;done
J=$(node $W/../../across/far-pack.js $B/test/index.html grow $O /dev/shm/grow/.all.js)||exit 1
python3 -I - "$B" "$O" "$W" "$J" <<'P'
import sys,json,re
B,O,W,J=sys.argv[1:5];j=json.loads(J);s=open(B+'/test/index.html',encoding='utf8').read()
a=s.index("ACR.F.grow={");b=s.index("\n",a);s=s[:a]+"ACR.F.grow={u:'%s',W:%s};"%(j['u'],j['get'])+s[b:]
a=s.index("// ==== V24 GROW PAGE ====\n");b=s.index("// ==== V24 GROW PAGE END ====");s=s[:a]+"// ==== V24 GROW PAGE ====\n"+open(W+'/page.js',encoding='utf8').read().strip()+"\n"+s[b:]
open(O+'/test/index.html','w',encoding='utf8').write(s);print(j['u'],j['raw'],'gz',j['gz'],'br',j['br'])
P
