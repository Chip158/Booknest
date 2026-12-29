# Card `corner`, second round: the lamp that breaks, seven evenings, the good-night line

**What he sees.** On the first evening after five lit lamps (about Jan 4) he strikes the match as always, the town holds its breath, the glass flares up, stumbles, *tk*, one spark, dark. And the town stays dark: everybody still holds their breath. "oh" "it's tired". Then Mocha steps under the post, glows, "no. just brighter", and the light runs from HIM down the whole street to the water, where somebody lights one back. "they think i'm a lamp". After that seven evenings, a thing more every morning, a finale, and from the eighth evening on the first light of the town is his own lantern ("Light yours").

Files: `a-corner.js` (save, things, days, neighbours), `b-scenes.js` (evening 5, 6, 7, every picture), `c-line.js` (good night), `d-break.js` (NEW: the evening it breaks and all words shared with card lamp). No old line of the game is edited.

## Changed against the trial
1. **Start** only in his hand (`__LMP.pre`): `S.lmp[0]>=5`, two days old, not Dec 24 to Jan 1, not Oct 31, power on, Mocha within 20 units. Otherwise the lamp burns as always and the chapter waits for a better evening. The old start by itself is gone.
2. Evenings 2 to 7: `pause=1`, `off=1`, `add()` as soon as he has seen the evening. The game opens at the post, by day too (`WAY.gate` = `WAY.lamp`), and Mocha's first idea behind the fog is the corner. From 8 on: `src` = his lantern (it is dark blue at dusk until he lights it), `lab`. Who never hung a lantern lights the small paper ghost.
3. **Evening 7:** everybody comes with the dusk (before: Otis after 19:05, so somebody who plays at 17:30 never saw it), stands in a half circle so one sees faces, lens never in the fence. The plate free of heads. Wendell walks in last, brings nothing, looks, "hm.". It starts by itself when he stands with them for 8 s. It waits for him; only who saw them and went on finds it done two days later.
4. Evening 5: a close look at the new lantern, then the three in one picture. Evening 6: open eyes while he asks.
5. **A real bug of the whole game cured on the way:** in every scene of the small door Mocha's own halo was reckoned with his old direction and lay over his face like fog. Now it is set right before the picture (`b-scenes.js`, `fsRender`), for all `V2D` scenes.
6. In rain nobody holds an umbrella before a face during these scenes. Radio and small talk are silent while he is the lamp. Krampus' last smoky night (Jan 5) stands ten steps further west.
7. Lanterns are candles: they burn in the night without power. "ours don't know there is no power".
8. Hours follow the sunset (July works), scarf only November to March, plate sets `S.dr.l`.
9. **The line:** from 18:30 in winter once the lamp burns and he has been home six minutes; he leans out BESIDE his window, which really goes dark and bright; the first time one sees the own porch lamp answer; the new paper is shown first, then the eye follows the string up to him. Not offered while he still sits outside. Nights without him have their own paper text.
10. **Answers:** `S.gn.m`, ten digits; twenty lines (two per question), at most one a day, at least ten days later, only when it fits (rain, snow, evening, Wendell near).
11. No train or ferry on a day of the chapter (`tripOk`; on the seventh evening he waits three days).
12. `HRT.wait()` for others: true while the chapter wants Mocha at the post.
13. Two phones: evenings and papers of both are united, nothing is dropped.

