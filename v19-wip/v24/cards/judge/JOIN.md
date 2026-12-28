# JOIN: all six cards in one build, what I repaired in copies, what the owners take over
By the judge, Dec 28, 20:57 to 21:40 UTC. Build: `bash cards/judge/build.sh OUT` (52 s). It takes the owners' folders and, where there is a copy of mine, the copy: `jghost`, `jgrow`, `jhappen`, `jmind`, `jplay` (every change is marked `judge:`). dup "done 1", tdz "n 4".
| build | what | first file gzip / brotli |
|---|---|---|
| `/dev/shm/judge/a` | everybody as delivered | 3.15 / 2.63 MB: over the limit |
| `/dev/shm/judge/b` | ghost and grow in the second file | **3.06 / 2.55 MB** |
| `/dev/shm/judge/c` | b + repairs 3 to 6 | 3.06 / 2.55 MB |
| `/dev/shm/judge/d` | c + repairs 7 to 11 | 3.06 / 2.55 MB |
| `/dev/shm/judge/e` | **the newest: d + repair 12** (`town-ed564b453b.js`) | 3.06 / 2.55 MB |
Second files (raw / gzip): mind 69/29, ghost 97/39, play 110/43, happen 72/29, grow 138/55, across 91/38 KB. Together 233 KB gzip. All six have to be uploaded beside `town-*.js`.

## Take over (each a few lines, all tried in the running game)
1. **ghost -> second file** (`jghost/edits.py`). No line of the seven files changed; the packer needs `window.` before foreign words: `GRW`, `HAP`, `MND`, `__LMP`, `__FLW` (my script does it with one regular expression, better write them so). In the page one line: `ACR.load('ghost')` 2.5 s after the start, while the window is still fogged. Seen: the offer came by itself in three natural visits (Dec 29 20:12, Jan 7 18:06, Jan 12 17:18), flight to the end, 0 errors.
2. **grow -> second file** (`jgrow/edits.py`). The five changed old lines stay in the page. `window.` before `HAP`, `MND`, `__FAR`, `devicePixelRatio`. Loaded 2.2 s after the start.
3. **`window.GRW` never existed**: grow sets only `window.__GRW`. ghost asks `window.GRW&&GRW.on` (washing line), mind and happen would do the same: always "no". Now `const GRW=window.GRW=window.__GRW=...`.
4. **The snowball's face was never seen by whoever keeps the thumb on the stick** (Dec 29, 7:42, natural visit: from "it stopped for the DUCKS" to the end 25 seconds of grey snow wall, the buttons "An eye", "And a nose" on nothing; `best/2`). He walked into the ball and the lens with him. `jhappen/src/2-ball.js`, in `tail`: as long as the face is being made he stays 2.7 to 6 units before it and at most 4.2 to the side.
5. **The reason why "the next day he asks by himself" did not come** (him: "the most important open point of that card", mind: "cause not found"). The model puts a thing he told with a line for tomorrow into `keep` as `told` (kind `y`) or `promise` (`p`) just as often as `ask` (`q`), with day and line. `dueQ` looked only at `q`. Now it takes all three (`jmind/mind.js`, one condition). Tried with him's own save (`wm`, Jan 15 17:48), in which it had never come in three builds: now at second 38, four seconds after the lamp, before everything else: "was he quieter today, the loud one?" (`best/3`).
6. **What is due comes before the happenings, too** (`jhappen/src/7-when.js`): as long as `MND.due()` has something, the clock of happen stands still, for 60 s at most.

7. **The evenings of the lamp and of January were run over.** Jan 14, 17:30, before: the light over the water blinks, he blinks back, "next time we ask it something longer. it is a slow light", and 30 seconds later the whale, with the ring of lanterns before her eye, and seven seconds after her a snowball fight (`best/8`). Jan 6 (fourth evening of the broken lamp): the guest sheet took the whole visit. Now `HAP.story()` (`jhappen/src/1-hap.js`): true from 15:00 on while `S.hc.i` is 1 to 7, and on an evening on which `__SHR` is due, runs or has run; `HAP.may` of everything but `'small'` then says "this evening belongs to the lamp". Played again with it, same saves, same hours: story whole, two or three small things, nothing big, 0 errors.
8. **No small thing while the lamp waits to be lit** (`7-when.js`): before, window, oranges and sleepwalker went by behind Mocha's back while "Light the first lamp" stood there.
9. **New game: play waits as happen does** (`PLY.door`). Before: a fight at second 46. After: two small ones in four minutes, he rolled a snow person himself.
10. **The stick is a stick** (`jplay/2-hand.js`): a short push upwards on the ring no longer throws, as long as no snow is flying. And three throws no longer start a fight within a minute after a big one or on an evening of the story (`5-small.js`).
11. ghost: `F.pk.visible=false` when somebody else begins before the folded sheet was ever built: TypeError in every picture, the only real page error of the day (Jan 14, joined). One `if`.

