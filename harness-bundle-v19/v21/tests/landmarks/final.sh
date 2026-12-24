#!/bin/bash
cd /tmp/v21/landmarks/tests
./chk.sh > chk.log 2>&1
./proof.sh > proof.log 2>&1
./ba.sh /tmp/v21/landmarks/tests/t1 /tmp/v21/landmarks/shots/a- > ba-after.log 2>&1
timeout 400 node meas.js t1 13 2026-12-22 > meas-t1.txt 2>&1
timeout 400 node meas.js t1 13 2026-10-20 > meas-t1-fall.txt 2>&1
timeout 600 node /tmp/v21/tools/cpu.js 6 /tmp/v21/landmarks/tests/t0 /tmp/v21/landmarks/tests/t1 > cpu.log 2>&1
timeout 200 node ev.js t1 20 2026-12-22 "JSON.stringify({err:V21R.err,lm:LM.err||[],ld:LM.ld,lt:Math.round(LM.lt),gl:LM.gl,pl:LM.pl,vt:LM.vt,prog:renderer.info.programs.length,glow:GLOWPTS.n,pool:POOLS.n,sgn:SGN.used().landmarks,full:SGN.full.length,ms:LM.ms})" > state.log 2>&1
echo done > final.done
