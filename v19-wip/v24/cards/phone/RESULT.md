# phone: the game on a real phone (Dec 29, 09:10 UTC)

## Verdict
1. READY, and in the last joined build (J5, `/dev/shm/side/J5`): nothing breaks in the bad places a phone can bring (frame of another page, storage forbidden or full, no net, slow net, a new version put up, graphics taken away), 0 page errors in every run. (Storage forbidden or full, no net, slow net and the new version were run on the build of 05:01, without wave 3; frame, lost graphics, slow phone, long visits, start and great moments with this card.)
2. Five real faults are repaired; the worst: a phone on low power that fell to the emergency level once stayed there at 15 pictures a second for the rest of the visit.
3. Not reached: memory is well over your 300 to 400 MB when everything is added up, and with the processor slowed four times there are still pictures over 200 ms; the memory is the same as in the version he plays now and calls fine (compared 45 s after the opening only); the long pictures I have not compared with it.

## Measured
The machine never was quiet (load 8 to 27 on four processors). Times are good for comparing with each other, not as a forecast for his phone. Counted things are not touched by that.

| what | before | now |
|---|---|---|
| Phone gives 30 turns a second (low power), slow for a minute or more, then good again | falls to the emergency level, 15 pictures a second, no way back in 70 good seconds, nor in 120 | gets 30; normal level 44 s after it fell (16 s after the phone was good again), full sharpness 88 s after it fell |
| Shader programs after the graphics were taken away and given back | 44 of 81, still 44 after 37 s (each missing one is a stop when he comes round the corner) | 81 after 12 s; with real drawing on this slow machine 78 after about 30 s |
| Writing to a neighbour in a frame: where the line stands | at the very bottom, under the keys or shoved up with the whole page (read in the code, not seen on a phone) | 428 to 472 of 844, the face in the free half (`best/1`) |
| Mocha's photo of himself in the middle of the snowball fight | happened, about 120 ms of work in one picture (loaded machine) | not in great moments, talks, walks by the hand; in the street as before |
| Nobody touches the phone, nobody moves in the picture | 30 a second | 20 after 45 s; Dec 31 from 20:30 on stays 30 (checked at 20:36) |

| state of the game | |
|---|---|
| Start, not slowed | code runs 1.0 s, town built 7.2, first picture 11.2 s; own processor time until then 4.0 s |
| Start, 4x / 6x slowed | first picture 36.6 / 46.0 s |
| Longest task after the opening, own time | not slowed 61 ms; 4x: 24 tasks over 200 ms after the first six seconds, longest 390. They are whole pictures; the arrival of a second file is not among the ten longest |
| One picture, script and three.js, half of them under | street 10.7 ms, fight 10, heap 9.4, giant ball 9 to 13, laundry 10 to 20, whale 14 to 19, Luma 8, boat 11. (JUDGE2's 3.4 ms was without three.js.) Four times slower that is 32 to 80 ms: such a phone would not keep 30 |
| Ten places, own time per picture | 12 (needle) to 27 ms (square), at load 9 |
| Garbage | 15 to 20 MB a second here, mostly boxed numbers, which Safari's engine should not make; collecting costs 3 ms a second. Nothing changed |
| Canvas to chip while playing | about one a second, the lamp light, 512 x 512; three times a sheet of 2048 x 2048 in the first two minutes. No new card sends one per picture |
| Memory 45 s after the opening, his version / ours | heap 96 / 100, textures 122 / 122, shapes 34 / 34, targets 27 / 27, canvases 105 / 105 MB |
| 30 minutes with three big ones, start -> 15 -> 30 min | heap 104 -> 124 -> 129, textures 138 -> 185 -> 188, shapes 39 -> 83 -> 84, canvases 105 -> 116 -> 116 MB. It levels off; the same play twice leaves nothing |
| Typed arrays beside the heap (one snapshot) | 175 MB, 136 of them shapes |
| 400 kbit | opens after 67 s, with "still fetching the town..." |
| Newest JavaScript | second files ES 2018, his version ES 2020: nothing new for Safari to stumble over |
| Window 390 x 640 (as with bars) | first three minutes: no two tags on each other, faces whole (`best/4`) |

## What I changed (`phone.js`, one block of 7 KB; no old line, no second file)
1. The old talk goes up before the keys come and down again after (only on a phone in a frame, upright).
2. After the graphics came back the missing shaders are translated quietly, a few ms a picture.
3. The emergency level gives 30 pictures where the phone only has 30 turns, and so finds its way back.
4. `HAP.low()` is also true on a phone that has stepped down three times today: fewer people at the ball and the whale (that it turns true I saw, the smaller crowd I only read).
5. No selfie of Mocha in a great moment, talk or walk by the hand. 6. 20 pictures when nothing happens.
7. A search by name through the whole town every four seconds: struck off. **In all my runs this place was never called, so I have not seen it work; it does no harm.**

By reading: save every 8 s, on hide, pagehide, freeze and unload, all new things are in it; every line to write in has letters of 16 or more; long press, double tap, rubber band, audio "interrupted", lost graphics are looked after already (earlier rounds); drag surfaces of the new cards take the finger rightly.

## For you
- `v22/join/fix/speed/pack.js`: on a line under about 270 kbit the page says after 90 s that it could not load and the tap begins from nothing. 90000 -> 240000 (`FOUND/w3-phone.md`). Not built by me.
- Put nothing up between Dec 31 20:00 and Jan 1 2:00 his time: the publishing tool says open pages move to a new version "at their next quiet moment".
- Next round, memory: 116 MB of canvases stay after they have gone to the chip, 78 MB of shapes belonged to things that were not visible at the moment of the snapshot.

## Not proven
A phone. Safari (WebKit not installed). How high his keys are (I take 352 points, or what his talk with Mocha has learned). That low power means 30 turns (known of Safari, not seen here). Heat and drawing time. When his phone throws the page away. The seven-day rule of Safari for storage in a frame. Laundry and whale repeated for leaks. The first version of my own block vetoed every selfie as soon as he had a mind; found and cured before READY.

## One minute on his phone
1. Settings, "How is your phone doing?", after the first snowball fight: one screenshot. Worth more than this whole table.
2. Talk to Gus, "Say something...": does the line stand right above the keys, does he see Gus's face? The same with Mocha.
3. Put the phone away for ten minutes and come back: is the town there by itself, or does it say "tap to wake it"?
4. Low power mode on, two minutes of walking: does it stay smooth?
