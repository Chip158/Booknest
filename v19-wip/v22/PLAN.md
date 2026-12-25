# v22 BUILD PLAN: the town takes your hand

S = /tmp/claude-0/s/506499491324/scratchpad · V = S/v22 · W = V/plan-work (tools and start files of this plan)
Units are game units, north is -z, the water is west (-x). Yaw of the camera: 0 looks north, 1.57 looks west, -1.57 east, 3.14 south.
**Find places in the code by their text or function name, never by line number.** Where a card says something else than a report, the card wins. Written Dec 24, 16:10 Pacific.

---

## 1. One page for the lead

**What is wrong, in one sentence.** The town is beautiful, but you walk through it alone, in the dark, behind a camera that films the pavement, next to a ghost who leaves without a word.

**What we do.** No new places. Seven people brought running samples, and I joined all of them, first with Krampus's core (0 errors in my runs on Oct 20, Dec 22, 24, 25, Apr 20, and a new game on Jul 20), then with his whole new version of 15:45 and the speed patch (0 errors on Dec 24). So this round is not about inventing. It is about finishing eight things completely.

| Key | Card | What the owner will notice |
|---|---|---|
| `crowd` | The streets are full | Neighbours with umbrellas and dogs, keepers at their doors, a small tram he can ride |
| `light` | Light falls on things | Warm lamps on deep blue nights, neon lying in wet streets, a glow on his phone for the first time |
| `yule` | Lights over the streets, and Christmas | A roof of lights over Main Street, carol singers, and tomorrow morning a tree, a fire and a present in his own cabin |
| `eye` | A camera that shows the town | He walks with one thumb and sees roofs, the Needle, the wheel. Hands off: the phone becomes a living postcard |
| `glass` | The empty screen | Ten things on the picture become two, doors open without a black screen, he taps the thing itself |
| `hand` | Hand in hand | Mocha stops, holds out a hand, "come with me?", and they walk under one red umbrella. When he comes back Mocha runs to him |
| `door` | The small door at number 13 | A door exactly Mocha's size, and his name pencilled on the wall since 1926. The first big question in the game |
| `play` | Three things to get good at | He draws a glowing heart on the frozen lake, plays a real arcade machine, pours real latte art |

Then **join**, done by one person: repairs, Krampus, speed, tests.

**The thread through all of it is one red umbrella.** Mocha gives it to him on Christmas morning (`yule`), they walk under it (`hand`), and it is already in the pictures of 1926, 1951, 1976 and 2001 (`door`). Nobody explains it.

