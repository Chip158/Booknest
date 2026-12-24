# RESULT: fronts (sixteen shops, station tower, library)

File: `S/v21/build/fronts/index.html` (from base2.html). Parts: `src/` (a0* helpers and door leaves, a1-a9 fronts, a99 library, a995 lamp boxes, b1 behaviour, `ed.py` every changed old line with its reason, `src/mk.sh` builds). Pictures: `BA-fronts.png`; all 18 from one camera in `shots/q17.png` (dusk) `fall.png` `spring.png` `rain.png`; phone view with the buttons `shots/k1.png`, at dusk `shots/k2.png`.

## Built
- All 16 shops of the card table through `V21.front`, each with its own body, top edge, windows full of things, door, name and big thing. Order: cafe, records, books, cinema, pets, phones, thrift, grocery, studio, bikes, arcade, bakery (hatch with counter on Needle Way), threads, nursery (with glasshouse), evergreen, lantern.
- Station: brick hall, three arches, name on an iron and glass canopy, and the 18 high clock tower at the north corner with four live faces; it closes Main Street.
- Library: three pushed slabs in one folded skin, diamond net, solid heart, book ramps, yellow-green stair, concrete lintel.
- Names 4.6 to 4.9 high: whole name on screen in the phone view from the middle of the road, under the pills (exceptions below).
- Doors: door sheet at double size, new leaves with hours in gold and a letter slot; the OPEN plank smaller; one wreath per door that opens with the leaf.
- Old name cards, hours posts, box lamps, planters, shutters on every wall, corner stones: gone at new fronts. Racks at the end of the front. Hay on four fronts. Trivia table moved off the cafe door to the lawn at x -39.
- Night: every shop its own light colour and its own colour on the pavement; closing keeps .58 until 23:00; bakery only the oven from 4:30; twelve lanterns light one after another; marquee lamps run; arcade screens flicker, pixel ghost changes once a second.
- Moves: big record (open only), three wheels in the wind, drip from the can, phone and tower tell the time. Small near sounds from existing ones (clink, bubbles, blip, pop, page, chime, strike, plip, chime4 before a train).
- Blackboards: a drawing and a few words of today (film, record on the needle, next train, last loaves, econ specials). "help wanted" on at most two. "NEW LOOK" never. The marquee shows tonight's film.
- Awnings and marquee keep rain and snow off (`V21.cover`), stand-out windows cannot be walked through (`V21.seg`).

## Numbers (tools/meas.js, save14, 13:00; draws / thousand triangles)
| | main west | main east | cafe | Fog St | Mocha's gate | square | market corner |
|---|---|---|---|---|---|---|---|
| base2 winter | 118/157 | 129/192 | 127/281-292 | 115/150 | 172-180/225 | 215-222/287 | 98/215 |
| now winter | 114/182 | 121/227 | 135/299-310 | 109/173 | 159/249 | 154/268 | 98/224 |
| base2 fall | 118/172 | 130/196 | 118/271 | 110/145 | 166/227 | 81/171 | 95/215 |
| now fall | 119/201 | 119/228 | 129/288 | 105/167 | 154/252 | 86/186 | 94/223 |

Programs 82 winter, 76 fall (none added). Halos 442 to 406, pools 144 to 141. Textures in memory 224 to about 135 (the painted walls and signs of the shops are gone; the door sheet grew from 1024 to 2048 square). Sign rows 448 to 767 all taken, about 20 percent of the width free for wider phone fonts. Start: processor time +66 ms (three pairs, noisy machine).
Checks passed: syntax, no __ev, smoke 1 9 15 21, three saves (what shrinks also shrinks in base2), tour 390 x 844 errs []; walking lines unchanged (474 points), the way to all 18 doors free.

## Not met, or not done
1. **Size of code: 126 KB, the plan said 60.** Fronts have 4 000 to 10 500 triangles each, not 1 600 (grocery 10.5 k, cinema 8.3 k, thrift 8.5 k, books 8 k). The views stay inside +35 k, but **main east now stands at 227 of 230 k** and `streets` still wants 12 k there. First to cut: grocery crates and shelves, cinema lamps, the books cart.
2. Start +66 ms, the plan said 50.
3. Puddle & Crumb, Drizzle Threads, Fern & Moss: name partly behind the square's lamps, swags, stalls and Christmas tree in winter. Spoke & Sprocket: the camera has the Fogwell in its back, stands close and cuts the first and last letter.
4. Not built: fold-open cafe glass, real guests at the window bar, drops off the awnings, muffled rain under cloth, umbrella stands, planters and pots that follow the season (only the nursery's do), Mocha's face on the glass, people stopping at windows, a queue at 19:00, Rowan winding the clock.
5. Silhouettes were judged by eye on the sheets, not tested in black at 40 units with other people. Never seen on a real phone.
6. With five lamp posts gone (below) the south pavement of Main Street is a little darker at dusk until `streets` sets its lamps.

## For the others
- **Kit fault:** `K.awn` starts with `k=0` but draws the cloth out, so a shop that is closed at the start kept its awning out. Repaired from block B (`for A of K.AWN.L if(!A.k)K.AWN.set(A,0)`); the kit should start with `k=1`.
- `streets`: five lamp posts before names are out through `V21.lampNo` (cafe, books, cinema, thrift, lantern). Things on the forecourts have their feet at .20. The cinema's red floor lies at .226 in front of its doors.
- One tree at (137, -12) is out: the tower stands there.
- Lantern Square: four hooks of the swags raised from 4.75 to 5.8, above the names.
- `play`: `FRO.move`, `FRO.marq(g,1024,256,title)`, `setMarquee(title)` work as before.
- The film list contains "Steamboat Willie"; the marquee and the board skip it because of the name. When it is the film that really runs, `setMarquee` still shows it.
