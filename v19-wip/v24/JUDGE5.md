# JUDGE5: the quiet repair round for January, played as him (Dec 30, 03:42 to 05:28 UTC)

## Verdict
1. **Better than live (test 25), and I found nothing in it that is worse.** Everything the three builders made stays in; I put nothing back to its old state.
2. New Year's Eve is the same evening as in test 25: the evening from 20:28 to 21:20 and the hour from 23:15 to 0:05 played on both builds, midnight a second time on both, and once more on the last build but one. The show stands on the same seconds.
3. The neighbours finally have a life in January. A story went on, on 17 of the 20 days I played (JUDGE4: two parts in five visits). Gus owes Wendell sugar on Jan 1, practises knocking on Mocha on the 10th, brings two hundredweight of it on the 14th. The chess by post ends on the 20th with "MATE!", "TO THE LAKE?" and "you have no beard." That is the best writing in the game.
4. The red string comes to its end, by itself, with a thumb that never follows it: three times in three natural visits (127 to 132 s; the third on the final build), twelve times more by script. The town leans, a duck slides past. Before: never for such a thumb.
5. Rooms look lived in. The two do not stand before a bare wall any more, except in the first second of a door.
6. Fewer things to draw: 219 to 173 in a picture at night, 141 to 137 by day (mean of five places); shader programs 83 to 79 at the worst; memory 1167 to 1088 MB on this machine (one run each). The price: the second files, which load after the start, are 51 KB heavier.
7. I repaired nine small things (below). The biggest: the island never ended for a thumb that keeps pushing the stick (eight minutes, three evenings running), and an evening of the lamp could be six minutes of nothing.
8. No page error in 50 visits, 14 runs of New Year's Eve and about 45 other tests (one test had errors: my own hook in it was broken). About eleven hours of game time.
9. **When to put it up:** the rooms, the kerb snow and the ship are switched to their old state on Dec 31 and Jan 1. If it goes up today he sees Mocha's house furnished on the 30th, bare for two days, and furnished again on the 2nd. So either it goes up on Jan 2 (my advice: test 25 is good for the great evening, and nothing of this round was made for it), or you take the day switch out of the rooms first (one line, see "For the lead").
10. A real phone, a real thumb, a real ear: nobody.

## The build
- **`/dev/shm/judge5/final3`** (`test/`, `site/`, `pack/`; a copy of `test` and `pack` that survives a restart: `N/cards/judge5/final3`), `NAMES=1 bash N/build.sh OUT` from the sources as they stand now. `N/JOINED` points there.
- done 1, n 4, syntax 0, names proven the same. `pack/town-5cd955778b.js`.

| | test 25 | as given | final3 |
|---|---|---|---|
| first file, gzip (bytes) | 2,921,892 | 2,922,516 | 2,922,528 |
| page | 16,767 | 16,768 | 16,767 |
| second files together, gzip | 808,515 | | 860,001 |
| tales / rooms / inside, raw | 115 / 117 / 123 KB | 191 / 155 / 133 KB | 191 / 155 / 134 KB |
| shader programs at the worst (flight, Jan 11 19:42) | 83 | 79 | (visits: 75 to 80) |
| things drawn, mean of 48 pictures at a fixed lens, Dec 29 19:00: home / Maple Row / square / Main Street / back yard | 189 / 196 / 283 / 249 / 179 | | 126 / 151 / 270 / 200 / 118 |
| the same, Jan 5 at noon | 113 / 128 / 201 / 175 / 88 | | 112 / 122 / 215 / 160 / 74 |
| script per picture, median (ms) | 2.1 to 3.2 | | 2.0 to 3.4 |
| memory after four minutes, real clock, one run each (page + picture process) | 1167 MB | 1088 MB | |

First file: 636 bytes more than live, less than one KB. The draws and the programs were measured on the build with the first of my repairs, before the later ones; those touch neither.

