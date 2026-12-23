# BUILD-PERF: room for better graphics, same picture
File: /tmp/claude-0/s/506499491324/scratchpad/b/perf/index.html (md5 621706482e5bbfb15c90f67255a3ab52). One block, `/* ==== V19 PERF ==== */`, plus 17 one-line edits outside it. `apply.py` rebuilds the file from base + `pf1.js` (the block) + `edits.py` (the one-line edits).

## Draw calls, triangles, programs (PHONE tier, 390x844)
Average of 8 directions per place, with the worst direction beside it. The shadow column is one redraw of the shadow map. "Both" = main + shadow in a frame that redraws the map. Save: 30-day save, 22 December.

| place | main | main, worst direction | shadow | both | triangles main | triangles shadow | programs |
|---|---|---|---|---|---|---|---|
| 13:00 start view | 226 -> 139 | 226 -> 139 | 241 -> 53 | -59% | 176k -> 186k | 118k -> 117k | 69 -> 67 |
| 13:00 Mocha's house | 206 -> 141 | 438 -> 247 | 81 -> 41 | -37% | 187k -> 200k | 72k -> 76k | 70 -> 67 |
| 13:00 the market | 209 -> 138 | 391 -> 205 | 131 -> 48 | -45% | 229k -> 237k | 136k -> 138k | 70 -> 67 |
| 13:00 main street | 207 -> 131 | 394 -> 200 | 146 -> 43 | -51% | 188k -> 196k | 110k -> 113k | 70 -> 67 |
| 13:00 lantern square | 226 -> 164 | 412 -> 259 | 156 -> 58 | -42% | 235k -> 243k | 131k -> 135k | 70 -> 67 |
| 13:00 the station | 174 -> 119 | 572 -> 297 | 44 -> 31 | -31% | 178k -> 188k | 65k -> 67k | 70 -> 67 |
| 13:00 the waterfront | 178 -> 125 | 395 -> 226 | 84 -> 37 | -38% | 192k -> 202k | 94k -> 95k | 70 -> 67 |
| 13:00 lantern lane | 196 -> 139 | 268 -> 177 | 177 -> 54 | -48% | 188k -> 200k | 97k -> 102k | 70 -> 67 |
| 20:00 start view | 298 -> 180 | 298 -> 180 | 293 -> 74 | -57% | 233k -> 246k | 124k -> 128k | 69 -> 67 |
| 20:00 Mocha's house | 209 -> 143 | 427 -> 235 | 109 -> 60 | -36% | 184k -> 198k | 102k -> 107k | 70 -> 67 |
| 20:00 the market | 212 -> 140 | 396 -> 207 | 204 -> 61 | -52% | 211k -> 220k | 129k -> 137k | 70 -> 67 |
| 20:00 main street | 213 -> 136 | 401 -> 204 | 269 -> 68 | -58% | 186k -> 194k | 140k -> 144k | 70 -> 67 |
| 20:00 lantern square | 225 -> 162 | 413 -> 257 | 227 -> 73 | -48% | 237k -> 245k | 145k -> 149k | 70 -> 67 |
| 20:00 the station | 180 -> 126 | 588 -> 313 | 82 -> 45 | -35% | 176k -> 186k | 75k -> 78k | 70 -> 67 |
| 20:00 the waterfront | 181 -> 128 | 402 -> 233 | 146 -> 47 | -46% | 177k -> 188k | 91k -> 95k | 70 -> 67 |
| 20:00 lantern lane | 200 -> 143 | 273 -> 183 | 269 -> 80 | -52% | 185k -> 197k | 147k -> 152k | 70 -> 67 |

Goal (30% fewer outdoors): met for main + shadow in every place (-31% to -59%), and for the main picture alone in every worst direction (-33% to -49%). On the 8-direction average of the main picture alone, lantern square (-27/-28%), lantern lane (-29/-28%) and the waterfront (-30/-29%) sit just under or on 30%.
The baked meshes add 3 to 7% triangles, because a shop is now drawn whole when any part of it is in view.

Shadow map redraws, average shadow draws per drawn frame (clock.js):
- follow view, he walks alone: 30 a second, 181 draws -> 3.3 a second, 6 draws
- you stand on main street: 18.5 a second, 96 -> 1 a second, 1
- you walk: 30 a second, 149 -> 30 a second, 41

