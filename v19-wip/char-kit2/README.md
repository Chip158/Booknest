# The people kit: how to build, look, add
**This folder is version D (the mix). Read SPEC.md first; it also holds the plan for the other 30.** Joined after h2: s1 (bodies, face sheet, hand), s2 (heads of B), s3 (parts from C and A), s4 (the ten heads), s5 (tools for tables), s6-<team>.js (new heads, hats, tails), then the p files; p-9 = the ten people and the door of the guy's wardrobe. `src/` is the only truth; `out/history/` holds scripts that ran once, do not run them again; `out/before/` is the round before. Quick tools: `./view4.sh name id` (four sides, whole and head: the picture for almost every round), `./st.sh` (triangles of the ten), `node cnt.js [--far] ids` (triangles per part), `./all.sh all` (all sheets), `python3 mix.py draw` (../mix.png), `node wardrobe.js name` (ten outfits), `node out/rnd.js` (60 random outfits), `node walker.js` (what the walker of the running game is built from). `EXTRA=<folder>` before any of them joins that folder's s6-*.js and p-*.js without touching src: try `EXTRA=pilot ./view4.sh x basil`. After changing the drawn cloth or face sheet: `node out/asm/dump.js`.
All paths from this folder. Read `look/char/brief.md` and `look/char-b/notes.md` first.
`export NODE_PATH=$(npm root -g)` before running the scripts.

## Build
- `node join.js` checks that everything in src joins and parses. A file that does not parse is replaced by its last good copy (`src/.good`), with a loud line: read the output.
- `node integrate.js --out out/<you> [--base file] [--test] [--mocha]` writes a playable `out/<you>/index.html`. `--test` adds `window.__ev(code)` (runs code inside the game) for the scripts; never ship that.
- Order in the join: k1..k7, k9, w1, h1, h2, s1..s5, s6-*, p-guy, p-1..p-4, p-9, p-d-*, p-z-town. All inside one closure (WKIT). k and w and h files share one scope: use a prefix for your own helpers (w1: `w1Xxx`, h1: `h1Xxx`, h2: `h2Xxx`). Each p file is wrapped in its own block: its helpers are private.

## Look
- **FAST SKETCH, no browser, one second a picture, no waiting for a slot**: `node fast.js --out out/<you> 1200 700 '{"ids":["gus"],"w":2.6,"at":[0,1.15,0]}' g1` (same options as shoot.js). True shapes, joints, colours, markings, shading, silhouette (`sil:1`), far version (`lod:1`), poses, verbs; no cloth pattern, faces only sketched. Use it for almost every round, shoot.js for the cloth, the light and the drawn face.
- QUICK VIEWER: `node shoot.js --out out/<you> 900 900 '{"ids":["gus"],"w":2.6,"at":[0,1.15,0],"ry":0.4}' g1 '{...}' g2` -> `out/<you>/g1.png` ... One call, many pictures. Options: see the head of shoot.js (pose, ex, mv, lod:1 far version, sil:1 black silhouette, verb).
  face: `"w":0.9,"at":[0,<head y>,0],"d":10`   70 px view: `"vw":200,"vh":90,"w":...` or shrink with mont.py -s 70
- `python3 mont.py out/<you> 3 g1 g2 g3 -o sheet` puts pictures side by side.
- REAL GAME line-up with pinned light: `node rows.js --dir out/<you> --ids wendell,gus,... --name row` (needs a build with --test).
- triangles per piece: `node cnt.js --out out/<you> gus wendell`.

## Add a head (h1.js, h2.js)
`Object.assign(WSP,{fox:{clay:[[[x,y,z],[rx,ry,rz],{k,m:1 mirrored,n:1 carved}],...],eye:{...},mouth:{...},brow:{...},nose:[...],paint(c,x,y,z){...},ears(h,c){...},ruffs:[...],extra(h,c){...}}})`; copy otter or raccoon in k4.js and change. Tails: `Object.assign(WTL,{...})`.