## Tried in the joined game (stepped clock, real taps and a real thumb on the page)
Evening 1 in snow, rain, clear, July · 2 to 8 as pictures at 20:20 in snow · 5 and 6 in rain and snow · 7 in snow and July · 8+ "Light yours" with the lamp of the first and of the second round · good night 1, 2, 9, 10 in snow and rain · night without power · opening on the morning of evening 3 (snow) and in the dark of evening 4 (rain).
Edges: stick before the *tk* (nothing happened, the lamp waits) · stick after it (evening kept, he shines, "Stand with him") · page saved in the middle (kept, no double count) · Mocha 80 units away (lamp burns as always) · he is on a trip in evening 5 (the chair waits, he hangs his own all the same) · comes 20 days late (goes on where it was) · never hung a lantern ("Light the small ghost") · 75 good nights (60 papers kept in the save, 27 on the string) · save of day 9 through the old game and back: `hc gn lmp`, diary identical.
By the clock, Jan 4 to 12, two visits a day, final chapter code: once everything pressed, once ONLY the lamp of the first evening. Both times evenings 1 to 7 on seven days in a row, Mocha at the post on all seven at 17:30, all six neighbours there on the seventh, the finale began by itself, 0 errors. This run found two bugs, cured: a scene of Krampus broke off evening one, and Mocha walked away when he had still been on his way to the lamp.
With card `flow` joined (with the two edits of `NOTES/flow-from-corner.md`; flow has taken them over): the same seven days, finale included, 0 errors. (Without them Mocha's wish would fetch the lamp away after 70 s.)
Starts with the final files (joined with body and rooms READY, the newest lamp and flow): Dec 28 18:00, Dec 31 23:58, Jan 6 12:00 rain, Apr 20 17:30, Jul 20 14:00 new game: 0 errors, `FL.err` 0. Dec 31 was started at 23:58.
`dup.js`: "done 1". `tdz.js`: the same four lines.

## Numbers
Same place with / without all things of this card (three times each): gate +2 / +4k, Maple Row east +5 / +11k, west +5 / +12k, at the post +5 / +12k. Evening it breaks: 76 to 212 draws, 113 to 226k triangles with the sun's own picture. Programs 77 to 81 (0 new). +1 draw at night (his round window), 5 points of light. Points 526 of 640. Page **+8 KB packed** against the trial that was already in the join: 4 KB more than allowed. Cheapest cuts if needed: the twenty remembered lines .9 KB, talks between neighbours .65 KB.
Save: `S.gn.m` (10 letters) is new. Nothing else.

## Pictures
`pics/1` evening one in rain · `2` the light runs from him · `3` evening seven · `4` light yours · `5` good night 1 and 10 · `6` night without power · `7` your lantern · `8` evening six in rain · `9` evenings 2 to 8.

## Still wrong, not proven
- Never in real time, on a phone or in Safari, no sound heard (three new small sounds: tk, flicker, a soft rising chord).
- On the first evening the post covers a corner of Mocha's face while he bobs.
- In evening 7 passers-by may stand at the edge of the first picture.
- At a second visit after 20:30 he is sometimes already at Hank's or asleep. Chair and lanterns are there in any case.
- The "weeks later" lines: table and dates checked, one said when I forced the dice; none met in free play.
- Landscape: only evening 7 looked at (`pics/10`, good). Battery saver not looked at.

---
# Card corner, THIRD round (Dec 25): repairs only
1. Evening one: the same new picture as the lamp (post between the two, faces free); while the light runs down the street he stands beside Mocha, no longer behind the hat.
2. Evening seven: Wendell looks at the plate and Mocha's face is free beside him; Mocha sits on his chair instead of standing in it; in the look at the lamp his face is no longer cut at the lower edge; in the last picture nobody's head is before a face.
3. From evening eight on he lights his lantern a step before the mailbox.
4. In every scene of the chapter his drawing stands exactly on its mark: what he did just before (stepping aside, leaning) stayed on him as up to half a step, and in one of three evenings the post went through his face (`d-break.js`, right before the picture).

---
# Card corner, FIFTH round (Dec 26, key nye)
- **Good night, late:** opened after 20:30 with Mocha at home (asleep or not), five seconds after the lamp "A round window lights up. He heard you.", the lens turns to it once, "Blink back" / "Say good night" stands over you wherever you are in the street, as long as the window is in the picture. He leans out of the window itself now (smaller, eyes shut when he was asleep), no longer beside it on the boards. Passers-by say good night, one in about a minute.
- **Tucked in:** walked home after 19:00 the tag "Tuck him in" stands on him. He floats to his bed, blanket, "good night. i am not asleep yet", the light goes, "now i am", and you stand at your own fence and he says it once more from the window. After 20:30 he goes to bed by himself when nothing happens for 45 s. The bed is a wish of his like any other (`localChoose`), nothing writes `G.act`. On New Year's night his sentence is "good night, old year. good night, you. good morning, new one".
- In the first days of a new game there is no bed: then it is his blanket under the lean-to, with its own picture. Who has said good night stays in bed until morning (`abed`, a choice of his in `localChoose`; before, he stood in the street again three minutes later).
- The square hole in the wall behind the round frame is closed, the warm light of the window lies before him (his cap was half warm, half navy).
- Walked home before 20:30 he has other reasons than being tired.
- Evening of the broken lamp: a last sentence that says what comes next, the picture afterwards shows both beside each other, and he says why he leaves the post.
- The paper note of the plane does not lie on talks, good nights and the wait.

---
# Card corner, SIXTH round (Dec 26, key nye): who has said good night stays asleep
**Why he was up again:** after "now i am" he lay in an ordinary activity of five minutes. When it was over he was idle for two to four seconds, and in that state the game lets everybody drift a few steps away once in five times (`isNight()` was false for him); outside his house the rule of the last round no longer held, so radio, midnight, the street and "come with me?" were free again. On Dec 31 the rule was switched off altogether.
**The one place:** `S.gn.z` = when he said it (saved). `gnZz(t)` (new, beside `asleepAt` in the game itself, `edits.py`) = he has said good night and his next morning has not come. `asleepAt()` says true then, before it looks at the holidays: what he chooses, drifting, invitations, visits, shifts, the hours one was away (catch-up) and the holidays all ask there. A net below it in `startAct`: whatever still wants to send him somewhere ends in his bed. He wakes at his own hour (`sched().wake`).
**A second way, found late in a play of this round (Dec 31 from 23:54):** the tuck-in broke off before "now i am" (he was a second too slow on the way to his bed, the scene gives up after 17 s; a thumb on the glass does the same). He lay down all the same, but nothing was written down: on New Year's night he was up again five minutes later and asked for a walk to the lighthouse. Now lying in his own bed at night IS the good night, two and a half seconds after the scene is gone, however it ended (`gnTuckTick`), the scene waits for him while he is on his way (34 s, the lens goes to the bed when he is near it), and he sets out at once.
**An early good night** (before 20:00, before midnight on Dec 31, before the fireworks of July 4) is only the small one, and he says so: "that was the early one. i am up a little longer. it counts". `S.gn.e`=1; later the same evening the real one can be said (no second paper for one day). "Tuck him in" exists only when it is late enough, and not before those two midnights.
**For him who stays up:** the street says once that it goes to bed; at the pole "Listen to the can" (seven small things, on New Year's night first: he says "one", in his sleep); a knock at his door: the round window lights up, he leans out with his eyes shut, says one sentence and is gone again (`gnKnock`).
Save: `S.gn` has two more small fields: `z`, `e` (hrFix, union of two phones).


## Second look, sixth round (Dec 26, 10:45 UTC). Old files: V/six/second/old, replacements: V/six/second/fix1.py to fix8.py
- `c-line.js`: "Go down to the water" is hidden while he is tucked in and while he says good night at the window (it lay over his bed and over the words). Seen before and after in a scene put together by script (V/six/second/best/good-night-new-game-before-after.jpg). Between the two scenes and afterwards it comes back.

---
# Card corner, SEVENTH round (Dec 26, key days)
Files before: `V/seven/days/before/corner`; replacements `V/seven/days/fix15.py`.
- **The lamp breaks on January 7 at the earliest** (before: from Jan 2). Played with one save from Dec 31 it broke on the evening of Jan 6, on top of the last evening of the strings, the goat's train and somebody who misses it. On the seventh the strings are down, the street is darker than for weeks: that is the evening for it. One condition in `ready()` (`!(md<107)`); take it out and it is as before.
- **He is the lamp for two and a half minutes, then he comes after you**, also when you have walked away (before, his clock counted only while you stood beside him: nine minutes without him in that play). Evenings 1 to 6; the seventh waits as before.
- The lens of the evening it breaks: on the way round the post (24.6 s and 38 s) it is wider and looks more to his side, at the end it stays 8 m away. He was cut off by the left edge from "you can be the post" to the last word.

## Second look (Dec 26, 15:15 UTC; V/seven/second/fix1.py)
- `c-line.js`: "Light the first lamp" lay over his good night when he is tucked in before the lamp is lit (scripted scene, in j8 too). Hidden while the scene runs.

---
# Card corner, EIGHTH round (Dec 26, key shore): SOMEBODY ANSWERS
New: `e-shore.js` (the chapter), `e-kit.js` (his head and clothes, made by `mkkit.py` from `V/eight/shore/kit/ex`), three small old lines in `edits.py` (the puddle of 1951: his coat, his fur, his tail, the boat out of his hand; `puWet` true while the scene wants it), one condition in `d-break.js` (`SHR.gl`: on the fourth evening he shines on). In card lamp two words more: `M.tx` (an evening with its own seconds) and `M.wx` (its own words over the water). The page: `V/eight/shore/STORY.md`.
**It sleeps until January 9 and two evenings after the lamp chapter is finished.** Until then only a look at the calendar every four seconds; no save field, no shape, no body.
**What one sees.** 1 it blinks, three times, slowly, and one can blink back · 2 a warm puddle beside the lamp: 1951, a boy with yellow boots, his boat, and then the boat is in OUR puddle: half a page in Mocha's old handwriting · 3 one of the lights has got up and stands on the water; one waves, and the whole lamp waves back; the chair stays free · 4 nothing, the shore is dark, ours is lit twice, he stays on · 5 he comes: Emil, an old elephant seal, by boat, to the dock at the end of the street, then under the lamp: three cups, the two halves fit, "did you get home?" "Just now.", a print of the three, "light a lamp when you are home!", and the water with one light.
**Rhythm.** An evening counts only when it was seen. 1, 2, 3 at least three days apart; on the evenings between 1 and 3 the light over there says good evening (three times, slowly, no words). 3, 4 and 5 are three evenings in a row: they wait until no special light (14, 21, 22, 26, 29, 30) lies between them. Fog on the last one: "Still nothing.", it stays dark, he stays on, two evenings at most.
**It waits.** Stick at any moment, page closed, Mocha away: "Stand with him" at the lamp the same evening, else it comes again the next evening. Whoever leaves Emil under the lamp finds him there again. While it runs he does not go visiting and does not invite; afterwards he is quiet for ten seconds, messages for twenty. On the fourth evening he stays under the post and shines as long as somebody is with him; from then until Emil is here he is at the lamp every evening from half past four to eleven, wherever he was, and takes no train.
**Afterwards** ("Emil is home."): his window over the water answers every evening, three times, slower. The page hangs on the post under glass. About every fourth or fifth day he stands at the corner at dusk (not in fog or storm), his boat lies at the dock: "Have a cup" (eight talks, Mocha holds his cup until it is cold), "Say hello" (eleven sentences).
**Switch for tests:** `__SHR.go(k)` = evening k comes at the next lighting; `__SHR.vis(1)` = after the chapter he stands at the corner tonight; `__SHR.st()` = the state.
Save: `S.shr={i,d,v,n,p}`, about 40 bytes, union of two phones.

### January day by day (one save, one evening each day, by touch; `V/eight/shore/t/jan.js`)
Somebody who has lit the lamp 12 times by January 6. "Own" = what only this day has.

| day | light | at the lamp | his invitation of the evening | own |
|---|---|---|---|---|
| 7 | 13 | the lamp breaks, "i'm the lamp now" | (he stays on) | lights and tree are gone |
| 8 | 14 | the chair, "lamps may sit" | (shines) | first evening on the chair |
| 9 | 15 | cocoa for a lamp, "i can read by myself now" | (shines) | the page about soup |
| 10 | 16 | the hoop, three lanterns, "Rosalind's is higher" | (shines, rain) | the street begins to hang lanterns |
| 11 | 17 | "look up. no, higher": the red one | (shines) | the ferry bell, back from Tacoma |
| 12 | 18 | "it's very bright here. it's a lot of kind people" | (shines, drizzle) | the ghost lantern |
| 13 | 19 | "i call her Edith. i don't know why" | (shines) | Otis and the ladder |
| 14 | 20 | the lamp burns again, "home time" | home, with Wendell | the plate |
| 15 | 21 | "It opened an eye." · his small ghost, "Hang your lantern" | the snow | his own lantern |
| 16 | 22 | "It is looking at us." | the yellow plane | eyes over the water |
| 17 | 23 | **1 · it blinks** | Basil's microphone | "Blink back" |
| 18 | 24 | it says good evening, three times | The Kid at eight | cinema |
| 19 | 25 | the same | a hand at Juniper's | trivia at the cafe |
| 20 | 26 | "Twenty-six. It has hands." | the yellow plane | hands over the water |
| 21 | 27 | **2 · the warm puddle** | Sol has painted in the dark | half a page |
| 22 | 28 | one more, snow | the good snow | fresh snow |
| 23 | 29 | "It is waving." | the plane, no clouds | the ghost over there waves |
| 24 | 30 | the thirtieth light, "All of it" | The Kid, "i hold the popcorn" | the whole ghost over the water |
| 25 | 31 | **3 · one of them got up** | a hand at Juniper's | "Wave" |
| 26 | 32 | **4 · nothing** | none: he stays under the post | the dark shore |
| 27 | 33 | **5 · he comes** | none | Emil |
| 28 | 34 | "Emil is home." | a hat for somebody who does not exist yet | his window answers |
| 29 | 35 | "Emil's window is dark. He is here." | first the cup | the first visit |

Every day from the 9th to the 25th has besides one sentence of Mocha about this date (card year). Nothing collides: the special lights (21, 22, 26, 29, 30) keep their evenings, and 3, 4, 5 wait until three evenings in a row are free. Who starts the lamp later or comes less often gets the same order with other dates; nothing is lost, an evening counts only when it was seen.

Also in this round, in card corner: the quiet lens takes no picture any more in which a mailbox or a post stands before Mocha (`edits.py`, one line in `eyClear`; before it only asked for the guy); who lights the lamp alone stands a step before his mailbox (`d-break.js`, `solo`); while the page is open nobody asks anything.

On a lying glass (844x390) the lens of the puddle picture stands higher and nearer: his purple mailbox filled the right half before. Fog on the evening after the dark one was played with a fixed weather: "Still nothing.", "i look again tomorrow. fog is only shy water".

**Checked on Dec 26 (joined build of all READY files, 18:43 UTC, town-cc93e1fda2):** dup "done 1", tdz the known four; five starts without errors, programs 80 or 81 / 81 or 82 / 81 / 78 / 61 (limit 84), no `S.shr` and no body before January 9; Dec 31 23:42 to 0:20 with the old save; the fifth evening whole. On builds of 17:46 to 18:31 with the same chapter: January 16 to 31 with one save (before that 7 to 28), Dec 31 as a new game, January 1 9:00 beside j9, 360x640 and 844x390, fog. Pictures: `V/eight/shore/best`.

## Second look (Dec 26, 21:03 UTC): two small cures by the reviewer in `e-shore.js`. Old file: V/eight/second/old/e-shore.before.js
- An evening that was cut off waits with the label "Stand with him" on the lamp post; when the post stood behind the lens there was nothing to touch after "come to the lamp". Then the label is on Mocha.
- Whoever pushes the stick on the dock on the fifth evening stood there with Mocha and Emil and nothing to do (the rest waited 140 steps away). Now "Stand with them" is there, and it goes on from the boots on the planks (`start[5](1)`).
