cd $(dirname $0);S=/tmp/claude-0/s/506499491324/scratchpad;E=$S/v23/audit/engine
while pgrep -f "node snd.js" >/dev/null;do sleep 1;done
timeout 200 node grid.js $S/v23/test $E/b3/test > grid.txt 2>&1
for r in 1 2;do for t in 4 6;do for d in $S/v23/test $E/b4/test;do H=17.5 D=2026-12-24 timeout 170 node one.js boot.js $d $(echo $d|sed 's#/test##;s#.*/##') $t 2 1 1 1 >> boot.txt 2>&1;done;done;done
for d in $S/v23/test $E/b4/test;do timeout 160 node one.js stops.js $d 17.5 2026-12-24 25 >> stops-$(echo $d|sed 's#/test##;s#.*/##').txt 2>&1;done
PIC=last.jpg timeout 170 node startfog.js $E/b4/test $E/pic/fog 4 > fog.txt 2>&1
timeout 170 node snd.js $S/v23/test $E/snd/a 26 carol > snd-a3.log 2>&1
timeout 170 node snd.js $E/b4/test $E/snd/c 26 carol > snd-c3.log 2>&1
echo done > chain1.done
