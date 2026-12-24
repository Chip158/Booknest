# KRAMPUS, THE BODY: how to call it (version 2, 24 Dec, 22:05 UTC)

Files: `s6-krampus-act.js` (acting), `s6-krampus.js` (shapes), `p-krampus.js` (table). **Take them from `body/ready/`** (always a tested copy). Build: `cd S/b/char2 && EXTRA=S/v22/krampus/body/ready node swapkit.js --base <town.html> --out <dir> [--test]`.
Until the kit is swapped in, `castBuild(KRC)` gives a small ghost **without** `userData.kr`. So always guard: `const kr=KR.obj().userData.kr; if(kr)kr.pose("boo")`. In the town of the core builder `KR.pose(name,sec,options)` does that for you and gives him back to his day afterwards.

Everything hangs on **`g.userData.kr`** (g = the group that `castBuild` returns).

## 1. Poses
`kr.pose(name, options)` switches a pose on, `kr.pose(null)` gives him back to his own stance. The pose stays until you change it. It wins over the town's verbs (`THV`, `VERBS`) and over `st.pose`; sitting (`st.pose==='seat'`), sleeping and `st.box` win over the pose, except `list` and `write`, which also work on a chair. A pose without "walks" waits while he walks and begins (its clock at 0) when he stands. The same name again does nothing; `{again:1}` starts its clock again. All changes glide by themselves (.26 s).
The game still says where he is, where he looks (`g.rotation.y`) and whether he walks: `st.mv` (0/1), `st.run` (0/1), `st.pace` (m/s) exactly as for everybody. "walks" below = the pose goes on while `st.mv` is 1.

| name | what you see | options | walks |
|---|---|---|---|
| `boo` | .25 s crouch, then up on his toes, both paws beside the horns, tongue out, bells. Stays up | | yes (= the chase: `st.mv=1, st.run=1, st.pace=2.6..4.4`) |
| `shy` | after `boo` the arms come down slowly (1.2 s); then he holds his own paws, looks away, one foot draws on the floor, now and then he peeks at you | `side:1/-1` where he looks | |
| `list` (also by itself whenever the town says `st.pose='read'`) | reads THE LIST, a thick wine red book. Every 7 s he looks up at you (1.7 to 3 s), licks a finger on the tongue (3.8 to 5 s) and turns a page (5.2 to 6 s) | `up:1` looks at you over the book (for the talk card), `turn:0` no page turning | |
| `snap` | the book snaps shut (.15 s, play your sound at .13), he looks up, then holds it closed against his chest | | |
| `private` | hugs the closed book and looks at a lamp ("that page is private") | `side` | |
| `write` | the List on the left arm, pencil in the right paw, tongue in the corner of the mouth | | |
| `kneel` | goes down on one knee in .6 s, basket towards whoever stands behind him (**you** turn his back to the player), head looks round | `k` 0..1 = you drive it, `look:0/1/-1` | |
| `carry` | both paws on the straps, a little forward: for somebody in the basket. Stands, walks, runs (tongue flies, bells) | | yes |
| `shout` | rings a paw over his head, the other beside the mouth: the bell button of the ride | | yes |
| `coal` | carries the lump with the bow in both paws | | yes |
| `give` | holds the lump out to you | | |
| `hide` | both paws before his eyes, so nobody can see him | | |
| `peek` | leans out to one side, one paw on the post, goes back, looks again | `side:1` = his left, `-1` = his right; `k` 0..1 = you drive it | |
| `sweep` | sweeps with the birch | | |
| `pan` | small iron pan with smoking fir, the other paw waves the smoke on | | yes |
| `toss` | stands like a post, eyes shut, arms a little out | `lean` metres, + = his left, up to .35 (moves the horns: his help); `peek:1` = one eye open, looks up | |
| `hug` | 1.45 s stiff as a board, then the arms come round and he smiles. Play `krbell` at 2 s | | |
| `knock` | three knocks with a horn at **.35, .65, .95 s** (he stands 1.1 m before the door) | | |
| `shoe` | bends down and ties a shoe he does not have (Jan 6) | | |
| `point` | points up and out ("look at that chimney") | `side`, `up` 0..1 | |
| `pockets` | pats all his pockets. He has none | | |
| `null` | his own stance: birch in the right paw, lump with a bow on the left | | yes, keeps the birch |

`st.pose='wave' / 'seat' / 'nap' / 'hop'` and the parcel `st.box` work as for everybody. A run without a pose (`st.run=1`) swings the arms, the tongue flies over his shoulder.
Verbs of his plan: let your frame call `kr.pose(KRV[n.verbOfPlan])` instead of giving him town verbs (set his `THV` values to `null`):
**Doors:** while he walks within 1.4 m of a door lower than 3.7 m he ducks by himself, horns first (3.4 m high becomes 2.75). Nothing to call.
**Talking:** people of the town do not turn to the player by themselves. Turn him (`KR.face`) when his card opens: from behind the basket hides his face.
`KRV={krlist:'list',krread:'list',krcoal:'coal',krsweep:'sweep',krsmoke:'pan',krmeet:'list',krpeek:'hide',krcake:null,krlurk:null,krwait:null,krrun:'boo',krsplit:null,krice:'give',krwood:null,krmend:null}`

Faces come with the pose. Without a pose `st.eye`, `st.mouth`, `setFaceB18`, `castTalk` as for everybody (the pose wins while it is on).