12. **One question a visit, and nobody runs into it.** With repair 5 both due lines came ten seconds apart, and five seconds later a snowball fight. Now one a visit (the next stays due for the next visits, six days at most), and while his question stands (26 s) or is still to come (75 s at most) `HAP.may` says no to everybody (`jmind`, `jhappen/src`).

## Seen, not repaired (it is in the build cards)
- The heap of play stands where Mocha later wants to stand: he speaks from inside it, half buried (Dec 28 7:39, `best/5`), of all sentences "you can say things to me, you know. real ones".
- Three signs for one thing: "Say something", the round red button, and the small round one.
- "Put it on" is only a small round sign, the big tag is "Say something" (three times out of three).
- What he has in his hand (red book, suitcase) stays there in the wash, the flight, before the whale.
- On the ball one looks into his open hem from below when the ball stops for the ducks (`best/2`, third). Law of the house.
- Nobody was led to the boat: in nine natural visits the drawer on Corner Green was never in the picture. The best idea of the round is the one he would not find.
- The whale's eye: the lens takes no account of what hangs between (ring of lanterns, porch rail, his own head on her pupil).
- The sheet lasts 107 to 173 s and in four of four natural flights with a thumb that simply pushes not one of the six secrets was found: park, forest, 75 s of black water (`best/5`, `best/9`). It ended once in a heap of snow in the middle of the bay.
- Indoors nothing of the round exists. Dec 29 7:42 café and Apr 14 18:30 library: 43 and 33 seconds of the two side by side; "two cups are on their way. i asked with my eyes", no cups.

## Runs (all by touch, 390 x 844; saves invented)
| run | build | began unasked (s after the opening) | page errors |
|---|---|---|---|
| Dec 28 18:42 | a | parcels, fight, snow heap | 0 |
| Dec 28 7:36, mind | a | window, fight, snow heap | 0 |
| Dec 29 7:42 | b | umbrella, THE BALL (face not seen, rep. 4) | 0 |
| Dec 29 10:12 new game | b | fight (too early, rep. 9), ducks | 0 |
| Dec 29 20:12, mind | b | window, guest sheet | 0 |
| Dec 30 12:18, no hand | b | dance step, LAUNDRY | 0 |
| Dec 31 23:42 to 0:21, mind | b | nothing, as it must be; midnight, fireworks, home, bed | not readable: my own meter filled the list |
| Dec 31 23:56 to 0:06, no mind | c | nothing | 0 |
| Jan 3 21:30 | b | sleepwalker, WHALE, fight (rep. 10) | 0 |
| Jan 7 18:06, mind | b | oranges, guest sheet | 0 |
| Apr 14 18:30, no snow | b | all look up, WHALE | 0 |
| Jan 15 17:48, mind, the day after | c | his question at second 38 | 0 |
| Jan 12 17:18 | c | hat, guest sheet, step | 0 |
| Jan 23 18:12, boat finished | c | hat, WHALE under his own glowing face | 0 |
| Jan 6 17:36, fourth evening of the lamp | c, d | c: parcels, sheet; d: small ones only | 0, 0 |
| Jan 14 17:30, first evening of January's story | c, d | c: window, whale, fight; d: small ones only | 1 (rep. 11), 0 |
| Dec 29 10:12 new game | d | two small ones | 0 |
| Jan 15 17:48, the day after, three times | d, e, e | question 5 to 8 s after the lamp each time | 0 |
| Dec 28 18:42 | e | all look up, fight, window | 0 |
| Dec 31 23:57 to 0:03, mind | d, e | nothing, as it must be | 0, 0 |
| ball by hand, three times | c | bay twice, ducks; plus once riding on it with the thumb held | 0 |
| drawer; "Everybody is here" to the landing | c | (started by him) | 0, 0 |
| the whole trip to the island, Dec 30 17:18 | c | (started by him), 281 s | 0 |
| save of the finished boat -> old live build -> joined build | j0, c | `S.x24` unchanged by the old build, boat stands | 0, 0 |
Programs 78 (April) to 82.
In d also: ball (riding on it), boat from "Everybody is here" to the landing, the island: 0 errors each. Not in e again (it differs only in repair 12). Never: a phone, real time, sound, the real model.
On evenings of the lamp the visit is now protected but nearly empty after the scene: Jan 6 in d, two minutes of dark rain. It needs two good small ones there.
