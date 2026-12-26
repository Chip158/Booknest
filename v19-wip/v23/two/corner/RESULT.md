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
