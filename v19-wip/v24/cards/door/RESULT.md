# Card door: one thing after the other

## What he sees
1. **One big thing at a time, and air between them.** Lamp, a small thing about 20 s later, the first big one about a minute after the opening, then at least four and a half minutes of town, then the next. Three in one sitting, two from the tenth day on, and on some mornings none.
2. **The order is one of play, not of dates.** Fight, boat, guest sheet, boat, boat, ball, boat, boat, island, laundry, forty cups. After that the one that is longest ago, never the same twice within seven days. What he leaves in the middle meets him on another day.
3. **"Mocha's list".** A folded paper beside Mocha's door (to be read from the pavement) and one row in the bag. Ten small drawings with a few words in his own hand (every letter is drawn, so it is his writing on every phone). Done = crossed out in red, "again?" beside it. Not known yet = rubbed out, half to be read. One tap is a wish: a red ring, "today", and his answer is written below while one looks ("yes. today / i go and get it ready").
4. **The end of a visit.** One sentence about what is still open ("there is a boot in the heap. it is not mine."), the lens turns to it, and then nobody wants anything for a while.
5. **A hand nobody takes has something to do.** After 25 s Mocha sits down, looks at it, "it is a good hand. i keep it warm", it waves, he goes on.
6. **A fence as high as his knee is no wall.** Who keeps pushing hops over it. "i would have gone through. but yours was better".
7. **One big tag at a time.** It does not change under the thumb. The price tags in a shop, parcels, letters and the paper of the day wait until the big thing is over.
8. **A new game:** a small thing after a minute, his hand after a minute and a half, the first snowball fight after four and a half minutes; Mocha stays near for the first three.
9. Mocha is not found away on a trip while the great things are still to come: he took an earlier train home. When you walk on together he walks beside you, in front, so that you see his face.

## How it is built (for the lead)
- Page: `1-words.js` (before all cards), `2-when.js 3-order.js 4-first.js 5-list.js` (after all cards, `late.py`). Second file: `far/list.js`.
- `with25.sh` has one more line for me (`$DOOR/late.py` after all cards); the old one is `with25.before.sh`.
- Words for everybody: `FOUND/words.md`. Save: `S.x24.h` (calendar, 60 to 300 bytes), `S.x24.t` (what was done, one line each), one fix and one union for the whole of `S.x24`.
- `__mocha.door()` in the console says at any time what is next and why nothing begins (`why`).
- `joined.sh NAME` builds everything and writes `N/JOINED`.

## Numbers (last joined build `/dev/shm/door/z2`, 02:37 UTC; all seven cards, their newest; `N/JOINED` names it)
| | |
|---|---|
| first file | 3,040,672 bytes gzip + page 16,736 = **3.06 MB** (limit 3.09); my part of it about 18 KB |
| my second file | `far-door-*.js` 14 KB, 6 KB gzip, only when somebody opens the list |
| draws, nine places, Dec 29 20:30 | live build 2,757, joined 2,931: **+6 %** (one place with more people makes half of it) |
| programs | 81 to 83 |
| script, my part | 0.15 to 0.4 ms per picture on average (stepped clock, machine under load, so an indication) |
| save | whole save 80 to 90 KB, `S.x24` 1.8 to 3 KB, of it the calendar under 0.3 KB |
| dup.js / tdz.js / syntax | "done 1" / "n 4" / 0 errors, as before |

## Ten visits in a row on one save
Build f1 (02:13 UTC, all cards), one save ("Sam"), an automatic thumb that dawdles, takes a hand when one is held out and taps what is offered. Seconds since he can walk. **Bold = big.** Nobody forced anything, nothing was wished.

| # | when | by itself, at second | still open at the end |
|---|---|---|---|
| 1 | Dec 29 18:40, 15 min | lamp · 25 puddle · **55 snowball fight** (26 s, cut short by a push of the thumb, see below) · 169 fish carries Gus · 267 moth · 323 his mind wakes ("can i tell you something odd?") · **360 to 437 boat, the drawer and the keel** · 477 sneeze · by the hand to the shops · 578 ducks · 765 fruit · **837 to 878 the giant snowball** | "tomorrow it gets ribs. i want to be on top" (503) |
| 2 | Dec 30 12:18, 5 min | 8 queue in front of a coat stand · **41 he comes with a rib on his head, 55 to 160 boat, rope and planks** · 200 balloon | nothing said (visit over) |
| 3 | Dec 30 19:36, 5 min | lamp · 24 scarf · **51 he holds out the sheet, 54 to 169 both are ghosts** · 209 glass · 279 cloud | nothing said (visit over) |
| 4 | Dec 31 10:06, 4 min | 7 puddle · **36 "i have eight colours", 47 to 135 boat, the paint** · 211 fruit | |
| 5 | Jan 1 10:24, 3.5 min | 7 puddle · 77 fruit · 130 ducks · 177 fish. Nothing big: New Year's morning | |
| 6 | Jan 1 19:18, 5 min | lamp · "how was the test?" · 3 ducks · **32 to 83 snowball fight with ball and heap** · 240 kite | "there is a boot in the heap. it is not mine." (165) |
| 7 | Jan 2 12:12, 5 min | 6 tower · **30 "are you there? i can only see sheets", 52 to 189 boat, forty sheets and the name** · 247 kite | his list out of the sheet (289), but he was not in the picture; cured after it |
| 8 | Jan 2 20:30, 5 min | lamp · 8 moon · **46 the island is due, his hand at 125, let go on the way at 175: no trip** · 200 shadow · 250 somebody asleep | |
| 9 | Jan 3 17:12, 5 min | lamp · 3 hat · **33 the sheets call, from 51 the boat opens its eyes and flies** (still in the air at the end) | |
| 10 | Jan 4 18:12, 5 min | lamp · 24 cloud · 64 the island is due; the thumb took the boat instead: **73 a round over the roofs** (until the end) | |

