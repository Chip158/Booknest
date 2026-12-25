# DECISIONS OF THE LEAD (Dec 25, 14:10 UTC). They win over everything below

1. **The plan is accepted.** All cards are built in one go now, not in links A, B, C: `look`, `rooms`, `body`, `air`, `hands`, `lamp`, `sound`, `year` at the same time (first wave). `corner` and `join` come in the second wave, right after the first join (`corner` still starts in the story only when he has lit his lamp five times).
2. **Card `year` is split in two owners.** `sound` = section 13 A (what one hears) and C (the evenings from Jan 2, `YR.tonight()`, `TOWN_EVENTS`, today card without the three brown jobs); start files `T/sound`. `year` = section 13 B only (New Year's Eve, fireworks, boats, Jan 1); start files `T/year` (empty block, new work). The word `YR` is made by `sound` (`yr.js`: `YR={c:[0,0,0,0],tonight:()=>null}`) and exists for all later cards. In 4.3 the lines `TOWN_EVENTS`, the five sound lines and `could use a hand at` belong to `sound`; `fw*`, the two midnight toasts, `ylNYE`, `YLNY`, `lzNY` belong to `year`. Order of applying: join, look, rooms, body, air, hands, lamp, corner, sound, year. `with23.sh` knows it.
3. **Sound: the owner's rule stands above the numbers.** His words: sounds subtle, only near, fading, nothing that annoys. When in doubt quieter. No layer may be heard all the time: each fades with distance and leaves pauses. People murmur, never recognizable words. Rain at most as loud as in the sample. Start with `X.up` at 3 dB instead of 4.5.
4. **Mocha's sheet stays white.** The colour of a burst may touch him for .4 s at most 30 % strong, then he is white again. No other card tints him. His face, his proportions and his habits are nobody's business in v23.
5. **The guy** is a guy; new gestures stay calm and boyish-neutral (hands in pockets, warming hands, scratching his head, leaning on a rail), nothing coquettish.
6. **October:** the owner approved his October by day in the past, so `LKX.fall=0` stays, except the fourteen street trees with their leaves: they come in October too (I looked at `pair-fall.jpg`: Main Street wins by them), but grass, sky and light of October stay as he knows them.
7. **Winter grass:** I looked at `D/m/frost.jpg`: the stalks in the snow are too many and too tall, they look like wheat, and at night like black claws. A quarter of them, half as high, in small groups at edges (fence, wall, tree foot, shore), none in open snow; none at all after dark within 8 units of the lens.
8. **Seen by me in the pictures, not in the plan:** (a) `D/m/snow.jpg`, first picture: Mocha's roof is open in the opening, one more reason for point 1 of `lamp`. (b) same, picture 2 of the second row: he stands with both arms up at the rail as if shouting; find out which habit that is (`body`) and make it rare or smaller. (c) `film1-roll.png`: the branches of the bare tree cover him completely (`hands` 3). (d) in the plane at night (`ny_strip.jpg`) two bright "moons" stand in the sky at once: the moon and the white blob of a burst; the new fireworks cure it. (e) In the shop pictures "Damask wallpaper · 38" stands over his body at once when he comes in: tags for goods wait until he has walked (`rooms`).
9. **Privacy:** nothing of the owner in any file: no name, no city, no real save, no reference picture. The repo is public.
10. **Time:** each card has about three hours. If you see that you will not finish, finish the goal and the film of your card first, then the numbered points from the top; what is left goes into RESULT.md. A small thing that is right is worth more than a big thing that is half.
11. **Quality bar.** Before you write READY ask: would somebody who paid for a good phone game be delighted by this moment, or only understand it? If only understand: one more turn.

---

# v23 BUILD PLAN: you light the lamp, and the town answers

S = /tmp/claude-0/s/506499491324/scratchpad · V = S/v23 · A = V/audit · T = V/start (your start files) · D = V/dir (my trial, my tools, my pictures in D/m)
Units are game units, north is -z, the water is west (-x). Yaw of the camera: 0 looks north, 1.57 west, -1.57 east, 3.14 south.
Find places in the code by their text or function name, never by line number. Where a card says something else than a report, **the card wins**. Written Dec 25, 14:30 UTC (6:30 in the morning for the owner).

---

## 1. One page for the lead

**What is wrong, in one sentence.** The town is beautiful and full of people, but it wants nothing from him, nothing he does is there tomorrow, and the people turn to wax when they stop walking.

**What we do.** Eight people looked back and brought running samples. I joined all of them in one game: twelve scripts, 0 errors on Dec 22, Dec 24, Dec 31, Jan 6, Jan 12, Oct 20, Nov 10 and Apr 20, 81 to 82 shader programs in winter (limit 84). So most of this version exists. We finish it, we settle where the samples fight each other, and we add one new thing with a date: New Year's Eve.

**Five things he will notice**

| | What he sees | Cards |
|---|---|---|
| 1 | **He flies.** A yellow open seaplane at the end of Maple Row, one thumb steers, Mocha sits beside him, the whole town lies below | `air` |
| 2 | **An evening has a beginning and an end.** The game opens with the town from above. One lamp is dark, he lights it, the light runs to the water, and far over there somebody lights one back. At night he and Mocha say good night across the street. Both leave something that hangs there tomorrow | `lamp`, `corner` |
| 3 | **Everybody is alive, and the town can be heard.** They look, breathe, talk with their hands, rub them in the cold. On a phone the town is silent today | `body`, `year` |
| 4 | **Winter is a toy.** He rolls a snowball by walking, Mocha brings the head, tomorrow it has a visitor. The trees stand white with frost. Indoors the sun falls through the windows. Fishing has a rod and fish one can see | `hands`, `look`, `rooms` |
| 5 | **New Year's Eve.** At ten seconds to midnight the town goes dark, street by street, one street for every number. On zero everything comes back at once, with fireworks that lie in the water and colour Mocha's sheet. He can stand among the neighbours or be up in the plane | `year` |

**Why New Year's Eve gets a card.** I watched it in today's game: at midnight he looks over the water under soft round dots, no light in the waves, and not one person in the picture (the game had put six somewhere behind him; `D/m/nyold.jpg`). It comes once, it comes in six days, and he will be holding his phone.

**What only the joined game showed** (all of it is in the cards)
1. **Two samples use the same lamp.** `lamp` lights the post at (44, 63.6) every evening, `heart` switches it off for ever. In my run both happened in the same second. Settled: first the ritual, then the lamp breaks. That makes the story better: it is *his* lamp that goes out (section 3).
2. **Lantern Square is over 300,000 triangles** (153 draws / 303k in snow, 149 / 321k in rain, 143 / 313k in fall), Maple Row from (62, 61.5) 200 / 354k. Nearly all of it is the grass and the leaves.
3. **`look` nearly doubles what lies on the graphics chip**: 757 shapes before, 1,389 with `look` alone (`air` 736, `rooms` 820). The cause must be its look from above for the lawn map, the only thing in it that touches the whole town (I measured the numbers, not the cause). So the map becomes a small finished picture in the page.
4. **The opening from above does not play when Mocha is away on a trip**, and Mocha's roof is cut open in it, one looks into his room (`D/m/eve.jpg`, first picture).
5. **At the first touch of the lamp one sees his hood from behind**, and the first light over the water is almost too small to find (`D/m/op.jpg`). These are the two pictures the whole idea lives on.
6. **"Roll a snowball" stands on the screen everywhere in town** as soon as he stops. "Let go" stands there during the whole flight. The strings of the balloons run through the picture at the lake (`D/m/xday.jpg`, third).
7. **The flight needs no second, simpler town.** A stricter rule for what is drawn far away took the dearest view from 279 draws / 322k to 228 / 286k, and one hardly sees it (`D/m/far.jpg`). One of my distances was too strict, with the milder one in the card I expect about 240 / 300k.
8. **His blue jacket turns mint at night** (`D/m/face2.jpg`). I found the two numbers that do it; the hood is cured, the jacket half.
9. **The bare trees can stand in white frost** with the leaf shapes that `look` already has (`D/m/frost.jpg`). `look` gained least in winter, and winter is what he sees until March.
10. The first picture comes .6 to .8 s later, the whole town is built 7.5 s later, with my frost 11 s later (two pairs on a quiet machine, base 7.1 / 15.8 and 8.7 / 20.1 s). That is too much, see section 5.

**When he gets what.** Not everything at once at the end:
- **Link A, Dec 27 (evening for him):** `join`, `rooms`, `body`, `hands`, and the sound of `year`. They are nearly finished. Snowball, living people, sun through windows, a town one can hear.
- **Link B, Dec 30, 12:00 Pacific at the latest:** `air`, `lamp`, `look`, all of `year`. If something is late, it stays out. New Year's Eve does not wait.
- **Link C, Jan 3:** `corner` with the broken lamp. It cannot begin earlier in the story anyway: he must have lit his lamp five times. The good night line may come with B if it is ready.

**Decisions I made for you, say no if you disagree**
- **One new place, although the stranger says "no new places".** The plane needs a dock, the south-west is empty, and it is a new thing to *do*. No other place in v23.
- **Mocha beside him at the snow person for as long as he works on the face:** allowed. The rule of v22 says longer than 8 seconds is fine inside something the player accepted, and he pressed "Give him a face".
- **The full flight of light (22 s) comes on 12 of the first 30 evenings,** otherwise a short one of 9 s. Twenty-two seconds are a gift three times and a wait on day ten.
- **October stays exactly as he approved it** until he has said yes to the new pictures. Spring and summer change.
- **The three brown job screens stay one more round,** but the Today card no longer sends him there.

---

## 2. How it should feel

| Moment | Now | v23 |
|---|---|---|
| First ten seconds | A purple picture, then a brown room and nine buttons | A fogged window he can wipe with a finger. Behind it the town from above, "Sunday evening", the camera sinks into his street |
| First ten minutes, new game | A card with 38 words | Mocha comes out of his door and holds out a hand. Walk, umbrella, gum: he presses a white piece beside yours. At dusk the lamp. Krampus on the second day |
| A normal evening, 10 to 15 minutes | Pretty, and nothing to do | Lamp. Mocha: "come with me?" to the one thing of tonight. A snow person, or the rod, or one round in the plane. Home, good night from window to fence |
| The week after Christmas | Presents, then nothing | Every morning he looks: what happened to Kevin, who built one last night. The yellow plane has tied itself to the end of the street and nobody has claimed it |
| New Year's Eve | Alone on the promenade | A paper boat with a light, small fireworks at nine for those who go to bed early, midnight with everybody or from above |
| Grey January | Brown room, five blocks of text | About Jan 4 the lamp breaks. Seven evenings, one lantern more each. In the middle of the month one night without power, in which only that corner still shines |
| Day 30 | A coin jar | Thirty lights over the water: a small ghost that waves. Eight lanterns and a paper ghost on his corner. A string of papers over the road, one for every good night |

---

## 3. The calendar of the lamp (`lamp`, `corner` and `year` must agree on it)

| When | What happens at the post (44, 63.6) |
|---|---|
| Evening 1 to at least 5 | He lights it. `S.lmp[0]` counts up |
| Dec 31 | He lights it as always. At midnight it goes dark with all others and comes back with all others |
| The first evening with `S.lmp[0]>=5`, two days since the start of the save, and not Dec 24 to Jan 1. For him, with link B on Dec 30, that is about **Jan 4** | He touches it: *tk*. A spark, nothing. Mocha: "it's tired. somebody might come home late". Mocha stands under it and is the lamp. Chapter evening 1 (`S.hc.i=1`) |
| Chapter evenings 2 to 7 | No lighting, no flight. The street is lit, only this post is dark, and one thing more hangs there. Over the water one light is added all the same (`__LMP.add()`), seen at the end of the road |
| After evening 7 | Otis's lamp stays off for ever. The button is back: **"Light yours"**. The light now runs from his own lantern on the hoop |
| Evening 30 (for him Jan 28 at the earliest) | The far lights are complete and wave. Who it is stays open in v23. **v24 must bring the answer before Jan 25** |

---

## 4. Rules for all eight cards

### 4.1 How we work so that it joins
1. **Your start files exist: `T/<key>/`** with an `edits.py` that already fits `V/base.html`. All nine folders were started alone (syntax) and all together (0 errors). Copy yours to `V/build/<key>/` and work there.
2. **You deliver** `V/build/<key>/edits.py` (`python3 -I edits.py IN OUT`, every old text replaced exactly once) and one own block between `// ==== V23 CARD <KEY> ====` and `// ==== V23 CARD <KEY> END ====`, plus `RESULT.md` (under 900 words) and the file `READY` when you are done.
3. **Alone:** `bash V/mk.sh OUT V/build/<key>/edits.py` (13 s). **With everybody:** `bash V/with23.sh OUT <key>=V/build/<key>` (15 s): finished cards from `build/`, the others from `start/`. `key=-` leaves a card out. **Your last pictures and numbers come from this joined game.** "NOT ONCE" there is your bug.
4. **Order of applying:** join, look, rooms, body, air, hands, lamp, corner, year. A later card may use the names of an earlier one directly. An earlier one asks for a later one only inside `try{}` at run time.
5. Everything old is changed by wrapping (`const f=x;x=function(...){...}`). Old lines you may edit are in 4.3.
6. **Names at the top level:** air `OTR`, `FAR` · lamp `LMP` · corner `HRT`, `GN`, `hr*`, `gn*` · hands `SNW`, `FSH` · look `LK*`, `lk*` · body `BDY`, `HB`, `HND` · rooms `RLT`, `rdx` · year `YR*`, `__s2`. Everything else inside `(()=>{ ... })()`. The page is not strict code: a `function frame(){}` inside plain `{ }` replaces the game's own.
7. At most one browser per person, closed when you think. One command under 110 s.

### 4.2 The words the cards share (frozen now; the owner may add, never rename)
| Name | Owner | What others may do |
|---|---|---|
| `__FAR={on:0,k:1,free()}` | air | Set `on=1` while a scene of yours looks from above 7 units, back to 0 after it. The far rule then decides what is drawn |
| `OTR.F.on`, `OTR.F.go()`, `OTR.F.pass()` | air | `pass()` flies the yellow plane alone through the picture of the opening (5 s), returns false when it cannot |
| `__LMP`: `un`, `on`, `arr` (exist) | lamp | read only: lamp waits, light runs, opening plays |
| `__LMP.pre=()=>true` new | lamp calls it at the first line of `start` | corner sets it: true = "I take this touch" |
| `__LMP.pause=1`, `__LMP.add()`, `__LMP.src=[x,y,z]`, `__LMP.lab='Light yours'` new | lamp | corner: no button; one far light more and `S.lmp` counted, without a flight; where the light starts; words on the button |
| `__LMP.dim(f)` new | lamp | `f(x,z,t)` from 0 to 1 is multiplied into every light of the town (windows, lamps, strings, neon, halos, pools). `dim(null)` gives everything back exactly. year uses it for the countdown |
| `BDY.hey(x,y,z,s,r)`, `BDY.do(o,id)`, `BDY.hush`, `BDY.still` | body | heads turn; one gesture; keep somebody still in your scene: add your body class to the list at run time |
| `YR.tonight()` -> `{x,z,p,name,line}` or null | year | lamp: after the light has run, Mocha wants to go there |
| `YR.c=[r,g,b,k]` | year | the colour of the last burst, k from 1 to 0. The plane and Mocha's sheet take it |
| `S.hc.i` (0 to 8), `S.gn` | corner | read only |
| `V22DAY.push({k,when,e,x,b,go})` | play of v22 | one line for the Today card |
| `CAM.push(owner,{prio,...})` | game | every picture of its own. Openings 12, scenes 4, plane 3 |
| body class `krcine` (no buttons), `drcine`, `fly` | their owners | hides tags and stick |

### 4.3 Old lines that may be edited, and who owns them
| Text to look for | Owner |
|---|---|
| patch `T`: `vec3 d=vec3(vTl.x-tlM[i].x`, the uniforms `tlS`, `tlH`, `beamOn=!lowQ` | rooms |
| patch `T`: `m.userData.ghost?'.25':'.6'`, `m.userData.ghost?'.42':m.userData.wk?'.6'`, `tl+=tlC[i]/(1.+dot(d,d)*tlM[i].w)` | body |
| all tree, fir and shrub lines in `T/look/edits.py`, `PATCH` ids `lk`, `lw`, `gr`, the cloud lines of `pxSkyFS` | look |
| promenade rail `[44.2,47.8]]`, `const RAMPZ=`, `V21.drop(V21.pier,'ferry')`, the word list in `p21RideAsk` (`{wheel:'the wheel'`), the three flat roofs | air |
| `GUM.tex=(()=>{`, `renderer.compile(postScene,postCam)`, `<i id="bootB">`, `krOffer`, `p21AskCard`, `wdOut`, `wdOutCand`, the new row in settings under `id="gfxRow"` | lamp |
| `const TOWN_EVENTS=[`, `fwShow`, `fwSpawn`, `fwBurst`, `fwLaunch`, `fwFrame`, the two `toast(` of midnight in `holFrame`, `ylNYE`, `YLNY`, the five sound lines in `T/year/edits.py`, the line `could use a hand at` in `f6Cands` | year |
| the old fishing with its ring (body class `b35fishing`) | hands |
| the lines in `T/join/edits.py` and `kit.py` | join |
Everything else: wrap.

### 4.4 Laws that are easy to break here
- Nothing writes `G.act`, `G.target`, `G.mode`. A wish of Mocha goes through `holCands` or `musCands`. `G.timer` may be stretched only in `arrive`, for an act he chose himself.
- No streak, no "day 3 of 7", no count on the screen, no "you missed". No coins for the lamp or for good night.
- New save fields: small, optional, with a fix on load and a line in `svUnion`. An old version must open the save and lose nothing.
- Town text is short, warm, a little funny, without em-dashes. A scene ends when he pushes the stick. Any own camera ends by itself.
- **After dark, look at every picture for black shapes on blue snow.** Grass, trees and tags did that in my trial.

### 4.5 Done means
0 console errors, `FL.err` 0, on: Dec 28 13:00 · Dec 31 23:58 · Jan 6 12:00 rain · Jan 12 19:00 · Oct 20 11:00 · Apr 20 17:30 · Jul 20 14:00 new game · with save14 and `S/look/build-sys/out-base/B12.save.json` · eleven views with `node D/meas5.js DIR snow|eve|rain|fall|spring|summer` inside section 5 · `S/m7/dl2.js` prints GONE 0 · your film looked at with your own eyes at 390 x 844, dsf 2, from the joined game · a list of what you did **not** prove.

**The joined trial to open and play:** `D/trial/test` (with the test door), `D/trial/pack` (as shipped).

**Tools in D** (all take DIR first): `meas5.js` eleven views, opening held off · `fly.js` a flight by steps, `LIST=name` lists the draws · `open.js DIR OUT DATE HOUR` opening and light run as a film · `win.js` six winter places · `face.js` him at night · `roll.js` midnight in real time · `start.js` seconds to the first picture and to the last building. Speech and bodies without a browser: `A/body/ras2.js`. Sound without a browser: `A/engine/nwa/n.sh`. Real touches: `S/v22/join/tools/rt/rt.js`.

---

## 5. Budget for the whole

Measured today, draws / thousand triangles. "Trial" = all samples joined; the columns snow and rain with my frost, the other two without. A star marks what is over the limit.

| View | Base, Dec 24 | Base, snow | Trial, Dec 24 | Trial, snow | Trial, rain Nov | Trial, fall | **Limit v23** |
|---|---|---|---|---|---|---|---|
| Main Street west | 133/195 | 132/185 | 155/311* | 146/282 | 135/289 | 134/295 | **165/295** |
| Main Street east | 117/180 | 111/143 | 131/206 | 124/196 | 121/214 | 117/197 | 150/240 |
| Market corner | 93/156 | 89/154 | 95/167 | 104/205 | 93/200 | 99/233 | 120/240 |
| Café | 75/94 | 70/92 | 81/124 | 94/166 | 70/160 | 90/200 | 110/210 |
| Fog Street | 96/102 | 95/106 | 118/157 | 99/132 | 97/162 | 96/161 | 130/190 |
| Mocha's gate | 83/91 | 72/79 | 79/111 | 91/127 | 79/164 | 77/155 | 120/190 |
| Lantern Square | 145/261 | 135/252 | 146/291 | 153/303* | 149/321* | 143/313* | **165/295** |
| Promenade | 57/79 | 63/69 | 73/117 | 63/90 | 56/153 | 52/147 | 90/170 |
| Needle | 52/81 | 43/67 | 55/99 | 54/111 | 52/134 | 49/129 | 90/160 |
| Alley | 84/153 | 76/142 | 85/171 | 84/167 | 84/207 | 90/209 | 110/220 |
| Lookout | 161/174 | 157/169 | 168/202 | 170/207 | 156/240 | 164/239 | 200/270 |
| Maple Row from (62, 61.5), yaw 1.57 | not measured | 184/252 | not measured | 200/354* | | | **195/295** |
| Opening from above | none | none | 323/346* (6.6 s) | 297/325* | | | 250/300 |
| Light run, any frame | none | none | 331/406* (Dec 27) | | | | 250/300 |
| In the plane, upright | none | none | 288/333* (Dec 31) | 166/235 (Jan 12) | | | 240/300 |
| In the plane, phone on its side | none | none | up to 348/410* (report) | | | | 260/320 |
| Midnight on the promenade | | | not measured | | | | 180/240 |

| Pot | Base | Trial | Limit | Who may add |
|---|---|---|---|---|
| Shader programs | 80 winter, 77 else | 81 to 82 winter, 78 else | **84** | `look` one (`gr`, counted). Everybody else 0. New points of light use `GLOWPTS.m`, new cloth `CHIBI_MAT` or the kit |
| Shapes on the chip after the eleven views | 757 | 1,413 | 950 | `look` brings its 630 back to under 40; rooms +60, air +30, hands and corner +10 each |
| Pictures on the chip | 132 to 138 | 141 to 147 | 158 | rooms 6, look 4, corner 2, year 2 |
| Points of light in the table | 505 | 513 | 560 | corner 10, air 6. Others make their own points object (one draw) |
| Light pools | 182 | 194 | 214 | air 12 (counted), year 8 |
| First picture (`D/start.js`, Dec 28 13:00; two pairs, base and trial one after the other) | 7.1 · 8.7 s | 7.9 · 9.3 s | base of the same hour +.4 s | lamp 200 ms, everybody else 25 ms |
| Everything built, same runs (second pair with frost) | 15.8 · 20.1 s | 23.3 · 31.2 s | base of the same hour +4 s | air 1.2 s, look 1 s, rooms 0 (first entrance), others .2 s |
| One piece of late work | | 31 ms (a house) | 8 ms | |
| Work per picture while walking | | not measured | +1.5 ms in all | body 1.2, others .1 |
| Page, gzip | 2.55 MB (note in the brief) | 2.69 MB | 2.80 MB | about 25 KB raw per card on top of the start files |
| Save | | not measured | +2.5 KB | hands 1.2, corner .5, air .1, year .2, lamp 30 bytes |

**Way down on a slow phone** (one list, wrapped round `fsAdapt` by `look`; others hang themselves in with `LKX.down.push(fn)`): 1 glow (exists) · 2 grass to half · 3 fireworks to 60 % · 4 leaves only within 26 units · 5 people beyond 9 units move every second picture · 6 the old steps.

---

## 6. Card `lamp`: the town from above, and the first lamp

**Goal.** Every time he opens the game the first thing he sees is the most beautiful picture we have, and the first thing he does is the most beautiful gesture.
**The film that proves it.** One take in the joined game on Dec 28, 17:10, light snow, save14: fogged window, finger wipes, town from above, the plane crosses, down to the street, Mocha under the dark lamp, his face in the light of the match, dark, the light runs, one light over the water. 60 s.
**Start from** `T/lamp`: `fog.js` + `fog.html` (window), `lamp.js`, `first.js`.

**1. The opening**
- Fogged window as built. While it is fogged the picture of the opening is already drawn three times behind it (textures and shapes go to the chip unseen). After it clears: no picture over 120 ms in the first 2 s on a quiet machine. The fog melts straight into the opening, no other view in between.
- **It always plays**, also when Mocha is away (today `arrive0` waits for `G.mode==='trip'` to end and gives up after 9 s). It gives way only to: Christmas morning (`ylWakeOk`), a running scene of Krampus, a power cut.
- Three versions: lamp dark -> ends beside the lamp at (51.8, 61.6), as built. Lamp lit or daytime -> ends at his own gate, he stands at (40, 62) facing Mocha's house and the gate clicks behind him. Back within 10 minutes -> 2.5 s from 12 units up.
- During it (`arr===1`) and during the run (`on`): `__FAR.on=1`, Mocha's house stays closed (`byId.home.shell[].opacity` back to 1, `RIG.cutT` 0) and nothing melts before the lens. In my trial one looked into his room through the roof.
- First opening of v23, and one in three after that: `OTR.F.pass()`.
- For 60 s nothing but the lamp may speak: no card, no toast, no tag.
- Settings, one row under Graphics: "When I open the game: *the town from above* / *Mocha*" (`SET.open` 0 / 1). With *Mocha* the old view comes back, but the text field and the four buttons stay hidden until the first touch.

**2. The touch: new pictures, this is the heart of the card**
- 0.0 to 2.7 s: **his face.** The lens stands in the garden behind the fence, looks north-west past the post. Start values: tx 44.2, ty 2.15, tz 62.6, dist 4.6, pitch .04, yaw .55. In the picture: lamp head in the upper third, his lit face, Mocha beside him, both looking up. Garlands and the mailbox must not cross faces: try yaw .35 to .9 and hide what stands within 1.2 units of the lens. If Mocha is not there, the lens goes .8 closer.
- 1.15 s: the town goes dark (as built). Neighbours within 25 units stop and look up: `try{BDY.hey(44,4,63.6,1,25)}catch(e){}`.
- 2.75 s: the match catches. The light goes over his face first, then up.
- Then the run. **Full flight, 22 s, on evenings 1, 2, 3, 7, 10, 14, 18, 21, 22, 26, 29, 30.** On all others **9 s**: the lens rises from the two of them to (30, 5.5, 50), looks west along Maple Row, the light runs from post to post and window to window to the water, the far lights come on, one more.
- The run must be readable: windows, strings and lamps before the front at .06, not at half light (in `D/m/op.jpg` pictures 5 to 8 before and after look nearly alike). Front speed so that it takes 5 s from the post to the square.
- **The answer.** New end key: past the WATERFRONT sign, low over the water: (-62, 4.5, -.4), dist 14, pitch .03, yaw 1.42. On evening 1 a single light, 2.2 times as big as now for 4 s, then normal, with a broken warm streak under it on the water: five small points per light in the same points object, so still one draw. It must be found in half a second by somebody who does not look for it.
- Afterwards Mocha turns to the lens, never stands behind him.

**3. What Mocha wants next.** Within 90 s after the light `hhInv` as built, but he shall lead to `YR.tonight()`: a wish in `holCands` with `hw:40` for ten minutes, place and words from there. If `YR` is missing: as now.

**4. When Mocha is away:** the lamp works alone. Line: "He is out tonight. He will see it from there." For him it counts the same.

**5. The first ten minutes** (new game): opening by day without a card, hand, umbrella (built). Gum: free piece of wall, white heart, small speckled sheet until the wall is painted (built). Krampus not before the second day (`KR.busy`). The book closes before his first scene: **play it once by touch**, nobody has. Three boxes in the cabin (built).

**6. Cards beside him, not on him.** `krOffer`, the lump of coal and every `p21AskCard`: come only when he has stood still for 3 s, stand at the right edge above the bag, become a small round sign after 8 s. Today: only after the first quiet minute, never while the stick is held.

**7. The night without power** (`wdOut`): third evening of every new save, then every 14 days instead of 21, also between 20:20 and 21:30, never on Dec 24, 25, 31, Jan 1, never while `S.hc.i` is 1 to 7. Stay a pure function of the date and `S.born`: the diary looks backwards with it.

**Interface:** `pre`, `pause`, `add`, `src`, `lab`, `dim` from 4.2. `dim` uses the same machinery as the breath (`wdPk`, `wdEmRun`, `halos`) and must give back the sum of all halos within 1 %.
**Budget:** 0 programs, +1 draw at night, opening and run at most 250/300k. **Save:** `S.lmp=[n,day]`, `S.you.bx1`, `SET.open`. **Tests:** evening 1, 2, 4, 7, 22, 30 · snow, rain, fog, April, July · Mocha away · skipped by a tap · bag opened in the middle · page closed in the middle (counts once) · `A/stranger/DIARY.txt` replayed by touch for 10 minutes.
**Not:** no number on the screen except in his lines, no explanation of the lights.

## 7. Card `corner`: something hangs over the road

**Goal.** What the two of them did last night is there this morning.
**The film.** Evening 1 and evening 7 of the chapter, and the third good night, each in one take in the joined game (Jan 4, Jan 11).
**Start from** `T/corner`: `a-corner.js`, `b-scenes.js`, `c-line.js`. The writing is the best in the game. Do not touch it, only the points below.

**1. The lamp breaks** (section 3). Start condition: `S.lmp[0]>=5`, two days since `S.born`, not Dec 24 to Jan 1, no power cut, Mocha at home. Then `__LMP.pre` returns true: he raises his hand, *tk*, a spark (one glow point, .15 s), dark. The town stays lit. Mocha looks at the lamp, at him, floats under it and begins to shine. From then on evening 1 as built. Without `__LMP`: as built.
- Evenings 2 to 7: `__LMP.pause=1`. When he has seen the evening (`S.hc.s=1`): `__LMP.add()`.
- After evening 7: `pause=0`, `src` = the place of his own lantern (`hrAt(7)` + post), `lab='Light yours'`.
- The seven evenings wait for him (built). If he stays away for three weeks they still go on where they were.

**2. Pictures to repair**
- Evening 7: his hair fills the picture when the plate is shown (`A/heart/pics/3-evening-seven.png`, second row, pictures 4 and 5). Lens for the plate: 1.5 in front of (44.0, 2.05, 63.41), looking south, he and Mocha to the sides or not drawn.
- Wendell comes himself on evening 7, last, brings nothing, looks at the plate a second longer than the others, says "hm.".
- The scarf is off the post from April to October, back in November.
- During the night without power the lanterns on the corner **keep burning** (they are candles): keep the points with tag `heart` out of `wdPk`. It is the only light in the town. Mocha: "ours don't know there is no power".
- First frost of `look`: check that no street tree and no snow person stands in the picture.

**3. The line**
- May be said from 18:30 in November to February (now 19:24), once the lamp burns and he has been in for six minutes. Before 19:24 the window does not blink by itself.
- When Mocha leans out he covers his window. Move him .9 to the side so the round window stays visible and really blinks behind him.
- When both are possible, the lamp comes first: no "Say good night" within 6 units of the dark post.
- **He keeps every answer.** Today only the last: `S.gn.m`, a string of ten digits, one for each question of `GNQ`. `gnKnows(i)` gives it. Eight new idle lines use it weeks later, one in twelve at the right moment ("it's raining. that was the best bit, you said").

**4. The plate and the small door.** The page in the diary is enough. Set `S.dr.l` to that day so no other clue comes for five days. Story for you only: 1926 is the woman with the lantern.

**Budget:** corner +5 draws / +11k, elsewhere +2 / +3k. Building 15 ms only when it changes. **Save:** `S.hc`, `S.gn` (exist) + `m`. **Tests:** whole chapter by the clock with nothing pressed (`A/heart/w/run.sh`) · with everything pressed · Jan 4 on the owner's kind of save (save14) · start in July · old version opens the save · 60 good nights · Otis missing before 19:05.
**Not:** no second story at the same time, no button to skip, no sad end.

## 8. Card `air`: he flies

**Goal.** He says "wait, I can FLY this?" and Mocha beside him says it too.
**The film.** Jan 5, 16:20, last light, clear: walk down Otter Row hand in hand, climb in, up, over the square, past the Needle, round the wheel, home. 70 s, real thumb.
**Start from** `T/air` (`block.js` = row, otters, plane, garden, airmail). The gum wall is out, it belongs to `lamp`.

**1. The far rule** (first thing, `lamp` waits for it): `__FAR`. While `on`, nothing is drawn beyond: strings and strands 50 · `pf` pieces 70 · radius under 1.6: 38 · under 4: 60 · awnings, `yldeco`, signs 60 · gum walls 45 · people 60 · everything else 138 · centre higher than 14: 230. Times `k` (landscape .8). I tried 112 for "everything else": a house and a row of firs vanish, do not. My test code: `D/m/pre1.txt`. Aim: 240/300k over the square at x -27, y 27.6, z 47, heading 2.96 on Dec 31, now 288/333k.
- `__FAR.free()` after landing: shapes farther than 110 units and not drawn for 20 s give their chip memory back, 8 per picture.

**2. How he finds it.** `OTR.F.pass()` in the opening. Today card and a note by Reed: "A yellow plane has tied itself to the end of Maple Row. Nobody has claimed it. It has two seats." Twice a day (about 11:00 and at dusk) it takes off, makes one round over the bay and comes back, only when he is outdoors and it is not in use. Who? Nobody ever sees somebody get out.

**3. The flight**
- Lens: the upper wing covers the middle of the picture. Distance 15 to 17, look-at 1.5 higher: the wing lies at 60 % of the height, the horizon at 30 %.
- Mocha: `p21RideAsk('plane')` ("the yellow plane"), he comes along when he likes, hand in hand down the dock. Alone it flies too, then he waves from the end of the dock.
- Neighbours within 30 units below look up (`BDY.hey` at the plane every 3 s).
- His sheet and the wings take `YR.c` while fireworks burst.
- Three proper roofs instead of brown lids: Drizzle Threads, Rain City Records, Cascade Mobile. Gravel, a parapet, one odd thing each (a rack with drying coats, a giant record, a satellite dish with a nest), snow in winter. At most 700 triangles each.
- "Let go" is on the screen only when a garden with balloons lies ahead within 45 units. Airmail begins after his second flight, one parcel a day. The balloons hang at least 5 units away from paths, benches and the lake shore, and their strings belong to what melts before the lens.
- Sound: engine as built, quieter by a third at steady height. Wind from `year` (`air` layer) up while flying.

**4. Otter Row**
- Each house in `yield` steps of at most 8 ms, the whole row last in the queue. Far version from 70 units (box, roof, lit windows).
- Chimney smoke (`R.smk`), warm light on the water under the windows (6 pools).
- One door to knock on, the red house: "(something turns over. twice)". Two otters sleep paw in paw outside at the end; whispering good night works (built).
- Fishing tags: not at every step, see `hands`.
- The P-Patch stays as a place (beds, shed, scarecrow). **Planting is off** (`OTR.plot=0`) until spring: nobody has tested it and nothing grows in January.

**Budget:** walking views +6 draws / +10k at most, own dock 80/140k, 0 programs, 1.2 s of late building in all. **Save:** `S.fly={n,d}` with fix and union (higher n, later d). **Tests:** thumb wild for 3 minutes, no wall, no NaN · phone turned in the air · call of Krampus, start of an event, midnight in the air · "Fly home" at every moment · saver and Ultra · all eight gardens · old version opens the save.
**Not:** no crash, fuel, timer, score. No monorail, no second plane.

## 9. Card `hands`: snow people and the rod

**Goal.** Something he made with his thumb stands in the town for days, and it does not look like anybody else's.
**The film.** Snow: begun ball beside his cabin, pushes it, second ball, Mocha brings the head *with his face to us*, face, name, next morning. Rod: throw, fish under water, pull, he holds it up. Both by real touches in real time.
**Start from** `T/hands/src/1-snow.js`, `2-fish.js`.

**Snow**
1. **The tag "Roll a snowball"** only on lawns (not on streets, squares, pavements), only after 2.5 s of standing, never within 4 units of a door or a person, and after he has ignored it three times only once a day. Today it stands everywhere (`D/m/eve.jpg`, fourth picture).
2. Begun balls at the lake (94.2, 41.2), at (-27, 75.5) and **one on the lawn in front of his own cabin**, visible at the end of the opening. Check it against `V21.circ`, the mailbox, the pole of the line (36.6, 63.8) and the boxes.
3. While pushing: trees and firs between lens and him are not drawn (today a whole fir lies over the picture, `A/play/pics/film1-roll.png`, third). Lens 1 unit higher, looks along the furrow.
4. Mocha brings the head from the far side of the snow person, so his face looks to the lens. While the face is made he stands on the left edge, looks at the thumb, says something at most every 12 s. After 40 s he may go.
5. After dark the face needs light: one `LUM.add` at the place (r 5, `#ffcf90`, i .5) while it is open.
6. The mornings as built. At most ten in town. On the day the snow ends (Mar 1): for one day a carrot, coal and a scarf lie in the grass, then gone.
7. New street trees stand on Main Street: check Mabel's and Chip's places.

**Rod**
1. Lights hang across the picture at (-62, -12). When he sits down the lens tries five directions and takes the one with the fewest string pieces and masts within 20 units; strings within 14 units are not drawn while he fishes.
2. The tag "Gus's rod · 8" is not understood and stands all over the docks. New: "Borrow Gus's rod", first evening free, only where a rod really leans on the rail: two per pier, two at the end of Otter Row. One small thing in the kit, one shape for all.
3. Old Button: on Mondays for sure after two fish, on other evenings one time in three. Line of Reed for the Today card via `year`.
4. The spot at the end of Otter Row (`otterT`) must be the best one: tried and photographed.
5. Reed's board at the foot of the wheel pier: chalk outlines of his longest fish of each kind from `S.you.fbest`. Last, only if all else is done.

**Budget:** +5 draws / +10k, start 2 ms. **Save:** `S.you.snw`, `snw1`, `snb`, `fbest`: fix function and union (newest five by day, longest fish). **Tests:** real time by touch, both toys, 5 minutes each · reload with everything · snow gone while the face is open · Krampus arrives · landscape · saver.
**Not:** no score, no bar, no "perfect", no lost fish.

## 10. Card `look`: white trees now, green ones in March

**Goal.** By day, in January as in June, no surface in the picture looks like coloured paper.
**The picture.** Main Street (36, 3.6), yaw 1.57, Jan 6, 11:00 and 19:00, before and after, and `A/look/p/pair-winter.jpg` made again.
**Start from** `T/look` (leaves, grass, light, sky, and my first frost: `lkFrost`, `LKFN`).

**Winter first**
1. **Frost.** My try is white confetti round the trees (`D/m/w-fr-main.png`): the idea is right, the shape not yet. The frost must sit **on the twigs**: from each branch end of `pxMaple` 6 to 8 thin side twigs, each with 10 to 14 short needles, plus a white upper edge on the boughs. Colour `#F4F8FF` to `#C3D2EC`, never pure white against the sky. About 1,600 triangles a tree. It is an amount from 0 to 1 (draw range): full after snow or on clear cold mornings, a third in rain.
2. **Lights in the fourteen street trees,** Nov 15 to end of February, from dusk: 34 small warm points wound round trunk and boughs, one points object with `GLOWPTS.m`, one draw. They follow the wave of the evening and `wdPk`. Real downtown streets do exactly this.
3. **Drifts:** about 90 low mounds along north walls, fences, benches and tree feet, white on top, `#B9C8EE` in the hollow, in the snow batch, 8,000 triangles in the whole town.
4. **Snow falls from a bough** when he or Mocha passes within 2.5 units of a fir: one soft clump with `seaFx`, at most every 20 s, with the new sound of `year` if it exists.
5. The dry stalks in the snow turn black after dark (`D/m/frost.jpg`, third row, third picture): at night 40 % of them and never darker than the snow's shadow.

**Then the green half** (as built, with these ends)
6. **The lawn map is a finished picture in the page** (448 x 504, one bit, under 9 KB), made once with your own `LK.mask`. Reasons: today it sends all shapes to the chip (757 to 1,389, see section 1), it is lost with the graphics, and when the game starts in a room it sees another town. Lots built by the council are cut out at run time.
7. Three rings = three meshes, each hidden when no lawn lies in it. In winter at most 8k triangles of stalks in any view.
8. Leaves hidden beyond 34 units in winter, 44 else. Trunk plus shell must alone look right there.
9. Flowers a third smaller at his feet. Near trees must not turn the camera on Main Street: walk it by touch from (-48, 3.6) to (102, 3.6) and back.
10. The way down of section 5 is yours.
11. **October: everything off** (`LKX.fall=0`) except the street trees' trunks, until he says yes.
12. If time is left: lake shore with stones and reeds in clumps, then grass on the hill.

**Budget:** +1 program (`gr`, exists). Winter views at most +12 draws / +35k over base, square under 295k, Maple Row under 295k. Green half at most +12 / +55k. **Save:** none. **Tests:** four seasons, rain, fog, night · lost graphics and back · saver, High, Ultra · start in a room, in the street, in the opening.
**Not:** no cut-out leaf pictures, no outlines, no paper grain, no lower noon sun, `LUM.cfg.day` stays .35.

## 11. Card `body`: nobody is a photograph

**Goal.** Point the lens at anybody for ten seconds and he does something small that fits the weather, the hour and the person beside him.
**The film.** `A/body/pic/game-guy-in-the-rain.jpg` and `game-talk-honey.jpg` again in the joined game, plus the market fire at 18:00 in snow with three people warming their hands.
**Start from** `T/body` (`body.js`, `game.js`, two numbers of the night colour).

1. **Join the layer.** Add the new scenes to `BDY.hush` / `BDY.still`: opening and lamp (`krcine`), chapter and good night (`drcine`, `hrcine`), flight (`fly`), snow face, casting, paper boats, hand in hand. Test each once in the joined game: nobody waves in the middle of a scene.
2. **Hands that touch the town.** Five things, each with its own places and one picture per place: warm hands at a fire (chestnut stall, market fire, his own hearth) · both arms on the promenade rail · a palm on a shop window, face close to it · hand on the back of a bench where somebody sits · hand on the post at (44, 63.6). A hand may miss by at most .06. The player's guy does it too when he stands there for 4 s.
3. **Answers with a gesture.** A tag on the chips of the talk card: thanks, no, joke, question, kind. The guy makes the gesture, the neighbour reacts: laugh, surprise, touched, thinking. 40 chips are enough. **Serious messages get no gesture at all.**
4. **Together:** `BDY.hey` for tram bell, ferry horn, Krampus, the lamp's breath, a burst, the plane, a thrown fish. At most one every two minutes, except on New Year's Eve. Film the tram and the bump: nobody has seen them.
5. **Their colours at night.** On the square his blue jacket is mint and his trousers are orange (`D/m/face2.jpg`, left three). Done: the mixing to grey for people is .10 instead of .6. Missing: his own lantern lights him from .5 units away. In the loop over `tlM` the second light counts .35 for `wk` materials. Aim: the jacket keeps 60 % of its daytime saturation on the square at 19:00, and he still stands out from the ground. Look at ten neighbours and Krampus.
6. **Children skip** (two hops on one foot, a row in the kit's step table): last, only with a look at every child.

**Budget:** 1.2 ms a picture on Main Street at 17:30 with the crowd on this machine when quiet; beyond 9 units every second picture as way down. 0 draws, 0 programs. **Save:** none. **Tests:** crowd of 34 · Dec 24 singers · evening stages · skating, fishing, bench, bed, bike, postcard · hand meets hand in hand in hand (.11 or less) · `BDY.on=0` gives the old picture.
**Not:** nothing on Mocha. No habit more often than every 3.5 s. No bigger movements than now unless the owner asks (question 2).

## 12. Card `rooms`: the sun comes in

**Goal.** One look at any room tells the hour and the weather, and Mocha's house looks like somebody lives there.
**The picture.** `A/rooms/pic/same-hour-light-only.png` again from the joined game, and Mocha's room at 13:00, 17:30 and 21:00.
**Start from** `T/rooms` (`1-light.js`, `2-rooms.js`, `light.glsl`).

1. **Join both.** Window plans for Wendell's house and the Fogwell flats (`RLT.SP`). Passers-by are the real ones (`PX.P` within 12 units of the window), the lamps that sweep through the room are the real tram (`PX.TR.x`).
2. **The evening is the weak half.** Noon and evening still differ by only 8 of 255. After dark: main light down by a third, lamps and hearth stay, so there are bright and dark places; the window is deep blue with the string lights of the street in it; snow falls in it. Compare at 21:00 against 13:00: at least 25 of 255, and no face darker than now.
3. **Mocha's living room:** evening by lamps, fairy lights and the tent with its lights **inside** the first picture (`hmNest`, today x 1.35 to 3.95: turn the first view, do not move the tent). A way round the window seat for him. In the furnished old house (`B12`) the new window must be in the first picture or the seat stays out there. A photograph of the two of you on the mantel from the third good night on (`S.gn.n>=3`), if there is one.
4. **Cabin:** wing chair, sheepskin, cat, photographs on the string (built, sit in the chair once). At Christmas the tree and the presents come first. The three boxes of `lamp` stand by the door.
5. Town hall, studio, station, thrift, pets, Evergreen, Wendell as built. The first view of each is decided **once**, in `X.hero`; `flRoomView` keeps off for the first 4 s.
6. **Keepers look up when he comes in:** hold them at the counter, face to the door, 4 s, then their day goes on.
7. **Closed shops in the evening:** street light through the window and one lamp left on.
8. **Fogwell roof:** at 13:00 in clear weather the sky is dusk brown. No room fog and no room colour while `FGW.cur===6`. Snow on it in winter.
9. **The lights that walk** (Mocha, lantern, tram) work since your repair, so the night streets look different: look at all eleven views at 19:00 and at Mocha's glow on snow, and say what you changed.

**Budget:** at most 80 draws in a room, 0 programs, nothing before the first entrance, +6 pictures. If the phone is slow: the window picture every 4th instead of every 2nd frame, then off (`LKX.down`). **Save:** nothing. **Tests:** 24 rooms at 13:00 and 21:00 in snow, 6 rooms in July and in rain · power cut · B12, save14, new game · Decorate open with the light on.
**Not:** no more things on floors, no stronger window light, no new flats, no camera flight at the door.

## 13. Card `year`: New Year's Eve, the evenings, and what one hears

**Goal.** At midnight on Dec 31 he forgets that it is a game. And from Jan 2 on there is a reason to go somewhere every evening.
**The film.** Dec 31, 23:58:30 to 00:01:30 on the promenade, in real time. The same minute from the plane.
**Start from** `T/year/sound.js` (finished sample of the sound). New Year is new work; the old pieces are `FW`, `ylNYE`, `YLNY`, `lzNY`.

**A. The sound (first, it goes into link A).** As built: people without words, rain with drops, waves, wind, frogs, tram, one tune with verses and rests, steps in time with his feet, Mocha hums on when the band rests. Check in the joined game: engine of the plane, rolling snow, reel, lamp chord and good night go through `audEmitter` or `sfx` and stay under the people. Nobody has heard any of it: ask the lead for ears, `A/engine/listen/index.html`. `X.up` (4.5 dB) is the one knob.

**B. New Year's Eve**
| Time, Dec 31 | What happens |
|---|---|
| from 16:30 | On three places at the water lie stacks of white paper: promenade (-57.7, -2), foot of the wheel pier (-61.5, 14), end of Otter Row. Today card: "Tonight everybody puts a small boat on the water. Fold one. It does not have to be good at it." |
| any time until midnight | **His paper boat.** Own picture, he holds the sheet, two folds with the thumb, three small words to choose from for the sail (made from what he did: a snow person's name, "the walk under the umbrella", "the first lamp"; else "soup", "rain", "you"). A stub of candle. He sets it down, it floats out. Mocha's boat next to it: "i can't read what you wrote. good. me neither" |
| 19:00 to 23:30 | Neighbours come one after another with theirs. Up to 40 boats, one instanced shape, lights as one points object, drifting slowly north-west |
| **21:00** | **Midnight for the small ones** (somewhere it is midnight now). Two minutes of small fireworks, children hop, bells. For everybody who goes to bed early, so he may see it although he sleeps at twelve |
| from 23:20 | The promenade fills: 24 people (`PX.want(24)`), in rows, umbrellas down, some with lights. They come to where **he** is: promenade or Needle (`YLNY` exists for both), and leave the middle of his picture free |
| 23:59:50 | **Ten numbers, each from another voice, large in the sky** (own element, 96 px, Georgia; no toast). With each number one part of the town goes dark, from far to near, by `__LMP.dim`: 10 station and caboose (x > 115), 9 lake and park, 8 Cedar Avenue, 7 Maple Row, 6 the square, 5 Main Street east, 4 Main Street west, 3 the market sign, 2 the wheel, 1 the Needle. For one breath only the boats shine, and all far lights he has earned |
| 00:00:00 | One rocket from the bay. Everything comes back in 3 s from the water inland, bells, three ferries blow their horns, the show |
| to 00:04 | The show, three minutes, with a shape: opening, a quiet middle with long gold rain, finale. The last one is a small ghost of light that waves. Then single rockets until 00:20 |
| after | Auld Lang Syne from the crowd by `ylSing` (`YLM.auld`, m 4, bpm 84, A: `62 1 67 1.5 67 .5 67 1 71 1 69 1.5 67 .5 69 1 71 1 67 1.5 67 .5 71 1 74 1 76 3 76 1 74 1.5 71 .5 71 1 67 1 69 1.5 67 .5 69 1 71 1 67 1.5 64 .5 64 1 62 1 67 3`, B: `0 1 43 4 50 4 43 4 48 4 43 4 50 4 48 2 50 2 43 3`) |
| **Jan 1** | Wet paper boats lie along the promenade. **One is not from here:** other paper, a mitten print. "Read it": "to whoever lights the lamp. we can see you. happy new year". At **19:30** Gus lights the eight rockets that were wet yesterday: "NOW THEY'RE DRY". So whoever slept through midnight gets his fireworks |

**The fireworks themselves.** Today: white blobs at the start, soft dots, nothing in the water. New, same material, no new program:
- 2,400 points. Point size 2.0 instead of 3.2, brightness .35 for the first .12 s (that cures the white blob), start speed 18 to 24 with strong drag, so they open fast and then hang. Kinds: ball, double ball, ring, long gold willow (trails of 6 points), crackle, heart, ghost.
- **In the water:** the same points once more, upside down at the sea level, 35 %, pulled long by 1.6 downwards, only seen over water: one more draw.
- **On people and Mocha:** `YR.c`. His sheet is the best screen in town: `ghostMat.emissive` towards the colour, .4 s. Ground: 6 pools of light on the promenade.
- Places: from the bay (x -150 to -85, z -55 to 55, height 30 to 62) and the Needle's head. Never nearer than 34 units to the lens. In the plane they burst round him at his height, 40 to 70 units away, never through him.
- Sound: boom delayed by distance / 34 s, low and soft, crackle after it. Never louder than the crowd.
- **Mocha:** goes where he likes, up the Needle as `lzNY` does, unless the player holds his hand or has asked him along to the plane from 23:30 on. No everyday thoughts between the numbers (they come today): hold `say` for 23:59:40 to 00:00:20 except your own lines.
- Tag at the plane on Dec 31 from 22:45: "Fly into the new year". Midnight over the town works without anything else.

**C. The evenings from Jan 2 on**
1. `TOWN_EVENTS` hours: trivia 19.5 to 21.5 · story hour 18.5 to 20 · art walk 18 to 21.5 · film as it is · market morning as it is · open mic 18.5 to 20.5. Follow every use: posters ("open mic ends 5 pm"), board, calendar, plans of hosts and crowd, Mocha's own list, shops that close before.
2. `YR.tonight()`: one place per evening. Mon the pier (Reed: "the big one with the button eye was seen") · Tue trivia · Wed story hour, then cups at the café · Thu art walk · Fri film · Sat the plane ("clear until ten, says Reed") or, in bad weather, the arcade · Sun open mic. On the map **only this place glows**, all others are drawn smaller. No other mark anywhere.
3. One line for the Today card for each of them. Not more.
4. The Today card no longer offers work at keepers whose job is still a brown screen (`mgStack`, `mgShelf`, `mgWrap`). Asking them in the shop works as before.

**Budget:** Dec 31 at midnight +4 draws, 180/240k on the promenade; other days 0. Sound as measured (equal work). **Save:** `S.yr={y,b,w}` (year, boat done, word), under 60 bytes. **Tests:** real time over midnight on promenade, Needle, in the plane, in a room, in bed, in a talk, with the page in the background from 23:50 to 00:05 · Jan 1 morning and 19:30 · a new game begun on Dec 31 · saver · July 4 uses the same fireworks (`fwShow`).
**Not:** no countdown card days before, no reward, no resolution form. No recorded sounds.

---

## 14. Join (one person, starts now)

**While the others build:**
1. `T/join` (people knitted in small pieces, `kit.py`): take it, and hand `kit.py` over for the kit's own source later.
2. Bring the late building back to base +4 s: order it by distance from him, people first, then fronts, then everything of v23. `D/start.js` before and after every card.
3. **The sun's next square ahead of time** (105 to 120 extra draws four times a second while he runs): draw it over six pictures into a third map. Only if 1 and 2 are done by Dec 28.
4. In settings under "How is your phone doing?": sound state, seconds to the first picture, pictures per second of the last flight.

**Joining, always in this order:** join, look, rooms, body, air, hands, lamp, corner, year. After each: syntax, start on Dec 28 and Apr 20, eleven views, one picture. After all: the dates of 4.5, then

5. **Play it for an hour as a stranger, by touch**, on Dec 28 evening, Dec 31 21:00 and 23:50, Jan 4, Jan 11 and Jan 27 (clock moved, same save). Write the curve again (0 to 10 by the minute) and compare with `A/stranger/DIARY.txt`. Outside Christmas every return is at 3 to 4 today. **Below 7 we are not done.**
6. Count the voices: in no minute of a normal evening may more than one thing ask for him. Lamp, invitation, Krampus, Today, snow, rod, good night: one after the other. You own that order; the cards only offer.
7. Two phones on one save, old version opens the new save, page closed in every scene.

**If time gets short, drop in this order:** Reed's board · children skip · lake shore and hill · sun ahead of time · keepers look up · airmail · Fogwell roof · chips with gestures. **Never drop:** the face at the lamp, the first light over the water, midnight, the far rule, the limits on the square.

---

## 15. Questions for the owner that need his eyes

1. **"Shall spring, summer and October look like B?"** Pictures: `A/look/p/ask-spr.jpg`, `A/look/p/ask-sum.jpg`, `A/look/p/pair-fall.jpg`. He approved October by day once, so it stays as it is until he answers. Spring and summer we build either way.
2. **"Is this the right amount of life in the people: calmer, like this, or livelier?"** Pictures: `A/body/pic/game-guy-in-the-rain.jpg` and `A/body/pic/cold.jpg` (before above, after below), better the film from card `body`. He cares most about the characters, and one number changes it all.
3. **"When you open the game: from above, or with Mocha in his room?"** Picture: `A/stranger/pics/1-open-evening.jpg`. We build "from above" and keep the switch.

One wish that is not a question: after the first flight a screenshot of "How is your phone doing?" in settings. Nobody of us has ever seen this game on a phone, and the grass, the room light and the flight are the three things that could be too much for it.

---

## 16. What comes after

1. **The answer from over the water, before Jan 25.** Evening 30: a boat comes at dusk with one lamp. The boy with the paper boat of 1951, grown old. "For whoever comes home late." He has kept the page of the diary the boat was folded from. It ties the plate, the paper boat of New Year's Day and the marks beside the small door together, and it needs a good new character: start on Jan 3.
2. **The three brown job screens** become real hands: wrap a fish, find the gap in the shelf, fold and tie a present. One complete, then the next.
3. **The small door, clues 7 to 12,** and it comes to him when he forgets it.
4. **February:** his eight stories leave their things in the street (mitten on the rail, shelf, travelling pot). One bad day in two weeks, in which one can only sit with him.
5. **March:** the meadow. Flowers that open over days, a bunch for the cabin, tulips in the P-Patch, lake shore, first boat instead of skates.
6. Half of the town built after the first picture. The real cure for the wait.
7. The waiting figures at the cinema stop that the town dresses up, the harbour on Pier 3, Stair Street, scarves and hair that swing.

## 17. What we will not do, and why

- **Not seven evening games.** Seven thin ones are worse than four toys with seven reasons.
- **No second far town in one piece.** The far rule does it, measured.
- **No planting in January, no real flats in the Fogwell, no new lots** (L1, L8, L9). First what he touches.
- **No streaks, counts, scores, stars, grades, fuel, timers.** Not even hidden in a nice line.
- **No explaining** of the far lights, the plate, the plane's owner or the strange boat.
- **No louder, no stronger, no more often:** window light, gestures, habits, grass and glow are at the point where one step more is kitsch.
- **No layer on Mocha.** He is the best animated thing in the game.
- **No change of October without his yes.** No sharper picture before his phone has shown it can carry the grass.
- **No "what's new" card.** The plane in the first picture is the news.

## 18. Honest limits of this plan

- **Nothing was ever run on a phone,** by nobody, in eight reports and in my trial. All speeds are guesses from software graphics.
- I joined and started everything and looked at about 25 of my own sheets; I did not play it. The joined flight was steered by script, the lamp was started by script, Mocha was put into the plane.
- I saw the lamp and the chapter collide, I did not see my solution of it running.
- The frost is one quick try. The night colour of people is half cured.
- New Year's Eve is the one big thing without a sample. If it is not in the joined game by Dec 29, 12:00 Pacific, send link B with the fireworks, the crowd and the ten numbers, and leave the paper boats out.
- The numbers of base "Maple Row" and of the opening come from one run each. People walk about, views swing by about 15 draws.
