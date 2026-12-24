# PROGRESS streets
- 22:2x start: read brief, plan, kit
- 23:05 setup: src/a.js (block A), src/b.js (block B), src/patch.py (owned old lines + blocks -> index.html), tests/build.sh, tests/walk.js (walking views + draws)
- first build: lake fix (alpha-0 map) works: blue water in fall. Forecourts, crossings (raised to y .118: under ~.11 the road hides them), covers, street things, 5 ends, lots scenes, lane, garden wall, Seattle lamps (two instanced kinds, sorted so each draws only its own), far city strip (1 draw; boxes gone, rand() calls kept)
- budget work: InstancedMesh zero-scale instances still cost triangles -> sorted; gd key costs draws per cell -> back to vc; lake shore details in one K.part shown within 75 units; ducks shown within 48
- 00:10 maples as leaf clouds on boughs (same RT() calls), far city strip pulled back/lower, haze in every season, 5 halos + 4 pools (of 6/6)
- 00:20 BA sheet shots/BA-streets.png, proof pictures shots/proof/, checks running (tests/chk.sh -> chk.log)
- 01:xx critic pass: budget cuts, rainbow, ducks winter, maple, far city, raccoon; checks rerun (see CRITIC.md)