0 page errors in all ten. Never two big things within four minutes, never the same twice, except where he took it himself (10).

The first evening once more in the last-but-one build (h2): lamp · 24 puddle · **58 to 109 snowball fight, giant ball, heap** · 187 fish · 207 his mind wakes · 307 moth · 399 sneeze · **439 to 516 boat** · 557 ducks · 637 scarf · 781 shadow · **837 to 880 giant snowball**. 0 errors.

## What broke on the way, and who has cured it
- The rope of the boat hung for ever for a thumb that swipes up instead of down (three minutes of the same picture). Grow: every wait in all five steps has an end now, checked with only wrong swipes: 100 s.
- A push of the thumb in the first three seconds of the end of a snowball fight took the giant ball away (3 of 7 first evenings). Play cured it (02:28), I hold it once more from outside. Before: seed 3 "short", after: ball and heap in 3 of 3.
- Mocha away on a trip on the first evening: he is brought home at the opening (tested with a trip that would have lasted until 19:03: at 26 s he stands there, at 66 s the fight begins). Mind has the other half (his journey over, but no train yet).
- The sheet was held out five times in one visit and taken back each time after five seconds because he walked on: now once more, then not again that day.
- Two tags beside each other while Mocha asks for the boat: the right button is looked at now.
- The sentence at the end was said while Mocha stood outside the picture: the lens goes to him, he waits until the guy stands still.

## Tested on the joined builds
- First quarter of an hour, Dec 29 18:40, from beginning to end, with a dawdling thumb: b5, c10, d2, d6, f1, h2. 0 errors each time.
- Dec 31: 20:30 to 21:04, 20:57 to 21:02 and 22:18 to 22:22 with his mind on, 23:24 to 0:09 without, 23:30 to 0:12 and 23:52 to 0:08 with it. Nothing new begins after 20:31; midnight, fireworks, the way home and the bed as before. Not run: 21:04 to 22:18 and 22:22 to 23:24.
- Lamp evening (Jan 6), evening of the January story (Jan 14), a day in April (Apr 14), a new game (three times), each with 0 errors; on the two January evenings only small things come.
- Saves: new save into the live build and back, twice: `S.x24` comes back unchanged, letter for letter (2,026 bytes), 0 errors on both sides. Two phones with one save: only as a unit test of the union (newer day wins, unknown keys stay, garbage does no harm), not with two real browsers.

## Not proven
- **The very last build (z2, 02:37)** has had four visits (Dec 29 18:40 for 5 min, Dec 30 noon three times, 0 errors). First quarter of an hour, new game, midnight and saves ran whole on h2 (02:25). Between the two lie only: the end sentence and its lens (mine), the near look at the fence (mind), the push in the snowball finale (play).
- A real phone, a real thumb, real time. All runs had a stepped clock and an automatic thumb.
- Sound. Nobody has heard it.
- Real answers of the model: the mind had answers I had written.
- **The sentence at the end of a visit**: in the builds before the last it was outside the picture in about one visit of three. In the last build (z2) it was in the picture in 2 of 2 visits; more I have not run.
- The laundry and the forty cups, the rope, the sled, the whale coming by themselves through my calendar: my ten visits never got that far. In the simulation of the calendar they come in the right order; their owners have played them.
- Lamp posts that step aside for a big moment (`HAP.clear`): built, not looked at.
- What a visit is like after three weeks.

## What I do not like
- On the island nothing ends by itself: who never taps "Take us home?" stays in her arm (over four minutes in my run). There is a button and a cross.
- Who stays inside a house gets no big thing at all.
- When he walks alone the pill at the top still says "on his way to Lantern Square" although Mocha comes back after a few steps.
- Three big things in the first quarter of an hour is much. It was wished so; I would begin with two.
- `S.x24.h` keeps what he did not take only as a number. Mocha does not remember that he said no.

## Left out
- The handover of the lens between old scenes (the old lenses still take it from each other as before; only the new ones queue).
- A line of his own for each day after ("the day after" is one line of the paper or of a neighbour).

## For the lead
- The live page still carries a first name as a fallback in the code of the parcels (`newsPushCab`, `S.you.name||...`) and as the default of a new game. Not from tonight, but it stands in the public repo.
- Test saves in `t/` are invented ("Sam"); in mine I replaced the default name.
