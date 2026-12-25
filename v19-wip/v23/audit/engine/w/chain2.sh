cd $(dirname $0);S=/tmp/claude-0/s/506499491324/scratchpad;E=$S/v23/audit/engine;N=$E/b5/test
bt(){ H=17.5 D=2026-12-24 timeout 170 node one.js boot.js $1 $2 $3 2 1 1 1 >> boot.txt 2>&1; }
bt $N new 4;bt $S/v23/test old 6;bt $N new 6
PIC=last.jpg timeout 170 node startfog.js $N $E/pic/fog 4 > fog.txt 2>&1
for d in "$S/v23/test old" "$N new";do set -- $d;timeout 160 node one.js stops.js $1 17.5 2026-12-24 25 > stops-$2.txt 2>&1;done
bt $S/v23/test old 4;bt $N new 4;bt $N new 6;bt $S/v23/test old 6
timeout 170 node grid.js $S/v23/test $N > grid.txt 2>&1
timeout 170 node snd.js $S/v23/test $E/snd/a 26 carol > snd-a3.log 2>&1
timeout 500 node snd.js $N $E/snd/c 26 carol,water,night_july,home > snd-c3.log 2>&1
for d in "$S/v23/test old" "$N new";do set -- $d;timeout 160 node one.js stops.js $1 11 2026-12-26 25 > stops2-$2.txt 2>&1;done
echo done > chain2.done
