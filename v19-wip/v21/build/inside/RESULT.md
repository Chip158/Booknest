# RESULT job `inside`: the market hall, the flying salmon, all shop rooms

File: `S/v21/build/inside/index.html` (from `base2.html`, built by `src/build.py` from `src/edits.py`, `a1..a9.js`, `b1..b7.js`).
Pictures: `THROW-inside.png` (the salmon: flight from the door, at the counter, Reed with the parcel, the ring, you with the fish, Mocha with the fish), `BA-inside.png` (12 pictures, before above, after below: hall 13:00 snow twice, café fall, bakery spring, arcade 17:00, library 20:00 rain), `ROOMS-all.png` (all 19 rooms from the game's own entering camera, 13:00). All with the new people. Older before/after sheets of every room at 13:00 and 20:00 with the old people: `w/old/`.

## What stands there now
- **The hall:** cream boards, green footing, posts, milk globes, one lamp bar. From the door you see flowers left, fruit right, Gus and his catcher over 40 salmon and 14 crabs, the whole sign. Donuts (the machine turns, flips, steams), honey shelves lit from behind, newsstand, whales and hats, chowder bar at the window on the water, the chained stair "Down Under", staff door, four paper fish, a pigeon, names on the tiles.
- **The throw:** about every 40 seconds while you are near, first time about 6 seconds after you come in. Shout, echo, flight over 4 units with one turn, ice flies, heads follow, people clap, Reed holds the wrapped fish up over the counter. Outside at the market's stall from 8 to 11 and 14 to 17, else in the hall (both tried, the outside one in a trial merge with `market`).
- **"Throw me one!":** ring, tap window -.32 to +.20 s, any place on the screen. Good: camera swings round, you hug the fish, first time a pin. Late: it slaps your hat. Missed: Mocha catches it (on his head) or it lands in the tulips. Three tries a visit. Tried with real touch on the button; the fish goes into the bag as a food like any other.
- **Every room:** six drawn rugs, a coir mat with its own words, prints when it is wet, boots, staff doors that stand ajar, four lamp shades that fade before a face, small paintings, calmer floors and walls, low things in the empty lower half.
- **Heroes:** copper espresso machine, pastry case, names on cups; five cold doors and a can pyramid; brick oven, bread steps, "sold out" after 12:45. New in the last round: library tables (green lamps, open books, chairs), arcade machines (lit heads, sticks, coin doors), a play pen in the pet shop.
- **Stock:** 14 new things in the catalog (rows 151 to 164), never the same thing twice in the market.

## Changed in the last round (second builder)
Camera at the door and during the throw looks at both men (before, the first throw left the picture on the left); the parcel was hidden behind the ice; Gus's "my friend!" swallowed the shout; you no longer wave while catching; lamps fade earlier; small goods of a room are drawn from the street only in front of it; library, arcade, pet shop, pantry.

## Numbers
| | Card | Measured |
|---|---|---|
| Hall, 13:00, phone, with everybody | 40 draws, 85 k | **33 draws, 125 k with the new people** (139 k with the old ones), 104 k without people. Too many triangles, see below |
| Other rooms | at most +6 draws, never over 80 | 19 to 50 draws, all far under 80; most +4 to +8, café +7 to +9, phones +10, records +12 (**more than +6 in seven rooms**); pet shop 48 (was 47) |
| Bare floor in the first picture | hall 55, café, pantry, bakery 65, others 75 | hall 58, café 77, bakery 70, pantry 77, pet shop 83, station 83 (rugs count as bare). **Not met** |
| Lane from the door to the counter | 2.0 | hall 2.2; 2.0 or more in ten rooms; 1.6 to 1.8 café, thrift, threads, evergreen; 1.4 library, records; 1.2 phones, pet shop |
| Street views, 11 cameras, winter 13:00 | not worse than base2 | equal or less: market corner 171 k (base 215), café 237 k (292), alley 141 k (181), the rest the same |
| Shader programs | none new | 83, same as base2 |
| Start, processor time (5 pairs) | +50 ms | -25 ms (2 092 -> 2 067), in the round before +74: that is the noise of this machine. The goods are built afterwards in steps of 5 ms |
| New pictures on the graphics chip | | about 8 MB (2048 x 1024 and 1024 x 1024, 16 bit) |
| Pools, glows | | +7, +8 |
| Code | 60 KB | **149 KB.** Two and a half times too much |

## Checks
`check.sh` on this very file (`w/last3.txt`): syntax clean, no `__ev`, smoke at 1, 9, 15, 21 without errors, phone tour without errors, three saves load, no key missing, nothing owned lost. The diary of the two month-old saves gets shorter (160 -> about 150): base2 does exactly the same. A damaged `S.you.sal` is repaired at the start. Mocha still goes to `fish` by himself.

## Still wrong, honestly
1. Triangles of the hall, bare floor and lanes: see the table.
2. After 17:00 only Gus and Reed are left in the hall, at 20:00 nobody. It is full and loud from about 9 to 16.
3. The red "!" and hearts over Gus's head cover a part of his sign.
4. Arcade table: two of the things for sale are plain lumps (old catalog shapes). Pet shop: the fish tanks are still blue boxes. Cinema: projector and seats are untouched.
5. The library is grey at night in spite of its lamps.
6. From close up, pears and oranges of the fruit island stand large in the lower edge of the catch picture.
7. Speed was counted here, not felt on a phone; the tap window was tried at about 8 pictures a second.

## For the merge
- Old lines changed: 68 short edits, all listed in `src/edits.py`: rows of `LAYOUTS` and `RS`, `layoutRoom`, posters, café seats (`V2CH`), staff door, clock, stove, luggage; `inFaces` (two numbers); the catalog text at its end; `catBits`: 19 -> 30 bytes (old saves load); `food()` in the catalog drawings.
- Wrapped, not changed: tY, tWhere, tStation, tGo, tDrive, tToss, tTossFrame, moPost, kSay, flPrompt, popPrompt, flPeekTo, inSideOf, inPend, inLeave, inEnter, inCam, flRefit, polRoomDist, stockFor, layoutLint, layoutRoom.
- New save field: `S.you.sal={n,d}` (repaired by `thrFix`).
- Trial merges with git merge-file against base2: no conflict with any of the other seven files, one by one and all eight in the plan's order. That trial of all eight plus the new people starts without errors at 13:00; hall, throw, library, arcade and pet shop look the same in it (82 programs). Only these were looked at there.
- `market`: uses `V21.at.ice` and `V21.at.throw`. `play`: Gus's words during a throw go through `thrSay`; every other line of his waits until it is over.
- After changing a piece in `INFILL` (src/a8.js) run `src/box.sh`: it measures the solid boxes again.
- People last: `swapkit.js` fits this file (tried with every picture above).