## Add a garment, hat or thing (w1.js)
`Object.assign(WG,{waistcoat(c,o){...}})`, c = the person's frame: `c.S` the body profile (pt, on, ax, ev), `c.B` joints, `c.T` torso weights, `c.C(k)` skirt weights, `c.A(side)` arm weights, `c.Lg(side)` leg weights, `c.J(joint)`. Use gShell, gOpen, gStrip, gStitch, gPocket, gCollar, gSleeve, gLeg, gSeat (k3.js). Hats: `WHAT.name(c,h,o)`, things: `WPR.name(...)`.

## Add a person (p-*.js)
`FOLKB.basil={sp:'fox',hs:1.28,B:{...},rows:[...],fur:'#..',wear:[...],shoes:{...},hand:{...},P:{...}}`. The tables of the study are in k6.js; a later table with the same id wins, so just write a new one. Body builds: see section "Bodies" below. As soon as FOLKB has an entry for an id, the game uses the new person; everybody else keeps the old body.

Six short complete looks that use builds, heads (h1), wardrobe (w1) and the new stance: `FOLKB.crowd` at the end of k6.js. Copy one and change it.
How it sits: `L.lap:0` = the skirt does not fold (no knees). `L.thick:.05` = thick clothes: hands keep that much more distance. `P.tl:[x,y,z]` turn of the tail, `P.wag:0` still tail, `P.tip:.04` on his toes, `P.dip:.03` knees soft, `P.roll:1.4` rolls the hips when walking.
Own builder (no kit body): `FOLKB.x={make(c){return group}}`; its userData needs M:{BODY:mesh}, top, emY, st:{}, and `wk1:1`; `anim(dt,t)` is called for pets.

## Rules
Edit only your own file; notes for others go to requests.md. Save only what parses.

