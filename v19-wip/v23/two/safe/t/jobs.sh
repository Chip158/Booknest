# jobs.sh NAME... : prints the queue lines of these jobs
S=/tmp/claude-0/s/506499491324/scratchpad; V=$S/v23; T=$V/two/safe/t; M=${M:-$V/j3/test}; I=${I:-/dev/shm/safe/inst}; X=$X
S14=$S/wt-feat/harness-bundle-v19/round2/tests/feel3/save14.json; B12=$S/look/build-sys/out-base/B12.save.json; B11=$S/look/build-sys/out-base/B11.save.json; LV=$S/v22/join/fix/save/w/lived.json
s(){ printf '%s\tcd %s/sv; MY=%s LIMIT=520000 %s\n' "$X$1" $T $M "$2"; }
b(){ printf '%s\tcd %s/br; DIR=%s %s\n' "$X$1" $T $I "$2"; }
for t in "$@"; do case $t in
rt18) s $t "node rt23.js v18 $S14 acct 50";; rtc4) s $t "node rt23.js c4 $S14 acct 50";; rtb) s $t "node rt23.js v18 $B12 noacct 40";; rtbc) s $t "node rt23.js c4 $B12 noacct 40";; rtl) s $t "node rt23.js v18 $LV acct 50";;
dl14) s $t "node dl2.js $M $S14";; dl12) s $t "node dl2.js $M $B12";; dl11) s $t "node dl2.js $M $B11";;
two22) s $t "node two22.js";; two23) s $t "node two23.js";; tabs18) s $t "node tabs18.js acct vis";; pclate) s $t "node two.js pclate";; live) s $t "node two.js live";; crash) s $t "node dead2.js crash";;
un) s $t "node un.js $M $S14";; un23) s $t "node un23.js $M $S14";; dmg) s $t "node dmg.js $M $LV";; dmg23) s $t "node dmg23.js $M $LV";; full) s $t "node full.js r3-b12.json fill 1000";; deny) s $t "node deny.js new";; big) s $t "node big.js 1";; cut) s $t "node cut.js r3-14a.json 900,2500,5000,9000,-300,-4000";; p14) s $t "node play18.js $S14 acct 60";; p14n) s $t "node play18.js $S14 noacct 60";; pb12) s $t "node play18.js $B12 acct 60";; ps18) s $t "node play18.js $S/v22/join/fix/save/w/s18-b.json acct 45 2026-12-27T17:00:00-08:00";; pc4) s $t "node play18.js $LV acct 45 2026-12-28T17:40:00-08:00 c4";;
ksnow) b $t "node sc.js $X$t 2026-12-28 17 s14 snow,snow0 lock,leave,lockH";;
long) b $t "node long.js $X$t 2026-12-30 16 s14 ${MIN:-42}";;
k1) b $t "node sc.js $X$t 2026-12-28 18 s14 open,lampA,lampB,fly,snow,fish,talk,hand,ball lock";;
h1) b $t "node sc.js $X$t 2026-12-28 18 s14 lampA,lampB,fly,snow,fish hide1m,hide1h,gl,turn,call,hideN";;
h2) b $t "node sc.js $X$t 2026-12-28 18.5 s14 talk,talkW,hand,skate,ball,room,wheel hide1m,hide1h,gl,turn,hideN";;
m1) b $t "SET='s.lmp=[5,20261230]' node sc.js $X$t 2026-12-31 23.5 s14 mid kill,leave,hide1m,hide1mi,gl,turn";;
br1) b $t "SET='s.lmp=[5,20270103];s.born-=9e8' node sc.js $X$t 2027-01-04 17.6 s14 broke,six lock,hide1m,hide1h,gl,turn,hideN,none";;
br7) b $t "SET='s.lmp=[12,20270110];s.hc={i:7,d:1,s:0,c:2,a:1}' node sc.js $X$t 2027-01-11 17.6 s14 seven none,lock,hide1m,hide1h,gl,turn";;
esac; done
