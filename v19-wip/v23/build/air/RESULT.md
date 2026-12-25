# RESULT: card air, "he flies"

Pictures: `pics/`. Files: `far.js` (far rule) · `row.js` (Otter Row) · `otters.js` · `p1-build.js` `p2-fly.js` `p4-gulls.js` `p3-life.js` (plane) · `roofs.js` · `garden.js` · `airmail.js` · `edits.py` · `FAR.md` (for card lamp).

## What it does now
1. **Far rule** `__FAR={on,k,free()}`. Distances as in the plan, with two changes seen in pictures: rows of trees count as "big" (138, not 70), things under radius 4 stay to 95. A brake pulls the far edge in to 74 % when a view is over 232 draws / 290k (never nearer: houses then keep windows without walls). High/Ultra has its own, wider brake. `free()` gave back about 800 shapes after a flight.
2. **Flight.** First two flights: the lens stands on the water before the two of them, the engine coughs twice, then one swing round the machine and one is behind it; from the third flight a short one. In the air the horizon lies in the upper third, the wing below the middle. On water the lens comes down to the waves. Thumb: dead spot, soft curve, two filters; less roll than before.
3. **Mocha** comes along when he is near and awake (else he waves from the dock). He leans late, looks at what lies below, turns round to you, lets go with both sleeves in a dive. 20 new lines.
4. **Light:** low sun shines through the wing cloth when it is ahead, a spark runs along the upper wing when it is behind, `YR.c` colours the wings. Mocha's sheet is done by card year, not here.
5. **Wake** of flat foam (one draw, program of the sea spray). **Three gulls** fly beside the wing for 20 s once a flight by day (one draw).
6. **Home:** past the row, one wide turn over the bay, down on the water, tied up. 600 random starts in the simulator: all home, 26 s mean, 35 s at most. Landing by hand near the dock ties up by itself.
7. **By itself:** `OTR.F.pass()` crosses the first picture along Maple Row and rocks its wings. A round over the bay at about 11 and at dusk, only when he is outdoors, 62 to 170 units away.
8. **Found by:** note from Reed (once), line on the Today card until the first flight, Mocha wants to see it more often until he has flown.
9. **Roofs:** coats on a drying rack (Threads), a record that turns while the shop is open (Records, own mesh, seen only from above 9), a dish with a gull on her nest (Cascade).
10. **Otter Row** in small steps, a far version from 70 units (52 in flight), smoke from four chimneys (the three nearest chimneys of the town smoke now, not always the same three), knocking at the red door. Planting is off (`OTR.plot=0`).
11. **Airmail** from the third flight on, "Let go" only with the garden ahead within 45. All eight gardens dropped at.

## Numbers (joined game, phone level, lens alone)
Air: over the square 212 / 283k, first sight of the town 189 / 281k (at night 237 / 335k for the few pictures before the brake has closed), market 189 / 272k. Dock 44 to 68 draws. The sun's own picture comes on top when drawn anew (up to 98 / 180k); in flight it is asked 8 times a second for movement, not 30. Walking views in snow: west 144/231, east 114/247 (limit 240k), square 143/287, others inside. Programs 81 to 82 in winter, 78 else: **none new**. Longest late slice 19 ms under fourfold load. Save `S.fly={n,d,a,m,r}`, 40 bytes, fix and union.

## Old lines changed
Promenade rail, `RAMPZ`, `V21.drop(V21.pier,'ferry')`, word list in `p21RideAsk`. Wrapped: `intersectsObject`, `fsBend`, `updateYou`, `shcTick`, `popBusy`, `f6Busy`, `KR.busy`, `fmTele`, `pxPort`, `fishEdge`, `holCands`, `f6Cands`, `svUnion`.

## For the joiner
- `far.js` stays the first piece of the block.
- `OTR.F.sn` keeps `{g,lp}` for card sound; `on/mo/x/y/z/fl/end()/pass()` are used by lamp, year, body, sound.
- His normal bubble hangs at his place in the town; in the air his words use `#flsay`.
- A test that puts Mocha beside you first sees his old running hug.

## Tested
All dates of 4.5, a flight on each, 0 errors, but over the last three builds: small changes came in between. With the final files again: Dec 31, Jan 6, Oct 20, Jan 5 by day, diary test GONE 0. Eleven views only in snow. Real touches, final files: tag, thumb, "Fly home", walking on (he alone; in the dusk film with Mocha a script pressed the tag). "Fly home" at seven moments, 2 minutes of wild stick in the game, 60 in the simulator, phone turned, teleport in the air, eight gardens, day round, pass: on earlier builds of today. The v22 game keeps `S.fly`.

## Still wrong or not proven
- Never on a phone: speed, heat, and the engine sound are unknown to me.
- I saw a stopped or slow clock only; the thumb at 60 pictures is judged from numbers.
- The Needle's soft wall gives way by 1 unit. The far version of the row is plain. Row tenants from the cast: left out.
- Saver and Ultra not flown. Krampus's call and an evening event in the air not acted out (`KR.busy`, `f6Busy` say no).
- Fireworks from the plane: colour on the wings is built, not seen (year's bursts were not in my join).
