cd /tmp/r4/e/tests
OUT=/tmp/r4/e/tests/crit/fin/a-p timeout 600 node run.js cev 9 2027-01-03 /tmp/r4/saves/save14.json 390 844 crit/look.js > /tmp/r4/e/tests/crit/fin/a-p.log 2>&1
OUT=/tmp/r4/e/tests/crit/fin/a-l timeout 600 node run.js cev 9 2027-01-03 /tmp/r4/saves/save14.json 844 390 crit/look.js > /tmp/r4/e/tests/crit/fin/a-l.log 2>&1
OUT=/tmp/r4/e/tests/crit/fin/a-d timeout 600 node run.js cev 9 2027-01-03 /tmp/r4/saves/save14.json 1280 760 crit/look.js > /tmp/r4/e/tests/crit/fin/a-d.log 2>&1
OUT=/tmp/r4/e/tests/crit/fin/a-fill timeout 600 node run.js cev 18.5 2027-01-02 /tmp/r4/saves/save14.json 390 844 crit/fill2.js > /tmp/r4/e/tests/crit/fin/a-fill.log 2>&1
echo DONE > /tmp/r4/e/tests/crit/fin/done2