## New Year's Eve against test 25
Same save (morning of Dec 31 played), same quiet thumb, no mind.
- **20:28 to 21:21, both builds.** The two runs did not stand in the same place: in the new one he let himself be led once more at 20:29:54, to the yellow plane at the far end of the pier; in the old one he stayed at the paper boats. Chance: both invitations are in both builds. Everything of card eve came in both: hat, rockets, clock, lanterns, horn, tape measure, HAPPY NEW EAR, soup, 21:00 the small ones, 21:14 the cannon.
- **The rehearsal of 21:04 did not come at the yellow plane.** That is not this round: card eve is the same file byte for byte, and with the same save at 21:03 it came in test 25 and in the new build alike (four runs). I put him there in test 25 as well: six minutes, no rehearsal. So the live version has this, too: who stands at the yellow plane from 21:05 on gets it only when he has walked away from there (until 23:10).
- **23:15 to 0:07, both builds:** the hat goes at 23:29:29 and 23:29:25; "one!" 0:00:00, happy new year 0:00:04, heart 0:00:22, umbrella 0:00:24, gold rain 0:00:44, "is that ME" 0:01:26, waving 0:01:31, the same in both to the second (one second of my own sampling). "was it now?" at 0:01:58 and 0:02:03, "walk me home?" at 0:02:26 and 0:02:33: JUDGE4 found the same spread in one and the same build.
- **23:58 to 0:03 once more on both, a picture every three seconds:** the same rockets in the same order (`best/5-midnight-live-above-new-below.jpg`).
- **Last build but one:** 20:27 to 20:58 all of the first ten; 21:03 to 21:15 the rehearsal; 23:50 to 0:06 midnight. Then one more change went in (the lens of the knot in "hold this"), which cannot be met in the evening.
- My repairs are switched off on Dec 31 and Jan 1, except two that can only be met before 16:00 (the first pictures of "hold this") or on the island (she brings them home after two and a half minutes).

## First evening, Dec 29
**With a mind, 18:40, 15 minutes (h1):** moth at 26 s, snowball fight at 67, his own first sentences at 168, needle at 295, run, the drawer and the drawing at 413, ducks at 524, **kite at 608 and shadow at 665** (here was the hole of JUDGE4 from 625 to 715), the guest sheet at 703, umbrella for a cat at 845. **Without a mind, 19:12, 12 minutes, last build but one (h2):** fight at 25, needle at 160, run, kite, scarf, the little boat at 371, the umbrella, the sheet at 686. Both whole. I would not put the phone away.

## January
"story" = a part of the neighbours. "near" = Mocha within eight steps outdoors, scenes counted against him. Thumb: a machine that dawdles, answers what is ready, never types. A = first chain (one save from Jan 2 to 20), B = a second one from Jan 10 on, C = three more days on the last two builds.

| day | morning | evening |
|---|---|---|
| Jan 2 A | **story: swimming lesson in a bucket** (behind a snowball: repaired), fourth boat | seven parcels, island at 76 s |
| Jan 3 A | sunspot, island | kite, the empty frame, a sneeze, **"Somebody" at 160 s, whole, 134 s**, oranges |
| Jan 4 C | **story: "that is your mother"**, island whole in 154 s | first prize, fifth boat and first flight, whole in 319 s |
| Jan 5 A | **story: chess by post, one** , by the hand to the café, forty cups | the hat, fifth boat and first flight |
| Jan 7 A | **story: "there is sawdust in my eye"**, island | Gus's shadow, flight whole, the run |
| Jan 8 A, **only indoors** | striped sock, **story: Gus hides behind his newspaper**, somebody at the window, the snoring book, a flying book, needle | popcorn, the square ghost in the arcade, a moth, a crab with a price, Mocha behind the cabin door with SOMEBODY, a pigeon in his chair |
| Jan 10 A | **story: Gus practises knocking, Mocha is the door**, a captain on books, **a fish that went back by itself**, umbrella for a cat | moth, flight whole |
| Jan 11 C | **story: the letter**, by the hand, island whole | puddle, oranges, train, salmon, crab, ducks |
| Jan 12 A, **only rain** | **story: the letter**, island (never ended: repaired) | puddle, crab, shadow, ducks, oranges, salmon |
| Jan 13 B | **story: the letter**, island whole | puddle, train, shadow, ducks, oranges, crab |
| Jan 14 A | **story: sugar with interest**, the claw, parcels | umbrella for a cat, island (never ended) |
| Jan 15 B | **story: chess, two**, the claw, balloon | moth, the star, parcels, flight |
| Jan 16 A | **story: chess, two**, island (never ended) | moth, **the star**, the empty frame |
| Jan 16 C, final build | a little cloud that follows him, **the red string to its end** (127 s), "up", a price tag on a crab, the run | kite, empty frame, hat, sneeze, salmon, scarf |
| Jan 17 B | **story: "me. i am seven."**, ducks, hat, sneeze | kite, scarf, shadow, run, roof, cloud |
| Jan 18 A | **story: chess, a pavement part**, island whole, run | evening of the lamp: puddle, moon, umbrella, shadow |
| Jan 19 A | "up", **the hiccups**, roof | **evening of the lamp: nothing at all in six minutes** (repaired; played again: queue, kite, cloud, train, scarf) |
| Jan 19 B | **story: chess ends**, the hiccups, train | moth, moon, flight, parcels |
| Jan 20 A | **story: chess ends**, **the red string to its end**, hat | sneeze, snowball fight, crab |
| Jan 20 B | empty frame, **the red string to its end**, salmon, **story: sugar with interest** | bulb, sleep, queue, balloon, oranges |
| Apr 14 | queue, first boat, run, April, a flower that closes | puddle, umbrella, salmon, oranges, **the sheet, whole** |

