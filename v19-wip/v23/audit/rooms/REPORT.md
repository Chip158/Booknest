# v23 audit: EVERY ROOM (key "rooms")
R = /tmp/claude-0/s/506499491324/scratchpad/v23/audit/rooms. Pictures 390x844, dsf 2, his lens, through the door.

## Short
The rooms are full of good things and badly lit: noon and evening are nearly one brown (median difference 7 of 255), and the upper third of the phone is mostly blank wall (median 74 % flat). One change lifts almost all of them: **real light through the windows**. It works. With it I built nine rooms further.

## Sheets (`pic/`)
`before-day`, `before-eve`, `after-day`, `after-eve` (24 rooms); `BA-day`, `BA-eve` (before over after); `same-hour-light-only` (the light alone, 13:00 against 13:00: the fairest proof); `tram`, `train`, `walk`, `october`, `fogwell-before`.
Honest: 13 to 14 rooms in the after sheets come from an earlier tuning, and hours differ there (thrift, Evergreen 15:30).

## My marks, day/evening (one person's taste)
| Room | now | sample | | Room | now | sample |
|---|---|---|---|---|---|---|
| Market | 8/8 | 9/8 | | Bikes | 5/5 | 6/6 |
| Cafe | 8/8 | 9/9 | | Pet shop | 5/5 | 8/7 |
| Library | 7/8 | 8/8 | | Phones | 5/5 | 7/6 |
| Lantern | 7/8 | 7/8 | | Thrift | 5/5 | 9/8 |
| Arcade | 7/7 | 7/7 | | Grocery | 5/5 | 7/6 |
| Nursery | 7/7 | 8/8 | | Wendell | 4/4 | 7/6 |
| Bakery | 7/4 | 9/5 | | Evergreen | 4/3 | 8/6 |
| Records | 6/7 | 7/7 | | Town hall | 3/3 | 9/7 |
| Bookshop | 6/7 | 8/7 | | Studio | 3/2 | 8/7 |
| Threads | 6/6 | 7/7 | | **Mocha's house** | 3/3 | 8/6 |
| **His cabin** | 6/7 | 8/8 | | Fogwell 2 to 5 | 2/2 | 4/3 |
| Station | 6/6 | 8/7 | | Fogwell roof | 2/3 | 2/3 |
| Cinema | 6/6 | 6/6 | | Fogwell lobby | 6/6 | 7/6 |

I found **no** interior for the train, the caboose or Leavenworth in the code: postcards and a knock only.

## What the best three have
Market, cafe, library: one thing you can name at a glance inside the first picture; light with a direction; somebody at work. The worst ten share brown planks, a STAFF ONLY door, hanging lamps and a bare wall above.

## Worst first
1. **No daylight.** `rsSky`/`polRoomSky`: one warm fill all day. The old sunbeams (`fxFrame`, `F.beam`) are hard glass wedges.
2. **Mocha's house is bare** (14-day save). His best thing, the patchwork tent (`hmNest`, x 1.35 to 3.95), lies outside the first picture.
3. **Fogwell 2 to 5**: three things per flat, nobody seen. **Roof**: at 13:00, clear, the sky is dusk brown.
4. **Town hall**: a brown panel; the model of the town (x -3.6, z 1.2) is out of the picture.
5. **Studio**: dark at noon.
6. **A fault of v22, town-wide:** the walking lights (Mocha, lantern on his pack, tram) light nothing where they should. Patch 'T' swaps height and depth: `vec3(vTl.x-tlM[i].x,vTl.z-tlM[i].y,vTl.y-tlM[i].z)`. Repaired in s1 (`vTl-tlM[i].xyz`); the lantern now lights the snow (`pic/lantern-lights-the-snow.png`). **Look at the night streets again, I saw two views.**
7. Keepers show their backs when he enters (thrift, bikes, bookshop at 13:00).

## Built
**S1 "room light"** (`s1/`). Each toon surface looks back along the light to the window plane and reads a 256 x 128 picture, redrawn about 14 times a second; the sun's shadow map gives true shadows of shelves, coats and him. In it: panes, plants, the shop's name, a swaying branch, rain, snow, people walking past, the tram's lamps swinging through after dark. Dust shines in the beam. The three repaired lights become lamps and hearth.

**S2 rooms** (`s2/`, built on first entrance):
- **Mocha:** pointed window, window seat, curtains, turning mobile, fairy lights, drawn rugs.
- **Cabin:** his **own newest photographs** on a string (sketches where none exist yet), wing chair, sheepskin, breathing cat. The chair corner leaves after four own pieces.
- **Town hall:** stained glass that colours the floor; the town's umbrellas under the ceiling.
- **Studio:** a wall painting with **one more piece each day** (14), pictures drying on lines.
- **Station:** toy train on a high shelf. **Thrift:** frames, chairs, mirror ball. **Pet shop:** budgies on a swing, a cat on steps. **Evergreen:** clock wall with the real time. **Wendell:** cuckoo clock, hats, tea towels.

### Cost
- Main picture: S1 about +1 draw; S2 rooms up to 70 (limit 80).
- All passes with shadows, light off/on: no more in station, thrift, cafe; **+11 to +16** in home, town hall, cabin.
- Programs 79 to 80 in winter, 77 in October: none new.
- Page +23 KB gzip. Triangles in a room at most 140k.
- Software picture time, light off/on: station 295/313, cafe 324/371, home 165/220 ms (**+6 to +33 %**, noisy machine).
- Start time **not measured**.

Build: `bash S/v23/mk.sh OUT R/s1/edits.py R/s2/edits.py` (result: `final/`).

## Build list
1. **S1 (M).** Left: window plans for Wendell and the Fogwell flats (`RLT.SP`), passers from the real crowd, the sweep tied to the real tram, a phone test.
2. **The homes (M).** S2; brighter evening at Mocha's; a path for Mocha round the new furniture; favourite photo over the mantel; gifts from the cat.
3. **Fogwell roof: real sky (S). Real flats (L).**
4. **One moving thing high up in every other room (L):** bikes, phones, grocery, records, threads.
5. **Keepers turn and nod for the first four seconds (S).**
6. **Closed shops in the evening (S):** window light and one lamp.

## What NOT to do
No more boxes on floors, no new shops, no cold rooms, no camera flight on entry, no stronger window light (white paper is at the limit).

## Weak, not seen, not tested
- By average colour, noon and evening are still close (8 against 6 in eleven rooms): the difference is pattern and shadow. Evening gained less than day.
- Passers read weakly on busy shelves. The first picture still varies: the room camera sometimes overrules `X.hero` (cabin by day hides the chair).
- Written but not seen: sitting in the wing chair, the cat lifting its head or staying away, the cuckoo, Krampus's horns, the photo string with more than two photos, the power cut.
- The furnished old house: its new window is outside the first picture; mark that house as unfinished.
- No real phone, no Safari, no spring or summer, no save test (I write nothing into the save), no long run. Real touches only in one walk through the cafe, on a stepped clock.