**Measured with everything in at once** (section 12): 83 shader programs on Christmas Eve (limit 84), all eleven street views inside the limits of section 12 (Mocha's gate is the tight one), 0 errors.

**What only the joined town showed** (my pictures: `W/shots/eve.png`, `morn.png`, `apr.png`, `hh.png`, `rooms.png`, `evebuild.png`, `signs.png`). These are now in the cards:
1. **His cabin on Christmas morning is an empty brown floor with a black void above it.** No tree, no present, a cold fire. `yule` does this first.
2. The paper tags lie on top of the speech bubbles: "Take his hand" covers "come with me?".
3. A neighbour stands right in front of him in the living postcard.
4. The new light bleaches the signs: FARMERS MARKET, Drizzle Threads and Public Library are hard to read.
5. On Main Street at (10, 3.5) and at Mocha's gate the camera swings about 2 radians round to his face although he stands still.
6. The small door stands exactly where Mocha's desk goes. There is a free piece of wall behind the light bulb.
7. Two samples use the same name `EYE`. Joined as they are, the page does not start. Already cured in the start files.

**Tonight is Christmas Eve, and v22 will not be ready before it ends.** My advice: before 19:00 send him one more test link: link 13 plus Krampus, without the new camera and screen (they are not ripe). One command makes it in 6 seconds. With `V/krampus/join/town.html` of 15:45 it started clean at Dec 24 18:30, 19:30 and Dec 25 7:42 (`W/jeve2`, picture `W/shots/evebuild.png`); nobody has played it through:
`cd W && SKIP="eye glass" KRTOWN=V/krampus/join/town.html ./with.sh none x <out> site` (write V out in full).
In that build change one number in the light block, `bloom:1.15` to `bloom:.7`: the market sign gets a little easier to read (`W/shots/signs.png`, first against second). Known and left as it is tonight: two sets of strings, Christmas poles near the lens. The real v22 aims at **Christmas morning, 7:00 Pacific**.

**Three decisions I made for you, say no if you disagree**
- **Law 1 (Mocha decides).** Allowed as a *reflex*: how fast and where he floats, his pose, his words, `G.startle`. Without being asked at most 8 seconds and once in 15 minutes. Longer only inside something the player accepted (a walk) or inside an act Mocha chose himself (the measuring, where `G.timer` may be stretched to 60 s). `G.act`, `G.target`, `G.mode` are never written.
- **The approved autumn look stays by day.** The new low sun and slate rain run at full strength from December to February. For the other seasons they are built, set to a third, and shown to the owner as a pair of pictures first.
- **Sharper picture (2.0) is a switch in settings, off.** 60 pictures a second while walking is on, as the speed sample does it. Both together are too much for a phone nobody has measured.

**Ask the owner for one thing:** a screenshot of the line "how is your phone doing" in settings (join, step 6). It is worth more than all our numbers.

### How it should feel, from the first second
| Moment | What happens now | What happens in v22 |
|---|---|---|
| First ten seconds | A purple picture for 15 to 20 s | The last view he saw, at once. It comes alive in place |
| First minute | Cards | Nothing asks for anything for 60 s. If Mocha is near he runs up and hugs him. After 9 quiet seconds at most one card: Krampus |
| First ten minutes | Walks alone, hunts buttons | Mocha holds out a hand, they walk under lights and past neighbours to a place Mocha chose |
| A normal evening | Ten things to read | Skate one line, beat BOB, pour a cup, ride the tram home, put the phone on the desk as a postcard |
| Christmas morning | Empty cabin | Tree, fire, snow outside, a knock: Mocha with a long thin present |
| Day 30 | A coin jar | A new ladder and swept ice every day, one clue a week about the small door, neighbours' favourite cups |

---

## 2. Rules for all eight cards

### 2.1 How we work so that it merges
1. **Your start file exists.** `W/start/<key>/src/*.js` is the sample already cut for your card, `W/start/<key>/town.html` is `V/base.html` plus only your blocks. Copy the folder to `V/build/<key>/` and work there. All pieces (your eight and the repairs) were started alone, and all together with Krampus: 0 errors.
2. **You deliver alone and test together.** `V/build/<key>/town.html` = base + only your own code. To see it with everybody else's: `cd W && ./with.sh <key> V/build/<key>/town.html V/build/<key>/all` (6 s). It joins all start files with yours in place of the old one, puts the new people and Krampus in (a snapshot of his town, `W/start/kr`; a newer one with `KRTOWN=<file>`), and prints collisions. **Any line "COLLISION" is your bug.** When a card is finished it writes an empty file `READY` in its folder. From then on `with.sh` takes the finished version for everybody.
3. **All your code stands in your one block** directly before `BOOT.done();`, between `// ==== V22 <KEY> ====` and `// ==== V22 <KEY> END ====`. Only `light` has a second, early place (before the POL3 comment). Everything old is changed by wrapping (`const f=x;x=function(...){...}`).
4. **Names.** Top-level names only with your prefix: crowd `PX`, light `LUM`/`lum`, yule `YL`/`yl`, eye `EYE`/`ey`, glass `DOR`/`TAG`/`gl`, hand `HH`/`HG`/`hh`/`hg`, door `V2D`/`PU`/`dr`/`pu`, play `SK`/`LAD`/`LTE`/`pl`. Taken by others: `KR* kr* KP* kp* KL* krl*` (Krampus), `SPD* spd* S60 SLW SH FSTA SPW LAST` (speed), `OEY` (repairs). Everything else goes inside `(()=>{ ... })()`. **Trap:** the page is not strict code. A `function frame(){}` inside plain `{ }` replaces the game's own `frame` and the town stays black without an error.
5. **Asking for a neighbour card that may be missing:** `try{void HH}catch(e){window.HH={stub:1,on:0,...}}` as the first line of your block (the start files have it). `typeof` is not enough: it throws when the name is declared further down.
6. **Lines nobody edits:** the 35 places that `V/audit/speed/mk.py` patches at the end (look for your text in that file before you touch an old line), and the ones owned in 2.3.
7. **Measure with `node W/meas3.js DIR fall|snow|eve|morn|rain|spring|summer`.** The old `meas2.js` and `moments.js` look in the wrong direction as soon as the new camera is in: it steers by `CTL.h`, not `camS.yaw`. For a still view set both, and hold the postcard off with `EYE.rest.idle=0`.
8. At most one browser per person at a time, closed when you think. Six for the whole machine.

### 2.2 The words the cards share (frozen now; the owner may add, never rename)
| Name | Owner | What others may do |
|---|---|---|
| `window.__PX` = `{ready,P,foc,role(r,x,z,ry,kid),take(p,'lamp'|'book'|'gift'|'bag'|'umb'),drop,put,off_,turn,kid,pk,tick,TH,TB,ell,tub,box}` | crowd | `role` gives you a passer-by for a part (`r.step(p,dt)`, `r.arm(p,arms,t)`, `r.sp`), returns null when nobody is free. **crowd moves `role` from `2-eve.js` into its own file with the same signature.** yule keeps `if(!PX.role)PX.role=...` |
| `PX.want(n)` new | crowd | yule asks for free people in advance: `PX.want(18)` from 16:00 on Dec 24 |
| `PX.TR` = tram `{x,you,hold}` | crowd | anybody sets `PX.TR.hold=T+2` each frame to make it wait |
| `LUM.add({x,z,r,c,i,k,n,w,l})` new | light | one more light in the light picture: place, reach, `THREE.Color`, strength 0 to 1, `k()` = how much it is on. Same as `LUM.span.push`, which stays |
| `EYE.a`, `EYE.rest.on` | eye | read only. The new camera steps aside by itself whenever a `CAM.push` layer is on. So: a scene with its own picture uses `CAM.push` and nothing else |
| `V21.act` entry gets **`at:()=>[x,y,z]`** and `ic:'🚋'` | glass reads it | everybody who adds a button gives it. Without `at` the tag goes to the fixed place at the bottom |
| body classes `hhon skon sktop v22rest krcine` | their owners | glass hides tags and buttons while one of them is on |
| `HH.on`, `HH.inv`, `hhD()`, `hhName()`, `hhSay(list)`, `hhMeet`, `hhLate`, `hhVb`, `hhHook`, `hhPl(id)` | hand | door wraps `hhMeet` and `hhLate`. Signatures stay as in the start file |
| the red of the umbrella `'#c4473a'` | hand | yule and door use the same number |
| `S.xm.u` (he owns the umbrella) | yule | hand and door read it |
| `KR.on`, `KR.busy()` | Krampus | nothing of ours starts while true. Guard with `try` |
| `V22DAY.push({...})` | play | one line for the Today card, see card play |

### 2.3 Old lines that may be edited, and who owns them
| Text to look for | Owner |
|---|---|
| `at(t=Date.now()){const sp=wxDay(` in `WX` (snow on Dec 24 after 16:00 and Dec 25 from 6 to 11) | yule |
| `Camera follows behind you` (settings) and the line that sets `SET.camFollow=false` | eye |
| `id="gfxRow"` line (one new row under it) | light |
| the two arcade loops `for(let i=0;i<4;i++)` at the cabinets, the glow in the lake-ice line of `pxSea` | play (already in its start file) |
| the ten edits of `V/audit/eyes/patch.py` | join. In the start file `fixes` |
| `tProps`, the first `V21.treeNo.push(`, `from:'Tamarack',text:tamByeText` | Krampus |
Everything else: wrap.

### 2.4 Budgets for every card
0 new shader programs (only `light` has its one, already counted) · at start at most 10 ms, everything else in late steps of at most 8 ms (`V21.tick` or `BOOT.late`, first step not before 1.5 s) · 0 lights · new pictures (textures) at most 4 MB per card · save at most 1 KB per card, small, optional, with a fix function on load and in `svUnion` (pattern: `V/krampus/core/src/3-save.js`), nothing old changed · a body that moves by itself and throws a shadow gets a mesh name and is reported to join for `SPDMV.N`.

### 2.5 Leave room for Krampus
His places: Lantern Square (-37.6, 30.2) radius 2.5 · Maple Row (42.9, 55.9) and Mocha's mailbox (45.2, 54.35) radius 2 · caboose (142.2, 25) · platform (147.6, 12). On Dec 24 from 16:00 to 23:15 he may ride with the player in his basket through Drizzle Alley (x -22.2), along Main Street and to Maple Row: keep |z| < 2.2 free of fixed things, and let tram, lantern walk and children wait while `KR.on`.

### 2.6 Done means
0 console errors, `FL.err` 0, on: Dec 24 19:30, Dec 25 8:00, Oct 20 11:00, Apr 20 17:30, Jul 20 14:00 new game (script `W/ok.js`) · in rain and snow · with save14 and `B12.save.json` · `S/m7/dl2.js` prints GONE 0 · `S/v20/tour.js` passes on the joined copy · eleven views within section 3 · your film looked at with your own eyes at 390 x 844, dsf 2 · a list of edited old lines, saved fields, moving bodies, and what you did **not** prove.

---

## 3. Card `crowd`: the streets are full

**Goal.** Look in any direction on any street at any hour between 7:00 and 22:30, and somebody is there, doing something, and it is never in your way.
**The film that proves it.** 40 s walk from the market corner (-43.5, 3.6) along Main Street to the cinema (40, 5) on Oct 20 at 17:30 in light rain: umbrellas, a dog, Hank wiping his window, two people talking, the tram passes and rings once, somebody waves. Nobody ever stands between the lens and him.
**Start from** `W/start/crowd/src`: `1-crowd.js`, `2-residents.js`, `3-tram.js`, `9-start.js`.

**1. The pool (first)**
- 36 passers-by instead of 24. Use a `Uint32Array` index list when `renderer.capabilities.isWebGL2`, else stay at 24. Keep one mesh, one bone list, one shadow mesh.
- Numbers about (`want()`): 5:30 to 7: 2 · 7 to 8: 6 · 8 to 10: 10 · 10 to 17: 13 · 17 to 20: 14 · 20 to 21:30: 10 · 21:30 to 23: 6 · night: 1. Rain x .75, battery saver x .5. `PX.want(n)` keeps n people free for a scene: they walk off, they never vanish in the picture.
- Build in steps of at most 8 ms (the longest now is 57 ms: cut `things()` and `finish()` by kind and by attribute).
- People beyond 9 units are posed every second frame, beyond 25 every third.

**2. Never in the way**
- `aside()` stays. Add: nobody stops within 3.2 of the lens or within 1.4 of the line from the lens to him, and while `EYE.rest.on` everybody in that lane walks on within 2 s.
- The same for residents: while one stands in that lane and nearer than 4 to the lens, his picture is shifted sideways by up to 1.2 (the drawing only, not `T.n`).
- Nobody stands on (2.2 around) Krampus's places.

**3. A tap on a passer-by.** `PX.hit(ray)` returns the person or null (glass calls it). He turns, waves 1.8 s, one line in a bubble. 48 lines: 12 for any day, 6 per season, 6 rain, 6 snow, 6 night, 6 for Dec 20 to 26. Never a name, never a card, never saved.

**4. Neighbours he knows are outside**
- Keepers at their own door as in the sample (at most two, he within 26, 35 to 65 s). They do something worth watching, chosen by season and shop: sweep · shovel snow · wipe the window · water the box · write on the blackboard · carry a crate in. Existing hand things only (`TProps` broom, cloth, can, crate).
- **Service first:** a customer within 4 of the door, you with an open shop, or Mocha arriving: the keeper is back at the counter within 3 s. Test with café, bakery, books: walk in five times while he is outside.
- 11 pairs who meet stay. **Evenings:** 8 of the 33 get a walk or a bench between 19:30 and 22:15 instead of `rest` (wrap `tPlan`; mark the block `v22:1`, never touch a block somebody else marked). Goal: at 21:30 at least 8 residents outdoors (today only 6 to 11 of the 33 are to be seen at all then, indoors included).

**5. The town's events are no longer posters.** During the hours of `TOWN_EVENTS`: the host (`e.host`) stands there by his plan, and 5 roles from the pool.
| Event | Place | What you see |
|---|---|---|
| Tue trivia | (-39, 7.6) | Rosalind with cards, 5 sitting or standing, one hand goes up, laughter |
| Wed story hour | library door (26, -9.5) | 15:45 four children go in, 17:00 they come out |
| Thu art walk | (-23.5, 30) | three easels (one mesh, 300 triangles), people step back and tilt their heads |
| Fri film night | cinema door (40, 8.6) | a queue of 5 from 19:05 to 19:35, then they go in |
| Sat market | (-34.5, 37.5) | baskets, Gus and Hank |
| Sun open mic | (-15.5, 6.6) | one sings (mouth, sway), 5 listen and clap |
No game and no button here. That comes next round. **Dec 24 is a Thursday:** that evening the art walk gets only its host and two people, the rest of the pool belongs to `yule`. On Dec 25 no event people at all.

**6. The tram**
- Stops: x -43, 13, 43, 84, 121. Runs 6:30 to 22:30, 7 s stop, at most 5.2 fast. Only things within 1.75 of the rails stop it. People step aside; if *you* stand there it rings once and waits as long as you like. It also waits while `KR.on` or `PX.TR.hold>T`, and then at the next stop, not in the middle of the street.
- Stop signs: move from z ±3.25 to the building line z ±5.3, at least 3 from any door, and at most 2.2 high.
- **The ride camera shows the street, not the roof:** stand the lens beside the tram, 5.4 behind him, 2.6 above the floor, 3.1 to the open side, look 9 ahead at height 2.0. At most 15 % of the picture is roof. Every 14 s it changes the side. The finger may turn it.
- Act: `{id:'tram',at:()=>[x,2.6,z],label:'Hop on the tram'}`, on board one button "Step off". One picture for the album in the middle of the ride (as at the wheel ride).
- Mocha may like it: one more offer in his list, `doing:'riding the little tram'`, weight .6, only by day. If that needs more than an hour, leave it out and say so.

**Sounds.** Bell at most once in 9 s, within 34, gain .4. Voices never. **Budget:** crowd +1 draw and +1 shadow draw, at most 14k + 5k triangles; tram and rails 5 draws, 6k; `PX.ms` at most 1.6 on this machine in the full evening scene.
**Save:** nothing. **Bodies for join:** `pxsh`, `tram`.
**Tests:** `V/audit/alive/work/count.js` again: average at least 1.5 people a picture, 0 place-hours empty from 7 to 22, on Oct 20 and Dec 24 · stick run of 5 minutes through all streets: he never gets stuck on a person · tram 10 rounds with people on the rails · 60 minutes: number of people, bones and shapes constant.

---

## 4. Card `light`: light falls on things

**Goal.** At night every lamp, window and sign lights the walls, the trees, the people and the ground, and the phone finally glows. Signs stay readable.
**The picture that proves it.** Eight views before and after at dsf 2, Dec 24 19:30 and Nov 10 20:00 in rain (`V/audit/light/rig.js` makes them). Plus the four signs close up.
**Start from** `W/start/light/src`: `0-early.js` (shader patches T, v, q), `1-light.js`.

1. **Signs first.** In my joined pictures FARMERS MARKET, Drizzle Threads and Public Library bleach out. Rule: letters against their board at least 3 : 1 in brightness at night, measured in the picture at the market corner (-43.5, 3.6), threads (-33, 43), library (26, -8) and café (-30, 3.6). I tried the numbers of the sample (`W/shots/signs.png`): glow .7 helps a little, the strength of the light picture does nothing here, and even without glow the board stays too bright. So the board itself must come down: lit sign faces start at x .62 after dark, glow threshold .80 to .88 at night, glow strength .7 to .85.
2. **`LUM.add` and `LUM.span` live here** (create the list in this block; the strings card only fills it). `LUM.list()` includes them and is rebuilt when their number changes.
3. **Calmer square.** Between x -50..-10 and z 22..46 the many small lamps together may give at most .55; snow in the gaps between lamps stays blue (red minus blue at most 20 of 255).
4. **Steps, not stops.** The picture is redrawn into a second canvas in slices of at most 3 ms and swapped when complete. List and first drawing happen after the town is on the screen.
5. **Lamps come on in a wave** from the water to the station within 40 s at dusk (order by x, already follows `POOLS.k`). In a power cut only candles, lanterns, the moon and the tram stay.
6. **Rain and fog:** slate blue by day, windows and strings on (`luxNow`, `lampTick` as in the sample). Wet streets carry the neon. **Keep the limiter**, or the reflection feeds the glow until it burns out.
7. **Low sun:** full from Dec 1 to Feb 28. In other months `LUM.cfg.day=.35`. Make one pair of pictures for the owner (Oct 20, 17:30, .35 and 1.0) and save it as `pic/ask-autumn.png`.
8. **High and Ultra** keep their own bloom but hand it to the wet streets too. No error, no double glow. Rooms keep their own light, glow there .45.
9. **Small things that belong to light:** the conservatory at night gets two lamps (`LUM.add` + `glowPt`) so the palms are no longer spiders of neon, its door gets a frame and a handle · Cedar Lake and the Sound in grey light no longer look like crazy paving (foam cells at most a third as strong when `WEATHER.over` > .5) · the fountain bowl gets moving water like the lake. All inside existing materials.
10. **Settings:** one row under Graphics: "Sharper picture. Small signs become crisp, the phone gets warmer." Off. On: drawn at 2.0 instead of 1.5 (only where `devicePixelRatio` is 3). The small sharpener (.55) is always on at the phone level. When the phone is slow, the order in which things go is: glow, then 2.0, then the old steps of `fsAdapt`.

**Never:** real point lights, a second drawing of the town, more halo sprites, lifting the whole night when one corner is dark (hang a lamp there). Mocha takes at most 42 % of a lamp's colour and stays the whitest thing in the street.
**Budget:** +1 program (the glow, already in the 83), 0 draws except 7 tiny passes, about 2.3 MB.
**Tests:** middle brightness of the lower half between 45 and 150 in all eight views · power cut on and off · room in and out · phone, high, ultra, saver · graphics context lost and back · `LUM.err` empty in all seasons.

---

## 5. Card `yule`: lights over the streets, and Christmas

**Goal.** A town that hangs up its lights together, all year in a different dress. And Christmas morning in *his* cabin.
**The film that proves it.** Dec 25, 7:40: he wakes in the cabin: fire, tree, snow in the window, three presents. A knock. Mocha floats in with something long and thin. He pulls the ribbon with his finger. It is a red umbrella. "for two." Second film: Dec 24, 19:30, from (10, 3.5) looking west, 20 s.
**Start from** `W/start/yule/src`: `1-strings.js` (the light sample's strings), `2-eve.js` (the alive sample's Christmas Eve).
**Order of work: 1, 2, 3, 4, 5. Part 1 must be ready even if nothing else is.**

**1. Christmas morning in the cabin** (today: an empty floor, see `W/shots/rooms.png`, right)
- **Dec 20 to Jan 6:** a fir in the cabin with lights and a star, built by `xmasTree(...)`, about 2.6 high. Take the first free of the world places (36.2, 77.2), (45.0, 77.2), (35.4, 72.4), (45.4, 72.4): free means no furniture of his within 1.1 and none in the way from door to hearth. Two stockings on the mantel. A wreath on the door. Never move his furniture.
- **Dec 25 from 5:00:** the fire burns (`S.you.home.hf` until 12:00, only if nobody lit it later), it snows from 6 to 11 (`WX.at`), three presents stand under the tree:
 | | From | What | How |
 |---|---|---|---|
 | long and thin, red paper | Mocha | **a big red umbrella for two** (`YOUX.xmb`, tag `keep`, cannot be sold or given away) | tag: "for {me}. it's for two. love, mocha" |
 | square, brown paper, stamps | the whole street | one cozy piece from the catalog he does not own, worth up to 60 coins, into his storage with `putItem` | tag: "from everybody on Maple Row. Wendell did the bow" |
 | flat | his own town | a print of his best photo with Mocha in a frame (existing `PHOTOS`; none yet: a drawing of the cabin by Mocha) | hangs on the wall as any framed picture |
 Krampus's lump of coal is his own business, do not touch `krx`.
- **Opening is a gesture, in the room:** the camera goes close, you pull the ribbon sideways about 120 px, it slides off, the lid hops, light falls on his face, the thing rises and turns once. 6 s each. No full-screen card.
- **Mocha comes by his own choice:** wrap `holCands`: after his act `presents` is done, on Dec 25 between 7:30 and 13:00, add `vyAct({w:9})` with `doing:'bringing you a present'`. He knocks, comes in, says "open it. open it. i'm not looking. i'm looking", watches, and when it is the umbrella: "it's for two. i measured". If the porch sign says "napping" (`ubVeto`) he leaves it at the door. If he opens it without Mocha, Mocha asks about it the next time they meet.
- **Nothing is lost:** the presents wait until Jan 6, whenever he opens the game. New game in that time: the same from the second morning on. After Jan 6 Mocha gives the umbrella on the first rainy walk instead (hand asks `S.xm.u`).
- The umbrella then leans beside the cabin door (one mesh, 120 triangles).
- **First evening of any new game:** the fire is lit when he comes in for the first time (bit in `S.xm.o`).
- Save: `S.xm={y:2026,o:bits,u:0|1}` with `xmFix`; in `svUnion`: larger year, bits joined.

**2. One system of lights over the streets**
- **Delete** from `2-eve.js` the poles, strings and stars over Main Street (`PXX`, `str(...)` between them). Two systems hang there now.
- **An end hangs on a house when there is one, not on a pole in front of the lens.** Fronts on Main Street from the place table, checked against collision in the running town (north side z / south side z; 0 = no house):
 | x | -27 | -13.4 | 3 | 12.5 | 22 | 31.5 | 41 | 50.5 |
 |---|---|---|---|---|---|---|---|---|
 | north | -6.8 (market roof) | -9.8 | -9.8 | -9.8 | 0 | 0 | -11 | -11 |
 | south | 8.8 | 8.8 | 0 (the tall tree stands at (2.7, 9.6)) | 9.9 | 0 | 9.9 | 9.9 | 0 |
 Where it says 0: a slim post at |z| = 6.6. Hooks at height 6.4, a little plate on the wall. Posts go into `COLP` with radius .18 and stand clear of doors (3) and walking lines.
- Between neighbouring spans run two crossing diagonals from Dec 1 to Jan 6: that makes the roof of lights in `BA-xmas.png`. In other months only the straight ones.
- Lowest wire 4.9, lowest tip of a star 4.4 (now 3.6). Bulbs nearer than 9 units to the lens: rounder shape, and their halo shrinks to a third (now they look like cut stones with a ball of fog).
- Other streets as in the sample: Fog Street x 19, 30, 46 · Maple Row x 31, 49 · Needle Way z -24 · promenade x -59.6. Lake: the 12 small lanterns only when there is no ice (in winter `play` hangs its own ten).
- **Dress by date, same count of triangles:** Dec 1 to Jan 6 fir, coloured bulbs, stars, snowflakes, wound lamp posts, lit firs, the Needle as the tallest tree · Jan 7 to Feb 28 warm bulbs with small snow caps · March to May white bulbs, every fourth a paper flower · June to Sep 14 coloured paper lanterns · Sep 15 to Nov 2 amber bulbs and paper leaves · Nov 3 to 30 plain warm.
- Every string, tree and bag row gives its light with `LUM.add`. Pieces of 40 units, only visible ones drawn.

**3. Christmas Eve on Main Street, Dec 24 16:00 to 22:45**
- The tree at (2.7, 9.6) with gifts and the snowman at (25, 8.6) stand from Dec 1 to Jan 6. Paper bags along both kerbs (z ±3.05) only when `nightAmt` > .3.
- **The singers are neighbours he knows:** Clem, Sol, Honey, Monty and Basil (who conducts) from 17:00 to 21:30 at x 1.0 to 4.4, z 4.8 to 5.6 (by `tPlan`, marked `v22:1`). 8 listeners from the pool, two with children, one with a dog.
- **They sing.** Three old free tunes with the game's own synth, as humming and a small music box: Silent Night, Deck the Halls, O Tannenbaum. One verse, then at least 4 minutes of quiet. Gain at most .25, heard only within 14 of the tree, faded in and out. Nothing recorded.
- **Lantern walk** at every half hour from (-40, 0) to the tree, two by two, 8 people. Walk beside them within 3 m and somebody hands him a lantern. It waits while `KR.on`.
- Snowball children: narrow and deep, x 24.4 to 26.6, z 4 to 9. A portrait picture is 4 units wide.
- Mocha gets one more offer: `HA`-like, "walking with the lanterns", weight 2.2, 17:00 to 21:30. His choice.
- All people come from `PX.want(18)`. If only 10 are free, drop in this order: children, half the walkers, listeners.

**4. The days after.** Dec 25 to Jan 6 lights and trees stay, the singers do not. Jan 7 at 5:00 it is taken down, and one Today line says so.
**5. New Year's Eve, 23:20 to 0:20:** 14 people from the pool at the foot of the Needle (6, -60) and on the promenade look up, count down in bubbles from ten, and wave at midnight. Fireworks and Mocha's own plan exist already.

**Budget:** Main Street on Dec 24 at most +8 draws and +30k triangles against the base (allowed there: 215 / 320k), all strings of the town together at most 70k triangles. **Tests:** Dec 19, 20, 24, 25, Jan 6, Jan 7, Mar 1, Jul 4, Oct 1 · new game on Dec 24 and on Dec 25 · save14 and B12 · open presents, reload, open again: nothing twice · decorate mode with the tree in the room · the light picture missing (`LUM.stub`).

---

## 6. Card `eye`: a camera that shows the town

**Goal.** One thumb is enough. The picture always shows where he goes, and what is worth seeing there.
**The film that proves it.** The walk of `V/audit/feel/pics/1` and one longer: out of the cabin gate (40, 61), west along Maple Row, up Needle Way, west on Main Street to the market corner. **Only the left thumb.** Never longer than 1 s of blank wall, never his back filling the glass. Second film: hands off for 60 s at (20, 4) on Dec 24 at 19:30.
**Start from** `W/start/eye/src`: `1-eye.js` (walk, look up, postcard, sitting), `2-face.js` (the view of Mocha from the front).

1. **Keep these numbers** from the sample: lens 53, distance 8.3, pitch .21, look ahead .29 s, turning .62. A finger that looks wins for 2.2 s. Walking towards the lens nothing turns.
2. **Two faults I measured in the joined town:** at (10, 3.5) looking west and at (40, 56) looking north the view swings about 2 radians round although he stands still (Dec 22, Dec 24, Jul 20). Cause to look for: `flPick` leaves the allowed angles when something thin stands behind him. Goal: in all eleven views of `W/meas3.js` the camera stays within .35 of the asked direction for 10 s (the script prints the wrong ones).
3. **What gets in the way.** Add to the obstacle list or let it dissolve when nearer than 4.5: the town tree (-23.6, 38.9, radius 1.6, height 10) · the tall tree (2.7, 9.6, radius 1.5, Dec 1 to Jan 6) · six street name boards at (1.3 | 59.7, 6.3), (1.3 | 59.7, -41.7), (1.3 | 72.3, 51.7) · the "visitors welcome" sign at the cabin · posts, lamp posts and tram signs within .35 of the line lens to walker · the pink house's chimney (seen from (11.5, 80)) · market stalls at (-30, 42). His back never nearer than 5.
4. **A stick held sideways** walks a wide circle today. After 1.2 s held within 30 degrees of sideways the turning falls to .25, so he crosses the street instead of circling.
5. **Arrivals:** after `V21.arrive` shows its picture, 1.2 s soft handover to the new camera, never a jump.
6. **Setting:** "The view follows me. While you walk, the picture turns the way you go." On for everybody (a new key `SET.eye`, because the old `camFollow` is stored as off). Off = the old camera, exactly.
7. **The living postcard** (`eyRest`, `eyPick`)
 - Starts after 11 s without touch outdoors, 3.5 s on a bench, never while a card, a talk or a scene is open. On benches it *is* "sit a while" (`r9Enter`): one thing, with the quieter music and the small happenings of that.
 - A frame is only good if: 260 draws and 300k triangles at most (measure the first drawn frame, drop it before it is shown) · nobody within 1.4 of the line lens to walker and nobody nearer than 4 to the lens · at least one landmark, lit window, person or water in it · free line of 5 units. Heavier frames were 346 draws and 497k triangles.
 - 22 s each, slow drift, soft glide of 4 s to the next. 30 pictures a second, after 5 minutes 20. Battery saver: one still frame, 10 a second.
 - Add to its list of things worth seeing: the lake, his own house, the tall tree, the tram, the singers' corner (weight 3 on Dec 24).
 - The first touch wakes it and does nothing else. For 3 s after that a small camera button lies at the bottom: "Keep this picture" puts the last frame into the album.
 - Mocha may drift in if he is near. He is never called.
8. **Rooms from eye height.** `inCam`: pitch .45 instead of .62 to .78, lens 53, he in the lower third. Above the walls no black: a dark timber edge and a deep warm brown in the living rooms, dark blue where the room has windows to the night. Look at all 23 rooms; if a counter hides him, raise only that room to .55.
9. **Talking:** `tkShot` tests five points of each head (centre, both eyes, chin, crown). If something is still in the way (Wendell behind the fence, Clem behind the leeks, Hollis cut off), hide that one mesh during the talk.
10. **Watching Mocha:** he comes towards us as in `2-face.js`. While he does something in a room the lens looks at the middle between him and `act.face`, pitch at least .5, never more than a third of wall (the case: "watching Otis plane a cedar board").
11. **Sitting down and standing up glide** (.34 s) on every kind of seat: bench, stool, café chair, rocker, wheel, ferry.
12. Landscape and 1280 wide. `prefers-reduced-motion`: no drift, turning .3, no glide.

**Do not:** rotate buttons, look stick, mini map, lens wider than 58 while walking (69 only when looking up), shaking, fading Mocha.
**Budget:** 0 draws, at most .1 ms a frame. **Save:** only `SET.eye`. **Tests:** `tour.js` in three sizes · 10 minutes of random stick through all streets: `EYE.err` null, never inside a wall · look with the finger while walking · postcard over 10 minutes in the four seasons, all frames on one sheet.

---

## 7. Card `glass`: the empty screen

**Goal.** The picture is the game. On the glass lie only the satchel and one small ghost. What you can do hangs on the thing itself.
**The film that proves it.** Dec 25, 10:00: from the cabin door to the café, in, talk to Juniper by tapping *her*, out again, all by touch, in 12 frames. Never a black frame, never a tag on a face or on a bubble.
**Start from** `W/start/glass/src/1-glass.js`.

1. **Calm screen** as in the sample (1.3 % of the glass). The stick appears under the thumb. For his first three walks the ring stays visible (`SET.gw` counts). Unread = the red number on the satchel, nothing else. Pinch replaces plus and minus. Wave and Sound live in the satchel. His line at the top shows 4 s when Mocha starts something new.
2. **Paper tags, rules of place**
 - `at` of the act wins. People: the tag hangs **below the feet** (26 px), never over the head, because bubbles live there. Doors: at half height beside the handle. Benches: on the seat.
 - A thing without a place ("Go see Mocha", "Decorate", "Go outside" far from the door) goes to the fixed place: centre, 76 % down.
 - Never on a bubble, a face, a sign, the satchel or another tag: test the rectangles, move down, else shrink to the round icon.
 - Hidden while: hand in hand (today "Mocha" stays on), any scene (`krcine`, `skon`, `hhon`), postcard, menus, doors.
3. **Doors without black** (`dorSnap`, `dorDraw`), in and out, all shops, Mocha's house, the cabin, the station, and the switch from watching to walking. Coins, name cards and tags wait until it is over. If the snapshot took more than 90 ms twice, use a warm fade of .25 s instead for the rest of the day. No black frame may be left anywhere: search for `#inFade`.
4. **Touch the thing.** People up to 32 away: he walks over and the talk opens. Mocha the same, never a switch of the view. Himself: his moods. Add: shop counter (walks there, opens the shop), his mailbox, the wheel, the fountain (coin), the tram, passers-by (`PX.hit(ray)`). A tap on empty ground still walks there.
5. **The card with the name of a place** does not come when the place's own sign is in the picture. Then only the hours, small, 2.5 s. White text needs its dark edge on a bright sky (`W/shots/apr.png`, third picture).
6. **Pictures to keep.** `p21Print` stays until he taps it. Below it: "hold to save". Holding opens the share sheet with the file (`navigator.share`), where that does not exist the picture alone on the screen so the phone's own long press works. Used by the lake, the cup, the wheel, the tram, the postcard.
7. **One thing at a time after the start:** nothing asks for 60 s. Then Krampus's question or the Today card, never both within 2 minutes. No "new in this version" card at all.
8. If time is left: when a sheet is open, move the aim so that he stands in the visible strip above it.

**Budget:** 0 draws, 3 small page elements, one copy of the screen per door (time it with the processor slowed 4 times). **Save:** nothing. **Tests:** every act in `V21.act` and every kind of `flPrompt` entry once, on a sheet: tag on the right thing · `tour.js` 390, 844 wide, 1280 · VoiceOver names on tags · Escape and back swipe still close things · old saves with the ring of the first three walks.

---

## 8. Card `hand`: hand in hand

**Goal.** Mocha never leaves without a word again. Sometimes he takes you along.
**The film that proves it.** `V/audit/mocha/sheets/1-hand-in-hand.png` again, but in the joined town with neighbours, lights and snow: invitation, hand, 60 m walk, through the door of the library, goodbye inside. Both faces visible in most frames, no post in front of them, no tag on the bubble.
**Start from** `W/start/hand/src`: `1-hand.js`, `2-hug.js`.

1. **Through doors.** When Mocha goes into a house you are inside with him (use the way `inStart` lets you in, same door, half a second later), walk three steps, then "okay. i need both hands for this part". Also stairs, crossings, the two piers. Stuck for 7 s: he waves and goes on, as in the sample.
2. **How often.** At most one invitation in 6 minutes, 6 a day, never twice for the same place in a row, never while you type, decorate, read, skate, ride or `KR.busy()`. The first of the day comes early: when he sets off within 12 and has not asked today, the 6 minutes do not count. "Walk with him" always works when you tap him on the way.
3. **The camera.** Faces for 12 s, the way ahead for 9 s, as in the sample. New: skip an angle when a post, a lamp, a neighbour or the tram is in the line to either face, and when the view has more than 260 draws (looking back at the market from Main Street had 385k triangles).
4. **The umbrella** only when it really rains or snows and there is no roof. If `S.xm.u`: it is *his* umbrella and he carries it ("you brought it!"). On tight turns lift it .25 so it does not cut Mocha's hat.
5. **Words.** 60 more lines in the voice of the sample, none longer than 60 letters: 12 places, 10 weather and season, 10 night, 8 crossing and people, 10 questions to you, 10 silly. `hhHere()` (true things from his diary at the place where they happened) at least once per walk when there is one.
6. **He sees you** (`2-hug.js`): after 15 minutes apart, or 4 hours since the last start. Not while `KR.on`, a card or a talk is open. 6 s, then he goes back.
7. **He gets a fright, and hides behind you.** `G.startle=1.2` plus a slide behind you for at most 4 s, then he peeks out. When: a dropped tray in the café, the train's horn within 40, a snowball near him, Krampus's boo (he says boo back). At most once in 20 minutes.
8. **Talk to me, not at me.** `v2Threads` says raw text cut at 90 letters: finish the sentence with the same repair as `f1Story` or do not say it · one hello per meeting (`wsBeat`), a new one only after 10 minutes apart · within 6 of you half as many thoughts, and one of three is a question to you (40 questions, each with two short answers as tags) · when he leaves without inviting: one short goodbye, a look back, a wave.
9. **His face is always seen.** Beanie .2 higher, tilted .16, .93 in size (sample). Look at all other hats from the front and low. **Upside down he is hollow** (`V/audit/eyes/pics/6-*.png`): close the bottom with a soft lilac underside, or let him tumble sideways.
10. Last, only if 1 to 9 are done: **he comes along with you.** You walk away, he is idle: an offer "tagging along with {me}", weight .8, he follows at your side. He may say "one more page".

**Save:** `S.hh={n,m,d,p}` as in the sample, with fix function and `svUnion` (largest numbers). **Budget:** umbrella 1 draw, 356 triangles.
**Tests:** search your block: no write to `G.act`, `G.target`, `G.mode` · 60 minutes fast forward beside him (`V/audit/mocha/src/hour.js`): every departure has an invitation or a goodbye, no line broken, thoughts at most half of all lines · all four seasons, night, rain, snow, new game · let go by stick at every moment · walk into every shop once hand in hand.

---

## 9. Card `door`: the small door at number 13

**Goal.** One quiet question he takes into the next day: why is Mocha's name on that wall since 1926?
**The film that proves it.** The measuring, started by Mocha himself on the evening of day 3 of a fast-forwarded game: 40 s, ending with the light in the keyhole and two knocks.
**Start from** `W/start/door/src`: `1-door.js`, `2-rain.js`. Uses `hand`'s names (2.2).

1. **Another wall.** At x -2.6 Mocha's desk will stand in front of it. Free is the piece between the shelf (ends about x -.9) and the blanket tent (starts x 1.35), behind the light bulb: `V2D.at=[.35,-6.6]`, board `V2D.bx=-.9`. Move his radio from `HMN.radio` x 1.05 z -5.75 to about (1.2, -4.4). Check with the empty house, save14 and a house with every piece of furniture.
2. **When.** From the second evening on, 17:00 to 22:00, he at home and you in the room: weight 9 (like his other once-only holiday acts), else 0. If it has not happened by day 6, he asks for it in a letter: "will you come by tonight? i need somebody with a pencil". Old saves: on the first evening he is at home with you.
3. **Finish the scene:** pencil visible in your hand, he stays inside the picture, beanie off while he is measured, total at most 45 s, the stick ends it any time and it starts again another evening from the beginning.
4. **The story, for all writers.** A ghost's sheet keeps his memories, and about every 25 years it goes in the wash. That is why he is so white, why he knows nothing, and why he loves rain. He has lived here four times. Each time one friend measured him: 1926 a woman with a lantern, 1951 a boy with a paper boat, 1976 Edith Marsh (already in the game: sweet peas up the drainpipe, a ladder she lent Wendell), 2001 Wendell. You are the fifth. The next wash is in 2051. Nothing threatens, nobody died, nothing ends.
5. **Clues.** Table `DRC` with 12 rows `{n, when, where, text}`; **this round builds 1 to 6**, 7 to 12 are written down as rows with `off:1`.
 | n | When | What |
 |---|---|---|
 | 1 | evening of day 2 to 6 | the measuring |
 | 2 | next evening in his room, at least 5 days later | you knock, and somebody knocks back: three times, slower |
 | 3 | first wet or snowy evening walk hand in hand | **the rain remembers**: a puddle that is warm. 1976: Mocha under a red umbrella with somebody who carries sweet peas |
 | 4 | talk with Wendell after clue 1 | "how tall was he?" He looks at the ceiling. "on tiptoe or honest?" Then he talks about bottle caps |
 | 5 | after clue 3, umbrella in the cabin (or his) | under the handle four small notches, and room for a fifth |
 | 6 | library, table, by day with Mocha | a photo of the 1951 lantern parade. A small white blur, very sharp mittens |
 | 7 to 12 | next round | puddle 1951 · a letter from his parents with a new meaning · laundry day · puddle 2001 with a striped tail · Wendell's evening · the door opens: a linen cupboard with a shelf for this year that fills with his walks, photos and chapters, for ever |
 At least 5 days between two clues. Only with Mocha near. Never a marker, a list or a counter. Mocha's diary page of that evening is the only record. If he knocks between clues: something small, each time different (10 lines).
6. **The puddle in winter.** `puWet()` asks for rain, but in December it snows: allow snow. Then it is a round patch where the snow has melted, with a soft rim (existing snow colour, 80 triangles). One evening a week by date, six places as in the sample. Alone he sees only a warm shimmer. The scene may hold Mocha up to 22 s because you hold his hand; the stick ends it.
7. The four pictures are drawn by us, in the style of 1976 (that one is good). Faces stay hidden under the umbrella.

**Save:** `S.dr={y,by,c,l,n}` (marks, name, bits of clues, day of the last clue, knocks), at most 120 bytes, fix function, `svUnion`: bits joined. **Budget:** door 6 draws and 911 triangles only in or near his house, puddle 3 draws.
**Tests:** 40 days fast forward: at most one clue in 5 days, none lost, none twice · he picks the measuring himself in at least 9 of 10 test games by day 6 · tent, desk and couch in the room · search: no write to `G.act`, `G.target`, `G.mode`; `G.timer` only while `fx==='measure'`.

---

## 10. Card `play`: three things to get good at

**Goal.** Something in his hands that he does better on Friday than on Monday, and a picture to send to a friend.
**The film that proves it.** Dec 26, 16:45: from the bank onto the ice, a heart, "See it from above", the print. Second: Fish Ladder from the title to passing BOB. Third: one cup for Wendell, his face in the picture.
**Start from** `W/start/play/src` (six files; the three edits of old lines are in `town.html`).

1. **The lake**
 - Paint the ice in 8 slices when he comes within 40 (it was never timed in one piece). The ice must read at night: brighten its middle by a fifth when `nightAmt` > .5. Ten paper lanterns with `LUM.add` (reach 9, strength .5).
 - **Photo from above, closer:** frame the drawing itself plus 1.5 on each side, not the whole lake. Mocha, neighbours and lanterns in it.
 - Neighbours walk onto the ice from the bank and leave the same way, nobody pops. Three to five of: Wren, Reed, Kip, Bea, Pippin, Sol, by `tPlan` marked `v22:1`, from 15:00 to 20:30. In rain umbrellas.
 - Mocha: his offer stays (weight 1.1). His shadow comes along. Being on the ice never blocks "talk".
 - Spin, best number of turns, the shapes it knows: as in the sample. Rounds of a held stick must not make him sick: camera distance 13, pitch .60, no roll.
2. **Fish Ladder**
 - Cabinet built in a late step. The picture is sent at most 30 times a second and only while somebody plays or stands within 9.
 - Nobody's emote or bubble in front of the glass while he plays (hide emotes within 4).
 - New ladder at 5:00, the same for everybody. Flags MOCHA, CHIP, KIP, and BOB a few steps ahead. 12 coins for passing BOB once a day. His own best with date.
 - **BOB at three in the morning:** if he stands outside the arcade between 3:00 and 3:20, the light flickers behind the glass and the button goes down by itself. Nothing explains it, no line, no diary.
3. **Latte**
 - **The face of who ordered must be in the picture:** today you see the menu board and an exclamation mark. Put the guest behind the cup between 90 and 280 px from the top, 1.1 wide, watching the cup, reacting when served. Hide emotes. Portrait of Wren is empty: fall back to the face renderer.
 - Milk step at most 5 ms with the processor slowed 4 times: measure, lower `N` to 96 if needed. Repaint only the changed square.
 - Three cups, stars, Juniper pays (8 to 20 coins). Favourites found stay found. A good cup can be printed (glass, 6).
4. **One page "Bests"** in the book, last page: highest step, most turns, shapes drawn, favourites found, longest walk hand in hand (`S.hh`), biggest salmon. Warm words, no grade, no empty rows: a row appears when there is something in it.
5. **One reason a day.** `const V22DAY=[]`, read by a wrap of `f6Cands` that adds at most one line, never the same within 10 days: `{k:'v22:ladder', when:t=>bool, e:'🕹️', x:'BOB got to step 19 last night. Nobody saw him.', b:'go and look', go}`. You write 14: the ladder (3), the ice (3: "The lake is frozen. Nobody has drawn on it yet."), cups (3: "Wren would like a rose. She would not say so."), the tram (1), an event of tonight (2), the small door (1, only between clue 1 and 2: "Something in Mocha's living room was knocking at four."), the lights (1). Other cards may push theirs.

**Save:** `S.you.ice` (today's lines, at most 1.2 KB), `S.you.arc`, `S.you.cup` (under 1 KB together), each with fix function; in `svUnion` the better numbers win. **Budget:** lake +10 draws and 30k triangles with skaters, arcade room 33 draws and 47k.
**Tests:** real touches on ice, arcade and cup · reload in the middle of each · 30 ladders by a test pilot: none impossible before step 40 · July: lake is water, nothing left on it, no error · Dec 1 and Mar 1 (ice comes and goes, he stands on it at midnight).

---

## 11. Join (one person, after the cards; start preparing now)

| Step | What |
|---|---|
| 1 | **Order:** fixes, crowd, light, yule, eye, glass, hand, door, play, Krampus. It matters: crowd before light (long shadows also for passers-by), light before yule (`LUM`), eye before glass, hand before door. `with.sh none x OUT` does it, and takes every folder with a `READY`. Krampus: `KRTOWN=V/krampus/join/town.html` (or whatever his team calls finished) |
| 2 | `fixes` = the "hard eye" repairs as they are (hood, first words, leaves, roof, lobby, paths, marquee, cart), without the view of Mocha (card eye) and with `EYE` renamed to `OEY`. Two people-kit additions at once: `EXTRA` = one folder with `krampus/body/ready/*.js` and `audit/eyes/kit/p-zz-eyes.js` (with.sh does that) |
| 3 | Pictures of the joined town **before** the speed patch: eleven views, four seasons, Dec 24 and 25, new game. Then the first ten minutes played by touch, once, without skipping |
| 4 | Speed: `BASE=OUT/x.html EXTRA=OUT/ex NOPOST=1 python3 W/mk-speed.py <name>` (35 edits, each must fit exactly once; they fitted the full trial join with the whole Krampus). Result in `W/<name>`. Then the one edit of `audit/speed/post.py` for the people. Add to `SPDMV.N`: `pxsh`, `tram`, and whatever the cards report. **Then `same2.js`: old and new shadows drawn at the same moment must be equal** |
| 5 | `pack.js IN OUT ext`: the script as its own file `town.js` next to `three.min.js`. A single-file copy without `ext` |
| 6 | Settings row "How is your phone doing": start time, pictures a second, who is slow (`__mocha.speed()`), in one short block of text he can photograph |
| 7 | All checks: `ok.js` on Dec 24, 25, 31, Jan 6, Jan 7, Mar 1, Apr 20, Jul 20, Oct 20, Oct 31 · 3 sizes of `tour.js` · `dl2.js` with three saves GONE 0 · old game opens a v22 save and back: nothing lost · 60 minutes soak (people, shapes, memory) · serious messages (`m13/dis.js`) · lobby and roof seats |
| 8 | Look for doubles the cards cannot see: two lanterns at the lake, two halos on one bulb, a tag on a bubble, hug and Krampus at once, tram through the lantern walk |

**If time runs out, leave whole cards out, not halves.** Each may be missing (stubs). Order of dropping: `door`, `play`'s latte, `crowd`'s tram, then `eye` and `glass` (those two go in together or not at all). Never drop `yule` part 1 before Christmas morning.

---

## 12. Budget for the whole

Measured with `W/meas3.js` (13:00 Dec 22 and 19:30 Dec 24, save14, phone level, draws / thousand triangles). "Trial" = all samples as they are plus Krampus's core, joined by me, without the speed patch. With the whole Krampus instead of his core the Dec 24 numbers stay about the same (gate 174 / 204, square 110 / 209, lookout 204 / 228).

| View | Before, Dec 24 | Trial, Dec 22 | Trial, Dec 24 | Allowed in v22 |
|---|---|---|---|---|
| Main Street west | 142 / 162 | 117 / 144 (*) | 164 / 192 (*) | 215 / 320 |
| Main Street east | 131 / 129 | 142 / 169 (*) | 132 / 213 (*) | 200 / 270 (raised from 170 / 230 for Christmas) |
| Market corner | 106 / 173 | 109 / 176 | 110 / 164 | 150 / 240 |
| Café | 106 / 140 | 108 / 165 | 108 / 145 | 125 / 200 |
| Fog Street | 108 / 126 | 131 / 180 | 132 / 179 | 150 / 210 |
| Mocha's gate | 159 / 187 | 119 / 187 (*) | 134 / 195 (*) | 190 / 235 |
| Lantern Square | 194 / 213 (*) | 104 / 200 (*) | 107 / 209 (*) | 200 / 300 |
| Promenade | 93 / 125 | 85 / 111 (*) | 86 / 110 (*) | 120 / 220 |
| Needle | 58 / 78 | 71 / 114 | 72 / 115 | 165 / 240 |
| Alley | 89 / 140 | 99 / 176 | 97 / 172 | 120 / 200 |
| Lookout | 187 / 178 (*) | 198 / 223 (*) | 201 / 224 (*) | 300 / 325 |
| Living postcard, any frame | none | up to 346 / 390 and 281 / 497 (report "feel") | not measured | 260 / 300 |

(*) the camera had turned away from the asked direction. Compare these only roughly (card eye, 2). One warning: the old script `meas2.js` once saw 216 / 238 at Mocha's gate in October (door open, people passing), over the limit. Whoever adds something there takes something away.

| Pot | Before | Trial | Limit | Who may take more |
|---|---|---|---|---|
| Shader programs | 81 to 82 winter, 78 else | 82, with speed 83 on Dec 24; 78 to 79 in October, April and July | 84 | **nobody**. The last one is the reserve |
| Glow points | 464 | 485, with the whole Krampus 498 | 540 | yule 15, crowd 12, light 8 |
| Light pools | 175 | 181 | 224 | yule 20, play 10 |
| Shapes on the chip | 748 | 872 | 950 | |
| Pictures on the chip | 118 | 137, with the whole Krampus 142 | 158, together +25 MB | light 5, door 5, play 6 |
| Page size, raw / packed | 6.2 / 2.4 MB | 6.5 MB | 7.0 / 2.6 MB | about 60 KB of code per card |
| Start, touchable, processor slowed 4 times | about 21 s | 14.6 to 18.7 s (link 13 with speed) | 16 s on a quiet machine | 10 ms per card before the first picture |
| Work per picture while walking | 12.8 ms (link 13 before speed) | 10.3 ms | 11 ms | crowd 1.6, eye .1, light .5, the rest .2 each |
| Save | as it is | not measured | +5 KB | play 2.2, others 1 at most |

Not measured by anybody: a real phone.

---

## 13. What comes in the round after this one

In this order:
1. **Seven evenings.** The people stand there after this round. Now each event gets one small thing to do: trivia made of Mocha's own diary, a finger painting that hangs in the studio, tapping along at the open mic, the film that really runs, five salmon throws.
2. **The small door, clues 7 to 12, and the cupboard behind it** that fills for ever.
3. **The other jobs in their own rooms** (Gus, books, gift wrap) and **fishing with a rod**, both with the rule of the cups: hands on the real thing, a face with a wish. The last brown screens go.
4. **Half the town built after the first picture.** Touchable in under 10 s on a slow phone.
5. **One thing together per season:** the snowman first (you roll the big ball by walking, he brings the head, it stays for days), then paper boats, naming stars, hide and seek.
6. **A middle body for the residents** (about 1,700 triangles between 14 and 45 units) and far residents in the crowd's one draw.
7. **The empty lots** L1 (55, 5), L7 to L9 and the field round the conservatory: orchard, allotment, snowball field.
8. Mocha's house grows by one piece every second day. Skipping stones at the lake in summer. The claw machine with plush neighbours. Spring and summer light after the owner has seen the pair.
9. Krampus: January 6, chimneys in spring, the ice cart in summer.

First thing of that round: play the finished v22 for two hours as a stranger, and read what the owner wrote about it.

## 14. What we will not do, and why

- **No event games now.** Seven shallow games are worse than one good lake. But the promise "until 8:30pm" gets people.
- **No rod, no new shift games, no claw machine now.** `play` has three hard finishes; a fourth thing makes four halves.
- **No cars.** One tram gives the street its movement. Cars would need crossings, lights and patience.
- **No quest markers, streaks, friendship meters, grades.** The town never reminds him of what he missed.
- **No "follow me" button for Mocha.** He may be asked, and he may say "one more page".
- **No second set of strings and no poles in front of the lens.** Two samples built the same idea: one stays.
- **No sharper picture for everybody, blind.** A switch, until he has shown us how his phone does.
- **No smaller shadows, no lower sharpness, no less smoothing** to win speed. He sees that.
- **No change of the approved autumn by day** without asking with pictures.
- **No new rooms, no new places, no repainted neighbours.** First the streets that exist.
- **No explaining.** Not the umbrella, not BOB, not the door.
- **No "what's new" card.** He should find it.

## 15. Risks, honestly

1. **Nothing was tried on a real phone:** glow, crowd, 60 pictures, doors, milk. That is why every one of them has a way down (saver, `fsAdapt`, fallback fade).
2. **The new camera is the biggest gamble.** He once disliked a camera scheme. The switch brings back the old one exactly. If only one thing is shown to him alone first, it should be this.
3. **`yule` and `crowd` are the largest cards.** Both are ordered so that every step is a finished thing.
4. **Christmas Eve cannot be repeated until next year.** What he sees tonight is link 13 or the small join from section 1.
5. **One shader program is left.** Whoever adds a material without looking breaks the limit in the one week that counts.
6. Krampus's town of 15:45 was still being tested by his team. I started it joined with ours and measured eleven views, but I played none of his scenes with the new camera. His first "BOO" at Mocha's gate with the old camera is a wall of fur and eyes (`W/shots/evebuild.png`, fourth picture; I had put the player there by script): look at it once by walking.
7. My runs were short (one to four minutes each, script-driven, software graphics). They prove that the parts fit, not that the game feels right.