- **How often does a story go on?** On 17 of 20 days (Jan 3 is the day of rest after three in a row; on Jan 16 C the string took the place, on Jan 19 A none could begin). Nearly always in the first minute, 34 to 45 s long, and in 13 of the 17 visits a great thing still came after it.
- **Does the string come to its end?** Yes: 3 of 3 natural, 12 of 12 by script (good thumb 60 to 68 s, wrong thumb 90 to 118, walked far away 96, never touched 77). One push of the stick ends it at once (1 of 1).
- **Do rooms look lived in?** Yes. Mocha's house, cinema and café are rooms of somebody now; "socks" on a moving box, the drawing of two at the wall. The same ten minutes through ten rooms as JUDGE4 (same script, save and hour): standing, both faces to be seen in 150 of 160 pictures (134 of 145 before); **walking 118 of 144, 82 %, before 111 of 165, 67 %.** In eight of the ten rooms something small began by itself.
- **Flight:** begun by itself on 4 of 13 January evenings with a finished ship (JUDGE4: four of five). Good now.
- **The run** came 7 times in 44 visits outdoors.

## What I repaired (old version beside each file: `*.before-judge5`)
| file | fault | cure and proof |
|---|---|---|
| `cards/happen/src/4b-stage.js` | the small snow head at the kerb, or the washing line, lay between the lens and a small scene or a story (Jan 2: the swimming lesson behind a ball of snow) | a stage is not taken when one of them lies on it or before it. 240 stages near the snow head: behind it 44 before, 0 after, no stage lost |
| same file | a neighbour played his scene behind the Christmas tree of Lantern Square (Jan 5) | what stands before one of the three points across the stage weighs more, and a place where it is covered is not taken at all. 420 places: covered points 15 to 12, no place lost (8 without a stage before, 7 after). A small gain |
| `cards/happen/src/3-wash.js` | when he walked past the washing line on the far side a sheet filled the whole picture | the sheets move aside like a curtain where the lens looks through to him, and back again |
| `cards/across/far/g-rise.js` | the island: "Take us home?" stood at the top for eight minutes when a thumb went on pushing the stick, on three visits in a row; so it was never done and came again every day | after two and a half minutes she uses the first pause of the thumb. Played with a thumb that never rests: play 147 s, home after 239 s in all |
| `cards/inside/src/3-hold.js` | "hold this" in a narrow street: Mocha stood on the side of the lens, and during Wendell's two sentences one saw the back of a hat | he goes to the other side and looks between the two |
| same file | "it said something": the gate post of Mocha's house before both; the knot: a ladder before it | both lenses look for the place where nothing stands before the faces |
| `cards/happen/src/5c-small.js` | an evening of the lamp: only quiet small ones may come, all of them were locked for four days, he who did not stand with the others had six minutes of nothing (Jan 19) | on such an evening the day before yesterday is long enough, and more than twenty steps away from the corner the ordinary ones may come, once a minute. Emil's evenings unchanged. After: five in six minutes |

All of it lies in second files. The first file grew by 12 bytes through me.

