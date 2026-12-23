# LIFE-3 progress (builder)
Source of truth for the code: work/inline.js (LIFE-3 RS block, inserted after the `RS.bakery=` line) and work/main.js (LIFE-3 block, after `// ==== Q19 BLOCK END ====`);
work/build.py rebuilds index.html from before.html + the two blocks + the one named in-line edit (cabin chinking colour).

1. Floating trim (item 1) - DONE: innerMerge/rsLitMerge wrappers (inline block) put side-wall kit into one group per side (rmWallL/R) pushed onto p.walls after rsWalls.
2. Item 2 skipped (built elsewhere).
3. Living windows (item 3) - DONE: RMW canvas 128x192, rsLitMerge window parts -> one rmGlass mesh per room, Mocha's 2 planes re-shaped as arches, floor patch per room, 6 Hz GOV job.
4. Dressing (item 4) - DONE first pass: RS.grocery/petstore/records/nursery/studio/arcade/evergreen/lantern; cabin chinking + hearth fire; p.pend for hanging lamps.
5. Void (item 5) - DONE: rmDome (gradient + 8 dust motes, camera-centred, drawn first).
Tests: tests/test-life3.js (both builds), tests/test-window.js, tests/judge.py, tests/roomshots.js.
6. Critic pass - DONE: wall upper colours + band (rmWallMat), lamps on unscaled RMW.litM, home lamp in p.pend (rmPendOne + rsHome wrap), side-wall halo sync (inRoom wrap), records disc hide (rmTick), petstore basket/pet light/whites. Backups backup-critic-1..4, backup-critic-final.html. See CRITIC.md.