## Same picture
- Same page, same frozen moment, baked meshes on against off (ab2.js, 18 views, hours 13 and 20, rooms and a cut-open shop included): 0 to 282 of 329,160 pixels differ by more than 16. The 282 are the needle's disc at the screen edge: the old build culled it too early.
- Old build against new build at fixed seed, clock and camera (shots.js + cmp.py, 11 views, hours 13 and 20): at most 0.125% of pixels differ by more than 16, except the start view at 0.197%, which is Mocha's soft blob. The rest are 1 to 10 pixel strips where two walls share one plane.
- 70 scripted moments (flows.js: door, wheel and ride, ferry, train, four holidays, October, decorate place/move/turn/put away, bike, rooms, walls fading, rain/snow/fog, pets, selfie): decorate is pixel for pixel the same, and the random-number state is the same at every step. Differences over 0.13% are only the halo fixes below and Mocha's blob, plus one moment: stepping out of the cafe, where 1-pixel floor lines move (0.55%) for part of a second.
- July, October and a first snow in November: at most 0.020%.

- Saved game after the same visit in both builds: 49,695 letters, the same letter for letter (savecmp.js).

## Items
- code-7 one shadow draw per object: FIXED. Wrapper round renderer.renderBufferDirect. Shadow draws per redraw, all changes together: 44 to 241 -> 31 to 58 by day.
- code-8 shadow clock: FIXED, two choices of mine. His bob, sway and stretch no longer count. While he moves (bike too) the map rests and a soft blob falls where his shadow would, gliding every frame; his real shadow returns when he settles. A cut wall asks for a redraw when it changes, not whenever the camera moves. You walking stays at 30 a second (at 20 your own shadow would jump about 0.1 m back and forth); others near 15, far 8.
- code-9 merged batches: FIXED. Mocha's house outside, every shop, houses, needle, lighthouse, park, troll, ferry, sails, mailbox, bikes, wheel, tree cells. Pet shop room 66+89 -> 48+26 (main+shadow); nursery room 45+32 -> 37+30. The finding was partly wrong: 116 of the 132 pet shop meshes are the five animals and most of the nursery's are Willa, not furniture. The animals are baked per rigid part.
- code-10 signs: FIXED. The world's sign pieces are one draw (lit bulbs too); the blade signs over shop doors are one more, and each still goes away with its own shop.
- code-11 shops whole: FIXED. Walls, front, roof and awning are one mesh; a shop from the street costs 6 or 7 draws in all, sign included (was 19). A hidden wall is left out of the index in the same frame; while a shop fades, the old pieces are drawn.
- matrices: FIXED. Matrices composed per frame 3,227 -> 369; the walk over the scene 0.50 -> 0.11 ms, plus 0.06 ms for the check (test machine).
- code-12 sharpness: FIXED. adapt.js: 1.5 -> 1.0 after two slow stretches, back to 1.25 after 20 s and 1.5 after 41 s of steady 30 fps; the old build stays at 1.0 for the rest of the run.
- code-13 shaders: FIXED. Old build: 3 programs on first going outside and 1 more at the market. New build: 67 from boot through a walk, 10 places, rain, snow, fog, a selfie, 11 rooms and four times of day. Causes: prewarm samples without a colour attribute were filed under another key, and ground snow was switched on after the last compile.
- camera-13 marquee: FIXED. The marquee and its bulbs fade with the cinema; the 28 bulb halos are one draw instead of 28. Also added: the records' disc, the library's roof slab, the PUBLIC MARKET sign.
- people-6 lamp glows: FIXED. Halos drawn from outside a room's walls: cafe 13, records 4, bakery 5, Wendell 3, most shops 1 -> 0 in every room reached. In the empty starter home the halos, the computer's glow and the light patches of furniture that is not there are out.

## Checks
node --check ok on both script parts; smoke at 1, 13 and 20: errs []. WebGL1 and Battery saver: no errors, 0 pixels over 16. High tier, one view: 458 -> 218 calls, no errors.

## Left
- Not measured on a real phone; all numbers are counts on a software renderer.
- Baking adds about 0.08 s of work at boot when the code is warm, 0.25 s in the real page on this busy machine, and about 9 MB of memory.
- Town Hall and the Fogwell have no outside that can fade, so they still cover Mocha when he is behind them. I tried hiding their outer box; it looked broken, so I took it out.
- When a shop is cut open for someone standing behind it, its back wall still stands in front of him. That is old behaviour and a camera matter.
- Small indoor goods still cast shadows: turning that off would change the picture.
- The shopkeepers and townsfolk are still drawn piece by piece (another builder is redesigning them).
- Ultra tier not finished: the software renderer ran out of time.
- A holiday switched on in the middle of a session can still compile one shader, as before.
- The long comment above the shadow clock (F14) still describes the old rates; the new ones are noted on the changed line.