## What is left, worst first
None of these holds anything back.
1. **The calendar of this version** (not a fault, a decision): furnished on Dec 30, bare on Dec 31 and Jan 1, furnished on Jan 2. See verdict 9.
2. **The rehearsal does not come at the yellow plane** (live version, too). Cure for next year (`cards/eve/far/8-clock.js`): when it is 21:10 and there is no room, he says "come. there is more room by the rail." and takes him there.
3. **In the cabin Mocha held out his hand and was not in the picture, for fifteen seconds** (Jan 8, 18:40, right after he had stood behind the door with SOMEBODY; the guy half behind the ends of the logs). Seen once. In 104 made-up places of four rooms and 22 invitations it did not come again, in neither build. Cure to try (`cards/rooms/far/1-lens.js`): while `HH.inv` stands, the picture of the two has the first word, whatever the wall says.
4. **The evenings of the lamp:** he who does not take "Stand with them" is alone, Mocha near in 9 to 29 % of the seconds (Jan 18 and 19). Now at least small things come. Cure: after two minutes Mocha comes over once and asks.
5. **"hold this" with a dawdling thumb still takes more than two minutes**, twenty seconds of them with only the string and the street. Cure: the others come after 24 instead of 35 seconds without progress.
6. **The card of the day lies over the thumb stick** (after the hiccups in the library for 17 s, twice): he pushes and stands still. Old. Cure: the card closes when the thumb goes down in the left lower corner.
7. **Small scenes in a narrow place:** a gate, a mailbox or a sign can still stand at the edge (12 of 2,065 points in the town).
8. **The last picture of "hold this" by the lamp corner** is crowded: ladder, chair, mail box and seven people.
9. The neighbours' stories run out: with this pace all parts are seen by early February.
10. The small ones repeat every fourth day: the umbrella came six times and the shadow seven times in all my visits together. Good, but he will know them by Jan 20. New ones are worth more now than anything else for this part of the game.

## Marks
| card | mark | JUDGE4 | why |
|---|---|---|---|
| New Year's Eve | **10** | 10 | the same evening |
| neighbours (tales) | **10** | 9 | from two parts in five visits to one nearly every day, at the water, in the café, in the rain. Every part has a sentence one would tell somebody |
| "hold this" (string) | **9.5** | (worst of what was left) | the town leans: 10. Two minutes with a dawdling thumb: 9 |
| the fish that goes back | **9.5** | (left open) | he kneels, it lies still, it swims off. Nothing waits any more |
| the island | **9.5** | 9.5 | it ends now, for everybody, and the board stands no longer before him |
| rooms (corners) | **9.5** | 9 | "socks", two on a drawing, fog in jars. Walking 82 instead of 67 % |
| lens in the street and at small scenes | **9.5** | 9 | nothing big before a face any more in what I saw on the last build |
| "Somebody" | **10** | 10 | came on Jan 3 by itself, whole |
| kerb snow, cabin roof (eyes) | **9** | 9.5 | crests and boot prints are right; by day right before the lens a slight sheen |
| lean | **10** | 9.5 | a fifth fewer things a picture at night, four shader programs free again |
| the otters | **9.5** | (left open) | two arrivals on the final build, by day and at dusk: a soft cut, no picture from inside the yellow house, "shh." |
| ship | **9.5** | (too often) | hangs there every other evening, and one looks up again |

## Not proven
- A real phone, a real thumb, a real ear, a real mind (mine answers with ready sentences).
- The visits up to Jan 16 ran on builds before my last repairs; the last two builds were played on New Year's Eve, the first evening, Jan 4, 11 and 16, with the string, the otters and in ten rooms. The folder with the short names was played by touch for eight minutes (by the hand to the station with its scene, and Jan 5 at noon) on the last build but one.
- Memory: one run each, a machine that draws in software.
- Emil's evenings: not met, only left alone.
- Three weeks in one save with every day played twice: I played twelve days of twenty in the longest chain.

## For the lead
- **To have the furnished rooms on Dec 31 and Jan 1 as well** (only if this goes up before the 2nd): `cards/rooms/far/35-corners.js` line 51, `R.w5=R.eve()?0:1`. I have not played that.
- Best pictures: `cards/judge5/best/` (1 chess ends, 2 the string, 3 Gus and the door that smiles, 4 the star, 5 midnight live above and new below, 6 rooms, 7 my repairs before and after, 8 one morning in January).
- My scripts: `cards/judge5/t/` (`j.js` stays now to the end of a great thing; `mem.js` memory on a real clock; `drm.js` things drawn at a fixed lens; `tlb.js`, `lay.js` stages beside the snow head; `nyd.js` New Year's Eve at the yellow plane; `isl.js` island with a restless thumb).
