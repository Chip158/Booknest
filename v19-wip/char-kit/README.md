# The people kit: how to build, look, add
All paths from `/tmp/claude-0/s/506499491324/scratchpad/b/char/`. Read `look/char/brief.md` and `look/char-b/notes.md` first.
`export NODE_PATH=$(npm root -g)` before running the scripts.

## Build
- `node join.js` checks that everything in src joins and parses. A file that does not parse is replaced by its last good copy (`src/.good`), with a loud line: read the output.
- `node integrate.js --out out/<you> [--base file] [--test] [--mocha]` writes a playable `out/<you>/index.html`. `--test` adds `window.__ev(code)` (runs code inside the game) for the scripts; never ship that.
- Order in the join: k1..k7, w1, h1, h2, p-guy, p-1..p-4. All inside one closure (WKIT). k and w and h files share one scope: use a prefix for your own helpers (w1: `w1Xxx`, h1: `h1Xxx`, h2: `h2Xxx`). Each p file is wrapped in its own block: its helpers are private.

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
