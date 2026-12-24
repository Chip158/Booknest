# KRAMPUS CORE: how to build on it
File: `core/town.html` (base.html + one block "KRAMPUS CORE" right before `BOOT.done()`). Sources: `core/src/0..4*.js`, `python3 core/build.py` joins them. Look at pictures only after `core/mk.sh` (adds the new people + the body, `BODY=<folder>` picks another body, default `krampus/body/ready`; result `core/test/index.html` with `window.__ev`).
Your scenes: one own block after `// ==== KRAMPUS CORE END ====` (still before `BOOT.done()`). Everything below is a top-level name of the page closure.

## Shared lines changed (only these)
1. `tProps()`: no umbrella for him. 2. `V21.treeNo.push([132.5,25.3,1.5]);` in front of the first `V21.treeNo.push(` (the fir before the caboose is gone). The third one of the story (the red book) needed no edit, `tProps` is wrapped.

## KR
| Call | Does |
|---|---|
| `KR.obj()` `KR.pos()` `KR.top()` `KR.dist()` | his object; `{x,y,z,ry,hide,in,walk,place,verb}`; height with horns; metres to the player (1e9 = not to be seen) |
| `KR.hold(why,sec)` `KR.free(why)` `KR.held()` | he stands still until every reason is freed or its time is over (300 s if none given); `free()` without a name frees all. After the last one he walks back to his day by himself |
| `KR.put(x,z,ry)` `KR.face(x,z,k)` `KR.go(x,z,ry,cb,speed)` | place him, turn him (k = share per frame, none = at once), let him walk there with the town's routes; `cb` when he is there. Hold him first with put; go holds by itself |
| `KR.pose(name,sec,options)` | every pose of the body (`boo shy list snap private write kneel carry shout coal give hide peek sweep pan toss hug knock shoe point pockets`, what they show and their options: `krampus/body/API.md`), and also `wave seat sit nap stiff bow stamp`. `null` = off. **Always go through KR.pose, never call `userData.kr.pose` yourself**, the core writes there (his day has poses too: `KRV`). While a scene runs he has only the poses you give him. Everything else of the body (`kr.at kr.carry kr.ring kr.hold kr.jingle kr.guest`) is `KR.obj().userData.kr`, not there when the new people are not built in: guard it |
| `KR.say(text,sec,{n,g,place})` | bubble over him + his voice; fills `{me} {name} {n} {g} {place} {wx}`; more than 58 letters are turned over in two halves, give 1.3 s per 13 letters |
| `KR.bell(g,k)` `KR.ring()` | one cow bell / all of them, only near; the bells on his belt shake too |
| `KR.busy()` | something is open or running: do not start. `KR.met()` `KR.metNow(t)` first meeting done |
| `KR.S()` `KR.mark(key,value)` | `S.kr`, always whole; `mark('rd')` +1, `mark('rt',5)` sets, `mark('g','mug')`, `mark('fl',16)` sets bits (cr sm fl fn), `mark('ev.eve')` this year, `mark('rk.krboo')` today. Saves by itself. New small numbers under a new short key (a-z, up to 6 letters) are kept. Read `KR.S()` anew after a mark, the object is a new one |
| `KR.warm` `KR.heat(id,min)` | the chimney of that house smokes. Only houses with a `CHIM` entry have smoke, add the others yourself |
| `KR.goTo()` `KR.goMeet()` | the map chip: arrival picture wherever he is (places in `KRARR`); the first meeting with its picture |
| `KR.on` | the running scene or null |

**A scene:** `KR.start('ride',{btn:'Let me down',sec:75,frame(dt,R){...},cam(dt,R){camera.position.set(..);camera.lookAt(..)},you(dt,R){YOU.x=..;return true},tap(R){...},end(why,R){...}})`. `R.t` = seconds, `R.k` = its name (do not write into `R.k`, `R.t`), your own numbers under other names. `cam` runs last each frame, `you` returning true = the stick does nothing. While it runs: cards, Today and gossip wait (`popBusy()` is true; `talk:1` allows them), he is held, Mocha's edge badge is hidden, taps belong to `tap(R)`, a trip on the map ends it (`why` 'cancel'), the talk button too ('talk'). His own bubbles are shown, Mocha's wait while he speaks. `KR.stop(why)` ends it; an error ends it too and shows once in the console. Pattern: `KR.meetScene`.

## What stands already
- His whole year (`krDay(t)`, places `KRSP`, doors `KRD`, smoky nights `KRN12T`), home `HOMEPT.caboose` (no house yet: at night he is hidden at the door point).
- Waiting: `krWaits(t)`; old save at once, new game three minutes after "Into town", 6:00 to 2:00 on Maple Row, three days at most. The question comes after 9 quiet seconds (once a day, `S.kr.nt`), walking up to 7 m starts the scene, tapping him simply talks. The scene 5.0 is complete; make it better in `KR.meetScene`.
- Coal after the first answer: `fl` bit 2 = given, bit 4 = he still carries it (pockets were full). Bit 1 = first diary page and news written. **Free bits: 8 to 512.** Diary page of Mocha (`KRFN[0]`, `S.kr.mm`) is not written yet.
- Talk: `krHi()` (day, weather, hour, season), all intents of KRX, words he is asked about, `giveTo`, never a contraction (`krPlain` goes over every line, AI too). Buttons are still the usual ones of the town: the three pages of 4.3 are open (wrap `npcChips`, keep `fl&2` in mind).
- Things: `krc krx krb` in `YOUX`. Sound `krbell`. Steps and bells while he walks. The stocking on his horn Dec 25 to Jan 6. He tells no news about himself.

## Not in yet (the tables are there, nobody reads them)
`KRLIST KRSELF KRPAGE KRFRONT KRNOW KRBACK KRBACK0` page · `KRRIDE` basket · `KRTOSS` rings · `KRCOAL` knock and run · `KRDAY` eve, morning, run, smoke, train · `KRMAIL KRNOTE KRNEWS` (only `first` is used) · `KRMO`, `KRX.toMo` bubbles with Mocha · `KRFN KRACTL KRXMAS` (code with `KRACT`, `krOk`, `krLofx`: `story-tools/parts/acts.js`, paste as it is) · Today card, street buttons, caboose, ice cart, coal in the hearth.

## Test door
`__mocha.kr()` = where he is, state, save. `__mocha.kr({place:'krsq'})` put and hold, `{free:1}`, `{met:0}` waits again, `{met:1}`, `{day:'2027-01-06T12:00'}` plan of a day, `{at:'2026-12-25T07:00'}` block, `{offer:1}` card, `{meet:1}` scene, `{goto:1}`, `{pose:'up'}`, `{say:'..'}`, `{talk:1}`, `{reply:'hug'}`, `{ff:30}` thirty seconds of walking at once, `{warm:'bakery'}`, `{mark:['rd']}`.
Scripts: `core/scene.js` (first meeting + talk), `core/day.js DATE.. SAVE` (whole days, walls, snaps), `core/map.js`, `core/mat.js "DATE HOUR SAVE"`, `core/old.js` (old version and back), `core/new.js` (new game), `core/misc.js` (gifts, all answers, KR.start, KR.go).
A pop-up of time passed can come up when a test moves the clock: `wdDisarm()`.