First meeting (STORY 5.0), all of it: `pose('list')` ... 1.4 s `pose('snap')`, `emoteB18(g,'!',1.4)` ... 2.4 s `pose('boo')` ... 5.2 s `pose('shy')` ... 9 s `pose(null)` ... the lump: `pose('give')` ... `pose(null)`.
YOUR PAGE: `pose('list',{up:1})`, the back is found: `pose('snap')`, 1.2 s later `pose('private')`.

## 2. Things in his hands
`kr.hold(what)`: `'birch'`, `'lump'`, `'birch lump'`, `'none'`, or `null` = the pose decides (normal). Book, pencil and pan come and go with `list snap private write` and `pan`; you never have to show or hide anything. While you give somebody the lump away: `kr.hold('none')` or `'birch'`.
The town's shared props (red book, broom, mug, umbrella) can not appear on him: their place in his hand is switched off, also in the rain. **No edit of `tProps` is needed.**
`kr.sock=1` = the Christmas sock on his left horn (Dec 25 to Jan 6). `kr.nb=1` = without the basket (it is off by itself when he sits or sleeps).

## 3. Points on his body
`kr.at(name[, Vector3])` = that point in the world, now: `seat rim mouth tongue book pan lump handR handL bell crown horns hornR hornL eyes`.
Smoke for the pan: puffs from `kr.at('pan')`. Emotes over the head and speech bubbles need nothing (see 6).
`kr.jingle(seconds)` shakes the three bells (sound is yours).
Joints, if you need them: `g.userData.wk.R` (`pv ch hd arms fore hand legs shin foot`, 0 = his right) and `R.xj[kr.J.tong]`, `[kr.J.tong+1]` the two of the tongue, `R.xj[kr.J.bell+0..2]` the bells (0 the big one), `R.xj[kr.J.bask]` the basket.

## 4. Somebody in the basket
`g.userData.seat` = `[x,y,z]` in his body space (where the soles of the guest stand) with `.joint` (the chest joint), `.local` (the same point in that joint), `.rim` (1.0: the rim above the soles), `.rx .rz` (.66 .36: half the room inside).
**The guest stands in the basket, he does not sit**: a guest of 2.3 m shows head, shoulders, hands and the upper part of his pack; his face looks over Krampus's head between the horns, his crown is at 3.3 m. The coal makes room by itself.
```js
// every frame, AFTER Krampus has been moved and posed; k 0..1 = the hop in (.8 s), then 1
kr.pose('kneel');                                   // before the hop, 0.6 s
kr.carry(visitor, k, {x:YOU.x,y:visitor.position.y,z:YOU.z,ry:YOU.yaw});   // sets place and turn of the guest
visitor.userData.st.basket=1;                       // both hands on the rim, legs still. 2 = one arm up in the air. 0 at the end
kr.pose('carry');                                   // stands up again and goes
kr.guest=0;                                         // at the end: the coal is back
```
`kr.carry` writes `position` and `quaternion` of the guest. At the end set `visitor.rotation.set(0,yaw,0)` yourself. The body of the walker is set again by the game each frame, so call it after `updateYou` and after the people have moved (a hook behind `b19Frame`).

## 5. Rings on his horns
`kr.ring(mesh, i, k, n)`: i 0 = his right horn, 1 = his left; k 0 = at the tip .. 1 = where it comes to rest; n = how many already lie on that horn. Puts the mesh on the head joint, in place and turned round the horn, so it goes with every movement. The mesh: a torus in its own xy plane, `new THREE.TorusGeometry(.2,.035,8,18)`. Where to aim: `kr.at('hornR')`, `kr.at('hornL')` (tips), `kr.at('tongue')`. Spin it with `mesh.rotateZ(a)` after the call. Take it off: `mesh.parent.remove(mesh)`.

## 6. Size
Crown 2.62, horns 3.38, basket up to 1.3 m behind his middle, belly .75 before him, 1.6 wide (basket and wool), about 2.1 with birch and lump in his hands.
- **Speech bubbles** are drawn by `chTop(o)` at `userData.top + .32`. `top` is set to 3.12, so a bubble stands 6 cm above the horns.
- **"!", heart ...** `emoteB18` reads `userData.emY` once, when it makes the sign for that body. `emY` is set to 2.98: the sign stands **between the horns**, inside the heart they make.
- Talk camera reads `userData.wk.hatY` (2.62, the crown without horns). Room for others and the soft shadow read `WKIT.wkRad` = .8 for him (`flShove` keeps you 1.2 m from his middle). Taps: the box of the kit, 1.24 wide, 3.12 high.
- Never write 2.5 or 3.4 in the game: `g.userData.top`, `kr.at('crown')`.

- Rooms: stands under every ceiling and lamp I tried (cafe, library, Mocha's house); on a cafe chair the basket is off and he fits; doors see 1.
- Triangles: near 13,496 drawn, with the book 14,106, with the pan 14,582, on a chair or without basket 14,830, far 1,195; always one mesh, one draw. What does not show stands at the end of the index and is left out by `drawRange` (`u.krR`): do not set `drawRange` of his mesh yourself.

## 7. Changes to this page
- v2: basket larger (its rim stands behind both shoulders), guest stands 26 cm higher, so `seat` and `rim` have new numbers; read them, do not copy them. New: he ducks at low doors, `K.nb`, poses that do not walk wait. All names of v1 are unchanged.
- v1 first version.
