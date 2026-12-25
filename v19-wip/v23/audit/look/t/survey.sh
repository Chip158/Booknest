export NODE_PATH=$(npm root -g); D=/tmp/claude-0/s/506499491324/scratchpad/v23/test; export M=1 SETTLE=2200
while ! grep -q FL.err a-fall.log; do sleep 2; done
timeout 1700 node shoot.js $D ../p/a 'winm:2026-12-28:9.5:clear,wine:2026-12-28:15.9:clear,winn:2026-12-28:21:clear,winsn:2026-12-28:12:snow' west corner square gate lake prom needle maple station willa > a-win.log 2>&1
timeout 1700 node shoot.js $D ../p/a 'spr:2027-04-20:11:clear,sprr:2027-04-20:15:rain,spre:2027-04-20:18.8:clear' west corner square gate lake prom needle maple station willa cem cabin lot > a-spr.log 2>&1
timeout 1700 node shoot.js $D ../p/a 'sum:2027-07-20:13:clear,sume:2027-07-20:20:clear,sumn:2027-07-20:22.5:clear' west corner square gate lake prom needle maple station willa cem cabin lot > a-sum.log 2>&1
timeout 1700 node shoot.js $D ../p/a 'fallm:2026-10-20:8:clear,fallf:2026-10-20:8:fog,falle:2026-10-20:17.6:clear,fallr:2026-10-20:13:rain,fallnt:2026-10-20:21:clear' west corner square gate lake prom needle maple station willa > a-fall2.log 2>&1
