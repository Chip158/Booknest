# RESULT job `inside`: the market hall, the flying salmon, all shop rooms (after the critic's round)

File: `S/v21/build/inside/index.html` (from `base2.html`, built by `src/build.py` from `src/edits.py`, `a1..a9.js`, `a91.js`, `b1..b8.js`; `a91.js` and `b8.js` are new in this round).
Pictures, all with the new people: `BEST.png` (five for the owner), `THROW-inside.png` (flight, parcel, ring, you with the fish, with Mocha, Mocha with the fish), `BA-inside.png` (before above, after below: hall 13:00 snow twice, pet shop fall, station spring, cinema 17:00, library 20:00 rain), `ROOMS-all.png` (19 rooms, 13:00).

## What the critic found and repaired, worst first
**The hall**
- Two thirds of it were bare floor as soon as you left the middle, and most hours had no customers. Now: Morel stands behind a handcart (mushrooms, berries, "one. taste one."), crab pots and buoys by the window; customers at every open hour (Odalie, Jot, Birch, Dale, Luma, Tabitha, Monty, Basil, Chip); all keepers stay until closing.
- The "!" over Gus covered his sign: signs, lamps and paper fish hang higher. Two of the four posts are gone (they stood in front of your face and in front of the honey sign).
- At 17:00 the wall behind Gus burned out white: lamps moved to the customers' side and weaker.
- Someone standing between you and the camera hid you completely: people take a step aside ("oh! after you.") and come back.
- The price tag lay over Reed's hands and Gus's face: it shows only for what you stand at, and never while a fish is in the air.
- Low voices of whoever is there, one at a time, quiet.
- In landscape the letters of the wall signs vanished behind their own boards: repaired.

**The throw**
- "Throw me one!" had to wait up to 8 seconds for the other show; now yours comes first (or the button says "You are next!").
- The hug picture was full of pears: he steps into the lane, whoever stands in the picture goes to the door, and you see him, Gus, the sign (and Mocha, if he is there). Both arms hold the fish (the errand code put one hand back on the strap every frame).
- When Mocha catches it, you see him from the front and you turn to him; his catch line is no longer overwritten by one of his stories (the stories come later, none is lost).
- The fish was silver on cream and flew belly up: bigger, dark back, upright at the top of the flight. The ice lumps froze in the air after the catch: they fall.
- A tap that comes a moment too late no longer sends you for a walk; the moment of the finger counts, not the moment of a slow picture.
- When you leave the hall in the afternoon, Gus and Reed are at the stall outside at once (Reed used to take a half-minute detour).

**Other rooms**
- Cinema rebuilt: plush seats with brass numbers (you can sit in them), a low wall you can look over, stage curtain and footlights, wall lights, projector on two rods, popcorn cart.
- Station: clock in a brass ring, the real departures on the wall, pictures. Evergreen: tools on the bare workshop wall. Pet shop: weed, gravel, castle and lids for the fish tanks. Pantry: rail with copper and garlic, and a real back door (there was only a sign over a bare wall). Bakery: pictures on the bare wall.
- Library was dark brown at noon: brighter by day, warm in the evening. It is dim at 20:00 because it closes at 20:00.
- Wider ways in the pet shop (1.2 -> 1.8) and the phone shop (1.2 -> 1.4).

## Numbers (13:00, phone, new people)
| | Card | Measured |
|---|---|---|
| Hall, view from the door | 40 draws, 85 k | **34 to 40 draws, 140 to 154 k with everybody; 99 k without people.** Not met. Only the third of the hall you look at is drawn now, but there are more people |
| Other rooms, draws (base2 in brackets) | at most +6, never over 80 | cafe 39 (30), pantry 28 (21), bakery 34 (23), library 22 (16), station 27 (18), books 33 (26), records 36 (24), thrift 25 (21), pets 47 (41), cinema 22 (17), studio 35 (27), arcade 28 (22), nursery 35 (30), evergreen 25 (21), threads 31 (28), lantern 35 (29), phones 29 (21), bikes 26 (19). **More than +6 in nine rooms** |
| Pet shop in landscape | 80 | **95** (base2: 87) |
| Bare floor, first picture | hall 55, cafe, pantry, bakery 65, others 75 | hall 58, cafe 77, pantry 77, bakery 70, cinema 59, arcade 75, bikes 67; the others 77 to 88. **Mostly not met** (rugs count as bare) |
| Lane from the door to the counter | 2.0 | hall 2.2, ten rooms 2.0 or more; cafe, thrift, pets 1.8; threads, evergreen 1.6; library, records, phones 1.4 |
| Street views, 11 cameras | not worse than base2 | the same or less: market corner 178 k (215), cafe 230 k (292), alley 141 k (181) |
| Shader programs | none new | 83, as base2 |
| Start, processor time (4 pairs) | +50 ms | **+62 ms** (2115 -> 2177); measured before the last small edits of the throw |
| Code | 60 KB | **172 KB** |

## Checks
`check.sh` on this very file: syntax clean, no `__ev`, 1, 9, 15, 21 o'clock without errors, phone tour without errors. In one of five tour runs the tap on the walk button did nothing (he did not walk); the four others, two of them on this very file, walked 15 to 20 units. Cause not found, base2 not compared. Three saves: no key missing, nothing owned lost; the two month-old saves lose old diary pages, a wish or a costume piece from one start to the next exactly as base2 does (run three times each). A walking robot (260 steps in each of seven rooms) never ended inside furniture. The street numbers were measured before the last edits, which touch only the throw, the timetable and the cinema.

## Still wrong, honestly
1. Triangles, code size, bare floor, extra draws, three narrow rooms: see the table.
2. A few catalog things that are really big (beanbag in the arcade, chairs on shelves) still stand small on tables. The plan wanted framed cards; not done.
3. The market is closed after 18:00, so the hall is empty then.
4. On the evening of Dec 22 the winter street market takes four keepers away; the hall has five people at 17:00.
5. All speed was counted on this machine, not felt on a phone. The tap window was tried at 5 to 15 pictures a second.

## For the merge
- Old lines changed: 78 short edits, all in `src/edits.py`. New since the last report: cinema seats, wall, projector, beam, popcorn, stage glow; Evergreen partition colour; phone table and lamp; `RS.bakery`.
- Timetables: `TXC` for reed, honey, hollis, dale, birch, jot, clem, barnaby, morel, tabitha, odalie; `TKX` for chip, basil, monty, luma; `TBRK.gus` (21 minutes instead of 45). The `market` job lays its own blocks over Luma, Dale, Birch, Pippin, Tabitha, Chip: both places stay full (checked at 10:24 and 15:18 in the merged game).
- Wrapped in addition: say, inNoTag, tagPos, b36CarrySync, inLeave (again).
- Trial merge with git merge-file, all eight in the plan's order (four of them were still equal to base2 at that time), plus the new people: no conflict, syntax ok, 82 programs, no errors; hall, throw inside and outside, cinema and station looked at there.
- After changing a piece in `INFILL` or in the hall run `src/box.sh`. People last: `swapkit.js`.