# THE NEW KIT PARTS (all of this works since 11:45; the acting is in k9.js, joined after k7)
Test without a browser, in one second: `node nk.js` (builds everybody, prints triangles and errors) or `node nk.js 'code'`. Do this before every slow picture; browser slots are scarce.
Plain test people in the viewer: ids "_sleek", "_broad:bear", "_man" ... = that build in a jumper with the head of that species.
Viewer options: `"act":"stir"` (or a list) = a verb of the town, `"pose":"seat"`, `"mv":1,"t":0.2`, `"P":{...}` = try another stance.
## Bodies
`build:'sleek', h:2.0` gives B (joints), rows (body profile), arm and leg radii and a default shoe size. Builds: man elder sleek slim broad stout small lanky wader pear dog. h = height of the skull without ears, hair and hat, in world units, so leave `sc` out (1). Leave `hs`, `B.hc` and `top` out too: the head gets the size that belongs to the build (round heads by their width, about 1.4; human heads by their height, about 1.2). `headH:.6` or `hs:1.3` changes it, `nl:.2` = how much neck shows. Ask the kit for the finished numbers: `node nk.js 'const L=wkFit(FOLKB.basil);JSON.stringify(L.B)'`.
Change details: `girth:1.12` (all widths), `belly:.04` (front), `hipsW:1.1`, `shW:1.05`, `B:{knee:.4,...}` (single joints win over the build), or give your own `rows`. The old way (own B, own rows, sc) still works.
## Levels: one garment fits everybody
c.y(v): v = -2 ankle, -1 knee, 0 crotch, 1 waist, 2 armpit, 3 neck base (fractions between). c.B.waist etc. as before.
Garment options y0, y1, top, waist, vee may be left out: every WG garment then takes its place from the levels. A string is a level: `y0:'v0.4'` = 40 % from crotch to waist.
Sleeve and leg radii may be left out: `c.armR(T,ease)` and `c.legR(T,ease)` give [side, front] radius of the limb plus ease at T (arm: .33 shoulder, .67 elbow, 1 wrist; leg: .2 hip, .6 knee, 1 ankle).
## Joints (WJ)
pv 0, ch 1, hd 2, arm [3,6], fore [4,7], hand [5,8], leg [9,11], shin [10,12], tl 13, tl2 14, ear [15,16] as before. NEW: `prop` [17,18] = a thing in the hand, `lap` [19,20] and `drop` [21,22] = hanging cloth (use c.C, it does it for you), `jaw` 23, `foot` [24,25], own joints from 26 on.
Index 0 is always his RIGHT (s=-1, x<0, left in the picture), 1 his LEFT.
- shoes, bare feet: `wBone=c.Ft(s)` (foot joint, the shaft bends into the shin). Soles must stand on y=0.
- jaw: `wBone=c.J(WJ.jaw)`: opens with laugh / o / grin / tongue. `L.jaw=[x,y,z]` (head units) sets the hinge, `L.jawA` its angle (default .3).
- own joints: `xj:[{on:'hd'|'ch'|'pv'|joint number, at:[x,y,z], sw:[ax,ay,az,speed,phase]}]` (at in body units, or `hu:1` = head units), use `c.J(26+i)`. They sway by themselves (antennae, tentacles, scarf ends, loose bandage).
## Things in the hand
Build them at `c.pr(s)` = the middle of the grip (a Matrix4 whose axes are the world's: y up, z front), with `wBone=c.J(WJ.prop[s<0?0:1])`. They are drawn in the same mesh (no second draw) and vanish by themselves when the person walks, sits, waves or works with that arm.
## Stance P (idle). The old numbers (ch, hd, al, el, ar, er, hl, hr, hip, lz) still work. NEW, solved by IK so hands and feet really touch:
`P:{ch:[x,y,z], hd:[x,y,z], w:'L'|'R'|0 (which leg carries the weight), sway:.03, R:{...}, L:{...}, feet:[[x,z,turn],[x,z,turn]] (optional, his right first)}`
A hand: `{on:'hip'|'belly'|'chest'|'strap'|'pocket'|'apron'|'belt'|'back'|'chin'|'cheek'|'side'}` or `{at:[x,y,z]}` (where the palm goes, body units), plus optional `off`, `p:[x,y,z]` (where the elbow points), `f:[..]` (fingers point), `n:[..]` (palm faces), `lv:'up'` (the thing stays level: cup, lantern) or `lv:'hang'` (fish), `yw` turn of the thing, `pr:[x,y,z]` fixed turn of the thing, `keep:1` (keeps carrying while walking).

## Checks without a browser
- `node farcheck.js [ids]`: near / far triangles, how far the two outlines lie apart at 70 px, difference of the mean colour. Everything must be inside the limits printed in the head of the script.
- `node cnt.js [--far] ids`: triangles per piece, to see where to save.
- In the real game: `node g.js --dir out/<you> --freeze name 'code'` (see its head: people('gus'), LU.put, LU.pose, LU.snap ...).
- `wkMat(c,t,{lit:.9})` = shines by itself (lantern glass).
- `node posecheck.js [ids]`: every pose and verb by numbers: hands inside the body, elbows and knees the wrong way, soles off the floor. Must print "all good".

# ASSEMBLED (14:55): read RESULT.md
`src/` is final and the only truth; the work copies and put.sh scripts in out/ are out of date. New small options since the parts were written: rabbit `earBack:2`, `h2Leg {th,kn}`, sleeves `wr`, `overalls {low}`, look `cap` (highest number of triangles), `wkUmb` (umbrella), face `flick` (lash corner, by itself with lash:1). Test scripts of the assembly: out/asm (town.js rows of ten, guy.js, verbs.js, light.js + light.py faces in real light, count.js, soak.js walk, saves.js old saves, street.js umbrellas, inside.js shops, anchors.js list of replacements, sheet.py the final pictures, ras.js pictures without a browser).
To use the test scripts of out/asm again build first: node integrate.js --out out/asm/t --test  (count.js and saves.js also want out/asm/base = the untouched game with the same window.__ev line).

# INTO THE GAME: swapkit.js (since 21:20)
`node swapkit.js --base <newest game.html> --out <folder> [--test]` puts src/ into a game that already has people (every game since v20). It takes a second. `integrate.js` is only for a game without people. EXTRA works here too.
- What other people changed inside the kit since v20 is found by itself (swap/first-kit.txt = the kit as it was put in) and laid on the new kit; the list is printed. Two people on one line, a missing anchor, a name the kit does not hand out, a page that does not parse: it stops, says where, writes nothing.
- It can run again on its own result (the kit in the game carries a number, swap/kit-<number>.txt is the copy that belongs to it: keep that folder).
- Numbers around the kit (all in part 3 of the script): wooden box behind counters (the counter is measured, one shared box), talk camera, postcard, faces in the menus, snow tracks, umbrellas, broom, keepers of new shops (src/p-z-town.js).
- In the kit: legs that are too short for a chair stick out over the edge (k9), the hand with the umbrella goes past a wide head (k7 `q.hw q.uy q.ul`, k9), a box under the feet stays while somebody reads (k9), the tail lies on the bed (k9), Wendell's outdoor shoes come from today's table (p-1, `FOLKB.wendell.out` in p-z-town).
- The cloth sheet is painted in slices in the game (queue WKA). Whoever draws on WKT.image outside of k1 and s1 is stopped by the script.
- Tests in the running game: work/join/test/ (start.js, play.js, ten.js, umb.js, hold.js, bed.js, use.js; clean.js for a file without the test door). In g.js write `window.WS(...)`, the game has a WS of its own now.

# THE WORLD FOR SHORT PEOPLE (join, second part)
All of it is in part 3 of swapkit.js and in k9; nothing has to be set per person or per chair.
- **Walk** (k9 `wkStep`): plan of a step from pace, leg and shoe length. A planted sole does not slide, it rolls over the toe; who is faster than about 5 steps a second (run 6.2) hops a little in between. The walker's pace is his real speed (`st.pace`). `L.stride` still shortens the steps of a gown. Numbers: test/gait.js, film strips: test/strip.js.
- **Seats** (`seatFit`, `seatMeas`, `seatTris`): a seat is measured once from the visible triangles around it (1 to 10 ms): F.y top, F.b F.f back and front edge, F.r backrest, F.t table, F.g floor in front. The kit gets `st.seat`, `st.sz` (sit that much further forward), `st.sd` (hips to front edge), `st.fl` (floor). Knees come to the edge, on very deep seats the legs lie on the cushion. No seat under a townsperson = he stands. A game number h that is wrong by up to .3 is corrected by the furniture.
- **Head height**: `WKIT.wkLift(o)` = how much higher than standing (chair, box, bed). Bubbles, tags, signs over the head, talk camera use it.
- **Counters**: `ksTop` measures, `ksStep` gives the box (neck .36 above the counter, box at most .5), so what a keeper holds is seen as well. All 19 seen with the real people: test/counters.js.
- **Bed**: `bedQuilt` lays a quilt over the real body, once.
- **Width**: `WKIT.wkRad(o)` = half of head, body or brim; used for the space people keep and for the soft shadow.
- **Pepper**: s6-join.js, own builder, one draw, 4,706 triangles, joints for the felt behind her eyes (gone when she shuts them). `userData.pur` = seconds of being petted, `eyeY loY` = eye height and lower edge of her portrait. Her place: beside Willa's counter (swapkit).
- **Shut and laughing eyes on a dark mask**: `cells:h1Lt` in the head (cream arcs).
- **Keepers of new shops**: p-z-town.js; animals without a person of their own get ears or antlers in `OWN` (corgi, deer). Look at all 29: `EXTRA=<folder> node work/join/test/keep.js name`.
- Tools: `KIT=<folder>` before any tool tries changed kit files without touching src; `work/join/put.sh file...` moves them from work/join/kit into src and renews src.sha. Copy the file from src into work/join/kit afresh before every change, what lies there may be old. swapkit.js also updates a game made by an older swapkit.js (same result as from the clean file).
- In test code the game's own names win: write window.WS, never NW, WS, KEEP. The lens cuts away what is nearer than about 2.6: set camera.near and V2N.value to .2 before a close picture (test/tour.js does).
- Left over in work/join, not needed any more: x/ (private copies of the teams' files, old), *.raw, k9.before.js, k9.new.js, src/ (Pepper, now in src/), test/nook.js who.js ph.js nurs.js.

# ALL FORTY TOGETHER (join, third part)
- **src/ holds everybody now**: s6-<team>.js (heads, hats, tails) and p-d-<team>.js (tables) of mask, water, hoof, wing, odd; p-9 and p-guy of team guy. The folders work/<team>/ are only their workshops, change src through work/join/kit and put.sh.
- **Doubles are gone**: the 38 old tables of p-1..p-4 and p-9, both old crowds and everything only they used (89 helpers, 20 garments), 125 KB. p-1..p-4 keep what others still name (q1q, q1apron, p2apron, r4uke, WTL and WHAT parts ...). The old heads in h1/h2 stay: s2 and the new heads are made from them.
- **Did a clean-up change anything?** `node work/join/test/hash.js > a.txt` before, once more after (KIT=... works), `diff <(sort a.txt) <(sort b.txt)`: a fingerprint of near, far, colours and five poses of all forty, 24 crowd sets and the 29 keepers.
- **Pictures of all**: `python3 all.py draw [ids]` draws the cut-outs named (all when none) and puts out/ALL.png, out/ALL-70.png (day, 8 pm, far version) and out/ALL-sil.png together. Mocha is drawn as the game makes him (mixdraw.js), never the study one with the patch.
- **The running game**: `out/swap.sh` puts src into v21/base2.html: out/game/index.html (clean) and out/game/test/index.html (test door, never ship). Tests in work/join/test/: `live.js` (a session as he plays it: walk to a place, meet:id, talk:id, room:id, code, pictures), `rows.js` (all forty and Mocha on the street in the game's own light), `umb.js` with IDS=..., `tour.js` with SUB=gus:monty,... (other people on the same seats), counters, bed, hold, photos.sh, use; out/asm/saves.js (old outfits) and soak.js (long walk) read out/asm/base and out/asm/t, which are links to out/basetest and out/game/test.
- Small changes on the way: Jot has pale rings round the eyes (`ringC`) and a lighter beak; Rosalind's far skirt is lighter (`fo` of q1q); Otis has cream arcs for shut eyes; the hood under his denim jacket is blue (grey looked like grey hair from behind, mustard like blond); puffin keeper with an orange beak, octopus keeper without shoes. In swapkit.js: higher boxes behind counters, the ! above an open umbrella, Morel and Pippin walk slower, the talk camera keeps two wide heads side by side.

# THE CRITIC'S 25 CHANGES (join, last part): read RESULT.md
- New small options: `L.kz` (how far knees and lap come forward when he sits; by itself: belly + .1 - thigh, at most .2), `L.lapS` (cloth in front bends that far below the hip), `L.armS` (.95: how far an arm may stretch on the lap), `L.sitU L.sitF` (higher, further forward on a seat: Odalie), `L.wv:[out,up]` (the waving hand), mouth `wr:[side,below]` (wrapped round a snout, for every mouth under a muzzle), `WPR.specs` `in` (nearer) `j` (joint), `xj:[{nap:1}]` (gone in bed), shirt `slk` (slimmer sleeves), `hoPelt` `lt` (light panel in front).
- `st.tk` (radians) and `st.tkn` (performance.now()): the head turns by that much as long as it is said again (talk).
- h2Dim (h2.js): the mist of the three little ghosts by day and by night.
- Pictures for the owner: `python3 cast.py draw` (all), `draw guy`, `draw gus mabel` (these two again), without draw = only put together. mixdraw.js takes `fit:[19 numbers]` for an outfit.
- `work/join/test/hd.sh name "ids" "angles" [px] [factor]`: heads from any side, `W=2.7` whole persons; it uses work/join/kit if it is there: copy src/*.js into it first, or say `KIT= `. `dens.js`: how coarse everybody is drawn. `talk.js`: talks at phone size with the angle of the camera (`talkm.js`: Mocha held in place). `nite.js`: three rows at 8 pm.
- ras.js now draws stitches and shut eyes as the game does (no light in a shut eye, no light of its own in a row of stitches).
